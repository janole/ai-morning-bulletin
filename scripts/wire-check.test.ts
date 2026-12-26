import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";
import YAML from "yaml";

import { NO_EVIDENCE_PROFILES, transcriptProfile } from "./doctor.mjs";
import { checkFacts } from "./source-check.mjs";
import { parseWire } from "./wire.mjs";
import { applyOutcomes, checkCards, CHECKER, reportPath, settle } from "./wire-check.mjs";

/* Everything here is invented: no story, page or update below exists. */
const CITED = "https://news.example.com/astra";
const OTHER = "https://other.example.org/astra-report";
const ARTICLE = "An article. ".repeat(200);

const line = { story: "older", status: "escalating", line: "Older moved.", url: "https://news.example.com/older" };
const full = { story: "astra", status: "new", title: "Astra ships", line: "Astra shipped at $2.", url: CITED, kind: "launch", headline: "Astra ships at $2", why: "It is cheap.", analysis: "What it means.", lead: true };
const rewrite = { story: "borealis", status: "escalating", line: "Borealis grew.", url: "https://news.example.com/borealis", headline: "Borealis grows", why: "It matters." };

const entry = (extra: Record<string, unknown> = {}) => ({ story: "astra", verdict: "keep", source: "read", pages: [{ url: CITED, shows: "All of it." }], ...extra });
const fix = (field: string, before: string, after: string) => ({ field, before, after });
const correct = (...changes: object[]) => entry({ verdict: "correct", reason: "The price was wrong.", changes });

type Call = [name: string, input: Record<string, unknown>, result: string];

const opened = (url: string, text = ARTICLE, landed = url): Call[] => [
    ["browser_navigate", { url }, `Navigated to ${url}\ntitle: A page\nurl: ${landed}`],
    ["browser_scrape", {}, text],
];
const searched = (prose: string, ...sources: string[]): Call => ["web_search", { query: "astra" }, `The hosted web_search tool returned this result:\n\n${prose}\n\nQuery: astra\n\nSources:\n${sources.map((url) => `- ${url}`).join("\n")}\n\nUNTRUSTED`];

/** A transcript in botbandit's shape: each call, then its result. */
const transcript = (...calls: Call[]) => [
    JSON.stringify({ type: "session_host_profile", record: { name: CHECKER.profile } }),
    ...calls.flatMap(([toolName, input, value], index) => [
        JSON.stringify({ type: "message", message: { role: "assistant", content: [{ type: "tool-call", toolCallId: `c${index}`, toolName, input }] } }),
        JSON.stringify({ type: "message", message: { role: "tool", content: [{ type: "tool-result", toolCallId: `c${index}`, toolName, output: { type: "text", value } }] } }),
    ]),
].join("\n");
const facts = (...calls: Call[]) => checkFacts(transcript(...calls));

/** The outcome for `astra`, checked alone. */
const one = (report: unknown, seen: Parameters<typeof settle>[2]) => settle({ items: [full] }, report, seen)[0]!;

describe("checkFacts", () =>
{
    it("counts a page as read only when its text came back, under both ends of a redirect", () =>
    {
        const landed = "https://news.example.com/en/astra";

        expect(one({ cards: [entry()] }, facts(...opened(CITED, ARTICLE, landed))).outcome).toBe("kept");
        expect(facts(opened(CITED)[0]!).read.size).toBe(0);
        expect(facts(...opened(CITED, "Please verify you are human.")).read.size).toBe(0);
        expect(facts(...opened(CITED, `Error: Timeout exceeded. ${ARTICLE}`)).read.size).toBe(0);
        expect([...facts(...opened(CITED, ARTICLE, "https://news.example.com/")).read]).toEqual(["news.example.com"]);
    });

    it("does not count a page as long as a paywall's, and counts one from 1500 characters", () =>
    {
        for (const length of [665, 1254, 1499]) {expect(facts(...opened(CITED, "x".repeat(length))).read.size, String(length)).toBe(0);}

        expect(facts(...opened(CITED, "x".repeat(1500))).read.size).toBe(1);
    });

    it("credits a scrape to the page that was open, and reads a call made through tool_call", () =>
    {
        const [visit, scrape] = opened(OTHER) as [Call, Call];

        expect([...facts(opened(CITED)[0]!, visit, scrape).read]).toEqual(["other.example.org/astra-report"]);
        expect(facts(visit, ["tool_call", { name: "browser_scrape", input: {} }, ARTICLE]).read.size).toBe(1);
        expect(facts(visit, ["browser_scrape", { format: "html" }, ARTICLE]).read.size).toBe(0);
    });

    it("takes a link from the engine's source list, never from the summary above it", () =>
    {
        expect(facts(searched(`The story is at ${CITED}`, OTHER)).linked.has("news.example.com/astra")).toBe(false);
        expect(facts(searched("A summary.", OTHER, `${CITED}/`)).linked.has("news.example.com/astra")).toBe(true);
    });
});

