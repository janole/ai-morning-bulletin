import Link from "next/link";

import bands from "../theme/swiss/bands.module.css";
import primitives from "../theme/swiss/primitives.module.css";
import styles from "./furniture.module.css";

/** The lead piece of a front, whatever kind of piece it is. */
export type HeroProps = {
    /** Where the lead goes — a bulletin's route, an article's slug page. */
    href: string;
    /** What kind of lead this is: "Latest edition", "Latest article". */
    kicker: string;
    /** ISO date, for `<time dateTime>`. */
    date: string;
    /** The same date spelled out, which is what the kicker prints. */
    dateLabel: string;
    headline: string;
    /** The dek. Bulletins have none — their frontmatter carries one summary, not two. */
    dek?: string;
    /** The standfirst: a paragraph saying what the piece says. */
    summary?: string;
    /**
     * `h1` where the lead IS the page's heading — a front page opens with its story.
     * `h2` under a nameplate that already holds the `h1`, which is the article index.
     */
    level?: "h1" | "h2";
};

/**
 * The lead piece, printed at the scale it carries on its own page.
 *
 * Shared by `(site)`'s front page and `(article)`'s index for the reason `masthead.tsx`
 * is: two route groups render it, and a route group owns its layout, not its vocabulary.
 * The two fronts differ in what they lead with and in nothing else — so they lead with it
 * the same way rather than growing two heroes that drift.
 */
export function Hero({ date, dateLabel, dek, headline, href, kicker, level = "h1", summary }: HeroProps)
{
    const Headline = level;

    return (
        <Link className={styles.hero} href={href}>
            <span className={styles.heroText}>
                {/* THE FRONT PAGE'S H1. It was the wordmark, which was a workaround: the page
                    needed a heading and its own title was the only candidate once the tagline
                    went. Now that the wordmark is a link in a shared layout, the honest answer
                    is the one a newspaper gives — a front page's heading is its lead story.
                    The article index keeps its nameplate, so there the lead is an h2. */}
                <Headline className={`${primitives.headline} ${styles.heroHeadline}`}>{headline}</Headline>
                {/* No stamp up here: the hero is one story, so a calendar block sizing a rail
                    beside it was a listing's furniture on a page that is not a listing. The
                    date rides the kicker instead, quieter than the label it follows. */}
                <span className={`${bands.metaLabel} ${bands.kicker} ${styles.heroKicker}`}>
                    {kicker}
                    <span className={styles.heroDate}> — <time dateTime={date}>{dateLabel}</time></span>
                </span>
                {dek && <span className={styles.heroDek}>{dek}</span>}
                {summary && <span className={styles.heroSummary}>{summary}</span>}
            </span>
        </Link>
    );
}
