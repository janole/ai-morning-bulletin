import "../../theme/swiss/tokens.css";

import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { sharedMetadata, site } from "../../site.config";
import bands from "../../theme/swiss/bands.module.css";
import { fontVariables } from "../../theme/swiss/fonts";
import primitives from "../../theme/swiss/primitives.module.css";

export const metadata: Metadata = {
    ...sharedMetadata,
    title: {
        default: `Articles — ${site.name}`,
        template: `%s — ${site.name}`,
    },
};

/**
 * Root layout for long-form articles — one of three.
 *
 * Next permits one root layout per route group as long as no `app/layout.tsx` exists:
 * `(site)` is the archive index, `(content)` is the docs-themed bulletin, and this one is
 * the reading surface. All three now render the Swiss theme; the separation that remains
 * is which shell wraps it, not which design it uses.
 *
 * The font variables and `data-theme` sit on `<html>` rather than `<body>` so the tokens
 * are in scope for anything a portal renders outside the body subtree, and so the token
 * `--paper` paints the canvas rather than only the body box.
 *
 * The masthead and colophon live here rather than in each page because both pages want
 * the same ones. `primitives.page` is only a measure and a gutter, so wrapping `children`
 * in it imposes nothing else on what a page puts inside.
 */
export default function ArticleLayout({ children }: { children: ReactNode })
{
    return (
        <html className={fontVariables} data-theme="swiss" dir="ltr" lang="en">
            <body className={primitives.body}>
                <main className={primitives.page}>
                    <nav className={bands.masthead}>
                        <Link className={bands.wordmark} href="/">{site.name}</Link>
                        <span className={`${primitives.label} ${bands.mastheadLinks}`}>
                            <Link href="/archive/">Archive</Link>
                            <Link href="/articles/">Articles</Link>
                        </span>
                    </nav>

                    {children}

                    <div className={`${bands.metaLabel} ${bands.colophon}`}>
                        <span>{site.name}</span>
                        <span>{site.footer}</span>
                    </div>
                </main>
            </body>
        </html>
    );
}
