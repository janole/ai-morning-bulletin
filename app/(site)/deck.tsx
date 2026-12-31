import Link from "next/link";
import type { CSSProperties } from "react";

import bands from "../../theme/swiss/bands.module.css";
import { type Find, hostOf, splitBulletinDate } from "./bulletin-list";
import styles from "./deck.module.css";
import { CARD_KIND_LABELS, CARD_STATUS_LABELS, findsSpans, type StoryCard } from "./deck-data";
import { LedMark } from "./deck-led-mark";
import { restoreScript } from "./deck-position";
import { DeckReader } from "./deck-reader";
import { seenId } from "./deck-seen";
import { mergeWire } from "./deck-wire";
import { spreadMotifs, spreadTones, StoryArt } from "./story-art";
import { StoryLookSwitch } from "./story-look";
import { WireBand, type WireBandProps, WireNote } from "./wire";

/** The finds card shows the first few; the rest are one tap away on `/finds/`. */
const FINDS_ON_CARD = 3;

/** The finds card's `data-story`: it is counted and marked like a story card. */
const FINDS_ID = "finds";

/** What the morning front needs from an edition. */
export type EditionFrontProps = {
    date: string;
    headline: string;
    /** The edition's own cards; the day's wire is merged into them here. */
    cards: StoryCard[];
    finds: Find[];
    /** `h1` where the front is the page's heading, on the day's page and on `/`. */
    level?: "h1" | "h2";
    /** Where the full edition is: an anchor below on the day's page, the day's route on `/`. */
    fullEdition: string;
    /** The kicker: "Today" on `/`, "Briefing" on the day's page. */
    kicker: string;
    /** The day's wire, when it has any: cards among the edition's, and a band under the deck. */
    wire?: Omit<WireBandProps, "date">;
};

/**
 * Concept A's morning front: a kicker and the date over a deck of cards.
 *
 * The date is the heading, not the edition's headline. The headline names the lead story,
 * which the lead card names again right under it, so any size of it read as the same block
 * twice; the date says something no card does. The headline still names the edition
 * everywhere else: archive rows, the pager, the tab title. A standfirst still leads an
 * edition without cards, where the hero is the only summary there is.
 *
 * Rendered only for an edition that carries `cards` (from 2026-12-13); an older edition
 * keeps the page it was written as. Each story card opens its story page, where the thread
 * and its links live; the source link sits in the card's foot so a reader can go straight
 * to it. On a phone the deck is a row that snaps card by card and ends on a card that hands
 * over to the full edition; from 44rem up it is a grid with the lead across two columns.
 * It needs no JavaScript: scroll snapping is the browser's. `DeckReader` adds the seen
 * marks, the meter and the phone row's dots and arrows on top.
 *
 * The deck changes during the day: `mergeWire` adds, rewrites and reorders cards from the
 * day's wire. The date over it and the edition's headline stay the morning's.
 *
 * `StoryLookSwitch` offers a second design of all of this while the site's look is being
 * decided (`docs/story-looks.md`). The day's number, the drawings and `data-topic` are for
 * that one and do nothing in the first.
 */
