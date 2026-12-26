import { describe, expect, it } from "vitest";

import { antitheses, bulletWords, carryoverCandidates, carryoverStreaks, checkAntitheses, checkArtifactLinks, checkBody, checkCards, checkDatedCarryovers, checkEmDashes, checkEngagement, checkFinds, checkFrontMatter, checkHeadlineNames, checkJournal, checkLedgerDrift, checkLedgerHistory, checkLedgerRetention, checkLedgerSize, checkRestatement, checkStillDeveloping, checkTitles, collectUrls, doubledListMarkers, editDistance, engagementCounts, headlineSlots, inheritedLedgerUrls, isContrast, knownFindTags, longDateFor, measure, pendingCarryovers, printedIds, readEdition, sectionBullets, titleNames, toolResults, transcriptProfile, urlKey, urlTokens, weekdayFor } from "./doctor.mjs";

/** A frontmatter that passes every check, for a test to break one field of. */
function valid(overrides: Record<string, unknown> = {})
{
    return {
        coverage: Array.from({ length: 8 }, (_, index) => ({
            id: `story-${"abcdefgh"[index]}`,
            line: "Something happened, and here is the one factual sentence about it.",
            status: "new",
            url: `https://example.com/${index}`,
        })),
        description: "A short, honest meta line well under the hundred and fifty-five characters that Google is willing to show.",
        headline: "Step 5 Hits the Pareto Frontier",
        tags: ["ai", "bulletin", "news", "morning-briefing"],
        teaser: "x".repeat(350),
        title: "AI Morning Bulletin — 2026-09-20",
        topics: ["open-weights", "china"],
        type: "note",
        ...overrides,
    };
}

/** The messages of every finding at a level, for asserting on one rule at a time. */
function at(findings: { check: string; level: string; message: string }[], level: string, check: string)
{
    return findings.filter((entry) => entry.level === level && entry.check === check).map((entry) => entry.message);
}

describe("measure", () =>
{
    it("counts what a reader sees, not what YAML folding wrote", () =>
    {
        expect(measure("one\n  two\n  three")).toBe(13);
    });
});

describe("weekdayFor / longDateFor", () =>
{
    it("names the weekday a masthead has to agree with", () =>
    {
        expect(weekdayFor("2026-09-20")).toBe("Sunday");
    });

    it("spells the date the way the pre-contract editions did", () =>
    {
        expect(longDateFor("2026-07-08")).toBe("July 8, 2026");
    });
});

describe("checkFrontMatter", () =>
{
    it("passes a conforming edition", () =>
    {
        expect(checkFrontMatter(valid(), "2026-09-20")).toEqual([]);
    });

    it("errors on a teaser past the hero clamp, and warns on a short one", () =>
    {
        expect(at(checkFrontMatter(valid({ teaser: "x".repeat(391) }), "2026-09-20"), "error", "teaser")).toHaveLength(1);
        expect(at(checkFrontMatter(valid({ teaser: "x".repeat(319) }), "2026-09-20"), "warn", "teaser")).toHaveLength(1);
    });

    it("measures the teaser after folding, so a wrapped scalar is not counted twice", () =>
    {
        expect(at(checkFrontMatter(valid({ teaser: `${"x".repeat(200)}\n  ${"y".repeat(150)}` }), "2026-09-20"), "error", "teaser")).toEqual([]);
    });

    it("errors on a description over the meta limit", () =>
    {
        expect(at(checkFrontMatter(valid({ description: "x".repeat(156) }), "2026-09-20"), "error", "description")).toHaveLength(1);
    });

    it("errors on a headline that repeats what `title` already carries", () =>
    {
        expect(at(checkFrontMatter(valid({ headline: "AI Morning Bulletin — the day in AI" }), "2026-09-20"), "error", "headline")).toHaveLength(1);
    });

    it("errors on a missing key", () =>
    {
        expect(at(checkFrontMatter(valid({ coverage: undefined }), "2026-09-20"), "error", "frontmatter")).toEqual(["missing `coverage`"]);
    });

    it("errors on a ledger id that carries a date, because tomorrow cannot match it", () =>
    {
        const dated = valid({ coverage: [{ id: "stepfun-step-5-sep-2026", line: "x", status: "new", url: "https://example.com" }] });

        expect(at(checkFrontMatter(dated, "2026-09-20"), "error", "coverage")).toHaveLength(1);
    });

    it("errors on a duplicate id and on a status outside the three", () =>
    {
        const entry = { id: "a-story", line: "x", url: "https://example.com" };
        const broken = valid({ coverage: [{ ...entry, status: "new" }, { ...entry, status: "ongoing" }] });

        expect(at(checkFrontMatter(broken, "2026-09-20"), "error", "coverage")).toHaveLength(2);
    });
});

describe("checkLedgerDrift", () =>
{
    const right = "https://apnews.com/article/5ac381c0c6d6628bbea2e0da7d855a5b";
    const slip = "https://apnews.com/article/5ac381c0c6d66b8bbea2e0da7d855a5b";
    const edition = (date: string, url: string) => ({ date, ids: ["china-ai-export-controls"], urls: new Map([["china-ai-export-controls", url]]) });
    const carried = (url: string) => [{ id: "china-ai-export-controls", status: "carryover", url }];

    it("errors on a carried URL a character or two off yesterday's, naming the value to restore", () =>
    {
        const findings = checkLedgerDrift(carried(slip), [edition("2026-10-31", right)], "2026-11-01");

        expect(at(findings, "error", "drift")).toHaveLength(1);
        expect(findings[0]?.message).toContain(`restore ${right}`);
    });

    it("passes a URL copied unchanged", () =>
    {
        expect(checkLedgerDrift(carried(right), [edition("2026-10-31", right)], "2026-11-01")).toEqual([]);
    });

    it("passes a replacement source, which is never a near miss", () =>
    {
        expect(checkLedgerDrift(carried("https://www.reuters.com/technology/export-controls"), [edition("2026-10-31", right)], "2026-11-01")).toEqual([]);
    });

    it("passes a close URL this run's tools returned verbatim — a version bump is not a slip", () =>
    {
        expect(checkLedgerDrift(carried(slip), [edition("2026-10-31", right)], "2026-11-01", (url) => url === slip)).toEqual([]);
    });

    it("passes a restore to what an earlier ledger held for the same id", () =>
    {
        expect(checkLedgerDrift(carried(right), [edition("2026-10-28", right), edition("2026-10-29", slip)], "2026-10-30")).toEqual([]);
    });

    it("compares against the last edition that held the id, which need not be yesterday", () =>
    {
        const yesterday = { date: "2026-11-04", ids: ["something-else"], urls: new Map([["something-else", "https://example.com/x"]]) };
        const findings = checkLedgerDrift(carried(slip), [edition("2026-10-31", right), yesterday], "2026-11-05");

        expect(at(findings, "error", "drift")).toHaveLength(1);
        expect(findings[0]?.message).toContain("2026-10-31's ledger");
    });
});

describe("editDistance", () =>
{
    it("counts single-character edits", () =>
    {
        expect(editDistance("anthropic", "anthropics")).toBe(1);
        expect(editDistance("data-center-gpu", "data-center-gpu")).toBe(0);
        expect(editDistance("kitten", "sitting")).toBe(3);
    });
});

