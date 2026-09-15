import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { compileMdx } from "nextra/compile";
import { MDXRemote } from "nextra/mdx-remote";

import styles from "../../article.module.css";
import { articleComponents } from "../../article-blocks";
import { type Article, formatArticleDate, readArticle, readArticles } from "../../article-source";

/** Every article is a build-time page; the site is a static export. */
export function generateStaticParams()
{
    return readArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata>
{
    const { slug } = await props.params;
    const article = readArticle(slug);

    if (!article)
    {
        return {};
    }

    return {
        title: article.title,
        description: article.excerpt,
        openGraph: { title: article.title, description: article.excerpt, type: "article" },
    };
}

function Sources({ sources }: { sources: Article["sources"] })
{
    return (
        <>
            <h2 className={styles.footerHeading}>Sources</h2>
            <ol className={styles.sources}>
                {sources.map((source) => (
                    <li key={source.url}>
                        <a href={source.url} rel="noopener noreferrer" target="_blank">{source.title}</a>
                        {(source.publisher || source.date) && (
                            <span className={styles.sourceMeta}>
                                {" — "}
                                {[source.publisher, source.date].filter(Boolean).join(", ")}
                            </span>
                        )}
                    </li>
                ))}
            </ol>
        </>
    );
}

/** One article: header, body, then the apparatus that makes it citable. */
export default async function ArticlePage(props: { params: Promise<{ slug: string }> })
{
    const { slug } = await props.params;
    const article = readArticle(slug);

    if (!article)
    {
        notFound();
    }

    const compiled = await compileMdx(article.body, { filePath: `articles/${slug}.md` });

    return (
        // Pagefind indexes only pages carrying this attribute, and the docs theme puts
        // it on bulletins; without it here an article is invisible to the site search.
        <article data-pagefind-body>
            <header className={styles.header}>
                <p className={styles.kicker}>Analysis</p>
                <h1 className={styles.title}>{article.title}</h1>
                {article.subtitle && <p className={styles.subtitle}>{article.subtitle}</p>}
                {article.excerpt && <p className={styles.standfirst}>{article.excerpt}</p>}
                <div className={styles.dateline}>
                    <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
                    <span>Written by an AI agent, reviewed before publication</span>
                </div>
            </header>

            <div className={styles.prose}>
                <MDXRemote compiledSource={compiled} components={articleComponents} />
            </div>

            <footer className={styles.footer}>
                {article.sources.length > 0 && (
                    <div className={styles.footerSection}>
                        <Sources sources={article.sources} />
                    </div>
                )}
                {article.tags.length > 0 && (
                    <div className={styles.footerSection}>
                        <h2 className={styles.footerHeading}>Tags</h2>
                        <ul className={styles.tags}>
                            {article.tags.map((tag) => <li className={styles.tag} key={tag}>{tag}</li>)}
                        </ul>
                    </div>
                )}
            </footer>
        </article>
    );
}
