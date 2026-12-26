import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";
import YAML from "yaml";

import { checkEdition, checkNote, checkPath, EDITION_CHECKER, leadAfter, openFindings, renderRecord, settleEdition, topCards } from "./edition-check.mjs";
import { proofreadState, render } from "./proofread-state.mjs";
import { checkFacts, pageKey } from "./source-check.mjs";

/* Everything here is invented: no story, page or post below exists. */
const DATE = "2026-12-26";
const ASTRA = "https://news.example.com/astra";
const BOREALIS = "https://news.example.com/borealis";
const CETUS = "https://news.example.com/cetus";
const DRACO = "https://news.example.com/draco";
const POST = "https://x.com/someone/status/123";
const OTHER = "https://other.example.org/report";
const TEXT = "An article. ".repeat(200);

const DRAFT = `---
title: "AI Morning Bulletin — ${DATE}"
headline: "Astra harmed 900 victims"
teaser: "Astra harmed 900 victims, and Borealis grew."
coverage:
  - { id: astra, title: "Astra attack", line: "Astra hit more than 900 victims.", url: "${ASTRA}", status: new }
  - { id: borealis, title: "Borealis grows", line: "Borealis grew by half.", url: "${BOREALIS}", status: new }
  - { id: cetus, title: "Cetus ships", line: "Cetus shipped.", url: "${CETUS}", status: new }
  - { id: draco, title: "Draco waits", line: "Draco waits.", url: "${DRACO}", status: new }
cards:
  - { story: astra, headline: "Astra harmed 900 victims", why: "It is large." }
  - { story: borealis, headline: "Borealis grows by half", why: "It matters." }
  - { story: cetus, headline: "Cetus ships", why: "It is out." }
  - { story: draco, headline: "Draco waits", why: "It is late." }
---

## ⚡ TL;DR

- **Astra** hit **900 victims** ([News](${ASTRA})).
- **Borealis** grew ([News](${BOREALIS})).

## 📰 News

### Astra attack

The group reached 900 people, [News](${ASTRA}) reports.

### Borealis grows

Borealis grew by half ([News](${BOREALIS})), as [its founder wrote](${POST}).
`;

type Entry = Record<string, unknown>;
type Rec = NonNullable<Parameters<typeof openFindings>[0]>;
type Facts = Parameters<typeof settleEdition>[2];

const facts = (read: string[], linked: string[] = []): Facts => ({ linked: new Set(linked.map(pageKey)), read: new Set(read.map(pageKey)) });
const ALL = facts([ASTRA, BOREALIS, CETUS, POST]);
const keep = (story: string, url: string, extra: Entry = {}): Entry => ({ story, verdict: "keep", source: "read", pages: [{ url, shows: "All of it." }], ...extra });
const FINDING = { claim: "900 is the number of victims.", evidence: "The page counts 900 videos.", passages: ["more than 900 victims", "The group reached 900 people"] };
const FIX = keep("astra", ASTRA, { verdict: "correct", reason: "A wrong number.", findings: [FINDING] });
const REST = [keep("borealis", BOREALIS), keep("cetus", CETUS)];
const settle = (cards: unknown[], seen: Facts = ALL) => settleEdition(DRAFT, { cards }, seen);
const record = (cards: unknown[], seen?: Facts): Rec => ({ lead: "astra", ...settle(cards, seen) });
const results = (cards: unknown[], seen?: Facts) => settle(cards, seen).cards.map(({ result }) => result);

/** The draft with every wrong passage of `FINDING` corrected. */
const CORRECTED = DRAFT.replaceAll("900 victims", "900 videos").replace("hit **900 videos**", "used **900 videos**").replace("reached 900 people", "stored 900 videos");
const change = (id: string, before: string) => ({ before, findings: [id] });

/** What is still missing, by finding id. */
const open = (rec: Rec, current: string, ...changes: { before: string; findings: string[] }[]) =>
    Object.fromEntries(openFindings(rec, { changes, current, draft: DRAFT }).map(({ finding, why }) => [finding.id, why.join("\n")]));

/** The draft without the named stories' cards. */
const withoutCard = (text: string, ...stories: string[]) => text.split("\n").filter((line) => !stories.some((story) => line.includes(`{ story: ${story},`))).join("\n");

