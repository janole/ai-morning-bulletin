import { describe, expect, it } from "vitest";

import { escapeMdx, rewriteFrontMatter, stripLeadingEmoji } from "./import-bulletins.mjs";

describe("escapeMdx", () =>
{
    it("escapes a less-than sign in prose, which MDX reads as a JSX opener", () =>
    {
        expect(escapeMdx("parity at <half cost")).toBe("parity at &lt;half cost");
    });

    it("escapes a brace in prose", () =>
    {
        expect(escapeMdx("the {{ x }} template")).toBe("the &#123;&#123; x }} template");
    });

    it("leaves inline code alone", () =>
    {
        expect(escapeMdx("run `codex fork <SESSION_ID>` first")).toBe("run `codex fork <SESSION_ID>` first");
    });

    it("leaves fenced code alone", () =>
    {
        const fenced = "before\n\n```yaml\nTITLE=${{ github.event.issue.title }}\nif a < b\n```\n\nafter";

        expect(escapeMdx(fenced)).toBe(fenced);
    });

    it("escapes prose on both sides of a fence", () =>
    {
        expect(escapeMdx("a < b\n\n```\nc < d\n```\n\ne < f")).toBe("a &lt; b\n\n```\nc < d\n```\n\ne &lt; f");
    });
});

describe("stripLeadingEmoji", () =>
{
    it("drops a leading emoji and the space after it", () =>
    {
        expect(stripLeadingEmoji("## 🧠 The Big Picture")).toBe("## The Big Picture");
    });

    it("leaves no invisible tail behind on a variation-selector emoji", () =>
    {
        expect(stripLeadingEmoji("## 🏛️ Policy & Regulation")).toBe("## Policy & Regulation");
    });

    it("drops a run of several leading emoji", () =>
    {
        expect(stripLeadingEmoji("# 🚨 🔴 Breaking")).toBe("# Breaking");
    });

    it("keeps an emoji that is part of the headline rather than decoration", () =>
    {
        expect(stripLeadingEmoji("## The 🧠 in the machine")).toBe("## The 🧠 in the machine");
    });

    it("strips a leading emoji from a blockquote callout, keeping emoji inside the text", () =>
    {
        expect(stripLeadingEmoji("> 💡 **Insider take** — 🧠 stays.")).toBe("> **Insider take** — 🧠 stays.");
    });

    it("strips a leading pin emoji from a blockquote backdrop line", () =>
    {
        expect(stripLeadingEmoji("> 📌 This is the backdrop.")).toBe("> This is the backdrop.");
    });

    it("leaves a blockquote without a leading emoji alone", () =>
    {
        expect(stripLeadingEmoji("> *The labs asked the government to slow the race.*")).toBe("> *The labs asked the government to slow the race.*");
    });

    it("leaves a hash inside fenced code alone", () =>
    {
        const fenced = "```sh\n# 🧠 not a heading\n```";

        expect(stripLeadingEmoji(fenced)).toBe(fenced);
    });
});

describe("rewriteFrontMatter", () =>
{
    const source = [
        "---",
        "title: AI Morning Bulletin — 2026-09-15",
        "type: note",
        "tags:",
        "  - ai",
        "headline: The Accountability Wave",
        "description: A colon: a \"quote\"; a semicolon — all unquoted.",
        "---",
        "# Heading",
        "",
        "priced at <half.",
        "",
    ].join("\n");

    it("drops the vault-only `type` key and stamps the date", () =>
    {
        const result = rewriteFrontMatter(source, "2026-09-15");

        expect(result).not.toContain("type: note");
        expect(result).toContain("\ndate: 2026-09-15\n");
    });

    it("passes awkward scalars through byte for byte rather than re-serializing", () =>
    {
        expect(rewriteFrontMatter(source, "2026-09-15"))
            .toContain("description: A colon: a \"quote\"; a semicolon — all unquoted.");
    });

    it("escapes the body but not the frontmatter", () =>
    {
        expect(rewriteFrontMatter(source, "2026-09-15")).toContain("priced at &lt;half.");
    });

    it("refuses a file with no frontmatter instead of guessing", () =>
    {
        expect(() => rewriteFrontMatter("# Just a heading\n", "2026-09-15")).toThrow(/no frontmatter/);
    });
});
