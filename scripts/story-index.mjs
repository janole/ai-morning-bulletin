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
 */

/**
 * Fold editions' ledgers into one entry per id, the latest edition winning.
 *
 * @param {{ date: string, coverage: unknown }[]} ledgers in any order
 * @returns {Map<string, Story>}
 */
export function storyIndex(ledgers)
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
            });
        }
    }

    return index;
}
