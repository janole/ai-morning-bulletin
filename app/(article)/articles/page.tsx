import Link from "next/link";

import bands from "../../../theme/swiss/bands.module.css";
import primitives from "../../../theme/swiss/primitives.module.css";
import styles from "../../furniture.module.css";
import { formatArticleDate, readArticles } from "../article-source";

/**
 * The article index: longer pieces, listed newest first.
 *
 * The front page lists these too, alongside the bulletin archive. This page is the
 * articles-only view the masthead link points at, and it uses the same listing
 * vocabulary, so the two read as one index filtered rather than as two designs.
 */
export default function ArticlesPage()
{
    const articles = readArticles();

    return (
        <>
            <header className={styles.indexPage}>
                <div className={`${primitives.grid} ${bands.meta}`}>
                    <p className={`${bands.metaLabel} ${bands.kicker}`}>Long-form</p>
                    <p className={bands.metaLabel}>
                        {articles.length} {articles.length === 1 ? "piece" : "pieces"}
                    </p>
                </div>

                <h1 className={primitives.title}>Articles</h1>
                <hr className={bands.headerRule} />
            </header>

            <section className={`${primitives.grid} ${styles.indexSection}`}>
                <p className={bands.metaLabel}>All articles</p>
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
        </>
    );
}
