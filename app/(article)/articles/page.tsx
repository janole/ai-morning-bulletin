import Link from "next/link";

import bands from "../../../theme/swiss/bands.module.css";
import primitives from "../../../theme/swiss/primitives.module.css";
import styles from "../../furniture.module.css";
import { Hero } from "../../hero";
import { formatArticleDate, readArticles } from "../article-source";

/**
 * The article index: the newest piece as the lead, then the rest as previews.
 *
 * IT IS A FRONT, NOT AN ARCHIVE. The bulletin archive deliberately has no hero — a lead
 * there would be row one printed twice, and its job is to hold seventy-odd editions a
 * reader is looking for by date. Articles are occasional and looked for by what they say,
 * so this page leads with one and describes the others, which is what the front page has
 * always done with them.
 *
 * The lead is the front page's hero component, and the rows below are the front page's
 * article previews — hed, dek, standfirst opening with a dateline — in a two-track form
 * that spends the extra width on the writing rather than on a longer line.
 */
export default function ArticlesPage()
{
    const articles = readArticles();
    const [latest, ...rest] = articles;

    return (
        <>
            <header className={styles.indexPage}>
                <div className={`${primitives.grid} ${bands.meta}`}>
                    <p className={`${bands.metaLabel} ${bands.kicker}`}>Long-form</p>
                    <p className={bands.metaLabel}>
                        {articles.length} {articles.length === 1 ? "piece" : "pieces"}
                    </p>
                </div>

                {/* The rule stays, unlike the archive's: what follows it is a story rather
                    than a listing with a 2px border of its own, so this is the only edge
                    between the nameplate and the lead. */}
                <h1 className={primitives.title}>Articles</h1>
                <hr className={bands.headerRule} />
            </header>

            {latest && (
                <Hero
                    date={latest.date}
                    dateLabel={formatArticleDate(latest.date)}
                    dek={latest.subtitle}
                    headline={latest.title}
                    href={`/articles/${latest.slug}/`}
                    kicker="Latest article"
                    level="h2"
                    summary={latest.excerpt}
                />
            )}

            {rest.length > 0 && (
                <section className={`${primitives.grid} ${styles.indexSection}`}>
                    {/* "More", not "All": the lead above is one of them, and a listing that
                        repeats it directly under itself reads as a bug. Nothing is hidden —
                        the count in the meta row is of every piece. */}
                    <p className={bands.metaLabel}>More articles</p>
                    <ol className={styles.articleList}>
                        {rest.map((article) => (
                            <li key={article.slug}>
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
                </section>
            )}
        </>
    );
}
