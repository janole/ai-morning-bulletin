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
 * The one thing the server does change is every page's `<head>`: it injects storage of
 * the frame's own (see `ISOLATE`), so the deck's seen marks and row position cannot pass
 * from one side to the other. On a phone-width deck the sweep also waits for the row's
 * timed seen mark before it measures (see `dwell`).
 *
 * `<head>` is skipped deliberately. A refactor that splits one stylesheet into two adds
 * a `<link>`, which is a real and harmless difference that would otherwise offset every
 * index and drown the report.
 *
 * Two expected reports that are not regressions, both only against a baseline built
 * before the bulletins left `nextra-theme-docs` (Plan 011, `new-shell`):
 *
 * - Every bulletin route differs when the baseline came from a `git worktree` checkout:
 *   Nextra's git-derived "Last updated on ..." line renders empty there. Build the
 *   baseline from the same checkout instead, or scope the run with `--routes=`.
 * - Every bulletin route reports VOID in dark, because nextra-theme-docs drives its
 *   scheme from its own `class="dark"` toggle rather than this site's `data-scheme`.
 *   Pass `--schemes=light` when the run is aimed at those routes.
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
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

/**
 * Gives each frame a localStorage and sessionStorage of its own, empty, before any of the
 * page's scripts run. Served at the top of every compared page's `<head>`, which the
 * signature skips.
 *
 * Both exports share one origin, which is the whole trick, so they also share its storage.
 * The deck keeps its seen marks in localStorage and the phone row's position in
 * sessionStorage, and a write in one frame is a `storage` event in every other. That leaks
 * state from the baseline into the build it is judged against, and from one case into the
 * next, so a frame measured an instant later can render another reader's morning. A
 * frame with storage of its own always renders a first visit.
 */
const ISOLATE = "<script>(function(){function mem(){var m=new Map();return{get length(){return m.size},"
    + "key:function(i){var k=Array.from(m.keys())[i];return k===undefined?null:k},"
    + "getItem:function(k){k=String(k);return m.has(k)?m.get(k):null},"
    + "setItem:function(k,v){m.set(String(k),String(v))},removeItem:function(k){m.delete(String(k))},"
    + "clear:function(){m.clear()}}}"
    + "[\"localStorage\",\"sessionStorage\"].forEach(function(n){Object.defineProperty(window,n,{configurable:true,value:mem()})})})();</script>";

/** Route paths (`/`, `/articles/`) for every `index.html` under an export directory. */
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

// One width in each band the site's three breakpoints cut (44rem, 64rem and 80rem), since a
// grid that collapses its named lines is exactly the kind of thing one desktop-width pass
// cannot see. 1180 is the band 80rem opened, the 3-column deck and the sticky story rail
// without the widest deck's extra room: the sweep went without it while 1280, at exactly
// 80rem, sat on the wide side of a breakpoint it was meant to straddle.
//
// 1920 IS NOT A FOURTH SAMPLE OF THE SAME THING. Below it, every headline in the front
// page's bulletin listing wraps to two lines. A whole class of layout only exists once one
// of them stops: a rail taller than the text beside it, and a row with surplus height that
// has to go somewhere. That case went through two rewrites and two clean sweeps at 1280
// before a wider window showed it. A width at which the longest line in a listing fits on
// one line is a different layout, not a bigger one.
const widths = flag("widths", "390,900,1180,1280,1920").split(",").map(Number);
const schemes = flag("schemes", "light,dark").split(",");
// Each case is two hidden iframes that mostly sit waiting on the network and on fonts, so
// a handful in flight costs little and divides the wall clock by about the same number.
const jobs = Math.max(1, Number(flag("jobs", "4")));
// Seconds the whole sweep gets before the driver gives up. A full 908×5×2 run takes about
// eight minutes, so this is generous; its job is to make a wedged page an error rather
// than a wait.
const timeout = Math.max(1, Number(flag("timeout", "1800")));
const serveOnly = rest.includes("--serve");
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
const JOBS = ${JSON.stringify(jobs)};

// How an automated caller collects the verdict without polling for it: one promise that
// settles when the sweep does. The title still carries the same answer for a human.
let announce;
window.__done = new Promise((resolve) => { announce = resolve; });

