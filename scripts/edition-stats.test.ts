import { describe, expect, it } from "vitest";

import { editionStats, formatTable, runKind, runsByDate, runStats } from "./edition-stats.mjs";

const DATE = "2026-12-15";
const FILE = `bulletins/ai-morning-bulletin-${DATE}.md`;

const edition = `---
title: "AI Morning Bulletin — ${DATE}"
coverage:
  - { id: a, status: new }
  - { id: b, status: new }
  - { id: c, status: escalating }
  - { id: d, status: carryover }
cards:
  - story: a
  - story: c
finds:
  - name: x
---
## Lead

Two words [linked text](https://example.com/one) and https://example.com/two plus [again](https://example.com/one).
`;

const line = (record: object) => JSON.stringify(record);
const call = (toolName: string, input: object = {}) => ({ input, toolName, type: "tool-call" });

function transcript(prompt: string, calls: object[], turns: { input: number; output: number }[] = [])
{
    return [
        line({ config: { profile: "bulletin" }, type: "config" }),
        line({ prompt, type: "send" }),
        line({ timestamp: "2026-12-15T05:00:00.000Z", type: "loop_start" }),
        line({ message: { content: [{ text: "go", type: "text" }, ...calls], role: "assistant" }, type: "message" }),
        ...turns.map((usage) => line({ type: "turn_end", usage: { inputTokens: usage.input, outputTokens: usage.output } })),
        "not json",
        line({ timestamp: "2026-12-15T05:06:00.000Z", type: "loop_end" }),
        line({ timestamp: "2026-12-15T09:00:00.000Z", type: "loop_start" }),
        line({ timestamp: "2026-12-15T09:01:30.000Z", type: "loop_end" }),
    ].join("\n");
}

const writer = transcript("\n# Update AI Morning Bulletin — daily", [
    call("hackernews_search"), call("hackernews_top"), call("hackernews_thread"),
    call("web_search"), call("web_search"), call("github_read_file"), call("bash"),
    call("fs_write", { path: FILE }),
], [{ input: 1000, output: 10 }, { input: 3000, output: 20 }]);

describe("editionStats", () =>
{
    it("counts stories by status, cards, finds, distinct links and prose words", () =>
    {
        expect(editionStats(edition)).toEqual({ cards: 2, carryover: 1, escalating: 1, finds: 1, links: 2, new: 2, words: 8 });
    });

    it("reads an edition without the newer fields as zero", () =>
    {
        expect(editionStats("---\ntitle: x\n---\nBody.\n")).toMatchObject({ cards: 0, finds: 0, new: 0 });
    });
});

describe("runKind", () =>
{
    it("names the writer by its task and its write to the edition", () =>
    {
        expect(runKind(writer, DATE)).toBe("writer");
    });

    it("names the proofread by its task", () =>
    {
        expect(runKind(transcript("# Proofread AI Morning Bulletin", [call("fs_patch", { path: `/abs/${FILE}` })]), DATE)).toBe("proofread");
    });

    it("ignores a session that only read the edition, or wrote another date", () =>
    {
        expect(runKind(transcript("# Update AI Morning Bulletin", [call("fs_read", { path: FILE })]), DATE)).toBeUndefined();
        expect(runKind(writer, "2026-12-14")).toBeUndefined();
        expect(runKind(transcript("# Update the AI wire", [call("fs_write", { path: FILE })]), DATE)).toBeUndefined();
    });
});

describe("runStats", () =>
{
    it("tallies searches by kind, sums tokens and times only the loops", () =>
    {
        expect(runStats(writer)).toEqual({
            input: 4000,
            ms: 7.5 * 60000,
            output: 30,
            peak: 3000,
            searches: { github: 1, hn: 3, web: 2 },
            turns: 2,
        });
    });
});

describe("runsByDate", () =>
{
    it("sums a date's retried writer sessions and counts them", () =>
    {
        const runs = runsByDate([writer, writer, "unrelated"], [DATE, "2026-12-14"]);

        expect(runs.get(DATE)?.writers).toBe(2);
        expect(runs.get(DATE)?.writer?.input).toBe(8000);
        expect(runs.get(DATE)?.proofread).toBeUndefined();
        expect(runs.get("2026-12-14")?.writers).toBe(0);
    });
});

describe("formatTable", () =>
{
    it("prints a dash where no transcript was found", () =>
    {
        const table = formatTable([{ date: DATE, edition: editionStats(edition), runs: { proofreads: 0, writers: 0 } }]);

        expect(table.split("\n")[2]).toBe(`| ${DATE} | 2 | 1 | 1 | 2 | 1 | 8 | 2 | – | – | – | – | – | – | – | – |`);
    });
});
