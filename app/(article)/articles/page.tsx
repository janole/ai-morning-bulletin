import Link from "next/link";

import styles from "../article.module.css";
import { formatArticleDate, readArticles } from "../article-source";

/** The article index: longer pieces, listed newest first. */
export default function ArticlesPage()
{
    const articles = readArticles();

    return (
        <main className={styles.index}>
            <h1 className={styles.indexTitle}>Articles</h1>
            <ol className={styles.indexList}>
                {articles.map((article) => (
                    <li className={styles.indexItem} key={article.slug}>
                        <span className={styles.indexDate}>{formatArticleDate(article.date)}</span>
                        <Link className={styles.indexHeadline} href={`/articles/${article.slug}/`}>
                            {article.title}
                        </Link>
                        {article.excerpt && <p className={styles.indexExcerpt}>{article.excerpt}</p>}
                    </li>
                ))}
            </ol>
        </main>
    );
}