// The scheme is forced through the site's own overrides rather than prefers-color-scheme,
// which a page cannot set for an iframe it owns. Both are written because the site has two
// switches: the Swiss token layer reads data-scheme, and the bulletins are inside a shell
// whose next-themes writes a light/dark class — and the class wins, so setting only
// data-scheme leaves 70 of 82 routes unsweepable in dark. Writing it is settle()'s job
// rather than this function's, for the reason given there.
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

    // Nothing may be moving when this measures. Forcing the scheme starts every colour
    // transition the theme declares, and a colour caught mid-interpolation SERIALIZES
    // DIFFERENTLY — oklab() while it animates, lab() once it lands — so two frames showing
    // the identical pixel reported 86 differing elements purely because one had finished.
    // Both sides are frozen the same way, so what this hides from the comparison is only
    // the transition itself, which is not what the comparison is about.
    const freeze = frame.contentDocument.createElement("style");

    freeze.textContent = "*, *::before, *::after { transition: none !important; animation: none !important; }";
    frame.contentDocument.head.appendChild(freeze);

    // WAITED ON, NOT SLEPT THROUGH. The two fixed 250ms pauses this replaces were too long
    // for most routes and too short for a few: a webfont still loading measures in fallback
    // metrics, which is how two bulletin routes once reported several hundred differing
    // elements that were really one <kbd> at 54px against 32px.
    await frame.contentDocument.fonts.ready;
    await settle(frame, scheme);
    await dwell(frame, scheme);
    await new Promise((resolve) =>
        frame.contentWindow.requestAnimationFrame(() => frame.contentWindow.requestAnimationFrame(resolve)));

    return frame;
};

// How long the document must stop mutating before it counts as settled, and the longest
// this will hold out for a page that never does.
const QUIET = 120;
const SETTLE_CAP = 4000;

/**
 * Hold the scheme against the page and wait for the DOM to stop moving.
 *
 * THE SCHEME HAS TO BE RE-ASSERTED, not merely set. onload fires before hydration, and
 * next-themes' first act is to rewrite the class from its own stored preference — so a
 * scheme written once is written before the only thing that will overwrite it. Run
 * sequentially that race was usually won by accident; run four frames at a time it is lost
 * about half the time, and a self-comparison reported 292 cases where dark silently
 * resolved to light.
 *
 * Waiting for quiet fixes a second flake in the same breath: Next's route announcer and
 * other post-hydration nodes arrive whenever they arrive, and a snapshot taken mid-flight
 * differs from one taken beside it by exactly that element.
 */
const applyScheme = (frame, scheme) =>
{
    const root = frame.contentDocument.documentElement;

    if (root.dataset.scheme !== scheme) root.dataset.scheme = scheme;

    // The third switch, and the one that used to make 73 bulletin routes unsweepable in
    // dark: next-themes writes color-scheme as an INLINE STYLE, which outranks anything a
    // stylesheet says, so data-scheme and the class could both be ours while the theme
    // still resolved light.
    if (root.style.colorScheme !== scheme) root.style.colorScheme = scheme;

    if (!root.classList.contains(scheme) || root.classList.contains(scheme === "dark" ? "light" : "dark"))
    {
        root.classList.remove("light", "dark");
        root.classList.add(scheme);
    }
};

const settle = (frame, scheme) => new Promise((resolve) =>
{
    let timer;
    const finish = () =>
    {
        clearTimeout(timer);
        clearTimeout(cap);
        resolve();
    };
    // A no-op applyScheme() mutates nothing and so cannot keep re-arming this; a page that
    // mutates on its own forever is stopped by the cap instead.
    const bump = () =>
    {
        clearTimeout(timer);
        timer = setTimeout(finish, QUIET);
    };
    // NEVER DISCONNECTED, deliberately. Settling is only the point at which waiting stops —
    // the page can still re-theme afterwards, and one bulletin route in dark did, between
    // this resolving and the measurement, which the sweep then reported as a scheme that
    // failed to apply. Left connected, the observer keeps putting the scheme back for as
    // long as the frame exists.
    const observer = new frame.contentWindow.MutationObserver(() => { applyScheme(frame, scheme); bump(); });
    const cap = setTimeout(finish, SETTLE_CAP);

    observer.observe(frame.contentDocument.documentElement, { attributes: true, childList: true, subtree: true });
    applyScheme(frame, scheme);
    bump();
});

// The longest this waits for the phone deck to mark its front card seen.
const DWELL_CAP = 4000;

