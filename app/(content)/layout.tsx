import "nextra-theme-docs/style.css";
import "../../theme/swiss/tokens.css";
import "./docs-shell.css";

import type { Metadata } from "next";
import Link from "next/link";
import { Head, Search } from "nextra/components";
import { getPageMap } from "nextra/page-map";
import { Footer, Layout, Navbar, ThemeSwitch } from "nextra-theme-docs";
import type { ReactNode } from "react";

import { sharedMetadata, site } from "../../site.config";
import bands from "../../theme/swiss/bands.module.css";
import { fontVariables } from "../../theme/swiss/fonts";
import primitives from "../../theme/swiss/primitives.module.css";
import { slimPageMap } from "./slim-page-map";

const HIDDEN_ROUTES = ["/models", "/articles", "/stories"];

export const metadata: Metadata = {
    ...sharedMetadata,
    title: {
        default: site.name,
        template: `%s — ${site.name}`,
    },
    description: site.description,
};

/**
 * Root layout for the bulletin pages.
 *
 * The archive index has its OWN root layout in `app/(site)` — Next allows one per
 * route group as long as no `app/layout.tsx` exists — which is what keeps the index
 * free of the docs theme's stylesheet.
 *
 * `nextra-theme-docs` is a documentation theme carrying a daily publication, so the
 * furniture below is turned off where a docs affordance answers a question this site
 * does not ask. What stays is the shell — TOC, search, prev/next; the reading surface
 * inside it is Swiss (see `mdx-components.tsx`).
 *
 * `data-theme="swiss"` scopes the token layer to everything inside the shell. It sits on
 * `<html>` so that the root element can read `--paper`: the shell paints the canvas from
 * its own background variable, and the canvas is what shows through an overscroll. The
 * scheme rules in `docs-shell.css` — which are what make one theme switch move both
 * palettes — then match it as a compound selector rather than a descendant one.
 *
 * `primitives.body` is the same class the article's layout puts on its body, and is what
 * actually makes the two surfaces one publication: the ground, the ink and the text face
 * come from the theme rather than from `nextra-theme-docs`.
 */
export default async function ContentLayout({ children }: { children: ReactNode })
{
    // `/models/` and `/stories/` stay out of the bulletin's navigation until they are
    // announced, and `/articles/` since Plan 011 hid it: every route in `app/` lands in this page map, and
    // from there in every bulletin page.
    //
    // `slimPageMap` keeps only the frontmatter the theme reads: the page map is serialized
    // into every page, and each edition's `coverage` and `finds` made that 2.6 MB a page.
    const pageMap = slimPageMap((await getPageMap()).filter((item) => !("route" in item && HIDDEN_ROUTES.some((route) => item.route.startsWith(route)))));

    // The theme validates these as URLs: an empty `site.repository` fails the build
    // with a digest-only "error in the Server Components render".
    const repository = site.repository || undefined;

    return (
        <html lang="en" dir="ltr" className={fontVariables} data-theme="swiss" suppressHydrationWarning>
            <Head />
            <body className={primitives.body}>
                <Layout
                    // The theme switch normally lives in the sidebar's footer, and
                    // `content/_meta.js` hides the sidebar on every bulletin — so the
                    // only reader-facing control the design has would go with it.
                    navbar={(
                        <Navbar logo={<span className={bands.wordmark}>{site.name}</span>} projectLink={repository}>
                            {/* The wordmark links home, which reaches neither of these
                                without a stop on the way.

                                The same wrapper and the same classes as `app/masthead.tsx`,
                                so the two headers differ in shell and not in design — they
                                were a size and a weight apart while each stated its own
                                type. Wrapping is what `bands.mastheadLinks` needs, since it
                                styles its anchors as descendants; the wrapper is one flex
                                child and the shell still lays out its own navbar.

                                `data-nav-links` and `data-nav-link` are what `docs-shell.css`
                                reaches them by, for the same reason as the colophon: the
                                class is hashed and a global stylesheet cannot name it. */}
                            <span className={`${bands.metaLabel} ${bands.mastheadLinks}`} data-nav-links="">
                                <Link data-nav-link="" href="/archive/">Archive</Link>
                                <Link data-nav-link="" href="/finds/">Finds</Link>
                            </span>
                            <ThemeSwitch lite />
                        </Navbar>
                    )}
                    pageMap={pageMap}
                    search={<Search placeholder="Search bulletins…" />}
                    // Both point somewhere misleading: `content/*.mdx` is generated by
                    // `pnpm run import`, so a reader's edit would be silently discarded,
                    // and there is no feedback channel behind the feedback link.
                    editLink={null}
                    feedback={{ content: null }}
                    // The article's colophon, which is a band rather than a line of small
                    // print: the publication's name against its notice. `data-colophon`
                    // is what `docs-shell.css` matches on — the class is hashed, so a
                    // global stylesheet cannot name it.
                    footer={(
                        <Footer>
                            <div className={`${bands.metaLabel} ${bands.colophon}`} data-colophon="">
                                <span>{site.name}</span>
                                <span>{site.footer}</span>
                            </div>
                        </Footer>
                    )}
                >
                    {children}
                </Layout>
            </body>
        </html>
    );
}
