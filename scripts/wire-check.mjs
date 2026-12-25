#!/usr/bin/env node
/**
 * Decide what a wire update's cards are published as, from the report of the run that checked them.
 *
 * Run: pnpm run wire:verdicts      (what today's report would do to each card; changes nothing)
 *
 * A wire update with a card gets a second agent run before it is published. That run
 * (`tasks/check-wire-cards.md`, profile `wire-check`) opens each card's source in a browser and
 * writes one verdict per card to `reviews/wire/<date>-<HHMM>.yaml`:
 *
 *     cards:
 *       - story: openai-gpt-6-astra
 *         verdict: correct                 # keep, correct, line or drop
 *         source: blocked                  # read, or blocked by a paywall, a robot check, a blank page
 *         pages:                           # what was opened and read, and what it says
 *           - url: https://example.com/other-report
 *             shows: Every fact in the card except the price, which it gives as $3.
 *         changes:                         # on correct only
 *           - { field: why, before: $2, after: $3 }
 *         reason: The price was wrong.     # required unless the verdict is keep
 *
 * The run never edits the wire file. This module applies the verdicts, so a checking run can
 * only ever shorten an update or change words inside a card, and it takes nothing on trust: a
 * card stays a card only if the run's own transcript shows the pages were opened. The
 * operator's rule (2026-12-25): the cited page if it can be read; if it is blocked, a search
 * must return its exact link, and a page on another site must confirm the facts. Anything else,
 * a failed run and a missing verdict included, makes the card the plain line it also is.
 *
 * `scripts/publish-wire.mjs` calls `checkCards` and publishes what it returns. The report is
 * then rewritten as the record of the check: each card's outcome beside the run's own words.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import YAML from "yaml";

import { transcriptProfile, urlKey } from "./doctor.mjs";
import { todayIn } from "./publish-bulletin.mjs";
import { newTranscripts } from "./run-task.mjs";
import { isCard, parseWire, WIRE_CARD_KEYS, wirePath } from "./wire.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SESSIONS = ".sessions";

/** The task that checks an update's cards, and the profile it runs under. */
export const CHECKER = { profile: "wire-check", task: "tasks/check-wire-cards.md" };

/** What a checking run may say about a card. */
export const VERDICTS = ["keep", "correct", "line", "drop"];

/** The fields a correction may touch. Never `url`: every link stays the writer's, from the writer's transcript. */
const CORRECTABLE = ["title", "line", "headline", "why", "analysis"];

/**
 * The fewest characters a page's text may have to count as read. A backstop for the run's own
 * judgement: in a browser on 2026-12-25, Bloomberg's robot check gave 665 characters and The
 * Information's paywall page 1254, while an article is thousands. A genuine page shorter than
 * this counts as blocked, so its card needs a second source or becomes a plain line.
 */
const PAGE_MIN = 1500;

/**
 * Query parameters that say how a reader reached a page, never which page it is. A search returns
 * NYT and WSJ articles with `?eafs_enabled=false`. Only names with no other known use belong here:
 * `ref`, `source` or `id` can pick the page, so they stay part of the address.
 */
const TRACKING = /^(?:utm_\w+|eafs_enabled|fbclid|gclid|gclsrc|dclid|gbraid|wbraid|msclkid|twclid|ttclid|yclid|igshid|mc_cid|mc_eid|mkt_tok|_ga|_gl|_hsenc|_hsmi|srsltid|smid|cmpid|reflink)$/i;

/** `urlKey` without tracking parameters. For this check only: `doctor` compares links as they were written. */
function pageKey(url)
{
    const [address, query] = String(url).split("#")[0].split(/\?(.*)/s);
    const kept = (query ?? "").split("&").filter((pair) => pair !== "" && !TRACKING.test(pair.split("=")[0]));

    return urlKey(kept.length > 0 ? `${address}?${kept.join("&")}` : address);
}

/** The repository-relative path of the report on one update's cards. */
export function reportPath(date, time)
{
    return `reviews/wire/${date}-${time.replace(":", "")}.yaml`;
}

/** Text as the site prints it: runs of whitespace are one space. */
const flat = (text) => String(text).replace(/\s+/g, " ");

const nonEmpty = (value) => typeof value === "string" && value.trim() !== "";

/** A URL's host without `www.`, or undefined when it is not a URL. */
function host(url)
{
    try { return new URL(url).hostname.replace(/^www\./, "").toLowerCase(); } catch { return undefined; }
}

/** Whether two URLs are on one site: the same host, or one a subdomain of the other. */
function sameSite(a, b)
{
    const [x, y] = [host(a), host(b)];

    return x === undefined || y === undefined || x === y || x.endsWith(`.${y}`) || y.endsWith(`.${x}`);
}