/**
 * On a page whose deck is a swipeable row, wait until the row has marked its front card seen.
 *
 * THE ROW CHANGES ON A TIMER, which no quiet period can wait out: a card that rests fully in
 * view for 1.2 s (SETTLE_MS in deck-reader.tsx) counts as read, and the tick, the meter
 * and the dots all redraw. That is ten times QUIET, so settle() always finished first and
 * the sweep measured a deck nobody had looked at yet, every time but not by any guarantee.
 * Waiting for the mark makes the snapshot deterministic and puts the seen styling in the
 * comparison too, which it had never been. The grid marks nothing on a timer, so a deck
 * that is not a row is measured as it is.
 */
const dwell = async (frame, scheme) =>
{
    const row = [...frame.contentDocument.querySelectorAll("ol")]
        .find((ol) => ol.querySelector(":scope > [data-story]") && ol.scrollWidth > ol.clientWidth + 1);

    if (!row) return;

    const start = performance.now();

    while (!row.querySelector("[data-seen]") && performance.now() - start < DWELL_CAP)
    {
        await new Promise((resolve) => setTimeout(resolve, 50));
    }

    await settle(frame, scheme);
};

/** Whether the frame got the storage of its own that the server injected, rather than the origin's. */
const isolated = (frame) => !(frame.contentWindow.localStorage instanceof frame.contentWindow.Storage)
    && !(frame.contentWindow.sessionStorage instanceof frame.contentWindow.Storage);

/** What the browser actually resolved, so a scheme that failed to apply cannot pass quietly. */
const observedScheme = (frame) => frame.contentWindow.getComputedStyle(frame.contentDocument.body).colorScheme;

/** Last word before measuring: put the scheme back if anything moved it, and let it land. */
const confirmScheme = async (frame, scheme) =>
{
    if (observedScheme(frame).includes(scheme)) return;

    applyScheme(frame, scheme);
    await new Promise((resolve) => frame.contentWindow.requestAnimationFrame(resolve));
};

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

/** One route at one width in one scheme: load both sides, compare, and report nothing yet. */
const runCase = async ({ route, width, scheme }) =>
{
    let label = route + "  " + width + "px " + scheme;
    const [before, after] = await Promise.all([
        load("/before" + route, width, scheme),
        load("/after" + route, width, scheme),
    ]);

    try
    {
        await confirmScheme(before, scheme);
        await confirmScheme(after, scheme);

        const resolved = observedScheme(before);

        // A surface with no color-scheme of its own renders the same either way, so the
        // later passes would be duplicates dressed up as coverage. It is still compared
        // once, at the first scheme.
        if (resolved === "normal" && scheme !== SCHEMES[0]) return { skipped: true };

        if (resolved === "normal") label = route + "  " + width + "px (no color-scheme)";

        // A scheme that failed to apply would compare two identical light renders and
        // report a pass, which is worse than not testing it at all. Both sides are named:
        // reporting only the baseline's once produced "did not apply (resolved to dark)"
        // for a dark run, which reads as a bug in the check rather than in the other frame.
        if (resolved !== "normal" && (!resolved.includes(scheme) || !observedScheme(after).includes(scheme)))
        {
            return { label, void: "scheme did not apply (resolved to \\"before=" + resolved + " after=" + observedScheme(after) + "\\")" };
        }

        // Same reasoning as the scheme: a frame on the shared storage can render the other
        // side's state and pass on it.
        if (!isolated(before) || !isolated(after))
        {
            return { label, void: "storage was not isolated, so either side may show the other's state" };
        }

        const a = signature(before.contentDocument);
        const b = signature(after.contentDocument);
        const diffs = [];

        for (let i = 0; i < Math.max(a.length, b.length); i += 1)
        {
            if (a[i] !== b[i]) diffs.push("  - " + (a[i] ?? "(absent)") + "\\n  + " + (b[i] ?? "(absent)"));
        }

        return { label, counts: a.length + " vs " + b.length, diffs };
    }
    finally
    {
        before.remove();
        after.remove();
    }
};

