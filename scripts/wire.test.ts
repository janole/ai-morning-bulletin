import { describe, expect, it } from "vitest";

import { appendsOnly, checkWire, lineWords } from "./doctor-wire.mjs";
import { clockIn, draftProblem, precheck, wireSubject } from "./publish-wire.mjs";
import { storyThreads } from "./story-index.mjs";
import { formatWire, parseWire, wireLedgers, wireUpdates } from "./wire.mjs";

const item = (story: string, status: "new" | "escalating" = "escalating", extra: Record<string, unknown> = {}) => ({ story, status, line: `${story} moved.`, url: `https://example.com/${story}/wire`, ...extra });
const known = new Map([["astra", { url: "https://example.com/astra" }]]);
const errors = (findings: { level: string; message: string }[]) => findings.filter((f) => f.level === "error").map((f) => f.message);

describe("wireUpdates", () =>
{
    it("keeps what would print whole and drops the rest", () =>
    {
        const { value } = parseWire([
            "updates:",
            "  - time: \"13:05\"",
            "    items:",
            "      - { story: astra, status: escalating, line: \"  Shipped\\n  today. \", url: https://example.com/a }",
            "      - { story: half, status: escalating, line: '', url: https://example.com/b }",
            "      - { story: carried, status: carryover, line: Nothing new., url: https://example.com/c }",
            "  - time: later",
            "    items: [{ story: astra, status: escalating, line: x, url: https://example.com/d }]",
        ].join("\n"));

        expect(wireUpdates(value)).toEqual([{ time: "13:05", items: [{ story: "astra", status: "escalating", line: "Shipped today.", url: "https://example.com/a" }] }]);
    });

    it("reads a missing or broken file as no wire", () =>
    {
        expect(wireUpdates(undefined)).toEqual([]);
        expect(parseWire("updates: [").error).toMatch(/not valid YAML/);
    });
});

describe("wire beats on a thread", () =>
{
    it("follow their day's edition, in time order, carrying the time", () =>
    {
        const ledgers = [
            ...wireLedgers("2026-12-14", [
                { time: "18:10", items: [item("astra")] },
                { time: "13:05", items: [item("fresh", "new", { title: "A fresh story" })] },
            ]),
            { date: "2026-12-14", coverage: [{ id: "astra", status: "new", line: "Began.", url: "https://example.com/astra" }] },
        ];
        const threads = storyThreads(ledgers);
        const astra = threads.find((thread) => thread.id === "astra");
        const fresh = threads.find((thread) => thread.id === "fresh");

        expect(astra?.beats.map((beat) => `${beat.status}@${beat.time ?? "edition"}`)).toEqual(["new@edition", "escalating@18:10"]);
        expect(astra?.line).toBe("astra moved.");
        expect(fresh).toMatchObject({ first: "2026-12-14", title: "A fresh story", status: "new" });
    });
});

describe("formatWire", () =>
{
    const days = [{ date: "2026-12-14", updates: [{ time: "13:05", items: [item("fresh", "new", { title: "A fresh story" }), item("astra")] }] }];

    it("prints the latest edition's day for the next morning", () =>
    {
        const text = formatWire(days, "2026-12-14");

        expect(text).toContain("## Wire since the 2026-12-14 edition (2)");
        expect(text).toContain("- `fresh` — wire new at 13:05 on 2026-12-14\n  title: A fresh story");
        expect(text).toContain("title: (as in the index)");
        expect(text).toContain("https://example.com/astra/wire");
    });

    it("prints nothing for an older day or a day without wire", () =>
    {
        expect(formatWire(days, "2026-12-15")).toBe("");
        expect(formatWire([], "2026-12-14")).toBe("");
    });
});

