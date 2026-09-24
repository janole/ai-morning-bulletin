import { readArticle, readArticles } from "../../../article-source";

export const dynamic = "force-static";
export const dynamicParams = false;

/** One source file per article, emitted by the static export as `articles/<slug>/article.md`. */
export function generateStaticParams()
{
    return readArticles().map((article) => ({ slug: article.slug }));
}

/**
 * An article's markdown exactly as it sits in `articles/`, frontmatter and all.
 *
 * A folder named `article.md` beside the page rather than `/articles/<slug>.md`: that URL
 * would need a second dynamic segment at the page's level, and Next refuses two slug names
 * for one path. Only the slugs listed above ever reach this, as with the bulletin route.
 */
export async function GET(_request: Request, props: { params: Promise<{ slug: string }> })
{
    const { slug } = await props.params;

    return new Response(readArticle(slug)?.source, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
