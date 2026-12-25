#!/usr/bin/env node
/**
 * Check a day's wire file against the wire contract in `scripts/wire.mjs`.
 *
 * Run: pnpm run doctor:wire                       (the newest wire file)
 *      pnpm run doctor:wire -- --only=2026-12-14
 *      pnpm run doctor:wire -- --all
 *
 * Only an update with a card gets a second reader (`scripts/wire-check.mjs`), so for a plain
 * line these checks are the whole of what stands between a wire run and the public site. Errors
 * are what is provably wrong and set the exit code; warnings are editorial. Every URL is
 * checked against the transcript of the run that wrote the file, exactly as `doctor` checks
 * an edition's.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { CARD_KINDS, checkCardText, checkProvenance, engagementCounts, finding, measure, parseArgv, readEdition } from "./doctor.mjs";
import { STORY_TITLES_FILE, storyIndex } from "./story-index.mjs";
import { parseWire, WIRE_BUDGET, WIRE_CARD_FIELDS, WIRE_CARD_ITEM_KEYS, WIRE_CARDS, WIRE_DIR, WIRE_FILENAME, WIRE_ITEM_KEYS, WIRE_STATUSES, wirePath, wireUpdates } from "./wire.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const EDITIONS = path.join(ROOT, "bulletins");
const EDITION_FILENAME = /^ai-morning-bulletin-(\d{4}-\d{2}-\d{2})\.md$/;
const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TITLE_BUDGET = { chars: 60, charsCap: 80 };
const LINK = /\[[^\]]*\]\(|https?:\/\//;

/** Words in a line as a reader sees them. */
export function lineWords(line)
{
    return String(line).split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

/**
 * Every rule a wire file can break that needs no transcript.
 *
 * `stories` is the story index as of the day's edition, which every `escalating` item must
 * name and no `new` one may. A story an earlier update of the same day introduced counts as
 * known from that update on, so the second update can move it.
 *
 * A story the morning missed needs no rule of its own: it is `new` when the index lacks it and
 * `escalating` when an older edition has it. Nothing here can tell when a source was
 * published, so that a missed story is recent enough is the writer's to check.
 *
 * @param {unknown} value the parsed file
 * @param {Map<string, { url: string }>} stories
 * @param {boolean} edition whether the day's edition exists
 * @param {{ cards?: boolean, deck?: string[] }} [options] `cards`: whether card fields are
 *   allowed. `deck`: the stories the day's edition has cards for, the lead first
 */
export function checkWire(value, stories, edition, { cards = WIRE_CARDS, deck = [] } = {})
{
    const out = [];

    if (!edition)
    {
        out.push(finding("error", "wire", "there is no edition for this day; the wire only extends a day that has one"));
    }

    if (typeof value !== "object" || value === null || Array.isArray(value))
    {
        return [...out, finding("error", "wire", "the file is not a mapping with an `updates` list")];
    }

    const unknown = Object.keys(value).filter((key) => key !== "updates");

    if (unknown.length > 0)
    {
        out.push(finding("error", "wire", `unknown top-level key${unknown.length === 1 ? "" : "s"}: ${unknown.join(", ")}`));
    }

    const updates = value.updates;

    if (!Array.isArray(updates) || updates.length === 0)
    {
        return [...out, finding("error", "wire", "`updates` is missing or empty")];
    }

    if (updates.length > WIRE_BUDGET.updates)
    {
        out.push(finding("error", "wire", `${updates.length} updates, over the ${WIRE_BUDGET.updates} a day takes`));
    }

    const known = new Map(stories);
    const carded = new Set(deck);
    let lead = deck[0];
    let previous = "";

    for (const [u, update] of updates.entries())
    {
        const at = `update ${u + 1}`;
        const time = update?.time;

        if (typeof time !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time))
        {
            out.push(finding("error", "wire", `${at}: \`time\` must be a quoted "HH:MM" (got ${JSON.stringify(time)})`));
        }
        else if (time <= previous)
        {
            out.push(finding("error", "wire", `${at}: ${time} is not after the update before it (${previous}); updates are appended in order`));
        }
        else
        {
            previous = time;
        }

        const items = update?.items;

        if (!Array.isArray(items) || items.length === 0)
        {
            out.push(finding("error", "wire", `${at}: \`items\` is missing or empty; an update with nothing to say is not written`));
            continue;
        }

        if (items.length > WIRE_BUDGET.items)
        {
            out.push(finding("error", "wire", `${at}: ${items.length} items, over the ${WIRE_BUDGET.items} an update takes`));
        }

        const here = new Set();

        for (const [i, item] of items.entries())
        {
            const where = `${at}, item ${i + 1}${typeof item?.story === "string" ? ` (\`${item.story}\`)` : ""}`;

            out.push(...checkItem(item, where, known, here, cards ? WIRE_CARD_ITEM_KEYS : WIRE_ITEM_KEYS));

            if (cards) out.push(...checkCard(item, where, carded, lead));
        }

        if (cards)
        {
            const leads = items.filter((item) => item?.lead === true);

            if (leads.length > 1)
            {
                out.push(finding("error", "wire", `${at}: ${leads.length} items ask for the lead; at most one per update may`));
            }

            lead = leads[0]?.story ?? lead;

            for (const item of items)
            {
                if (WIRE_STATUSES.includes(item?.status) && hasCard(item)) carded.add(item.story);
            }
        }

        for (const item of items)
        {
            if (typeof item?.story === "string" && KEBAB.test(item.story) && !known.has(item.story))
            {
                known.set(item.story, { url: String(item.url ?? "") });
            }
        }
    }

    return out;
}

/** Whether an item carries any card field, complete or not. */
function hasCard(item)
{
    return WIRE_CARD_FIELDS.full.some((key) => key in item);
}

/**
 * An item's card fields: the whole set or none, within the morning's limits. A story with no
 * card today takes a full card, whatever its status; one that has a card takes an update.
 *
 * `carded` holds the stories with a card before this update, and `lead` the one that leads.
 */
function checkCard(item, where, carded, lead)
{
    if (typeof item !== "object" || item === null || !WIRE_STATUSES.includes(item.status))
    {
        return [];
    }

    const out = [];
    const full = item.status === "new" || !carded.has(item.story);
    const fields = full ? WIRE_CARD_FIELDS.full : WIRE_CARD_FIELDS.update;

    if (hasCard(item))
    {
        for (const key of WIRE_CARD_FIELDS.full)
        {
            if (!fields.includes(key))
            {
                if (key in item) out.push(finding("error", "wire", `${where}: \`${key}\` is only for a story with no card today; an update replaces a card's ${fields.join(" and ")}`));
            }
            else if (typeof item[key] !== "string" || item[key].trim() === "")
            {
                out.push(finding("error", "wire", `${where}: the card is missing \`${key}\`; ${full ? "a story with no card today" : "a card update"} takes ${fields.join(", ")}`));
            }
        }

        if (full && typeof item.kind === "string" && item.kind.trim() !== "" && !CARD_KINDS.includes(item.kind))
        {
            out.push(finding("error", "wire", `${where}: kind \`${item.kind}\` is not one of ${CARD_KINDS.join(", ")}`));
        }

        out.push(...checkCardText(item, where, "wire"));

        for (const key of ["headline", "why", "analysis"])
        {
            if (typeof item[key] === "string" && LINK.test(item[key]))
            {
                out.push(finding("error", "wire", `${where}: \`${key}\` carries a link; the url has its own field`));
            }

            for (const count of engagementCounts(item[key]))
            {
                out.push(finding("error", "engagement", `${where}: ${key} prints an HN engagement count ("${count}")`));
            }
        }
    }

    if ("lead" in item)
    {
        if (item.lead !== true) out.push(finding("error", "wire", `${where}: \`lead\` is \`true\` or left out (got ${JSON.stringify(item.lead)})`));
        else if (!hasCard(item)) out.push(finding("error", "wire", `${where} asks for the lead without a card; only a full card or a card update may lead`));
        else if (item.story === lead) out.push(finding("error", "wire", `${where} asks for the lead, but the story already leads`));
    }

    return out;
}