describe("checkLedgerRetention", () =>
{
    const previous = { date: "2026-10-04", ids: ["anthropic-pentagon-dispute", "reflection-open-weight-model"] };

    it("errors when an id from the previous ledger is missing — the story would read as new", () =>
    {
        const findings = checkLedgerRetention([{ id: "reflection-open-weight-model", status: "escalating" }], previous, "2026-10-05");

        expect(at(findings, "error", "retention")).toHaveLength(1);
        expect(findings[0]?.message).toContain("anthropic-pentagon-dispute");
    });

    it("passes a ledger that keeps every earlier id, printed or not", () =>
    {
        const coverage = [
            { id: "anthropic-pentagon-dispute", status: "carryover" },
            { id: "reflection-open-weight-model", status: "escalating" },
            { id: "brand-new-story", status: "new" },
        ];

        expect(checkLedgerRetention(coverage, previous, "2026-10-05")).toEqual([]);
    });

    it("does not apply before the rule existed, or with no earlier ledger", () =>
    {
        expect(checkLedgerRetention([], previous, "2026-09-21")).toEqual([]);
        expect(checkLedgerRetention([], undefined, "2026-10-05")).toEqual([]);
    });

    it("stops applying once the story index is the memory", () =>
    {
        expect(checkLedgerRetention([], { date: "2026-11-03", ids: ["anthropic-pentagon-dispute"] }, "2026-11-04")).toEqual([]);
    });
});

describe("carryoverCandidates", () =>
{
    const history = [
        { coverage: [{ id: "openai-cursor-model-access", line: "Access ends November 12.", status: "new", url: "https://example.com/a" }], date: "2026-11-01" },
        { coverage: [{ id: "printed-today", line: "Old line.", status: "new", url: "https://example.com/b" }], date: "2026-11-02" },
    ];
    const ledger = [{ id: "printed-today", line: "Today's line.", status: "carryover", url: "https://example.com/b" }];

    it("adds every story the index remembers and the ledger leaves out, as a carryover", () =>
    {
        const candidates = carryoverCandidates(ledger, history, "2026-11-04");

        expect(candidates.map((entry) => [entry.id, entry.status, entry.line])).toEqual([
            ["printed-today", "carryover", "Today's line."],
            ["openai-cursor-model-access", "carryover", "Access ends November 12."],
        ]);
    });

    it("feeds the pending check a dated story no ledger carries any more", () =>
    {
        expect(at(checkDatedCarryovers(carryoverCandidates([], history, "2026-11-04"), "", "2026-11-04"), "warn", "pending")).toHaveLength(1);
    });

    it("is the ledger alone before the cut-over, when the ledger held everything", () =>
    {
        expect(carryoverCandidates(ledger, history, "2026-11-03")).toEqual(ledger);
    });
});

describe("checkLedgerSize", () =>
{
    const ledger = (count: number) => Array.from({ length: count }, (_, index) => ({ id: `story-${index}` }));

    it("warns when a ledger goes back to carrying every story forward", () =>
    {
        expect(at(checkLedgerSize(ledger(25), "2026-11-04"), "warn", "ledger")).toHaveLength(1);
    });

    it("passes a ledger of what one edition covered, and every ledger before the cut-over", () =>
    {
        expect(checkLedgerSize(ledger(20), "2026-11-04")).toEqual([]);
        expect(checkLedgerSize(ledger(333), "2026-11-03")).toEqual([]);
    });
});

describe("inheritedLedgerUrls", () =>
{
    const url = "https://www.bbc.co.uk/news/articles/c5j9x9pr0240o";
    const history = [{ date: "2026-10-04", ids: ["anthropic-pentagon-dispute"], statuses: new Map(), urls: new Map([["anthropic-pentagon-dispute", url]]) }];

    it("exempts an unprinted carryover whose URL an earlier ledger gave the same story", () =>
    {
        const coverage = [{ id: "anthropic-pentagon-dispute", status: "carryover", url }];

        expect([...inheritedLedgerUrls(coverage, history, "2026-10-05", "no links here")]).toEqual([url]);
    });

    it("checks it as usual once the story is new or escalating, printed, or pointed somewhere else", () =>
    {
        expect(inheritedLedgerUrls([{ id: "anthropic-pentagon-dispute", status: "escalating", url }], history, "2026-10-05", "").size).toBe(0);
        expect(inheritedLedgerUrls([{ id: "anthropic-pentagon-dispute", status: "carryover", url }], history, "2026-10-05", `[BBC](${url})`).size).toBe(0);
        expect(inheritedLedgerUrls([{ id: "anthropic-pentagon-dispute", status: "carryover", url: "https://example.com/invented" }], history, "2026-10-05", "").size).toBe(0);
        expect(inheritedLedgerUrls([{ id: "some-other-story", status: "carryover", url }], history, "2026-10-05", "").size).toBe(0);
    });
});

describe("checkLedgerHistory", () =>
{
    const history = new Map([["gemini-irregular-breakout", ["2026-09-19"]]]);

    it("errors when a story marked new was already covered — the serial restarts", () =>
    {
        const coverage = [{ id: "gemini-irregular-breakout", status: "new" }];

        expect(at(checkLedgerHistory(coverage, history, true), "error", "continuity")).toHaveLength(1);
    });

    it("errors on a carryover with no precedent once the lookback is all ledger", () =>
    {
        const coverage = [{ id: "invented-story", status: "carryover" }];

        expect(at(checkLedgerHistory(coverage, history, true), "error", "continuity")).toHaveLength(1);
    });

    it("only warns about it while the lookback predates the ledger", () =>
    {
        const coverage = [{ id: "invented-story", status: "carryover" }];

        expect(at(checkLedgerHistory(coverage, history, false), "error", "continuity")).toEqual([]);
        expect(at(checkLedgerHistory(coverage, history, false), "warn", "continuity")).toHaveLength(1);
    });

    it("passes a carryover that continues a story the ledger knows", () =>
    {
        expect(checkLedgerHistory([{ id: "gemini-irregular-breakout", status: "carryover" }], history, true)).toEqual([]);
    });
});