describe("checkWire", () =>
{
    const file = (...updates: unknown[]) => ({ updates });

    it("passes a clean file", () =>
    {
        expect(checkWire(file({ time: "13:05", items: [item("astra"), item("fresh", "new", { title: "A fresh story" })] }), known, true)).toEqual([]);
    });

    it("lets a later update move a story an earlier one opened", () =>
    {
        expect(errors(checkWire(file({ time: "13:05", items: [item("fresh", "new", { title: "Fresh" })] }, { time: "18:10", items: [item("fresh", "escalating", { url: "https://example.com/fresh/later" })] }), known, true))).toEqual([]);
    });

    it("fails a day without an edition, too many updates, and times out of order", () =>
    {
        const found = errors(checkWire(file({ time: "13:05", items: [item("astra")] }, { time: "12:00", items: [item("astra")] }, { time: "18:00", items: [item("astra")] }), known, false));

        expect(found).toEqual(expect.arrayContaining([
            expect.stringMatching(/no edition for this day/),
            expect.stringMatching(/3 updates, over the 2/),
            expect.stringMatching(/12:00 is not after/),
        ]));
    });

    it("fails continuity: a new story the index has, an escalation nobody recorded, an old source", () =>
    {
        const found = errors(checkWire(file({ time: "13:05", items: [
            item("astra", "new", { title: "Astra" }),
            item("ghost"),
        ] }, { time: "18:00", items: [item("astra", "escalating", { url: "https://example.com/astra" })] }), known, true));

        expect(found).toEqual([
            expect.stringMatching(/item 1 \(`astra`\) is new, but the index already has it/),
            expect.stringMatching(/item 2 \(`ghost`\) is escalating, but no edition/),
            expect.stringMatching(/cites the story's existing source/),
        ]);
    });

    it("fails the item's shape: status, title, line, url, keys and engagement counts", () =>
    {
        const long = Array.from({ length: 41 }, (_, i) => `w${i}`).join(" ");
        const found = errors(checkWire(file({ time: "13:05", items: [
            { story: "a-one", status: "carryover", line: "x", url: "https://example.com/1" },
            { story: "b-two", status: "new", line: long, url: "not a url", why: "extra" },
            { story: "astra", status: "escalating", line: "It drew 900 points on HN.", url: "https://example.com/3", title: "See [here](https://x.y)" },
        ] }), known, true));

        expect(found).toEqual(expect.arrayContaining([
            expect.stringMatching(/`status` must be new or escalating/),
            expect.stringMatching(/unknown key why/),
            expect.stringMatching(/line is 41 words, over the hard cap of 40/),
            expect.stringMatching(/`url` must be one http\(s\) link/),
            expect.stringMatching(/is new and has no `title`/),
            expect.stringMatching(/title carries a link/),
            expect.stringMatching(/HN engagement count/),
        ]));
    });

    it("warns on a line over budget without failing it", () =>
    {
        const line = Array.from({ length: 33 }, (_, i) => `w${i}`).join(" ");
        const findings = checkWire(file({ time: "13:05", items: [{ ...item("astra"), line }] }), known, true);

        expect(lineWords(line)).toBe(33);
        expect(findings).toEqual([expect.objectContaining({ level: "warn", message: expect.stringMatching(/33 words, over the 30 budget/) })]);
    });
});

describe("appendsOnly", () =>
{
    const one = { time: "13:05", items: [item("astra")] };

    it("allows appending and refuses rewriting a published update", () =>
    {
        expect(appendsOnly(undefined, { updates: [one] })).toBe(true);
        expect(appendsOnly({ updates: [one] }, { updates: [one, { time: "18:00", items: [] }] })).toBe(true);
        expect(appendsOnly({ updates: [one] }, { updates: [{ ...one, time: "13:06" }] })).toBe(false);
        expect(appendsOnly({ updates: [one] }, { updates: [] })).toBe(false);
    });
});

describe("the wire pipeline", () =>
{
    const facts = { committed: 0, date: "2026-12-14", foreign: [], published: true, unpushed: [] };

    it("runs only on a clean, published day with room left", () =>
    {
        expect(precheck(facts)).toEqual({});
        expect(precheck({ ...facts, unpushed: ["feat: something"] })).toMatchObject({ stop: "human" });
        expect(precheck({ ...facts, foreign: ["reviews/models/x.md"] })).toMatchObject({ skip: true });
        expect(precheck({ ...facts, published: false })).toMatchObject({ skip: true, reason: expect.stringMatching(/not published yet/) });
        expect(precheck({ ...facts, committed: 2 })).toMatchObject({ skip: true, reason: expect.stringMatching(/already has 2 updates/) });
    });

    it("accepts exactly one appended update, timed inside the writer's run", () =>
    {
        const one = { time: "13:05", items: [item("astra")] };
        const window = { from: "13:00", to: "13:12" };

        expect(draftProblem(undefined, { updates: [one] }, window)).toBeUndefined();
        expect(draftProblem({ updates: [one] }, { updates: [{ ...one, line: "x" }] }, window)).toMatch(/changes or removes/);
        expect(draftProblem(undefined, { updates: [one, { ...one, time: "13:06" }] }, window)).toMatch(/adds 2 updates/);
        expect(draftProblem(undefined, { updates: [{ ...one, time: "09:00" }] }, window)).toMatch(/not between 13:00 and 13:12/);
    });

    it("names the commit and reads the Berlin clock", () =>
    {
        expect(wireSubject("2026-12-14", "13:05")).toBe("feat: add the 2026-12-14 wire update at 13:05");
        expect(clockIn(new Date("2026-12-14T12:05:00Z"))).toBe("13:05");
        expect(clockIn(new Date("2026-07-14T11:05:00Z"))).toBe("13:05");
    });
});