/** One item's rules, card fields aside. `here` holds the stories already seen in the same update. */
function checkItem(item, where, known, here, keys)
{
    const out = [];

    if (typeof item !== "object" || item === null)
    {
        return [finding("error", "wire", `${where} is not a mapping`)];
    }

    const unknown = Object.keys(item).filter((key) => !keys.includes(key));

    if (unknown.length > 0)
    {
        out.push(finding("error", "wire", `${where}: unknown key${unknown.length === 1 ? "" : "s"} ${unknown.join(", ")}; an item is ${keys.join(", ")}`));
    }

    const { line, status, story, title, url } = item;

    if (typeof story !== "string" || !KEBAB.test(story))
    {
        out.push(finding("error", "wire", `${where}: \`story\` must be a kebab-case coverage id`));
    }
    else if (here.has(story))
    {
        out.push(finding("error", "wire", `${where}: the same story twice in one update`));
    }
    else
    {
        here.add(story);
    }

    if (!WIRE_STATUSES.includes(status))
    {
        out.push(finding("error", "wire", `${where}: \`status\` must be ${WIRE_STATUSES.join(" or ")} (got ${JSON.stringify(status)}); a story with nothing new is not wire`));
    }
    else if (typeof story === "string")
    {
        const before = known.get(story);

        if (status === "new" && before)
        {
            out.push(finding("error", "wire", `${where} is new, but the index already has it; an update to a known story is escalating`));
        }

        if (status === "escalating" && !before)
        {
            out.push(finding("error", "wire", `${where} is escalating, but no edition or earlier update recorded it; check \`pnpm run ledger\` for its id, or mark it new`));
        }

        if (status === "escalating" && before && typeof url === "string" && before.url.trim() === url.trim())
        {
            out.push(finding("error", "wire", `${where} cites the story's existing source; a wire item is a new fact with its own`));
        }
    }

    if (typeof line !== "string" || line.trim() === "")
    {
        out.push(finding("error", "wire", `${where}: \`line\` is missing`));
    }
    else
    {
        const words = lineWords(line);

        if (words > WIRE_BUDGET.wordsCap) out.push(finding("error", "wire", `${where}: line is ${words} words, over the hard cap of ${WIRE_BUDGET.wordsCap}`));
        else if (words > WIRE_BUDGET.words) out.push(finding("warn", "wire", `${where}: line is ${words} words, over the ${WIRE_BUDGET.words} budget`));

        if (LINK.test(line)) out.push(finding("error", "wire", `${where}: line carries a link; the url has its own field`));
    }

    if (typeof url !== "string" || !/^https?:\/\/\S+$/.test(url.trim()))
    {
        out.push(finding("error", "wire", `${where}: \`url\` must be one http(s) link`));
    }

    if (title === undefined || title === null || (typeof title === "string" && title.trim() === ""))
    {
        if (status === "new") out.push(finding("error", "wire", `${where} is new and has no \`title\`; a story the wire opens needs its short name`));
    }
    else if (typeof title !== "string")
    {
        out.push(finding("error", "wire", `${where}: title is not a string`));
    }
    else
    {
        const length = measure(title);

        if (LINK.test(title)) out.push(finding("error", "wire", `${where}: title carries a link`));
        if (length > TITLE_BUDGET.charsCap) out.push(finding("error", "wire", `${where}: title is ${length} chars, over the hard cap of ${TITLE_BUDGET.charsCap}`));
        else if (length > TITLE_BUDGET.chars) out.push(finding("warn", "wire", `${where}: title is ${length} chars, over the ${TITLE_BUDGET.chars} budget`));
    }

    for (const [field, text] of [["line", line], ["title", title]])
    {
        for (const count of engagementCounts(text))
        {
            out.push(finding("error", "engagement", `${where}: ${field} prints an HN engagement count ("${count}")`));
        }
    }

    return out;
}