/**
 * What a checking run's transcript proves it did, as sets of `pageKey`s.
 *
 * `read`: pages opened with `browser_navigate` whose text a later `browser_scrape` or
 * `browser_snapshot` returned. A redirect counts for both addresses, except one that ends on a
 * site's front page, where the article was not. `linked`: the links a `web_search` returned in
 * its `Sources:` list, which comes from the search engine. The prose above that list is a
 * model's, and a link in it proves nothing.
 *
 * @param {string} transcript
 * @returns {{ linked: Set<string>, read: Set<string> }}
 */
export function checkFacts(transcript)
{
    const calls = [];
    const results = new Map();

    for (const raw of transcript.split("\n"))
    {
        if (!raw.includes("\"tool-call\"") && !raw.includes("\"tool-result\"")) continue;

        let record;
        try { record = JSON.parse(raw); } catch { continue; }

        if (record?.type !== "message" || !Array.isArray(record.message?.content)) continue;

        for (const part of record.message.content)
        {
            if (part?.type === "tool-call")
            {
                /* `tool_call` is botbandit's wrapper around a tool it did not load up front. */
                const wrapped = part.toolName === "tool_call";

                calls.push({ id: part.toolCallId, input: (wrapped ? part.input?.input : part.input) ?? {}, name: wrapped ? part.input?.name : part.toolName });
            }
            else if (part?.type === "tool-result" && record.message.role === "tool" && part.output?.type === "text" && typeof part.output.value === "string")
            {
                results.set(part.toolCallId, part.output.value);
            }
        }
    }

    const read = new Set();
    const linked = new Set();
    let open = [];

    for (const { id, input, name } of calls)
    {
        const text = results.get(id) ?? "";
        const failed = text === "" || /^error\b/i.test(text);

        if (name === "browser_navigate")
        {
            const landed = /^url: (\S+)$/m.exec(text)?.[1];

            open = [];

            if (!failed && landed && typeof input.url === "string")
            {
                const frontPage = (url) => { try { return new URL(url).pathname === "/"; } catch { return false; } };

                open = frontPage(landed) && !frontPage(input.url) ? [landed] : [input.url, landed];
            }
        }
        else if ((name === "browser_scrape" && input.format !== "html") || name === "browser_snapshot")
        {
            if (!failed && text.trim().length >= PAGE_MIN) for (const url of open) read.add(pageKey(url));
        }
        else if (name === "web_search" && !failed)
        {
            const sources = text.split(/^Sources:$/m);

            if (sources.length > 1) for (const [, url] of sources.at(-1).matchAll(/^- (https?:\/\/\S+)$/gm)) linked.add(pageKey(url));
        }
    }

    return { linked, read };
}

/** Why a card's facts are not confirmed by the pages its check opened, or nothing when they are. */
function unconfirmed(item, entry, facts)
{
    const cited = pageKey(item.url);

    if (entry.source === "read")
    {
        return facts.read.has(cited) ? undefined : `the check says it read the cited page, and its transcript does not show ${PAGE_MIN} characters of that page's text`;
    }

    if (!facts.linked.has(cited)) return "the cited page is blocked and no search returned its exact link";

    return entry.pages.some((page) => !sameSite(page.url, item.url) && facts.read.has(pageKey(page.url)))
        ? undefined
        : `the cited page is blocked and the transcript shows no page on another site with ${PAGE_MIN} characters of text`;
}

/** What is wrong with the shape of one report entry, or nothing. */
function malformed(entry)
{
    if (!VERDICTS.includes(entry.verdict)) return `its verdict is not one of ${VERDICTS.join(", ")}`;
    if (entry.verdict !== "keep" && !nonEmpty(entry.reason)) return "it gives no `reason`";

    const changes = entry.changes ?? [];

    if (!Array.isArray(changes)) return "`changes` is not a list";
    if (entry.verdict !== "correct" && changes.length > 0) return `a \`${entry.verdict}\` verdict carries changes; only \`correct\` may`;
    if (entry.verdict === "line" || entry.verdict === "drop") return undefined;
    if (entry.source !== "read" && entry.source !== "blocked") return "`source` is not `read` or `blocked`";
    if (!Array.isArray(entry.pages) || entry.pages.length === 0 || !entry.pages.every((page) => nonEmpty(page?.url) && nonEmpty(page?.shows))) return "`pages` does not list what was read, each with a `url` and what it `shows`";
    if (entry.verdict === "correct" && changes.length === 0) return "it is a correction with no `changes`";

    return undefined;
}

