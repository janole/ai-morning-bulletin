import Link from "next/link";

import { site } from "../../site.config";
import bands from "../../theme/swiss/bands.module.css";
import primitives from "../../theme/swiss/primitives.module.css";
import { formatArticleDate, readArticles } from "../(article)/article-source";
import styles from "../furniture.module.css";
import { formatBulletinDate, listBulletins } from "./bulletin-list";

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
 * Deliberately flat and reverse-chronological: whether the front page should lead with
 * the latest bulletin is still open, and pagination and tag pages land separately. A flat
 * list commits to neither and keeps every edition one click away in the meantime.
 */
export default async function HomePage()
{
    const [bulletins, articles] = [await listBulletins(), readArticles()];
    const latest = bulletins[0];

    return (
        <main className={`${primitives.page} ${styles.indexPage}`}>
            <nav className={bands.masthead}>
                {/* A span rather than a link: every other surface points this home, and
                    on the front page there is nowhere for it to go. Same type, no false
                    affordance — and `bands.masthead a:hover` leaves it alone for free. */}
                <span className={bands.wordmark}>{site.name}</span>
                <span className={`${primitives.label} ${bands.mastheadLinks}`}>
                    <Link href="/articles/">Articles</Link>
                </span>
            </nav>

            <header>
                <div className={`${primitives.grid} ${bands.meta}`}>
                    <p className={`${bands.metaLabel} ${bands.kicker}`}>Every morning</p>
                    <p className={bands.metaLabel}>Machine-written</p>
                    <p className={`${bands.metaLabel} ${bands.metaRight}`}>
                        {bulletins.length} editions
                        {latest && <> · latest {formatBulletinDate(latest.date)}</>}
                    </p>
                </div>

                <h1 className={primitives.title}>{site.name}</h1>
                <hr className={bands.headerRule} />

                <div className={`${primitives.grid} ${bands.dek}`}>
                    <p className={bands.metaLabel}>About</p>
                    <p className={primitives.subtitle}>{site.description}</p>
                </div>
            </header>

            {articles.length > 0 && (
                <section className={`${primitives.grid} ${styles.indexSection}`}>
                    <p className={bands.metaLabel}>Articles</p>
                    <ol className={styles.indexList}>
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
                </section>
            )}

            <section className={`${primitives.grid} ${styles.indexSection}`}>
                <p className={bands.metaLabel}>Archive</p>
                <ol className={styles.indexList}>
                    {bulletins.map((bulletin) => (
                        <li key={bulletin.route}>
                            <Link className={styles.indexRow} href={bulletin.route}>
                                <span className={styles.indexDate}>{formatBulletinDate(bulletin.date)}</span>
                                <span className={styles.indexHeadline}>{bulletin.headline}</span>
                                {bulletin.description && <span className={styles.indexSummary}>{bulletin.description}</span>}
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
