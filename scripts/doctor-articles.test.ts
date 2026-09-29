import { beforeAll, describe, expect, it } from "vitest";

import { articleSlots, checkDatedClaims, checkEmphasis, checkFrontMatter, checkLayers, checkMdx, checkReveals, checkSources, checkTags, readArticle } from "./doctor-articles.mjs";

/** A frontmatter that passes every check, for a test to break one field of. */
function valid(overrides: Record<string, unknown> = {})
{
    return {
        date: "2026-09-15",
        excerpt: "A standfirst that works detached from the piece, because a search result and a social card are the only places some readers will ever meet it.",
        sources: [{ publisher: "The Register", title: "Something happened", url: "https://example.com/one" }],
        subtitle: "Three incompatible answers to who is liable when an agent acts",
        tags: ["ai", "liability", "analysis"],
        title: "A Tool, Not a Person",
        ...overrides,
    };
}

/** The messages of every finding at a level, for asserting on one rule at a time. */
function at(findings: { check: string; level: string; message: string }[], level: string, check: string)
{
    return findings.filter((entry) => entry.level === level && entry.check === check).map((entry) => entry.message);
}

describe("readArticle", () =>
{
    it("reports a missing frontmatter block rather than throwing", () =>
    {
        expect(readArticle("# Just a body\n").error).toBe("no frontmatter block");
    });

    it("reports YAML that does not parse", () =>
    {
        expect(readArticle("---\ntitle: \"unclosed\ntags: [\n---\nbody\n").error).toMatch(/not valid YAML/);
    });
});

describe("checkFrontMatter", () =>
{
    it("passes a complete article", () =>
    {
        expect(checkFrontMatter(valid(), "a-tool-not-a-person")).toEqual([]);
    });

    it("names every missing required field", () =>
    {
        const findings = at(checkFrontMatter({ title: "Only a title" }, "slug"), "error", "contract");

        expect(findings).toHaveLength(5);
        expect(findings.join(" ")).toMatch(/`sources` is missing/);
    });

    it("rejects a key nothing reads, and says why `slug` in particular", () =>
    {
        expect(at(checkFrontMatter(valid({ slug: "a-tool-not-a-person" }), "a-tool-not-a-person"), "error", "contract"))
            .toEqual(["`slug` has no consumer — the filename is the slug"]);
    });

    it("rejects the vault's `related` block", () =>
    {
        expect(at(checkFrontMatter(valid({ related: ["[[doc:bulletins/x.md]]"] }), "slug"), "error", "contract"))
            .toHaveLength(1);
    });

    it("errors over a budget ceiling and warns before it", () =>
    {
        expect(at(checkFrontMatter(valid({ title: "x".repeat(81) }), "slug"), "error", "budget")).toHaveLength(1);
        expect(at(checkFrontMatter(valid({ title: "x".repeat(75) }), "slug"), "warn", "budget")).toHaveLength(1);
        expect(at(checkFrontMatter(valid({ title: "x".repeat(70) }), "slug"), "warn", "budget")).toEqual([]);
    });

    it("measures the budget as a reader sees it, with YAML folding undone", () =>
    {
        expect(at(checkFrontMatter(valid({ title: `${"x".repeat(60)}\n  ${"y".repeat(60)}` }), "slug"), "error", "budget")).toHaveLength(1);
    });

    it("rejects a date that is not a sortable day", () =>
    {
        expect(at(checkFrontMatter(valid({ date: "2026-09" }), "slug"), "error", "date")).toHaveLength(1);
    });

    it("rejects a future date, which would pin the piece to the top of every listing", () =>
    {
        expect(at(checkFrontMatter(valid({ date: "2099-01-01" }), "slug"), "error", "date")).toHaveLength(1);
    });

    it("rejects a slug that is not kebab-case, because it is the URL", () =>
    {
        expect(at(checkFrontMatter(valid(), "A Tool Not A Person"), "error", "slug")).toHaveLength(1);
    });
});

describe("checkTags", () =>
{
    it("rejects vault taxonomy and a bare year", () =>
    {
        expect(at(checkTags(["ai", "blog", "2026", "analysis"]), "error", "tags")).toHaveLength(2);
    });

    it("rejects a tag that is not lower-case kebab", () =>
    {
        expect(at(checkTags(["ai", "Machine Learning", "analysis"]), "error", "tags")).toHaveLength(1);
    });

    it("warns at both ends of the row", () =>
    {
        expect(at(checkTags(["ai"]), "warn", "tags")).toHaveLength(1);
        expect(at(checkTags(Array.from({ length: 11 }, (_, index) => `tag-${index}`)), "warn", "tags")).toHaveLength(1);
    });
});

