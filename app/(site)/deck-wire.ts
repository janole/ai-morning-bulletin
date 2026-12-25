import { CARD_KINDS, type StoryCard } from "./deck-data";
import type { WireUpdate } from "./wire-source";

type WireItem = WireUpdate["items"][number];

/** The most story cards a deck shows, the wire's among them. */
export const DECK_LIMIT = 10;

/** A story card as the deck prints it: the edition's own, or as the day's wire left it. */
export type DeckCard = StoryCard & {
    /** The latest wire item on the story: when the card was added, or when its story last moved. */
    moved?: { label: "Added" | "Updated"; time: string };
    /** When the wire last wrote the card's text. Absent on a card that still reads as the edition wrote it. */
    changedAt?: string;
    /** When another card took the lead from this one. Absent on the current lead. */
    ledUntil?: string;
};

/**
 * An edition's cards with the day's wire merged in, the lead first.
 *
 * The edition's file never changes, so the deck of a day is computed: its morning cards, then
 * each wire update in turn. A full card for a story without one is added, a `headline` and
 * `why` for a story with a card rewrite it where it stands, and an item with neither only
 * dates the card. A card that asks for the lead goes to the front, and the one it replaced
 * stays right behind it with the time it led until. Added cards follow, newest update first.
 *
 * A deck holds {@link DECK_LIMIT} cards. Past that, the last card still as the morning wrote it
 * leaves, so a card the wire has just rewritten is not the one to go.
 *
 * `pnpm run doctor:wire` refuses a malformed update before it is published. One that gets here
 * anyway degrades to the plain line it also is: a card of an unknown kind or a rewrite of a
 * story without a card is not shown, a full card for a story that has one rewrites it, and of
 * two cards asking for the lead in one update the first gets it. An edition without cards has
 * no deck to join.
 */
export function mergeWire(morning: readonly StoryCard[], updates: readonly WireUpdate[]): DeckCard[]
{
    if (morning.length === 0)
    {
        return [];
    }

    let deck: DeckCard[] = [...morning];

    for (const { items, time } of updates)
    {
        const added: DeckCard[] = [];
        let lead: string | undefined;

        for (const item of items)
        {
            const index = deck.findIndex((card) => card.story === item.story);
            const before = deck[index];
            const text = item.headline && item.why ? { headline: item.headline, why: item.why, url: item.url, changedAt: time } : undefined;

            if (before)
            {
                deck[index] = { ...before, ...text, moved: { label: "Updated", time } };
            }
            else
            {
                const card = text && newCard(item);

                if (!card || added.some((other) => other.story === card.story))
                {
                    continue;
                }

                added.push({ ...card, ...text, moved: { label: "Added", time } });
            }

            if (text && item.lead)
            {
                lead ??= item.story;
            }
        }

        deck.splice(deck[1]?.ledUntil ? 2 : 1, 0, ...added);

        if (lead && lead !== deck[0]?.story)
        {
            deck = takeLead(deck, lead, time);
        }
    }

    return withinLimit(deck);
}

/** The parts of an added card its text does not carry, or nothing when the item is not a whole card. */
function newCard(item: WireItem): Omit<StoryCard, "url"> | undefined
{
    const kind = CARD_KINDS.find((known) => known === item.kind);

    return kind && item.headline && item.why && item.analysis
        ? { story: item.story, kind, headline: item.headline, why: item.why, analysis: item.analysis, status: item.status }
        : undefined;
}

/** The deck with `story` at the front and the card it replaced marked, right behind it. */
function takeLead(deck: DeckCard[], story: string, time: string): DeckCard[]
{
    const next = deck.filter((card) => card.story === story).map((card) => ({ ...card, ledUntil: undefined }));
    const rest = deck.filter((card) => card.story !== story).map((card, index) => index === 0 ? { ...card, ledUntil: time } : card);

    return [...next, ...rest];
}

/** The deck cut to {@link DECK_LIMIT}, dropping from the end the cards the wire has not written or moved off the lead. */
function withinLimit(deck: DeckCard[]): DeckCard[]
{
    const kept = [...deck];

    while (kept.length > DECK_LIMIT)
    {
        const untouched = kept.filter((card, index) => index > 0 && !card.changedAt && !card.ledUntil).at(-1);

        kept.splice(untouched ? kept.indexOf(untouched) : -1, 1);
    }

    return kept;
}