describe("checkBody", () =>
{
    const body = [
        "# ☀️ AI Morning Bulletin — Sunday, 2026-09-20",
        "",
        "> *An epigraph.*",
        "",
        "## TL;DR — the 60-second version",
        "",
        "- **A story** — what happened — ([Source](https://example.com/a)).",
        "",
        "## 🔮 The strategic read",
        "",
        "1. A thread.",
        "",
        "## 🧠 Models on the move",
        "## 💻 AI & Coding",
        "## 🚀 New apps & services",
        "## 👀 What to watch this week",
        "## 📰 Notable context & opinion",
        "",
    ].join("\n");

    it("passes a conforming body", () =>
    {
        expect(checkBody(body, "2026-09-20", true)).toEqual([]);
    });

    it("errors when the masthead names the wrong weekday", () =>
    {
        expect(at(checkBody(body.replace("Sunday", "Monday"), "2026-09-20", true), "error", "masthead")).toHaveLength(1);
    });

    it("accepts the pre-contract long date only when not strict", () =>
    {
        const legacy = body.replace("Sunday, 2026-09-20", "Sunday, September 20, 2026");

        expect(at(checkBody(legacy, "2026-09-20", false), "error", "masthead")).toEqual([]);
        expect(at(checkBody(legacy, "2026-09-20", true), "error", "masthead")).toHaveLength(1);
    });

    it("errors on internal leakage a reader must never see", () =>
    {
        expect(at(checkBody(`${body}\nSee [[doc:bulletins/x.md]].`, "2026-09-20", true), "error", "leakage")).toHaveLength(1);
        expect(at(checkBody(`${body}\n*Compiled at 6am.*`, "2026-09-20", true), "error", "leakage")).toHaveLength(1);
    });

    it("errors when the strategic read grows a subtitle back", () =>
    {
        const subtitled = body.replace("## 🔮 The strategic read", "## 🔮 The strategic read — three threads");

        expect(at(checkBody(subtitled, "2026-09-20", true), "error", "sections")).toHaveLength(1);
    });

    it("errors on a TL;DR bullet without exactly one link, but not before the rule existed", () =>
    {
        const unlinked = body.replace(" — ([Source](https://example.com/a))", "");

        expect(at(checkBody(unlinked, "2026-09-20", true), "error", "tldr")).toHaveLength(1);
        expect(at(checkBody(unlinked, "2026-09-20", false), "error", "tldr")).toEqual([]);
    });

    describe("the TL;DR diet", () =>
    {
        const dated = (bullets: string[]) => body
            .replace("Sunday, 2026-09-20", "Sunday, 2026-12-13")
            .replace("- **A story** — what happened — ([Source](https://example.com/a)).", bullets.join("\n"));
        const short = "- [OpenAI shipped GPT-6.3 Astra](https://openai.com/x) with native audio and video understanding.";
        const words = (n: number) => `- [Lead](https://example.com/a) ${Array.from({ length: n - 1 }, () => "word").join(" ")}.`;

        it("passes five short bullets with the link on the story", () =>
        {
            expect(checkBody(dated(Array(5).fill(short)), "2026-12-13", true)).toEqual([]);
        });

        it("errors past five bullets", () =>
        {
            expect(at(checkBody(dated(Array(6).fill(short)), "2026-12-13", true), "error", "tldr")).toHaveLength(1);
        });

        it("warns over 20 words and errors over 25", () =>
        {
            expect(at(checkBody(dated([words(20)]), "2026-12-13", true), "warn", "tldr")).toEqual([]);
            expect(at(checkBody(dated([words(21)]), "2026-12-13", true), "warn", "tldr")).toHaveLength(1);
            expect(at(checkBody(dated([words(25)]), "2026-12-13", true), "error", "tldr")).toEqual([]);
            expect(at(checkBody(dated([words(26)]), "2026-12-13", true), "error", "tldr")).toHaveLength(1);
        });

        it("warns on a source in brackets at the end of a bullet", () =>
        {
            const bracketed = "- **OpenAI shipped GPT-6.3 Astra** ([OpenAI](https://openai.com/x)).";

            expect(at(checkBody(dated([bracketed]), "2026-12-13", true), "warn", "tldr")).toHaveLength(1);
        });

        it("leaves the editions before the diet alone", () =>
        {
            const long = body.replace("- **A story** — what happened — ([Source](https://example.com/a)).", Array(9).fill(words(40)).join("\n"));

            expect(at(checkBody(long, "2026-09-20", true), "error", "tldr")).toEqual([]);
            expect(at(checkBody(long, "2026-09-20", true), "warn", "tldr")).toEqual([]);
        });
    });
});

describe("bulletWords", () =>
{
    it("counts link text and drops URLs and markup", () =>
    {
        expect(bulletWords("- **[OpenAI shipped Astra](https://openai.com/x)** — with audio.")).toBe(5);
    });
});

describe("sectionBullets", () =>
{
    it("reads a section to its end, not to the first capital Z", () =>
    {
        const body = [
            "## 🔁 Still developing",
            "",
            "- **ZCode** (carryover) — Z.ai's pledge to open-source it awaited delivery.",
            "- **Another** (carryover) — still open.",
            "",
        ].join("\n");

        expect(sectionBullets(body, "Still developing")).toHaveLength(2);
    });

    it("returns nothing for a section the edition dropped", () =>
    {
        expect(sectionBullets("## TL;DR\n\n- one\n", "Still developing")).toEqual([]);
    });
});

describe("carryoverStreaks", () =>
{
    const history = [
        { date: "2026-09-19", ids: ["a", "b"], statuses: new Map([["a", "carryover"], ["b", "new"]]) },
        { date: "2026-09-20", ids: ["a", "b"], statuses: new Map([["a", "carryover"], ["b", "carryover"]]) },
        { date: "2026-09-21", ids: ["a", "b"], statuses: new Map([["a", "carryover"], ["b", "carryover"]]) },
    ];

    it("counts the editions a story has run without news", () =>
    {
        expect(carryoverStreaks(history, "2026-09-21")).toEqual(new Map([["a", 3], ["b", 2]]));
    });

    it("breaks the run at a gap, so a story nobody recorded is not retired", () =>
    {
        const gapped = [
            { date: "2026-09-19", ids: ["a"], statuses: new Map([["a", "carryover"]]) },
            { date: "2026-09-20", ids: [], statuses: new Map() },
            { date: "2026-09-21", ids: ["a"], statuses: new Map([["a", "carryover"]]) },
        ];

        expect(carryoverStreaks(gapped, "2026-09-21")).toEqual(new Map([["a", 1]]));
    });

    it("warns once a story is dormant and still printed, and keeps quiet before that", () =>
    {
        const printed = new Set(["a"]);

        expect(at(checkLedgerHistory([], new Map(), true, new Map([["a", 3]]), printed), "warn", "dormant")).toHaveLength(1);
        expect(at(checkLedgerHistory([], new Map(), true, new Map([["a", 2]]), printed), "warn", "dormant")).toEqual([]);
    });
});

describe("checkStillDeveloping", () =>
{
    const bullets = (count: number, text: string) => ["## 🔁 Still developing", "", ...Array.from({ length: count }, (_, index) => `- **Story ${index}** (carryover) — ${text}`), ""].join("\n");

    it("passes six live bullets", () =>
    {
        expect(checkStillDeveloping(bullets(6, "the hearing is Oct 1."))).toEqual([]);
    });

    it("warns when the section outgrows the page", () =>
    {
        expect(at(checkStillDeveloping(bullets(7, "the hearing is Oct 1.")), "warn", "still-developing")).toHaveLength(1);
    });

    it("warns when a bullet's content is that nothing happened", () =>
    {
        expect(at(checkStillDeveloping(bullets(3, "no new filings this window.")), "warn", "still-developing")).toHaveLength(1);
    });
});

