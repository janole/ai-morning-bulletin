import type { Metadata } from "next";
import Link from "next/link";

import { sharedMetadata, site } from "../../../../site.config";
import { formatArticleDate, readArticles } from "../../../(article)/article-source";
import { formatBulletinDate, listBulletins } from "../../../(site)/bulletin-list";
import styles from "../../swiss.module.css";
import { SwissTypePanel } from "../../swiss-type-panel";

export const metadata: Metadata = {
    ...sharedMetadata,
    title: `${site.name} — Swiss`,
};

/**
 * The archive index in the Swiss variant.
 *
 * The page carries no wordmark in the masthead: the nameplate below IS the masthead, and
 * printing the title twice is the one thing a front page cannot do. Everything else is the
 * article's own furniture — the same grid, the same rail, the same hairlines — which is the
 * point of building this page at all: it is where the design either survives having no hed,
 * no dek and no prose measure, or shows that it was only ever one article page.
 */
export default async function SwissLandingPage()
{
    const [bulletins, articles] = [await listBulletins(), readArticles()];
    const latest = bulletins[0];

    return (
        <main className={styles.page}>
            <nav className={styles.masthead}>
                <span className={`${styles.label} ${styles.paren}`}>Design — Swiss</span>
                <span className={`${styles.label} ${styles.mastheadLinks}`}>
                    <Link href="/articles/">Articles</Link>
                    <Link href="/design/">Variants</Link>
                    <SwissTypePanel />
                </span>
            </nav>

            <header className={styles.header}>
                <div className={`${styles.grid} ${styles.meta}`}>
                    <p className={`${styles.label} ${styles.paren} ${styles.kicker}`}>Every morning</p>
                    <p className={styles.label}>Machine-written</p>
                    <p className={`${styles.label} ${styles.metaRight}`}>
                        {bulletins.length} editions
                        {latest && <> · latest {formatBulletinDate(latest.date)}</>}
                    </p>
                </div>

                <h1 className={styles.title}>{site.name}</h1>
                <hr className={styles.ruleStrong} />

                <div className={`${styles.grid} ${styles.dek}`}>
                    <p className={`${styles.label} ${styles.paren}`}>About</p>
                    <p className={styles.subtitle}>{site.description}</p>
                </div>
            </header>

            {articles.length > 0 && (
                <section className={`${styles.grid} ${styles.indexSection}`}>
                    <p className={`${styles.label} ${styles.paren}`}>Articles</p>
                    <ol className={styles.indexList}>
                        {articles.map(article => (
                            <li key={article.slug}>
                                <Link className={styles.indexRow} href={`/design/swiss/${article.slug}/`}>
                                    <span className={styles.indexDate}>{formatArticleDate(article.date)}</span>
                                    <span className={styles.indexHeadline}>{article.title}</span>
                                    {article.subtitle && <span className={styles.indexSummary}>{article.subtitle}</span>}
                                </Link>
                            </li>
                        ))}
                    </ol>
                </section>
            )}

            <section className={`${styles.grid} ${styles.indexSection}`}>
                <p className={`${styles.label} ${styles.paren}`}>Archive</p>
                <ol className={styles.indexList}>
                    {bulletins.map(bulletin => (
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

            <div className={`${styles.label} ${styles.colophon}`}>
                <span>{site.name}</span>
                <span>{site.footer}</span>
            </div>
        </main>
    );
}
