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

/** Build-time dateline; the locale is pinned so output cannot depend on the build machine. */
export function formatBulletinDate(date: string)
{
    return new Date(date).toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
    });
}
