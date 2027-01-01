import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";

import { site, socialCardMetadata } from "../../../../site.config";
import { hostOf, listBulletins, splitBulletinDate } from "../../bulletin-list";
import deck from "../../deck.module.css";
import { CARD_KIND_LABELS, type StoryCard } from "../../deck-data";
import { Inline } from "../../inline-markdown";
import styles from "../../story.module.css";
import { spreadMotifs, StoryArt, type StoryTopic } from "../../story-art";
import { listStories, type Passage, relatedStories, type Report, type StoryLook, storyLooks,storyReports, type Thread } from "../../story-list";
import { StoryLookSwitch } from "../../story-look";
import { beatAnchor, dayMonth, editionCount, storyFacts, storySources, storyState, storyStrip, storyTimeline, type Tick, type TimelineRow, weekday } from "../../story-view";

/** Every story is a build-time page; the site is a static export. */
export async function generateStaticParams()
{
    return (await listStories()).map((story) => ({ id: story.id }));
}

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata>
{
    const { id } = await props.params;
    const story = (await listStories()).find((entry) => entry.id === id);

    if (!story)
    {
        return {};
    }

    return {
        title: story.card?.headline ?? story.title ?? story.id,
        description: story.card?.why || story.line,
        // A story without a card has no social card of its own either, and keeps the site's.
        ...(story.card && socialCardMetadata(`/stories/${id}/og.png`, `${site.name}, ${splitBulletinDate(story.card.date).line}: ${story.card.headline}. Labelled as AI-generated.`)),
    };
}

/** What the strip's legend calls each kind of tick. */
const TICK_LABELS: Record<Tick["kind"], string> = {
    first: "First report",
    move: "New reporting",
    carried: "Carried",
    absent: "Not in the edition",
    unrecorded: "Before 4 Nov: not recorded",
};

/** The kind label a story prints under: its latest card's, else plain "Story". */
function kindOf(story: Thread)
{
    return CARD_KIND_LABELS[story.card?.kind as StoryCard["kind"]] ?? "Story";
}

/** The topic whose colours and motifs a story wears in looks A and B. */
function topicOf(story: Thread): StoryTopic
{
    const kind = story.card?.kind as StoryCard["kind"];

    return kind in CARD_KIND_LABELS ? kind : "story";
}

/** Fewer editions than this make a history of a few huge blocks, so looks A and B leave it out. */
const SHORT_STRIP = 5;

/** A source as a pill, labelled by where it goes. */
function SourcePill({ url }: { url: string })
{
    return url ? <a className={styles.pill} href={url}>{`${hostOf(url) ?? "Source"} ↗`}</a> : null;
}

/** A pill back into the edition that recorded a beat, or to its day's wire when the wire did. */
function EditionPill({ date, label, time }: { date: string; label?: string; time?: string })
{
    return <Link className={`${styles.pill} ${styles.pillQuiet}`} href={time ? `/${date}/#wire` : `/${date}/`}>{label ?? (time ? `${dayMonth(date)} wire, ${time} ›` : `${dayMonth(date)} edition ›`)}</Link>;
}

/**
 * The strip: one tick per edition from the first report to the newest edition.
 *
 * A 39-edition story that moved twice reads at a glance as two tall ticks in a row of short
 * ones. The moves are links to their rows below; the rest are drawing, hidden from a screen
 * reader, which gets the same facts from the timeline.
 */
function Strip({ ticks }: { ticks: Tick[] })
{
    const kinds = new Set(ticks.map((tick) => tick.kind));
    const first = ticks[0];
    const last = ticks.at(-1);

    return (
        <div className={styles.strip} data-short={ticks.length < SHORT_STRIP || undefined} style={{ "--strip-width": `${Math.max(14, ticks.length * 1.375)}rem` } as CSSProperties}>
            <p className={`${styles.label} ${styles.newOnly}`}>The story so far</p>
            <div className={styles.ticks}>
                {ticks.map((tick) => tick.kind === "first" || tick.kind === "move"
                    ? <a aria-label={`${dayMonth(tick.date)}: ${TICK_LABELS[tick.kind]}`} className={styles.tick} data-kind={tick.kind} href={`#${tick.anchor ?? `beat-${tick.date}`}`} key={tick.date} title={`${dayMonth(tick.date)} · ${TICK_LABELS[tick.kind]}`} />
                    : <span aria-hidden="true" className={styles.tick} data-kind={tick.kind} key={tick.date} title={`${dayMonth(tick.date)} · ${TICK_LABELS[tick.kind]}`} />)}
            </div>
            <p aria-hidden="true" className={styles.scale}>
                <span>{first && dayMonth(first.date)}</span>
                <span>{last && dayMonth(last.date)}</span>
            </p>
            <ul aria-hidden="true" className={styles.legend}>
                {(Object.keys(TICK_LABELS) as Tick["kind"][]).filter((kind) => kinds.has(kind)).map((kind) => (
                    <li key={kind}><i className={styles.tick} data-kind={kind} />{TICK_LABELS[kind]}</li>
                ))}
            </ul>
        </div>
    );
}