describe("topCards", () =>
{
    it("takes the lead and the next two, with the link and the posts of each section", () =>
    {
        expect(topCards(DRAFT).map(({ posts, story, url }) => ({ posts, story, url }))).toEqual([
            { posts: [], story: "astra", url: ASTRA },
            { posts: [POST], story: "borealis", url: BOREALIS },
            { posts: [], story: "cetus", url: CETUS },
        ]);
    });
});

describe("settleEdition", () =>
{
    it("has nothing to close when every card and post was read", () =>
    {
        expect(settle([keep("astra", ASTRA), ...REST]).findings).toEqual([]);
    });

    it("numbers findings and sets aside a passage the edition does not have or that says too little", () =>
    {
        const [finding] = settle([{ ...FIX, findings: [{ ...FINDING, passages: ["900 victims", "not in the edition at all", "900", "Astra hit more than 900 victims"] }] }, ...REST]).findings;

        expect(finding).toMatchObject({ id: "F1", action: "correct", story: "astra", passages: ["Astra hit more than 900 victims"], unplaced: ["900 victims", "not in the edition at all", "900"] });
    });

    it("turns a page the transcript does not show into an unconfirmed story", () =>
    {
        const { cards, findings } = settle([keep("astra", ASTRA), ...REST], facts([BOREALIS, CETUS, POST]));

        expect(cards[0]).toMatchObject({ result: "line" });
        expect(findings).toMatchObject([{ action: "line", story: "astra" }]);
    });

    it("accepts a blocked page only with its exact link from a search and a page on another site", () =>
    {
        const blocked = keep("astra", OTHER, { source: "blocked" });

        expect(results([blocked, ...REST], facts([OTHER, BOREALIS, CETUS, POST], [ASTRA]))[0]).toBe("keep");
        expect(results([blocked, ...REST], facts([OTHER, BOREALIS, CETUS, POST]))[0]).toBe("line");
        expect(results([blocked, ...REST], facts([BOREALIS, CETUS, POST], [ASTRA]))[0]).toBe("line");
    });

    it("makes a post nobody opened a finding, under either of X's names", () =>
    {
        expect(settle([keep("astra", ASTRA), ...REST], facts([ASTRA, BOREALIS, CETUS])).findings).toMatchObject([{ action: "post", url: POST }]);
        expect(settle([keep("astra", ASTRA), ...REST], facts([ASTRA, BOREALIS, CETUS, POST.replace("x.com", "twitter.com")])).findings).toEqual([]);
    });

    it("leaves a card with a missing, double or unusable entry unchecked", () =>
    {
        expect(results([FIX, FIX, keep("borealis", BOREALIS, { verdict: "maybe" })])).toEqual(["not checked", "not checked", "not checked"]);
        expect(results([keep("astra", ASTRA, { verdict: "correct", reason: "Wrong." }), ...REST])[0]).toBe("not checked");
        expect(results([keep("astra", ASTRA, { findings: "many" }), ...REST])[0]).toBe("not checked");
        expect(settleEdition(DRAFT, null, ALL).findings).toEqual([]);
    });
});

