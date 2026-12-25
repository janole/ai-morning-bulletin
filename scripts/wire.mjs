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
 *             # Card fields, while WIRE_CARDS is true:
 *             kind: launch                   # a full card only
 *             headline: OpenAI ships GPT-6 Astra to every plan
 *             why: Why it matters, at most 20 words.
 *             analysis: 60 to 120 words.     # a full card only
 *             lead: true                     # at most one item per update
 *
 * The card fields come as a set. All four make a full card, for a story with no card today:
 * a `new` one, or an `escalating` one whose older story has none. `headline` and `why` alone,
 * on an `escalating` item, rewrite the card its story already has today. Either may ask to
 * lead the front page with `lead: true`. An item with no card fields is a plain line. A card is
 * checked against its source before it is published (`scripts/wire-check.mjs`), and one that
 * does not pass loses its card fields or the whole item.
 *
 * An item is a ledger entry with a time: the site folds it into the story's thread as one
 * more beat, and the next morning's `pnpm run ledger` prints it so the edition reuses its id.
 * It is deliberately not part of the story index that `doctor` and the ledger's continuity
 * rules read: the morning edition stays the ledger of record, so a story the wire broke at
 * 18:00 can still be the next morning's NEW card. One the wire already made a card is marked
 * in that printout, and gets another only for a new fact. `docs/bulletin-task.md` has the
 * reasoning.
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

/** The card fields an item takes, all or none: a full card's, or an update's, which keeps the card's kind and analysis. */
export const WIRE_CARD_FIELDS = { full: ["kind", "headline", "why", "analysis"], update: ["headline", "why"] };

/** The keys that make an item more than a plain line. */
export const WIRE_CARD_KEYS = [...WIRE_CARD_FIELDS.full, "lead"];

/** Every key a wire item may carry once cards are on. */
export const WIRE_CARD_ITEM_KEYS = [...WIRE_ITEM_KEYS, ...WIRE_CARD_KEYS];

/**
 * Whether `doctor:wire` lets a wire file carry card fields.
 *
 * On since the front page shows them, the next morning knows about them and a second run
 * checks them. Off, a card field is an unknown key and a file with one is refused, a published
 * one included. The site does not read this: it shows the cards a file has.
 */
export const WIRE_CARDS = true;

/**
 * How much wire a day takes. Two updates is the operator's "one or two short intraday
 * updates" (Plan 011, 2026-12-12); three items keeps an update a glance, not an edition.
 */
export const WIRE_BUDGET = { updates: 2, items: 3, words: 30, wordsCap: 40 };

/** What the ledger says about a marked item. `tasks/update-ai-morning-bulletin.md` has the rule in full. */
const WIRE_CARD_NOTE = "Exception: an item with a `card` line was already a card on the front page that day. The next edition gives its story a card only for a new fact, one that neither that item nor an earlier one on the story states. With a new fact, classify it as above. Without one: no card, one line in 🔁 Still developing, and a `coverage` entry with that item's `line` and `url`, `new` if the index above lacks the story and `carryover` if it has it.";

/** Whether an item carries any card field, complete or not. */
export function isCard(item)
{
    return WIRE_CARD_KEYS.some((key) => key in item);
}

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
 * @property {string} [kind] the card's kind, on a full card
 * @property {string} [headline] the card's headline, on a full card or a card update
 * @property {string} [why] the card's why-it-matters line, wherever `headline` is
 * @property {string} [analysis] the story page's analysis, on a full card
 * @property {true} [lead] whether the card asks to lead the front page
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
 * for it, before the pipeline commits it. An item whose card is incomplete stays, as the
 * plain line it also is.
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
                    ...cardFields(item),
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
 * The updates with each item that put a card on the front page marked `card`: `added` for a
 * story that had none, `rewritten` for one that did. A plain line gets no mark, and nor does an
 * item whose card the site does not show.
 *
 * The same decisions as `mergeWire` in `app/(site)/deck-wire.ts`, which draws the deck; a test
 * beside it holds the two together.
 *
 * @param {WireUpdate[]} updates as `wireUpdates` returns them
 * @param {string[]} deck the stories the day's edition has cards for; without any there is no deck
 * @param {readonly string[]} kinds the kinds a card may have
 * @returns {(Omit<WireUpdate, "items"> & { items: (WireItem & { card?: "added" | "rewritten" })[] })[]}
 */
export function markCards(updates, deck, kinds)
{
    const carded = new Set(deck);

    if (carded.size === 0)
    {
        return updates;
    }

    return updates.map((update) =>
    {
        const added = new Set();
        const items = update.items.map((item) =>
        {
            if (!item.headline || !item.why)
            {
                return item;
            }

            if (carded.has(item.story))
            {
                return { ...item, card: "rewritten" };
            }

            if (!item.analysis || !kinds.includes(item.kind) || added.has(item.story))
            {
                return item;
            }

            added.add(item.story);

            return { ...item, card: "added" };
        });

        for (const story of added) carded.add(story);

        return { ...update, items };
    });
}

/**
 * The wire the next edition has to know about, as `pnpm run ledger` prints it.
 *
 * Only the latest edition's day: anything older was already in front of the edition that
 * followed it, which recorded what it made of it in its own ledger. A day with no marked item
 * prints nothing about cards.
 *
 * @param {{ date: string, updates: ReturnType<typeof markCards> }[]} days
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
        `- \`${item.story}\` — wire ${item.status} at ${update.time} on ${day.date}\n  title: ${item.title ?? "(as in the index)"}\n  ${item.line}\n  ${item.url}${item.card ? `\n  card ${item.card}: ${item.headline} | ${item.why}` : ""}`));
    const carded = day.updates.some((update) => update.items.some((item) => item.card));

    return [
        "",
        `## Wire since the ${day.date} edition (${rows.length})`,
        "",
        "Reported during that day, after its edition, and in no ledger yet. If you cover one, reuse its `id`, and the `title` of a new one. Its fact counts as not yet in the ledger: a story that is here but not in the index above is NEW if you cover it, and one that is in the index is ESCALATING.",
        "",
        ...carded ? [WIRE_CARD_NOTE, ""] : [],
        ...rows,
        "",
    ].join("\n");
}

/**
 * An item's card fields, trimmed, or none when its set is incomplete.
 *
 * An `escalating` item with a `kind` or an `analysis` is read as a full card, so one that
 * lacks the other is incomplete rather than an update.
 */
function cardFields(item)
{
    const full = item.status === "new" || "kind" in item || "analysis" in item;
    const keys = full ? WIRE_CARD_FIELDS.full : WIRE_CARD_FIELDS.update;

    if (!keys.every((key) => nonEmpty(item[key])))
    {
        return {};
    }

    return {
        ...Object.fromEntries(keys.map((key) => [key, item[key].replace(/\s+/g, " ").trim()])),
        ...item.lead === true ? { lead: true } : {},
    };
}

function nonEmpty(value)
{
    return typeof value === "string" && value.trim().length > 0;
}