describe("checkRestatement", () =>
{
    const edition = (...sections: string[]) => sections.join("\n\n");
    const meta = (teaser: string) => ({ coverage: [{ id: "meta-muse-personal-agent" }], teaser });

    it("passes a page that tells each story once", () =>
    {
        const body = edition(
            "## TL;DR",
            "- Meta shipped Muse with a Secure VM and a Sentinel approval system.",
            "## 🔮 The strategic read",
            "1. Distribution, not benchmarks, decides who wins the assistant.",
            "## 🏛️ The Big Picture: the week",
            "**Sep 8 — Samsung doubled HBM4 output.** The memory supply arrived first.",
        );

        expect(checkRestatement(meta("A weekend that moved the assistant race."), body)).toEqual([]);
    });

    it("warns when the summary layers restate one claim, and names them", () =>
    {
        const claim = "the four-player race for a user's persistent context";
        const body = edition(
            "## TL;DR",
            `- Axios framed ${claim}.`,
            "## 🔮 The strategic read",
            `1. What matters is ${claim}.`,
            "## 🏛️ The Big Picture: the week",
            `**Sep 20.** Axios named ${claim}.`,
        );
        const found = at(checkRestatement(meta("A quiet morning."), body), "warn", "restatement");

        expect(found).toHaveLength(1);
        expect(found[0]).toContain("TL;DR, The strategic read, The Big Picture");
    });

    it("welds overlapping n-grams back into the phrase they spell", () =>
    {
        const claim = "a user's own persistent context window";
        const body = edition("## TL;DR", `- One: ${claim}.`, "## 🔮 The strategic read", `1. Two: ${claim}.`, "## 🏛️ The Big Picture: x", `Three: ${claim}.`);
        const found = at(checkRestatement(meta("Nothing."), body), "warn", "restatement");

        expect(found[0]).toContain("\"user own persistent context window\"");
    });

    it("lets a story be named in every layer, because a reader needs the name", () =>
    {
        const body = edition(
            "## TL;DR",
            "- Meta Muse shipped with a Secure VM.",
            "## 🔮 The strategic read",
            "1. Meta Muse reaches WhatsApp before anyone else can.",
            "## 🏛️ The Big Picture: the week",
            "**Sep 8 — Meta Muse debuts.** The first of the four.",
        );

        expect(checkRestatement(meta("Muse landed."), body)).toEqual([]);
    });

    it("ignores a phrase shared only by detail sections", () =>
    {
        const body = edition(
            "## 🧠 Models on the move",
            "An open weights release under a research only licence.",
            "## 💻 AI & Coding",
            "Another open weights release under a research only licence.",
            "## 🚀 New apps & services",
            "A third open weights release under a research only licence.",
        );

        expect(checkRestatement(meta("Nothing."), body)).toEqual([]);
    });
});

describe("readEdition / collectUrls", () =>
{
    it("reports frontmatter that does not parse, rather than throwing", () =>
    {
        expect(readEdition("---\ntitle: [unclosed\n---\nbody\n").error).toMatch(/not valid YAML/);
    });

    it("deduplicates urls, because provenance asks about each one once", () =>
    {
        expect(collectUrls("a https://x.test/1 b https://x.test/1 c https://x.test/2)")).toEqual(["https://x.test/1", "https://x.test/2"]);
    });
});

/** A 🔁 Still developing section carrying the given bullets, as the format prints it. */
function stillDeveloping(...bullets: string[])
{
    return ["## 🔁 Still developing", "", ...bullets, "", "## 📰 Notable context & opinion"].join("\n");
}

describe("printedIds", () =>
{
    it("counts a bullet for the story its bold lead names, not every id it shares a maker with", () =>
    {
        const ledger = [
            { id: "openai-gpt55-retirement", status: "carryover" },
            { id: "openai-codex-cloud", status: "carryover" },
            { id: "openai-chatgpt-sites", status: "carryover" },
            { id: "openai-dots-always-on-agents", status: "carryover" },
            { id: "personal-agent-race", status: "carryover" },
        ];
        const body = [
            "## 🔁 Still developing",
            "",
            "- **The personal-agent race** awaits the Apple v. OpenAI hearing, which could decide which agents get iPhone access.",
            "",
            "- **GPT-5.5 retirement from ChatGPT, ChatGPT Work and Codex** proceeds toward October 14; cloud users migrate.",
            "",
        ].join("\n");

        expect([...printedIds(ledger, body)].sort()).toEqual(["openai-gpt55-retirement", "personal-agent-race"]);
    });

    const coverage = [
        { id: "stepfun-step-5-preview", line: "StepFun held its October 15 date.", status: "carryover" },
        { id: "gemini-irregular-breakout", line: "No new technical detail.", status: "carryover" },
    ];

    it("returns nothing when the section was dropped, which is exact rather than a guess", () =>
    {
        expect(printedIds(coverage, "## TL;DR\n\n- Something.\n")).toEqual(new Set());
        expect(printedIds(coverage, stillDeveloping())).toEqual(new Set());
    });

    it("matches a bullet to the ledger id by the id's own words", () =>
    {
        const body = stillDeveloping("- **StepFun Step 5 Preview** (carryover) — the open-weights preview held its date.");

        expect(printedIds(coverage, body)).toEqual(new Set(["stepfun-step-5-preview"]));
    });

    it("does not match a bullet that merely shares one common word", () =>
    {
        const body = stillDeveloping("- **Gemini** (carryover) — a step forward for something else entirely.");

        expect(printedIds(coverage, body).has("stepfun-step-5-preview")).toBe(false);
    });

    it("ignores words that appear only inside a link target", () =>
    {
        const grok = [{ id: "xai-grok-4-7", line: "Stopped developing.", status: "carryover" }];
        const body = stillDeveloping("- **The personal-agent race** heads toward a hearing ([Axios](https://www.axios.com/2026/09/20/muse-instinct-grok-apple)).");

        expect(printedIds(grok, body)).toEqual(new Set());
    });

    it("counts a bullet for the entry whose own URL it links, over any word match", () =>
    {
        const ledger = [
            { id: "anthropic-new-model-ipo", status: "carryover", url: "https://www.theguardian.com/ipo" },
            { id: "anthropic-cruelty-ban", status: "carryover", url: "https://www.theverge.com/anthropic-new-usage-policy-abuse-claude" },
        ];
        const body = stillDeveloping("- **Anthropic's prohibition on sustained cruel behavior toward its models** takes effect November 12 ([The Verge](https://theverge.com/anthropic-new-usage-policy-abuse-claude/)).");

        expect(printedIds(ledger, body)).toEqual(new Set(["anthropic-cruelty-ban"]));
    });
});

describe("checkLedgerHistory — dormant", () =>
{
    const streaks = new Map([["gemini-irregular-breakout", 3]]);

    it("stays quiet when the third-strike story was retired from the page", () =>
    {
        expect(at(checkLedgerHistory([], new Map(), false, streaks, new Set()), "warn", "dormant")).toEqual([]);
    });

    it("fires when the third-strike story is still printed", () =>
    {
        const findings = at(checkLedgerHistory([], new Map(), false, streaks, new Set(["gemini-irregular-breakout"])), "warn", "dormant");

        expect(findings).toHaveLength(1);
        expect(findings[0]).toMatch(/still printed on carryover 3 in a row/);
    });

    it("stays quiet when a pending date is what keeps the story on the page", () =>
    {
        const id = "gemini-irregular-breakout";

        expect(at(checkLedgerHistory([], new Map(), false, streaks, new Set([id]), new Set([id])), "warn", "dormant")).toEqual([]);
    });
});

