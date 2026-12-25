#!/usr/bin/env node
/**
 * Print the story index, the memory the bulletin run classifies its candidates against.
 *
 * Run: pnpm run ledger -- --before=2026-11-04       # every story covered before that edition
 *      pnpm run ledger -- --before=2026-11-04 --search=pentagon
 *      pnpm run ledger -- --id=anthropic-pentagon-dispute
 *
 * The run reads this in place of the copy-forward ledger it used to carry in every edition's
 * frontmatter (`scripts/story-index.mjs` says why that stopped). Its output is a tool result,
 * which is what lets a carryover's URL pass `doctor`'s transcript check without being typed
 * from memory.
 *
 * Two tiers, because most of the archive is dormant. A story that moved within the last
 * week, holds a dated commitment inside `doctor`'s 30-day window, or was in the latest
 * edition's ledger is printed in full: those are the ones a morning can carry or escalate.
 * Every other story is a single row with its id and the date it last moved, enough to
 * recognise it; `--search` or `--id` prints one in full before its id is reused.
 *
 * After both comes the latest edition's day of wire (`scripts/wire.mjs`), when it has any:
 * stories reported after that edition went out, which no ledger holds yet, with a mark on
 * each item that was a card on the front page. Last, the find categories and the tags already
 * in use, which a new find is filed under (`scripts/find-facets.mjs`).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { CARD_KINDS, parseArgv, pendingCarryovers, readEdition } from "./doctor.mjs";
import { FIND_CATEGORIES, FIND_FACETS_FILE, findFacets, tagCounts } from "./find-facets.mjs";
import { LEDGER_INDEX_SINCE, STORY_TITLES_FILE, storyIndex } from "./story-index.mjs";
import { formatWire, markCards, parseWire, wirePath, wireUpdates } from "./wire.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "bulletins");
const FILENAME = /^ai-morning-bulletin-(\d{4}-\d{2}-\d{2})\.md$/;

/** How many days back a story's last move keeps it in the full tier. */
export const RECENT_DAYS = 7;

/** The date `days` before `date`, both `YYYY-MM-DD`. */
function daysBefore(date, days)
{
    const at = new Date(`${date}T12:00:00Z`);

    at.setUTCDate(at.getUTCDate() - days);

    return at.toISOString().slice(0, 10);
}

/**
 * Split the index into the stories printed in full and the dormant rest.
 *
 * @param {Map<string, import("./story-index.mjs").Story>} index
 * @param {string} date the edition about to be written
 * @param {string | undefined} newest the latest edition the index was built from
 */
export function tiers(index, date, newest)
{
    const since = daysBefore(date, RECENT_DAYS);
    /* From today's side every earlier story is a carryover candidate, whatever it was when
       it was last recorded — which is how `doctor` reads it too. */
    const pending = pendingCarryovers([...index.values()].map((story) => ({ ...story, status: "carryover" })), date);
    /* Before the cut-over the latest ledger held every story ever covered, so being in it
       says nothing about being live. */
    const listed = newest !== undefined && newest >= LEDGER_INDEX_SINCE;
    const recent = [];
    const dormant = [];

    for (const story of [...index.values()].sort((a, b) => b.moved.localeCompare(a.moved) || a.id.localeCompare(b.id)))
    {
        const live = story.moved >= since || pending.has(story.id) || (listed && story.last === newest);

        (live ? recent : dormant).push({ ...story, pending: pending.get(story.id) });
    }

    return { dormant, recent, since };
}

/** A story's title as the index prints it, or nothing when it has none yet. */
function titleOf(story)
{
    return story.title ? `title: ${story.title}` : "title: (none yet)";
}

/** One story in full: id, dates, title, line and URL. */
export function formatStory(story)
{
    const dates = story.first === story.moved ? `first ${story.first}` : `moved ${story.moved}, first ${story.first}`;
    const pending = story.pending ? `, ${story.pending.phrase} pending in ${story.pending.days} days` : "";

    return `- \`${story.id}\` — ${story.status} on ${story.last}; ${dates}${pending}\n  ${titleOf(story)}\n  ${story.line}\n  ${story.url}`;
}

