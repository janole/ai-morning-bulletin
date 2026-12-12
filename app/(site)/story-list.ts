import fs from "node:fs";
import path from "node:path";

import { getPageMap } from "nextra/page-map";

import { STORY_TITLES_FILE, storyThreads, type Thread } from "../../scripts/story-index.mjs";
import { splitBulletinDate } from "./bulletin-list";

export type { Thread };

const DATE_ROUTE = /^\/(\d{4}-\d{2}-\d{2})$/;

/** The labels a ledger status prints under; an unknown one prints as itself. */
export const STATUS_LABELS: Record<string, string> = { new: "New", escalating: "Escalating", carryover: "Carried" };

/**
 * Every story thread in the archive, newest movement first.
 *
 * Read from the page map like the finds: `pnpm run import` passes `coverage` and `cards`
 * through, so what a story page prints is what the published editions say, not a second
 * reading of `bulletins/`. The folding itself is `storyThreads`, shared with the scripts,
 * and so is the backfill of titles for stories that moved before `coverage[].title` existed.
 */
export function listStories(): Promise<Thread[]>
{
    // Every story page asks for the whole list; folding the archive once per build is enough.
    stories ??= readStories();

    return stories;
}

let stories: Promise<Thread[]> | undefined;

async function readStories(): Promise<Thread[]>
{
    const ledgers = [];

    for (const item of await getPageMap())
    {
        if (!("route" in item) || !("frontMatter" in item) || !item.frontMatter)
        {
            continue;
        }

        const date = DATE_ROUTE.exec(item.route)?.[1];

        if (date)
        {
            ledgers.push({ date, coverage: item.frontMatter.coverage, cards: item.frontMatter.cards });
        }
    }

    const backfill = JSON.parse(fs.readFileSync(path.join(process.cwd(), STORY_TITLES_FILE), "utf8")) as Record<string, string>;

    return storyThreads(ledgers, backfill);
}

/** A date as a story's rails print it: "04 Nov 2026". */
export function shortDate(date: string)
{
    const { day, month, year } = splitBulletinDate(date);

    return `${day} ${month} ${year}`;
}

/**
 * The beat a story last moved on: its latest `new` or `escalating`.
 *
 * What the listing files a story under, so its rail shows the date it is ordered by. A story
 * the ledger only ever carried has no such beat and falls back to its first.
 */
export function lastMove(story: Thread)
{
    return [...story.beats].reverse().find((beat) => beat.status !== "carryover") ?? story.beats[0];
}

/** How many other stories a story page offers in its rail. */
const RELATED_COUNT = 4;

/**
 * The other stories in the edition a story last appeared in: the story page's way onward.
 *
 * The archive records no links between stories, so the honest neighbourhood is the edition
 * itself. Stories that edition carded lead, because a reader who came from the deck reads
 * on in it; the rest of what moved that day follows. Carried stories are left out, because
 * nothing about them moved that day.
 */
export function relatedStories(story: Thread, all: Thread[]): Thread[]
{
    const date = story.last;
    const others = all.filter((other) => other.id !== story.id && other.beats.some((beat) => beat.date === date && beat.status !== "carryover"));
    const carded = others.filter((other) => other.card?.date === date);

    return [...carded, ...others.filter((other) => other.card?.date !== date)].slice(0, RELATED_COUNT);
}
