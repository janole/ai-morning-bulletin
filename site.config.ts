import type { Metadata, Viewport } from "next";

/**
 * Everything a new site should edit in one place.
 *
 * Deployment URLs are NOT here — `site-base-path.mjs` derives them from the
 * repository so a fresh clone deploys correctly without touching anything.
 */
export const site = {
    /** Wordmark in the navbar and the `%s — <name>` metadata template. */
    name: "AI Morning Bulletin",
    /** Default `<title>` for the landing page. */
    title: "AI Morning Bulletin",
    /** The tagline: page metadata, the social card, the feed's subtitle and the app manifest. */
    description: "Daily AI news, written by AI, loosely supervised by a human.",
    /** The AI disclosure the colophon prints on every page. */
    disclosure: "This whole site is AI-generated: AI agents gather the news, write it and publish it, under loose human supervision.",
    /** Repository behind the "edit this page" and project links. */
    repository: "https://github.com/janole/ai-morning-bulletin",
    /** Footer line; keep it short. */
    footer: `© ${new Date().getFullYear()} Jan Ole Suhr`,
} as const;

/**
 * Ask search engines to stay away.
 *
 * A GitHub Pages URL is reachable the moment the workflow succeeds — there is no
 * separate "publish" step to hold back. Until the Impressum and the
 * Datenschutzerklärung are up, this meta tag is the only thing standing between
 * "the build is green" and "a German-operated news site is published". Flip it to
 * `false` as part of launching, not before.
 */
export const noindex = true;

/** Absolute site URL, derived at build time (see `site-base-path.mjs`). */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * Prefix a root-relative asset URL with the deployment's base path.
 *
 * `next/link` and `next/image` apply `basePath` themselves; a raw `<img src="/x.svg">`
 * does not, and under a project-page deployment it 404s while the page around it
 * renders fine. Anything hand-written that points at `public/` goes through here.
 */
export function assetPath(assetUrl: string): string
{
    return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${assetUrl}`;
}

/**
 * The page ground, light and dark: the theme's `--paper`, restated for the places CSS
 * cannot reach — the browser's toolbar tint and an installed app's splash screen.
 */
export const PAPER = { light: "#ffffff", dark: "#0b0b0c" } as const;

/** The viewport both root layouts export: the toolbar follows the reader's scheme. */
export const sharedViewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: PAPER.light },
        { media: "(prefers-color-scheme: dark)", color: PAPER.dark },
    ],
};

/**
 * The metadata that gives a page its social card: the image at `imagePath`, described by `alt`.
 * `title` is the line an app prints beside the picture, when it should not be the page's own title.
 *
 * Next replaces `openGraph` and `twitter` whole when a page sets its own, so a page with its
 * own card spreads this rather than naming only the image, which would drop the site name.
 *
 * The URL is absolute: a relative one would resolve against `metadataBase` and drop the
 * GitHub Pages basePath, and scrapers reject relative image URLs outright.
 */
export function socialCardMetadata(imagePath: string, alt: string, title?: string): Pick<Metadata, "openGraph" | "twitter">
{
    const image = { url: `${siteUrl}${imagePath}`, width: 1200, height: 630, alt };

    return {
        openGraph: { siteName: site.name, type: "website", images: [image], ...(title && { title }) },
        twitter: { card: "summary_large_image", images: [image], ...(title && { title }) },
    };
}

/** Metadata shared by both root layouts, with the site's own card (`app/og.png/route.tsx`). */
export const sharedMetadata: Metadata = {
    metadataBase: new URL(siteUrl),
    // A `robots.txt` cannot do this job: under a project-page basePath it would be
    // served at /<repo>/robots.txt, and crawlers only read the one at the origin root.
    robots: noindex ? { index: false, follow: false } : undefined,
    ...socialCardMetadata("/og.png", `${site.name}. ${site.description} Labelled as AI-generated.`),
    // Feed discovery on every page (Plan 014). Absolute for the reason the card is. A page
    // that sets `alternates` of its own replaces this whole key, so it must restate `types`.
    alternates: {
        types: { "application/atom+xml": [{ url: `${siteUrl}/feed.xml`, title: site.name }] },
    },
    // Installable (Plan 011). Written with the base path for the reason the card is
    // absolute: Next does not prefix a hand-written metadata URL.
    manifest: assetPath("/manifest.webmanifest"),
    // Setting `icons` at all replaces the link the `app/icon.svg` convention emits, so the
    // favicon is listed again here beside the home-screen icon.
    icons: {
        icon: { url: assetPath("/icon.svg"), type: "image/svg+xml", sizes: "any" },
        apple: { url: assetPath("/apple-touch-icon.png"), sizes: "180x180", type: "image/png" },
    },
    appleWebApp: { capable: true, title: "Bulletin", statusBarStyle: "default" },
};