/** The card with every change applied, or why one does not fit. */
function corrected(item, changes)
{
    const fields = {};

    for (const change of changes)
    {
        const { after, before, field } = change ?? {};

        if (!CORRECTABLE.includes(field) || !nonEmpty(item[field])) return { problem: `a change names \`${field}\`, which is not text this card has` };
        if (!nonEmpty(before) || typeof after !== "string") return { problem: `a change to \`${field}\` has no \`before\` or no \`after\`` };

        const now = fields[field] ?? flat(item[field]).trim();
        const found = now.split(flat(before)).length - 1;

        if (found !== 1) return { problem: `a change to \`${field}\` quotes text that is there ${found === 0 ? "nowhere" : `${found} times`}` };

        fields[field] = flat(now.replace(flat(before), () => flat(after))).trim();

        if (fields[field] === "") return { problem: `a change leaves \`${field}\` empty` };
    }

    return { fields };
}

/**
 * What each item of an update is published as.
 *
 * `outcome` is `plain` for an item that was never a card, else `kept`, `corrected`, `line` (the
 * card fields go, `lead` among them) or `dropped`. `note` says why a verdict was overruled.
 *
 * A card that loses its fields keeps its `line`, so one case needs more care: if the check had
 * a change for the `line` or the `title` and that change cannot be used, the text is known to be
 * wrong and the item is dropped instead.
 *
 * @param {{ items: Record<string, any>[] }} update
 * @param {unknown} report the parsed report, or undefined when there is none
 * @param {{ failed?: boolean, linked: Set<string>, read: Set<string> }} facts what the run did; `failed` when it did not end well
 */
export function settle(update, report, facts)
{
    const entries = Array.isArray(report?.cards) ? report.cards : [];

    return update.items.map((item) =>
    {
        if (!isCard(item)) return { item, outcome: "plain" };

        const mine = entries.filter((entry) => entry?.story === item.story);
        const settled = (outcome, note, fields) => ({ ...mine.length === 1 ? { entry: mine[0] } : {}, ...fields ? { fields } : {}, item, ...note ? { note } : {}, outcome });
        const lineWrong = mine.some((entry) => Array.isArray(entry.changes) && entry.changes.some((change) => change?.field === "line" || change?.field === "title"));
        const demote = (note) => (lineWrong ? settled("dropped", `${note}; the check had found its line or title wrong, so not even the line is published`) : settled("line", note));

        /* Taking something away needs no proof, so a drop counts even from a run that then failed. */
        if (mine.some((entry) => entry.verdict === "drop")) return settled("dropped");
        if (facts.failed) return demote("the checking run failed");
        if (mine.length === 0) return demote("the check gave no verdict on it");
        if (mine.length > 1) return demote("the check gave more than one verdict on it");

        const [entry] = mine;
        const wrong = malformed(entry);

        if (wrong) return demote(`its verdict cannot be used: ${wrong}`);
        if (entry.verdict === "line") return settled("line");

        const doubt = unconfirmed(item, entry, facts);

        if (doubt) return demote(doubt);
        if (entry.verdict === "keep") return settled("kept");

        const { fields, problem } = corrected(item, entry.changes);

        return problem ? demote(`its correction cannot be used: ${problem}`) : settled("corrected", undefined, fields);
    });
}

/**
 * The wire file's text with its last update as settled, or undefined when nothing of it is left.
 *
 * Edits the parsed document rather than writing the value back, so the updates above, which are
 * published, keep their text.
 *
 * @param {string} draft
 * @param {ReturnType<typeof settle>} outcomes
 */
export function applyOutcomes(draft, outcomes)
{
    if (outcomes.every(({ outcome }) => outcome === "dropped")) return undefined;
    if (outcomes.every(({ outcome }) => outcome === "plain" || outcome === "kept")) return draft;

    const document = YAML.parseDocument(draft);
    const at = ["updates", document.toJS().updates.length - 1, "items"];

    for (const [index, { fields, outcome }] of [...outcomes.entries()].reverse())
    {
        if (outcome === "dropped") document.deleteIn([...at, index]);
        if (outcome === "line") for (const key of WIRE_CARD_KEYS) document.deleteIn([...at, index, key]);
        for (const [key, value] of Object.entries(fields ?? {})) document.setIn([...at, index, key], value);
    }

    return document.toString({ lineWidth: 0 });
}

