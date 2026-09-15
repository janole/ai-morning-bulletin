import { describe, expect, it } from "vitest";

import { rewriteFrontMatter, stripLeadingTitle } from "./import-articles.mjs";

describe("stripLeadingTitle", () =>
{
    it("drops an opening H1 that restates the frontmatter title", () =>
    {
        expect(stripLeadingTitle("# A Tool, Not a Person\n\nWithin 72 hours…")).toBe("Within 72 hours…");
    });

    it("keeps an H1 that is not the first thing in the body", () =>
    {
        const body = "A lede paragraph.\n\n# Later heading\n";

        expect(stripLeadingTitle(body)).toBe(body);
    });

    it("leaves a body that opens with an H2 alone", () =>
    {
        expect(stripLeadingTitle("## Summary\n\nText.")).toBe("## Summary\n\nText.");
    });
});

describe("rewriteFrontMatter", () =>
{
    const source = [
        "---",
        "title: A Tool, Not a Person",
        "type: note",
        "excerpt: A colon: a \"quote\"; a semicolon — all unquoted.",
        "---",
        "# A Tool, Not a Person",
        "",
        "The body.",
        "",
    ].join("\n");

    it("drops the vault-only `type` key and stamps date and slug", () =>
    {
        const result = rewriteFrontMatter(source, "2026-09-15", "a-tool-not-a-person");

        expect(result).not.toContain("type: note");
        expect(result).toContain("\ndate: 2026-09-15\n");
        expect(result).toContain("\nslug: a-tool-not-a-person\n");
    });

    it("passes awkward scalars through byte for byte rather than re-serializing", () =>
    {
        expect(rewriteFrontMatter(source, "2026-09-15", "x"))
            .toContain("excerpt: A colon: a \"quote\"; a semicolon — all unquoted.");
    });

    it("does not escape the body, because an article is authored MDX", () =>
    {
        const withJsx = source.replace("The body.", "<Note kind=\"key\">Still JSX.</Note>");

        expect(rewriteFrontMatter(withJsx, "2026-09-15", "x")).toContain("<Note kind=\"key\">Still JSX.</Note>");
    });

    it("refuses a file with no frontmatter instead of guessing", () =>
    {
        expect(() => rewriteFrontMatter("# Just a heading\n", "2026-09-15", "x")).toThrow(/no frontmatter/);
    });
});
