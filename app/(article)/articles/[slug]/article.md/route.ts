import { articleMarkdown } from "../../../../markdown-source";
import { readArticle, readArticles } from "../../../article-source";

export const dynamic = "force-static";
export const dynamicParams = false;

/** One source file per article, emitted by the static export as `articles/<slug>/article.md`. */
export function generateStaticParams()
{
    return readArticles().map((article) => ({ slug: article.slug }));
}

/**
 * An article as plain markdown: its frontmatter rendered as a heading and a source list,
 * its MDX blocks as their markdown equivalents. See `app/markdown-source.ts`.
 *
 * A folder named `article.md` beside the page rather than `/articles/<slug>.md`: that URL
 * would need a second dynamic segment at the page's level, and Next refuses two slug names
 * for one path. Only the slugs listed above ever reach this, as with the bulletin route.
 */
export async function GET(_request: Request, props: { params: Promise<{ slug: string }> })
{
    const { slug } = await props.params;
    // Absolute, because a root-relative figure path loses `basePath` outside the page.
    const markdown = articleMarkdown(readArticle(slug)!, process.env.NEXT_PUBLIC_SITE_URL ?? "");

    return new Response(markdown, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
