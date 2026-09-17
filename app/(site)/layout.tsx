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
    // A template, so a page in this group sets a bare `title` and still gets the site name
    // in the browser. That matters twice over: NEXTRA'S PAGE MAP LABELS THE SIDEBAR ENTRY
    // WITH THE RAW `metadata.title`, and the page map spans the whole `app/` tree, so
    // `/archive/` is listed on every bulletin. Without the template it would have to spell
    // out the site name and the sidebar would read "Archive — AI Morning Bulletin".
    title: { default: site.title, template: `%s — ${site.name}` },
    description: site.description,
};

/**
 * Root layout for the front page and the archive — one of three.
 *
 * `(content)` is the docs-themed bulletin and `(article)` is the reading surface; this
 * group is the front page and the bulletin archive. It used to be a bare shell, on the
 * argument that it wrapped exactly one page and that furniture with one caller is
 * indirection. The archive is the second caller, so the masthead and colophon moved here —
 * which is the same place `(article)` keeps its own, for the same reason.
 *
 * The font variables and `data-theme` sit on `<html>` rather than `<body>` so the tokens
 * are in scope for anything a portal renders outside the body subtree, and so the token
 * `--paper` paints the canvas rather than only the body box.
 */
export default function SiteLayout({ children }: { children: ReactNode })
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
