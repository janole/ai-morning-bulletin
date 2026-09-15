import { notFound } from "next/navigation";
import { compileMdx } from "nextra/compile";
import { MDXRemote } from "nextra/mdx-remote";

import { formatArticleDate, readArticle, readArticles } from "../../../../(article)/article-source";
import styles from "../../../v2.module.css";
import { v2Components } from "../../../v2-blocks";

export function generateStaticParams()
{
    return readArticles().map((article) => ({ slug: article.slug }));
}

/** The same article as `/articles/<slug>`, rendered by design variant 2. */
export default async function DesignV2ArticlePage(props: { params: Promise<{ slug: string }> })
{
    const { slug } = await props.params;
    const article = readArticle(slug);

    if (!article)
    {
        notFound();
    }

    const compiled = await compileMdx(article.body, { filePath: `articles/${slug}.md` });

    return (
        <main className={styles.page}>
            <p className={styles.kicker}>Analysis</p>
            <h1 className={styles.title}>{article.title}</h1>
            {article.subtitle && <p className={styles.subtitle}>{article.subtitle}</p>}
            {article.excerpt && <p className={styles.standfirst}>{article.excerpt}</p>}
            <p className={styles.dateline}>
                <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
            </p>

            <div className={styles.prose}>
                <MDXRemote compiledSource={compiled} components={v2Components} />
            </div>

            <footer className={styles.footer}>
                {article.sources.length > 0 && (
                    <>
                        <h2 className={styles.footerHeading}>Sources</h2>
                        <ol>
                            {article.sources.map((source) => (
                                <li key={source.url}>
                                    <a href={source.url} rel="noopener noreferrer" target="_blank">{source.title}</a>
                                    {source.publisher && ` — ${source.publisher}`}
                                </li>
                            ))}
                        </ol>
                    </>
                )}
                {article.tags.length > 0 && (
                    <ul className={styles.tags}>
                        {article.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                )}
            </footer>
        </main>
    );
}
