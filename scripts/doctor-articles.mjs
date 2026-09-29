#!/usr/bin/env node
/**
 * Check an article against `docs/article-contract.md`.
 *
 * Run: pnpm run doctor:articles                          # every article
 *      pnpm run doctor:articles -- --only=<slug>          # one piece
 *
 * Separate from `doctor.mjs` because the two contracts guard opposite things. A bulletin
 * is a log and its checks are about continuity between editions — the ledger, carryover
 * streaks, a claim restated down the summary stack. An article is a claim and nothing
 * downstream reads it, so what is worth checking is whether one piece is honest on its
 * own: that it lists what it cites, that the three layers a reader meets in a row each
 * say something new, and that nothing of the document vault these began in survived.
 *
 * Errors are things provably wrong and set the exit code. Warnings are editorial.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { parse as parseYaml } from "yaml";

import { ANTITHESIS_CAPS, checkAntitheses, finding, measure, parseArgv } from "./doctor.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "articles");

const REQUIRED_KEYS = ["title", "subtitle", "excerpt", "date", "tags", "sources"];
const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO = /^\d{4}-\d{2}-\d{2}$/;
/* A source is allowed to be datable only to a month or a year — an analyst note carries
   no day, and rounding one up to the first of the month invents a fact. The article's own
   `date` stays strict: every listing sorts on it. */
const ISO_PARTIAL = /^\d{4}(?:-\d{2}(?:-\d{2})?)?$/;

/* Measured from the two founding articles, with headroom. Typographic ceilings, not
   editorial ones: above them the hed wraps to three lines and the standfirst stops
   being a standfirst. Nothing checks a floor — a short hed is a good hed. */
const BUDGETS = {
    title: { error: 80, warn: 70 },
    subtitle: { error: 110, warn: 90 },
    excerpt: { error: 500, warn: 420 },
};

/* Taxonomy from the vault the first two articles were written in. None of it means
   anything to a reader here, and `blog` on a site that is entirely a blog means less. */
const VAULT_TAGS = new Set(["blog", "note", "task", "project", "botbandit-ng", "research"]);

/** Split an article into its parsed frontmatter and its body. */
export function readArticle(source)
{
    const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source);

    if (!match)
    {
        return { error: "no frontmatter block" };
    }

    try
    {
        return { body: match[2], meta: parseYaml(match[1]) ?? {} };
    }
    catch (cause)
    {
        return { error: `frontmatter is not valid YAML — ${cause.message.split("\n")[0]}` };
    }
}

/** Presence, the measured budgets, and the vault keys that must not have survived. */
export function checkFrontMatter(meta, slug)
{
    const out = [];

    for (const key of REQUIRED_KEYS)
    {
        if (meta[key] === undefined || meta[key] === null || meta[key] === "")
        {
            out.push(finding("error", "contract", `\`${key}\` is missing — every article carries it`));
        }
    }

    for (const key of Object.keys(meta))
    {
        if (!REQUIRED_KEYS.includes(key))
        {
            /* Hard rather than soft: an unknown key is either a field whose consumer was
               never built or one whose consumer was deleted, and both are worth an error.
               `slug` is the common one — the filename already says it. */
            out.push(finding("error", "contract", `\`${key}\` has no consumer — ${key === "slug" ? "the filename is the slug" : "remove it or build the surface that reads it"}`));
        }
    }

    for (const [key, budget] of Object.entries(BUDGETS))
    {
        const length = meta[key] === undefined ? 0 : measure(meta[key]);

        if (length > budget.error)
        {
            out.push(finding("error", "budget", `\`${key}\` is ${length} characters, over the ${budget.error} ceiling`));
        }
        else if (length > budget.warn)
        {
            out.push(finding("warn", "budget", `\`${key}\` is ${length} characters, past the ${budget.warn} mark`));
        }
    }

    if (meta.date !== undefined && !ISO.test(String(meta.date)))
    {
        out.push(finding("error", "date", `\`date\` is "${meta.date}" — every listing sorts on it, so it must be YYYY-MM-DD`));
    }
    else if (meta.date !== undefined && String(meta.date) > new Date().toISOString().slice(0, 10))
    {
        out.push(finding("error", "date", `\`date\` is ${meta.date}, in the future — it would pin the piece to the top of every listing`));
    }

    if (!KEBAB.test(slug))
    {
        out.push(finding("error", "slug", `"${slug}" is the URL and is not kebab-case`));
    }

    return [...out, ...checkTags(meta.tags)];
}

