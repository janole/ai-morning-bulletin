import { type Bulletin, listBulletins } from "./(site)/bulletin-list";

/** One edition as a feed or an index lists it: dated, summarised, with absolute URLs. */
export type FeedEntry = {
    kind: "edition";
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
 * Editions newest first, with every URL absolute under `siteUrl`.
 *
 * `siteUrl` already carries the base path (`resolveSiteUrl`), so `/<repo>` is not added
 * here. `editions` caps the list — the feed takes the newest 30, `llms.txt` takes them all.
 */
export function feedEntries(
    bulletins: Pick<Bulletin, "date" | "headline" | "summary">[],
    siteUrl: string,
    editions = Infinity,
): FeedEntry[]
{
    return [...bulletins]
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
}

/** `feedEntries` over the archive as the site reads it: the page map. */
export async function listFeedEntries(siteUrl: string, editions?: number): Promise<FeedEntry[]>
{
    return feedEntries(await listBulletins(), siteUrl, editions);
}
