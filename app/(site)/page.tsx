import Link from "next/link";

import { site } from "../../site.config";
import bands from "../../theme/swiss/bands.module.css";
import primitives from "../../theme/swiss/primitives.module.css";
import { formatArticleDate, readArticles } from "../(article)/article-source";
import styles from "../furniture.module.css";
import { type Bulletin, listBulletins, splitBulletinDate } from "./bulletin-list";

/* How many editions follow the hero in the left column. THE NUMBER THAT DECIDES THE LAYOUT:
   set it to `bulletins.length` and the right-hand column ends after two rows while the left
   runs for seventy more, which is a one-column page with a stub beside it rather than two
   columns. The full run is below, so nothing is hidden by keeping this small. */
const FRONT_BULLETINS = 5;

/** The date as a calendar block: day, weekday, month, year, one per line and shrinking. */
function Stamp({ date }: { date: string })
{
    const { day, weekday, month, year } = splitBulletinDate(date);

    return (
        <time className={styles.stamp} dateTime={date}>
            <span className={styles.stampDay}>{day}</span>
            <span className={styles.stampWeekday}>{weekday}</span>
            <span className={styles.stampMonth}>{month}</span>
            <span className={styles.stampYear}>{year}</span>
        </time>
    );
}

/** The newest bulletin, printed at the scale it carries on its own page. */
function Hero({ bulletin }: { bulletin: Bulletin })
{
    return (
        <Link className={styles.hero} href={bulletin.route}>
            <span className={styles.heroText}>
                <span className={`${primitives.headline} ${styles.heroHeadline}`}>{bulletin.headline}</span>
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
 * The front page: the nameplate, then everything this site has published.
 *
 * It carries the wordmark in the masthead like every other surface. That is a REVERSAL —
 * this page was built without one, on the argument that the nameplate below is the
 * masthead and a front page must not print its own title twice. The argument is sound
 * typographically and lost to a plainer one: the bar across the top of this site is
 * chrome, a reader learns it in one visit, and the one page where it went missing was
 * the page they land on first. Consistency of chrome beat elegance of hierarchy.
 *
 * Everything else is the article's own furniture, the same grid and rail and hairlines,
 * which is what makes this a front page of the same publication rather than a separate
 * landing page.
 *
 * It leads with the latest bulletin — a question this page left open while it was a flat
 * reverse-chronological list. Three registers, narrowing: the hero, the two columns of the
 * recent, the archive's complete run. Pagination and tag pages land separately.
 */
export default async function HomePage()
{
    const [bulletins, articles] = [await listBulletins(), readArticles()];
    const latest = bulletins[0];

    return (
        <main className={primitives.page}>
            <nav className={bands.masthead}>
                {/* THE PAGE'S H1, now that the tagline below it is gone — a document needs
                    one, and on a front page the publication's name is the honest answer.
                    Not a link: every other surface points this home and from here there is
                    nowhere to go, so it keeps the type without the false affordance. */}
                <h1 className={bands.wordmark}>{site.name}</h1>
                <span className={`${primitives.label} ${bands.mastheadLinks}`}>
                    <Link href="/articles/">Articles</Link>
                </span>
            </nav>

            <header>
                <div className={`${primitives.grid} ${bands.meta}`}>
                    <p className={`${bands.metaLabel} ${bands.kicker}`}>Every morning</p>
                    <p className={bands.metaLabel}>Machine-written</p>
                    {/* The date the hero below already prints in 68px type is not repeated
                        here; the count is the only thing this row still knows that it does
                        not. */}
                    <p className={`${bands.metaLabel} ${bands.metaRight}`}>{bulletins.length} editions</p>
                </div>
            </header>

            {latest && <Hero bulletin={latest} />}

            <section className={styles.frontColumns}>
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

                <div>
                    <h2 className={`${primitives.headline} ${styles.columnHead}`}>Articles</h2>
                    <ol className={styles.columnList}>
                        {articles.map((article) => (
                            <li key={article.slug}>
                                <Link className={styles.indexRow} href={`/articles/${article.slug}/`}>
                                    <span className={styles.indexDate}>{formatArticleDate(article.date)}</span>
                                    <span className={styles.indexHeadline}>{article.title}</span>
                                    {article.subtitle && <span className={styles.indexSummary}>{article.subtitle}</span>}
                                </Link>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* The complete run, under the two columns and deliberately plainer: no
                summaries, so 72 editions are a dense index a reader can scan rather than
                seventy more of the block above. The newest few appear twice, which is
                what a front page does — the lead is also in the index. */}
            <section className={styles.archiveSection}>
                <h2 className={`${primitives.headline} ${styles.columnHead}`}>Archive</h2>
                <ol className={styles.stampList}>
                    {bulletins.map((bulletin) => (
                        <li key={bulletin.route}>
                            <Link className={styles.indexRow} href={bulletin.route}>
                                <Stamp date={bulletin.date} />
                                <span className={styles.indexHeadline}>{bulletin.headline}</span>
                            </Link>
                        </li>
                    ))}
                </ol>
            </section>

            <div className={`${bands.metaLabel} ${bands.colophon}`}>
                <span>{site.name}</span>
                <span>{site.footer}</span>
            </div>
        </main>
    );
}