describe("checkDatedCarryovers", () =>
{
    const entry = (line: string, id = "stepfun-step-5-preview") => [{ id, line, status: "carryover" }];

    it("catches a dated commitment dropped from the page", () =>
    {
        const findings = at(checkDatedCarryovers(entry("Held its October 15 release date."), "", "2026-09-22"), "warn", "pending");

        expect(findings).toHaveLength(1);
        expect(findings[0]).toMatch(/October 15 pending in 23 days/);
    });

    it("stays quiet once the story is printed again", () =>
    {
        const body = stillDeveloping("- **StepFun Step 5 Preview** (carryover) — October 15 still holds.");

        expect(checkDatedCarryovers(entry("Held its October 15 release date."), body, "2026-09-22")).toEqual([]);
    });

    it("ignores a date that has already passed", () =>
    {
        expect(checkDatedCarryovers(entry("Shipped on September 19."), "", "2026-09-22")).toEqual([]);
    });

    it("ignores a bare year, which is a plan and not a commitment", () =>
    {
        expect(checkDatedCarryovers(entry("Plans to double output in 2027."), "", "2026-09-22")).toEqual([]);
    });

    it("ignores a date beyond the horizon, which re-arms as it nears", () =>
    {
        expect(checkDatedCarryovers(entry("Due December 1."), "", "2026-09-22")).toEqual([]);
    });

    it("reads an already-passed month as next year's date", () =>
    {
        const findings = at(checkDatedCarryovers(entry("Due January 5."), "", "2026-12-20"), "warn", "pending");

        expect(findings).toHaveLength(1);
    });

    it("reads past a passed date to the pending one in the same line", () =>
    {
        const line = "Hearing continued from October 1 to October 14 in San Jose.";

        expect(pendingCarryovers(entry(line, "personal-agent-race"), "2026-10-04").get("personal-agent-race")).toEqual({ phrase: "October 14", days: 10 });
    });

    it("holds the nearest of two pending dates", () =>
    {
        expect(pendingCarryovers(entry("Briefs due October 20, hearing October 9."), "2026-10-01").get("stepfun-step-5-preview")?.days).toBe(8);
    });

    it("names the held ids the dormant check has to spare", () =>
    {
        expect([...pendingCarryovers(entry("Held its October 15 release date."), "2026-09-23").keys()]).toEqual(["stepfun-step-5-preview"]);
    });

    it("says nothing about a story that is not a carryover", () =>
    {
        const escalating = [{ id: "x-y-zulu", line: "Lands October 15.", status: "escalating" }];

        expect(checkDatedCarryovers(escalating, "", "2026-09-22")).toEqual([]);
    });
});

describe("doubledListMarkers", () =>
{
    it("catches a bullet that opens with a second marker", () =>
    {
        expect(doubledListMarkers("- **A** fine line.\n- - **Apple announced** a thing.\n1. - nested by mistake\n")).toHaveLength(2);
    });

    it("leaves bold, italics, thematic breaks and code fences alone", () =>
    {
        expect(doubledListMarkers("- **Bold** lead.\n- *Italic* lead.\n* * *\n- ---\n```\n- - literal\n```\n")).toEqual([]);
    });

    it("is an error in checkBody", () =>
    {
        expect(at(checkBody("- - stray\n", "2026-10-28", false), "error", "markdown")).toHaveLength(1);
    });
});

describe("checkEmDashes", () =>
{
    it("passes a bullet using a dash pair as the parenthesis it is", () =>
    {
        expect(checkEmDashes("- **A thing happened** — with an aside — and then it resolved ([Source](https://x.test/1)).\n")).toEqual([]);
    });

    it("catches a third dash, where the reader cannot tell if the aside closed", () =>
    {
        const findings = at(checkEmDashes("- **A thing** — an aside — another clause — ([Source](https://x.test/1)).\n"), "warn", "em-dash");

        expect(findings.join(" ")).toMatch(/chain three or more em dashes/);
    });

    it("catches the decorative dash before a link attribution", () =>
    {
        const findings = at(checkEmDashes("- **A thing** happened — ([Source](https://x.test/1)).\n"), "warn", "em-dash");

        expect(findings).toHaveLength(1);
        expect(findings[0]).toMatch(/introduced by a dash/);
    });

    it("leaves prose alone, counting bullets only", () =>
    {
        expect(checkEmDashes("A paragraph — with one aside — and another — and a third.\n")).toEqual([]);
    });
});

describe("antitheses", () =>
{
    it("finds the three shapes of \"not X, but Y\"", () =>
    {
        expect(antitheses("The threat is not just the exploit but the chaining.")).toHaveLength(1);
        expect(antitheses("It is not a memo. It is a waiver.")).toHaveLength(1);
        expect(antitheses("The frontier paused itself — not at a regulator's order but because it had to.")).toHaveLength(1);
    });

    it("leaves a plain hedge alone, because it has no second half", () =>
    {
        expect(antitheses("These were remarks, not a rule, and no enforcement followed.")).toEqual([]);
        expect(antitheses("OpenAI has not certified the model, but Anthropic shipped.")).toEqual([]);
    });

    it("counts one sentence once when two shapes overlap", () =>
    {
        expect(antitheses("It is not just a price cut, but it is a signal.")).toHaveLength(1);
    });

    it("ignores code and link targets", () =>
    {
        expect(antitheses("`is not x, it is y` and [a link](https://x.test/is-not-this-it-is-that)")).toEqual([]);
    });
});

describe("headlineSlots", () =>
{
    it("collects headings, the header quote, bold lead-ins and take labels", () =>
    {
        const body = [
            "## 🔮 The strategic read",
            "> *The day in one line.*",
            "1. **The lead thread.** Detail.",
            "> 💡 **Insider take — the label.** Analysis.",
            "Plain prose is not a slot.",
        ].join("\n");

        expect(headlineSlots(body)).toEqual(["🔮 The strategic read", "The day in one line.", "The lead thread.", "the label."]);
    });
});

describe("checkAntitheses", () =>
{
    const caps = { body: 1, slots: 0 };

    it("counts the trailing contrast in a headline, where it is cheapest", () =>
    {
        expect(isContrast("the halt is the breach saga reaching the pipeline, not the press cycle.")).toBe(true);
        expect(isContrast("a date, not yet confirmed")).toBe(false);
    });

    it("passes a piece under both caps", () =>
    {
        expect(checkAntitheses("It is not a memo. It is a waiver.", ["A plain headline"], caps)).toEqual([]);
    });

    it("warns separately for the prose and the headlines", () =>
    {
        const findings = at(checkAntitheses("It is not a memo. It is a waiver. It was not a pause; it was a halt.", ["review, not generation"], caps), "warn", "antithesis");

        expect(findings).toHaveLength(2);
        expect(findings[0]).toMatch(/2 "not X, but Y" constructions/);
        expect(findings[1]).toMatch(/1 headline is built on a contrast/);
    });
});

describe("toolResults", () =>
{
    const line = (record: unknown) => JSON.stringify(record);

    it("keeps what a tool returned", () =>
    {
        const transcript = line({ type: "message", message: { role: "tool", content: "https://blog.ferstar.org/x" } });

        expect(toolResults(transcript)).toContain("ferstar");
    });

    it("drops the run's own prose and its echo of the file it is writing", () =>
    {
        const transcript = [
            line({ type: "message", message: { role: "assistant", content: "https://blog.ferster.org/x" } }),
            line({ type: "tool_display", display: "url: https://blog.ferster.org/x" }),
        ].join("\n");

        expect(toolResults(transcript)).toBe("");
    });

    it("drops a read-back of the edition under check, its proofread journal, and the checks' own reports", () =>
    {
        const call = (toolCallId: string, input: unknown) => line({ type: "message", message: { role: "assistant", content: [{ type: "tool-call", toolCallId, input }] } });
        const result = (toolCallId: string, output: string) => line({ type: "message", message: { role: "tool", content: [{ type: "tool-result", toolCallId, output }] } });
        const transcript = [
            call("a", { path: "bulletins/ai-morning-bulletin-2026-09-23.md" }),
            result("a", "https://invented.example/read-back"),
            call("b", { command: "pnpm run doctor -- --only=2026-09-23" }),
            result("b", "https://invented.example/echoed — no tool result of this run mentions"),
            call("c", { path: "bulletins/ai-morning-bulletin-2026-09-22.md" }),
            result("c", "https://blog.ferstar.org/yesterday"),
            call("d", { path: "reviews/2026-09-23.md" }),
            result("d", "https://invented.example/the-proofreader-s-own-notes"),
            call("e", { command: "pnpm run proofread:state -- --only=2026-09-23" }),
            result("e", "now: https://invented.example/a-diff-line"),
            call("f", { path: "reviews/check/2026-09-23.yaml" }),
            result("f", "url: https://invented.example/opened-by-the-source-check"),
        ].join("\n");

        const kept = toolResults(transcript, "2026-09-23");

        expect(kept).not.toContain("invented.example");
        expect(kept).toContain("ferstar");
        expect(toolResults(transcript)).toContain("invented.example");
    });

    it("survives a line that is not JSON", () =>
    {
        expect(toolResults("{ truncated")).toBe("");
    });
});

