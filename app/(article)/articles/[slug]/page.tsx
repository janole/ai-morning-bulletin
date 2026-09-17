import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { compileMdx } from "nextra/compile";
import { MDXRemote } from "nextra/mdx-remote";
import type { ReactNode } from "react";

import bands from "../../../../theme/swiss/bands.module.css";
import { swissComponents } from "../../../../theme/swiss/blocks";
import primitives from "../../../../theme/swiss/primitives.module.css";
import { Prose } from "../../../../theme/swiss/prose";
import styles from "../../../furniture.module.css";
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

/** Word count of the raw body — MDX tags are stripped, markdown syntax is not; close enough for a label. */
function countWords(body: string): number
{
    return body.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
}

function Label({ children, className }: { children: ReactNode; className?: string })
{
    return <p className={[bands.metaLabel, className].filter(Boolean).join(" ")}>{children}</p>;
}

function Sources({ sources }: { sources: Article["sources"] })
{
    return (
        <section className={`${primitives.grid} ${styles.sources}`}>
            <Label>Sources</Label>
            <ol className={styles.sourceList}>
                {sources.map((source) => (
                    <li className={styles.source} key={source.url}>
                        <span className={styles.sourceTitle}>
                            <a href={source.url} rel="noopener noreferrer" target="_blank">{source.title}</a>
                        </span>
                        <span className={styles.sourcePublisher}>{source.publisher}</span>
                        <span className={styles.sourceDate}>{source.date}</span>
                    </li>
                ))}
            </ol>
        </section>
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
    const words = countWords(article.body);

    return (
        // Pagefind indexes only pages carrying this attribute, and the docs theme puts
        // it on bulletins; without it here an article is invisible to the site search.
        // It sits on `<article>` so the masthead and colophon the layout wraps this in
        // stay out of the index.
        <article data-pagefind-body>
            <header>
                <div className={`${primitives.grid} ${bands.meta}`}>
                    <Label className={bands.kicker}>Analysis</Label>
                    <p className={bands.metaLabel}>
                        <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
                    </p>
                    <p className={`${bands.metaLabel} ${bands.metaRight}`}>
                        {words.toLocaleString("en-GB")} words · {Math.max(1, Math.round(words / 220))} min
                    </p>
                </div>

                <h1 className={article.title.length > 32 ? `${primitives.title} ${primitives.titleLong}` : primitives.title}>{article.title}</h1>
                <hr className={bands.headerRule} />

                {article.subtitle && (
                    <div className={`${primitives.grid} ${bands.dek}`}>
                        <Label>Argument</Label>
                        <p className={primitives.subtitle}>{article.subtitle}</p>
                    </div>
                )}

                <div className={`${primitives.grid} ${bands.standfirst}`}>
                    <div>
                        {article.excerpt && <Label>Standfirst</Label>}
                        <p className={primitives.micro}>Written by an AI agent, reviewed before publication.</p>
                    </div>
                    {article.excerpt && <p className={bands.excerpt}>{article.excerpt}</p>}
                </div>
            </header>

            <Prose>
                <MDXRemote compiledSource={compiled} components={swissComponents} />
            </Prose>

            <footer className={bands.footer}>
                {article.sources.length > 0 && <Sources sources={article.sources} />}
                {article.tags.length > 0 && (
                    <section className={`${primitives.grid} ${styles.tags}`}>
                        <Label>Tags</Label>
                        <ul className={`${primitives.label} ${styles.tagList}`}>
                            {article.tags.map((tag) => <li className={styles.tag} key={tag}>{tag}</li>)}
                        </ul>
                    </section>
                )}
            </footer>
        </article>
    );
}
