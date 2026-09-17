import { getPageMap } from "nextra/page-map";

type PageMapEntry = Awaited<ReturnType<typeof getPageMap>>[number];

const DATE_ROUTE = /^\/(\d{4}-\d{2}-\d{2})$/;

/** One bulletin as the archive listing needs it, flattened out of the page map. */
export type Bulletin = {
    route: string;
    date: string;
    headline: string;
    description?: string;
    tags?: string[];
};

type BulletinFrontMatter = {
    title?: string;
    headline?: string;
    description?: string;
    tags?: string[];
};

function toBulletin(item: PageMapEntry): Bulletin | undefined
{
    // The page map mixes MdxFile, Folder and the _meta.js entry, and it also carries
    // this listing page itself (with page.tsx's `metadata` export standing in for
    // frontmatter). Matching the date route excludes all three.
    if (!("route" in item) || !("frontMatter" in item) || !item.frontMatter)
    {
        return undefined;
    }

    const date = DATE_ROUTE.exec(item.route)?.[1];

    if (!date)
    {
        return undefined;
    }

    const frontMatter = item.frontMatter as BulletinFrontMatter;

    return {
        route: item.route,
        date,
        // `headline` is the editorial line ("The Accountability Wave Replaces the
        // Pacing Debate"); `title` is only ever "AI Morning Bulletin — <date>".
        headline: frontMatter.headline ?? frontMatter.title ?? date,
        description: frontMatter.description,
        tags: frontMatter.tags,
    };
}

/** Every bulletin, newest first. */
export async function listBulletins(): Promise<Bulletin[]>
{
    const pageMap = await getPageMap();

    return pageMap
        .map(toBulletin)
        .filter((bulletin): bulletin is Bulletin => bulletin !== undefined)
        .sort((a, b) => b.date.localeCompare(a.date));
}

/** The date in the four parts the stamp stacks: day, weekday, month, year.
 *
 * Every date on the front page now goes through here — the one-line `formatBulletinDate`
 * this replaced had no callers left and is gone. The locale is pinned so a build cannot
 * depend on the machine that ran it. */
export function splitBulletinDate(date: string)
{
    const parsed = new Date(date);
    const part = (options: Intl.DateTimeFormatOptions) => parsed.toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });

    return {
        // Two digits, always. The stamp is a column of numerals down the left edge of the
        // listing, and a bare "7" beside a "17" breaks the edge it is there to make.
        day: part({ day: "2-digit" }),
        weekday: part({ weekday: "short" }),
        month: part({ month: "short" }),
        year: part({ year: "numeric" }),
        // The same date spelled out, for the hero, which carries its date in a kicker rather
        // than a stamp. Not assembled from the parts above: those are abbreviated to fit a
        // rail and padded to two digits to hold the listing's edge, and neither is right in
        // running text — one line has room to say September.
        line: part({ weekday: "long", day: "numeric", month: "long", year: "numeric" }),
    };
}
