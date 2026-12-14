import type { Metadata } from "next";
import Link from "next/link";

import { site } from "../../../site.config";
import bands from "../../../theme/swiss/bands.module.css";
import primitives from "../../../theme/swiss/primitives.module.css";
import styles from "../../furniture.module.css";
import { lastMove, listStories, shortDate, STATUS_LABELS, type Thread } from "../story-list";
import { editionCount } from "../story-view";

/* Bare, for the reason the archive's is: the layout's template adds the site name. */
export const metadata: Metadata = {
    title: "Stories",
    description: `Every story ${site.name} has followed, newest movement first, each with its timeline.`,
};

/** One story as a listing row: how and when it last moved in the rail, what it is beside it. */
function StoryRow({ story }: { story: Thread })
{
    const editions = editionCount(story);
    const move = lastMove(story);
    const named = story.card?.headline ?? story.title;
    const span = [`${editions} ${editions === 1 ? "edition" : "editions"}`, `since ${shortDate(story.first)}`, ...story.last === story.moved ? [] : [`last ${shortDate(story.last)}`]];

    return (
        <li>
            <Link className={styles.storyRow} href={`/stories/${story.id}/`}>
                <span className={`${bands.metaLabel} ${styles.storyRail}`}>
                    <span className={styles.storyStatus} data-status={move?.status}>{STATUS_LABELS[move?.status ?? ""] ?? move?.status}</span>
                    <span>{shortDate(story.moved)}</span>
                </span>
                <span>
                    {named && <span className={`${styles.indexHeadline} ${styles.storyHeadline}`}>{named}</span>}
                    <span className={named ? styles.storyLine : styles.storyLead}>{story.line}</span>
                    {story.beats.length > 1 && <span className={`${bands.metaLabel} ${styles.storySpan}`}>{span.join(" · ")}</span>}
                </span>
            </Link>
        </li>
    );
}

/**
 * Every story the ledger has recorded, as threads: the directory the story pages hang off.
 *
 * TWO LISTS, because most stories are one day's news. A story that more than one edition
 * touched is a thread a reader can follow, and those lead; the single reports follow in the
 * same order, so the page is still the whole ledger. Both run newest movement first — when
 * a story last became `new` or `escalating` — so a long-carried story does not sit on top
 * merely for having been printed again.
 *
 * A row is headed by the story's latest card headline (`cards`, from 2026-12-13), else by
 * its `title` (`coverage[].title` from 2026-12-14, backfilled for older threads). A story
 * with neither, one reported once before titles, has only the ledger's one-sentence line.
 *
 * Unlinked for now, like `/models/`: Plan 011's card surface is what opens into it.
 */
export default async function StoriesPage()
{
    const stories = await listStories();
    const threads = stories.filter((story) => story.beats.length > 1);
    const single = stories.filter((story) => story.beats.length <= 1);

    return (
        <>
            <header className={styles.indexPage}>
                <div className={`${primitives.grid} ${bands.meta}`}>
                    <p className={`${bands.metaLabel} ${bands.kicker}`}>Every story</p>
                    <p className={bands.metaLabel}>Newest movement first</p>
                    <p className={`${bands.metaLabel} ${bands.metaRight}`}>{stories.length} stories</p>
                </div>

                <h1 className={primitives.title}>Stories</h1>
            </header>

            <section className={styles.indexSection}>
                <h2 className={`${primitives.headline} ${styles.columnHead}`}>Threads</h2>
                <ol className={styles.storyList}>
                    {threads.map((story) => <StoryRow key={story.id} story={story} />)}
                </ol>
            </section>

            <section className={styles.indexSection}>
                <h2 className={`${primitives.headline} ${styles.columnHead}`}>Reported once</h2>
                <ol className={styles.storyList}>
                    {single.map((story) => <StoryRow key={story.id} story={story} />)}
                </ol>
            </section>
        </>
    );
}
