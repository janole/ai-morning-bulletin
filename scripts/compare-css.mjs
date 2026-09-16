#!/usr/bin/env node
/**
 * Compare the CSS two static exports actually ship, rule by rule.
 *
 * Run: node scripts/compare-css.mjs <baseline-out> <current-out>
 *
 * The oracle for a styling refactor. A refactor claims the rendered result is
 * unchanged, so the previous build is the standard the new one is graded against:
 * build `main` into a directory, build the branch into another, and every
 * selector/declaration pair should appear the same number of times on both sides.
 *
 * Comparing the HTML instead proves nothing here — class attributes change on every
 * CSS-module edit, and a stylesheet that lost half its rules emits byte-identical
 * markup. This reads the stylesheets each page links and compares what they declare.
 *
 * Two normalisations stop it drowning in noise that is not a change:
 *
 * - CSS-module class names carry a per-file content hash, so every class is renamed
 *   the moment its stylesheet moves. The hash prefix is stripped, leaving the authored
 *   name.
 * - The minifier merges adjacent rules with identical bodies into one selector list,
 *   so removing an unrelated rule between `.dek` and `.standfirst` makes both look
 *   rewritten. Selector lists are expanded back to one selector per rule.
 *
 * What it does not check: cascade order, specificity interactions, or anything
 * visual. Equal declarations on equal selectors is a strong proxy for "renders the
 * same", not a proof of it.
 */
import fs from "node:fs";
import path from "node:path";

/** Drop block comments, which differ freely between two builds of the same source. */
function stripComments(css)
{
    return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

/**
 * CSS-module hash prefix, e.g. `swiss-module__A1b2C3__title` -> `title`.
 *
 * Both builds authored the same class; only the hash differs, and it differs for
 * every class in a file the refactor merely moved. The hash may contain a hyphen
 * (`prose-module__Bh-7yG__block`), which is why it is not `[A-Za-z0-9_]+`: excluding
 * it left every moved class looking like a loss and a gain at once.
 */
function stripModuleHashes(css)
{
    return css.replace(/[A-Za-z0-9_\-[\]()]+-module__[A-Za-z0-9_-]+__/g, "");
}

/** Split on `sep` at nesting depth zero, ignoring separators inside `()`, `[]` or quotes. */
function splitTopLevel(input, sep)
{
    const parts = [];
    let depth = 0;
    let quote = "";
    let current = "";

    for (const char of input)
    {
        if (quote)
        {
            if (char === quote) quote = "";
        }
        else if (char === "\"" || char === "'")
        {
            quote = char;
        }
        else if (char === "(" || char === "[")
        {
            depth += 1;
        }
        else if (char === ")" || char === "]")
        {
            depth -= 1;
        }
        else if (char === sep && depth === 0)
        {
            parts.push(current);
            current = "";
            continue;
        }

        current += char;
    }

    parts.push(current);

    return parts.map((part) => part.trim()).filter(Boolean);
}

/** At-rules whose body holds further rules rather than declarations. */
const NESTED_AT_RULES = /^@(media|supports|container|layer|scope|document)\b/;

/**
 * Flatten a stylesheet into `[selector, declaration]` pairs.
 *
 * Selectors carry their at-rule context (`@media (width < 44rem) | .grid`) so a rule
 * that moved into or out of a media query does not compare equal to one that did not.
 */
function collectPairs(css, context = "")
{
    const pairs = [];
    let index = 0;
    let prelude = "";

    while (index < css.length)
    {
        const char = css[index];

        if (char === "{")
        {
            let depth = 1;
            let end = index + 1;

            while (end < css.length && depth > 0)
            {
                if (css[end] === "{") depth += 1;
                else if (css[end] === "}") depth -= 1;

                end += 1;
            }

            const head = prelude.replace(/\s+/g, " ").trim();
            const body = css.slice(index + 1, end - 1);

            if (NESTED_AT_RULES.test(head))
            {
                pairs.push(...collectPairs(body, context ? `${context} | ${head}` : head));
            }
            else
            {
                for (const selector of splitTopLevel(head, ","))
                {
                    const scoped = context ? `${context} | ${selector}` : selector;

                    for (const declaration of splitTopLevel(body, ";"))
                    {
                        pairs.push(`${scoped} { ${declaration.replace(/\s+/g, " ")} }`);
                    }
                }
            }

            prelude = "";
            index = end;
            continue;
        }

        if (char === ";")
        {
            const statement = prelude.replace(/\s+/g, " ").trim();

            // A bodyless at-rule such as `@import` or `@charset`; anything else here is stray.
            if (statement.startsWith("@")) pairs.push(`${context} ${statement}`.trim());

            prelude = "";
            index += 1;
            continue;
        }

        prelude += char;
        index += 1;
    }

    return pairs;
}

/** Every `.css` file an exported page links, resolved inside its own export directory. */
function stylesheetsOf(htmlPath, outDir)
{
    const html = fs.readFileSync(htmlPath, "utf8");
    const hrefs = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]*>/g)]
        .map((tag) => /href="([^"]+)"/.exec(tag[0])?.[1])
        .filter((href) => href?.endsWith(".css"));

    return [...new Set(hrefs)]
        // The href carries the deployment basePath; the file sits at `_next/...` in `out`.
        .map((href) => path.join(outDir, href.slice(href.indexOf("/_next/"))))
        .filter((file) => fs.existsSync(file));
}

