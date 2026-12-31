import Link from "next/link";

import bands from "../../theme/swiss/bands.module.css";
import primitives from "../../theme/swiss/primitives.module.css";
import styles from "../furniture.module.css";
import { Hero } from "../hero";
import { linksToYear } from "./2026/year";
import { YearLink } from "./2026/year-link";
import { listBulletins, listFinds, splitBulletinDate } from "./bulletin-list";
import { EditionFront } from "./deck";
import { Stamp } from "./stamp";
import { dayWire } from "./story-list";
import { WireBand } from "./wire";

/* How many editions follow the hero: with it, a week. Nothing is hidden by keeping it
   small; `/archive/` has the complete run. */
const FRONT_BULLETINS = 6;

/**
 * The front page: the lead bulletin, then the rest of its week.
 *
 * The masthead and colophon come from the layout, which the archive shares. Everything
 * between them is the edition's own furniture, the same grid and rail and hairlines, which
 * is what makes this a front page of the same publication rather than a landing page.
 *
 * It leads with the latest bulletin — a question this page left open while it was a flat
 * reverse-chronological list. Two registers: the hero, then the recent editions in the
 * archive's rows. The complete run is at `/archive/`.
 *
 * Articles had the left column here until Plan 011 and were retired on 2026-12-17;
 * `docs/articles-plan.md` is the record.
 */
export default async function HomePage()
{
    const bulletins = await listBulletins();
    const latest = bulletins[0];
    const finds = latest && latest.cards.length > 0 ? (await listFinds()).filter((find) => find.date === latest.date) : [];

    const deck = latest !== undefined && latest.cards.length > 0;
    const wire = latest && await dayWire(latest.date);

    return (
        <>
            {/* The deck brings its own kicker and date, and the archive is in the masthead; a
                second band above it was two rows of labels saying little twice. */}
            {!deck && (
                <header>
                    <div className={`${primitives.grid} ${bands.meta}`}>
                        <p className={`${bands.metaLabel} ${bands.kicker}`}>Every morning</p>
                        <p className={bands.metaLabel}>Machine-written</p>
                        {/* The date the hero below already prints in 68px type is not repeated
                            here; the count is the only thing this row still knows that it does
                            not — and it is the one number on the page that names something the
                            page does not show, so it is also the way to the archive. */}
                        <p className={`${bands.metaLabel} ${bands.metaRight} ${styles.metaEditions}`}>
                            <Link className={styles.metaLink} href="/archive/">{bulletins.length} editions</Link>
                        </p>
                    </div>
                </header>
            )}

            {/* An edition with cards leads with its deck, which is concept A as the front
                page; one without leads with the hero, as every edition did before 2026-12-13. */}
            {latest && deck && (
                <EditionFront
                    cards={latest.cards}
                    date={latest.date}
                    finds={finds}
                    fullEdition={latest.route}
                    headline={latest.headline}
                    kicker="Today"
                    wire={wire}
                />
            )}

            {latest && !deck && (
                <Hero
                    date={latest.date}
                    dateLabel={splitBulletinDate(latest.date).line}
                    headline={latest.headline}
                    href={latest.route}
                    kicker="Latest edition"
                    summary={latest.summary}
                />
            )}

            {latest && !deck && wire && <WireBand date={latest.date} {...wire} />}

            {latest && linksToYear(latest.date) && <YearLink />}

            <section className={styles.indexSection}>
                <h2 className={`${primitives.headline} ${styles.columnHead}`}>Bulletins</h2>
                <ol className={styles.archiveList}>
                    {bulletins.slice(1, 1 + FRONT_BULLETINS).map((bulletin) => (
                        <li key={bulletin.route}>
                            <Link className={styles.indexRow} href={bulletin.route}>
                                <Stamp date={bulletin.date} />
                                <span className={styles.indexHeadline}>{bulletin.headline}</span>
                                {bulletin.summary && <span className={styles.indexSummary}>{bulletin.summary}</span>}
                            </Link>
                        </li>
                    ))}
                </ol>
            </section>
        </>
    );
}
