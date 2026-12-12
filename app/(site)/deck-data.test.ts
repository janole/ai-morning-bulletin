import { describe, expect, it } from "vitest";

import { storyCards } from "./deck-data";

const coverage = [
    { id: "a", line: "A happened.", url: "https://a.example/", status: "new" },
    { id: "b", line: "B moved.", url: "https://b.example/", status: "escalating" },
    { id: "c", line: "C again.", url: "https://c.example/", status: "carryover" },
];

describe("storyCards", () =>
{
    it("joins each card to its coverage entry's link and status, in deck order", () =>
    {
        const cards = storyCards({
            coverage,
            cards: [
                { story: "b", kind: "policy", headline: "B moves", why: "Because." },
                { story: "a", kind: "launch", headline: " A ships ", why: "It matters." },
            ],
        });

        expect(cards).toEqual([
            { story: "b", kind: "policy", headline: "B moves", why: "Because.", url: "https://b.example/", status: "escalating" },
            { story: "a", kind: "launch", headline: "A ships", why: "It matters.", url: "https://a.example/", status: "new" },
        ]);
    });

    it("drops cards doctor would fail rather than printing them half-made", () =>
    {
        const cards = storyCards({
            coverage,
            cards: [
                { story: "c", kind: "launch", headline: "Carried", why: "No card." },
                { story: "missing", kind: "launch", headline: "Nowhere", why: "No entry." },
                { story: "a", kind: "rumour", headline: "Bad kind", why: "No." },
                { story: "a", kind: "launch", headline: "", why: "No headline." },
                { story: "a", kind: "launch", headline: "First", why: "Kept." },
                { story: "a", kind: "launch", headline: "Duplicate", why: "Dropped." },
            ],
        });

        expect(cards.map((card) => card.headline)).toEqual(["First"]);
    });

    it("returns an empty deck for an edition written before the field", () =>
    {
        expect(storyCards({ coverage })).toEqual([]);
        expect(storyCards({})).toEqual([]);
    });
});