/** Route paths (`/`, `/articles/x/`) for every `index.html` under an export directory. */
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

/** The multiset of declarations a route ships, keyed by pair text. */
function declarationsOf(outDir, route)
{
    const htmlPath = path.join(outDir, route, "index.html");
    const counts = new Map();

    for (const sheet of stylesheetsOf(htmlPath, outDir))
    {
        const css = stripModuleHashes(stripComments(fs.readFileSync(sheet, "utf8")));

        for (const pair of collectPairs(css))
        {
            counts.set(pair, (counts.get(pair) ?? 0) + 1);
        }
    }

    return counts;
}

/** Pairs present in `a` more often than in `b`, one line per surplus occurrence. */
function surplus(a, b)
{
    const out = [];

    for (const [pair, count] of a)
    {
        const extra = count - (b.get(pair) ?? 0);

        for (let index = 0; index < extra; index += 1) out.push(pair);
    }

    return out.sort();
}

const [baselineDir, currentDir] = process.argv.slice(2);

if (!baselineDir || !currentDir)
{
    console.error("usage: node scripts/compare-css.mjs <baseline-out> <current-out>");
    process.exit(2);
}

const baselineRoutes = routesOf(baselineDir);
const currentRoutes = routesOf(currentDir);
const shared = baselineRoutes.filter((route) => currentRoutes.includes(route));
const onlyBaseline = baselineRoutes.filter((route) => !currentRoutes.includes(route));
const onlyCurrent = currentRoutes.filter((route) => !baselineRoutes.includes(route));

let differing = 0;

for (const route of shared)
{
    const before = declarationsOf(baselineDir, route);
    const after = declarationsOf(currentDir, route);
    const lost = surplus(before, after);
    const gained = surplus(after, before);
    const total = (counts) => [...counts.values()].reduce((sum, count) => sum + count, 0);

    if (lost.length === 0 && gained.length === 0)
    {
        console.log(`  ok  ${route}  ${total(before)} declarations`);
        continue;
    }

    differing += 1;
    console.log(`DIFF  ${route}  ${total(before)} -> ${total(after)} declarations`);

    for (const pair of lost) console.log(`        - ${pair}`);
    for (const pair of gained) console.log(`        + ${pair}`);
}

for (const route of onlyBaseline) console.log(`GONE  ${route}`);
for (const route of onlyCurrent) console.log(` NEW  ${route}`);

const routesDiffer = onlyBaseline.length + onlyCurrent.length;

console.log(`\n${shared.length - differing}/${shared.length} routes identical, ${routesDiffer} route(s) added or removed`);

process.exit(differing + routesDiffer > 0 ? 1 : 0);
