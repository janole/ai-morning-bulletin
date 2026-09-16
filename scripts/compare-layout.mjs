#!/usr/bin/env node
/**
 * Compare what two static exports actually *render*, box by box.
 *
 * Run: node scripts/compare-layout.mjs <baseline-out> <current-out>
 *      then open the URL it prints.
 *
 * The companion to `compare-css.mjs`, and the one that catches what that cannot.
 * Declaration-level equality says the same rules were shipped; it says nothing about
 * whether they still *match* anything. Moving `.ruleStrong` into the theme left
 * `.header .ruleStrong` behind in the surface, where it compiled to a pair of classes
 * that no element carries any more: the declaration was still in the bundle, still
 * counted, and the rule under the headline silently lost its 44px of air.
 *
 * So this compares the result instead. Both exports are served from one origin — which
 * is the whole trick, because same-origin iframes let one page read the other's computed
 * styles — and every element under `<body>` is reduced to its geometry plus the handful
 * of properties a theme refactor can plausibly break. Two builds of the same source
 * should differ in nothing.
 *
 * Nothing is copied: `/_next/*` is resolved from whichever export has the file, and
 * chunk names are content-hashed, so the two builds' assets cannot collide.
 *
 * `<head>` is skipped deliberately. A refactor that splits one stylesheet into two adds
 * a `<link>`, which is a real and harmless difference that would otherwise offset every
 * index and drown the report.
 *
 * Two expected reports that are not regressions:
 *
 * - Every bulletin route differs when the baseline came from a `git worktree` checkout:
 *   Nextra's git-derived "Last updated on ..." line renders empty there. Build the
 *   baseline from the same checkout instead, or scope the run with `--routes=`.
 * - Every bulletin route reports VOID in dark, because nextra-theme-docs drives its
 *   scheme from its own `class="dark"` toggle rather than this site's `data-scheme`.
 *   Pass `--schemes=light` when the run is aimed at those routes.
 */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const MIME = {
    ".css": "text/css",
    ".html": "text/html; charset=utf-8",
    ".jpg": "image/jpeg",
    ".js": "text/javascript",
    ".json": "application/json",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".txt": "text/plain; charset=utf-8",
    ".webp": "image/webp",
    ".woff2": "font/woff2",
    ".xml": "application/xml",
};

/** Route paths (`/`, `/design/swiss/`) for every `index.html` under an export directory. */
function routesOf(outDir)
{
    const routes = [];

    const walk = (dir) =>
    {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true }))
        {
            const full = path.join(dir, entry.name);

            if (entry.isDirectory())
            {
                if (entry.name !== "_next" && entry.name !== "_pagefind") walk(full);
            }
            else if (entry.name === "index.html")
            {
                routes.push(`/${path.relative(outDir, dir).split(path.sep).join("/")}/`.replace("//", "/"));
            }
        }
    };

    walk(outDir);

    return routes.sort();
}

/** Resolve a request path to a file, preferring `dir` and falling back to the other export. */
function resolveFile(urlPath, dir, fallbackDir)
{
    const rel = decodeURIComponent(urlPath).replace(/^\/+/, "");
    const candidates = [path.join(dir, rel), path.join(fallbackDir, rel)];

    for (const base of candidates)
    {
        const file = base.endsWith("/") || !path.extname(base) ? path.join(base, "index.html") : base;

        if (fs.existsSync(file) && fs.statSync(file).isFile()) return file;
    }

    return null;
}

const [baselineDir, currentDir, ...rest] = process.argv.slice(2);

if (!baselineDir || !currentDir)
{
    console.error("usage: node scripts/compare-layout.mjs <baseline-out> <current-out>");
    process.exit(2);
}

const flag = (name, fallback) => rest.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3) ?? fallback;
const port = Number(flag("port", "4100"));
const only = flag("routes", "");

// Either side of both breakpoints (44rem and 64rem), since a grid that collapses its
// named lines is exactly the kind of thing one desktop-width pass cannot see.
const widths = flag("widths", "390,900,1280").split(",").map(Number);
const schemes = flag("schemes", "light,dark").split(",");
const baselineRoutes = routesOf(baselineDir);
const shared = baselineRoutes
    .filter((route) => routesOf(currentDir).includes(route))
    .filter((route) => !only || only.split(",").some((prefix) => route.startsWith(prefix)));

/**
 * The comparison page. Runs in the browser because only a browser can lay a page out;
 * the report is written into the DOM and mirrored into `document.title` so an automated
 * caller can read the verdict without scraping.
 */
