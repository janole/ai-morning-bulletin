import { describe, expect, it } from "vitest";

import { appendsOnly, checkWire, lineWords } from "./doctor-wire.mjs";
import { clockIn, draftProblem, needsCheck, precheck, wireSubject } from "./publish-wire.mjs";
import { storyThreads } from "./story-index.mjs";
import { formatWire, markCards, parseWire, wireLedgers, wireUpdates } from "./wire.mjs";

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

describe("formatWire, after a day with wire cards", () =>
{
    const card = { headline: "Fresh arrives", why: "It matters." };
    const print = (...items: object[]) => formatWire([{ date: "2026-12-14", updates: markCards(wireUpdates({ updates: [{ time: "13:05", items }] }), ["astra"], ["policy"]) }], "2026-12-14");

    it("marks an added and a rewritten card with the text readers saw, and says what the mark means", () =>
    {
        const text = print(item("fresh", "new", { title: "A fresh story", kind: "policy", analysis: "A reading.", ...card }), item("astra", "escalating", card), item("other"));

        expect(text).toContain("https://example.com/fresh/wire\n  card added: Fresh arrives | It matters.");
        expect(text).toContain("https://example.com/astra/wire\n  card rewritten: Fresh arrives | It matters.");
        expect(text).toMatch(/other\/wire\n$/);
        expect(text).toContain("Exception: an item with a `card` line");
    });

    it("says nothing about cards when no item was one", () =>
    {
        const lines = [item("fresh", "new", { title: "A fresh story" }), item("astra")];

        expect(print(...lines)).toBe(formatWire([{ date: "2026-12-14", updates: wireUpdates({ updates: [{ time: "13:05", items: lines }] }) }], "2026-12-14"));
        expect(print(...lines)).not.toMatch(/card/);
        expect(print(item("fresh", "new", { title: "A fresh story", kind: "policy", ...card }))).not.toMatch(/card/);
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
            { story: "b-two", status: "new", line: long, url: "not a url", note: "extra" },
            { story: "astra", status: "escalating", line: "It drew 900 points on HN.", url: "https://example.com/3", title: "See [here](https://x.y)" },
        ] }), known, true));

        expect(found).toEqual(expect.arrayContaining([
            expect.stringMatching(/`status` must be new or escalating/),
            expect.stringMatching(/unknown key note/),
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

describe("checkWire, with cards on", () =>
{
    const file = (...updates: unknown[]) => ({ updates });
    const words = (count: number) => Array.from({ length: count }, (_, i) => `w${i}`).join(" ");
    const full = { kind: "launch", headline: "Fresh ships", why: "It matters.", analysis: words(80) };
    const rewrite = { headline: "Astra ships to everyone", why: "It matters more." };
    const fresh = (extra: Record<string, unknown> = full) => item("fresh", "new", { title: "Fresh", ...extra });
    const stories = new Map([...known, ["borealis", { url: "https://example.com/borealis" }], ["older", { url: "https://example.com/older" }]]);
    const check = (...updates: unknown[]) => checkWire(file(...updates), stories, true, { cards: true, deck: ["borealis", "astra"] });
    const at = (time: string, ...items: unknown[]) => ({ time, items });

    it("is on by default; switched off, a card field is an unknown key", () =>
    {
        const off = { cards: false };

        expect(errors(checkWire(file(at("13:05", fresh())), stories, true))).toEqual([]);
        expect(errors(checkWire(file(at("13:05", fresh())), stories, true, off))).toEqual([expect.stringMatching(/unknown keys kind, headline, why, analysis; an item is story, status, title, line, url$/)]);
        expect(errors(checkWire(file(at("13:05", item("astra", "escalating", { lead: true }))), stories, true, off))).toEqual([expect.stringMatching(/unknown key lead/)]);
    });

    it("passes a new card, a card update and a plain line", () =>
    {
        expect(check(at("13:05", fresh(), item("astra", "escalating", rewrite), item("older")))).toEqual([]);
    });

    it("fails an incomplete card, naming what is missing", () =>
    {
        expect(errors(check(at("13:05", fresh({ headline: "Fresh ships", why: " " }), item("astra", "escalating", { headline: "Astra ships" }))))).toEqual([
            expect.stringMatching(/`fresh`.*missing `kind`/),
            expect.stringMatching(/`fresh`.*missing `why`/),
            expect.stringMatching(/`fresh`.*missing `analysis`/),
            expect.stringMatching(/`astra`.*missing `why`/),
        ]);
    });

    it("holds a card to the morning's kinds and limits", () =>
    {
        const findings = check(at("13:05", fresh({ kind: "rumour", headline: "x".repeat(91), why: words(26), analysis: words(151) })));

        expect(errors(findings)).toEqual([
            expect.stringMatching(/kind `rumour` is not one of/),
            expect.stringMatching(/headline is 91 chars, over the hard cap of 90/),
            expect.stringMatching(/why runs 26 words, over the hard cap of 25/),
            expect.stringMatching(/analysis runs 151 words, over the hard cap of 150/),
        ]);
        expect(errors(check(at("13:05", fresh({ ...full, why: "See https://example.com, 900 points on HN." }))))).toEqual([
            expect.stringMatching(/`why` carries a link/),
            expect.stringMatching(/why prints an HN engagement count/),
        ]);
    });

    it("gives a known story with no card today a full card, which later updates may rewrite and which may lead", () =>
    {
        const later = item("older", "escalating", { ...rewrite, url: "https://example.com/older/later" });

        expect(check(at("13:05", item("older", "escalating", { ...full, lead: true })), at("18:05", later))).toEqual([]);
        expect(errors(check(at("13:05", item("older")), at("18:05", later)))).toEqual([
            expect.stringMatching(/missing `kind`; a story with no card today takes kind, headline, why, analysis/),
            expect.stringMatching(/missing `analysis`/),
        ]);
        expect(errors(check(at("13:05", item("older", "escalating", { ...full, kind: "rumour" }))))).toEqual([expect.stringMatching(/kind `rumour` is not one of/)]);
    });

    it("rewrites a card the story has today, the morning's or an earlier update's, with a headline and a why", () =>
    {
        expect(errors(check(at("13:05", item("astra", "escalating", { ...rewrite, kind: "launch" }))))).toEqual([expect.stringMatching(/`kind` is only for a story with no card today/)]);
        expect(errors(check(at("13:05", fresh()), at("18:05", item("fresh", "escalating", { ...rewrite, url: "https://example.com/fresh/later" }))))).toEqual([]);
    });

    it("lets one card per update ask for the lead", () =>
    {
        const later = item("fresh", "escalating", { ...rewrite, lead: true, url: "https://example.com/fresh/later" });

        expect(errors(check(at("13:05", item("astra", "escalating", { ...rewrite, lead: true })), at("18:05", fresh({ ...full, lead: true }))))).toEqual([]);
        expect(errors(check(at("13:05", fresh({ ...full, lead: true }), item("astra", "escalating", { ...rewrite, lead: true }))))).toEqual([expect.stringMatching(/2 items ask for the lead/)]);
        expect(errors(check(at("13:05", item("astra", "escalating", { lead: true }))))).toEqual([expect.stringMatching(/asks for the lead without a card/)]);
        expect(errors(check(at("13:05", fresh({ ...full, lead: "yes" }))))).toEqual([expect.stringMatching(/`lead` is `true` or left out/)]);
        expect(errors(check(at("13:05", item("borealis", "escalating", { ...rewrite, lead: true }))))).toEqual([expect.stringMatching(/already leads/)]);
        expect(errors(check(at("13:05", fresh({ ...full, lead: true })), at("18:05", later)))).toEqual([expect.stringMatching(/already leads/)]);
    });

    it("takes a story the morning missed as new, or as escalating when an older edition has it", () =>
    {
        expect(check(at("13:05", item("missed", "new", { title: "Missed", ...full }), item("older")))).toEqual([]);
    });
});

describe("wireUpdates, on an item with card fields", () =>
{
    const read = (entry: unknown) => wireUpdates({ updates: [{ time: "13:05", items: [entry] }] })[0]?.items[0];

    it("keeps a complete card and its lead request", () =>
    {
        const card = { kind: "launch", headline: "Fresh ships", why: "It matters.", analysis: "What it means.", lead: true };

        expect(read(item("fresh", "new", { title: "Fresh", ...card, why: " It\n matters. " }))).toEqual(item("fresh", "new", { title: "Fresh", ...card }));
        expect(read(item("astra", "escalating", { headline: "H", why: "W" }))).toEqual(item("astra", "escalating", { headline: "H", why: "W" }));
        expect(read(item("older", "escalating", card))).toEqual(item("older", "escalating", card));
    });

    it("reads an incomplete card as the plain line it also is", () =>
    {
        expect(read(item("fresh", "new", { headline: "H", why: "W", lead: true }))).toEqual(item("fresh", "new"));
        expect(read(item("older", "escalating", { kind: "launch", headline: "H", why: "W", lead: true }))).toEqual(item("older", "escalating"));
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

    it("checks cards only when the new update has one", () =>
    {
        const card = item("astra", "escalating", { headline: "H", why: "W" });

        expect(needsCheck({ updates: [{ time: "13:05", items: [item("astra"), item("older")] }] })).toBe(false);
        expect(needsCheck({ updates: [{ time: "13:05", items: [item("older"), card] }] })).toBe(true);
        expect(needsCheck({ updates: [{ time: "13:05", items: [card] }, { time: "18:05", items: [item("older")] }] })).toBe(false);
    });

    it("names the commit and reads the Berlin clock", () =>
    {
        expect(wireSubject("2026-12-14", "13:05")).toBe("feat: add the 2026-12-14 wire update at 13:05");
        expect(clockIn(new Date("2026-12-14T12:05:00Z"))).toBe("13:05");
        expect(clockIn(new Date("2026-07-14T11:05:00Z"))).toBe("13:05");
    });
});
