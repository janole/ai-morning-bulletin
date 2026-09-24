import fs from "node:fs";
import path from "node:path";

import { parse as parseYaml } from "yaml";

const ARTICLES = path.join(process.cwd(), "articles");

/** One entry of an article's `sources:` block. */
export type ArticleSource = {
    title: string;
    publisher?: string;
    date?: string;
    url: string;
};

/** An article's frontmatter plus its raw MDX body. */
export type Article = {
    slug: string;
    date: string;
    /** The hed: short, display-sized. */
    title: string;
    /** The dek: one line saying what the piece argues. */
    subtitle?: string;
    /** The standfirst: a paragraph, and the description search engines and cards get. */
    excerpt?: string;
    tags: string[];
    sources: ArticleSource[];
    body: string;
    /** The whole file as authored, frontmatter included — what `/articles/<slug>/article.md` serves. */
    source: string;
};

/**
 * Split a `---` frontmatter block from the body.
 *
 * Deliberately not a package: the shape is fixed by `docs/article-contract.md` and
 * enforced by `pnpm run doctor:articles`, so a malformed block has already failed a
 * check by the time it reaches here and should throw rather than degrade.
 */
function splitFrontMatter(source: string): { frontMatter: string; body: string }
{
    const [, frontMatter, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source) ?? [];

    if (frontMatter === undefined || body === undefined)
    {
        throw new Error("article has no frontmatter block");
    }

    return { frontMatter, body };
}

function toArticle(file: string): Article
{
    const source = fs.readFileSync(path.join(ARTICLES, file), "utf8");
    const { frontMatter, body } = splitFrontMatter(source);
    const data = parseYaml(frontMatter) as Record<string, unknown>;

    return {
        // The filename is the slug. A `slug:` key would be the same fact in two places,
        // and the check that they agree is a check that need not exist.
        slug: file.replace(/\.md$/, ""),
        date: String(data.date ?? ""),
        title: String(data.title ?? ""),
        subtitle: typeof data.subtitle === "string" ? data.subtitle : undefined,
        excerpt: typeof data.excerpt === "string" ? data.excerpt : undefined,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        sources: Array.isArray(data.sources) ? (data.sources as ArticleSource[]) : [],
        body,
        source,
    };
}

/** Every article, newest first. */
export function readArticles(): Article[]
{
    if (!fs.existsSync(ARTICLES))
    {
        return [];
    }

    return fs.readdirSync(ARTICLES)
        .filter((file) => file.endsWith(".md"))
        .map(toArticle)
        .sort((a, b) => b.date.localeCompare(a.date));
}

/** One article by slug, or `undefined` when the slug does not resolve. */
export function readArticle(slug: string): Article | undefined
{
    return readArticles().find((article) => article.slug === slug);
}

/** `2026-09-15` as `15 September 2026`, pinned so the build and the browser agree. */
export function formatArticleDate(date: string): string
{
    return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    });
}