describe("checkSources", () =>
{
    it("passes a well-formed list", () =>
    {
        expect(checkSources(valid().sources, "Body with no links.\n")).toEqual([]);
    });

    it("rejects an empty apparatus", () =>
    {
        expect(at(checkSources([], ""), "error", "sources")).toHaveLength(1);
    });

    it("rejects a missing title and a non-URL, and warns on a missing publisher", () =>
    {
        const findings = checkSources([{ url: "example.com/one" }], "");

        expect(at(findings, "error", "sources")).toHaveLength(2);
        expect(at(findings, "warn", "sources")).toHaveLength(1);
    });

    it("rejects the same URL listed twice", () =>
    {
        const twice = [valid().sources[0], { ...valid().sources[0], title: "Same link, other words" }];

        expect(at(checkSources(twice, ""), "error", "sources")).toEqual(["source 2 repeats the URL of source 1"]);
    });

    it("accepts a source datable only to a month or a year", () =>
    {
        expect(checkSources([{ ...valid().sources[0], date: "2026-08" }], "")).toEqual([]);
        expect(checkSources([{ ...valid().sources[0], date: "1934" }], "")).toEqual([]);
        expect(at(checkSources([{ ...valid().sources[0], date: "August 2026" }], ""), "error", "sources")).toHaveLength(1);
    });

    it("catches a body link the article does not list", () =>
    {
        const body = "As [reported](https://example.com/two) elsewhere.\n";

        expect(at(checkSources(valid().sources, body), "error", "citation"))
            .toEqual(["the body links https://example.com/two and `sources` does not list it"]);
    });

    it("accepts a body link that is listed, trailing punctuation and all", () =>
    {
        expect(checkSources(valid().sources, "See https://example.com/one.\n")).toEqual([]);
    });
});

describe("checkLayers", () =>
{
    it("passes three layers that each say something new", () =>
    {
        expect(checkLayers(valid(), "An opening that is not the standfirst.\n\n## A section\n\nMore.\n")).toEqual([]);
    });

    it("rejects a standfirst that swallows the dek word for word", () =>
    {
        const meta = valid({ excerpt: "In one week, three incompatible answers to who is liable when an agent acts arrived at once." });

        expect(at(checkLayers(meta, "Body.\n\n## A section\n"), "error", "layers")).toHaveLength(1);
    });

    it("warns when the dek only restates the hed", () =>
    {
        expect(at(checkLayers(valid({ subtitle: "More on a Tool, Not a Person" }), "Body.\n\n## S\n"), "warn", "layers")).toHaveLength(1);
    });

    it("warns when the body opens on the standfirst a reader has just read", () =>
    {
        expect(at(checkLayers(valid(), `${valid().excerpt}\n\n## A section\n`), "warn", "layers")).toHaveLength(1);
    });

    it("rejects a body References section, which the footer already prints", () =>
    {
        expect(at(checkLayers(valid(), "Body.\n\n## References\n\n- A link\n"), "error", "apparatus")).toHaveLength(1);
        expect(at(checkLayers(valid(), "Body.\n\n### Sources\n"), "error", "apparatus")).toHaveLength(1);
    });

    it("rejects a leading `#` heading, which would print the hed twice", () =>
    {
        expect(at(checkLayers(valid(), "# A Tool, Not a Person\n\nBody.\n\n## S\n"), "error", "body")).toHaveLength(1);
    });

    it("warns about a piece with no way in", () =>
    {
        expect(at(checkLayers(valid(), "Just one long block of prose.\n"), "warn", "body")).toHaveLength(1);
    });
});

describe("checkMdx", () =>
{
    // The first compile imports Nextra's compiler and builds its highlighter: ~2.5 s on a
    // laptop, past Vitest's 5 s default on a slow VPS. Paying it here keeps it off whichever
    // test happens to run first. Every compile after it takes milliseconds.
    beforeAll(async () =>
    {
        await checkMdx("warm-up\n", "slug");
    }, 60_000);

    it("passes prose that compiles", async () =>
    {
        expect(await checkMdx("Ordinary **prose** with a [link](https://example.com).\n", "slug")).toEqual([]);
    });

    it("catches the bare `<` that fails the build with no filename", async () =>
    {
        expect(at(await checkMdx("priced at <half the cost\n", "slug"), "error", "mdx")).toHaveLength(1);
    });

    it("leaves a `<` inside a code span alone, where it is meant literally", async () =>
    {
        expect(await checkMdx("priced at `<half` the cost\n", "slug")).toEqual([]);
    });
});

