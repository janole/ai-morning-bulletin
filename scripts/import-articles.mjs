#!/usr/bin/env node
/**
 * Copy long-form articles out of the vault into `articles/`, one MDX page per piece.
 *
 * Run: pnpm run import:articles
 *      pnpm run import:articles -- --source=<dir>
 *
 * Unlike the bulletins, article bodies are NOT entity-escaped: an article is authored
 * MDX and may use <PullQuote>, <Figure> and <Note>. A stray `<` in an article is an
 * author error that fails `pnpm run build` — which is the right place to catch it,
 * since escaping would silently break the components instead.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DEFAULT_SOURCE = path.join(os.homedir(), ".botbandit/docs/blog/ai");
const ARTICLES = path.join(ROOT, "articles");
const FILENAME = /^(\d{4}-\d{2}-\d{2})-(.+)\.md$/;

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

/**
 * Drop an opening `# Heading` that restates the frontmatter title.
 *
 * Vault documents conventionally open with one; the article page renders the title
 * from frontmatter, so keeping it would print the headline twice and put an extra
 * `<h1>` in the document outline.
 */
export function stripLeadingTitle(body)
{
    return body.replace(/^\s*#\s+[^\n]*\n+/, "");
}

/**
 * Stamp the date and slug the filename already carries into the frontmatter.
 *
 * Edited line by line rather than parsed and re-emitted, for the same reason the
 * bulletin importer does: `excerpt` and `title` are long unquoted scalars, and a
 * round-trip through a serializer is how you silently corrupt them.
 */
export function rewriteFrontMatter(source, date, slug)
{
    const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source);

    if (!match)
    {
        throw new Error("no frontmatter block");
    }

    const [, frontMatter, body] = match;
    // `type: note` is vault taxonomy; it means nothing here.
    const kept = frontMatter.split("\n").filter((line) => !/^type:/.test(line));

    return `---\n${kept.join("\n")}\ndate: ${date}\nslug: ${slug}\n---\n${stripLeadingTitle(body)}`;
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

    fs.mkdirSync(ARTICLES, { recursive: true });

    let imported = 0;

    for (const entry of fs.readdirSync(source).sort())
    {
        const match = FILENAME.exec(entry);

        if (!match)
        {
            continue;
        }

        const [, date, slug] = match;

        fs.writeFileSync(
            path.join(ARTICLES, `${slug}.md`),
            rewriteFrontMatter(fs.readFileSync(path.join(source, entry), "utf8"), date, slug),
        );

        imported += 1;
    }

    if (imported === 0)
    {
        console.error(`No articles matched <date>-<slug>.md in ${source}.`);
        process.exit(1);
    }

    console.log(`Imported ${imported} article${imported === 1 ? "" : "s"}.`);
}

// Guarded so the tests can import the pure function without running an import.
if (process.argv[1] === fileURLToPath(import.meta.url))
{
    main(process.argv.slice(2));
}
