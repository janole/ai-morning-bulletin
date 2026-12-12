import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { foldTimeline } from "../../../../scripts/story-index.mjs";
import bands from "../../../../theme/swiss/bands.module.css";
import primitives from "../../../../theme/swiss/primitives.module.css";
import styles from "../../../furniture.module.css";
import { hostOf } from "../../bulletin-list";
import { dateRange, listStories, shortDate, STATUS_LABELS } from "../../story-list";

/** Every story is a build-time page; the site is a static export. */
export async function generateStaticParams()
{
    return (await listStories()).map((story) => ({ id: story.id }));
}

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata>
{
    const { id } = await props.params;
    const story = (await listStories()).find((entry) => entry.id === id);

    return story ? { title: story.headline ?? story.title ?? story.id, description: story.line } : {};
}

/** The source a beat cites, labelled by where it goes. */
function Source({ url }: { url: string })
{
    return url ? <a className={styles.storySource} href={url}>{hostOf(url) ?? url}</a> : null;
}

/**
 * One story thread: where it stands, and every edition that touched it.
 *
 * The timeline runs oldest first, because it is read as the story's history; where it
 * stands now is the header's job. A run of carryovers is folded into one row
 * (`foldTimeline` says why), and every single beat's date opens the edition that recorded
 * it. A folded run's dates are plain text: its two ends are not the editions that matter.
 *
 * The hed is the latest card's headline when the story has had a card, else its `title`,
 * the story's short stable name. A story with neither has only the ledger's line, a full
 * sentence, so it is set a size down rather than at a headline's weight, and a beat whose
 * line is the hed prints only its source.
 */
export default async function StoryPage(props: { params: Promise<{ id: string }> })
{
    const { id } = await props.params;
    const story = (await listStories()).find((entry) => entry.id === id);

    if (!story)
    {
        notFound();
    }

    const timeline = foldTimeline(story.beats);
    const named = story.headline ?? story.title;
    const hed = named ?? story.line;
    const editions = story.beats.length;

    return (
        <article>
            <header>
                <div className={`${primitives.grid} ${bands.meta} ${styles.articleDateline}`}>
                    <p className={`${bands.metaLabel} ${bands.kicker}`}>
                        <Link className={styles.kickerLink} href="/stories/">Stories</Link>
                    </p>
                    <p className={bands.metaLabel}>{editions > 1 ? dateRange(story.first, story.last) : shortDate(story.first)}</p>
                    <p className={`${bands.metaLabel} ${bands.metaRight}`}>
                        <span className={styles.storyStatus} data-status={story.status}>{STATUS_LABELS[story.status] ?? story.status}</span>
                        {` · ${editions} ${editions === 1 ? "edition" : "editions"}`}
                    </p>
                </div>

                <h1 className={named ? primitives.headline : `${primitives.headline} ${styles.storyHed}`}>{hed}</h1>
                <hr className={bands.headerRule} />
            </header>

            <section className={`${primitives.grid} ${styles.specSection}`}>
                <p className={bands.metaLabel}>Timeline</p>
                <ol className={styles.storyTimeline}>
                    {timeline.map((row) => row.kind === "carried"
                        ? (
                            <li className={styles.storyBeat} key={row.from}>
                                <span className={`${bands.metaLabel} ${styles.storyRail}`}>
                                    <span className={styles.storyStatus} data-status="carryover">{`Carried · ${row.count} editions`}</span>
                                    <span>{dateRange(row.from, row.to)}</span>
                                </span>
                                <span>
                                    {row.line !== hed && <span className={styles.storyLine}>{row.line}</span>}
                                    <Source url={row.url} />
                                </span>
                            </li>
                        )
                        : (
                            <li className={styles.storyBeat} key={row.date}>
                                <span className={`${bands.metaLabel} ${styles.storyRail}`}>
                                    <span className={styles.storyStatus} data-status={row.status}>{STATUS_LABELS[row.status] ?? row.status}</span>
                                    <Link className={styles.metaLink} href={`/${row.date}`}>{shortDate(row.date)}</Link>
                                </span>
                                <span>
                                    {row.line !== hed && <span className={styles.storyLine}>{row.line}</span>}
                                    <Source url={row.url} />
                                </span>
                            </li>
                        ))}
                </ol>
            </section>
        </article>
    );
}