/**
 * Whether `next` only appends to `committed`: every update already published is unchanged.
 *
 * A published update is as fixed as a published edition. The pipeline refuses a run that
 * rewrote one, because nothing would check the rewrite and the reader saw the original.
 */
export function appendsOnly(committed, next)
{
    const before = Array.isArray(committed?.updates) ? committed.updates : [];
    const after = Array.isArray(next?.updates) ? next.updates : [];

    return after.length >= before.length && before.every((update, index) => JSON.stringify(update) === JSON.stringify(after[index]));
}

/** Every finding for one day's wire file. */
function checkDay(date)
{
    const file = path.join(ROOT, wirePath(date));
    const { error, value } = parseWire(fs.readFileSync(file, "utf8"));

    if (error)
    {
        return [finding("error", "wire", error)];
    }

    const editions = fs.readdirSync(EDITIONS)
        .map((entry) => [EDITION_FILENAME.exec(entry)?.[1], entry])
        .filter(([day]) => day !== undefined && day <= date)
        .map(([day, entry]) =>
        {
            const { meta } = readEdition(fs.readFileSync(path.join(EDITIONS, entry), "utf8"));

            return { date: day, cards: meta?.cards, coverage: meta?.coverage };
        });
    const today = editions.find((edition) => edition.date === date);
    const deck = (Array.isArray(today?.cards) ? today.cards : []).map((card) => card?.story).filter(Boolean);
    const stories = storyIndex(editions, JSON.parse(fs.readFileSync(path.join(ROOT, STORY_TITLES_FILE), "utf8")));
    const urls = [...new Set(wireUpdates(value).flatMap((update) => update.items.map((item) => item.url)))];

    return [
        ...checkWire(value, stories, today !== undefined, { deck }),
        ...checkProvenance(urls, date, wirePath(date)),
    ];
}