/** This site's taxonomy, not the vault's. */
export function checkTags(tags)
{
    if (!Array.isArray(tags))
    {
        return tags === undefined ? [] : [finding("error", "tags", "`tags` is not a list")];
    }

    const out = [];

    for (const tag of tags.map(String))
    {
        if (VAULT_TAGS.has(tag))
        {
            out.push(finding("error", "tags", `\`${tag}\` is vault taxonomy — it says nothing to a reader here`));
        }
        else if (/^\d{4}$/.test(tag))
        {
            out.push(finding("error", "tags", `\`${tag}\` is a bare year — the dateline already carries it`));
        }
        else if (!KEBAB.test(tag))
        {
            out.push(finding("error", "tags", `\`${tag}\` is not lower-case kebab`));
        }
    }

    if (tags.length > 0 && tags.length < 3)
    {
        out.push(finding("warn", "tags", `${tags.length} tag${tags.length === 1 ? "" : "s"} — the footer row reads as an accident below three`));
    }

    if (tags.length > 10)
    {
        out.push(finding("warn", "tags", `${tags.length} tags — past ten the row stops being a taxonomy and becomes a word cloud`));
    }

    return out;
}

/**
 * The citation apparatus: well formed, listed once, and covering everything the body cites.
 *
 * The last of those is the article's version of the check `doctor` runs against a
 * bulletin's run transcript. It is not proof that a claim is true. It is proof that the
 * piece is not quietly resting on something the reader cannot follow.
 */
