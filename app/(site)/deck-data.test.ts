import { describe, expect, it } from "vitest";

import { findsSpans, storyCards } from "./deck-data";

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

describe("findsSpans", () =>
{
    it("closes the last row at every count from three to ten", () =>
    {
        for (let stories = 3; stories <= 10; stories++)
        {
            const { three, two } = findsSpans(stories);

            // Two columns: the lead fills row one, then stories and finds fill whole rows.
            expect((stories - 1 + two) % 2).toBe(0);
            // Three columns: the 2×2 lead and two stories fill rows one and two.
            expect((stories - 3 + three) % 3).toBe(0);
        }
    });

    it("gives the finds a row of their own when the stories close theirs", () =>
    {
        expect(findsSpans(6)).toEqual({ three: 3, two: 1 });
        expect(findsSpans(9)).toEqual({ three: 3, two: 2 });
        expect(findsSpans(7)).toEqual({ three: 2, two: 2 });
        expect(findsSpans(5)).toEqual({ three: 1, two: 2 });
    });
});