describe("settle", () =>
{
    /** The outcome for a card citing `cited`, blocked, when the search returned `found`. */
    const blockedAs = (cited: string, found: string) => settle({ items: [{ ...full, url: cited }] }, { cards: [entry({ source: "blocked", pages: [{ url: OTHER, shows: "All of it." }] })] }, facts(searched("", found), ...opened(OTHER)))[0]!.outcome;

    it("ignores tracking parameters when it compares links, on either side", () =>
    {
        for (const query of ["?eafs_enabled=false", "?utm_source=x&utm_medium=y", "?UTM_Source=x", "?fbclid=1#top"])
        {
            expect(blockedAs(CITED, `${CITED}${query}`), query).toBe("kept");
            expect(blockedAs(`${CITED}${query}`, CITED), query).toBe("kept");
        }

        expect(blockedAs(`${CITED}?id=7`, `${CITED}?utm_source=x&id=7&eafs_enabled=false`)).toBe("kept");
        expect(one({ cards: [entry()] }, facts(...opened(`${CITED}?utm_source=x`))).outcome).toBe("kept");
    });

    it("keeps every parameter that may identify the page", () =>
    {
        expect(blockedAs(`${CITED}?id=7`, `${CITED}?id=8`)).toBe("line");
        expect(blockedAs(`${CITED}?id=7`, CITED)).toBe("line");
        expect(blockedAs(CITED, `${CITED}?ref=main`)).toBe("line");
    });

    it("keeps a card citing a short genuine page only when another site confirms it", () =>
    {
        const short = opened(CITED, "x".repeat(900));

        expect(one({ cards: [entry()] }, facts(...short)).outcome).toBe("line");
        expect(one({ cards: [entry({ source: "blocked", pages: [{ url: CITED, shows: "Short." }, { url: OTHER, shows: "All of it." }] })] }, facts(...short, searched("", CITED), ...opened(OTHER))).outcome).toBe("kept");
    });

    const read = facts(...opened(CITED));

    it("leaves a plain line alone, whatever the report says about it", () =>
    {
        expect(settle({ items: [line] }, { cards: [entry({ story: "older", verdict: "drop", reason: "x" })] }, read)).toEqual([{ item: line, outcome: "plain" }]);
    });

    it("keeps a card whose cited page was read, and not one that only claims it was", () =>
    {
        expect(one({ cards: [entry()] }, read).outcome).toBe("kept");
        expect(one({ cards: [entry()] }, facts())).toMatchObject({ outcome: "line", note: expect.stringMatching(/does not show 1500 characters of that page's text/) });
    });

    it("keeps a card with a blocked source only on its exact link and a page read on another site", () =>
    {
        const blocked = { cards: [entry({ source: "blocked", pages: [{ url: OTHER, shows: "All of it." }] })] };

        expect(one(blocked, facts(searched("", CITED), ...opened(OTHER))).outcome).toBe("kept");
        expect(one(blocked, facts(searched("", `${CITED}-2`), ...opened(OTHER)))).toMatchObject({ outcome: "line", note: expect.stringMatching(/no search returned its exact link/) });
        expect(one(blocked, facts(searched("", CITED)))).toMatchObject({ outcome: "line", note: expect.stringMatching(/no page on another site with 1500 characters/) });

        const same = "https://amp.news.example.com/astra";

        expect(one({ cards: [entry({ source: "blocked", pages: [{ url: same, shows: "All of it." }] })] }, facts(searched("", CITED), ...opened(same))).outcome).toBe("line");
    });

    it("applies a correction to the card's own text, several to one field in turn", () =>
    {
        expect(one({ cards: [correct(fix("headline", "at $2", "at $3"), fix("line", "at $2", "at $3"), fix("line", "shipped", "launched"))] }, read)).toMatchObject({ outcome: "corrected", fields: { headline: "Astra ships at $3", line: "Astra launched at $3." } });
    });

    it("does not guess at a correction that does not fit", () =>
    {
        for (const change of [fix("why", "expensive", "cheap"), fix("analysis", "a", "o"), fix("url", CITED, OTHER), fix("why", "It is cheap.", ""), { field: "why" }])
        {
            expect(one({ cards: [correct(change)] }, read)).toMatchObject({ outcome: "line", note: expect.stringMatching(/its correction cannot be used/) });
        }
    });

    it("drops the item when the line itself was found wrong and the correction cannot be used", () =>
    {
        expect(one({ cards: [correct(fix("line", "at $9", "at $3"))] }, read).outcome).toBe("dropped");
        expect(one({ cards: [correct(fix("line", "at $2", "at $3"))] }, facts()).outcome).toBe("dropped");
        expect(one({ cards: [correct(fix("line", "at $2", "at $3"))] }, { ...read, failed: true }).outcome).toBe("dropped");
    });

    it("makes a card a line without a usable verdict", () =>
    {
        const unusable = [undefined, "text", { cards: [] }, { cards: [entry(), entry()] }, { cards: [entry({ verdict: "fine" })] }, { cards: [entry({ pages: [] })] }, { cards: [entry({ source: "maybe" })] }, { cards: [entry({ changes: [fix("why", "cheap", "dear")] })] }, { cards: [entry({ verdict: "line" })] }, { cards: [correct()] }];

        for (const report of unusable) {expect(one(report, read)).toMatchObject({ outcome: "line", note: expect.any(String) });}
    });

    it("takes the check at its word when it takes something away, a failed run's drop included", () =>
    {
        expect(one({ cards: [entry({ verdict: "line", reason: "Unconfirmed." })] }, facts())).toMatchObject({ outcome: "line" });
        expect(one({ cards: [entry({ verdict: "drop", reason: "Untrue." })] }, { ...facts(), failed: true }).outcome).toBe("dropped");
        expect(one({ cards: [entry()] }, { ...read, failed: true })).toMatchObject({ outcome: "line", note: "the checking run failed" });
    });
});

describe("applyOutcomes", () =>
{
    const published = "updates:\n  - time: \"13:05\"\n    items:\n      - story: early # published\n        status: escalating\n        line: \"Early: moved.\"\n        url: https://news.example.com/early\n";
    const draft = `${published}${YAML.stringify([{ time: "18:05", items: [line, full, rewrite] }]).replace(/^/gm, "  ").trimEnd()}\n`;
    const update = parseWire(draft).value.updates[1];
    const read = facts(...opened(CITED), ...opened(rewrite.url));
    const result = (...cards: object[]) => applyOutcomes(draft, settle(update, { cards }, read));
    const items = (text: string | undefined) => parseWire(text ?? "").value.updates[1].items;

    it("returns the draft untouched when every card is kept", () =>
    {
        expect(result(entry(), entry({ story: "borealis", pages: [{ url: rewrite.url, shows: "It." }] }))).toBe(draft);
    });

    it("strips every card field from a reduced card, the lead included, and drops a dropped one", () =>
    {
        const text = result(entry({ verdict: "line", reason: "x" }), entry({ story: "borealis", verdict: "drop", reason: "x" }));

        expect(items(text)).toEqual([line, { story: "astra", status: "new", title: "Astra ships", line: "Astra shipped at $2.", url: CITED }]);
        expect(text?.startsWith(published)).toBe(true);
    });

    it("writes a correction into its field and nowhere else", () =>
    {
        expect(items(result(correct(fix("headline", "$2", "$3: now"), fix("line", "$2", "$3")), entry({ story: "borealis", verdict: "drop", reason: "x" })))).toEqual([line, { ...full, headline: "Astra ships at $3: now", line: "Astra shipped at $3." }]);
    });

    it("returns nothing when every item was dropped", () =>
    {
        expect(applyOutcomes(draft, settle({ items: [full] }, { cards: [entry({ verdict: "drop", reason: "x" })] }, read))).toBeUndefined();
    });

    it("keeps the text of every published wire file it would have to reprint", () =>
    {
        for (const name of fs.readdirSync("wire").filter((entry) => entry.endsWith(".yaml")))
        {
            const text = fs.readFileSync(path.join("wire", name), "utf8");

            expect(YAML.parseDocument(text).toString({ lineWidth: 0 }), name).toBe(text);
        }
    });
});

describe("checkCards", () =>
{
    const roots: string[] = [];
    const draft = YAML.stringify({ updates: [{ time: "13:05", items: [line, full] }] });

    afterEach(() => { for (const root of roots.splice(0)) {fs.rmSync(root, { recursive: true });} });

    /** Check the draft in a scratch directory with a stand-in for the agent run. */
    function check(act: (write: (file: string, text: string) => void) => number)
    {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), "wire-check-"));
        const write = (file: string, text: string) =>
        {
            fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
            fs.writeFileSync(path.join(root, file), text);
        };

        roots.push(root);
        write("wire/2026-12-14.yaml", draft);
        write(".sessions/01AAA.jsonl", transcript(...opened(CITED)));

        const result = checkCards({ date: "2026-12-14", draft, root, run: () => act(write) });
        const read = (file: string) => fs.readFileSync(path.join(root, file), "utf8");

        return { ...result, record: YAML.parse(read(result.report)), wire: read("wire/2026-12-14.yaml") };
    }

    const report = reportPath("2026-12-14", "13:05");
    const good = (write: (file: string, text: string) => void) =>
    {
        write(".sessions/01BBB.jsonl", transcript(...opened(CITED)));
        write(report, YAML.stringify({ cards: [entry()] }));

        return 0;
    };

    it("keeps a confirmed card and records which page confirmed it", () =>
    {
        const { problem, record, text } = check(good);

        expect(problem).toBeUndefined();
        expect(text).toBe(draft);
        expect(report).toBe("reviews/wire/2026-12-14-1305.yaml");
        expect(record).toEqual({ wire: "wire/2026-12-14.yaml", update: "13:05", run: ".sessions/01BBB.jsonl", cards: [{ story: "astra", url: CITED, published: "kept", check: entry() }] });
    });

    it("publishes plain lines when the run fails, leaves nothing behind or leaves no report", () =>
    {
        const runs: [RegExp, Parameters<typeof check>[0]][] = [
            [/exited 1/, (write) => { good(write); return 1; }],
            [/no `wire-check` transcript/, (write) => { write(report, YAML.stringify({ cards: [entry()] })); return 0; }],
            [/no report/, (write) => { write(".sessions/01BBB.jsonl", transcript()); return 0; }],
            [/not valid YAML/, (write) => { good(write); write(report, "cards: ["); return 0; }],
            [/changed wire\/2026-12-14.yaml/, (write) => { good(write); write("wire/2026-12-14.yaml", "updates: []"); return 0; }],
        ];

        for (const [why, act] of runs)
        {
            const { problem, record, text, wire } = check(act);

            expect(problem).toMatch(why);
            expect(parseWire(text ?? "").value.updates[0].items[1]).toEqual({ story: "astra", status: "new", title: "Astra ships", line: "Astra shipped at $2.", url: CITED });
            expect(record).toMatchObject({ problem, cards: [{ published: "as a plain line", draft: full }] });
            expect(wire).toBe(draft);
        }
    });

    it("runs under a profile whose transcripts are never evidence for a URL", () =>
    {
        expect(transcriptProfile(transcript())).toBe(CHECKER.profile);
        expect(NO_EVIDENCE_PROFILES).toContain(CHECKER.profile);
    });
});
