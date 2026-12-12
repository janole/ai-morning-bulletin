/**
 * The story index: every `coverage` id the archive has recorded, folded into one entry per story.
 *
 * This is the bulletin's memory. Until 2026-11-03 each edition carried it in its own
 * frontmatter: every id ever covered, copied forward by the run every morning so that the
 * next one could still find it. The copy grew by about ten entries a day, passed 330, and
 * the run that had to retype it began to fail at it, first by mistyping carried URLs a
 * character off and then by truncating the list. Every edition's ledger is already in
 * `bulletins/`, so the memory is derived here instead, and an edition records only what it
 * covered. See `docs/bulletin-task.md`.
 *
 * Pure, so `doctor` and `pnpm run ledger` share one definition of what the archive remembers.
 */

/**
 * Titles for stories that moved more than once before `coverage[].title` existed, keyed by id.
 *
 * Written once by an agent pass rather than edited into the editions, because a published
 * edition is never changed: that would alter a live page and break the recompile check.
 * Stories reported once before the field keep their ledger line.
 */
export const STORY_TITLES_FILE = "data/story-titles.json";

/** The first edition whose `coverage` lists only what it covered, with the index as the memory. */
export const LEDGER_INDEX_SINCE = "2026-11-04";

/**
 * @typedef {object} Story
 * @property {string} id the stable id every edition reuses for the story
 * @property {string} first the first edition that recorded it
 * @property {string} last the latest edition that recorded it
 * @property {string} moved the latest edition that recorded it as `new` or `escalating`
 * @property {string} status its status in the latest edition that recorded it
 * @property {string} line its latest ledger line
 * @property {string} url its latest ledger URL
 * @property {string} [title] its short stable name: the latest `title` any entry gave it, else the backfill's
 */

/**
 * Fold editions' ledgers into one entry per id, the latest edition winning.
 *
 * A `title` is sticky where the other fields are not: from 2026-12-14 a `carryover` entry
 * may leave it out, and leaving it out keeps the name the story already has rather than
 * erasing it. Stories that moved before titles existed take theirs from `backfill`
 * (`data/story-titles.json`), which a title in any edition overrides.
 *
 * @param {{ date: string, coverage: unknown }[]} ledgers in any order
 * @param {Record<string, string>} [backfill] titles for stories recorded before the field existed
 * @returns {Map<string, Story>}
 */
export function storyIndex(ledgers, backfill = {})
{
    const index = new Map();

    for (const { coverage, date } of [...ledgers].sort((a, b) => a.date.localeCompare(b.date)))
    {
        for (const entry of Array.isArray(coverage) ? coverage : [])
        {
            if (typeof entry?.id !== "string" || entry.id === "")
            {
                continue;
            }

            const before = index.get(entry.id);
            const first = before?.first ?? date;
            const title = typeof entry.title === "string" && entry.title.trim() !== "" ? entry.title.trim() : before?.title;

            index.set(entry.id, {
                id: entry.id,
                first,
                last: date,
                /* A story first seen as a carryover predates the contract that recorded it;
                   the first edition that did is the best date the archive has. */
                moved: entry.status === "carryover" ? before?.moved ?? first : date,
                status: String(entry.status ?? ""),
                line: String(entry.line ?? ""),
                url: String(entry.url ?? ""),
                ...title ? { title } : {},
            });
        }
    }

    for (const story of index.values())
    {
        const title = Object.hasOwn(backfill, story.id) ? backfill[story.id] : undefined;

        if (story.title === undefined && typeof title === "string" && title !== "")
        {
            story.title = title;
        }
    }

    return index;
}

/**
 * @typedef {object} Beat
 * @property {string} date the edition that recorded it
 * @property {string} status `new`, `escalating` or `carryover`
 * @property {string} line its ledger line in that edition
 * @property {string} url its ledger URL in that edition
 */

/**
 * @typedef {object} Thread
 * @property {string} id the stable id every edition reuses for the story
 * @property {Beat[]} beats every edition that touched it, oldest first
 * @property {string} first the first edition that recorded it
 * @property {string} last the latest edition that recorded it
 * @property {string} moved the latest edition that recorded it as `new` or `escalating`
 * @property {string} status its status in the latest edition that recorded it
 * @property {string} line its latest ledger line
 * @property {string} url its latest ledger URL
 * @property {string} [title] its short stable name, as `storyIndex` resolves it
 * @property {string} [headline] the headline of the latest story card that opened into it
 */