(async () =>
{
    const out = document.getElementById("out");
    out.textContent = "";

    const queue = [];

    for (const route of ROUTES)
    {
        for (const width of WIDTHS)
        {
            for (const scheme of SCHEMES) queue.push({ route, width, scheme });
        }
    }

    // A pool rather than a loop. The cases are independent — each disposes of its own pair
    // of frames — so the only thing the sequence bought was an ordered report, and results
    // are held and rendered in order below to keep that.
    const results = new Array(queue.length);
    let next = 0;
    let finished = 0;

    const worker = async () =>
    {
        while (next < queue.length)
        {
            const index = next;

            next += 1;
            results[index] = await runCase(queue[index]);
            finished += 1;
            document.title = "comparing… " + finished + "/" + queue.length;
        }
    };

    await Promise.all(Array.from({ length: Math.min(JOBS, queue.length) }, worker));

    let cases = 0;
    let differing = 0;

    for (const result of results)
    {
        if (result.skipped) continue;

        cases += 1;

        const heading = document.createElement("p");

        if (result.void)
        {
            differing += 1;
            heading.className = "bad";
            heading.textContent = "VOID  " + result.label + "  " + result.void + " — result is meaningless";
            out.appendChild(heading);
            continue;
        }

        heading.className = result.diffs.length ? "bad" : "ok";
        heading.textContent = (result.diffs.length ? "DIFF  " : "  ok  ") + result.label + "  " + result.counts + " elements, " + result.diffs.length + " differing";
        out.appendChild(heading);

        if (result.diffs.length)
        {
            differing += 1;
            const detail = document.createElement("pre");
            detail.textContent = result.diffs.slice(0, 20).join("\\n") + (result.diffs.length > 20 ? "\\n… " + (result.diffs.length - 20) + " more" : "");
            out.appendChild(detail);
        }
    }

    const verdict = (cases - differing) + "/" + cases + " cases identical (" + ROUTES.length + " routes × " + WIDTHS.length + " widths × " + SCHEMES.length + " schemes)";
    document.title = differing ? "FAIL " + verdict : "PASS " + verdict;
    const summary = document.createElement("h2");
    summary.className = differing ? "bad" : "ok";
    summary.textContent = document.title;
    out.appendChild(summary);
    announce({ title: document.title, report: out.innerText });
})();
</script>`;

/** The first Chrome-shaped browser on this machine, or null. `CHROME_PATH` wins. */
function findChrome()
{
    const candidates = [
        process.env.CHROME_PATH,
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/Applications/Chromium.app/Contents/MacOS/Chromium",
        "/usr/bin/google-chrome",
        "/usr/bin/chromium",
        "/usr/bin/chromium-browser",
    ];

    return candidates.find((candidate) => candidate && fs.existsSync(candidate)) ?? null;
}

/**
 * Drive the comparison to a verdict with no human and no dependency.
 *
 * NOT playwright. It resolves on this machine only by leaking out of an unrelated
 * repository's `node_modules` — `require.resolve` finds it, `import` does not — and making
 * it a real dependency would pull browser binaries into a repo that builds a static site.
 * Chrome is already installed on any machine that can look at the output, Node has spoken
 * WebSocket natively since 22, and the DevTools protocol needs nothing else.
 *
 * The page hands back one promise rather than being polled, so there is no interval to
 * choose and no sweep length this gets wrong.
 */
async function runHeadless(url)
{
    const binary = findChrome();

    if (!binary) return null;

    const profile = fs.mkdtempSync(path.join(os.tmpdir(), "compare-layout-"));
    const chrome = spawn(binary, [
        "--headless=new",
        "--disable-gpu",
        "--remote-debugging-port=0",
        `--user-data-dir=${profile}`,
        "--no-first-run",
        "--no-default-browser-check",
        "about:blank",
    ], { stdio: ["ignore", "ignore", "pipe"] });

    /** Chrome prints its debugging endpoint to stderr once, with an ephemeral port. */
    const endpoint = await new Promise((resolve, reject) =>
    {
        let buffered = "";
        const timer = setTimeout(() => reject(new Error("Chrome did not report a debugging endpoint")), 30_000);

        chrome.stderr.on("data", (chunk) =>
        {
            buffered += chunk;

            const match = buffered.match(/ws:\/\/\S+/);

            if (match)
            {
                clearTimeout(timer);
                resolve(match[0]);
            }
        });
        chrome.once("exit", (code) =>
        {
            clearTimeout(timer);
            reject(new Error(`Chrome exited (${code}) before reporting a debugging endpoint`));
        });
    });

    try
    {
        const port_ = new URL(endpoint).port;
        // Opened BLANK and navigated afterwards, which is the whole reason this is not a
        // one-liner. Handed the URL directly, the target starts loading while we are still
        // attaching, and the evaluate below can arrive before the document has parsed — where
        // `window.__done` is `undefined`, `awaitPromise` has nothing to await, and the driver
        // is handed `undefined` in about half a second and reports no browser. Attach first,
        // navigate second, and the load event is then a real signal.
        const target = await fetch(`http://127.0.0.1:${port_}/json/new?about:blank`, { method: "PUT" })
            .then((response) => response.json());
        const socket = new WebSocket(target.webSocketDebuggerUrl);

        await new Promise((resolve, reject) =>
        {
            socket.addEventListener("open", resolve, { once: true });
            socket.addEventListener("error", () => reject(new Error("could not attach to the page")), { once: true });
        });

        /** One CDP round trip, by id, surfacing protocol and page errors as rejections. */
        let lastId = 0;
        const send = (method, params) => new Promise((resolve, reject) =>
        {
            const id = ++lastId;
            const listener = (event) =>
            {
                const message = JSON.parse(event.data);

                if (message.id !== id) return;

                socket.removeEventListener("message", listener);

                if (message.error) reject(new Error(message.error.message));
                else if (message.result?.exceptionDetails) reject(new Error(message.result.exceptionDetails.text));
                else resolve(message.result);
            };

            socket.addEventListener("message", listener);
            socket.send(JSON.stringify({ id, method, params }));
        });

        const loaded = new Promise((resolve) =>
        {
            const listener = (event) =>
            {
                if (JSON.parse(event.data).method !== "Page.loadEventFired") return;

                socket.removeEventListener("message", listener);
                resolve();
            };

            socket.addEventListener("message", listener);
        });

        await send("Page.enable", {});
        await send("Page.navigate", { url });
        await loaded;

        const verdict = await Promise.race([
            send("Runtime.evaluate", { awaitPromise: true, expression: "window.__done", returnByValue: true })
                .then((result) => result.result.value),
            // A sweep that wedges must fail, not wait. Without this the evaluate outlives any
            // patience: the page holds an unsettled promise and CDP is content to hold it too.
            new Promise((_, reject) =>
                setTimeout(() => reject(new Error(`the sweep did not finish within ${timeout}s`)), timeout * 1000).unref()),
        ]);

        socket.close();

        // `undefined` here means the page never built its promise, which is a broken driver,
        // not a missing browser. Saying so beats the caller's "no browser" guess.
        if (!verdict) throw new Error("the page finished loading without reporting a verdict");

        return verdict;
    }
    finally
    {
        // Best effort, and in that order. Chrome is still flushing its profile as it dies, so
        // removing the directory under it raises ENOTEMPTY — which, thrown from here, would
        // replace a finished comparison with a driver failure. It did. A temp directory that
        // outlives the run costs nothing; a verdict thrown away costs the run.
        chrome.kill();

        await new Promise((resolve) => chrome.once("exit", resolve));

        try { fs.rmSync(profile, { force: true, recursive: true }); }
        catch { /* the OS clears /tmp */ }
    }
}

