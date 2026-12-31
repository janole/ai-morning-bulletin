import { describe, expect, it } from "vitest";

import { linksToYear, type YearEdition, yearInAi } from "./year";

function edition(date: string, stories: Record<string, string> = {}, rest: Partial<YearEdition> = {}): YearEdition
{
    return {
        cards: [],
        coverage: Object.entries(stories).map(([id, status]) => ({ id, line: `${id} on ${date}`, status, url: "https://example.com" })),
        date,
        headline: `Headline of ${date}`,
        topics: [],
        words: 100,
        ...rest,
    };
}

const archive = [
    edition("2026-07-08"),
    edition("2026-07-30"),
    edition("2026-09-19", { chips: "new", early: "new" }, { topics: ["openai", "security"] }),
    edition("2026-09-20", { early: "escalating" }),
    edition("2026-11-04", { chips: "escalating", early: "carryover" }, { topics: ["openai", "nvidia"] }),
    edition("2026-12-02", { chips: "escalating", other: "new", third: "new" }, { topics: ["nvidia", "openai"] }),
    edition("2026-12-31", { chips: "carryover", other: "escalating" }),
];

describe("yearInAi", () =>
{
    it("is not changed by a 2027 edition", () =>
    {
        const later = edition("2027-01-01", { chips: "escalating", fourth: "new", other: "new", third: "new", tomorrow: "new" }, {
            cards: [{ headline: "A new angle", kind: "policy", story: "chips", why: "Because." }],
            coverage: [{ id: "chips", line: "Renamed", status: "escalating", title: "A new name", url: "" }, ...["a", "b", "c", "d"].map((id) => ({ id, status: "new" }))],
            topics: ["anthropic", "openai"],
        });

        expect(yearInAi([later, ...archive])).toEqual(yearInAi(archive));
    });

    it("ranks stories by the editions that had news on them since 4 November", () =>
    {
        const { movers } = yearInAi(archive);

        expect(movers.map(({ editions, id }) => [id, editions])).toEqual([["other", 2], ["chips", 2], ["third", 1], ["early", 0]]);
    });

    it("finds the busiest day and counts what was new in it", () =>
    {
        expect(yearInAi(archive).busiest).toEqual({ date: "2026-12-02", fresh: 2, headline: "Headline of 2026-12-02", moved: 3 });
    });

    it("counts companies per edition and leaves other topics out", () =>
    {
        expect(yearInAi(archive).companies).toEqual([{ editions: 3, name: "OpenAI" }, { editions: 2, name: "Nvidia" }]);
    });

    it("counts the days without an edition", () =>
    {
        expect(yearInAi(archive)).toMatchObject({ editions: 7, missed: 170, stories: 4, words: 700 });
    });
});

describe("linksToYear", () =>
{
    it.each([["2026-12-30", false], ["2026-12-31", true], ["2027-01-07", true], ["2027-01-08", false]])("with %s as the newest edition: %s", (latest, linked) =>
    {
        expect(linksToYear(latest)).toBe(linked);
    });
});
