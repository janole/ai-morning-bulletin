import Link from "next/link";

import bands from "../../theme/swiss/bands.module.css";
import primitives from "../../theme/swiss/primitives.module.css";
import { type Find, hostOf, splitBulletinDate } from "./bulletin-list";
import styles from "./deck.module.css";
import type { StoryCard } from "./deck-data";
import { DeckReader } from "./deck-reader";

const KIND_LABELS: Record<StoryCard["kind"], string> = {
    launch: "Launch",
    coding: "Coding",
    research: "Research",
    policy: "Policy",
    business: "Business",
    security: "Security",
};

/* The chip says whether the story is new today or moving again. "Developing" rather than the
   ledger's "Escalating", which is the pipeline's word for it, not a reader's. */
const STATUS_LABELS: Record<StoryCard["status"], string> = { new: "New", escalating: "Developing" };

/** The finds card shows the first few; the rest are one tap away on `/finds/`. */
const FINDS_ON_CARD = 3;

/** The finds card's `data-story`: it is counted and marked like a story card. */
const FINDS_ID = "finds";

/** What the morning front needs from an edition. */
export type EditionFrontProps = {
    date: string;
    headline: string;
    teaser?: string;
    cards: StoryCard[];
    finds: Find[];
    /** `h1` where the front is the page's heading, on the day's page and on `/`. */
    level?: "h1" | "h2";
    /** Where the full edition is: an anchor below on the day's page, the day's route on `/`. */
    fullEdition: string;
    /** The kicker: "Today" on `/`, "Briefing" on the day's page. */
    kicker: string;
};

/**
 * Concept A's morning front: the day's headline and standfirst over a deck of cards.
 *
 * Rendered only for an edition that carries `cards` (from 2026-12-13); an older edition
 * keeps the page it was written as. Each story card opens its story page, where the thread
 * and its links live; the source link sits in the card's foot so a reader can go straight
 * to it. On a phone the deck is a row that snaps card by card and ends on a card that hands
 * over to the full edition; from 44rem up it is a grid with the lead across two columns.
 * It needs no JavaScript: scroll snapping is the browser's. `DeckReader` adds the seen
 * marks, the meter and the phone row's dots and arrows on top.
 */
export function EditionFront({ cards, date, finds, fullEdition, headline, kicker, level = "h1", teaser }: EditionFrontProps)
{
    const Headline = level;
    const ids = [...cards.map((card) => card.story), ...(finds.length > 0 ? [FINDS_ID] : [])];
    const count = ids.length;

    return (
        <section className={styles.front}>
            <header>
                <div className={`${primitives.grid} ${bands.meta}`}>
                    <p className={`${bands.metaLabel} ${bands.kicker}`}>{kicker}</p>
                    <p className={bands.metaLabel}><time dateTime={date}>{splitBulletinDate(date).line}</time></p>
                    <p className={`${bands.metaLabel} ${bands.metaRight} ${styles.count}`}>{count} cards</p>
                </div>
                <Headline className={`${primitives.headline} ${styles.headline}`}>{headline}</Headline>
                {teaser && <p className={styles.dek}>{teaser}</p>}
            </header>

            <DeckReader date={date} ids={ids}>
                <ol className={styles.deck}>
                    {cards.map((card, index) => (
                        <li className={`${styles.card} ${index === 0 ? styles.lead : ""}`} data-story={card.story} key={card.story}>
                            <p className={styles.kicker}>
                                <span className={styles.kind}>{KIND_LABELS[card.kind]}</span>
                                <span className={`${styles.chip} ${card.status === "escalating" ? styles.chipMoving : ""}`}>{STATUS_LABELS[card.status]}</span>
                                <SeenMark />
                            </p>
                            <h3 className={styles.cardHeadline}>
                                {/* The headline's link covers the whole card (see `.open` in the
                                stylesheet), so the card is one target without nesting the
                                source link inside another link. */}
                                <Link className={styles.open} href={`/stories/${card.story}/`}>{card.headline}</Link>
                            </h3>
                            <p className={styles.why}>{card.why}</p>
                            <p className={styles.foot}>
                                {card.url ? <a className={styles.source} href={card.url}>{hostOf(card.url) ?? "Source"} ↗</a> : <span />}
                                <span aria-hidden="true" className={styles.more}>Story ›</span>
                            </p>
                        </li>
                    ))}

                    {finds.length > 0 && (
                        <li className={`${styles.card} ${styles.findsCard}`} data-story={FINDS_ID}>
                            <p className={styles.kicker}><span className={styles.kind}>Finds</span><SeenMark /></p>
                            <h3 className={styles.cardHeadline}>Worth a look</h3>
                            <ul className={styles.findList}>
                                {finds.slice(0, FINDS_ON_CARD).map((find) => (
                                    <li key={find.id}>
                                        <a className={styles.findTitle} href={find.url}>
                                            <span className={styles.findKind}>{find.kind}</span>
                                            {find.title}
                                        </a>
                                        <span className={styles.findLine}>{find.line}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className={styles.foot}>
                                <span>Not news</span>
                                <Link className={styles.source} href="/finds/">All finds ›</Link>
                            </p>
                        </li>
                    )}

                    {/* The phone row's last stop, so a swipe ends somewhere rather than on the
                    last card's edge. The grid has the link below it instead. */}
                    <li className={`${styles.card} ${styles.endCard}`}>
                        <p className={styles.kicker}><span className={styles.kind}>End of the briefing</span></p>
                        <p className={styles.endHeadline}>That was the morning in {count} cards.</p>
                        <p className={styles.why}>The full edition has every section and every source.</p>
                        <p className={styles.foot}>
                            <Link className={styles.endLink} href={fullEdition}>The full edition ›</Link>
                        </p>
                    </li>
                </ol>
            </DeckReader>

            <p className={`${bands.metaLabel} ${styles.fullLink}`}>
                <Link href={fullEdition}>The full edition ›</Link>
            </p>
        </section>
    );
}

/** The tick a seen card shows; hidden until `DeckReader` marks the card. */
function SeenMark()
{
    return <span className={styles.seenMark}>✓ Seen</span>;
}