const server = http.createServer((req, res) =>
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

    if (side && file.endsWith(".html"))
    {
        res.end(fs.readFileSync(file, "utf8").replace(/<head[^>]*>/, (tag) => tag + ISOLATE));
        return;
    }

    fs.createReadStream(file).pipe(res);
}).listen(port, async () =>
{
    const url = `http://localhost:${port}/compare`;

    console.log(`comparing ${shared.length} route(s) × ${widths.length} width(s) × ${schemes.length} scheme(s)`);

    // Waiting for a browser is now something you ASK for. It used to be what happened when
    // the driver failed, and a server nobody was told to open is a hang with a friendly
    // message — the whole reason this script had a reputation for running forever.
    if (serveOnly)
    {
        console.log(`open ${url}`);
        console.log("the page title reads PASS or FAIL when it finishes; ctrl-c to stop");
        console.log("(this is a server: nothing runs until a browser opens that URL)");
        return;
    }

    let result = null;

    try
    {
        result = await runHeadless(url);
    }
    catch (error)
    {
        console.error(`could not drive a browser: ${error.message}`);
    }

    if (!result)
    {
        console.error("no browser to lay the pages out; set CHROME_PATH, or run --serve and open it yourself");
        server.close();
        process.exit(2);
    }

    // Only what failed, plus the verdict. A passing route says nothing a reader needs and
    // there are eighty of them.
    const noise = result.report
        .split("\n")
        .filter((line) => line.trim() && !line.trim().startsWith("ok "))
        .filter((line) => line !== result.title);

    if (noise.length) console.log(noise.join("\n"));

    console.log(result.title);
    server.close();
    process.exit(result.title.startsWith("PASS") ? 0 : 1);
});
