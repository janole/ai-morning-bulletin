#!/usr/bin/env node
/**
 * Copy bulletins out of the vault into `content/`, one MDX page per day.
 *
 * Run: pnpm run import                      # every bulletin in the source directory
 *      pnpm run import -- --only=2026-09-15 # one day, for the daily publish job
 *      pnpm run import -- --source=<dir>
 *
 * The vault is DB-synced and must never be built from or checked out into, so the
 * copy is explicit and one-directional: vault -> repo, never back.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DEFAULT_SOURCE = path.join(os.homedir(), ".botbandit/docs/bulletins");
const CONTENT = path.join(ROOT, "content");
const FILENAME = /^ai-morning-bulletin-(\d{4}-\d{2}-\d{2})\.md$/;

/** `--key=value` / `--flag` parsed into a flat record. */
function parseArgv(argv)
{
    const args = {};

    for (const entry of argv)
    {
        const match = /^--([\w-]+)(?:=(.*))?$/.exec(entry);

        if (match)
        {
            args[match[1]] = match[2] ?? true;
        }
    }

    return args;
}

/** Apply `transform` to the prose of `markdown`, leaving fenced code blocks verbatim. */
function outsideFences(markdown, transform)
{
    return markdown.split(/(^```[\s\S]*?^```$)/m)
        .map((chunk, index) => index % 2 === 1 ? chunk : transform(chunk))
        .join("");
}

/**
 * Make markdown safe to compile as MDX.
 *
 * Nextra runs `.md` and `.mdx` through the same MDX pipeline, where a bare `<` or
 * `{` in prose is a JSX opener and fails the build with a parse error pointing at
 * the line. The corpus hits this ~6 times ("<half the cost", "<Kimi K3 on price"),
 * always as a less-than sign — so the fix is to entity-escape prose and leave code
 * spans and fences, where those characters are literal, untouched.
 */
export function escapeMdx(markdown)
{
    return outsideFences(markdown, (chunk) =>
        // Odd indices are inline code spans, which MDX leaves alone as well.
        chunk.split(/(`+[^`]*`+)/).map((part, inner) =>
            inner % 2 === 1 ? part : part.replace(/</g, "&lt;").replace(/\{/g, "&#123;"),
        ).join(""));
}

/**
 * Drop the decorative emoji the vault puts in front of headings and blockquote callouts.
 *
 * They are wayfinding for a long document read top to bottom at 6am; on the site the
 * same glyphs land in the navbar, the table of contents and the `<title>`, where they
 * read as clutter. Stripped here rather than in the generator so the vault copy keeps
 * them — the morning read and the published archive are allowed to differ.
 *
 * Leading-only, so an emoji carrying meaning inside a headline or quote survives.
 */
export function stripLeadingEmoji(markdown)
{
    // U+FE0F and U+200D are the variation selector and the zero-width joiner that bind a
    // multi-codepoint emoji together. Without them the base glyph goes and the invisible
    // tail stays, which is worse than leaving the emoji in: a heading or quote with a hidden prefix.
    const glyph = "[\\p{Extended_Pictographic}\\p{Emoji_Modifier}\\uFE0F\\u200D]";
    const leading = new RegExp(`^((?:#{1,6}|>+)[^\\S\\n]+)(?:${glyph}+[^\\S\\n]*)+`, "gmu");

    return outsideFences(markdown, (chunk) => chunk.replace(leading, "$1"));
}

/**
 * Rewrite the vault frontmatter for the site.
 *
 * Edited line by line rather than parsed and re-emitted: `description` is a long
 * unquoted YAML scalar full of quotes, dashes and semicolons, and a round-trip
 * through a serializer is the one way to silently corrupt 70 files at once.
 */
export function rewriteFrontMatter(source, date)
{
    const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source);

    if (!match)
    {
        throw new Error("no frontmatter block");
    }

    const [, frontMatter, body] = match;
    // `type: note` is vault taxonomy; it means nothing here and Nextra would carry it.
    const kept = frontMatter.split("\n").filter((line) => !/^type:/.test(line));

    return `---\n${kept.join("\n")}\ndate: ${date}\n---\n${escapeMdx(stripLeadingEmoji(body))}`;
}

/**
 * `content/_meta.js` listing every bulletin newest first, labelled by date.
 *
 * The `"*"` entry is Nextra's per-folder fallback, and it turns off the documentation
 * affordances a daily edition does not use: the sidebar is a chronological list that
 * gains a row every morning and never ends, where the archive index at `/` is the real
 * navigation; the breadcrumb only repeats the date the dateline already carries; and
 * "Copy page" offers the MDX source of a page generated elsewhere. Said here rather
 * than as `Layout` props because those would reach every future docs page too.
 *
 * The contents list and prev/next stay — those are the shell's load-bearing parts.
 */
function writeMeta(dates)
{
    const fallback = `    "*": { theme: { sidebar: false, breadcrumb: false, copyPage: false } },`;
    const body = [...dates].sort().reverse().map((date) => `    "${date}": "${date}",`).join("\n");

    fs.writeFileSync(path.join(CONTENT, "_meta.js"), `// Generated by scripts/import-bulletins.mjs — do not edit by hand.\nexport default {\n${fallback}\n${body}\n};\n`);
}

function main(argv)
{
    const args = parseArgv(argv);
    const source = args.source ? path.resolve(args.source) : DEFAULT_SOURCE;

    if (!fs.existsSync(source))
    {
        console.error(`No such source directory: ${source}`);
        process.exit(1);
    }

    fs.mkdirSync(CONTENT, { recursive: true });

    let imported = 0;

    for (const entry of fs.readdirSync(source).sort())
    {
        const match = FILENAME.exec(entry);

        if (!match || (args.only && args.only !== match[1]))
        {
            continue;
        }

        const date = match[1];

        fs.writeFileSync(
            path.join(CONTENT, `${date}.mdx`),
            rewriteFrontMatter(fs.readFileSync(path.join(source, entry), "utf8"), date),
        );

        imported += 1;
    }

    if (imported === 0)
    {
        console.error(`No bulletins matched in ${source}${args.only ? ` for ${args.only}` : ""}.`);
        process.exit(1);
    }

    const dates = fs.readdirSync(CONTENT)
        .map((entry) => /^(\d{4}-\d{2}-\d{2})\.mdx$/.exec(entry)?.[1])
        .filter((date) => date !== undefined);

    writeMeta(dates);

    console.log(`Imported ${imported} bulletin${imported === 1 ? "" : "s"}; ${dates.length} total in content/.`);
}

// Guarded so the tests can import the two pure functions without running an import.
if (process.argv[1] === fileURLToPath(import.meta.url))
{
    main(process.argv.slice(2));
}
