import { LEDGER_INDEX_SINCE, type Thread } from "../../scripts/story-index.mjs";

type Beat = Thread["beats"][number];

/**
 * Where a story stands, derived and never authored: the story page's chip.
 *
 * `today` is the newest edition in the archive, so "quiet" means "not in the editions since",
 * not "not in today's": the site is rebuilt with every edition, and between two of them the
 * newest is the only today it has.
 */
export function storyState(story: Thread, today: string): { label: string; tone: "moving" | "quiet" | "plain" }
{
    const latest = story.beats.at(-1);

    if (story.beats.length <= 1)
    {
        return { label: "Reported once", tone: "plain" };
    }

    if (story.last !== today)
    {
        return { label: `Quiet since ${dayMonth(story.last)}`, tone: "quiet" };
    }

    if (latest?.status === "escalating")
    {
        return { label: "Developing", tone: "moving" };
    }

    return { label: latest?.status === "new" ? "New" : "Carried", tone: "plain" };
}

/** One tick of a story's strip: one edition, and what the story did in it. */
export type Tick = {
    date: string;
    /** The row a `first` or `move` tick jumps to, as `beatAnchor` names it. */
    anchor?: string;
    /**
     * `first` and `move` are the beats a reader can jump to; `absent` is an edition that did not
     * print the story; `unrecorded` is one from before 2026-11-04, whose ledger cannot say.
     */
    kind: "first" | "move" | "carried" | "absent" | "unrecorded";
};

/**
 * The strip: one tick per edition from the story's first report to the newest edition.
 *
 * Per edition rather than per calendar day, so a day the bulletin did not appear is not
 * drawn as a day the story was dropped. Before 2026-11-04 every ledger copied every story
 * forward, and `storyThreads` drops those copies, so an edition of that era without a beat
 * is `unrecorded`, not `absent`: the archive does not know.
 */
export function storyStrip(story: Thread, editions: string[]): Tick[]
{
    return editions
        .filter((date) => date >= story.first)
        .map((date) =>
        {
            /* A day can hold its edition's beat and the wire's after it; the tick is the day's
               first move, or its carry when nothing moved. */
            const day = story.beats.filter((beat) => beat.date === date);
            const beat = day.find((entry) => entry.status !== "carryover") ?? day[0];

            if (!beat)
            {
                return { date, kind: date < LEDGER_INDEX_SINCE ? "unrecorded" : "absent" };
            }

            if (date === story.first)
            {
                return { date, kind: "first", anchor: beatAnchor(story.beats[0] ?? beat) };
            }

            return beat.status === "carryover" ? { date, kind: "carried" } : { date, kind: "move", anchor: beatAnchor(beat) };
        });
}

/** The id of a beat's timeline row: its date, and for a wire beat its time too. */
export function beatAnchor(beat: Beat)
{
    return `beat-${beat.date}${beat.time ? `-${beat.time.replace(":", "")}` : ""}`;
}

/** How many editions printed a story; the wire's beats share their edition's day. */
export function editionCount(story: Thread)
{
    return new Set(story.beats.map((beat) => beat.date)).size;
}

/** A row of the story page's timeline, "How it got here". */
export type TimelineRow =
    | (Beat & { kind: "move"; first: boolean })
    | { kind: "carried"; from: string; to: string; count: number; line: string; url: string; rewordings: Beat[] }
    | { kind: "absent" | "unrecorded" | "quiet"; from: string; to: string; count: number };

/**
 * A thread's beats as the rows the page prints, oldest first.
 *
 * A move (`new` or `escalating`) is a full row. A run of carryovers, which means the story
 * was printed again with nothing new, folds into one row; the carries whose line differs from
 * the one before ride along as `rewordings`, so a run that quietly changed its wording says
 * so. Editions between two beats that did not print the story are a row of their own, and
 * so is a quiet tail up to the newest edition. A run breaks at a gap, because two runs either
 * side of an absence are two facts.
 */
export function storyTimeline(story: Thread, editions: string[]): TimelineRow[]
{
    const rows: TimelineRow[] = [];
    const between = (from: string, to: string) => editions.filter((date) => date > from && date < to);
    let run: Beat[] = [];
    let line = "";

    const flush = () =>
    {
        const [opener] = run;
        const latest = run.at(-1);

        if (opener && latest)
        {
            rows.push({ kind: "carried", from: opener.date, to: latest.date, count: run.length, line: latest.line, url: latest.url, rewordings: run.filter((beat, index) => beat.line !== (run[index - 1]?.line ?? line)) });
            line = latest.line;
        }

        run = [];
    };

    story.beats.forEach((beat, index) =>
    {
        const before = story.beats[index - 1];
        const missed = before ? between(before.date, beat.date) : [];

        if (missed.length > 0)
        {
            flush();
            pushGaps(rows, missed);
        }

        if (beat.status === "carryover" && index > 0)
        {
            run.push(beat);

            return;
        }

        flush();
        rows.push({ kind: "move", first: index === 0, ...beat });
        line = beat.line;
    });

    flush();

    pushRange(rows, "quiet", editions.filter((date) => date > story.last));

    return rows;
}

/** Split the editions between two beats at the 2026-11-04 cut-over: before it, the archive cannot tell absent from carried. */
function pushGaps(rows: TimelineRow[], missed: string[])
{
    pushRange(rows, "unrecorded", missed.filter((date) => date < LEDGER_INDEX_SINCE));
    pushRange(rows, "absent", missed.filter((date) => date >= LEDGER_INDEX_SINCE));
}

/** A row for a run of editions without the story, when there is one. */
function pushRange(rows: TimelineRow[], kind: "absent" | "unrecorded" | "quiet", dates: string[])
{
    const [from] = dates;
    const to = dates.at(-1);

    if (from && to)
    {
        rows.push({ kind, from, to, count: dates.length });
    }
}

/** The fact row under a story's headline. */
export function storyFacts(story: Thread, today: string)
{
    return {
        editions: editionCount(story),
        moves: story.beats.filter((beat) => beat.status !== "carryover").length,
        spanDays: daysBetween(story.first, story.last) + 1,
        sinceMove: daysBetween(story.moved, today),
    };
}

/** Every distinct source a story cited, in the order it first cited them, with that date. */
export function storySources(story: Thread): { url: string; date: string }[]
{
    const seen = new Map<string, string>();

    for (const beat of story.beats)
    {
        if (beat.url && !seen.has(beat.url))
        {
            seen.set(beat.url, beat.date);
        }
    }

    return [...seen].map(([url, date]) => ({ url, date }));
}

/** Calendar days from one edition date to another. */
export function daysBetween(from: string, to: string)
{
    return Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);
}

/** "4 Nov": a date inside a story page, where the year is the span's and printed once. */
export function dayMonth(date: string)
{
    return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}

/** "Wed": the weekday under a timeline row's date. */
export function weekday(date: string)
{
    return new Date(date).toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" });
}
