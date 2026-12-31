import { LEDGER_INDEX_SINCE, storyThreads } from "../../../scripts/story-index.mjs";
import type { StoryCard } from "../deck-data";
import { spreadMotifs, spreadTones, type StoryTopic } from "../story-art";
import { daysBetween } from "../story-view";

/** The first edition in the archive. */
export const YEAR_FIRST = "2026-07-08";

/** The last edition `/2026/` counts; a later one changes nothing on the page. */
export const YEAR_LAST = "2026-12-31";

/** The first edition that recorded its stories (`coverage`) and named its subjects (`topics`). */
export const RECORDS_SINCE = "2026-09-19";

/**
 * The first edition whose record of what moved can be ranked. Every earlier one also copied
 * the whole list of the edition before it.
 */
export const MOVES_SINCE = LEDGER_INDEX_SINCE;

/** The last day the front page links to `/2026/`; the archive links to it for good. */
const FRONT_LINK_UNTIL = "2027-01-07";

const TOP_STORIES = 5;
const TOP_COMPANIES = 5;

/**
 * The edition whose headline stands for each month, and the topic it is coloured by.
 *
 * Picked by hand, because nothing in the archive ranks headlines and most of these editions
 * have no cards to take a topic from. The headline itself is read from the edition.
 */
const MONTH_LEADS: { date: string; topic: StoryTopic }[] = [
    { date: "2026-07-30", topic: "security" },
    { date: "2026-08-27", topic: "business" },
    { date: "2026-09-05", topic: "research" },
    { date: "2026-10-20", topic: "policy" },
    { date: "2026-11-13", topic: "business" },
    { date: "2026-12-30", topic: "security" },
];

/** The `topics` that are companies, and how the page prints them. */
const COMPANIES: Record<string, string> = {
    alibaba: "Alibaba",
    amazon: "Amazon",
    anthropic: "Anthropic",
    apple: "Apple",
    cerebras: "Cerebras",
    deepseek: "DeepSeek",
    google: "Google",
    huawei: "Huawei",
    meta: "Meta",
    microsoft: "Microsoft",
    mistral: "Mistral",
    moonshot: "Moonshot",
    nvidia: "Nvidia",
    openai: "OpenAI",
    spacex: "SpaceX",
    xai: "xAI",
    zai: "Z.ai",
};

/** One edition as the year page reads it. */
export type YearEdition = {
    date: string;
    headline: string;
    words: number;
    topics: string[];
    /** The edition's `coverage` and `cards` as its frontmatter has them. */
    coverage: unknown;
    cards: unknown;
};

/** An edition and how many stories had news in it. */
export type YearDay = { date: string; headline: string; moved: number; fresh: number };

/** Everything `/2026/` prints. */
export type YearInAi = {
    editions: number;
    missed: number;
    words: number;
    stories: number;
    /** Each edition since `MOVES_SINCE`, oldest first. */
    days: YearDay[];
    busiest?: YearDay;
    /** One edition per month, with the drawing and shade it wears on the page and on the link to it. */
    months: { date: string; headline: string; motif?: number; tone?: number; topic: StoryTopic }[];
    /** The stories that had news in the most editions since `MOVES_SINCE`. */
    movers: { id: string; name: string; topic: StoryTopic; editions: number; first: string; moved: string }[];
    /** How many editions since `RECORDS_SINCE` name each company among their topics. */
    companies: { name: string; editions: number }[];
    /** How many editions `companies` is counted over. */
    recorded: number;
};

/** Whether the front page of a site whose newest edition is `latest` links to `/2026/`. */
export function linksToYear(latest: string)
{
    return latest >= YEAR_LAST && latest <= FRONT_LINK_UNTIL;
}

/**
 * The year in numbers, from the archive's editions up to `YEAR_LAST`.
 *
 * Later editions are dropped before anything is counted, so the page stays as it is on
 * 31 December without being saved anywhere. The intraday wire is left out: it exists only
 * from 14 December, so counting it would favour that month's stories.
 */
export function yearInAi(archive: YearEdition[], titles: Record<string, string> = {}): YearInAi
{
    const editions = archive.filter(({ date }) => date >= YEAR_FIRST && date <= YEAR_LAST).sort((a, b) => a.date.localeCompare(b.date));
    const recorded = editions.filter(({ date }) => date >= RECORDS_SINCE);
    const threads = storyThreads(editions, titles);
    const days = editions.filter(({ date }) => date >= MOVES_SINCE).map(toDay);
    const byDate = new Map(editions.map((edition) => [edition.date, edition]));
    const counts = new Map<string, number>();
    const drawn = MONTH_LEADS.map(({ date, topic }) => ({ id: date, topic }));
    const motifs = spreadMotifs(drawn);
    const tones = spreadTones(drawn);

    for (const topic of recorded.flatMap((edition) => [...new Set(edition.topics)]))
    {
        if (Object.hasOwn(COMPANIES, topic))
        {
            counts.set(topic, (counts.get(topic) ?? 0) + 1);
        }
    }

    return {
        editions: editions.length,
        missed: daysBetween(YEAR_FIRST, YEAR_LAST) + 1 - byDate.size,
        words: editions.reduce((sum, edition) => sum + edition.words, 0),
        stories: threads.length,
        days,
        busiest: days.reduce<YearDay | undefined>((best, day) => !best || day.moved > best.moved ? day : best, undefined),
        months: MONTH_LEADS.flatMap(({ date, topic }) =>
        {
            const edition = byDate.get(date);

            return edition ? [{ date, headline: edition.headline, motif: motifs.get(date), tone: tones.get(date), topic }] : [];
        }),
        movers: threads
            .map((story) => ({
                id: story.id,
                name: story.title ?? story.card?.headline ?? story.line,
                topic: (story.card?.kind as StoryCard["kind"] | undefined) ?? "story" as const,
                editions: new Set(story.beats.filter((beat) => beat.date >= MOVES_SINCE && beat.status !== "carryover").map((beat) => beat.date)).size,
                first: story.first,
                moved: story.moved,
            }))
            .sort((a, b) => b.editions - a.editions || b.moved.localeCompare(a.moved) || a.id.localeCompare(b.id))
            .slice(0, TOP_STORIES),
        companies: [...counts]
            .map(([topic, count]) => ({ name: COMPANIES[topic] ?? topic, editions: count }))
            .sort((a, b) => b.editions - a.editions || a.name.localeCompare(b.name))
            .slice(0, TOP_COMPANIES),
        recorded: recorded.length,
    };
}

function toDay({ coverage, date, headline }: YearEdition): YearDay
{
    const statuses = (Array.isArray(coverage) ? coverage : []).map((entry: { status?: unknown } | null) => entry?.status);
    const fresh = statuses.filter((status) => status === "new").length;

    return { date, fresh, headline, moved: fresh + statuses.filter((status) => status === "escalating").length };
}
