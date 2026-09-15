import type { Metadata } from "next";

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
    description: "A daily, machine-written digest of what happened in AI.",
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
 * Metadata shared by both root layouts.
 *
 * The card is drawn at build time by `app/og.png/route.tsx` and referenced by an
 * absolute URL: a relative one would resolve against `metadataBase` and drop the
 * GitHub Pages basePath, and scrapers reject relative image URLs outright.
 */
export const sharedMetadata: Metadata = {
    metadataBase: new URL(siteUrl),
    // A `robots.txt` cannot do this job: under a project-page basePath it would be
    // served at /<repo>/robots.txt, and crawlers only read the one at the origin root.
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: {
        siteName: site.name,
        type: "website",
        images: [{ url: `${siteUrl}/og.png`, width: 1200, height: 630 }],
    },
    twitter: {
        card: "summary_large_image",
        images: [`${siteUrl}/og.png`],
    },
};