describe("articleSlots", () =>
{
    it("reads the hed, the dek, the headings and the pull quotes", () =>
    {
        const body = "## A heading\n\nProse.\n\n<PullQuote cite=\"x\">\nThe quote.\n</PullQuote>\n";

        expect(articleSlots(valid(), body)).toEqual(["A Tool, Not a Person", "Three incompatible answers to who is liable when an agent acts", "A heading", "The quote."]);
    });
});

describe("checkReveals", () =>
{
    /** Three of a line, so a rule capped at two has something to complain about. */
    const thrice = (line: string) => [line, line, line].join("\n");

    it("passes prose that stays under the cap", () =>
    {
        expect(checkReveals("It is the injury.\nThat is the shape of the thing.\n")).toEqual([]);
    });

    it("catches the placeholder left at the end of a sentence", () =>
    {
        expect(checkReveals(thrice("It is the injury."))).toHaveLength(1);
        expect(checkReveals(thrice("That is the shape of the thing."))).toHaveLength(1);
    });

    it("counts a heading, which is read cold", () =>
    {
        expect(checkReveals(thrice("## The waiver is the tell"))).toHaveLength(1);
    });

    it("sees through an adjective, where the noun is still withheld", () =>
    {
        expect(checkReveals(thrice("A waiver separates them, and it is the only difference."))).toHaveLength(1);
    });

    it("leaves a sentence that names what it means", () =>
    {
        expect(checkReveals(thrice("A waiver is the only thing separating a lawful safety standard from a cartel."))).toEqual([]);
        expect(checkReveals(thrice("The demand for coordination is evidence that the route is closed by economics."))).toEqual([]);
    });
});

describe("checkEmphasis", () =>
{
    /** A bolded claim long enough to clear the length floor. */
    const claim = (n: number) => `The coalition is evidence that route ${n} is closed by economics.`;

    /** N emphasised claims, each inside a paragraph rather than opening one. */
    const claims = (n: number) => Array.from({ length: n }, (_, i) => `Context first. **${claim(i)}**`).join("\n\n");

    it("passes a piece that stays inside the budget", () =>
    {
        expect(checkEmphasis(claims(4))).toEqual([]);
    });

    it("warns once the budget is exceeded", () =>
    {
        const out = at(checkEmphasis(claims(5)), "warn", "emphasis");

        expect(out).toHaveLength(1);
        expect(out[0]).toContain("5 bolded conclusions");
    });

    it("does not count a bolded term", () =>
    {
        expect(checkEmphasis(claims(4) + "\n\nBrought under **Section 1 of the Sherman Act**, it alleges a cartel.")).toEqual([]);
    });

    it("does not count a label opening a list item or a paragraph", () =>
    {
        const labels = ["1. **" + claim(9) + "** And then the body.", "**" + claim(8) + "** Body follows."].join("\n\n");

        expect(checkEmphasis(claims(4) + "\n\n" + labels)).toEqual([]);
    });

    it("ignores fenced code", () =>
    {
        expect(checkEmphasis("```\n" + claims(9) + "\n```")).toEqual([]);
    });
});

describe("checkDatedClaims", () =>
{
    it("passes a dated claim that names its subject", () =>
    {
        expect(checkDatedClaims("On 18 August 2026, OpenAI stopped its largest training run.")).toEqual([]);
    });

    it("passes when the name opens the sentence", () =>
    {
        expect(checkDatedClaims("Astra shipped two weeks later, on 3 September.")).toEqual([]);
    });

    it("warns when the subject is left unnamed", () =>
    {
        const out = at(checkDatedClaims("On 1 September the company paused its most capable model."), "warn", "dated");

        expect(out).toHaveLength(1);
        expect(out[0]).toContain("never name their subject");
    });

    it("does not mistake a month or a sentence-opener for a name", () =>
    {
        expect(checkDatedClaims("By 22 September the response had settled.")).toHaveLength(1);
    });

    it("ignores a link target, which names a host and not a subject", () =>
    {
        expect(checkDatedClaims("On 3 September it [shipped](https://openai.com/index/gpt-6-astra/).")).toHaveLength(1);
    });

    it("ignores a fragment left by an abbreviation, whose subject was cut off", () =>
    {
        expect(checkDatedClaims("*FTC v. Keppel*, 291 U.S. 304, decided on 5 February 1934, is about candy.")).toEqual([]);
    });

    it("ignores headings and fenced code", () =>
    {
        expect(checkDatedClaims("## What happened on 4 August 2026\n\n```\nOn 4 August 2026 it moved.\n```")).toEqual([]);
    });
});