describe("urlTokens", () =>
{
    it("keeps the host and the distinguishing path segments", () =>
    {
        expect(urlTokens("https://blog.ferstar.org/en/posts/zcode-upload/")).toEqual(["blog.ferstar.org", "posts", "zcode-upload"]);
    });

    it("keeps the id a constructed link is built around", () =>
    {
        expect(urlTokens("https://news.ycombinator.com/item?id=49795579")).toContain("49795579");
    });

    it("drops segments too short to be evidence", () =>
    {
        expect(urlTokens("https://x.test/en/v2/id")).toEqual(["x.test"]);
    });
});

describe("engagementCounts", () =>
{
    it("finds every form the archive printed a score in", () =>
    {
        expect(engagementCounts("Qwen landed (567 pts, [HN](x)) and FLUX 3 shipped, reaching 306 points on HN.")).toEqual(["567 pts", "reaching 306 points on HN"]);
        expect(engagementCounts("The essay hit **583 points** and reached the HN front page.")).toEqual(["hit **583 points", "HN front page"]);
        expect(engagementCounts("a drive tool hit today's front page")).toHaveLength(1);
    });

    it("leaves a points figure that is not a score alone", () =>
    {
        expect(engagementCounts("loans price ~8.5 points above benchmark; the stock drops 20 points")).toEqual([]);
    });
});

describe("checkEngagement", () =>
{
    it("errors on a count in a ledger line, which tomorrow reads as house style", () =>
    {
        const meta = valid();

        meta.coverage = meta.coverage.map((entry, index) => index === 0 ? { ...entry, line: "FLUX 3 Image launched with 4K output, reaching 306 points on HN." } : entry);

        expect(at(checkEngagement(meta, ""), "error", "engagement")).toEqual([expect.stringContaining("story-a")]);
    });

    it("errors on a count in a story title", () =>
    {
        const meta = valid();

        meta.coverage = meta.coverage.map((entry, index) => index === 0 ? { ...entry, title: "FLUX 3 Image hits 306 points on HN" } : entry);

        expect(at(checkEngagement(meta, ""), "error", "engagement")).toEqual([expect.stringContaining("story-a` title")]);
    });

    it("errors on a count in a public field", () =>
    {
        expect(at(checkEngagement(valid({ description: "A thread (488 pts) said so." }), ""), "error", "engagement")).toHaveLength(1);
    });

    it("only warns on a count in the body", () =>
    {
        const findings = checkEngagement(valid(), "- Rowboat shipped (162 pts, 50 comments).");

        expect(at(findings, "error", "engagement")).toEqual([]);
        expect(at(findings, "warn", "engagement")).toHaveLength(1);
    });
});

describe("checkArtifactLinks", () =>
{
    const tldr = (bullet: string) => `## TL;DR\n\n${bullet}\n\n## 🔮 The strategic read\n`;

    it("warns on a TL;DR bullet whose only link is the thread", () =>
    {
        expect(at(checkArtifactLinks(valid(), tldr("- **OpenAI launched Dots** ([HN](https://news.ycombinator.com/item?id=49896604)).")), "warn", "artifact")).toHaveLength(1);
    });

    it("accepts the artifact, with or without the thread beside it", () =>
    {
        expect(checkArtifactLinks(valid(), tldr("- **FLUX 3** ([bfl.ai](https://bfl.ai/x) · [HN](https://news.ycombinator.com/item?id=1)).\n- **Sites** ([OpenAI](https://chatgpt.com/x))."))).toEqual([]);
    });

    it("warns on a ledger url that is an HN item", () =>
    {
        const meta = valid();

        meta.coverage = meta.coverage.map((entry, index) => index === 0 ? { ...entry, url: "https://news.ycombinator.com/item?id=49929391" } : entry);

        expect(at(checkArtifactLinks(meta, ""), "warn", "artifact")).toHaveLength(1);
    });
});

describe("checkJournal", () =>
{
    it("warns while a proofread journal is still in progress", () =>
    {
        const findings = checkJournal("---\nedition: 2026-10-05\nstatus: in_progress\n---\n\n# Proofread\n", "2026-10-05");

        expect(findings).toHaveLength(1);
        expect(findings[0]).toMatchObject({ check: "proofread", level: "warn" });
    });

    it("is silent for a finished journal, a journal from before statuses, and no journal", () =>
    {
        expect(checkJournal("---\nedition: 2026-10-05\nstatus: done\n---\n", "2026-10-05")).toEqual([]);
        expect(checkJournal("---\nedition: 2026-09-23\nchanges: 8\n---\n", "2026-09-23")).toEqual([]);
        expect(checkJournal(undefined, "2026-10-05")).toEqual([]);
    });
});