describe("openFindings", () =>
{
    it("closes a correction only when every passage is gone and the journal names it", () =>
    {
        const rec = record([FIX, ...REST]);
        const logged = change("F1", "The group reached 900 people");

        expect(open(rec, DRAFT).F1).toContain("The group reached 900 people");
        expect(open(rec, DRAFT.replace("reached 900 people", "stored 900 videos"), logged).F1).toContain("still in the edition");
        expect(open(rec, CORRECTED).F1).toContain("no change in the journal");
        expect(open(rec, CORRECTED, change("F2", "The group reached 900 people")).F1).toContain("no change in the journal");
        expect(open(rec, CORRECTED, change("F1", "text the draft never had")).F1).toContain("no change in the journal");
        expect(open(rec, CORRECTED, logged)).toEqual({});
    });

    it("sees a passage through bold marks and quote style", () =>
    {
        const rec = record([{ ...FIX, findings: [{ ...FINDING, passages: ["Astra hit 900 victims"] }] }, ...REST]);

        expect(rec.findings[0].passages).toHaveLength(1);
        expect(open(rec, DRAFT).F1).toContain("still in the edition at line");
    });

    it("wants an unconfirmed lead off the front, and a new headline from the next confirmed card", () =>
    {
        const rec = record([{ story: "astra", verdict: "line", reason: "No link came back." }, ...REST]);
        const logged = change("F1", "Astra** hit **900 victims**");
        const bare = withoutCard(DRAFT, "astra").replace(/^- \*\*Astra.*\n/m, "");

        expect(leadAfter(rec)).toEqual({ lost: true, story: "borealis" });
        expect(open(rec, DRAFT, logged).F1).toMatch(/card is still in `cards`[\s\S]*TL;DR still links[\s\S]*first card must be `borealis`[\s\S]*old lead's/);
        expect(open(rec, bare, logged).F1).toBe("the edition's `headline` is still the old lead's");
        expect(open(rec, bare.replace("headline: \"Astra harmed 900 victims\"", "headline: \"Borealis grows by half\""), logged)).toEqual({});
    });

    it("wants nothing left of a dropped story", () =>
    {
        const rec = record([keep("astra", ASTRA), { story: "borealis", verdict: "drop", reason: "It is old." }, REST[1]]);
        const logged = change("F1", "Borealis grew by half ([News]");

        expect(open(rec, DRAFT, logged).F1).toMatch(/still in `cards`[\s\S]*still in `coverage`[\s\S]*still links/);

        const gone = withoutCard(DRAFT, "borealis").split("\n").filter((line) => !line.includes(BOREALIS)).join("\n");

        expect(open(rec, gone, logged)).toEqual({});
    });

    it("lets a dropped duplicate leave the link another story rests on", () =>
    {
        const twin = DRAFT.replace(`url: "${BOREALIS}"`, `url: "${ASTRA}"`);
        const rec: Rec = { lead: "astra", ...settleEdition(twin, { cards: [keep("astra", ASTRA), { story: "borealis", verdict: "drop", reason: "Same event as astra." }, REST[1]] }, ALL) };
        const gone = withoutCard(twin, "borealis").split("\n").filter((line) => !line.includes("id: borealis") && !line.includes(BOREALIS)).join("\n");

        expect(openFindings(rec, { changes: [change("F1", "Borealis grew by half ([News]")], current: gone, draft: twin })).toEqual([]);
    });

    it("skips a finding a person waived, in the committed record", () =>
    {
        const rec = record([FIX, ...REST]);

        rec.findings[0].waived = "The page was corrected at 07:10.";

        expect(open(rec, DRAFT)).toEqual({});
        expect(checkNote(rec)).toContain("1 waived by a person");
    });
});

describe("leadAfter", () =>
{
    it("never picks a card the check did not get to, and names none when no card is confirmed", () =>
    {
        const lost = { story: "astra", verdict: "line", reason: "No link." };

        expect(leadAfter(record([lost, REST[1]])).story).toBe("cetus");
        expect(leadAfter(record([lost]))).toEqual({ lost: true, story: undefined });
        expect(leadAfter(undefined)).toEqual({ lost: false, story: undefined });
    });
});

describe("proofreadState with a source check", () =>
{
    const rec = record([FIX, ...REST]);
    const journal = (status: string, finding: string) => `---\nstatus: ${status}\n---\n\n### 1. source check — News\n\n${finding}**Before:** The group reached 900 people\n\n**After:** The group stored 900 videos\n\n**Why:** x.\n`;
    const state = (current: string, review?: string) => proofreadState({ checked: DRAFT, committed: DRAFT, current, record: rec, review });

    it("lists the findings to a fresh run", () =>
    {
        const verdict = state(DRAFT);

        expect(verdict.state).toBe("FRESH");
        expect(render(DATE, verdict)).toMatch(/F1 \(correct, `astra`\)[\s\S]*source: The page counts 900 videos\.[\s\S]*stands as: "The group reached 900 people"/);
    });

    it("is not done while a finding is open, whatever the journal says", () =>
    {
        expect(state(DRAFT, journal("done", "**Finding:** F1\n\n")).state).toBe("UNRESOLVED");
        expect(state(CORRECTED, journal("done", "")).state).toBe("UNRESOLVED");
        expect(state(CORRECTED, journal("done", "**Finding:** F1\n\n")).state).toBe("DONE");
    });

    it("still knows the draft once the proofread is committed", () =>
    {
        const review = journal("done", "**Finding:** F1\n\n");

        expect(proofreadState({ checked: DRAFT, committed: CORRECTED, current: CORRECTED, record: rec, review }).state).toBe("DONE");
    });
});

describe("checkEdition", () =>
{
    const roots: string[] = [];

    afterEach(() => { for (const root of roots.splice(0)) {fs.rmSync(root, { recursive: true });} });

    /** Check the draft in a scratch directory, with `agent` standing in for the run. */
    function check(agent: (write: (file: string, text: string) => void) => number, stale?: string)
    {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), "edition-check-"));
        const write = (file: string, text: string) =>
        {
            fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
            fs.writeFileSync(path.join(root, file), text);
        };

        roots.push(root);
        write(`bulletins/ai-morning-bulletin-${DATE}.md`, DRAFT);
        if (stale) {write(checkPath(DATE), stale);}

        const result: Rec = checkEdition({ blob: "abc", date: DATE, draft: DRAFT, root, run: () => agent(write) });

        return { edition: fs.readFileSync(path.join(root, `bulletins/ai-morning-bulletin-${DATE}.md`), "utf8"), result };
    }

    const message = (role: string, part: object) => JSON.stringify({ type: "message", message: { role, content: [part] } });
    const session = [
        JSON.stringify({ type: "session_host_profile", record: { name: EDITION_CHECKER.profile } }),
        ...[ASTRA, BOREALIS, CETUS, POST].flatMap((url, index) => [
            message("assistant", { type: "tool-call", toolCallId: `n${index}`, toolName: "browser_navigate", input: { url } }),
            message("tool", { type: "tool-result", toolCallId: `n${index}`, output: { type: "text", value: `Navigated\nurl: ${url}` } }),
            message("assistant", { type: "tool-call", toolCallId: `s${index}`, toolName: "browser_scrape", input: {} }),
            message("tool", { type: "tool-result", toolCallId: `s${index}`, output: { type: "text", value: TEXT } }),
        ]),
    ].join("\n");
    const report = YAML.stringify({ cards: [FIX, ...REST] });

    it("records the findings of a run that worked, and the record survives YAML", () =>
    {
        const { result } = check((write) => { write(".sessions/01A.jsonl", session); write(checkPath(DATE), report); return 0; });

        expect(checkFacts(session).read.size).toBe(4);
        expect(result).toMatchObject({ draft: "abc", lead: "astra", run: ".sessions/01A.jsonl", findings: [{ id: "F1" }] });
        expect(YAML.parse(renderRecord(result))).toEqual(result);
        expect(checkNote(result)).toBe("the source check ran, with 1 finding, all corrected or removed");
    });

    it("counts a crash, a timeout, no report, a broken one and a leftover one as not run", () =>
    {
        const agents: [string, (write: (file: string, text: string) => void) => number][] = [
            ["exited 1", () => 1],
            ["time limit", (write) => { write(checkPath(DATE), report); return 124; }],
            ["no report", (write) => { write(".sessions/01A.jsonl", session); return 0; }],
            ["the report is", (write) => { write(".sessions/01A.jsonl", session); write(checkPath(DATE), "cards: [\n: {"); return 0; }],
            ["no usable entry", (write) => { write(".sessions/01A.jsonl", session); write(checkPath(DATE), "cards: []"); return 0; }],
        ];

        for (const [reason, agent] of agents)
        {
            const { result } = check(agent, report);

            expect(result.problem).toContain(reason);
            expect(result.findings).toBeUndefined();
            expect(checkNote(result)).toContain("did not run");
            expect(proofreadState({ checked: DRAFT, committed: DRAFT, current: DRAFT, record: result, review: "---\nstatus: done\n---\n" }).state).toBe("DONE");
        }
    });

    it("puts back an edition the run changed, and does not use its report", () =>
    {
        const { edition, result } = check((write) =>
        {
            write(".sessions/01A.jsonl", session);
            write(checkPath(DATE), report);
            write(`bulletins/ai-morning-bulletin-${DATE}.md`, "changed");

            return 0;
        });

        expect(edition).toBe(DRAFT);
        expect(result.problem).toContain("put back");
    });
});
