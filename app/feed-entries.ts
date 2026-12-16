import { type Article, readArticles } from "./(article)/article-source";
import { type Bulletin, listBulletins } from "./(site)/bulletin-list";

/** One edition or article as a feed or an index lists it: dated, summarised, with absolute URLs. */
export type FeedEntry = {
    kind: "edition" | "article";
    /** `YYYY-MM-DD`. */
    date: string;
    title: string;
    summary?: string;
    /** The page a reader opens. Doubles as the entry's stable id. */
    url: string;
    /** The plain-markdown source of the same page. */
    markdownUrl: string;
};

/**
 * Editions and articles merged newest first, with every URL absolute under `siteUrl`.
 *
 * `siteUrl` already carries the base path (`resolveSiteUrl`), so `/<repo>` is not added
 * here. `editions` caps the bulletins only — the feed takes the newest 30, `llms.txt` takes
 * them all — while every article is always kept: there are a handful, and an old article
 * pushed out by a month of editions would vanish from a reader's subscription for no reason.
 * On a shared date the edition comes first, because it is what that morning published.
 */
export function feedEntries(
    bulletins: Pick<Bulletin, "date" | "headline" | "summary">[],
    articles: Pick<Article, "slug" | "date" | "title" | "subtitle" | "excerpt">[],
    siteUrl: string,
    editions = Infinity,
): FeedEntry[]
{
    const fromBulletins = [...bulletins]
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, editions)
        .map((bulletin): FeedEntry => ({
            kind: "edition",
            date: bulletin.date,
            title: bulletin.headline,
            summary: bulletin.summary,
            url: `${siteUrl}/${bulletin.date}/`,
            markdownUrl: `${siteUrl}/bulletins/${bulletin.date}.md`,
        }));

    const fromArticles = articles.map((article): FeedEntry => ({
        kind: "article",
        date: article.date,
        title: article.title,
        // The dek says what the piece argues in one line; the standfirst stands in without one.
        summary: article.subtitle ?? article.excerpt,
        url: `${siteUrl}/articles/${article.slug}/`,
        markdownUrl: `${siteUrl}/articles/${article.slug}/article.md`,
    }));

    return [...fromBulletins, ...fromArticles].sort((a, b) =>
        b.date.localeCompare(a.date) || (a.kind === b.kind ? 0 : a.kind === "edition" ? -1 : 1));
}

/** `feedEntries` over the archive as the site reads it: the page map and `articles/`. */
export async function listFeedEntries(siteUrl: string, editions?: number): Promise<FeedEntry[]>
{
    return feedEntries(await listBulletins(), readArticles(), siteUrl, editions);
}