/** The record the report becomes: what was published, beside what the check said and, for a changed card, the draft. */
function record({ date, outcomes, problem, time, transcript })
{
    return YAML.stringify({
        wire: wirePath(date),
        update: time,
        run: transcript ? `${SESSIONS}/${transcript}` : "no transcript",
        ...problem ? { problem } : {},
        cards: outcomes.filter(({ outcome }) => outcome !== "plain").map(({ entry, item, note, outcome }) => ({
            story: item.story,
            url: item.url,
            published: outcome === "line" ? "as a plain line" : outcome,
            ...note ? { note } : {},
            check: entry ?? "none",
            ...outcome === "kept" ? {} : { draft: item },
        })),
    }, { lineWidth: 0 });
}

/** A report's parsed value, or undefined with the reason there is none. */
function readReport(file)
{
    if (!fs.existsSync(file)) return { problem: "the run left no report" };

    const { error, value } = parseWire(fs.readFileSync(file, "utf8"));

    return error ? { problem: `the report is ${error}` } : { value };
}

/**
 * Have the cards of a draft's last update checked, and settle them.
 *
 * `run` runs the checking task and returns its exit code. Returns the text to publish
 * (undefined when every item was dropped), the record's path and each item's outcome. The
 * wire file itself is left as the writer wrote it, and put back if the run touched it.
 *
 * @param {{ date: string, draft: string, root?: string, run: (task: string) => number }} options
 */
export function checkCards({ date, draft, root = ROOT, run })
{
    const update = parseWire(draft).value.updates.at(-1);
    const report = reportPath(date, update.time);
    const wire = path.join(root, wirePath(date));
    const sessions = path.join(root, SESSIONS);
    const list = () => (fs.existsSync(sessions) ? fs.readdirSync(sessions) : []);
    const before = list();

    fs.mkdirSync(path.join(root, path.dirname(report)), { recursive: true });

    const code = run(CHECKER.task);
    const read = (name) => fs.readFileSync(path.join(sessions, name), "utf8");
    const transcript = newTranscripts(before, list()).find((name) => transcriptProfile(read(name)) === CHECKER.profile);
    const { problem: unread, value } = readReport(path.join(root, report));
    let problem = code !== 0 ? `the run exited ${code}` : transcript === undefined ? `the run left no \`${CHECKER.profile}\` transcript` : unread;

    if (!fs.existsSync(wire) || fs.readFileSync(wire, "utf8") !== draft)
    {
        problem = `the run changed ${wirePath(date)}, which was put back`;
        fs.writeFileSync(wire, draft);
    }

    const facts = transcript === undefined ? { linked: new Set(), read: new Set() } : checkFacts(read(transcript));
    const outcomes = settle(update, value, { ...facts, failed: problem !== undefined });

    fs.writeFileSync(path.join(root, report), record({ date, outcomes, problem, time: update.time, transcript }));

    return { outcomes, problem, report, text: applyOutcomes(draft, outcomes) };
}

/** One line per card: what it is published as, and why when the verdict did not decide it. */
export function describeOutcomes(outcomes)
{
    return outcomes
        .filter(({ outcome }) => outcome !== "plain")
        .map(({ item, note, outcome }) => `${item.story}: ${outcome === "line" ? "a plain line" : outcome}${note ? ` (${note})` : ""}`);
}

/** Print what the report on today's last update would do, for the checking run to read before it ends. */
function main()
{
    const date = todayIn(new Date());
    const wire = path.join(ROOT, wirePath(date));
    const update = fs.existsSync(wire) ? parseWire(fs.readFileSync(wire, "utf8")).value?.updates?.at(-1) : undefined;

    if (!Array.isArray(update?.items) || typeof update.time !== "string")
    {
        console.error(`${wirePath(date)} has no update to check.`);

        return 2;
    }

    const file = reportPath(date, update.time);
    const { problem, value } = readReport(path.join(ROOT, file));

    if (problem)
    {
        console.log(`${file}: ${problem}. Every card would become a plain line.`);

        return 1;
    }

    const sessions = path.join(ROOT, SESSIONS);
    /* Transcript names are ULIDs, so the last is the newest: the run that is asking. */
    const own = (fs.existsSync(sessions) ? fs.readdirSync(sessions) : [])
        .filter((name) => name.endsWith(".jsonl"))
        .sort()
        .reverse()
        .map((name) => fs.readFileSync(path.join(sessions, name), "utf8"))
        .find((text) => transcriptProfile(text) === CHECKER.profile);
    const outcomes = settle(update, value, checkFacts(own ?? ""));

    console.log(`${file}, as it stands:\n${describeOutcomes(outcomes).map((entry) => `  ${entry}`).join("\n")}`);

    return outcomes.some(({ note }) => note) ? 1 : 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
{
    process.exitCode = main();
}
