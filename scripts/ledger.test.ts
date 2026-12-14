import { describe, expect, it } from "vitest";

import { formatFindFacets, formatIndex, formatStory, search, tiers } from "./ledger.mjs";
import { storyIndex } from "./story-index.mjs";

const entry = (id: string, status: string, line = `${id} line.`, url = `https://example.com/${id}`) => ({ id, line, status, url });

describe("storyIndex", () =>
{
    it("folds every edition into one entry per id, the latest edition winning", () =>
    {
        const index = storyIndex([
            { coverage: [entry("pentagon-dispute", "carryover", "Held.", "https://example.com/new")], date: "2026-10-10" },
            { coverage: [entry("pentagon-dispute", "new", "Began.", "https://example.com/old")], date: "2026-09-23" },
            { coverage: [entry("pentagon-dispute", "escalating", "Moved.", "https://example.com/new")], date: "2026-10-06" },
        ]);

        expect(index.get("pentagon-dispute")).toEqual({
            first: "2026-09-23",
            id: "pentagon-dispute",
            last: "2026-10-10",
            line: "Held.",
            moved: "2026-10-06",
            status: "carryover",
            url: "https://example.com/new",
        });
    });

    it("dates a story first seen as a carryover from the first edition that recorded it", () =>
    {
        const index = storyIndex([{ coverage: [entry("old-story", "carryover")], date: "2026-09-19" }]);

        expect(index.get("old-story")?.moved).toBe("2026-09-19");
    });

    it("skips editions with no ledger and entries with no id", () =>
    {
        expect(storyIndex([{ coverage: undefined, date: "2026-07-08" }, { coverage: [{ line: "x" }], date: "2026-09-20" }]).size).toBe(0);
    });
});

describe("tiers", () =>
{
    const index = storyIndex([
        { coverage: [entry("dormant-story", "new"), entry("dated-story", "new", "Hearing on November 20.")], date: "2026-10-01" },
        { coverage: [entry("fresh-story", "new")], date: "2026-11-02" },
    ]);

    it("prints in full what moved this week or holds a date within the window, and lists the rest", () =>
    {
        const { dormant, recent } = tiers(index, "2026-11-04", "2026-11-02");

        expect(recent.map((story) => story.id)).toEqual(["fresh-story", "dated-story"]);
        expect(dormant.map((story) => story.id)).toEqual(["dormant-story"]);
    });

    it("counts the latest ledger as live only once ledgers list what an edition covered", () =>
    {
        const late = storyIndex([{ coverage: [entry("printed-carryover", "carryover")], date: "2026-10-01" }, { coverage: [entry("printed-carryover", "carryover")], date: "2026-11-05" }]);

        expect(tiers(late, "2026-11-20", "2026-11-05").recent.map((story) => story.id)).toEqual(["printed-carryover"]);
        expect(tiers(late, "2026-11-20", "2026-11-03").recent).toEqual([]);
    });
});

describe("formatIndex", () =>
{
    it("gives a full story its line and URL verbatim, and a dormant one a single row", () =>
    {
        const index = storyIndex([
            { coverage: [entry("dormant-story", "new")], date: "2026-09-01" },
            { coverage: [entry("fresh-story", "new", "A fact.", "https://example.com/a?b=1")], date: "2026-11-03" },
        ]);
        const text = formatIndex(index, "2026-11-04", "2026-11-03", 2);

        expect(text).toContain("  A fact.\n  https://example.com/a?b=1");
        expect(text).toContain("- `dormant-story` (moved 2026-09-01)");
        expect(text).not.toContain("https://example.com/dormant-story");
    });

    it("names a pending date on the story that holds it", () =>
    {
        const [story] = tiers(storyIndex([{ coverage: [entry("dated-story", "new", "Hearing on November 20.")], date: "2026-10-01" }]), "2026-11-04", "2026-10-01").recent;

        expect(formatStory(story)).toContain("November 20 pending in 16 days");
    });

    it("prints a story's title, in full and on a dormant row", () =>
    {
        const index = storyIndex([
            { coverage: [{ ...entry("dormant-story", "new"), title: "A dormant story" }, entry("untitled-story", "new")], date: "2026-09-01" },
            { coverage: [{ ...entry("fresh-story", "new", "A fact."), title: "A fresh story" }], date: "2026-11-03" },
        ]);
        const text = formatIndex(index, "2026-11-04", "2026-11-03", 2);

        expect(text).toContain("  title: A fresh story\n  A fact.");
        expect(text).toContain("- `dormant-story` (moved 2026-09-01): A dormant story");
        expect(text).toContain("- `untitled-story` (moved 2026-09-01)\n");
        expect(formatStory({ ...index.get("untitled-story")!, line: "x" })).toContain("title: (none yet)");
    });
});

describe("search", () =>
{
    it("matches id, line or URL, case-insensitively", () =>
    {
        const index = storyIndex([{ coverage: [entry("anthropic-pentagon-dispute", "new", "The Pentagon ceased using Claude."), entry("other", "new")], date: "2026-10-01" }]);

        expect(search(index, "PENTAGON").map((story) => story.id)).toEqual(["anthropic-pentagon-dispute"]);
        expect(search(index, "example.com/other").map((story) => story.id)).toEqual(["other"]);
    });

    it("matches a title", () =>
    {
        const index = storyIndex([{ coverage: [entry("copilot-retirements", "new")], date: "2026-10-01" }], { "copilot-retirements": "GitHub retires models from Copilot" });

        expect(search(index, "retires models").map((story) => story.id)).toEqual(["copilot-retirements"]);
    });
});

describe("formatFindFacets", () =>
{
    it("lists every category and the tags in use with their counts", () =>
    {
        const out = formatFindFacets([["mcp", 3], ["rust", 1]]);

        expect(out).toMatch(/- `agents`: /);
        expect(out).toMatch(/- `apps`: /);
        expect(out).toMatch(/Tags: mcp \(3\), rust \(1\)/);
    });
});