describe("checkFinds", () =>
{
    type Find = { id: string; kind: string; title: string; line: string; url: string; release?: string };
    type Earlier = { date: string; finds: { id: string; url: string; release?: string }[]; links: Set<string> };

    const find = (id: string, url: string, extra: Partial<Find> = {}): Find => ({ id, kind: "repo", title: id, line: "Worth a look.", url, ...extra });
    const trio = [
        find("whistle", "https://github.com/cactus/whistle"),
        find("codemode-essay", "https://lucumr.pocoo.org/2026/10/6/codemode/", { kind: "post" }),
        find("lifeos", "https://github.com/edrisranjbar/lifeos"),
    ];
    const bodyFor = (finds: Find[], launches = "- **Penguin Mail**: an email client ([site](https://penguin-mail.com/)).") => [
        "## 🚀 New apps & services",
        "",
        launches,
        "",
        "## 🔗 Finds",
        "",
        ...finds.map((entry) => `- **${entry.title}** (${entry.kind}): ${entry.line} ([source](${entry.url})).`),
        "",
        "## 🔁 Still developing",
    ].join("\n");
    const check = (finds: Find[], earlier: Earlier[] = [], body = bodyFor(finds)) => checkFinds({ finds }, body, "2026-10-12", earlier);

    it("passes three new finds printed one per bullet", () =>
    {
        expect(check(trio)).toEqual([]);
    });

    it("requires the list from 2026-10-10 and not before", () =>
    {
        expect(at(checkFinds({}, "", "2026-10-10", []), "error", "finds")).toHaveLength(1);
        expect(checkFinds({}, "", "2026-10-09", [])).toEqual([]);
    });

    it("refuses a find that is already a launch, by link or by name", () =>
    {
        const byLink = [...trio.slice(1), find("penguin", "https://penguin-mail.com")];
        const byName = [...trio.slice(1), find("penguin-mail", "https://github.com/penguin/mail", { title: "Penguin Mail" })];

        expect(at(check(byLink), "error", "finds")[0]).toMatch(/already in 🚀 New apps/);
        expect(at(check(byName), "error", "finds")[0]).toMatch(/already in 🚀 New apps/);
    });

    it("refuses a repeat find unless it names a new major release", () =>
    {
        const earlier = [{ date: "2026-10-10", finds: [{ id: "whistle", url: "https://github.com/cactus/whistle" }], links: new Set<string>() }];
        const returning = [find("whistle", "https://github.com/cactus/whistle", { release: "2.0" }), ...trio.slice(1)];

        expect(at(check(trio, earlier), "error", "finds")[0]).toMatch(/was a find on 2026-10-10/);
        expect(check(returning, earlier)).toEqual([]);

        const again: Earlier[] = [...earlier, { date: "2026-10-11", finds: [{ id: "whistle", url: "https://github.com/cactus/whistle", release: "2.0" }], links: new Set<string>() }];

        expect(at(check(returning, again), "error", "finds")[0]).toMatch(/release 2.0 was already a find on 2026-10-11/);
    });

    it("refuses the same thing under a new id", () =>
    {
        const earlier = [{ date: "2026-10-10", finds: [{ id: "whistle-stt", url: "https://github.com/cactus/whistle/" }], links: new Set<string>() }];

        expect(at(check(trio, earlier), "error", "finds")[0]).toMatch(/as `whistle-stt` — reuse that id/);
    });

    it("warns, not fails, on a find an earlier edition only linked", () =>
    {
        const earlier = [{ date: "2026-10-08", finds: [], links: new Set([urlKey("https://www.github.com/edrisranjbar/lifeos/")]) }];
        const findings = check(trio, earlier);

        expect(at(findings, "error", "finds")).toEqual([]);
        expect(at(findings, "warn", "finds")[0]).toMatch(/already linked in the 2026-10-08 edition/);
    });

    it("refuses an HN item, an unprinted find and a list that does not match the section", () =>
    {
        const hn = [find("thread", "https://news.ycombinator.com/item?id=1"), ...trio.slice(1)];

        expect(at(check(hn), "error", "finds")[0]).toMatch(/links its HN item/);
        expect(at(check(trio, [], bodyFor(trio.slice(0, 2))), "error", "finds").join(" ")).toMatch(/prints 2 bullets and `finds` lists 3.*not linked in 🔗 Finds/);
    });

    it("warns outside three to six", () =>
    {
        expect(at(check(trio.slice(0, 2)), "warn", "finds")[0]).toMatch(/2 finds/);
    });

    describe("category and tags", () =>
    {
        const filed = trio.map((entry) => ({ ...entry, category: "agents", tags: ["mcp"] }));
        const on = (finds: object[], date: string, known?: Set<string>) => checkFinds({ finds }, bodyFor(trio), date, [], known);

        it("asks for them from 2026-12-15 and not before", () =>
        {
            expect(on(trio, "2026-12-14")).toEqual([]);
            expect(at(on(trio, "2026-12-15"), "error", "finds").join(" ")).toMatch(/no `category`.*no `tags`/);
            expect(on(filed, "2026-12-15", new Set(["mcp"]))).toEqual([]);
        });

        it("refuses an unknown category, too many tags, a malformed tag and a repeated one", () =>
        {
            const bad = [
                { ...filed[0], category: "misc" },
                { ...filed[1], tags: ["a", "b", "c", "d", "e"] },
                { ...filed[2], tags: ["Claude Code", "mcp", "mcp"] },
            ];
            const errors = at(on(bad, "2026-12-15"), "error", "finds").join(" ");

            expect(errors).toMatch(/category `misc`/);
            expect(errors).toMatch(/5 tags, over the cap of 4/);
            expect(errors).toMatch(/tag `Claude Code` is not kebab-case/);
            expect(errors).toMatch(/lists tag `mcp` twice/);
        });

        it("warns on a tag no find has used, and only when it knows the vocabulary", () =>
        {
            const fresh = [{ ...filed[0], tags: ["mcp", "quantum-vibes"] }, ...filed.slice(1)];

            expect(at(on(fresh, "2026-12-15", new Set(["mcp"])), "warn", "finds")[0]).toMatch(/`quantum-vibes` is new/);
            expect(on(fresh, "2026-12-15")).toEqual([]);
        });

        it("knows the backfill's tags and every earlier edition's", () =>
        {
            const known = knownFindTags([{ finds: [{ tags: ["rust"] }] }], { whistle: { category: "local", tags: ["speech"] } });

            expect([...known].sort()).toEqual(["rust", "speech"]);
        });
    });
});

describe("transcriptProfile", () =>
{
    it("reads the profile from the config record", () =>
    {
        const transcript = [
            JSON.stringify({ id: "x", type: "session_init" }),
            JSON.stringify({ config: { model: "glm-5.2:cloud", profile: "publisher", provider: "ollama" }, type: "config" }),
        ].join("\n");

        expect(transcriptProfile(transcript)).toBe("publisher");
    });

    it("is undefined without one", () =>
    {
        expect(transcriptProfile(JSON.stringify({ type: "session_init" }))).toBeUndefined();
    });
});

describe("checkTitles", () =>
{
    const ledger = (title: unknown, status = "new") => [{ id: "story-a", line: "A fact.", status, title, url: "https://example.com/a" }];

    it("skips the editions before the field existed", () =>
    {
        expect(checkTitles(ledger(undefined), "2026-12-13")).toEqual([]);
        expect(at(checkTitles(ledger(undefined), "2026-12-14"), "error", "titles")).toHaveLength(1);
    });

    it("requires a title where the edition moved a story, not on a carryover", () =>
    {
        expect(at(checkTitles(ledger("", "escalating"), "2026-12-14"), "error", "titles")).toHaveLength(1);
        expect(checkTitles(ledger(undefined, "carryover"), "2026-12-14")).toEqual([]);
        expect(checkTitles(ledger("GitHub retires models from Copilot"), "2026-12-14")).toEqual([]);
    });

    it("warns over 60 characters and errors over 80", () =>
    {
        expect(at(checkTitles(ledger("x".repeat(61)), "2026-12-14"), "warn", "titles")).toHaveLength(1);
        expect(at(checkTitles(ledger("x".repeat(80)), "2026-12-14"), "error", "titles")).toEqual([]);
        expect(at(checkTitles(ledger("x".repeat(81)), "2026-12-14"), "error", "titles")).toHaveLength(1);
    });

    it("errors on a link or a title that is not text", () =>
    {
        expect(at(checkTitles(ledger("[Copilot](https://github.blog)"), "2026-12-14"), "error", "titles")).toHaveLength(1);
        expect(at(checkTitles(ledger(42), "2026-12-14"), "error", "titles")).toHaveLength(1);
    });
});

describe("titleNames", () =>
{
    it("takes the capitalised words after the first, minus a possessive actor and the generic AI", () =>
    {
        expect(titleNames("Google's Gemini Titanium")).toEqual(["gemini", "titanium"]);
        expect(titleNames("Alpöge's Claude-assisted math proofs")).toEqual(["claude"]);
    });

    it("falls back to the first word when nothing else is a name", () =>
    {
        expect(titleNames("Opensky")).toEqual(["opensky"]);
        expect(titleNames("Claude models breaking written rules in skills")).toEqual(["claude"]);
        expect(titleNames("Anthropic and Arm's agent hardware standard")).toEqual(["anthropic"]);
        expect(titleNames("States sue AI developers over high-risk models")).toEqual(["states"]);
    });
});