/** A range of editions as a row prints it: one date, or both ends. */
function span(from: string, to: string)
{
    return from === to ? dayMonth(from) : `${dayMonth(from)} – ${dayMonth(to)}`;
}

/** One row of "How it got here". */
function Row({ hed, report, row }: { hed: string; report?: Report; row: TimelineRow })
{
    if (row.kind === "move")
    {
        return (
            <li className={styles.event} data-kind={row.status === "escalating" ? "moving" : "first"} id={beatAnchor(row)}>
                <p className={styles.when}><b>{dayMonth(row.date)}</b><small>{row.time ? `Wire ${row.time}` : weekday(row.date)}</small></p>
                <span aria-hidden="true" className={styles.rail}><span className={styles.pip} /></span>
                <div className={styles.what}>
                    <span className={`${deck.chip} ${row.first ? "" : deck.chipMoving}`}>{row.first ? "First reported" : "New reporting"}</span>
                    {row.line !== hed && <p className={styles.line}>{row.line}</p>}
                    {report && (
                        <details className={styles.run}>
                            <summary className={styles.fold}><b>What the edition wrote</b></summary>
                            <div className={styles.runReport}><Passages passages={report.passages} /></div>
                        </details>
                    )}
                    <p className={styles.pills}>
                        <SourcePill url={row.url} />
                        <EditionPill date={row.date} time={row.time} />
                    </p>
                </div>
            </li>
        );
    }

    if (row.kind === "carried")
    {
        const summary = (
            <>
                <b>{`Carried in ${row.count} ${row.count === 1 ? "edition" : "editions"}`}</b>
                {` · ${span(row.from, row.to)} · no new reporting${row.rewordings.length > 0 ? `, reworded ${row.rewordings.length}×` : ""}`}
            </>
        );

        return (
            <li className={styles.event} data-kind="carried">
                <p className={styles.when}>{`${row.count}×`}</p>
                <span aria-hidden="true" className={styles.rail}><span className={styles.pip} /></span>
                <div className={styles.what}>
                    {row.rewordings.length === 0
                        ? <p className={styles.fold}>{summary}</p>
                        : (
                            <details className={styles.run}>
                                <summary className={styles.fold}>{summary}</summary>
                                <ul className={styles.runBody}>
                                    {row.rewordings.map((beat) => (
                                        <li key={beat.date}>
                                            <Link href={`/${beat.date}/`}>{dayMonth(beat.date)}</Link>
                                            <span>{`Same story, reworded: “${beat.line}”`}</span>
                                        </li>
                                    ))}
                                </ul>
                            </details>
                        )}
                </div>
            </li>
        );
    }

    const text = {
        absent: row.count === 1 ? `Not in the ${dayMonth(row.from)} edition` : `Not in ${row.count} editions · ${span(row.from, row.to)}`,
        unrecorded: `${span(row.from, row.to)} · before 4 Nov the archive did not record what an edition carried`,
        quiet: row.count === 1 ? `Quiet: not in the latest edition, ${dayMonth(row.from)}` : `Quiet: in none of the last ${row.count} editions · ${span(row.from, row.to)}`,
    }[row.kind];

    return (
        <li className={styles.event} data-kind="gap">
            <p className={styles.when}>{row.count}</p>
            <span aria-hidden="true" className={styles.rail}><span className={styles.pip} /></span>
            <p className={`${styles.what} ${styles.gapText}`}>{text}</p>
        </li>
    );
}

