import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { sharedMetadata, site } from "../../site.config";
import styles from "./article.module.css";

export const metadata: Metadata = {
    ...sharedMetadata,
    title: {
        default: `Articles — ${site.name}`,
        template: `%s — ${site.name}`,
    },
};

/**
 * Root layout for long-form articles — the third of three.
 *
 * Next permits one root layout per route group as long as no `app/layout.tsx`
 * exists: `(site)` is the archive index, `(content)` is the docs-themed bulletin,
 * and this one is the reading surface. It deliberately imports neither of their
 * stylesheets, which is what lets the article look like an article.
 */
export default function ArticleLayout({ children }: { children: ReactNode })
{
    return (
        <html lang="en" dir="ltr">
            <body className={styles.body}>
                <header className={styles.masthead}>
                    <Link href="/">{site.name}</Link>
                    <span className={styles.mastheadMuted}>Articles</span>
                </header>
                {children}
            </body>
        </html>
    );
}