/** The whole index as the run reads it. */
export function formatIndex(index, date, newest, editions)
{
    const { dormant, recent, since } = tiers(index, date, newest);

    return [
        `# Story index before ${date}: ${index.size} stories from ${editions} editions`,
        "",
        "Match each candidate story by `id`. Not here: NEW. Here with a new primary fact: ESCALATING, same `id`. Here with nothing new: CARRYOVER, same `id`, and its `url` is copied from this output. Reuse a story's `title` as printed; a NEW or ESCALATING story that has none gets one.",
        "",
        `## Recent (${recent.length}): moved since ${since}, in the latest ledger, or holding a date within 30 days`,
        "",
        ...recent.map(formatStory),
        "",
        `## Dormant (${dormant.length}): \`pnpm run ledger -- --search=<word>\` prints one in full`,
        "",
        ...dormant.map((story) => `- \`${story.id}\` (moved ${story.moved})${story.title ? `: ${story.title}` : ""}`),
        "",
    ].join("\n");
}

/**
 * The find categories and every tag in use, most used first, for filing today's finds.
 *
 * @param {[string, number][]} tags as `tagCounts` returns them
 */
export function formatFindFacets(tags)
{
    return [
        "",
        "## Find categories and tags",
        "",
        "Each find takes one `category` and 1-4 `tags`. Reuse a tag below where one fits; a new one is for a subject none of them names.",
        "",
        ...FIND_CATEGORIES.map((category) => `- \`${category.id}\`: ${category.blurb}`),
        "",
        `Tags: ${tags.map(([tag, count]) => `${tag} (${count})`).join(", ")}`,
        "",
    ].join("\n");
}

/** Stories whose id, title, line or URL contains `term`, case-insensitively. */
export function search(index, term)
{
    const needle = term.toLowerCase();

    return [...index.values()].filter((story) => [story.id, story.title ?? "", story.line, story.url].some((field) => field.toLowerCase().includes(needle)));
}

function main(argv)
{
    const args = parseArgv(argv);
    const before = typeof args.before === "string" ? args.before : new Date().toISOString().slice(0, 10);
    const editions = fs.readdirSync(SOURCE).sort()
        .map((entry) => [FILENAME.exec(entry)?.[1], path.join(SOURCE, entry)])
        .filter(([date]) => date !== undefined && date < before)
        .map(([date, file]) => ({ date, meta: readEdition(fs.readFileSync(file, "utf8")).meta }))
        .map(({ date, meta }) => ({ date, cards: Array.isArray(meta?.cards) ? meta.cards : [], coverage: meta?.coverage, finds: Array.isArray(meta?.finds) ? meta.finds : [] }));
    const findBackfill = JSON.parse(fs.readFileSync(path.join(ROOT, FIND_FACETS_FILE), "utf8"));
    const tags = tagCounts(editions.flatMap((edition) => edition.finds.map((find) => findFacets(find, findBackfill))));
    const index = storyIndex(editions.filter((edition) => Array.isArray(edition.coverage)), JSON.parse(fs.readFileSync(path.join(ROOT, STORY_TITLES_FILE), "utf8")));

    if (typeof args.id === "string" || typeof args.search === "string")
    {
        const found = typeof args.id === "string" ? [index.get(args.id)].filter(Boolean) : search(index, args.search);

        console.log(found.length === 0 ? "No story in the index matches." : found.map(formatStory).join("\n"));

        return;
    }

    const ledgers = editions.filter((edition) => Array.isArray(edition.coverage));
    const latest = ledgers.at(-1);
    const newest = latest?.date;
    const deck = (latest?.cards ?? []).map((card) => card?.story).filter(Boolean);

    console.log(formatIndex(index, before, newest, ledgers.length) + formatWire(readWire(newest, deck), newest) + formatFindFacets(tags));
}

/**
 * The latest edition's day of wire, if it has any: what happened after that edition went out.
 * `deck` is the stories that edition has cards for.
 */
function readWire(newest, deck)
{
    const file = newest === undefined ? undefined : path.join(ROOT, wirePath(newest));

    if (!file || !fs.existsSync(file))
    {
        return [];
    }

    return [{ date: newest, updates: markCards(wireUpdates(parseWire(fs.readFileSync(file, "utf8")).value), deck, CARD_KINDS) }];
}

// Guarded so the tests can import the formatting without reading the archive.
if (process.argv[1] === fileURLToPath(import.meta.url))
{
    main(process.argv.slice(2));
}
