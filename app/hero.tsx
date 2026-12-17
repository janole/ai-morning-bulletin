import Link from "next/link";

import bands from "../theme/swiss/bands.module.css";
import primitives from "../theme/swiss/primitives.module.css";
import styles from "./furniture.module.css";

/** The lead piece of the front page: the newest edition. */
export type HeroProps = {
    /** Where the lead goes: the edition's route. */
    href: string;
    /** What kind of lead this is: "Latest edition". */
    kicker: string;
    /** ISO date, for `<time dateTime>`. */
    date: string;
    /** The same date spelled out, which is what the kicker prints. */
    dateLabel: string;
    headline: string;
    /** The standfirst: a paragraph saying what the piece says. */
    summary?: string;
};

/**
 * The lead piece, printed at the scale it carries on its own page.
 *
 * The front page renders it when the newest edition has no deck. It sits at the root of
 * `app/` beside the masthead, which is where shared furniture lives.
 */
export function Hero({ date, dateLabel, headline, href, kicker, summary }: HeroProps)
{
    return (
        <Link className={styles.hero} href={href}>
            <span className={styles.heroText}>
                {/* THE FRONT PAGE'S H1. It was the wordmark, which was a workaround: the page
                    needed a heading and its own title was the only candidate once the tagline
                    went. Now that the wordmark is a link in a shared layout, the honest answer
                    is the one a newspaper gives — a front page's heading is its lead story. */}
                <h1 className={`${primitives.headline} ${styles.heroHeadline}`}>{headline}</h1>
                {/* No stamp up here: the hero is one story, so a calendar block sizing a rail
                    beside it was a listing's furniture on a page that is not a listing. The
                    date rides the kicker instead, quieter than the label it follows. */}
                <span className={`${bands.metaLabel} ${bands.kicker} ${styles.heroKicker}`}>
                    {kicker}
                    <span className={styles.heroDate}> — <time dateTime={date}>{dateLabel}</time></span>
                </span>
                {summary && <span className={styles.heroSummary}>{summary}</span>}
            </span>
        </Link>
    );
}
