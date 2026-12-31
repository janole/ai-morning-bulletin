import fs from "node:fs";
import path from "node:path";

import { getPageMap } from "nextra/page-map";

import { STORY_TITLES_FILE, storyThreads, type Thread } from "../../scripts/story-index.mjs";
import { editionPassages, type Passage } from "../../scripts/story-passages.mjs";
import { wireLedgers } from "../../scripts/wire.mjs";
import { splitBulletinDate } from "./bulletin-list";
import { type StoryCard, storyCards } from "./deck-data";
import { mergeWire } from "./deck-wire";
import { ownMotif, spreadMotifs, spreadTones } from "./story-art";
import { listWire, type WireUpdate } from "./wire-source";

export type { Passage, Thread };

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
 *
 * The day's wire (`wire/`) is folded in after its edition: each item is one more beat on its
 * story, carrying the time it went out. A card the wire added or rewrote becomes its story's
 * latest card, as the day's deck shows it, so the page a card opens says what the card said.
 */
export function listStories(): Promise<Thread[]>
{
    // Every story page asks for the whole list; folding the archive once per build is enough.
    stories ??= readStories();

    return stories;
}

let stories: Promise<Thread[]> | undefined;

/** The motif and shade each carded story has on the latest deck it stands in, filled by `readStories`. */
const deckLooks = new Map<string, StoryLook>();

/** How a story is drawn: which of its topic's three motifs, and which of its three shades. */
export type StoryLook = { motif: number; tone: number };

/** The look a story's page takes: that of the latest card that opens it, else its own motif in the plain shade. */
export async function storyLooks(): Promise<(id: string) => StoryLook>
{
    await listStories();

    return (id) => deckLooks.get(id) ?? { motif: ownMotif(id), tone: 0 };
}

async function readStories(): Promise<Thread[]>
{
    const ledgers = [];
    const decks = new Map<string, StoryCard[]>();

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
            decks.set(date, storyCards(item.frontMatter));
        }
    }

    for (const [date, updates] of listWire())
    {
        ledgers.push(...wireLedgers(date, updates));

        for (const card of mergeWire(decks.get(date) ?? [], updates))
        {
            if (card.changedAt)
            {
                ledgers.push({ date, time: card.changedAt, coverage: [], cards: [card] });
            }
        }
    }

    const wire = listWire();

    for (const [date, cards] of [...decks].sort(([one], [other]) => one.localeCompare(other)))
    {
        const deck = mergeWire(cards, wire.get(date) ?? []).map((card) => ({ id: card.story, topic: card.kind }));

        const tones = spreadTones(deck);

        spreadMotifs(deck).forEach((motif, id) => deckLooks.set(id, { motif, tone: tones.get(id) ?? 0 }));
    }

    const backfill = JSON.parse(fs.readFileSync(path.join(process.cwd(), STORY_TITLES_FILE), "utf8")) as Record<string, string>;

    return storyThreads(ledgers, backfill);
}

/**
 * One day's wire as the band prints it, or nothing when the day has none.
 *
 * Each story it moves is named by its `title`, else its latest card's headline, else its
 * ledger line. The title leads here where the card headline leads on a story page, because
 * the band sits under the deck: the card already printed the day's angle, and the band says
 * which story moved.
 */
export async function dayWire(date: string): Promise<{ names: Map<string, string>; updates: WireUpdate[] } | undefined>
{
    const updates = listWire().get(date) ?? [];

    if (updates.length === 0)
    {
        return undefined;
    }

    return { names: new Map((await listStories()).map((story) => [story.id, story.title ?? story.card?.headline ?? story.line])), updates };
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

/** One edition's report of a story: the beat it moved on, and the passages that cite its link. */
export type Report = { date: string; passages: Passage[] };

/**
 * What each edition that moved a story wrote about it, oldest first.
 *
 * Read from the edition's source in `bulletins/` rather than the compiled page, which is the
 * same text escaped for MDX: `pnpm run import` reproduces `content/` from it byte for byte.
 * A carried beat has no report, because a 🔁 line is a reminder rather than reporting, and
 * neither has a wire beat, which is one line by design. An edition that never cites the
 * story's link in its body (it sat only in the TL;DR) has none either.
 */
export async function storyReports(story: Thread): Promise<Report[]>
{
    reports ??= readReports();

    const found = await reports;

    return story.beats.flatMap((beat) =>
    {
        const passages = isReported(beat) ? found.get(beat.date)?.get(beat.url) ?? [] : [];

        return passages.length > 0 ? [{ date: beat.date, passages }] : [];
    });
}

let reports: Promise<Map<string, Map<string, Passage[]>>> | undefined;

/** Whether a beat is one an edition reported, rather than carried or put out on the wire. */
function isReported(beat: Thread["beats"][number])
{
    return beat.status !== "carryover" && !beat.time && beat.url !== "";
}

/** Every edition's passages for every story it reported, keyed by date and then by link: one parse per edition per build. */
async function readReports()
{
    const urls = new Map<string, string[]>();

    for (const story of await listStories())
    {
        for (const beat of story.beats.filter(isReported))
        {
            urls.set(beat.date, [...urls.get(beat.date) ?? [], beat.url]);
        }
    }

    const out = new Map<string, Map<string, Passage[]>>();

    for (const [date, wanted] of urls)
    {
        const file = path.join(process.cwd(), "bulletins", `ai-morning-bulletin-${date}.md`);

        if (fs.existsSync(file))
        {
            out.set(date, editionPassages(fs.readFileSync(file, "utf8"), wanted));
        }
    }

    return out;
}
