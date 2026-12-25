import { describe, expect, it } from "vitest";

import { markCards, wireUpdates } from "../../scripts/wire.mjs";
import { CARD_KINDS, type StoryCard } from "./deck-data";
import { parseSeen, seenId } from "./deck-seen";
import { DECK_LIMIT, mergeWire } from "./deck-wire";

const morning = (count: number): StoryCard[] => Array.from({ length: count }, (_, index) => ({
    story: `m${index + 1}`,
    kind: "launch",
    headline: `Morning ${index + 1}`,
    why: "Because.",
    analysis: "The morning's reading.",
    url: `https://example.com/m${index + 1}`,
    status: "new",
}));

const plain = (story: string, extra = {}) => ({ story, status: "escalating", title: story, line: "It moved.", url: `https://example.com/${story}/wire`, ...extra });
const rewrite = (story: string, extra = {}) => plain(story, { headline: `${story} rewritten`, why: "New reason.", ...extra });
const full = (story: string, extra = {}) => plain(story, { status: "new", kind: "policy", headline: `${story} arrives`, why: "It matters.", analysis: "The wire's reading.", ...extra });

/** Merges through `wireUpdates`, as the site does, so the fallbacks are tested on what it lets through. */
const merge = (cards: StoryCard[], ...updates: [string, object[]][]) => mergeWire(cards, wireUpdates({ updates: updates.map(([time, items]) => ({ time, items })) }));
const ids = (cards: { story: string }[]) => cards.map((card) => card.story);
const led = (cards: ReturnType<typeof mergeWire>) => cards.filter((card) => card.ledUntil).map((card) => [card.story, card.ledUntil]);

