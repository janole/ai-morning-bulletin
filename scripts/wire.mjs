/**
 * The intraday wire: at most two short updates a day, appended to the day's stories.
 *
 * One file per day, `wire/<date>.yaml`, written by `tasks/update-ai-wire.md` and committed by
 * `scripts/publish-wire.mjs`. It sits beside the edition, never in it: a published edition is
 * never changed after its proofread, and a wire update arrives hours after that.
 *
 *     updates:
 *       - time: "13:05"
 *         items:
 *           - story: openai-gpt-6-astra      # a coverage id, as the story index prints it
 *             status: escalating             # or new
 *             title: OpenAI ships GPT-6 Astra  # required on new, as on a coverage entry
 *             line: One sentence of fact, at most 40 words.
 *             url: https://example.com/source
 *
 * An item is a ledger entry with a time: the site folds it into the story's thread as one
 * more beat, and the next morning's `pnpm run ledger` prints it so the edition reuses its id.
 * It is deliberately not part of the story index that `doctor` and the ledger's continuity
 * rules read: the morning edition stays the ledger of record, so a story the wire broke at
 * 18:00 can still be the next morning's NEW card. `docs/bulletin-task.md` has the reasoning.
 *
 * Pure apart from YAML parsing, so the site can read the files with the same definition the
 * checks use.
 */
import YAML from "yaml";

/** Where the wire files live, relative to the repository root. */
export const WIRE_DIR = "wire";

/** A wire file's name: the date of the edition whose day it extends. */
export const WIRE_FILENAME = /^(\d{4}-\d{2}-\d{2})\.yaml$/;

/** The statuses a wire item may carry. A carryover has nothing new, so it is never wire. */
export const WIRE_STATUSES = ["new", "escalating"];

/** The keys a wire item may carry. */
export const WIRE_ITEM_KEYS = ["story", "status", "title", "line", "url"];

/**
 * How much wire a day takes. Two updates is the operator's "one or two short intraday
 * updates" (Plan 011, 2026-12-12); three items keeps an update a glance, not an edition.
 */
export const WIRE_BUDGET = { updates: 2, items: 3, words: 30, wordsCap: 40 };

/** The repository-relative path of one day's wire file. */
export function wirePath(date)
{
    return `${WIRE_DIR}/${date}.yaml`;
}

/**
 * @typedef {object} WireItem
 * @property {string} story the coverage id it moves
 * @property {"new" | "escalating"} status what it does to the story
 * @property {string} [title] the story's short name; required when `status` is `new`
 * @property {string} line one sentence of fact
 * @property {string} url its source
 */

/**
 * @typedef {object} WireUpdate
 * @property {string} time `HH:MM`, Europe/Berlin
 * @property {WireItem[]} items
 */

/** Parse a wire file's text into its raw value, or say why it is not YAML. */
export function parseWire(source)
{
    try
    {
        return { value: YAML.parse(source) ?? {} };
    }
    catch (cause)
    {
        return { error: `not valid YAML: ${cause.message}` };
    }
}

/**
 * A parsed wire file's updates, keeping only what would print whole.
 *
 * For the site, which reads the files as unknown YAML: an update or item that would print
 * half-empty is dropped rather than rendered. `pnpm run doctor:wire` is what fails a file
 * for it, before the pipeline commits it.
 *
 * @returns {WireUpdate[]}
 */
export function wireUpdates(value)
{
    const updates = Array.isArray(value?.updates) ? value.updates : [];

    return updates
        .filter((update) => typeof update?.time === "string" && /^\d{2}:\d{2}$/.test(update.time))
        .map((update) => ({
            time: update.time,
            items: (Array.isArray(update.items) ? update.items : [])
                .filter((item) => typeof item?.story === "string" && WIRE_STATUSES.includes(item.status) && nonEmpty(item.line) && nonEmpty(item.url))
                .map((item) => ({
                    story: item.story,
                    status: item.status,
                    ...nonEmpty(item.title) ? { title: item.title.trim() } : {},
                    line: item.line.replace(/\s+/g, " ").trim(),
                    url: item.url.trim(),
                })),
        }))
        .filter((update) => update.items.length > 0);
}

/**
 * One day's wire as ledgers `storyThreads` can fold: one per update, carrying its time.
 *
 * @param {string} date the day the wire extends
 * @param {WireUpdate[]} updates as `wireUpdates` returns them
 */
export function wireLedgers(date, updates)
{
    return updates.map((update) => ({
        date,
        time: update.time,
        coverage: update.items.map((item) => ({ id: item.story, status: item.status, line: item.line, url: item.url, ...item.title ? { title: item.title } : {} })),
    }));
}

/**
 * The wire the next edition has to know about, as `pnpm run ledger` prints it.
 *
 * Only the latest edition's day: anything older was already in front of the edition that
 * followed it, which recorded what it made of it in its own ledger.
 *
 * @param {{ date: string, updates: WireUpdate[] }[]} days
 * @param {string | undefined} newest the latest edition the index was built from
 */
export function formatWire(days, newest)
{
    const day = days.find((entry) => entry.date === newest);

    if (!day || day.updates.length === 0)
    {
        return "";
    }

    const rows = day.updates.flatMap((update) => update.items.map((item) =>
        `- \`${item.story}\` — wire ${item.status} at ${update.time} on ${day.date}\n  title: ${item.title ?? "(as in the index)"}\n  ${item.line}\n  ${item.url}`));

    return [
        "",
        `## Wire since the ${day.date} edition (${rows.length})`,
        "",
        "Reported during that day, after its edition, and in no ledger yet. If you cover one, reuse its `id`, and the `title` of a new one. Its fact counts as not yet in the ledger: a story that is here but not in the index above is NEW if you cover it, and one that is in the index is ESCALATING.",
        "",
        ...rows,
        "",
    ].join("\n");
}

function nonEmpty(value)
{
    return typeof value === "string" && value.trim().length > 0;
}
