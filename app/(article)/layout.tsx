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
    title: {
        default: `Articles — ${site.name}`,
        template: `%s — ${site.name}`,
    },
};

/**
 * Root layout for long-form articles — one of two.
 *
 * Next permits one root layout per route group as long as no `app/layout.tsx` exists:
 * `(site)` holds the front page, the editions and the listings, and this one is the
 * long-form reading surface. Both render the Swiss theme in the same masthead and
 * colophon; the separation is what lets the two be redesigned one at a time.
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