export function EditionFront({ cards: morning, date, finds, fullEdition, headline, kicker, level = "h1", wire }: EditionFrontProps)
{
    const cards = mergeWire(morning, wire?.updates ?? []);
    const changed = cards.some((card) => card.changedAt);
    const drawn = cards.map((card) => ({ id: card.story, topic: card.kind }));
    const motifs = spreadMotifs(drawn);
    const tones = spreadTones(drawn);
    const Headline = level;
    const ids = [...cards.map((card) => card.story), ...(finds.length > 0 ? [FINDS_ID] : [])];
    const marks = [...cards.map((card) => seenId(card.story, card.changedAt)), ...(finds.length > 0 ? [FINDS_ID] : [])];
    const count = ids.length;
    const findsSpan = findsSpans(cards.length);
    const tally = finds.length > 0 ? `${plural(cards.length, "story", "stories")} and ${plural(Math.min(finds.length, FINDS_ON_CARD), "find", "finds")}` : plural(cards.length, "story", "stories");

    return (
        <section className={styles.front} data-topic={cards[0]?.kind}>
            <StoryLookSwitch />

            <header className={styles.top}>
                <span aria-hidden="true" className={styles.day}>{Number(date.slice(-2))}</span>
                <p className={`${bands.metaLabel} ${bands.kicker}`}>{kicker}</p>
                {/* The headline rides along for search and screen readers, which announce the
                    page by its h1; on screen the date is the whole heading. */}
                <Headline className={styles.date}>
                    <time dateTime={date}>{splitBulletinDate(date).heading}</time>
                    <span className={styles.visuallyHidden}>: {headline}</span>
                </Headline>
                {wire && <WireNote updates={wire.updates} />}
            </header>

            <DeckReader date={date} ids={ids} marks={marks} tally={tally}>
                <ol className={styles.deck}>
                    {cards.map((card, index) => (
                        <li className={`${styles.card} ${index === 0 ? styles.lead : ""}`} data-mark={seenId(card.story, card.changedAt)} data-story={card.story} data-tone={tones.get(card.story)} data-topic={card.kind} key={card.story}>
                            <p className={styles.kicker}>
                                <span className={styles.kind}>{CARD_KIND_LABELS[card.kind]}</span>
                                <span className={`${styles.chip} ${card.status === "escalating" ? styles.chipMoving : ""}`}>{CARD_STATUS_LABELS[card.status]}</span>
                                {card.moved && <a className={`${styles.chip} ${styles.chipWire}`} href="#wire">{`${card.moved.label} ${card.moved.time}`}</a>}
                                {card.ledUntil && <LedMark until={card.ledUntil} />}
                                <SeenMark />
                            </p>
                            <h3 className={styles.cardHeadline}>
                                {/* The headline's link covers the whole card (see `.open` in the
                                stylesheet), so the card is one target without nesting the
                                source link inside another link. */}
                                <Link className={styles.open} data-opens={card.story} href={`/stories/${card.story}/`}>{card.headline}</Link>
                            </h3>
                            <p className={styles.why}>{card.why}</p>
                            <p className={styles.foot}>
                                {card.url ? <a className={styles.source} href={card.url}>{hostOf(card.url) ?? "Source"} ↗</a> : <span />}
                                <span aria-hidden="true" className={styles.more}>Story ›</span>
                            </p>
                            <StoryArt className={styles.art} disc={index === 0} id={card.story} motif={motifs.get(card.story)} topic={card.kind} />
                        </li>
                    ))}

                    {finds.length > 0 && (
                        <li className={`${styles.card} ${styles.findsCard} ${findsSpan.three === 3 ? styles.findsWide : ""}`} data-mark={FINDS_ID} data-story={FINDS_ID} data-topic="finds" style={{ "--finds-span-three": findsSpan.three, "--finds-span-two": findsSpan.two } as CSSProperties}>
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
                        <p className={styles.endHeadline}>That was the {changed ? "day" : "morning"} in {count} cards.</p>
                        <p className={styles.why}>The full edition has every section and every source.</p>
                        <p className={styles.foot}>
                            <Link className={styles.endLink} href={fullEdition}>The full edition ›</Link>
                        </p>
                    </li>
                </ol>
                {/* Must stay the row's next sibling: it finds the row as its previous one. */}
                <script dangerouslySetInnerHTML={{ __html: restoreScript(date) }} />
            </DeckReader>

            {wire && <WireBand date={date} names={wire.names} updates={wire.updates} />}

            <p className={`${bands.metaLabel} ${styles.fullLink}`}>
                <Link href={fullEdition}>The full edition ›</Link>
            </p>
        </section>
    );
}

/** "1 story", "5 stories". */
function plural(count: number, one: string, many: string): string
{
    return `${count} ${count === 1 ? one : many}`;
}

/** The tick a seen card shows; hidden until `DeckReader` marks the card. */
function SeenMark()
{
    return <span className={styles.seenMark}>✓ Seen</span>;
}
