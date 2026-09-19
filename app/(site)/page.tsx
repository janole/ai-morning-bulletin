import Link from "next/link";

import bands from "../../theme/swiss/bands.module.css";
import primitives from "../../theme/swiss/primitives.module.css";
import { formatArticleDate, readArticles } from "../(article)/article-source";
import styles from "../furniture.module.css";
import { type Bulletin, listBulletins, splitBulletinDate } from "./bulletin-list";
import { Stamp } from "./stamp";

/* How many editions follow the hero in the bulletins column. THE NUMBER THAT DECIDES THE
   LAYOUT: set it to `bulletins.length` and one column ends after two rows while the other
   runs for seventy more, which is a one-column page with a stub beside it rather than two
   columns. Raise it as the articles column grows — the two are meant to end near each
   other. Nothing is hidden by keeping it small; `/archive/` has the complete run. */
const FRONT_BULLETINS = 5;

/** The newest bulletin, printed at the scale it carries on its own page. */
function Hero({ bulletin }: { bulletin: Bulletin })
{
    return (
        <Link className={styles.hero} href={bulletin.route}>
            <span className={styles.heroText}>
                {/* THE FRONT PAGE'S H1. It was the wordmark, which was a workaround: the page
                    needed a heading and its own title was the only candidate once the tagline
                    went. Now that the wordmark is a link in a shared layout, the honest answer
                    is the one a newspaper gives — a front page's heading is its lead story. */}
                <h1 className={`${primitives.headline} ${styles.heroHeadline}`}>{bulletin.headline}</h1>
                {/* No stamp up here: the hero is one story, so a calendar block sizing a rail
                    beside it was a listing's furniture on a page that is not a listing. The
                    date rides the kicker instead, quieter than the label it follows. */}
                <span className={`${bands.metaLabel} ${bands.kicker} ${styles.heroKicker}`}>
                    Latest edition
                    <span className={styles.heroDate}> — <time dateTime={bulletin.date}>{splitBulletinDate(bulletin.date).line}</time></span>
                </span>
                {bulletin.description && <span className={styles.heroSummary}>{bulletin.description}</span>}
            </span>
        </Link>
    );
}

/**
 * The front page: the lead bulletin, then the recent of both kinds.
 *
 * The masthead and colophon come from the layout, which the archive shares. Everything
 * between them is the article's own furniture, the same grid and rail and hairlines, which
 * is what makes this a front page of the same publication rather than a landing page.
 *
 * It leads with the latest bulletin — a question this page left open while it was a flat
 * reverse-chronological list. Two registers: the hero, then a column each of recent
 * articles and recent bulletins. The complete run is at `/archive/`.
 */
export default async function HomePage()
{
    const [bulletins, articles] = [await listBulletins(), readArticles()];
    const latest = bulletins[0];

    return (
        <>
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

            {latest && <Hero bulletin={latest} />}

            {/* Articles lead. The bulletins already open the page with the hero and say by the
                meta row's count how many there are; what needed the width was the writing. */}
            <section className={styles.frontColumns}>
                <div>
                    <h2 className={`${primitives.headline} ${styles.columnHead}`}>Articles</h2>
                    <ol className={styles.previewList}>
                        {articles.map((article) => (
                            <li key={article.slug}>
                                {/* Hed, dek, standfirst: the article's own page in miniature.
                                    The date opens the standfirst rather than standing over the
                                    hed — a dateline, the way a wire story carries one. */}
                                <Link className={styles.indexRow} href={`/articles/${article.slug}/`}>
                                    <span className={styles.indexHeadline}>{article.title}</span>
                                    {article.subtitle && <span className={styles.indexDek}>{article.subtitle}</span>}
                                    <span className={styles.indexExcerpt}>
                                        <span className={`${bands.metaLabel} ${styles.previewDate}`}>{formatArticleDate(article.date)}</span>
                                        {article.excerpt && <> — {article.excerpt}</>}
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ol>
                </div>

                <div>
                    <h2 className={`${primitives.headline} ${styles.columnHead}`}>Bulletins</h2>
                    <ol className={styles.stampList}>
                        {bulletins.slice(1, 1 + FRONT_BULLETINS).map((bulletin) => (
                            <li key={bulletin.route}>
                                <Link className={styles.indexRow} href={bulletin.route}>
                                    <Stamp date={bulletin.date} />
                                    <span className={styles.indexHeadline}>{bulletin.headline}</span>
                                    {bulletin.description && <span className={styles.indexSummary}>{bulletin.description}</span>}
                                </Link>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
        </>
    );
}
