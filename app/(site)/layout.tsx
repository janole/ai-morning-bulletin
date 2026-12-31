import "../../theme/swiss/tokens.css";
import "./story-look.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { sharedMetadata, sharedViewport, site } from "../../site.config";
import { fontVariables } from "../../theme/swiss/fonts";
import primitives from "../../theme/swiss/primitives.module.css";
import { Colophon } from "../colophon";
import { Masthead } from "../masthead";
import { ScrollKeeper } from "../scroll-keeper";
import { DEFAULT_LOOK } from "./story-look-default";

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
 * Root layout for the front page, the editions and every listing.
 *
 * The only one since the articles' `(article)` group was retired. The bulletins had their
 * own, `nextra-theme-docs`' docs shell, until Plan 011 brought them here; they now share the
 * masthead and colophon with the front page and the archive, which is the point of moving
 * them. There is still no `app/layout.tsx`, so a design competition can add a group with a
 * root layout of its own.
 *
 * The font variables and `data-theme` sit on `<html>` rather than `<body>` so the tokens
 * are in scope for anything a portal renders outside the body subtree, and so the token
 * `--paper` paints the canvas rather than only the body box.
 *
 * `data-story-look` is the default design; `suppressHydrationWarning` is for `story-look.tsx`,
 * which changes it to the reader's own choice before React hydrates. It covers this element's
 * attributes only.
 */
export default function SiteLayout({ children }: { children: ReactNode })
{
    return (
        <html className={fontVariables} data-story-look={DEFAULT_LOOK} data-theme="swiss" dir="ltr" lang="en" suppressHydrationWarning>
            <body className={primitives.body}>
                <main className={primitives.page}>
                    <Masthead />

                    {children}

                    <Colophon />
                </main>
                <ScrollKeeper />
            </body>
        </html>
    );
}
