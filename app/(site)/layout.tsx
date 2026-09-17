import "../../theme/swiss/tokens.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";

import { sharedMetadata, site } from "../../site.config";
import { fontVariables } from "../../theme/swiss/fonts";
import primitives from "../../theme/swiss/primitives.module.css";

export const metadata: Metadata = {
    ...sharedMetadata,
    title: site.title,
    description: site.description,
};

/**
 * Root layout for the front page — one of three.
 *
 * `(content)` is the docs-themed bulletin and `(article)` is the reading surface; this
 * group is the archive index and nothing else. It stays a bare shell rather than owning a
 * masthead and colophon the way `(article)` does, because it wraps exactly one page: the
 * furniture would have one caller, and a layout with one caller is indirection.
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
                {children}
            </body>
        </html>
    );
}