function main(argv)
{
    const args = parseArgv(argv);
    const dir = path.join(ROOT, WIRE_DIR);
    const days = (fs.existsSync(dir) ? fs.readdirSync(dir) : []).map((entry) => WIRE_FILENAME.exec(entry)?.[1]).filter(Boolean).sort();
    const chosen = args.all ? days : args.only ? days.filter((day) => day === args.only) : days.slice(-1);

    if (chosen.length === 0)
    {
        console.log(`No wire file matched${args.only ? ` for ${args.only}` : ""} in ${WIRE_DIR}/.\n\n0 wire files checked: 0 errors, 0 warnings.`);

        return 0;
    }

    let errors = 0;
    let warnings = 0;

    for (const date of chosen)
    {
        const findings = checkDay(date);

        errors += findings.filter((entry) => entry.level === "error").length;
        warnings += findings.filter((entry) => entry.level === "warn").length;

        console.log(`\n${wirePath(date)} — ${findings.length === 0 ? "clean" : `${findings.length} finding${findings.length === 1 ? "" : "s"}`}`);

        for (const { check, level, message } of findings)
        {
            console.log(`  ${level === "error" ? "✖" : "⚠"} ${check.padEnd(12)} ${message}`);
        }
    }

    console.log(`\n${chosen.length} wire file${chosen.length === 1 ? "" : "s"} checked: ${errors} error${errors === 1 ? "" : "s"}, ${warnings} warning${warnings === 1 ? "" : "s"}.`);

    return errors > 0 ? 1 : 0;
}

// Guarded so the tests can import the checks without running one.
if (process.argv[1] === fileURLToPath(import.meta.url))
{
    process.exitCode = main(process.argv.slice(2));
}
