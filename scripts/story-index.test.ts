import { describe, expect, it } from "vitest";

import { foldTimeline, storyThreads } from "./story-index.mjs";

const entry = (id: string, status: string, line = `${id} line.`, url = `https://example.com/${id}`) => ({ id, line, status, url });
const beat = (date: string, status: string, line = `${date} line.`) => ({ date, line, status, url: `https://example.com/${date}` });

describe("storyThreads", () =>
{
    it("keeps every edition that touched a story, oldest first", () =>
    {
        const [thread] = storyThreads([
            { coverage: [entry("astra", "carryover", "Held.")], date: "2026-11-06" },
            { coverage: [entry("astra", "new", "Began.")], date: "2026-11-04" },
            { coverage: [entry("astra", "escalating", "Moved.")], date: "2026-11-05" },
        ]);

        expect(thread?.beats.map((b) => `${b.date}:${b.status}`)).toEqual(["2026-11-04:new", "2026-11-05:escalating", "2026-11-06:carryover"]);
        expect(thread).toMatchObject({ first: "2026-11-04", last: "2026-11-06", line: "Held.", moved: "2026-11-05", status: "carryover" });
    });

    it("drops the copy-forward era's carryovers but keeps a story's first record", () =>
    {
        const [inherited, copied] = storyThreads([
            { coverage: [entry("copied", "new"), entry("inherited", "carryover")], date: "2026-10-01" },
            { coverage: [entry("copied", "carryover"), entry("inherited", "carryover")], date: "2026-10-02" },
            { coverage: [entry("copied", "escalating")], date: "2026-10-03" },
            { coverage: [entry("inherited", "carryover")], date: "2026-11-04" },
        ]).sort((a, b) => b.id.localeCompare(a.id));

        expect(copied?.beats.map((b) => b.date)).toEqual(["2026-10-01", "2026-10-03"]);
        expect(inherited?.beats.map((b) => b.date)).toEqual(["2026-10-01", "2026-11-04"]);
    });

    it("orders threads by their latest movement and takes the headline from the latest card", () =>
    {
        const threads = storyThreads([
            { coverage: [entry("older", "new"), entry("newer", "new")], date: "2026-12-13", cards: [{ headline: "First take", story: "newer" }] },
            { coverage: [entry("newer", "escalating"), entry("older", "carryover")], date: "2026-12-14", cards: [{ headline: "Second take", story: "newer" }] },
        ]);

        expect(threads.map((t) => t.id)).toEqual(["newer", "older"]);
        expect(threads[0]?.headline).toBe("Second take");
        expect(threads[1]).not.toHaveProperty("headline");
    });
});

describe("foldTimeline", () =>
{
    it("folds a run of carryovers into one row and leaves a lone carryover alone", () =>
    {
        const timeline = foldTimeline([
            beat("2026-11-04", "new"),
            beat("2026-11-05", "carryover"),
            beat("2026-11-06", "carryover"),
            beat("2026-11-07", "carryover", "Latest held."),
            beat("2026-11-08", "escalating"),
            beat("2026-11-09", "carryover"),
        ]);

        expect(timeline.map((row) => row.kind)).toEqual(["beat", "carried", "beat", "beat"]);
        expect(timeline[1]).toEqual({ count: 3, from: "2026-11-05", kind: "carried", line: "Latest held.", to: "2026-11-07", url: "https://example.com/2026-11-07" });
        expect(timeline[3]).toMatchObject({ date: "2026-11-09", kind: "beat", status: "carryover" });
    });
});
