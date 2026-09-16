import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMdx } from "nextra/compile";
import { MDXRemote } from "nextra/mdx-remote";
import type { ReactNode } from "react";

import { site } from "../../../../../site.config";
import { swissComponents } from "../../../../../theme/swiss/blocks";
import primitives from "../../../../../theme/swiss/primitives.module.css";
import prose from "../../../../../theme/swiss/prose.module.css";
import { type Article, formatArticleDate, readArticle, readArticles } from "../../../../(article)/article-source";
import styles from "../../../swiss.module.css";
import { SwissTypePanel } from "../../../swiss-type-panel";

export function generateStaticParams()
{
    return readArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata>
{
    const { slug } = await props.params;
    const article = readArticle(slug);

    return article ? { title: article.title, description: article.excerpt } : {};
}

/** Word count of the raw body — MDX tags are stripped, markdown syntax is not; close enough for a label. */
function countWords(body: string): number
{
    return body.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
}

function Label({ children, className }: { children: ReactNode; className?: string })
{
    return <p className={[primitives.label, primitives.paren, className].filter(Boolean).join(" ")}>{children}</p>;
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
    const words = countWords(article.body);

    return (
        <main className={primitives.page}>
            <nav className={styles.masthead}>
                <Link className={styles.wordmark} href="/">{site.name}</Link>
                <span className={`${primitives.label} ${styles.mastheadLinks}`}>
                    <Link href="/articles/">Articles</Link>
                    <span className={primitives.paren}>Design — Swiss</span>
                    <SwissTypePanel />
                </span>
            </nav>

            <article>
                <header className={styles.header}>
                    <div className={`${primitives.grid} ${styles.meta}`}>
                        <Label className={styles.kicker}>Analysis</Label>
                        <p className={primitives.label}>
                            <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
                        </p>
                        <p className={`${primitives.label} ${styles.metaRight}`}>
                            {words.toLocaleString("en-GB")} words · {Math.max(1, Math.round(words / 220))} min
                        </p>
                    </div>

                    <h1 className={article.title.length > 32 ? `${primitives.title} ${primitives.titleLong}` : primitives.title}>{article.title}</h1>
                    <hr className={`${primitives.ruleStrong} ${styles.headerRule}`} />

                    {article.subtitle && (
                        <div className={`${primitives.grid} ${styles.dek}`}>
                            <Label>Argument</Label>
                            <p className={primitives.subtitle}>{article.subtitle}</p>
                        </div>
                    )}

                    <div className={`${primitives.grid} ${styles.standfirst}`}>
                        <div>
                            {article.excerpt && <Label>Standfirst</Label>}
                            <p className={primitives.micro}>Written by an AI agent, reviewed before publication.</p>
                        </div>
                        {article.excerpt && <p className={styles.excerpt}>{article.excerpt}</p>}
                    </div>
                </header>

                <div className={`${primitives.grid} ${prose.prose}`}>
                    <MDXRemote compiledSource={compiled} components={swissComponents} />
                </div>

                <footer className={styles.footer}>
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

            <div className={`${primitives.label} ${styles.colophon}`}>
                <span>{site.name}</span>
                <span>{site.footer}</span>
            </div>
        </main>
    );
}
