import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";

import { site } from "../../../site.config";
import { StoryArt } from "../story-art";
import { dayMonth } from "../story-view";
import { MOVES_SINCE, RECORDS_SINCE, YEAR_FIRST, YEAR_LAST } from "./year";
import styles from "./year.module.css";
import { readYear } from "./year-source";

export const metadata: Metadata = {
    title: "The year in AI, 2026",
    description: `AI news from ${longDate(YEAR_FIRST)} to ${longDate(YEAR_LAST)} 2026, counted from the daily editions of ${site.name}.`,
};

/** "8 July": the page's year is in its title. */
function longDate(date: string)
{
    return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
}

/** "July". */
function monthName(date: string)
{
    return new Date(date).toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" });
}

/** The date a section's figures count from, printed under its title. */
function Since({ children }: { children: string })
{
    return <p className={styles.since}>{children}</p>;
}

/**
 * The year in AI: a one-off page of what the 2026 editions add up to.
 *
 * Everything but the choice of the six headlines is counted from the archive by `yearInAi`,
 * which stops at 31 December, so the page needs no upkeep. Each figure says which date it
 * counts from, because the archive's records start on three different ones.
 *
 * It wears design B's colours, black band and drawings (`docs/story-looks.md`) whatever the
 * design switch says, through `data-look="new"`, and so carries no switch.
 */
export default async function YearPage()
{
    const { busiest, companies, days, editions, missed, months, movers, recorded, stories, words } = await readYear();
    const tallest = busiest?.moved ?? 1;
    const most = companies[0]?.editions ?? 1;

    return (
        <article className={styles.year} data-look="new">
            <header className={styles.hero} data-topic="story">
                <div className={styles.head}>
                    <p className={styles.tags}><span>2026</span><span>{`${longDate(YEAR_FIRST)} – ${longDate(YEAR_LAST)}`}</span></p>
                    <h1 className={styles.title}>The year in AI</h1>
                    <p className={styles.dek}>{`Strictly, the second half of it. ${site.name} began on ${longDate(YEAR_FIRST)} 2026, and this page counts what its editions reported from then to the end of the year.`}</p>
                </div>
                <div className={styles.mosaic}>
                    {months.map(({ date, motif, tone, topic }) => <span data-tone={tone} data-topic={topic} key={date}><StoryArt className={styles.drawing} id={date} motif={motif} topic={topic} /></span>)}
                </div>
            </header>

            <dl className={styles.facts}>
                <div><dt>Editions</dt><dd>{editions}</dd><dd>{`since ${longDate(YEAR_FIRST)}`}</dd></div>
                <div><dt>{missed === 1 ? "Day missed" : "Days missed"}</dt><dd>{missed}</dd><dd>{`since ${longDate(YEAR_FIRST)}`}</dd></div>
                <div><dt>Words, about</dt><dd>{(Math.round(words / 10_000) * 10_000).toLocaleString("en-GB")}</dd><dd>{`since ${longDate(YEAR_FIRST)}`}</dd></div>
                <div><dt>Different stories</dt><dd>{stories}</dd><dd>{`since ${longDate(RECORDS_SINCE)}`}</dd></div>
            </dl>

            {busiest && (
                <section className={styles.band} data-topic="story">
                    <h2 className={styles.bandLabel}>{`Stories with news in each edition since ${longDate(MOVES_SINCE)}`}</h2>
                    <div aria-hidden="true" className={styles.bars}>
                        {days.map((day) => <span data-busiest={day.date === busiest.date || undefined} key={day.date} style={{ "--share": day.moved / tallest } as CSSProperties} title={`${dayMonth(day.date)}: ${day.moved}`} />)}
                    </div>
                    <p aria-hidden="true" className={styles.scale}><span>{dayMonth(MOVES_SINCE)}</span><span>{dayMonth(YEAR_LAST)}</span></p>
                    <div className={styles.busiest}>
                        <p className={styles.bandLabel}>The busiest day</p>
                        <p className={styles.busiestLine}>{`${longDate(busiest.date)}: ${busiest.moved} stories with news, ${busiest.fresh} of them reported for the first time.`}</p>
                        <Link href={`/${busiest.date}/`}>{`${busiest.headline} ›`}</Link>
                    </div>
                </section>
            )}

            <section>
                <h2 className={styles.sectionHead}>One headline per month</h2>
                <Since>{`Picked from the ${editions} editions since ${longDate(YEAR_FIRST)}.`}</Since>
                <ol className={styles.months}>
                    {months.map(({ date, headline, motif, tone, topic }) => (
                        <li data-tone={tone} data-topic={topic} key={date}>
                            <Link className={styles.month} href={`/${date}/`}>
                                <span className={styles.monthName}>{monthName(date)}</span>
                                <b>{headline}</b>
                                <span className={styles.monthFoot}>{`${dayMonth(date)} edition ›`}</span>
                                <StoryArt className={styles.drawing} id={date} motif={motif} topic={topic} />
                            </Link>
                        </li>
                    ))}
                </ol>
            </section>

            <div className={styles.columns}>
                <section>
                    <h2 className={styles.sectionHead}>The stories that moved most</h2>
                    <Since>{`Editions with something new on the story, since ${longDate(MOVES_SINCE)}. A story's own page also counts updates published during the day.`}</Since>
                    <ol className={styles.movers}>
                        {movers.map((story) => (
                            <li data-topic={story.topic} key={story.id}>
                                <Link className={styles.mover} href={`/stories/${story.id}/`}>
                                    <span className={styles.count}>{story.editions}</span>
                                    <span className={styles.moverText}>
                                        <b>{story.name}</b>
                                        <span>{`First reported ${dayMonth(story.first)} · last news ${dayMonth(story.moved)}`}</span>
                                    </span>
                                    <StoryArt className={styles.drawing} id={story.id} topic={story.topic} />
                                </Link>
                            </li>
                        ))}
                    </ol>
                </section>

                <section>
                    <h2 className={styles.sectionHead}>The companies covered most</h2>
                    <Since>{`Editions with the company among their main topics, out of ${recorded} since ${longDate(RECORDS_SINCE)}.`}</Since>
                    <ol className={styles.companies} data-topic="coding">
                        {companies.map((company) => (
                            <li key={company.name}>
                                <b>{company.name}</b>
                                <span>{company.editions}</span>
                                <i aria-hidden="true" style={{ "--share": company.editions / most } as CSSProperties} />
                            </li>
                        ))}
                    </ol>
                </section>
            </div>

            <p className={styles.onward}><Link href="/archive/">All editions ›</Link></p>
        </article>
    );
}
