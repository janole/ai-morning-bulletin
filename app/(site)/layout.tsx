import "../../theme/swiss/tokens.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { sharedMetadata, sharedViewport, site } from "../../site.config";
import bands from "../../theme/swiss/bands.module.css";
import { fontVariables } from "../../theme/swiss/fonts";
import primitives from "../../theme/swiss/primitives.module.css";
import { Masthead } from "../masthead";

/** The toolbar tint, per scheme; see `sharedViewport`. */
export const viewport: Viewport = sharedViewport;

export const metadata: Metadata = {
    ...sharedMetadata,
    // A template, so a page in this group sets a bare `title` and still gets the site name
    // in the browser. An edition opts out with an absolute title, which already names it.
    title: { default: site.title, template: `%s — ${site.name}` },
    description: site.description,
};

/**
 * Root layout for the front page, the editions and every listing — one of two.
 *
 * `(article)` is the other. The bulletins had a third, `nextra-theme-docs`' docs shell,
 * until Plan 011 brought them here; they now share the masthead and colophon with the
 * front page and the archive, which is the point of moving them.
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
                    <Masthead />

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
