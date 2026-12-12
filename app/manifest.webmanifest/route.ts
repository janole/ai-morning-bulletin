import { assetPath, PAPER, site } from "../../site.config";

export const dynamic = "force-static";

/**
 * The web app manifest, which is what makes the site installable: "Add to Home Screen" on
 * a phone, "Install" in a desktop browser (Plan 011, `responsive-surface`).
 *
 * A route handler at a literal filename for the reason `og.png` is one: the
 * `app/manifest.ts` convention is a root-layout feature and this app has two root layouts
 * and no `app/layout.tsx`. Every URL in it is written out with the base path, because a
 * manifest's relative URLs resolve against the manifest and `start_url` must sit inside
 * `scope` under a project-page deployment.
 *
 * There is no service worker, on purpose; see `docs/pwa.md`.
 */
export function GET()
{
    const root = assetPath("/");

    return Response.json(
        {
            id: root,
            name: site.name,
            short_name: "Bulletin",
            description: site.description,
            start_url: root,
            scope: root,
            display: "standalone",
            background_color: PAPER.light,
            theme_color: PAPER.light,
            icons: [
                { src: assetPath("/icon-192.png"), sizes: "192x192", type: "image/png", purpose: "any" },
                { src: assetPath("/icon-512.png"), sizes: "512x512", type: "image/png", purpose: "any" },
                { src: assetPath("/icon-maskable.png"), sizes: "512x512", type: "image/png", purpose: "maskable" },
            ],
        },
        { headers: { "Content-Type": "application/manifest+json" } },
    );
}
