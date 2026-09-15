import { notFound } from "next/navigation";
import { compileMdx } from "nextra/compile";
import { MDXRemote } from "nextra/mdx-remote";

import { formatArticleDate, readArticle, readArticles } from "../../../../(article)/article-source";
import styles from "../../../swiss.module.css";
import { swissComponents } from "../../../swiss-blocks";

export function generateStaticParams()
{
    return readArticles().map((article) => ({ slug: article.slug }));
}

/** The same article as `/articles/<slug>`, rendered by the Swiss variant. */
export default async function SwissArticlePage(props: { params: Promise<{ slug: string }> })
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
            <p className={styles.label}>Analysis</p>
            <h1 className={styles.title}>{article.title}</h1>
            {article.subtitle && <p className={styles.subtitle}>{article.subtitle}</p>}
            <hr className={styles.rule} />
            <p className={styles.label}>
                <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
            </p>
            {article.excerpt && <p className={styles.subtitle}>{article.excerpt}</p>}
            <hr className={styles.rule} />

            <div className={styles.prose}>
                <MDXRemote compiledSource={compiled} components={swissComponents} />
            </div>

            <hr className={styles.rule} />
            <footer>
                {article.sources.length > 0 && (
                    <>
                        <p className={styles.label}>Sources</p>
                        <ol>
                            {article.sources.map((source) => (
                                <li key={source.url}>
                                    <a href={source.url} rel="noopener noreferrer" target="_blank">{source.title}</a>
                                </li>
                            ))}
                        </ol>
                    </>
                )}
                {article.tags.length > 0 && <p className={styles.label}>{article.tags.join(" · ")}</p>}
            </footer>
        </main>
    );
}
