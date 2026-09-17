import Link from "next/link";

import { site } from "../../site.config";
import bands from "../../theme/swiss/bands.module.css";
import primitives from "../../theme/swiss/primitives.module.css";
import { formatArticleDate, readArticles } from "../(article)/article-source";
import styles from "../furniture.module.css";
import { type Bulletin, listBulletins, splitBulletinDate } from "./bulletin-list";

/* How many editions follow the hero in the bulletins column. THE NUMBER THAT DECIDES THE
   LAYOUT: set it to `bulletins.length` and one column ends after two rows while the other
   runs for seventy more, which is a one-column page with a stub beside it rather than two
   columns. Raise it as the articles column grows — the two are meant to end near each other.

   IT ALSO DECIDES HOW MUCH OF THE SITE THE FRONT PAGE REACHES, now that the full archive
   below it is gone: the editions past this one are in the bulletin sidebar and in search,
   and nowhere on this page. An archive route is the answer, not a bigger number here. */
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
 * The front page: the lead bulletin, then the recent of both kinds.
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
 * reverse-chronological list. Two registers now: the hero, then a column each of recent
 * articles and recent bulletins.
 *
 * NOTHING HERE REACHES THE OLDER EDITIONS. The complete run used to sit under the columns
 * and no longer does, so the front page links six bulletins out of seventy-two and the rest
 * are reachable only through the sidebar on a bulletin page or through search. That is a
 * gap, not a decision this page can fix: the archive wants its own route, where it can
 * paginate and be linked to. Pagination and tag pages land separately.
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

            {/* Articles lead. The bulletins already open the page with the hero and say by the
                meta row's count how many there are; what needed the width was the writing. */}
            <section className={styles.frontColumns}>
                <div>
                    <h2 className={`${primitives.headline} ${styles.columnHead}`}>Articles</h2>
                    <ol className={styles.columnList}>
                        {articles.map((article) => (
                            <li key={article.slug}>
                                {/* Dek and standfirst both, so a row is the article's own page
                                    in miniature rather than a headline with a date on it. */}
                                <Link className={styles.indexRow} href={`/articles/${article.slug}/`}>
                                    <span className={styles.indexDate}>{formatArticleDate(article.date)}</span>
                                    <span className={styles.indexHeadline}>{article.title}</span>
                                    {article.subtitle && <span className={styles.indexDek}>{article.subtitle}</span>}
                                    {article.excerpt && <span className={styles.indexExcerpt}>{article.excerpt}</span>}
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

            <div className={`${bands.metaLabel} ${bands.colophon}`}>
                <span>{site.name}</span>
                <span>{site.footer}</span>
            </div>
        </main>
    );
}
