import Link from "next/link";

import { readArticles } from "../../(article)/article-source";
import styles from "../landing.module.css";

/**
 * Index of article design variants.
 *
 * Every variant renders the same articles from the same data, so the only difference
 * between two links here is the design — which is the point: this page exists to put
 * them one click apart while a direction is being chosen.
 */
const VARIANTS = [
    { id: "broadsheet", name: "Broadsheet", href: (slug: string) => `/articles/${slug}/`, note: "Shipped. Light paper, serif body, newspaper hierarchy." },
    { id: "swiss", name: "Swiss", href: (slug: string) => `/design/swiss/${slug}/`, note: "Oversized grotesk on white, hairline rules, asymmetric grid." },
    { id: "v2", name: "Variant 2", href: (slug: string) => `/design/v2/${slug}/`, note: "Unstyled canvas awaiting a design." },
];

export default function DesignIndexPage()
{
    const articles = readArticles();

    return (
        <main className={styles.page}>
            <header className={styles.hero}>
                <p className={styles.eyebrow}>Internal · Not linked from the site</p>
                <h1 className={styles.title}>Design variants</h1>
                <p className={styles.lead}>The same articles, rendered by each candidate design.</p>
            </header>

            {VARIANTS.map((variant) => (
                <section className={styles.section} key={variant.id}>
                    <h2 className={styles.sectionHeading}>
                        {variant.name} <span className={styles.count}>{variant.note}</span>
                    </h2>
                    <ol className={styles.list}>
                        {articles.map((article) => (
                            <li className={styles.item} key={article.slug}>
                                <Link className={styles.headline} href={variant.href(article.slug)}>
                                    {article.title}
                                </Link>
                            </li>
                        ))}
                    </ol>
                </section>
            ))}
        </main>
    );
}