describe("checkHeadlineNames", () =>
{
    const coverage = [
        { id: "titanium", line: "A fact.", status: "new", title: "Google's Gemini Titanium", url: "https://example.com/t" },
        { id: "qwen", line: "A fact.", status: "new", title: "Alibaba's Qwen 4", url: "https://example.com/q" },
    ];
    const edition = (headline: string, cardHeadline: string, story = "titanium") => valid({ cards: [{ headline: cardHeadline, story }], coverage, headline });

    it("passes headlines that name their story", () =>
    {
        expect(checkHeadlineNames(edition("Google Gates Gemini Titanium as Allstate Goes Offline", "Google gates Gemini Titanium behind approved partners"), "2026-12-17")).toEqual([]);
        expect(checkHeadlineNames(edition("Qwen4-Max Lands as Nvidia Braces for Earnings", "Alibaba's Qwen4-Max tops the open board", "qwen"), "2026-12-17")).toEqual([]);
    });

    it("warns on the 2026-12-17 headlines, which withheld the name", () =>
    {
        const findings = checkHeadlineNames(edition("Google Gates a Frontier Cyber Model as AI Attacks Force Allstate Offline", "Google gates a frontier cyber model behind approved partners"), "2026-12-17");

        expect(at(findings, "warn", "names")).toHaveLength(2);
        expect(findings.filter((entry) => entry.level === "error")).toEqual([]);
    });

    it("skips editions before titles, and a story with no title", () =>
    {
        expect(checkHeadlineNames(edition("Google Gates a Frontier Cyber Model", "Google gates a cyber model"), "2026-12-13")).toEqual([]);
        expect(checkHeadlineNames(edition("Google Gates a Frontier Cyber Model", "Google gates a cyber model", "story-z"), "2026-12-17")).toEqual([]);
    });
});

describe("checkCards", () =>
{
    const card = (story: string, overrides: Record<string, unknown> = {}) => ({
        headline: "OpenAI ships GPT-6.3 Astra and retires GPT-5 the same day",
        kind: "launch",
        story,
        why: "A model that works a problem for a day now ships inside the coding agent.",
        ...overrides,
    });
    const deck = (cards: unknown, overrides: Record<string, unknown> = {}) => valid({ cards, ...overrides });
    const three = [card("story-a"), card("story-b"), card("story-c")];
    const tldr = "## TL;DR — the 60-second version\n\n- [Story A happened](https://example.com/0) today.\n- [Story B happened](https://example.com/1) today.\n\n## 🔮 The strategic read\n";

    it("passes a deck that opens into the ledger", () =>
    {
        expect(checkCards(deck(three), tldr, "2026-12-13")).toEqual([]);
    });

    it("skips the editions before the field existed", () =>
    {
        expect(checkCards(valid(), tldr, "2026-12-12")).toEqual([]);
        expect(at(checkCards(valid(), tldr, "2026-12-13"), "error", "cards")).toHaveLength(1);
    });

    it("errors on an eleventh card and warns under three", () =>
    {
        const letters = [..."abcdefghijk"];
        const eleven = letters.map((letter) => card(`story-${letter}`));
        const coverage = letters.map((letter, index) => ({ id: `story-${letter}`, line: "Something happened.", status: "new", url: `https://example.com/${index}` }));

        expect(at(checkCards(deck(eleven, { coverage }), tldr, "2026-12-13"), "error", "cards")).toHaveLength(1);
        expect(at(checkCards(deck(eleven.slice(0, 10), { coverage }), tldr, "2026-12-13"), "error", "cards")).toEqual([]);
        expect(at(checkCards(deck([card("story-a"), card("story-b")]), tldr, "2026-12-13"), "warn", "cards")).toHaveLength(1);
    });

    it("errors on a missing key and an unknown kind", () =>
    {
        expect(at(checkCards(deck([...three.slice(1), card("story-a", { why: undefined })]), tldr, "2026-12-13"), "error", "cards")).toHaveLength(1);
        expect(at(checkCards(deck([...three.slice(1), card("story-a", { kind: "Launch" })]), tldr, "2026-12-13"), "error", "cards")).toHaveLength(1);
    });

    it("errors on a story the ledger does not hold, a carryover and a duplicate", () =>
    {
        const ledger = valid().coverage.map((entry, index) => index === 3 ? { ...entry, status: "carryover" } : entry);

        expect(at(checkCards(deck([...three, card("story-z")]), tldr, "2026-12-13"), "error", "cards")).toHaveLength(1);
        expect(at(checkCards(deck([...three, card("story-d")], { coverage: ledger }), tldr, "2026-12-13"), "error", "cards")).toHaveLength(1);
        expect(at(checkCards(deck([...three, card("story-a")]), tldr, "2026-12-13"), "error", "cards")).toHaveLength(1);
    });

    it("errors on a link in a headline or a why", () =>
    {
        const linked = card("story-a", { why: "See [the post](https://example.com/0) for why it matters." });

        expect(at(checkCards(deck([linked, ...three.slice(1)]), tldr, "2026-12-13"), "error", "cards")).toHaveLength(1);
    });

    it("budgets the headline at 75 characters and the why at 20 words", () =>
    {
        const words = (n: number) => Array.from({ length: n }, () => "word").join(" ");
        const run = (overrides: Record<string, unknown>) => checkCards(deck([card("story-a", overrides), ...three.slice(1)]), tldr, "2026-12-13");

        expect(run({ headline: "x".repeat(75) })).toEqual([]);
        expect(at(run({ headline: "x".repeat(76) }), "warn", "cards")).toHaveLength(1);
        expect(at(run({ headline: "x".repeat(91) }), "error", "cards")).toHaveLength(1);
        expect(run({ why: words(20) })).toEqual([]);
        expect(at(run({ why: words(21) }), "warn", "cards")).toHaveLength(1);
        expect(at(run({ why: words(26) }), "error", "cards")).toHaveLength(1);
    });

    it("requires an analysis from 2026-12-15, budgeted at 60 to 120 words with a cap of 150", () =>
    {
        const words = (n: number) => Array.from({ length: n }, () => "word").join(" ");
        const run = (overrides: Record<string, unknown>, date = "2026-12-15") => checkCards(deck([card("story-a", { analysis: words(80), ...overrides }), ...three.slice(1).map((other) => ({ ...other, analysis: words(80) }))]), tldr, date);

        expect(run({})).toEqual([]);
        expect(at(run({ analysis: undefined }), "error", "cards")).toHaveLength(1);
        expect(run({ analysis: words(80) })).toEqual([]);
        expect(at(run({ analysis: words(59) }), "warn", "cards")).toHaveLength(1);
        expect(at(run({ analysis: words(121) }), "warn", "cards")).toHaveLength(1);
        expect(at(run({ analysis: words(151) }), "error", "cards")).toHaveLength(1);
        expect(at(run({ analysis: `${words(80)} [source](https://example.com/0)` }), "error", "cards")).toHaveLength(1);
    });

    it("warns when a TL;DR story has no card", () =>
    {
        expect(at(checkCards(deck([card("story-b"), card("story-c"), card("story-d")]), tldr, "2026-12-13"), "warn", "cards")).toEqual([
            "the TL;DR links `story-a` and the deck has no card for it",
        ]);
    });
});

describe("checkEngagement on cards", () =>
{
    it("errors on an HN count in a card", () =>
    {
        const meta = valid({ cards: [{ headline: "A launch draws 900 points on HN", kind: "launch", story: "story-a", why: "It matters." }] });

        expect(at(checkEngagement(meta, ""), "error", "engagement")).toHaveLength(1);
    });

    it("errors on an HN count in a card's analysis", () =>
    {
        const meta = valid({ cards: [{ analysis: "The thread drew 900 points on HN, which says demand is real.", headline: "A launch", kind: "launch", story: "story-a", why: "It matters." }] });

        expect(at(checkEngagement(meta, ""), "error", "engagement")).toHaveLength(1);
    });
});