/** The rail beside the story from 64rem, and after it below: its sources and where to read on. */
function Side({ lookOf, motifs, related, sources, story }: { lookOf: (id: string) => StoryLook; motifs: Map<string, number>; related: Thread[]; sources: { url: string; date: string }[]; story: Thread })
{
    return (
        <aside className={styles.side}>
            {sources.length > 0 && (
                <section>
                    <h2 className={styles.sectionHead}>{`Sources · ${sources.length}`}</h2>
                    <ul className={styles.sources}>
                        {sources.map((source) => (
                            <li key={source.url}>
                                <a href={source.url}>{`${hostOf(source.url) ?? source.url} ↗`}</a>
                                <span>{dayMonth(source.date)}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {related.length > 0 && (
                <section>
                    <h2 className={styles.sectionHead}>{`Also in the ${dayMonth(story.last)} edition`}</h2>
                    <ul className={styles.more}>
                        {related.map((other) => (
                            <li data-tone={lookOf(other.id).tone} data-topic={topicOf(other)} key={other.id}>
                                <Link className={styles.moreCard} href={`/stories/${other.id}/`}>
                                    <span className={deck.kind}>{kindOf(other)}</span>
                                    <b>{other.card?.headline ?? other.title ?? other.line}</b>
                                    <span className={styles.moreNote}>{other.beats.length === 1 ? "Reported once" : plural(editionCount(other), "edition", "editions")}</span>
                                    <StoryArt className={styles.thumb} id={other.id} motif={motifs.get(other.id)} topic={topicOf(other)} />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </aside>
    );
}

/**
 * One story, in concept A's language: the card it was, opened up.
 *
 * The hed follows Plan 011's order: the latest card's headline, else the story's `title`
 * (from an edition, or the backfill in `data/story-titles.json`), else the ledger's line, a
 * full sentence and so set a size down. Under it, the card's why-it-matters line when the
 * story was carded.
 *
 * A story reported once, the common case, reads as an opened card: its line, its source
 * and the way back into its edition, with no one-row timeline. A thread gets a fact row, a
 * strip of one tick per edition, a dark "where it stands" block when the hed is not already
 * the latest line, and "How it got here", oldest first, with carry runs folded. Both kinds
 * then carry the edition's own words on the story (`Depth`), and a thread's earlier reports
 * fold into their rows. The card's `analysis` is the one thing on the page written for it;
 * everything else is derived from the ledger, the cards and the editions' bodies.
 *
 * Three designs of this page are being compared, and `StoryLookSwitch` picks one in the
 * browser: this one ("old"), A and B. They share this markup, so a change here changes all
 * three; `docs/story-looks.md` says what each is and how to end the comparison.
 */
export default async function StoryPage(props: { params: Promise<{ id: string }> })
{
    const { id } = await props.params;
    const all = await listStories();
    const story = all.find((entry) => entry.id === id);

    if (!story)
    {
        notFound();
    }

    const editions = (await listBulletins()).map((bulletin) => bulletin.date).sort();
    const today = editions.at(-1) ?? story.last;
    const named = story.card?.headline ?? story.title;
    const hed = named ?? story.line;
    const state = storyState(story, today);
    const related = relatedStories(story, all);
    const reports = await storyReports(story);
    const lookOf = await storyLooks();
    const motifs = spreadMotifs([story, ...related].map((entry) => ({ id: entry.id, topic: topicOf(entry) })), (entry) => lookOf(entry).motif);

    return (
        <article className={styles.story} data-tone={lookOf(story.id).tone} data-topic={topicOf(story)}>
            <StoryLookSwitch />

            <div className={styles.hero} data-story-hero>
                <Back story={story} />

                <header className={styles.head}>
                    <p className={deck.kicker}>
                        <span className={deck.kind}>{kindOf(story)}</span>
                        <span className={`${deck.chip} ${state.tone === "moving" ? deck.chipMoving : ""} ${state.tone === "quiet" ? styles.chipQuiet : ""}`}>{state.label}</span>
                    </p>
                    <h1 className={named ? styles.hed : `${styles.hed} ${styles.hedLine}`}>{hed}</h1>
                    {story.card?.why && <p className={styles.why}>{story.card.why}</p>}
                </header>

                <StoryArt className={styles.art} id={story.id} motif={motifs.get(story.id)} topic={topicOf(story)} />
            </div>

            <div className={styles.layout}>
                {story.beats.length <= 1 ? <Once hed={hed} reports={reports} story={story} /> : <ThreadBody editions={editions} hed={hed} reports={reports} story={story} today={today} />}
                <Side lookOf={lookOf} motifs={motifs} related={related} sources={story.beats.length <= 1 ? [] : storySources(story)} story={story} />
            </div>
        </article>
    );
}

/** The way back: to the deck that carded the story, else to the edition that last printed it, else to the wire that did. */
function Back({ story }: { story: Thread })
{
    const date = story.card?.date ?? story.last;
    /* Only the wire's when that day has beats and all are the wire's: before 2026-11-04 a
       story's last ledger date can have no beat at all, which is still the edition. */
    const day = story.beats.filter((beat) => beat.date === date);
    const wire = !story.card && day.length > 0 && day.every((beat) => beat.time);

    return (
        <p className={styles.back}>
            <Link href={wire ? `/${date}/#wire` : `/${date}/`}>{`‹ ${weekday(date)} ${dayMonth(date)} · ${story.card ? "the day's cards" : wire ? "the day's wire" : "the edition"}`}</Link>
            <Link href="/stories/">All stories</Link>
        </p>
    );
}

/**
 * A story reported once, the common case: an opened card rather than a one-row timeline.
 *
 * Reported once on the wire, it says so: the edition of that day does not have it, and the
 * next morning's may.
 */
function Once({ hed, reports, story }: { hed: string; reports: Report[]; story: Thread })
{
    const time = story.beats[0]?.time;
    const where = time ? `on the wire at ${time}, ${weekday(story.first)} ${dayMonth(story.first)}` : `in the ${weekday(story.first)} ${dayMonth(story.first)} edition`;

    return (
        <>
            <div className={styles.lead}>
                <div className={styles.once}>
                    <p className={styles.label}>
                        <span className={styles.newOnly}>First report · </span>
                        {`${dayMonth(story.first)} · ${time ? `Wire ${time}` : weekday(story.first)}`}
                    </p>
                    {story.line !== hed && <p className={styles.onceLine}>{story.line}</p>}
                    <p className={styles.pills}>
                        <SourcePill url={story.url} />
                        <EditionPill date={story.first} label={time ? `The ${dayMonth(story.first)} wire ›` : `Read it in the ${dayMonth(story.first)} edition ›`} time={time} />
                    </p>
                </div>
                <p className={styles.onceFoot}>
                    <span aria-hidden="true" className={styles.tick} data-kind="first" />
                    <span>{`Reported once, ${where}. If the story moves again, its timeline starts here.`}</span>
                </p>
            </div>
            <div className={styles.main}>
                <Depth reports={reports} story={story} />
            </div>
        </>
    );
}

/** "1 edition", "3 editions". */
function plural(count: number, one: string, many: string)
{
    return `${count} ${count === 1 ? one : many}`;
}

/** A thread: the fact row, the strip, where it stands, and how it got there. */
function ThreadBody({ editions, hed, reports, story, today }: { editions: string[]; hed: string; reports: Report[]; story: Thread; today: string })
{
    const latest = story.beats.at(-1);
    /* The latest report is printed in full above the timeline, so its row does not fold it again. */
    const earlier = new Map(reports.slice(0, -1).map((report) => [report.date, report]));

    return (
        <>
            <div className={styles.lead}>
                <Facts story={story} today={today} />
                <div className={styles.band}>
                    <Strip ticks={storyStrip(story, editions)} />

                    {latest && latest.line !== hed && (
                        <div className={styles.stands}>
                            <p className={styles.label}>{standsLabel(story, today)}</p>
                            <p className={styles.standsLine}>{latest.line}</p>
                            {latest.url && <a href={latest.url}>{`${hostOf(latest.url) ?? "Source"} ↗`}</a>}
                        </div>
                    )}
                </div>
            </div>

            <div className={styles.main}>
                <Depth reports={reports} story={story} />

                <section>
                    <h2 className={styles.sectionHead}>How it got here</h2>
                    <ol className={styles.timeline}>
                        {storyTimeline(story, editions).map((row) => <Row hed={hed} report={row.kind === "move" && !row.time ? earlier.get(row.date) : undefined} key={`${row.kind}-${"date" in row ? row.date : row.from}-${"time" in row ? row.time ?? "" : ""}`} row={row} />)}
                    </ol>
                </section>
            </div>
        </>
    );
}

/** The four numbers under a thread's headline. */
function Facts({ story, today }: { story: Thread; today: string })
{
    const { editions, moves, sinceMove, spanDays } = storyFacts(story, today);

    return (
        <dl className={styles.facts}>
            <div><dt>Editions</dt><dd>{editions}</dd></div>
            <div><dt>Moves</dt><dd>{moves}</dd></div>
            <div><dt>Span</dt><dd>{`${spanDays}d`}</dd></div>
            <div><dt>{sinceMove === 0 ? "Last move" : "Since last move"}</dt><dd>{sinceMove === 0 ? "Today" : `${sinceMove}d`}</dd></div>
        </dl>
    );
}

/** What the dark block says it is: today's state, an unchanged carry, or the last word. */
function standsLabel(story: Thread, today: string)
{
    if (story.last !== today)
    {
        return `Last reported · ${dayMonth(story.last)}`;
    }

    return story.moved === today ? "Where it stands · today" : `Where it stands · unchanged since ${dayMonth(story.moved)}`;
}

/**
 * The edition's own words on the story: the card's `analysis` when its edition wrote one, then
 * the latest edition's report, the passages of its body that cite the story's link.
 *
 * The analysis leads because it is the one layer extraction cannot find: the strategic read
 * and the Big Picture synthesis cite no link. It is the latest card's, so it is printed only
 * when that card belongs to the edition whose report follows, or when no report does. A card
 * from the day's wire has no report of its own, so its analysis stands beside an older one.
 */
function Depth({ reports, story }: { reports: Report[]; story: Thread })
{
    const latest = reports.at(-1);
    const analysis = story.card?.analysis && (!latest || latest.date === story.card.date || story.card.time) ? story.card.analysis : undefined;

    if (!analysis && !latest)
    {
        return null;
    }

    return (
        <>
            {analysis && (
                <section>
                    <h2 className={styles.sectionHead}>{`What it means · ${dayMonth(story.card?.date ?? story.last)}`}</h2>
                    <p className={styles.analysis}><Inline text={analysis} /></p>
                </section>
            )}
            {latest && (
                <section>
                    <h2 className={styles.sectionHead}>
                        <span className={styles.oldOnly}>{`The ${dayMonth(latest.date)} edition’s report`}</span>
                        <span className={styles.newOnly}>{`What the ${dayMonth(latest.date)} edition wrote`}</span>
                    </h2>
                    <Passages passages={latest.passages} />
                    <p className={styles.pills}>
                        <EditionPill date={latest.date} label={`Read the whole ${dayMonth(latest.date)} edition ›`} />
                    </p>
                </section>
            )}
        </>
    );
}

/** A section name as a passage's label: a Big Picture's own title is dropped, the section it is in stays. */
function sectionLabel(section: string)
{
    return section.replace(/^(The Big Picture):.*$/, "$1");
}

/** An insider take's own lead-in, "The law is late", with the "Insider take —" the label already says dropped. */
function takeLead(label: string | undefined)
{
    const lead = (label ?? "").replace(/^Insider take\s*[—–-]?\s*/, "");

    return lead.charAt(0).toUpperCase() + lead.slice(1);
}

/** Passages as the edition set them: their section, a subsection's heading, the reporting and its insider take. */
function Passages({ passages }: { passages: Passage[] })
{
    return passages.map((passage, index) => (
        <div className={styles.passage} key={`${passage.section}-${index}`}>
            <p className={styles.label}>{sectionLabel(passage.section)}</p>
            {passage.heading && <h3 className={styles.passageHed}><Inline text={passage.heading} /></h3>}
            {passage.blocks.map((block, at) => block.kind === "take"
                ? (
                    <aside className={styles.take} key={at}>
                        <p className={styles.label}>Insider take</p>
                        <p>
                            {takeLead(block.label) && <><strong><Inline text={`${takeLead(block.label)}.`} /></strong>{" "}</>}
                            <Inline text={block.text} />
                        </p>
                    </aside>
                )
                : <p className={styles.passageText} key={at}><Inline text={block.text} /></p>)}
        </div>
    ));
}
