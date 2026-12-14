import fs from "node:fs";
import path from "node:path";

import { getPageMap } from "nextra/page-map";

import { FIND_FACETS_FILE, type FindFacets,findFacets } from "../../scripts/find-facets.mjs";
import { type StoryCard, storyCards } from "./deck-data";

type PageMapEntry = Awaited<ReturnType<typeof getPageMap>>[number];

const DATE_ROUTE = /^\/(\d{4}-\d{2}-\d{2})$/;

/** One bulletin as the archive listing needs it, flattened out of the page map. */
export type Bulletin = {
    route: string;
    date: string;
    headline: string;
    summary?: string;
    /** Concept A's story cards; empty for every edition before 2026-12-13. */
    cards: StoryCard[];
};

/** One entry of an edition's `finds` list: a post, repo or tool worth a reader's time. */
export type Find = {
    id: string;
    kind: "post" | "repo" | "tool";
    title: string;
    line: string;
    url: string;
    release?: string;
    /** Its shelf on `/finds/`: the edition's own from 2026-12-15, the backfill's before. Absent when neither files it. */
    category?: string;
    /** Its subjects on `/finds/`, from the same place as `category`; empty when nothing files it. */
    tags: string[];
    /** The edition that recommended it. */
    date: string;
    route: string;
};

type BulletinFrontMatter = {
    title?: string;
    headline?: string;
    teaser?: string;
    description?: string;
    finds?: Omit<Find, "date" | "route" | "tags">[];
};

const FIND_KINDS = new Set(["post", "repo", "tool"]);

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
        // `teaser` is the standfirst: the day's story in prose, written to be printed
        // here. `description` is the meta line and belongs to search engines — it stands
        // in only for the editions written before `teaser` existed, whose `description`
        // was carrying both jobs and reads as an inventory because of it.
        summary: frontMatter.teaser ?? frontMatter.description,
        cards: storyCards(item.frontMatter),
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

/**
 * Every edition's finds, newest edition first and in the edition's own order within it.
 *
 * Read from the same page map as the listing: `pnpm run import` passes the frontmatter
 * through, so `finds` reaches here the way `teaser` does. Editions before 2026-10-10 have
 * none and contribute nothing. An entry missing a field the page prints is skipped rather
 * than rendered half-empty; `pnpm run doctor` is what fails an edition for it.
 *
 * Each carries its `category` and `tags`, read by `findFacets`: the edition's own, else the
 * backfill in `data/find-facets.json` that files the finds published before the fields.
 */
export async function listFinds(): Promise<Find[]>
{
    const pageMap = await getPageMap();
    const backfill = JSON.parse(fs.readFileSync(path.join(process.cwd(), FIND_FACETS_FILE), "utf8")) as Record<string, FindFacets>;
    const finds: Find[] = [];

    for (const item of pageMap)
    {
        const bulletin = toBulletin(item);

        if (!bulletin || !("frontMatter" in item))
        {
            continue;
        }

        const listed = (item.frontMatter as BulletinFrontMatter).finds;

        for (const entry of Array.isArray(listed) ? listed : [])
        {
            if (entry?.title && entry.line && entry.url && FIND_KINDS.has(entry.kind))
            {
                const facets = findFacets(entry, backfill);

                finds.push({ ...entry, category: facets?.category, tags: facets?.tags ?? [], date: bulletin.date, route: bulletin.route });
            }
        }
    }

    return finds.sort((a, b) => b.date.localeCompare(a.date));
}

/** The host a link lives on, so a reader knows where a click goes before making it. */
export function hostOf(url: string)
{
    try
    {
        return new URL(url).hostname.replace(/^www\./, "");
    }
    catch
    {
        return undefined;
    }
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
        // The deck's heading: large enough that the year would only add width; the meta
        // line and the page title still carry it.
        heading: part({ weekday: "long", day: "numeric", month: "long" }),
    };
}