const PAGE = `<!doctype html>
<meta charset="utf-8">
<title>comparing…</title>
<style>
    body { font: 13px/1.5 ui-monospace, monospace; margin: 2rem; max-width: 100ch; }
    .ok { color: #157f3b; }
    .bad { color: #c02717; }
    pre { background: #f6f6f6; padding: .75rem; overflow-x: auto; white-space: pre-wrap; }
    iframe { position: absolute; left: -9999px; width: 1280px; height: 900px; border: 0; }
</style>
<h1>Layout comparison</h1>
<div id="out">running…</div>
<script>
const ROUTES = ${JSON.stringify(shared)};
const WIDTHS = ${JSON.stringify(widths)};
const SCHEMES = ${JSON.stringify(schemes)};

const settle = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// The scheme is forced through the site's own overrides rather than prefers-color-scheme,
// which a page cannot set for an iframe it owns. Both are written because the site has two
// switches: the Swiss token layer reads data-scheme, and the bulletins are inside a shell
// whose next-themes writes a light/dark class — and the class wins, so setting only
// data-scheme leaves 70 of 82 routes unsweepable in dark. It is applied after load
// resolves, not inside onload: set during hydration it does not stick, and the whole sweep
// then silently re-runs the light palette twice.
const load = async (src, width, scheme) =>
{
    const frame = await new Promise((resolve, reject) =>
    {
        const el = document.createElement("iframe");
        el.style.width = width + "px";
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error(src));
        el.src = src;
        document.body.appendChild(el);
    });

    await settle(250);

    const root = frame.contentDocument.documentElement;

    root.dataset.scheme = scheme;
    root.classList.remove("light", "dark");
    root.classList.add(scheme);
    await settle(250);

    return frame;
};

/** What the browser actually resolved, so a scheme that failed to apply cannot pass quietly. */
const observedScheme = (frame) => frame.contentWindow.getComputedStyle(frame.contentDocument.body).colorScheme;

// Geometry plus the properties a theme refactor can plausibly change. Anything a
// browser reports as a used value belongs here; anything authored does not.
const signature = (doc) => [...doc.body.querySelectorAll("*")]
    .filter((el) => !/^(SCRIPT|STYLE|LINK|META|TITLE|NOSCRIPT)$/.test(el.tagName))
    .map((el) =>
    {
        const rect = el.getBoundingClientRect();
        const style = getComputedStyle(el);

        return [
            el.tagName,
            Math.round(rect.top), Math.round(rect.left), Math.round(rect.width), Math.round(rect.height),
            style.fontSize, style.fontWeight, style.fontFamily.split(",")[0], style.letterSpacing, style.lineHeight,
            style.color, style.backgroundColor, style.borderTopWidth, style.borderTopColor,
            style.margin, style.padding, style.textTransform,
        ].join(" | ");
    });

(async () =>
{
    const out = document.getElementById("out");
    let differing = 0;
    out.textContent = "";

    let cases = 0;

    for (const route of ROUTES)
    {
        for (const width of WIDTHS)
        {
            for (const scheme of SCHEMES)
            {
                let label = route + "  " + width + "px " + scheme;
                const [before, after] = await Promise.all([
                    load("/before" + route, width, scheme),
                    load("/after" + route, width, scheme),
                ]);
                const a = signature(before.contentDocument);
                const b = signature(after.contentDocument);
                const diffs = [];

                cases += 1;

                const resolved = observedScheme(before);

                // A surface with no color-scheme of its own renders the same either way, so
                // the later passes would be duplicates dressed up as coverage. It is still
                // compared once, at the first scheme.
                if (resolved === "normal" && scheme !== SCHEMES[0])
                {
                    before.remove();
                    after.remove();
                    cases -= 1;
                    continue;
                }

                if (resolved === "normal") label = route + "  " + width + "px (no color-scheme)";

                // A scheme that failed to apply would compare two identical light renders and
                // report a pass, which is worse than not testing it at all.
                if (resolved !== "normal" && (!resolved.includes(scheme) || !observedScheme(after).includes(scheme)))
                {
                    const warn = document.createElement("p");
                    warn.className = "bad";
                    warn.textContent = "VOID  " + label + "  scheme did not apply (resolved to \\"" + resolved + "\\") — result is meaningless";
                    out.appendChild(warn);
                    differing += 1;
                    before.remove();
                    after.remove();
                    continue;
                }

                for (let i = 0; i < Math.max(a.length, b.length); i += 1)
                {
                    if (a[i] !== b[i]) diffs.push("  - " + (a[i] ?? "(absent)") + "\\n  + " + (b[i] ?? "(absent)"));
                }

                const heading = document.createElement("p");
                heading.className = diffs.length ? "bad" : "ok";
                heading.textContent = (diffs.length ? "DIFF  " : "  ok  ") + label + "  " + a.length + " vs " + b.length + " elements, " + diffs.length + " differing";
                out.appendChild(heading);

                if (diffs.length)
                {
                    differing += 1;
                    const detail = document.createElement("pre");
                    detail.textContent = diffs.slice(0, 20).join("\\n") + (diffs.length > 20 ? "\\n… " + (diffs.length - 20) + " more" : "");
                    out.appendChild(detail);
                }

                before.remove();
                after.remove();
            }
        }
    }

    const verdict = (cases - differing) + "/" + cases + " cases identical (" + ROUTES.length + " routes × " + WIDTHS.length + " widths × " + SCHEMES.length + " schemes)";
    document.title = differing ? "FAIL " + verdict : "PASS " + verdict;
    const summary = document.createElement("h2");
    summary.className = differing ? "bad" : "ok";
    summary.textContent = document.title;
    out.appendChild(summary);
})();
</script>`;

http.createServer((req, res) =>
{
    const urlPath = new URL(req.url, "http://localhost").pathname;

    if (urlPath === "/" || urlPath === "/compare")
    {
        res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
        res.end(PAGE);
        return;
    }

    const side = urlPath.startsWith("/before/") ? baselineDir : urlPath.startsWith("/after/") ? currentDir : null;
    const rest_ = side ? urlPath.replace(/^\/(before|after)/, "") : urlPath;
    const file = resolveFile(rest_, side ?? baselineDir, side === currentDir ? baselineDir : currentDir);

    if (!file)
    {
        res.writeHead(404).end("not found");
        return;
    }

    res.writeHead(200, { "content-type": MIME[path.extname(file)] ?? "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
}).listen(port, () =>
{
    console.log(`comparing ${shared.length} route(s) × ${widths.length} width(s) × ${schemes.length} scheme(s)`);
    console.log(`open http://localhost:${port}/compare`);
    console.log("the page title reads PASS or FAIL when it finishes; ctrl-c to stop");
});