/**
 * Every story as a thread: the editions that touched it, in order.
 *
 * `storyIndex` keeps only where a story stands; a story page wants how it got there. The
 * difference that matters is the copy-forward era. Until 2026-11-03 every ledger recorded
 * every story ever covered as a `carryover`, whether the edition printed it or not, so those
 * entries say nothing about the story and are dropped, all but the first: a story the
 * contract inherited from before its own first edition is still dated by the edition that
 * first recorded it, the rule `storyIndex` follows. From the cut-over a carryover is a story
 * the edition really printed again, and stays.
 *
 * `headline` comes from `cards`: the day's angle on the story, where `title` is its stable
 * name and the ledger's `line` a sentence of fact. Editions before cards have none.
 *
 * @param {{ date: string, coverage: unknown, cards?: unknown }[]} ledgers in any order
 * @param {Record<string, string>} [backfill] passed to `storyIndex`
 * @returns {Thread[]} newest movement first, then by id
 */
export function storyThreads(ledgers, backfill = {})
{
    /** @type {Map<string, Beat[]>} */
    const beats = new Map();
    /** @type {Map<string, string>} */
    const headlines = new Map();

    for (const { cards, coverage, date } of [...ledgers].sort((a, b) => a.date.localeCompare(b.date)))
    {
        for (const entry of Array.isArray(coverage) ? coverage : [])
        {
            if (typeof entry?.id !== "string" || entry.id === "")
            {
                continue;
            }

            const seen = beats.get(entry.id) ?? [];
            const status = String(entry.status ?? "");

            if (seen.length > 0 && status === "carryover" && date < LEDGER_INDEX_SINCE)
            {
                continue;
            }

            seen.push({ date, status, line: String(entry.line ?? ""), url: String(entry.url ?? "") });
            beats.set(entry.id, seen);
        }

        for (const card of Array.isArray(cards) ? cards : [])
        {
            if (typeof card?.story === "string" && typeof card.headline === "string" && card.headline !== "")
            {
                headlines.set(card.story, card.headline);
            }
        }
    }

    const index = storyIndex(ledgers, backfill);
    const threads = [];

    for (const [id, story] of index)
    {
        const headline = headlines.get(id);

        threads.push({ ...story, beats: beats.get(id) ?? [], ...headline ? { headline } : {} });
    }

    return threads.sort((a, b) => b.moved.localeCompare(a.moved) || b.last.localeCompare(a.last) || a.id.localeCompare(b.id));
}

/**
 * @typedef {object} CarriedRun
 * @property {"carried"} kind
 * @property {string} from the first edition of the run
 * @property {string} to the last edition of the run
 * @property {number} count how many editions carried it
 * @property {string} line the run's latest ledger line
 * @property {string} url the run's latest ledger URL
 */

/**
 * A thread's beats as a timeline: a run of two or more carryovers folds into one row.
 *
 * A carryover means the story was printed again with nothing new, so a run of them is one
 * fact, "it stayed open", and printing each would bury the beats where it moved. A lone
 * carryover stays a beat; folding one row into one row says nothing.
 *
 * @param {Beat[]} beats oldest first
 * @returns {((Beat & { kind: "beat" }) | CarriedRun)[]}
 */
export function foldTimeline(beats)
{
    const out = [];
    let run = [];

    const flush = () =>
    {
        if (run.length === 1)
        {
            out.push({ kind: "beat", ...run[0] });
        }
        else if (run.length > 1)
        {
            const latest = run[run.length - 1];

            out.push({ kind: "carried", from: run[0].date, to: latest.date, count: run.length, line: latest.line, url: latest.url });
        }

        run = [];
    };

    for (const beat of beats)
    {
        if (beat.status === "carryover")
        {
            run.push(beat);
            continue;
        }

        flush();
        out.push({ kind: "beat", ...beat });
    }

    flush();

    return out;
}
