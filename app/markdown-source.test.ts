import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { type Article, readArticles } from "./(article)/article-source";
import { articleMarkdown, bulletinMarkdown } from "./markdown-source";

const SITE = "https://example.github.io/ai-morning-bulletin";

function article(overrides: Partial<Article> = {}): Article
{
    return {
        slug: "a-slug",
        date: "2026-09-23",
        title: "The Hed",
        subtitle: "The dek",
        excerpt: "The standfirst.",
        tags: ["policy"],
        sources: [{ title: "A source", publisher: "Pub", date: "2026-09-01", url: "https://example.com/a" }],
        body: "Body text.\n",
        ...overrides,
    };
}

describe("bulletinMarkdown", () =>
{
    it("drops the frontmatter and keeps the body verbatim", () =>
    {
        const body = "# ☀️ AI Morning Bulletin — Thursday, 2026-09-24\n\n> *Tagline.*\n";

        expect(bulletinMarkdown(`---\ntitle: x\ncoverage:\n  - id: y\n---\n\n${body}`)).toBe(body);
    });

    it("strips the frontmatter of every edition in bulletins/", () =>
    {
        const dir = path.join(process.cwd(), "bulletins");

        for (const file of fs.readdirSync(dir).filter((name) => /^ai-morning-bulletin-\d{4}-\d{2}-\d{2}\.md$/.test(name)))
        {
            const markdown = bulletinMarkdown(fs.readFileSync(path.join(dir, file), "utf8"));

            expect(markdown, file).toMatch(/^# /);
            expect(markdown, file).not.toMatch(/^coverage:/m);
        }
    });
});

describe("articleMarkdown", () =>
{
    it("renders the header and a numbered source list, and leaves out excerpt and tags", () =>
    {
        const markdown = articleMarkdown(article(), SITE);

        expect(markdown).toBe([
            "# The Hed",
            "*The dek*",
            "23 September 2026",
            "Body text.",
            "## Sources",
            "1. [A source](https://example.com/a) — Pub, 2026-09-01\n",
        ].join("\n\n"));
    });

    it("rewrites Note, PullQuote and Figure as plain markdown", () =>
    {
        const body = [
            "<Note kind=\"caution\" label=\"Alleged\">",
            "First line.",
            "",
            "Second line.",
            "</Note>",
            "",
            "<Note kind=\"key\">",
            "Keyed.",
            "</Note>",
            "",
            "<PullQuote cite=\"The gap\">",
            "Louder.",
            "</PullQuote>",
            "",
            "<Figure",
            "    src=\"/articles/chart.svg\"",
            "    alt=\"A chart\"",
            "    caption=\"What it shows.\"",
            "/>",
        ].join("\n");

        const markdown = articleMarkdown(article({ body }), SITE);

        expect(markdown).toContain("> **Alleged**\n>\n> First line.\n>\n> Second line.");
        expect(markdown).toContain("> **Key point**\n>\n> Keyed.");
        expect(markdown).toContain("> Louder.\n>\n> — The gap");
        expect(markdown).toContain(`![A chart](${SITE}/articles/chart.svg)\n\n*What it shows.*`);
    });

    it("refuses a component it has no markdown form for", () =>
    {
        expect(() => articleMarkdown(article({ body: "<Aside>\nHi\n</Aside>\n" }), SITE)).toThrow("<Aside>");
    });

    it("renders every article in articles/ with no JSX left and every source listed", () =>
    {
        for (const piece of readArticles())
        {
            const markdown = articleMarkdown(piece, SITE);

            expect(markdown, piece.slug).toMatch(new RegExp(`^# ${piece.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\n`));
            expect(markdown, piece.slug).not.toMatch(/^<\/?[A-Z]/m);

            for (const source of piece.sources)
            {
                expect(markdown, piece.slug).toContain(`](${source.url})`);
            }
        }
    });
});
