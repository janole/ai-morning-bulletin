import nextra from "nextra";

import { resolveBasePath, resolveSiteUrl } from "./site-base-path.mjs";

const withNextra = nextra({
    defaultShowCopyCode: true,
});

export default withNextra({
    reactStrictMode: true,
    // Pin the workspace root: Next walks up to the outermost lockfile it can find,
    // so a stray package-lock.json in a parent directory (or $HOME) would otherwise
    // reroot module resolution and the dev file watcher outside the project.
    turbopack: { root: import.meta.dirname },
    // GitHub Pages is a static host: no server, no image optimizer, and directory
    // URLs only resolve when each route is emitted as its own index.html.
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
    basePath: resolveBasePath(),
    env: {
        NEXT_PUBLIC_SITE_URL: resolveSiteUrl(),
        NEXT_PUBLIC_BASE_PATH: resolveBasePath(),
    },
});