describe("mergeWire", () =>
{
    it("leaves the edition's cards alone without a wire, and only dates a card a plain line moved", () =>
    {
        const cards = morning(3);

        expect(merge(cards)).toEqual(cards);
        expect(merge(cards, ["13:02", [plain("m2"), plain("elsewhere")]], ["18:03", [plain("m2")]])).toEqual([
            cards[0],
            { ...cards[1], moved: { label: "Updated", time: "18:03" } },
            cards[2],
        ]);
    });

    it("adds a full card behind the lead, newest update first, whether its story is new or known", () =>
    {
        const deck = merge(morning(3), ["13:02", [full("a"), full("b", { status: "escalating" })]], ["18:03", [full("c")]]);

        expect(ids(deck)).toEqual(["m1", "c", "a", "b", "m2", "m3"]);
        expect(deck[2]).toEqual({
            story: "a", kind: "policy", headline: "a arrives", why: "It matters.", analysis: "The wire's reading.",
            url: "https://example.com/a/wire", status: "new", changedAt: "13:02", moved: { label: "Added", time: "13:02" },
        });
        expect(deck[3]?.status).toBe("escalating");
    });

    it("rewrites a card where it stands, with the source of its new words", () =>
    {
        const cards = morning(3);
        const deck = merge(cards, ["13:02", [rewrite("m2")]]);

        expect(ids(deck)).toEqual(["m1", "m2", "m3"]);
        expect(deck[1]).toEqual({ ...cards[1], headline: "m2 rewritten", why: "New reason.", url: "https://example.com/m2/wire", changedAt: "13:02", moved: { label: "Updated", time: "13:02" } });
    });

    it("rewrites a card an earlier update added", () =>
    {
        const [, card] = merge(morning(3), ["13:02", [full("a")]], ["18:03", [rewrite("a")]]);

        expect(card).toMatchObject({ story: "a", kind: "policy", headline: "a rewritten", analysis: "The wire's reading.", changedAt: "18:03", moved: { label: "Updated", time: "18:03" } });
    });

    it("moves the replaced lead to second place and marks it", () =>
    {
        const added = merge(morning(3), ["13:02", [full("a"), full("b", { lead: true })]]);
        const raised = merge(morning(3), ["13:02", [rewrite("m3", { lead: true })]]);

        expect(ids(added)).toEqual(["b", "m1", "a", "m2", "m3"]);
        expect(led(added)).toEqual([["m1", "13:02"]]);
        expect(ids(raised)).toEqual(["m3", "m1", "m2"]);
        expect(led(raised)).toEqual([["m1", "13:02"]]);
    });

    it("takes two lead changes in one day, each replaced lead keeping its own time", () =>
    {
        const twice = merge(morning(3), ["13:02", [full("a", { lead: true })]], ["18:03", [full("c"), full("b", { lead: true })]]);
        const back = merge(morning(3), ["13:02", [full("a", { lead: true })]], ["18:03", [rewrite("m1", { lead: true })]]);

        expect(ids(twice)).toEqual(["b", "a", "m1", "c", "m2", "m3"]);
        expect(led(twice)).toEqual([["a", "18:03"], ["m1", "13:02"]]);
        expect(ids(back)).toEqual(["m1", "a", "m2", "m3"]);
        expect(led(back)).toEqual([["a", "18:03"]]);
    });

    it("keeps the replaced lead second when a later update adds a card", () =>
    {
        expect(ids(merge(morning(3), ["13:02", [full("a", { lead: true })]], ["18:03", [full("b")]]))).toEqual(["a", "m1", "b", "m2", "m3"]);
    });

    it("rewrites the current lead without marking anything as replaced", () =>
    {
        for (const deck of [merge(morning(3), ["13:02", [rewrite("m1")]]), merge(morning(3), ["13:02", [rewrite("m1", { lead: true })]])])
        {
            expect(ids(deck)).toEqual(["m1", "m2", "m3"]);
            expect(deck[0]?.headline).toBe("m1 rewritten");
            expect(led(deck)).toEqual([]);
        }
    });

    it("holds the deck to ten, dropping the last card still as the morning wrote it", () =>
    {
        const deck = merge(morning(10), ["13:02", [full("a"), full("b", { lead: true })]]);
        const kept = merge(morning(10), ["13:02", [full("a")]], ["18:03", [rewrite("m10")]]);
        const raised = merge(morning(10), ["13:02", [full("a"), rewrite("m10", { lead: true })]]);

        expect(DECK_LIMIT).toBe(10);
        expect(ids(deck)).toEqual(["b", "m1", "a", "m2", "m3", "m4", "m5", "m6", "m7", "m8"]);
        expect(ids(kept)).toEqual(["m1", "a", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m10"]);
        expect(ids(raised)).toEqual(["m10", "m1", "a", "m2", "m3", "m4", "m5", "m6", "m7", "m8"]);
        expect(merge(morning(9), ["13:02", [full("a")]])).toHaveLength(10);
    });

    it("falls back to the plain line for a card that should not have been published", () =>
    {
        const cards = morning(3);

        // A kind the site does not know, and a rewrite of a story without a card: no card, and no lead.
        expect(merge(cards, ["13:02", [full("a", { kind: "rumour", lead: true }), rewrite("b", { lead: true })]])).toEqual(cards);
        // A full card for a story that has one: a rewrite, whatever its kind.
        expect(merge(cards, ["13:02", [full("m2", { kind: "rumour" })]])[1]).toMatchObject({ kind: "launch", headline: "m2 arrives", analysis: "The morning's reading." });
        // Two leads in one update: the first card that can lead does.
        const deck = merge(cards, ["13:02", [full("a", { kind: "rumour", lead: true }), full("b", { lead: true }), rewrite("m3", { lead: true })]]);

        expect(ids(deck)).toEqual(["b", "m1", "m2", "m3"]);
        expect(led(deck)).toEqual([["m1", "13:02"]]);
        // The same new story twice in one update, and a day whose edition has no cards.
        expect(ids(merge(cards, ["13:02", [full("a"), full("a")]]))).toEqual(["m1", "a", "m2", "m3"]);
        expect(merge([], ["13:02", [full("a")]])).toEqual([]);
    });
});

describe("a card's seen mark", () =>
{
    const marks = (cards: ReturnType<typeof mergeWire>) => cards.map((card) => seenId(card.story, card.changedAt));
    const all = JSON.stringify(marks(merge(morning(3))));

    it("clears when the wire rewrites the card, and again when it does so later", () =>
    {
        const once = marks(merge(morning(3), ["13:02", [rewrite("m2")]]));
        const twice = marks(merge(morning(3), ["13:02", [rewrite("m2")]], ["18:03", [rewrite("m2")]]));

        expect([...parseSeen(all, once)]).toEqual(["m1", "m3"]);
        expect([...parseSeen(JSON.stringify(once), twice)]).toEqual(["m1", "m3"]);
    });

    it("stays when a plain line moves the story or another card takes the lead", () =>
    {
        expect(parseSeen(all, marks(merge(morning(3), ["13:02", [plain("m2")]]))).size).toBe(3);
        expect([...parseSeen(all, marks(merge(morning(3), ["13:02", [full("a", { lead: true })]])))]).toEqual(["m1", "m2", "m3"]);
    });
});

describe("markCards, which tells the next morning what was a card", () =>
{
    /** The items the ledger marks, and those whose text the deck shows after each update. */
    const both = (cards: StoryCard[], ...updates: [string, object[]][]) =>
    {
        const parsed = wireUpdates({ updates: updates.map(([time, items]) => ({ time, items })) });
        const marked = markCards(parsed, ids(cards), CARD_KINDS).flatMap(({ items, time }) => items.filter((item) => item.card).map((item) => `${time} ${item.story} ${item.card}`));
        const shown = parsed.flatMap(({ time }, index) =>
        {
            const before = ids(mergeWire(cards, parsed.slice(0, index)));

            return mergeWire(cards, parsed.slice(0, index + 1))
                .filter((card) => card.changedAt === time)
                .map((card) => `${time} ${card.story} ${before.includes(card.story) ? "rewritten" : "added"}`);
        });

        return { marked: marked.sort(), shown: shown.sort() };
    };

    it("marks what mergeWire shows: added cards, and rewrites of the morning's or the wire's", () =>
    {
        const { marked, shown } = both(morning(3), ["13:02", [full("a"), rewrite("m2"), plain("m3")]], ["18:03", [rewrite("a"), full("b", { status: "escalating" }), full("m1", { status: "escalating" })]]);

        expect(marked).toEqual(["13:02 a added", "13:02 m2 rewritten", "18:03 a rewritten", "18:03 b added", "18:03 m1 rewritten"]);
        expect(marked).toEqual(shown);
    });

    it("leaves unmarked what the deck does not show", () =>
    {
        const malformed: [string, object[]] = ["13:02", [full("a", { kind: "gossip" }), full("b", { analysis: "" }), rewrite("elsewhere")]];

        expect(both(morning(3), malformed)).toEqual({ marked: [], shown: [] });
        expect(both([], ["13:02", [full("a")]])).toEqual({ marked: [], shown: [] });
        expect(both(morning(3), ["13:02", [full("a"), full("a")]])).toEqual({ marked: ["13:02 a added"], shown: ["13:02 a added"] });
    });
});