export function checkSources(sources, body)
{
    if (!Array.isArray(sources) || sources.length === 0)
    {
        return sources === undefined ? [] : [finding("error", "sources", "`sources` is empty — an article carries the apparatus that makes it citable")];
    }

    const out = [];
    const seen = new Map();

    for (const [index, source] of sources.entries())
    {
        const where = `source ${index + 1}`;

        for (const key of ["title", "url", "publisher"])
        {
            if (!source?.[key])
            {
                out.push(finding(key === "publisher" ? "warn" : "error", "sources", `${where} has no \`${key}\``));
            }
        }

        const url = String(source?.url ?? "");

        if (url !== "" && !/^https?:\/\/\S+$/.test(url))
        {
            out.push(finding("error", "sources", `${where} has "${url}", which is not an http(s) URL`));
        }

        if (source?.date !== undefined && !ISO_PARTIAL.test(String(source.date)))
        {
            out.push(finding("error", "sources", `${where} is dated "${source.date}" — use YYYY-MM-DD, YYYY-MM or YYYY, or leave it out when the source carries none`));
        }

        if (seen.has(url))
        {
            out.push(finding("error", "sources", `${where} repeats the URL of source ${seen.get(url)}`));
        }
        else
        {
            seen.set(url, index + 1);
        }
    }

    for (const cited of new Set(body.match(/https?:\/\/[^\s)\]<>"']+/g) ?? []))
    {
        if (!seen.has(cited.replace(/[.,;]$/, "")))
        {
            out.push(finding("error", "citation", `the body links ${cited} and \`sources\` does not list it`));
        }
    }

    return out;
}

/**
 * The three layers a reader meets in a row, and the apparatus the body must not duplicate.
 *
 * `title`, `subtitle` and `excerpt` render one after another above the piece. A reader
 * who learns nothing new from the second and the third has read the same sentence three
 * times, which is the failure the bulletin contract records under a different name.
 */
/* The reveal is a real device and a bad habit. "X is the tell", "is the only difference",
   "is the shape of the thing" — the sentence points at a noun instead of saying it, and the
   reader supplies the missing word to feel the click. Once or twice it lands. Ten times it
   is a mannerism, and it is the first thing a non-native reader trips on. The cap is a
   constant because the right number is an editorial choice, not a fact: raise it to loosen
   the rule, set it to 0 to ban the device outright. */
const REVEAL_CAP = 2;

/* The placeholder has to be *near the end* to count. "It is the injury." withholds; "is the
   only thing separating a safety standard from a cartel" names what it means and merely
   starts the same way. Three words of tail is the difference between the two, and without
   that bound the rule fires on prose it should leave alone. */
const REVEAL = /\b(?:is|was|are|remains) the (?:only |whole |real |same |actual )?(?:tell|point|injury|proof|shape|thing|difference|exception|one|question|reason|answer|evidence)\b(?:\s+\S+){0,3}[\s.!?;:,]*$/i;

/**
 * Warn when the withheld-noun reveal is used more often than the cap allows.
 *
 * Headings are counted with prose deliberately: a heading is read cold, by someone who has
 * not yet earned the context the reveal depends on.
 */
export function checkReveals(body)
{
    const hits = body
        .replace(/```[\s\S]*?```/g, "")
        .split(/(?<=[.!?])\s+|\n+/)
        .map((line) => line.trim())
        .filter((line) => REVEAL.test(line));

    if (hits.length <= REVEAL_CAP) return [];

    const sample = hits.slice(0, 3).map((line) => `"${line.replace(/^#+\s*/, "").slice(0, 60)}…"`).join(", ");

    return [finding("warn", "reveal", `${hits.length} sentences withhold the noun instead of saying it, past the ${REVEAL_CAP} allowed — ${sample}`)];
}

/* Bold is a budget, not a highlighter. Four emphasised conclusions in a piece and a reader
   knows which four matter; ten and the emphasis says only that the writer found everything
   interesting. Like REVEAL_CAP the number is editorial, so it is a constant. */
const EMPHASIS_CAP = 4;

/* Only a *sentence* counts. A bolded term ("**Section 1 of the Sherman Act**") is a
   definition and a bolded lead-in at the start of a bullet is a label; neither competes for
   the reader's attention the way an emphasised claim mid-paragraph does. The length floor
   separates the term from the claim, and the line-start exclusion separates the label. */
const EMPHASIS_MIN = 40;

/**
 * Warn when more conclusions are bolded than a reader can hold.
 *
 * Counts emphasised runs that sit inside a paragraph, not those opening a line or a list
 * item — a label and a claim look identical to a regex and nothing alike to a reader.
 */
export function checkEmphasis(body)
{
    const prose = body.replace(/```[\s\S]*?```/g, "");
    const hits = [];

    for (const line of prose.split("\n"))
    {
        const text = line.replace(/^\s*(?:[-*+]|\d+\.)\s+/, "");

        for (const [, run] of text.matchAll(/\*\*([^*]+)\*\*/g))
        {
            if (run.length < EMPHASIS_MIN) continue;
            if (text.startsWith(`**${run}**`)) continue;

            hits.push(run);
        }
    }

    if (hits.length <= EMPHASIS_CAP) return [];

    const sample = hits.slice(0, 3).map((run) => `"${run.slice(0, 50)}…"`).join(", ");

    return [finding("warn", "emphasis", `${hits.length} bolded conclusions, past the ${EMPHASIS_CAP} allowed — ${sample}`)];
}

const MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December";

const DATED = new RegExp(`\\b(?:\\d{1,2}\\s+(?:${MONTHS})|(?:${MONTHS})\\s+\\d{1,2}|\\d{4}-\\d{2}-\\d{2})\\b`);

/* Words that open a sentence and capitalise for that reason alone. Without this list every
   sentence beginning "The" or "Seventeen" would look like it named someone. */
const NOT_A_NAME = new Set([
    "a", "after", "an", "and", "as", "at", "before", "both", "but", "by", "each", "every",
    "five", "for", "four", "from", "given", "he", "her", "his", "if", "in", "it", "its",
    "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday",
    "neither", "nobody", "none", "of", "on", "one", "or", "seventeen", "she", "since", "six",
    "so", "that", "the", "their", "then", "there", "they", "this", "three", "to", "two",
    "under", "until", "what", "when", "where", "which", "while", "who", "why", "with",
    ...`${MONTHS}`.toLowerCase().split("|"),
]);

/**
 * Warn when a sentence asserts a date without naming what the date is about.
 *
 * This is the Astra rule. `pacing-alone-is-legal` shipped a review pass with three errors in
 * one sentence because it said "its most capable model" and never said Astra — an unnamed
 * subject cannot be checked against the archive, so vagueness is not merely unclear, it is
 * where a wrong date survives. Naming one costs six words.
 */
export function checkDatedClaims(body)
{
    const prose = body
        .replace(/```[\s\S]*?```/g, "")
        .replace(/\]\([^)]*\)/g, "]")
        .replace(/^#+\s.*$/gm, "");

    const bare = [];

    for (const raw of prose.split(/(?<=[.!?])\s+|\n+/))
    {
        const sentence = raw.trim();

        /* A legal citation ("294 U.S. 304, decided on 5 February 1934") splits at the
           abbreviation and leaves a fragment starting mid-clause. A fragment is not a claim,
           and its subject is in the half that was cut off. */
        if (!/^[A-Z]/.test(sentence)) continue;

        if (!DATED.test(sentence)) continue;

        const named = [...sentence.matchAll(/\b[A-Z][A-Za-z0-9.'-]*\b/g)]
            .some(([word]) => !NOT_A_NAME.has(word.toLowerCase()));

        if (!named) bare.push(sentence);
    }

    if (bare.length === 0) return [];

    const sample = bare.slice(0, 3).map((s) => `"${s.slice(0, 60)}…"`).join(", ");

    return [finding("warn", "dated", `${bare.length} dated claim(s) never name their subject — ${sample}`)];
}

export function checkLayers(meta, body)
{
    const out = [];
    const normalise = (value) => String(value ?? "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
    const [title, subtitle, excerpt] = [meta.title, meta.subtitle, meta.excerpt].map(normalise);

    if (subtitle !== "" && title !== "" && subtitle.includes(title))
    {
        out.push(finding("warn", "layers", "`subtitle` restates `title` — the dek says what the piece argues, not what it is called"));
    }

    if (excerpt !== "" && subtitle !== "" && excerpt.includes(subtitle))
    {
        out.push(finding("error", "layers", "`excerpt` contains `subtitle` word for word — the standfirst is read directly after it"));
    }

    const opening = normalise(body.split("\n\n").find((block) => block.trim() !== "" && !block.startsWith("#")) ?? "");

    if (excerpt !== "" && opening !== "" && (opening.startsWith(excerpt) || excerpt.startsWith(opening)))
    {
        out.push(finding("warn", "layers", "the body opens on the standfirst — a reader has just read it"));
    }

    for (const heading of body.match(/^##+\s+(references|sources|citations)\s*$/gim) ?? [])
    {
        out.push(finding("error", "apparatus", `\`${heading.trim()}\` duplicates the footer's source list — sources live in the frontmatter and nowhere else`));
    }

    if (/^#\s+/m.test(body.split("\n")[0] ?? ""))
    {
        out.push(finding("error", "body", "the body opens with an `#` heading — the surface renders `title`, so this prints the hed twice"));
    }

    if ((body.match(/^##\s+/gm) ?? []).length === 0)
    {
        out.push(finding("warn", "body", "no `##` sections — a long piece without them has no table of contents and no way in"));
    }

    return out;
}

/**
 * The lines an article's reader meets out of context: the hed, the dek, every section
 * heading and every pull quote. A contrast is at its cheapest there, because nothing around
 * it has earned the reading it denies.
 */
export function articleSlots(meta, body)
{
    const headings = [...body.matchAll(/^#{2,4}\s+(.+)$/gm)].map((match) => match[1]);
    const quotes = [...body.matchAll(/<PullQuote[^>]*>([\s\S]*?)<\/PullQuote>/g)].map((match) => match[1].trim());

    return [meta.title, meta.subtitle, ...headings, ...quotes].filter((slot) => typeof slot === "string" && slot !== "");
}

/**
 * Compile the body exactly as the page does.
 *
 * Not a heuristic: an article is authored MDX and is deliberately *not* entity-escaped,
 * so a bare `<` or `{` in prose is a JSX opener that fails `pnpm run build` with an error
 * naming no source file. Running the real compiler here is the only check that cannot
 * disagree with the build, and it names the file.
 */
export async function checkMdx(body, slug)
{
    const { compileMdx } = await import("nextra/compile");

    try
    {
        await compileMdx(body, { filePath: `articles/${slug}.md` });
        return [];
    }
    catch (cause)
    {
        const line = cause?.line === undefined ? "" : ` (line ${cause.line})`;

        return [finding("error", "mdx", `does not compile${line} — ${String(cause.message).split("\n")[0]}`)];
    }
}

/** Every check for one article, in the order a reader would hit them. */
async function checkArticle(slug, file)
{
    const { body, error, meta } = readArticle(fs.readFileSync(file, "utf8"));

    if (error)
    {
        return [finding("error", "frontmatter", error)];
    }

    return [
        ...checkFrontMatter(meta, slug),
        ...checkSources(meta.sources, body),
        ...checkLayers(meta, body),
        ...checkReveals(body),
        ...checkAntitheses(body, articleSlots(meta, body), ANTITHESIS_CAPS.article),
        ...checkEmphasis(body),
        ...checkDatedClaims(body),
        ...await checkMdx(body, slug),
    ];
}

async function main(argv)
{
    const args = parseArgv(argv);

    if (!fs.existsSync(SOURCE))
    {
        console.error(`No such directory: ${SOURCE}.`);
        process.exit(1);
    }

    const articles = fs.readdirSync(SOURCE).sort()
        .filter((entry) => entry.endsWith(".md"))
        .map((entry) => [entry.replace(/\.md$/, ""), path.join(SOURCE, entry)])
        .filter(([slug]) => !args.only || slug === args.only);

    if (articles.length === 0)
    {
        console.error(`No article matched${args.only ? ` for ${args.only}` : ""} in ${SOURCE}.`);
        process.exit(1);
    }

    let errors = 0;
    let warnings = 0;

    for (const [slug, file] of articles)
    {
        const findings = await checkArticle(slug, file);

        errors += findings.filter((entry) => entry.level === "error").length;
        warnings += findings.filter((entry) => entry.level === "warn").length;

        console.log(`\n${slug} — ${findings.length === 0 ? "clean" : `${findings.length} finding${findings.length === 1 ? "" : "s"}`}`);

        for (const { check, level, message } of findings)
        {
            console.log(`  ${level === "error" ? "✖" : "⚠"} ${check.padEnd(12)} ${message}`);
        }
    }

    console.log(`\n${articles.length} article${articles.length === 1 ? "" : "s"} checked: ${errors} error${errors === 1 ? "" : "s"}, ${warnings} warning${warnings === 1 ? "" : "s"}.`);
    process.exit(errors > 0 ? 1 : 0);
}

// Guarded so the tests can import the checks without running one.
if (process.argv[1] === fileURLToPath(import.meta.url))
{
    await main(process.argv.slice(2));
}
