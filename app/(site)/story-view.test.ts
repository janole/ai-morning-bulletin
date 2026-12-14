import { describe, expect, it } from "vitest";

import type { Thread } from "../../scripts/story-index.mjs";
import { beatAnchor, editionCount, storyFacts, storySources, storyState, storyStrip, storyTimeline } from "./story-view";

const beat = (date: string, status: string, line = "Same line.", url = `https://example.com/${date}`) => ({ date, line, status, url });

/** A thread as `storyThreads` would fold it from these beats. */
function thread([first, ...rest]: [ReturnType<typeof beat>, ...ReturnType<typeof beat>[]]): Thread
{
    const beats = [first, ...rest];
    const last = beats.at(-1) ?? first;
    const moved = [...beats].reverse().find((b) => b.status !== "carryover") ?? first;

    return { id: "s", beats, first: first.date, last: last.date, moved: moved.date, status: last.status, line: last.line, url: last.url };
}

const editions = ["2026-11-20", "2026-11-21", "2026-11-22", "2026-11-23", "2026-11-24", "2026-11-25", "2026-11-26"];

describe("storyState", () =>
{
    it("derives the chip from the beats and the newest edition", () =>
    {
        expect(storyState(thread([beat("2026-11-26", "new")]), "2026-11-26").label).toBe("Reported once");
        expect(storyState(thread([beat("2026-11-20", "new"), beat("2026-11-26", "escalating")]), "2026-11-26")).toEqual({ label: "Developing", tone: "moving" });
        expect(storyState(thread([beat("2026-11-20", "new"), beat("2026-11-26", "carryover")]), "2026-11-26").label).toBe("Carried");
        expect(storyState(thread([beat("2026-11-20", "new"), beat("2026-11-22", "escalating")]), "2026-11-26")).toEqual({ label: "Quiet since 22 Nov", tone: "quiet" });
    });
});

describe("storyTimeline", () =>
{
    it("folds carry runs, keeps rewordings, and gives gaps and a quiet tail rows of their own", () =>
    {
        const story = thread([
            beat("2026-11-20", "new", "Began."),
            beat("2026-11-21", "carryover", "Began."),
            beat("2026-11-22", "carryover", "Began, reworded."),
            beat("2026-11-24", "escalating", "Moved."),
        ]);
        const rows = storyTimeline(story, editions);

        expect(rows.map((row) => row.kind)).toEqual(["move", "carried", "absent", "move", "quiet"]);
        expect(rows[1]).toMatchObject({ count: 2, from: "2026-11-21", to: "2026-11-22" });
        const run = rows[1];

        expect(run?.kind === "carried" && run.rewordings.map((b) => b.date)).toEqual(["2026-11-22"]);
        expect(rows[2]).toMatchObject({ count: 1, from: "2026-11-23" });
        expect(rows[4]).toMatchObject({ count: 2, from: "2026-11-25", to: "2026-11-26" });
    });

    it("does not call an edition from before 2026-11-04 absent: its ledger cannot say", () =>
    {
        const rows = storyTimeline(thread([beat("2026-11-02", "new"), beat("2026-11-05", "escalating")]), ["2026-11-02", "2026-11-03", "2026-11-04", "2026-11-05"]);

        expect(rows.map((row) => row.kind)).toEqual(["move", "unrecorded", "absent", "move"]);
    });
});

describe("storyStrip", () =>
{
    it("draws one tick per edition from the first report", () =>
    {
        const ticks = storyStrip(thread([beat("2026-11-21", "new"), beat("2026-11-22", "carryover"), beat("2026-11-24", "escalating")]), editions);

        expect(ticks.map((tick) => tick.kind)).toEqual(["first", "carried", "absent", "move", "absent", "absent"]);
    });
});

describe("storyFacts and storySources", () =>
{
    it("counts moves and days, and lists each source once", () =>
    {
        const story = thread([beat("2026-11-20", "new", "A", "https://a.example"), beat("2026-11-21", "carryover", "A", "https://a.example"), beat("2026-11-23", "escalating", "B", "https://b.example")]);

        expect(storyFacts(story, "2026-11-26")).toEqual({ editions: 3, moves: 2, sinceMove: 3, spanDays: 4 });
        expect(storySources(story)).toEqual([{ date: "2026-11-20", url: "https://a.example" }, { date: "2026-11-23", url: "https://b.example" }]);
    });
});

describe("wire beats", () =>
{
    it("share their edition's tick and count, and get an anchor of their own", () =>
    {
        const story = thread([beat("2026-11-20", "new"), { ...beat("2026-11-20", "escalating", "Moved at noon."), time: "13:05" } as ReturnType<typeof beat>]);

        expect(editionCount(story)).toBe(1);
        expect(storyFacts(story, "2026-11-20")).toMatchObject({ editions: 1, moves: 2 });
        expect(storyStrip(story, ["2026-11-20"])).toEqual([{ date: "2026-11-20", kind: "first", anchor: "beat-2026-11-20" }]);
        expect(story.beats.map(beatAnchor)).toEqual(["beat-2026-11-20", "beat-2026-11-20-1305"]);
    });

    it("make a carried day a move, anchored on the wire's row", () =>
    {
        const story = thread([beat("2026-11-20", "new"), beat("2026-11-21", "carryover"), { ...beat("2026-11-21", "escalating"), time: "18:10" } as ReturnType<typeof beat>]);

        expect(storyStrip(story, ["2026-11-20", "2026-11-21"]).at(-1)).toEqual({ date: "2026-11-21", kind: "move", anchor: "beat-2026-11-21-1810" });
    });
});
