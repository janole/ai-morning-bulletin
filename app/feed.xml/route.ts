import { site, siteUrl } from "../../site.config";
import { listFeedEntries } from "../feed-entries";
import { atomFeed } from "./atom";

export const dynamic = "force-static";

/** How many editions the feed carries. Articles are all kept; see `feedEntries`. */
const EDITIONS = 30;

/**
 * The Atom feed: the newest editions and every article, each with a summary and links to its
 * page and its `.md` source (Plan 014). A route handler at a literal filename, like
 * `manifest.webmanifest`, so the static export writes it as `feed.xml`.
 *
 * The wire is left out on purpose: it is intraday, and its items already sit on their
 * story threads.
 */
export async function GET()
{
    const entries = await listFeedEntries(siteUrl, EDITIONS);

    return new Response(
        atomFeed({
            title: site.name,
            subtitle: site.description,
            author: site.name,
            homeUrl: `${siteUrl}/`,
            selfUrl: `${siteUrl}/feed.xml`,
            entries,
        }),
        { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } },
    );
}
