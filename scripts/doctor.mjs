#!/usr/bin/env node
/**
 * Check an edition against the frontmatter contract and the output format.
 *
 * Run: pnpm run doctor                       # the newest edition
 *      pnpm run doctor -- --only=2026-09-20  # one day
 *      pnpm run doctor -- --since=2026-09-19 # every edition from a date on
 *      pnpm run doctor -- --all              # the whole archive
 *
 * This exists because the run's own step 9 is a model grading its own homework in the
 * context that wrote it, and it passes itself. The 2026-09-20 edition certified "coverage
 * 12 entries with stable ids carried over" while printing two carryover stories whose ids
 * never reached the ledger, and reported its teaser as "~383" when it was 385 — an
 * estimate of a number with a hard boundary. Nothing here estimates.
 *
 * **Errors are things that are provably wrong** — a budget exceeded, a key missing, a
 * carryover whose id never appeared before, a URL that is in the edition but not in the
 * transcript of the run that wrote it. **Warnings are things that are editorially off** —
 * a count outside its usual range, a standfirst that reads like an inventory. A gate that
 * fails on a judgement call is a gate someone switches off, so only errors set the exit
 * code.
 *
 * Editions written before the frontmatter contract have no `teaser`, `topics` or
 * `coverage`. They are not failures; the contract checks are skipped for them and the
 * universal ones still run.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

import { FIND_CATEGORIES, FIND_CATEGORY_IDS, FIND_FACETS_FILE, FIND_FACETS_SINCE, isFindTag, MAX_FIND_TAGS } from "./find-facets.mjs";
import { LEDGER_INDEX_SINCE, storyIndex } from "./story-index.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "bulletins");
const SESSIONS = path.join(ROOT, ".sessions");
const REVIEWS = path.join(ROOT, "reviews");
const FILENAME = /^ai-morning-bulletin-(\d{4}-\d{2}-\d{2})\.md$/;

const BASE_TAGS = ["ai", "bulletin", "news", "morning-briefing"];
const STATUSES = ["new", "escalating", "carryover"];
const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const REQUIRED_KEYS = ["title", "headline", "teaser", "description", "type", "tags", "topics", "coverage"];
const FIND_KINDS = ["post", "repo", "tool"];
const FIND_KEYS = ["id", "kind", "title", "line", "url"];
const FINDS_BUDGET = { min: 3, max: 6 };

/* The first edition the task asked for finds. Before it, a missing list is the archive's
   age, not a defect — the same reason the contract checks skip pre-contract editions. */
const FINDS_SINCE = "2026-10-10";

/* The TL;DR diet. Over November and December 2026 the TL;DR ran a median of 8 bullets of
   29 words, and 305 of its 331 bullets were over 20 words: a skim layer the reader stopped
   at rather than skimmed. From this edition on it is at most five bullets, each about 20
   words with its link on the words that name the story rather than a source in brackets.
   20 is the budget and 25 the hard cap, the same budget-then-cap shape as the headline. */
const TLDR_DIET_SINCE = "2026-12-13";
const TLDR_BUDGET = { bullets: 5, words: 20, wordsCap: 25 };

/* The story cards of Plan 011's card surface. A card opens into a `coverage` entry, which
   carries its link and status, so a card holds only what the entry does not: a kind, a
   headline and a why-it-matters line. Ten is a ceiling, not a quota: the first five are the
   TL;DR's stories, the rest the next new or escalating ones (Plan 013), and the December 2026
   editions moved 8 to 11 such stories a day while six cards showed at most six of them. The
   headline budget is three lines of a phone card; the why's is the TL;DR's twenty words with
   the same 25-word cap. */
const CARDS_SINCE = "2026-12-13";
export const CARD_KINDS = ["launch", "coding", "research", "policy", "business", "security"];
const CARD_KEYS = ["story", "kind", "headline", "why"];
const CARDS_BUDGET = { min: 3, max: 10, headline: 75, headlineCap: 90, why: 20, whyCap: 25 };

/* A card's `analysis`: what the edition makes of the story, for its story page. The page finds
   the story's own section by its link, but never the strategic read or the Big Picture
   synthesis, which cite none; this is that layer, per story. 60 to 120 words is a paragraph a
   phone shows without scrolling past it; 150 is the cap. */
const ANALYSIS_SINCE = "2026-12-15";
const ANALYSIS_BUDGET = { min: 60, words: 120, wordsCap: 150 };

/* Story titles: a short stable name per story, for the story pages' headline, `/stories/` and
   the story index, where a story with no card had only its 20-45-word ledger line. 60 is the
   budget, which a story-page hed sets in two lines on a phone; 80 is the cap. Required on what
   an edition moved, optional on a carryover, which keeps the title the index already holds. */
const TITLES_SINCE = "2026-12-14";
const TITLE_BUDGET = { chars: 60, charsCap: 80 };

/* Sections the format calls for on any morning. The conditional ones — Breaking today,
   The Big Picture, Big-lab launch, Still developing — are absent on a slow day by design
   and are not checked for. */
const REQUIRED_SECTIONS = [
    "TL;DR",
    "The strategic read",
    "Models on the move",
    "AI & Coding",
    "New apps & services",
    "What to watch this week",
    "Notable context & opinion",
];

/* The layers a reader passes through before reaching any detail. They restate each
   other far more than any of them restates a section below — see checkRestatement. */
const SUMMARY_LAYERS = ["teaser", "TL;DR", "strategic read", "Big Picture"];

/* Words too common to make a phrase distinctive. Short enough to stay readable: the
   check wants repeated *claims*, and a claim survives losing its function words. */
const FILLER = new Set("a an and are as at be been but by can could for from had has have in is it its ll not of on or re s so t than that the then this to ve was were will with".split(" "));

/** `--key=value` / `--flag` parsed into a flat record. */
export function parseArgv(argv)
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

/** One finding. `level` decides the exit code; `check` names the rule that produced it. */
export function finding(level, check, message)
{
    return { check, level, message };
}

/** Split a bulletin into its parsed frontmatter and its body. */
export function readEdition(source)
{
    const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source);

    if (!match)
    {
        return { body: source, error: "no frontmatter block", meta: undefined };
    }

    try
    {
        return { body: match[2], meta: YAML.parse(match[1]) ?? {} };
    }
    catch (cause)
    {
        return { body: match[2], error: `frontmatter is not valid YAML: ${cause.message}`, meta: undefined };
    }
}

/**
 * Characters a reader sees, with YAML's folding undone.
 *
 * The budgets are measured against the rendered string, not the source lines: a folded
 * scalar carries newlines the site never shows.
 */
export function measure(value)
{
    return typeof value === "string" ? value.replace(/\s+/g, " ").trim().length : 0;
}

/** Weekday name the masthead should carry for a date, in the site's locale. */
export function weekdayFor(date)
{
    return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", weekday: "long" });
}

/** The long date form the editions before the contract used: `July 8, 2026`. */
export function longDateFor(date)
{
    return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { day: "numeric", month: "long", timeZone: "UTC", year: "numeric" });
}

/** Contract checks on the frontmatter: presence, measured budgets, and the ledger's shape. */
export function checkFrontMatter(meta, date)
{
    const out = [];

    for (const key of REQUIRED_KEYS)
    {
        if (meta[key] === undefined || meta[key] === null)
        {
            out.push(finding("error", "frontmatter", `missing \`${key}\``));
        }
    }

    if (meta.title !== `AI Morning Bulletin — ${date}`)
    {
        out.push(finding("error", "title", `must be exactly "AI Morning Bulletin — ${date}", got ${JSON.stringify(meta.title)}`));
    }

    if (meta.type !== "note")
    {
        out.push(finding("error", "type", `must be "note", got ${JSON.stringify(meta.type)}`));
    }

    const headline = measure(meta.headline);

    if (headline > 90)
    {
        out.push(finding("error", "headline", `${headline} chars, over the hard cap of 90`));
    }
    else if (headline > 80)
    {
        out.push(finding("warn", "headline", `${headline} chars, over the 80 budget — it will set to three lines`));
    }

    if (typeof meta.headline === "string" && (meta.headline.includes(date) || meta.headline.includes("AI Morning Bulletin")))
    {
        out.push(finding("error", "headline", "repeats the date or the masthead, which `title` already carries"));
    }

    /* 390 is where the front page's hero clamp starts dropping words: five lines of a
       68ch measure at 18px, which is ~77 characters to the line. Over it the standfirst
       is provably truncated; under 320 it merely reads thin. */
    const teaser = measure(meta.teaser);

    if (teaser > 390)
    {
        out.push(finding("error", "teaser", `${teaser} chars — the hero clamps at ~390 and will drop the end`));
    }
    else if (teaser > 0 && teaser < 320)
    {
        out.push(finding("warn", "teaser", `${teaser} chars, under the 320 budget — the hero has room it is not using`));
    }

    if (typeof meta.teaser === "string" && (meta.teaser.match(/;/g) ?? []).length >= 2)
    {
        out.push(finding("warn", "teaser", "two or more semicolons — read it aloud, this is a ledger wearing a standfirst's clothes"));
    }

    const description = measure(meta.description);

    if (description > 155)
    {
        out.push(finding("error", "description", `${description} chars — Google truncates at 155`));
    }

    const tags = Array.isArray(meta.tags) ? meta.tags : [];

    for (const base of BASE_TAGS)
    {
        if (!tags.includes(base))
        {
            out.push(finding("error", "tags", `missing the base tag \`${base}\``));
        }
    }

    if (tags.length > BASE_TAGS.length)
    {
        out.push(finding("warn", "tags", `${tags.length} tags — topical ones belong in \`topics\` now`));
    }

    const topics = Array.isArray(meta.topics) ? meta.topics : [];

    if (topics.length < 2 || topics.length > 5)
    {
        out.push(finding("warn", "topics", `${topics.length} topics, outside the 2-5 range`));
    }

    for (const topic of topics)
    {
        if (!KEBAB.test(String(topic)))
        {
            out.push(finding("error", "topics", `\`${topic}\` is not kebab-case`));
        }
    }

    return [...out, ...checkCoverageShape(meta.coverage)];
}

/** The ledger's own shape, before anything is compared against other editions. */
function checkCoverageShape(coverage)
{
    const out = [];

    if (!Array.isArray(coverage))
    {
        return coverage === undefined ? out : [finding("error", "coverage", "must be a list")];
    }

    const seen = new Set();
    let treated = 0;

    for (const [index, entry] of coverage.entries())
    {
        const where = `entry ${index + 1}${entry?.id ? ` (\`${entry.id}\`)` : ""}`;

        for (const key of ["id", "line", "url", "status"])
        {
            if (!entry?.[key])
            {
                out.push(finding("error", "coverage", `${where} is missing \`${key}\``));
            }
        }

        if (entry?.id)
        {
            if (!KEBAB.test(entry.id))
            {
                out.push(finding("error", "coverage", `${where}: id is not kebab-case`));
            }

            if (/\d{4}|\bjan|\bfeb|\bmar|\bapr|\bjun|\bjul|\baug|\bsep|\boct|\bnov|\bdec/.test(entry.id))
            {
                out.push(finding("error", "coverage", `${where}: id carries a date, so tomorrow cannot match it`));
            }

            if (seen.has(entry.id))
            {
                out.push(finding("error", "coverage", `${where}: duplicate id`));
            }

            seen.add(entry.id);
        }

        if (entry?.status && !STATUSES.includes(entry.status))
        {
            out.push(finding("error", "coverage", `${where}: status \`${entry.status}\` is not one of ${STATUSES.join(", ")}`));
        }

        if (entry?.url && !/^https?:\/\//.test(entry.url))
        {
            out.push(finding("error", "coverage", `${where}: url is not absolute`));
        }

        if (entry?.line && /\[[^\]]*\]\(/.test(entry.line))
        {
            out.push(finding("error", "coverage", `${where}: line carries a markdown link; the url has its own field`));
        }

        if (entry?.status === "new" || entry?.status === "escalating")
        {
            treated += 1;
        }
    }

    if (coverage.length < 8)
    {
        out.push(finding("warn", "coverage", `${coverage.length} entries, under the 8 the ledger usually carries`));
    }

    if (treated > 12)
    {
        out.push(finding("warn", "coverage", `${treated} treated stories, over the 8-12 the ledger budgets for`));
    }

    return out;
}

/**
 * The output format: masthead, epigraph, section headers, and the things that must never leak.
 *
 * `strict` is off for the editions written before the contract, which spell the masthead
 * date out in full and whose TL;DR bullets carry no links at all. Those are not defects —
 * they are editions that predate the rule, and a sweep that calls seventy of them broken
 * is a sweep nobody runs twice.
 */
export function checkBody(body, date, strict)
{
    const out = [];
    const lines = body.split("\n");
    const masthead = lines.find((line) => line.startsWith("# "));
    const weekday = weekdayFor(date);

    if (!masthead)
    {
        out.push(finding("error", "masthead", "no `# ` heading"));
    }
    else
    {
        if (!masthead.includes(date) && !masthead.includes(longDateFor(date)))
        {
            out.push(finding("error", "masthead", `does not carry ${date}: ${masthead}`));
        }
        else if (strict && !masthead.includes(date))
        {
            out.push(finding("error", "masthead", `spells the date out; the format is \`<Weekday>, ${date}\`: ${masthead}`));
        }

        if (!masthead.includes(weekday))
        {
            out.push(finding("error", "masthead", `${date} is a ${weekday}, which the masthead does not say: ${masthead}`));
        }
    }

    const epigraph = lines.findIndex((line) => line.startsWith("> "));

    if (epigraph === -1)
    {
        out.push(finding("warn", "epigraph", "no quote block under the masthead"));
    }

    for (const [pattern, message] of [
        [/\[\[doc:/, "a `[[doc:...]]` wikilink — the bulletin is public-facing and must read as self-contained"],
        [/Sources this edition:/i, "a `Sources this edition:` line, which the format removed"],
        [/no-fluff, high-signal/i, "the retired static tagline"],
        [/^\s*\*Compiled/m, "a `*Compiled …*` footer, which the format forbids"],
        [/\/Users\/|~\/\.botbandit|\.sessions\//, "a local filesystem path"],
        [/bulletins\/ai-morning-bulletin-/, "an internal source path"],
    ])
    {
        if (pattern.test(body))
        {
            out.push(finding("error", "leakage", `body contains ${message}`));
        }
    }

    for (const heading of lines.filter((line) => /^##\s/.test(line)))
    {
        if (/strategic read/i.test(heading) && !/^##\s+\S+\s+The strategic read\s*$/.test(heading) && !/^##\s+The strategic read\s*$/.test(heading))
        {
            out.push(finding("error", "sections", `the strategic read header carries a subtitle: ${heading}`));
        }
    }

    for (const section of REQUIRED_SECTIONS)
    {
        if (!lines.some((line) => line.startsWith("## ") && line.includes(section)))
        {
            out.push(finding("warn", "sections", `no \`${section}\` section`));
        }
    }

    if (/\n---\s*$/.test(body.trimEnd() + "\n"))
    {
        out.push(finding("warn", "footer", "ends on a `---` divider, which is how a footer starts"));
    }

    const doubled = doubledListMarkers(body);

    if (doubled.length > 0)
    {
        out.push(finding("error", "markdown", `${doubled.length} line${doubled.length === 1 ? " starts" : "s start"} with two list markers, which renders as a list nested inside an empty item: ${doubled[0].trim().slice(0, 60)}…`));
    }

    return strict ? [...out, ...checkTldr(body, date), ...checkStillDeveloping(body)] : out;
}

/**
 * Lines that open with two list markers, such as `- - **Apple announced…**`.
 *
 * 2026-10-28 published one in its TL;DR and the proofread read past it. Fenced code is
 * skipped, and so is `* * *`, which is a thematic break rather than a list.
 */
export function doubledListMarkers(body)
{
    let fenced = false;

    return body.split("\n").filter((line) =>
    {
        if (/^\s*(```|~~~)/.test(line))
        {
            fenced = !fenced;
            return false;
        }

        return !fenced && /^\s*(?:[-*+]|\d+\.)\s+[-*+](?:\s|$)/.test(line) && !/^\s*([-*_])(?:\s*\1){2,}\s*$/.test(line);
    });
}

/**
 * 🔁 Still developing prints at most six, and none of them says nothing happened.
 *
 * The section grows on its own unless something prunes it — every carryover is a
 * candidate and none of them ever finishes. The 2026-09-21 edition printed eleven
 * bullets, and all eleven reported that there was no news.
 */
export function checkStillDeveloping(body)
{
    const out = [];
    const bullets = sectionBullets(body, "Still developing");

    if (bullets.length > 6)
    {
        out.push(finding("warn", "still-developing", `${bullets.length} bullets, over the six the format prints — retire the ones with nothing at stake this week`));
    }

    /* Not "does this read as filler", which is a judgement, but "does it say outright
       that there is no news", which is a phrase. */
    const idle = bullets.filter((bullet) => /no new |nothing new|stayed in |remained |awaited |held as |unchanged/i.test(bullet));

    if (idle.length > 0)
    {
        out.push(finding("warn", "still-developing", `${idle.length} of ${bullets.length} bullets report that nothing happened — that is a status board, not an ongoing story`));
    }

    return out;
}

/**
 * The bullets of one `##` section, by a substring of its heading.
 *
 * Split rather than matched to the next heading: a lazy match needs an end anchor, and
 * the obvious one is a last-section trap — `\Z` is not JavaScript, so it reads as a
 * literal "Z" and cuts 🔁 Still developing short at the first mention of Z.ai.
 */
export function sectionBullets(body, heading)
{
    const section = body.split(/^##\s/m).find((chunk) => chunk.split("\n")[0].includes(heading));

    return section === undefined ? [] : section.split(/\n(?=- )/).filter((chunk) => chunk.startsWith("- "));
}

/** Prose reduced to the words that make a phrase distinctive. */
function contentWords(text)
{
    return String(text ?? "")
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/https?:\/\/\S+/gu, " ")
        .replace(/[^A-Za-z0-9 ]/gu, " ")
        .toLowerCase()
        .split(/\s+/)
        .filter((word) => word.length > 0 && !FILLER.has(word));
}

/** The standfirst, then one entry per `##` section, each named as a reader would name it. */
function layersOf(teaser, body)
{
    const out = [{ name: "teaser", words: contentWords(teaser) }];

    for (const chunk of body.split(/^##\s/mu).slice(1))
    {
        const [head, ...rest] = chunk.split("\n");
        const name = head.replace(/[*#`]/gu, "").replace(/[\p{Extended_Pictographic}️]/gu, "").split(/[—:]/u)[0].trim();

        out.push({ name, words: contentWords(rest.join(" ")) });
    }

    return out;
}

/** Two phrases welded at their overlap, or `undefined` when they do not overlap. */
function welded(left, right)
{
    const a = left.split(" ");
    const b = right.split(" ");

    if (a.slice(-2).join(" ") === b.slice(0, 2).join(" ")) { return [...a, ...b.slice(2)].join(" "); }
    if (b.slice(-2).join(" ") === a.slice(0, 2).join(" ")) { return [...b, ...a.slice(2)].join(" "); }

    return undefined;
}

/**
 * Overlapping n-grams from the same layers collapsed into the phrase they spell.
 *
 * "researching recursive self" and "recursive self improvement" are one repetition,
 * and reporting them as two hides how long the restated phrase actually is.
 */
function weld(repeated)
{
    const out = [];

    for (const [phrase, names] of repeated)
    {
        const key = names.join("|");
        const grown = out.find((entry) => entry.key === key && welded(entry.phrase, phrase) !== undefined);

        if (grown === undefined) { out.push({ key, names, phrase }); }
        else { grown.phrase = welded(grown.phrase, phrase); }
    }

    return out;
}

/**
 * The same claim told over and over as the reader moves down the page.
 *
 * The four summary layers each compress the whole day, and nothing in the format says
 * what one may contain that the others may not — so on a day with a dominant story all
 * four restate its framing before the reader reaches the section that has the detail.
 * Measured over the ledgered editions, the three worst-restating pairs are all inside
 * that stack.
 *
 * Naming a story is free: a reader needs the name to follow it across layers, and the
 * ledger already says what the names are. What must not repeat is the claim.
 */
export function checkRestatement(meta, body)
{
    const named = new Set((meta.coverage ?? []).flatMap((entry) => String(entry?.id ?? "").split("-")));
    const where = new Map();

    for (const layer of layersOf(meta.teaser, body))
    {
        const seen = new Set();

        for (let index = 0; index + 3 <= layer.words.length; index++)
        {
            const gram = layer.words.slice(index, index + 3);

            if (!gram.every((word) => named.has(word)))
            {
                seen.add(gram.join(" "));
            }
        }

        for (const gram of seen)
        {
            where.set(gram, [...(where.get(gram) ?? []), layer.name]);
        }
    }

    const summary = (name) => SUMMARY_LAYERS.some((layer) => name.includes(layer));
    const repeated = [...where]
        .filter(([, names]) => names.length >= 3 && names.filter(summary).length >= 2)
        .sort((left, right) => right[1].length - left[1].length || left[0].localeCompare(right[0]));

    /* Ranked only once the welding is done: how much got restated is the length of the
       phrase it spells, which no single n-gram knows. */
    const worst = weld(repeated).sort((left, right) =>
        right.names.length - left.names.length || right.phrase.length - left.phrase.length);

    return worst.slice(0, 5).map(({ names, phrase }) =>
        finding("warn", "restatement", `"${phrase}" is told again in ${names.length} layers (${names.join(", ")}) — state it once, where the detail is`));
}

/**
 * Every TL;DR bullet carries exactly one link — the skim layer's whole contract — and from
 * the diet on, the section keeps to its budget of bullets and words.
 */
function checkTldr(body, date)
{
    const out = [];
    const bullets = sectionBullets(body, "TL;DR");

    for (const bullet of bullets)
    {
        const links = bullet.match(/\]\(https?:\/\/[^)]+\)/g) ?? [];
        const excerpt = `${bullet.slice(0, 70).replace(/\n/g, " ")}…`;

        if (links.length !== 1)
        {
            out.push(finding("error", "tldr", `a bullet carries ${links.length} links, not 1: ${excerpt}`));
        }

        if (date < TLDR_DIET_SINCE)
        {
            continue;
        }

        const words = bulletWords(bullet);

        if (words > TLDR_BUDGET.wordsCap)
        {
            out.push(finding("error", "tldr", `a bullet runs ${words} words, over the hard cap of ${TLDR_BUDGET.wordsCap}: ${excerpt}`));
        }
        else if (words > TLDR_BUDGET.words)
        {
            out.push(finding("warn", "tldr", `a bullet runs ${words} words, over the ${TLDR_BUDGET.words} budget: ${excerpt}`));
        }

        if (/\(\s*\[[^\]]*\]\(https?:\/\/[^)]+\)\s*\)\W*$/.test(bullet.trim()))
        {
            out.push(finding("warn", "tldr", `a bullet ends on its source in brackets — put the link on the words that name the story: ${excerpt}`));
        }
    }

    if (date >= TLDR_DIET_SINCE && bullets.length > TLDR_BUDGET.bullets)
    {
        out.push(finding("error", "tldr", `${bullets.length} bullets, over the budget of ${TLDR_BUDGET.bullets}`));
    }

    return out;
}

/** Words in a list item as a reader sees them: link text kept, URLs and markup dropped. */
export function bulletWords(bullet)
{
    return bullet
        .replace(/^-\s+/, "")
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .split(/\s+/)
        .filter((token) => /[\p{L}\p{N}]/u.test(token))
        .length;
}

/**
 * Compare the ledger against the editions before it.
 *
 * A `carryover` or `escalating` id nobody has seen is a continuity claim with no
 * precedent; a `new` id that has appeared before restarts a serial the reader was
 * following. Both are invisible to a reader and to the build, and both are one set
 * comparison away from being caught.
 */
export function checkLedgerHistory(coverage, history, provable, streaks = new Map(), printed = new Set(), held = new Set())
{
    const out = [];

    for (const [id, streak] of streaks)
    {
        /* Only when the story is still on the page. The streak alone says the rule
           applies, not that it was broken — and a warning that fires on an edition which
           obeyed is one nobody reads by the second week. A pending date overrides the
           count — that is the floor `checkDatedCarryovers` enforces, and warning here too
           would make the two rules disagree about the same bullet. */
        if (streak >= 3 && printed.has(id) && !held.has(id))
        {
            out.push(finding("warn", "dormant", `\`${id}\` is still printed on carryover ${streak} in a row — keep the ledger entry, drop the bullet`));
        }
    }

    for (const entry of Array.isArray(coverage) ? coverage : [])
    {
        const before = history.get(entry?.id);

        if ((entry?.status === "carryover" || entry?.status === "escalating") && !before)
        {
            /* Only provable once every edition in the lookback carries a ledger. Before
               that a story genuinely covered in a pre-contract edition has nowhere to
               have been recorded, and the finding says more about the archive than the
               edition. It stops being a warning on its own, as the window fills. */
            out.push(provable
                ? finding("error", "continuity", `\`${entry.id}\` is ${entry.status} but appears in no earlier ledger`)
                : finding("warn", "continuity", `\`${entry.id}\` is ${entry.status} with no earlier ledger entry — unprovable while the lookback predates the contract`));
        }

        if (entry?.status === "new" && before)
        {
            out.push(finding("error", "continuity", `\`${entry.id}\` is new but was covered on ${before.join(", ")} — the serial restarts`));
        }
    }

    return out;
}

/**
 * The ledger ids a reader would say are printed in 🔁 Still developing.
 *
 * Two tiers, because they carry different confidence. An absent or empty section is
 * exact: nothing is printed, so no id is, and that is the common case now that stories
 * retire. With bullets present the join is a prose match on the id's own words — the
 * ledger records no line number, and asking the run to emit one would be a field with a
 * second consumer. A miss only silences a warning, which is why the heuristic is allowed
 * to be one.
 */
export function printedIds(coverage, body)
{
    const raw = sectionBullets(body, "Still developing");

    if (raw.length === 0)
    {
        return new Set();
    }

    /* A bullet that links the exact URL a ledger entry records is that entry, and no
       prose match can outrank it. Words alone missed it on 2026-10-16: "cruel" is not
       `cruelty`, so `anthropic-cruelty-ban` read as unprinted while the same bullet
       ("Anthropic … its models") counted for `anthropic-new-model-ipo` — one bullet,
       two wrong warnings. Only a bullet with no such link falls through to the words. */
    const byUrl = new Map();

    for (const entry of Array.isArray(coverage) ? coverage : [])
    {
        if (entry?.id && entry?.url)
        {
            byUrl.set(urlKey(entry.url), [...byUrl.get(urlKey(entry.url)) ?? [], String(entry.id)]);
        }
    }

    const printed = new Set();
    const unlinked = [];

    for (const bullet of raw)
    {
        const ids = [...bullet.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].flatMap((match) => byUrl.get(urlKey(match[1])) ?? []);

        if (ids.length > 0)
        {
            ids.forEach((id) => printed.add(id));
        }
        else
        {
            unlinked.push(bullet);
        }
    }

    /* Link targets are dropped before matching: a URL slug is not something the reader
       sees, and `…-muse-instinct-grok-apple` once made `xai-grok-4-7` count as printed. */
    const bullets = unlinked.map((bullet) => bullet.replace(/\]\([^)]*\)/g, "]").replace(/https?:\/\/\S+/g, "").toLowerCase());

    /* A bullet is one story, so it counts for the id it matches best, not for every id
       it brushes against. The ledger keeps retired stories, so most ids share a maker or
       a noun with some bullet: `openai-agent-platform` once counted as printed because a
       bullet about another OpenAI agent product said "OpenAI" and "agents". The bold lead
       names the story, so a match there ranks first and the rest of the bullet breaks a
       tie. Ids drop punctuation and prose keeps it (`openai-gpt55-retirement` is
       "GPT-5.5"), so each word is also tried against the text with it stripped. */
    const candidates = (Array.isArray(coverage) ? coverage : []).map((entry) =>
    {
        const id = String(entry?.id ?? "");
        const words = id.split("-").filter((word) => word.length >= 4 && !FILLER.has(word));

        return { id, needed: words.length < 2 ? words.length : Math.max(2, Math.ceil(words.length / 2)), words };
    }).filter((candidate) => candidate.words.length > 0);
    const hits = (words, text) => words.filter((word) => text.includes(word) || text.replace(/[^a-z0-9]/g, "").includes(word)).length;

    for (const bullet of bullets)
    {
        const lead = bullet.match(/\*\*([^*]+)\*\*/)?.[1] ?? "";
        const scored = candidates
            .map((candidate) => ({ ...candidate, all: hits(candidate.words, bullet), lead: hits(candidate.words, lead) / candidate.words.length }))
            .filter((candidate) => candidate.all >= candidate.needed)
            .map((candidate) => ({ ...candidate, rank: candidate.lead * 10 + candidate.all / candidate.words.length }));
        const best = Math.max(...scored.map((candidate) => candidate.rank));

        for (const candidate of scored.filter((candidate) => candidate.rank === best))
        {
            printed.add(candidate.id);
        }
    }

    return printed;
}

/**
 * A card's `headline`, `why` and `analysis` against their length limits.
 *
 * Shared with `doctor:wire`, so a card the wire adds meets the morning's limits. Whether a
 * field may be missing is the caller's rule. `check` is the name the findings go under.
 */
export function checkCardText(card, where, check)
{
    const out = [];

    const headline = measure(card?.headline);

    if (headline > CARDS_BUDGET.headlineCap)
    {
        out.push(finding("error", check, `${where}: headline is ${headline} chars, over the hard cap of ${CARDS_BUDGET.headlineCap}`));
    }
    else if (headline > CARDS_BUDGET.headline)
    {
        out.push(finding("warn", check, `${where}: headline is ${headline} chars, over the ${CARDS_BUDGET.headline} budget — a phone card sets it at four lines`));
    }

    const why = typeof card?.why === "string" ? bulletWords(card.why) : 0;

    if (why > CARDS_BUDGET.whyCap)
    {
        out.push(finding("error", check, `${where}: why runs ${why} words, over the hard cap of ${CARDS_BUDGET.whyCap}`));
    }
    else if (why > CARDS_BUDGET.why)
    {
        out.push(finding("warn", check, `${where}: why runs ${why} words, over the ${CARDS_BUDGET.why} budget`));
    }

    const analysis = typeof card?.analysis === "string" ? bulletWords(card.analysis) : 0;

    if (analysis > ANALYSIS_BUDGET.wordsCap)
    {
        out.push(finding("error", check, `${where}: analysis runs ${analysis} words, over the hard cap of ${ANALYSIS_BUDGET.wordsCap}`));
    }
    else if (analysis > ANALYSIS_BUDGET.words)
    {
        out.push(finding("warn", check, `${where}: analysis runs ${analysis} words, over the ${ANALYSIS_BUDGET.words} budget`));
    }
    else if (analysis > 0 && analysis < ANALYSIS_BUDGET.min)
    {
        out.push(finding("warn", check, `${where}: analysis runs ${analysis} words, under the ${ANALYSIS_BUDGET.min} that make it more than a second why`));
    }

    return out;
}

/**
 * The story cards against the edition's own ledger and TL;DR.
 *
 * Before `CARDS_SINCE` the field did not exist, so its absence is the archive's age. The
 * TL;DR cross-check is a warning: the cards are the TL;DR's stories plus at most one, so a
 * bullet whose story has no card is usually a card forgotten, but the deck is the editor's.
 * From `ANALYSIS_SINCE` each card also carries an `analysis`.
 */
export function checkCards(meta, body, date)
{
    if (date < CARDS_SINCE)
    {
        return [];
    }

    const cards = meta.cards;

    if (cards === undefined || cards === null)
    {
        return [finding("error", "cards", `missing \`cards\` — the story cards are part of the format from ${CARDS_SINCE}`)];
    }

    if (!Array.isArray(cards))
    {
        return [finding("error", "cards", "`cards` is not a list")];
    }

    const out = [];
    const ledger = new Map((Array.isArray(meta.coverage) ? meta.coverage : []).filter((entry) => entry?.id).map((entry) => [entry.id, entry]));
    const seen = new Set();

    if (cards.length > CARDS_BUDGET.max)
    {
        out.push(finding("error", "cards", `${cards.length} cards, over the cap of ${CARDS_BUDGET.max} — a deck past the day's top stories is restating minor ones`));
    }
    else if (cards.length < CARDS_BUDGET.min)
    {
        out.push(finding("warn", "cards", `${cards.length} card${cards.length === 1 ? "" : "s"}, under the ${CARDS_BUDGET.min} a deck usually leads with`));
    }

    for (const [index, card] of cards.entries())
    {
        const where = `card ${index + 1}${card?.story ? ` (\`${card.story}\`)` : ""}`;

        for (const key of CARD_KEYS)
        {
            if (!card?.[key])
            {
                out.push(finding("error", "cards", `${where} is missing \`${key}\``));
            }
        }

        if (card?.kind && !CARD_KINDS.includes(card.kind))
        {
            out.push(finding("error", "cards", `${where}: kind \`${card.kind}\` is not one of ${CARD_KINDS.join(", ")}`));
        }

        if (card?.story)
        {
            const entry = ledger.get(card.story);

            if (!entry)
            {
                out.push(finding("error", "cards", `${where}: no \`coverage\` entry has this id, so the card opens into nothing`));
            }
            else if (entry.status === "carryover")
            {
                out.push(finding("error", "cards", `${where}: the story is a carryover — it belongs in 🔁 Still developing, not on a card`));
            }

            if (seen.has(card.story))
            {
                out.push(finding("error", "cards", `${where}: a second card for the same story`));
            }

            seen.add(card.story);
        }

        if (date >= ANALYSIS_SINCE && !card?.analysis)
        {
            out.push(finding("error", "cards", `${where} is missing \`analysis\` — the card's story page prints it, from ${ANALYSIS_SINCE}`));
        }

        for (const key of ["headline", "why", "analysis"])
        {
            if (typeof card?.[key] === "string" && /\[[^\]]*\]\(|https?:\/\//.test(card[key]))
            {
                out.push(finding("error", "cards", `${where}: \`${key}\` carries a link; the story's \`coverage\` entry holds it`));
            }
        }

        out.push(...checkCardText(card, where, "cards"));
    }

    const byUrl = new Map([...ledger.values()].filter((entry) => entry.url).map((entry) => [urlKey(entry.url), entry.id]));

    for (const bullet of sectionBullets(body, "TL;DR"))
    {
        const story = collectUrls(bullet).map((url) => byUrl.get(urlKey(url))).find(Boolean);

        if (story && !seen.has(story))
        {
            out.push(finding("warn", "cards", `the TL;DR links \`${story}\` and the deck has no card for it`));
        }
    }

    return out;
}

/* Capitalised words a story title carries that name nothing: "AI" is in half the titles, so a
   headline matching on it would pass while withholding the product. */
const GENERIC_NAMES = new Set(["ai"]);

/** A word lowercased, with its possessive and surrounding punctuation stripped. */
function nameWord(word)
{
    return word.replace(/[’']s$/u, "").replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "").toLowerCase();
}

/**
 * The proper names in a story title: its capitalised words other than the first, which sentence
 * case capitalises anyway and which is usually the actor, and other than a possessive actor
 * ("Anthropic and Arm's …"). A hyphenated word gives its capitalised parts ("Claude-assisted").
 * A title that is nothing but its actor ("Opensky") keeps it.
 */
export function titleNames(title)
{
    const words = title.split(/\s+/).filter(Boolean);
    const capitalised = (word) => /^[^\p{L}\p{N}]*\p{Lu}/u.test(word);
    const names = words.slice(1)
        .filter((word) => capitalised(word) && !/[’']s$/u.test(word))
        .flatMap((word) => word.split(/[-/–]/).filter(capitalised))
        .map(nameWord)
        .filter((word) => word && !GENERIC_NAMES.has(word));

    return names.length > 0 ? [...new Set(names)] : [nameWord(words[0] ?? "")].filter(Boolean);
}

/** Whether `name` (lowercased) starts a word in `text` and ends at anything but a letter, so "qwen" is in "Qwen4-Max". */
function hasWord(text, name)
{
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    return new RegExp(`(^|[^\\p{L}\\p{N}])${escaped}($|[^\\p{L}])`, "u").test(text.toLowerCase());
}

/**
 * Each card's headline, and the edition's against its lead card, names the story it is about.
 *
 * On 2026-12-17 the edition led with Gemini Titanium and neither headline said so ("Google
 * gates a frontier cyber model behind approved partners"), though the story's title, its line
 * and the previous evening's wire all named it. A headline passes when it carries any proper
 * name from its story's `coverage` title. A warning: sometimes the actor alone is the headline.
 */
export function checkHeadlineNames(meta, date)
{
    if (date < TITLES_SINCE || !Array.isArray(meta.cards) || !Array.isArray(meta.coverage))
    {
        return [];
    }

    const titles = new Map(meta.coverage.filter((entry) => entry?.id && typeof entry.title === "string" && entry.title.trim()).map((entry) => [entry.id, entry.title]));
    const out = [];
    const check = (headline, story, where) =>
    {
        const title = titles.get(story);

        if (typeof headline !== "string" || !title)
        {
            return;
        }

        const names = titleNames(title);

        if (names.length > 0 && !names.some((name) => hasWord(headline, name)))
        {
            out.push(finding("warn", "names", `${where} names none of ${names.map((name) => `"${name}"`).join(", ")} from its story's title "${title}" — a named thing goes in the headline`));
        }
    };

    check(meta.headline, meta.cards[0]?.story, "the edition headline");

    for (const [index, card] of meta.cards.entries())
    {
        check(card?.headline, card?.story, `card ${index + 1}${card?.story ? ` (\`${card.story}\`)` : ""}`);
    }

    return out;
}

/**
 * Every `coverage` entry's `title`: present where the edition moved a story, short, no link.
 *
 * Before `TITLES_SINCE` the field did not exist, so a missing title is the archive's age, and
 * those stories take theirs from `data/story-titles.json`. Whether a title names the story
 * rather than the day's development, and whether it reuses the index's, is left to the run's
 * step 9: a changed title is right when an escalation changed what the story is.
 */
export function checkTitles(coverage, date)
{
    if (date < TITLES_SINCE || !Array.isArray(coverage))
    {
        return [];
    }

    const out = [];

    for (const [index, entry] of coverage.entries())
    {
        const where = `entry ${index + 1}${entry?.id ? ` (\`${entry.id}\`)` : ""}`;
        const title = entry?.title;

        if (title === undefined || title === null || (typeof title === "string" && title.trim() === ""))
        {
            if (entry?.status === "new" || entry?.status === "escalating")
            {
                out.push(finding("error", "titles", `${where} is ${entry.status} and has no \`title\` — every story the edition moves carries its short name`));
            }

            continue;
        }

        if (typeof title !== "string")
        {
            out.push(finding("error", "titles", `${where}: title is not a string`));
            continue;
        }

        if (/\[[^\]]*\]\(|https?:\/\//.test(title))
        {
            out.push(finding("error", "titles", `${where}: title carries a link; the url has its own field`));
        }

        const length = measure(title);

        if (length > TITLE_BUDGET.charsCap)
        {
            out.push(finding("error", "titles", `${where}: title is ${length} chars, over the hard cap of ${TITLE_BUDGET.charsCap}`));
        }
        else if (length > TITLE_BUDGET.chars)
        {
            out.push(finding("warn", "titles", `${where}: title is ${length} chars, over the ${TITLE_BUDGET.chars} budget — name the story, not the day's development`));
        }
    }

    return out;
}

const MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept?|Oct|Nov|Dec";
const DATED = new RegExp(`\\b(${MONTHS})\\.?\\s+(\\d{1,2})\\b`, "i");
const HORIZON_DAYS = 30;

/**
 * The floor under **Retiring a carryover**: a pending date keeps a story on the page.
 *
 * The rule has a ceiling — six bullets, nothing on its third strike — and until now no
 * floor, so the safe move was always to print less. That asymmetry is invisible in a way
 * the old one was not: eleven bullets look bloated, but the bullet that was never printed
 * looks like nothing at all. On 2026-09-22 the section was dropped whole while two
 * carryovers held dated commitments, one of them nine days out.
 *
 * Only day-precision dates count. A bare year is a plan, not a commitment, and beyond the
 * horizon a date is scheduled rather than pending — it re-enters on its own as it nears,
 * which is the property that keeps this from nagging for a year about 2027.
 */
export function checkDatedCarryovers(coverage, body, date)
{
    const printed = printedIds(coverage, body);

    return [...pendingCarryovers(coverage, date)]
        .filter(([id]) => !printed.has(id))
        .map(([id, { phrase, days }]) =>
            finding("warn", "pending", `\`${id}\` is carryover with ${phrase} pending in ${days} day${days === 1 ? "" : "s"} and is not printed — a dated commitment is what 🔁 Still developing is for`));
}

/**
 * The stories `checkDatedCarryovers` weighs: this edition's ledger, plus every story the index
 * remembers that the ledger leaves out, as the carryover it would be today.
 *
 * Before the cut-over the ledger already held every story ever covered. After it, a retired
 * story is in no ledger but the index, and a dated commitment in its last line is exactly
 * what the floor under **Retiring a carryover** exists to keep on the page.
 */
export function carryoverCandidates(coverage, history, date)
{
    const ledger = Array.isArray(coverage) ? coverage : [];

    if (date < LEDGER_INDEX_SINCE)
    {
        return ledger;
    }

    const listed = new Set(ledger.map((entry) => entry?.id));
    const remembered = [...storyIndex(history.filter((edition) => edition.date < date)).values()]
        .filter((story) => !listed.has(story.id))
        .map((story) => ({ id: story.id, line: story.line, status: "carryover", url: story.url }));

    return [...ledger, ...remembered];
}

/** The most entries a ledger of what one edition covered plausibly needs: 12 treated, plus printed carryovers. */
const LEDGER_CAP = 24;

/**
 * A ledger that went back to carrying every story forward.
 *
 * From the cut-over the index is the memory, so an edition's ledger is the 8-12 stories it
 * treated plus the carryovers it printed. A long one is the old habit returning, and the
 * old habit is what made the run retype three hundred entries every morning.
 */
export function checkLedgerSize(coverage, date)
{
    const count = Array.isArray(coverage) ? coverage.length : 0;

    if (date < LEDGER_INDEX_SINCE || count <= LEDGER_CAP)
    {
        return [];
    }

    return [finding("warn", "ledger", `${count} entries — \`coverage\` lists what this edition covered; a story it did not print is remembered by \`pnpm run ledger\`, not carried`)];
}

/** Carryover ids whose ledger line names a day-precision date within the horizon. */
export function pendingCarryovers(coverage, date)
{
    const pending = new Map();
    const today = new Date(`${date}T00:00:00Z`);

    for (const entry of Array.isArray(coverage) ? coverage : [])
    {
        if (entry?.status !== "carryover")
        {
            continue;
        }

        /* Every date, not the first: "continued from October 1 to October 14" names a
           passed date before the pending one, and reading only the first rolled October 1
           into next year and lost the hearing — four editions warned `dormant` about a
           bullet this check should have held. The nearest date still ahead is the one at
           stake. */
        for (const match of String(entry?.line ?? "").matchAll(new RegExp(DATED.source, "gi")))
        {
            const due = new Date(`${match[1]} ${match[2]}, ${today.getUTCFullYear()} UTC`);

            /* No year in the prose, so a month already past means next year's. */
            if (due < today) { due.setUTCFullYear(due.getUTCFullYear() + 1); }

            const days = Math.round((due - today) / 86400000);

            if (days >= 0 && days <= HORIZON_DAYS && !(pending.get(entry.id)?.days <= days))
            {
                pending.set(entry.id, { phrase: match[0], days });
            }
        }
    }

    return pending;
}

/**
 * The em dash, which this archive reaches for as its only connector.
 *
 * Density is flat across the archive at roughly 2.8 per hundred words, so this is a
 * standing habit rather than a regression. Two shapes are worth naming. A pair of dashes
 * is a parenthesis and parentheses do not chain: after the second dash a reader cannot
 * tell whether the aside closed or a new one opened. And the dash before a link
 * attribution is decoration — the parenthesis already separates it, which is why the
 * linking rules write `(per [The Verge](…))` with no dash and the same edition writes it
 * both ways.
 */
export function checkEmDashes(body)
{
    const out = [];
    const bullets = body.split("\n").filter((line) => /^\s*(?:[-*]|\d+\.)\s/.test(line));
    const crowded = bullets.filter((bullet) => (bullet.match(/—/g) ?? []).length >= 3);

    if (crowded.length > 0)
    {
        out.push(finding("warn", "em-dash", `${crowded.length} bullet${crowded.length === 1 ? "" : "s"} chain three or more em dashes — a dash pair is a parenthesis and does not chain: ${crowded[0].trim().slice(0, 60)}…`));
    }

    const decorative = (body.match(/—\s+\(\[/g) ?? []).length;

    if (decorative > 0)
    {
        out.push(finding("warn", "em-dash", `${decorative} link attribution${decorative === 1 ? " is" : "s are"} introduced by a dash — the parenthesis already separates it, so write \` ([Source](…))\``));
    }

    return out;
}

/* HN engagement as it gets printed. Bare "N points" is not on the list: the archive also
   says "8.5 points above benchmark" and "the stock drops 20 points", so a points count only
   counts when a verb or "on HN" makes it a score. */
const ENGAGEMENT = new RegExp([
    /\b(?:(?:hit|hitting|reached|reaching|drew|drawing|landed at|topped)\s+\**)?\d[\d,]*\s*(?:pts\b|points?\s+on\s+(?:HN|Hacker News)\b)/,
    /\b(?:hit|hitting|reached|reaching|drew|drawing|landed at|topped)\s+\**\d[\d,]*\s*points\b/,
    /\b(?:HN|Hacker News)(?:'s)? front page\b|\bfront page of (?:HN|Hacker News)\b|\b(?:hit|hitting|reached|reaching|made|landed on|landing on)\s+(?:today's\s+|the\s+)front page\b/,
].map((pattern) => pattern.source).join("|"), "gi");

/** Every engagement count in a text, as printed, one match per count. */
export function engagementCounts(text)
{
    return String(text ?? "").match(ENGAGEMENT) ?? [];
}

/**
 * Points, comment counts and "hit the front page" are for choosing stories, not printing.
 *
 * A count is a snapshot of the minute the run read it, stale by the afternoon and stated
 * as fact in the archive forever, and it makes HN read as the bulletin's subject. In the
 * fields the front page prints and the next run reads it is an error: the ledger is where
 * "reaching N points on HN" spread from, 1, 2, 1, 5 then 11 times in five editions, because
 * tomorrow's run reads a `line` as house style. In the body it is a warning, because a
 * count can sit inside a quotation a script cannot tell apart.
 */
export function checkEngagement(meta, body)
{
    const out = [];
    const fields = [
        ["headline", meta.headline],
        ["teaser", meta.teaser],
        ["description", meta.description],
        ...(Array.isArray(meta.coverage) ? meta.coverage : []).flatMap((entry) => [[`coverage \`${entry?.id}\``, entry?.line], [`coverage \`${entry?.id}\` title`, entry?.title]]),
        ...(Array.isArray(meta.cards) ? meta.cards : []).flatMap((card) => [[`card \`${card?.story}\``, card?.headline], [`card \`${card?.story}\``, card?.why], [`card \`${card?.story}\` analysis`, card?.analysis]]),
    ];

    for (const [field, text] of fields)
    {
        const found = engagementCounts(text);

        if (found.length > 0)
        {
            out.push(finding("error", "engagement", `${field} prints HN engagement ("${found[0]}") — it ranks stories, it is not a fact about them`));
        }
    }

    const printed = engagementCounts(body);

    if (printed.length > 0)
    {
        out.push(finding("warn", "engagement", `${printed.length} engagement count${printed.length === 1 ? "" : "s"} in the body, first "${printed[0]}" — say why the story matters instead`));
    }

    return out;
}

const HN_ITEM = /^https?:\/\/news\.ycombinator\.com\/item\?id=/;

/**
 * Where a story gets one link, it is the artifact, not the HN discussion.
 *
 * A warning, because an Ask HN or Tell HN has no artifact and the thread is the story;
 * the tool result that would settle it is not something this check reads.
 */
export function checkArtifactLinks(meta, body)
{
    const out = [];

    for (const entry of Array.isArray(meta.coverage) ? meta.coverage : [])
    {
        if (HN_ITEM.test(String(entry?.url ?? "")))
        {
            out.push(finding("warn", "artifact", `coverage \`${entry.id}\` points at its HN item — use the artifact unless the thread is the story`));
        }
    }

    const threadOnly = sectionBullets(body, "TL;DR").filter((bullet) =>
    {
        const links = [...bullet.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((match) => match[1]);

        return links.length > 0 && links.every((link) => HN_ITEM.test(link));
    });

    if (threadOnly.length > 0)
    {
        out.push(finding("warn", "artifact", `${threadOnly.length} TL;DR bullet${threadOnly.length === 1 ? " links" : "s link"} only the HN thread — link the artifact unless the thread is the story: ${threadOnly[0].replace(/\s+/g, " ").slice(0, 70)}…`));
    }

    return out;
}

/**
 * A URL reduced to what names the thing: no scheme, no `www.`, no trailing slash, no
 * fragment. Two editions linking the same repo once with and once without a slash link the
 * same repo.
 */
export function urlKey(url)
{
    try
    {
        const parsed = new URL(url);

        return `${parsed.hostname.replace(/^www\./, "")}${parsed.pathname.replace(/\/+$/, "")}${parsed.search}`.toLowerCase();
    }
    catch
    {
        return String(url).toLowerCase();
    }
}

/** The text of the first `##` section whose heading contains `heading`, or "" without one. */
function sectionText(body, heading)
{
    return body.split(/^##\s/m).find((chunk) => chunk.split("\n")[0].includes(heading)) ?? "";
}

/** The names 🚀 New apps & services gives its items: `###` headings and bold lead-ins. */
function launchNames(text)
{
    const headings = [...text.matchAll(/^###\s+(.+?)(?:\s+—.*)?$/gm)].map((match) => match[1]);
    const leads = [...text.matchAll(/^- \*\*([^*]+)\*\*/gm)].map((match) => match[1]);

    return new Set([...headings, ...leads].map((name) => name.trim().toLowerCase()));
}

/**
 * 🔗 Finds: things worth a reader's time that are new to this bulletin.
 *
 * A find is not a second mention of a launch (🚀 New apps & services has those), and it is
 * a find once — unless it ships a major new release, which it names in `release`. Those
 * are errors because each is provable against the archive. A find linked somewhere in an
 * earlier edition only warns: a repo cited as the source of last week's story was not
 * recommended then, and only an editor can say whether recommending it now is news.
 *
 * From 2026-12-15 each find is also filed for `/finds/`: one known `category` and one to
 * four kebab-case `tags`, errors when malformed. A tag that no earlier find and no backfill
 * entry uses only warns, because a new tag is sometimes right and usually a synonym of one
 * the directory already filters on.
 *
 * `earlier` is the history before this edition, as `readHistory` builds it. `knownTags` is
 * every tag already in use; without it the new-tag warning is skipped.
 */
export function checkFinds(meta, body, date, earlier, knownTags)
{
    const finds = meta.finds;

    if (finds === undefined || finds === null)
    {
        return date >= FINDS_SINCE ? [finding("error", "finds", "missing `finds` — 🔗 Finds and its list are part of the format from 2026-10-10")] : [];
    }

    if (!Array.isArray(finds))
    {
        return [finding("error", "finds", "`finds` is not a list")];
    }

    const out = [];
    const section = sectionText(body, "Finds");
    const bullets = sectionBullets(body, "Finds");
    const launches = sectionText(body, "New apps & services");
    const launchLinks = new Set(collectUrls(launches).map(urlKey));
    const names = launchNames(launches);
    const byId = new Map();
    const byUrl = new Map();
    const linked = new Map();
    const seen = new Set();

    for (const edition of earlier)
    {
        for (const find of edition.finds ?? [])
        {
            byId.set(find.id, [...(byId.get(find.id) ?? []), { date: edition.date, release: find.release }]);
            byUrl.set(urlKey(find.url), { date: edition.date, id: find.id });
        }

        for (const link of edition.links ?? [])
        {
            linked.set(link, edition.date);
        }
    }

    if (finds.length < FINDS_BUDGET.min || finds.length > FINDS_BUDGET.max)
    {
        out.push(finding("warn", "finds", `${finds.length} finds — the section carries ${FINDS_BUDGET.min}-${FINDS_BUDGET.max}`));
    }

    if (bullets.length !== finds.length)
    {
        out.push(finding("error", "finds", `🔗 Finds prints ${bullets.length} bullet${bullets.length === 1 ? "" : "s"} and \`finds\` lists ${finds.length} — one entry per bullet`));
    }

    for (const entry of finds)
    {
        const missing = FIND_KEYS.filter((key) => entry?.[key] === undefined || entry?.[key] === null || entry?.[key] === "");

        if (missing.length > 0)
        {
            out.push(finding("error", "finds", `a find is missing ${missing.map((key) => `\`${key}\``).join(", ")}`));
            continue;
        }

        const id = String(entry.id);
        const url = String(entry.url);
        const key = urlKey(url);

        if (!KEBAB.test(id))
        {
            out.push(finding("error", "finds", `find id \`${id}\` is not kebab-case`));
        }

        if (seen.has(id))
        {
            out.push(finding("error", "finds", `find \`${id}\` is listed twice`));
        }

        seen.add(id);

        if (!FIND_KINDS.includes(entry.kind))
        {
            out.push(finding("error", "finds", `find \`${id}\` has kind \`${entry.kind}\` — one of ${FIND_KINDS.join(", ")}`));
        }

        if (HN_ITEM.test(url))
        {
            out.push(finding("error", "finds", `find \`${id}\` links its HN item — a find links the thing itself`));
        }

        if (!section.includes(url))
        {
            out.push(finding("error", "finds", `find \`${id}\` is not linked in 🔗 Finds: ${url}`));
        }

        if (launchLinks.has(key) || names.has(String(entry.title).trim().toLowerCase()))
        {
            out.push(finding("error", "finds", `find \`${id}\` is already in 🚀 New apps & services — a find is not a second mention of a launch`));
        }

        const earlierUrl = byUrl.get(key);
        const earlierId = byId.get(id);

        if (earlierUrl && earlierUrl.id !== id)
        {
            out.push(finding("error", "finds", `find \`${id}\` was a find on ${earlierUrl.date} as \`${earlierUrl.id}\` — reuse that id`));
        }
        else if (earlierId && entry.release === undefined)
        {
            out.push(finding("error", "finds", `find \`${id}\` was a find on ${earlierId.at(-1).date} — it returns only for a major new release, named in \`release\``));
        }
        else if (earlierId && earlierId.some((before) => String(before.release) === String(entry.release)))
        {
            out.push(finding("error", "finds", `find \`${id}\` release ${entry.release} was already a find on ${earlierId.find((before) => String(before.release) === String(entry.release)).date}`));
        }
        else if (!earlierId && entry.release !== undefined)
        {
            out.push(finding("warn", "finds", `find \`${id}\` sets \`release\` on its first appearance — release marks a return`));
        }
        else if (!earlierId && linked.has(key))
        {
            out.push(finding("warn", "finds", `find \`${id}\` was already linked in the ${linked.get(key)} edition — a find should be new to the reader`));
        }

        if (date >= FIND_FACETS_SINCE)
        {
            out.push(...checkFindFacets(entry, id, knownTags));
        }
    }

    return out;
}

/** A find's `category` and `tags`, which `/finds/` files and filters it by. */
function checkFindFacets(entry, id, knownTags)
{
    const out = [];

    if (entry.category === undefined || entry.category === null || entry.category === "")
    {
        out.push(finding("error", "finds", `find \`${id}\` has no \`category\` — one of ${FIND_CATEGORIES.map((category) => category.id).join(", ")}`));
    }
    else if (!FIND_CATEGORY_IDS.has(entry.category))
    {
        out.push(finding("error", "finds", `find \`${id}\` has category \`${entry.category}\` — one of ${FIND_CATEGORIES.map((category) => category.id).join(", ")}`));
    }

    if (!Array.isArray(entry.tags) || entry.tags.length === 0)
    {
        out.push(finding("error", "finds", `find \`${id}\` has no \`tags\` — a list of 1-${MAX_FIND_TAGS}`));

        return out;
    }

    if (entry.tags.length > MAX_FIND_TAGS)
    {
        out.push(finding("error", "finds", `find \`${id}\` has ${entry.tags.length} tags, over the cap of ${MAX_FIND_TAGS}`));
    }

    const seen = new Set();

    for (const tag of entry.tags)
    {
        if (!isFindTag(tag))
        {
            out.push(finding("error", "finds", `find \`${id}\` tag \`${tag}\` is not kebab-case`));
        }
        else if (seen.has(tag))
        {
            out.push(finding("error", "finds", `find \`${id}\` lists tag \`${tag}\` twice`));
        }
        else if (knownTags && !knownTags.has(tag))
        {
            out.push(finding("warn", "finds", `find \`${id}\` tag \`${tag}\` is new to /finds/ — reuse one in \`pnpm run ledger\`'s find tags if one fits`));
        }

        seen.add(tag);
    }

    return out;
}

/** Every tag a find already carries: the backfill's and each earlier edition's own. */
export function knownFindTags(earlier, backfill)
{
    const tags = new Set();

    for (const entry of Object.values(backfill))
    {
        for (const tag of entry?.tags ?? [])
        {
            tags.add(tag);
        }
    }

    for (const edition of earlier)
    {
        for (const find of edition.finds ?? [])
        {
            for (const tag of find.tags ?? [])
            {
                tags.add(tag);
            }
        }
    }

    return tags;
}

/* "It's not X, it's Y" and its relatives, which style guides call negative parallelism: deny
   a reading nobody offered, then assert the real one. It sounds like insight and costs
   nothing, which is why a model reaches for it. Each shape needs its second half — the
   "but", the "it is" — so a plain hedge ("these were remarks, not a rule") does not match;
   that one is a scope statement, and the tasks say how to write it positively instead. */
const ANTITHESIS = [
    /\bnot (?:just|only|merely|simply)\b[^.!?\n]{1,80}?\bbut\b/gi,
    /\b(?:is|was|are|were)(?:n't| not)\b[^.!?;\n]{1,70}?[,;:—.]\s*(?:(?:it|this|that|they)(?:'s| is| was|'re| are| were)|the \w+ (?:is|was|are|were))\b(?! not)/gi,
    /(?:^|[—,(:]\s*|\b(?:is|was|are|were) )not (?!only|just|merely|simply)[^.!?;\n—]{1,60}?,? but (?!also)/gim,
];

/* In a headline-sized line the trailing form counts too: "the halt is the breach saga
   reaching the pipeline, not the press cycle". "not yet" is a status, not a contrast. */
const TRAILING_CONTRAST = /[,;—]\s*not\b(?! yet)|\brather than\b|\binstead of\b/i;

/** Every negative parallelism in a stretch of prose, as the matched text, in order. */
export function antitheses(text)
{
    const prose = text
        .replace(/```[\s\S]*?```/g, "")
        .replace(/`[^`\n]*`/g, "")
        .replace(/\]\([^)\s]*\)/g, "]");
    const matches = ANTITHESIS
        .flatMap((pattern) => [...prose.matchAll(pattern)])
        .sort((left, right) => left.index - right.index);
    const out = [];
    let end = -1;

    for (const match of matches)
    {
        if (match.index < end) continue;

        end = match.index + match[0].length;
        out.push(match[0].trim());
    }

    return out;
}

/** Whether a headline-sized line is built on a contrast, the trailing "X, not Y" included. */
export function isContrast(line)
{
    return TRAILING_CONTRAST.test(line) || antitheses(line).length > 0;
}

/**
 * The lines of an edition a reader meets before its detail: headings, the header quote, every
 * bold lead-in, and each Insider take's label.
 */
export function headlineSlots(body)
{
    const slots = [];

    for (const line of body.split("\n"))
    {
        const match = line.match(/💡\s*\*\*Insider take\s*[—–-]\s*([^*]+)\*\*/)
            ?? line.match(/^#{1,4}\s+(.+)/)
            ?? line.match(/^>\s*\*([^*]+)\*\s*$/)
            ?? line.match(/^\s*(?:\d+\.|[-*])\s+\*\*([^*]+)\*\*/);

        if (match) slots.push(match[1].trim());
    }

    return slots;
}

/* Measured over the archive when the rule was written: a median of 3 negative parallelisms
   per bulletin, 7 at worst, and 0 to 4 per article. That is about one per thousand words, and
   the count is not what a reader notices. The headline slots are: 118 contrasts across 84
   editions, and 68 of 494 Insider take labels. At these caps about half the archive warns,
   which is the point. The caps are editorial, so they are constants. Articles, now retired,
   had their own tighter pair (1 and 0). */
export const ANTITHESIS_CAPS = { bulletin: { body: 2, slots: 1 } };

/**
 * Warn when a piece leans on "not X, but Y": more often than `caps.body` in its prose, or
 * more than `caps.slots` times in the headline-sized lines a reader sees first.
 */
export function checkAntitheses(body, slots, caps)
{
    const out = [];
    const hits = antitheses(body);

    if (hits.length > caps.body)
    {
        const sample = hits.slice(0, 3).map((hit) => `"${hit.slice(0, 50)}…"`).join(", ");

        out.push(finding("warn", "antithesis", `${hits.length} "not X, but Y" constructions, past the ${caps.body} allowed — say what it is: ${sample}`));
    }

    const framed = slots.filter(isContrast);

    if (framed.length > caps.slots)
    {
        const sample = framed.slice(0, 3).map((slot) => `"${slot.slice(0, 60)}"`).join(", ");

        out.push(finding("warn", "antithesis", `${framed.length} headline${framed.length === 1 ? " is" : "s are"} built on a contrast, past the ${caps.slots} allowed: ${sample}`));
    }

    return out;
}

/** Every URL in an edition, deduplicated, in document order. */
export function collectUrls(source)
{
    return [...new Set(source.match(/https?:\/\/[^\s)\]"'<>]+/g) ?? [])];
}

/**
 * Reduce a transcript to what the run was *told*, discarding what the run said.
 *
 * Only `message/tool` records carry a tool's return value. Everything else — the
 * assistant's prose, and the `tool_display` echo of the file it is writing — is the run
 * quoting itself, which is exactly the text a fabricated URL lives in.
 *
 * Some tool results are the run quoting itself too, one step removed: reading back the
 * edition under check, this script's own output, which names every URL it could not
 * find, and anything touching the proofread journal `reviews/<date>.md` — which quotes the
 * edition, and whose reasons a later `evidence` search would otherwise return as a source
 * (2026-10-05: six of thirteen hits for one phrase were the proofreader's own notes). The
 * record of the source check, `reviews/check/<date>.yaml`, is one more: it lists links another
 * agent opened, and `browser_navigate` repeats any address it is given. With a
 * `date`, those results are dropped. Without it, one `fs_read` of the finished
 * file would evidence every link in it — and a proofreading session, which reads the whole
 * edition by design, would launder the lot.
 *
 * Only the source counts as an echo, not the compiled `content/<date>.mdx`. The run that
 * wrote 2026-09-19 read a compiled page of that date before its own source existed — an
 * earlier edition of the same day, which was an input to it rather than a copy of it.
 */
export function toolResults(transcript, date)
{
    const lines = transcript.split("\n");
    const echoes = new Set();

    if (date)
    {
        const self = `ai-morning-bulletin-${date}`;
        const journal = `reviews/${date}.md`;
        /* The day's wire file is the wire run's own output, read back exactly as the
           edition is by the morning run. */
        const wire = `wire/${date}.yaml`;
        const check = `reviews/check/${date}.yaml`;

        for (const line of lines)
        {
            if (!line.includes("tool-call")) continue;

            let record;
            try { record = JSON.parse(line); } catch { continue; }

            for (const part of Array.isArray(record?.message?.content) ? record.message.content : [])
            {
                const input = JSON.stringify(part?.input ?? "");

                if (part?.type === "tool-call" && (input.includes(self) || input.includes(journal) || input.includes(wire) || input.includes(check) || /pnpm run (doctor|evidence|proofread)/.test(input)))
                {
                    echoes.add(part.toolCallId);
                }
            }
        }
    }

    const out = [];

    for (const line of lines)
    {
        if (!line.includes("\"tool\"")) continue;

        let record;
        try { record = JSON.parse(line); } catch { continue; }

        if (record?.type !== "message" || (record.message?.role ?? record.role) !== "tool") continue;

        const content = record.message?.content;

        if (echoes.size > 0 && Array.isArray(content))
        {
            const kept = content.filter((part) => !echoes.has(part?.toolCallId));

            if (kept.length > 0) out.push(JSON.stringify(kept));
        }
        else
        {
            out.push(line);
        }
    }

    return out.join("\n");
}

/**
 * Split a URL into the parts that have to be evidenced, discarding the boilerplate.
 *
 * Not every cited URL is returned whole. A search tool hands back a Hacker News item id
 * or a model repository name and the run builds the link around it, so demanding the
 * whole string verbatim would reject a correct citation. Every *distinguishing* part of
 * it, though — the host and each path or query segment — has to have come from somewhere.
 */
export function urlTokens(url)
{
    let parsed;
    try { parsed = new URL(url); } catch { return [url]; }

    const parts = [parsed.hostname, ...`${parsed.pathname}${parsed.search}`.split(/[/?&=#.]+/)];

    /* Short segments are `en`, `id`, `v2` and the like: they carry no evidence and they
       match something in any transcript, so requiring them only adds noise. */
    return [...new Set(parts.map((part) => part.trim()).filter((part) => part.length >= 4))];
}

/**
 * Profiles whose sessions touch an edition but can never evidence a URL in it.
 *
 * `publisher` (tasks/publish-ai-morning-bulletin.md) has no search tools, so everything it
 * was told is the edition, this script's output or the pipeline's, which relays both. Read
 * as evidence, one pipeline call that stopped on an unevidenced URL would put that URL in a
 * tool result and pass it on the next check.
 *
 * `wire-check` (tasks/check-wire-cards.md) does search and browse, but it opens the URLs the
 * wire's writer cited, and `browser_navigate` repeats the address it was given even when the page
 * does not exist. Read as evidence, opening an invented link would vouch for it. Leaving the run
 * out costs a good card nothing: it may not add or change a link, so every one in the file is
 * the writer's and has the writer's transcript behind it. The morning's source check
 * (tasks/check-morning-cards.md) runs under the same profile and is left out for the same reason.
 */
export const NO_EVIDENCE_PROFILES = ["publisher", "wire-check"];

/**
 * The profile a transcript ran under: its `session_host_profile` record (BotBandit 0.0.46 and
 * later, whose `config` record no longer names it), else the `config` record of an older one.
 */
export function transcriptProfile(transcript)
{
    for (const line of transcript.split("\n", 20))
    {
        if (!line.includes("\"session_host_profile\"") && !line.includes("\"config\"")) continue;

        try
        {
            const record = JSON.parse(line);

            if (record?.type === "session_host_profile" && typeof record.record?.name === "string") return record.record.name;
            if (record?.type === "config" && typeof record.config?.profile === "string") return record.config.profile;
        }
        catch
        {
            continue;
        }
    }

    return undefined;
}

/** Every transcript in `.sessions/` that touched an edition's source file and may evidence it. */
export function transcriptsFor(date)
{
    return transcriptsTouching(`bulletins/ai-morning-bulletin-${date}.md`);
}

/** Every transcript in `.sessions/` that names a repository file and may evidence it. */
export function transcriptsTouching(marker)
{
    if (!fs.existsSync(SESSIONS))
    {
        return [];
    }

    return fs.readdirSync(SESSIONS)
        .filter((entry) => entry.endsWith(".jsonl"))
        .map((entry) => fs.readFileSync(path.join(SESSIONS, entry), "utf8"))
        .filter((text) => text.includes(marker) && !NO_EVIDENCE_PROFILES.includes(transcriptProfile(text)));
}

/**
 * Check every URL against the transcript of the run that wrote the edition.
 *
 * The sourcing rule is that a URL is copied from a tool result, and a transcript is the
 * only record of what the tools actually returned. This needs no network and it is the one
 * check that can catch an invented citation, so it is worth the file scan.
 *
 * It must read the tool results alone. Searching the whole transcript passes any URL the
 * run wrote down, including one it mistyped and then quoted back to itself — which is how
 * a dead link reached the published 2026-09-22 sources index with this check green.
 *
 * `marker` names the file whose writers count, the day's edition by default; the wire's
 * doctor passes the day's wire file.
 */
export function checkProvenance(urls, date, marker = `bulletins/ai-morning-bulletin-${date}.md`)
{
    if (!fs.existsSync(SESSIONS))
    {
        return [finding("warn", "provenance", "no `.sessions/` directory — sourcing unverified")];
    }

    const transcripts = transcriptsTouching(marker).map((text) => toolResults(text, date).toLowerCase());

    if (transcripts.length === 0)
    {
        return [finding("warn", "provenance", `no transcript wrote ${marker} — sourcing unverified`)];
    }

    const out = [];

    for (const url of urls)
    {
        if (transcripts.some((text) => text.includes(url.toLowerCase()))) continue;

        /* One transcript has to account for the whole URL. Taking the union across runs
           would let a host from one and a path from another vouch for a link neither saw. */
        const unevidenced = transcripts
            .map((text) => urlTokens(url).filter((token) => !text.includes(token.toLowerCase())))
            .sort((a, b) => a.length - b.length)[0];

        if (unevidenced.length > 0)
        {
            out.push(finding("error", "provenance", `${url} — no tool result of this run mentions ${unevidenced.map((token) => `\`${token}\``).join(", ")}`));
        }
    }

    return out;
}

/**
 * Ledger URLs a carryover inherited from an earlier edition, which the provenance check skips.
 *
 * A retired story stays in the ledger unprinted, with the `url` it was given when it was
 * covered. That URL was checked against the transcript of the run that first wrote it, and
 * today's run has no reason to fetch it again. Without this exemption, keeping the ledger
 * whole would put an unfetched URL in every edition. The exemption is narrow: the entry
 * must be a `carryover`, an earlier ledger must hold the same id with the same URL, and the
 * URL must not also appear in the body. A link the reader can click is checked as usual.
 */
export function inheritedLedgerUrls(coverage, history, date, body)
{
    const out = new Set();

    for (const entry of Array.isArray(coverage) ? coverage : [])
    {
        if (entry?.status !== "carryover" || typeof entry.url !== "string" || body.includes(entry.url))
        {
            continue;
        }

        if (history.some((edition) => edition.date < date && edition.urls?.get(entry.id) === entry.url))
        {
            out.add(entry.url);
        }
    }

    return out;
}

/** The day `tasks/update-ai-morning-bulletin.md` began requiring a retired story to keep its ledger entry. */
const RETENTION_SINCE = "2026-09-22";

/**
 * Every id in the previous edition's ledger must still be in this one — until 2026-11-04.
 *
 * A story leaves the page on a count and stays in the ledger indefinitely. That is what
 * lets it return as `escalating` under the same id. On 2026-10-05 a run dropped 91 ids.
 * The next morning the Pentagon–Anthropic dispute, which the ledger had carried since
 * 2026-09-23, came back as `new` under a fresh id, and the headline called a months-old
 * story the weekend's news. The renamed id cannot be caught reliably: across the archive,
 * word overlap between ids flags about forty related-but-different pairs for each real
 * duplicate. The drop that made the rename possible can be caught exactly.
 */
export function checkLedgerRetention(coverage, previous, date)
{
    /* From the cut-over the memory is the story index, derived from every edition, and a
       ledger lists only what its edition covered. Dropping an id is the point. */
    if (previous === undefined || date < RETENTION_SINCE || date >= LEDGER_INDEX_SINCE)
    {
        return [];
    }

    const kept = new Set((Array.isArray(coverage) ? coverage : []).map((entry) => entry?.id));
    const dropped = previous.ids.filter((id) => !kept.has(id));

    if (dropped.length === 0)
    {
        return [];
    }

    const shown = dropped.slice(0, 5).map((id) => `\`${id}\``).join(", ");
    const more = dropped.length > 5 ? ` and ${dropped.length - 5} more` : "";

    return [finding("error", "retention", `${dropped.length} id${dropped.length === 1 ? "" : "s"} from ${previous.date}'s ledger dropped (${shown}${more}): a retired story keeps its entry as an unprinted carryover, or it reads as new when it moves again`)];
}

/** How far apart two strings are, in single-character insertions, deletions and substitutions. */
export function editDistance(a, b)
{
    let row = Array.from({ length: b.length + 1 }, (_, index) => index);

    for (let i = 1; i <= a.length; i++)
    {
        const next = [i];

        for (let j = 1; j <= b.length; j++)
        {
            next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        }

        row = next;
    }

    return row[b.length];
}

/** The most characters a carried URL may differ by and still be read as a slip, not a replacement. */
const DRIFT_DISTANCE = 3;

/**
 * A carried ledger URL that came back a character or two off the last edition that held it.
 *
 * A run carries the whole ledger forward by retyping it, and past about 280 carried ids
 * it started making copying slips: none in the 38 editions before 2026-10-29, then 1, 1, 3
 * and 5 a day, all one or two characters (`anthropic` → `anthropics`, a transposed hex
 * digit in an AP article id). The provenance check did flag them, but as "no tool result
 * mentions" a token, and on 2026-11-01 the run read that as a doctor quirk, compared the
 * strings by eye, found them "byte-identical" and shipped all seven. This names the value
 * to restore. Every deliberate URL change in the archive is at least six characters, and a
 * close one is still allowed when this run's tools returned it verbatim or an earlier
 * ledger held it for the same id, which is a restore.
 *
 * @param {(url: string) => boolean} [evidenced] whether this run's tool results hold the URL verbatim
 */
export function checkLedgerDrift(coverage, history, date, evidenced = () => false)
{
    const earlier = history.filter((entry) => entry.date < date && entry.ids.length > 0);
    const out = [];

    for (const entry of Array.isArray(coverage) ? coverage : [])
    {
        /* The latest edition that recorded the id, not simply the latest edition: since the
           ledger stopped carrying every story, yesterday may not hold it. */
        const previous = [...earlier].reverse().find((edition) => edition.urls.has(entry?.id));
        const was = previous?.urls.get(entry?.id);

        if (typeof was !== "string" || typeof entry.url !== "string" || was === entry.url)
        {
            continue;
        }

        const distance = editDistance(was, entry.url);

        if (distance > DRIFT_DISTANCE || evidenced(entry.url) || earlier.some((edition) => edition.urls.get(entry.id) === entry.url))
        {
            continue;
        }

        out.push({ ...finding("error", "drift", `\`${entry.id}\` url is ${distance} character${distance === 1 ? "" : "s"} off ${previous.date}'s ledger — restore ${was} (now ${entry.url}), wherever the edition prints it: a carried URL is copied, never retyped`), url: entry.url });
    }

    return out;
}

/** The finds backfill, read once: the vocabulary a new tag is checked against. */
function readFindFacets()
{
    findFacetsBackfill ??= JSON.parse(fs.readFileSync(path.join(ROOT, FIND_FACETS_FILE), "utf8"));

    return findFacetsBackfill;
}

let findFacetsBackfill;

/** Read every edition's ledger, so an edition can be checked against the ones before it. */
function readHistory(entries)
{
    const history = [];

    for (const [date, file] of entries)
    {
        const source = fs.readFileSync(file, "utf8");
        const { meta } = readEdition(source);
        const ledger = (Array.isArray(meta?.coverage) ? meta.coverage : []).filter((entry) => entry?.id);
        const finds = (Array.isArray(meta?.finds) ? meta.finds : []).filter((entry) => entry?.id);

        history.push({
            date,
            coverage: ledger,
            ids: ledger.map((entry) => entry.id),
            statuses: new Map(ledger.map((entry) => [entry.id, entry.status])),
            urls: new Map(ledger.map((entry) => [entry.id, entry.url])),
            finds: finds.map((entry) => ({ id: entry.id, url: String(entry.url ?? ""), release: entry.release, tags: Array.isArray(entry.tags) ? entry.tags : [] })),
            links: new Set(collectUrls(source).map(urlKey)),
        });
    }

    return history;
}

/**
 * How many editions in a row each of this edition's stories has been a carryover.
 *
 * An id missing from an edition's ledger breaks the run: a story nobody recorded is a
 * story that was not carried, and counting through the gap would retire something the
 * reader last saw a fortnight ago.
 */
export function carryoverStreaks(history, date)
{
    const upTo = history.filter((edition) => edition.date <= date).reverse();
    const streaks = new Map();

    for (const [id, status] of upTo[0]?.statuses ?? [])
    {
        if (status !== "carryover")
        {
            continue;
        }

        let streak = 0;

        for (const edition of upTo)
        {
            if (edition.statuses.get(id) !== "carryover")
            {
                break;
            }

            streak += 1;
        }

        streaks.set(id, streak);
    }

    return streaks;
}

/** Ids covered strictly before a date, mapped to the dates that covered them. */
function historyBefore(history, date)
{
    const map = new Map();

    for (const edition of history.filter((entry) => entry.date < date))
    {
        for (const id of edition.ids)
        {
            map.set(id, [...(map.get(id) ?? []), edition.date]);
        }
    }

    return map;
}

/** Whether every edition in the fortnight before a date carries a ledger to match against. */
function ledgerCovers(history, date)
{
    const start = new Date(`${date}T12:00:00Z`);

    start.setUTCDate(start.getUTCDate() - 14);

    const window = history.filter((entry) => entry.date < date && entry.date >= start.toISOString().slice(0, 10));

    return window.length > 0 && window.every((entry) => entry.ids.length > 0);
}

/**
 * A proofread journal still marked in progress means the run that kept it stopped before
 * it finished: the edition may carry edits nobody has re-checked, and the content page may
 * predate them. A warning, because nothing in the edition is provably wrong — but it is the
 * one state in which committing the edition as it stands is premature.
 */
export function checkJournal(review, date)
{
    if (review === undefined || readEdition(review).meta?.status !== "in_progress")
    {
        return [];
    }

    return [finding("warn", "proofread", `reviews/${date}.md is still in progress — a proofread was interrupted; run the proofread task again and it resumes`)];
}

/** Every check for one edition, in the order a reader would hit them. */
function checkEdition(date, file, history)
{
    const source = fs.readFileSync(file, "utf8");
    const { body, error, meta } = readEdition(source);

    if (error)
    {
        return [finding("error", "frontmatter", error)];
    }

    const contract = meta.teaser !== undefined || meta.coverage !== undefined;

    if (!contract)
    {
        /* No transcript can exist for these — they were written elsewhere, before the run
           lived in this repository — so provenance is not "unverified", it is not a
           question that applies. */
        return [
            finding("warn", "contract", "written before the frontmatter contract — contract checks skipped"),
            ...checkBody(body, date, false),
        ];
    }

    const inherited = inheritedLedgerUrls(meta.coverage, history, date, body);
    const results = transcriptsFor(date).map((text) => toolResults(text, date));
    const drift = checkLedgerDrift(meta.coverage, history, date, (url) => results.some((text) => text.includes(url)));
    const drifted = new Set(drift.map((entry) => entry.url));

    return [
        ...drift,
        ...checkFrontMatter(meta, date),
        ...checkLedgerHistory(meta.coverage, historyBefore(history, date), ledgerCovers(history, date), carryoverStreaks(history, date), printedIds(meta.coverage, body), new Set(pendingCarryovers(meta.coverage, date).keys())),
        ...checkLedgerRetention(meta.coverage, history.filter((entry) => entry.date < date && entry.ids.length > 0).at(-1), date),
        ...checkDatedCarryovers(carryoverCandidates(meta.coverage, history, date), body, date),
        ...checkLedgerSize(meta.coverage, date),
        ...checkBody(body, date, true),
        ...checkEngagement(meta, body),
        ...checkArtifactLinks(meta, body),
        ...checkFinds(meta, body, date, history.filter((entry) => entry.date < date), knownFindTags(history.filter((entry) => entry.date < date), readFindFacets())),
        ...checkCards(meta, body, date),
        ...checkHeadlineNames(meta, date),
        ...checkTitles(meta.coverage, date),
        ...checkEmDashes(body),
        ...checkAntitheses(body, [meta.headline, ...headlineSlots(body)].filter(Boolean), ANTITHESIS_CAPS.bulletin),
        ...checkRestatement(meta, body),
        /* A drifted URL already has an error that names the value to restore; the
           provenance error for the same URL only says what is missing, which misled. */
        ...checkProvenance(collectUrls(source).filter((url) => !inherited.has(url) && !drifted.has(url)), date),
        ...checkJournal(readIfPresent(path.join(REVIEWS, `${date}.md`)), date),
    ];
}

/** A file's text, or undefined when it does not exist. */
function readIfPresent(file)
{
    return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : undefined;
}

/** The editions to check, as `[date, absolute path]`, oldest first. */
function targets(args, editions)
{
    if (args.all)
    {
        return editions;
    }

    if (args.only)
    {
        return editions.filter(([date]) => date === args.only);
    }

    if (args.since)
    {
        return editions.filter(([date]) => date >= args.since);
    }

    return editions.slice(-1);
}

function main(argv)
{
    const args = parseArgv(argv);
    const editions = fs.readdirSync(SOURCE).sort()
        .map((entry) => [FILENAME.exec(entry)?.[1], path.join(SOURCE, entry)])
        .filter(([date]) => date !== undefined);
    const chosen = targets(args, editions);

    if (chosen.length === 0)
    {
        console.error(`No edition matched${args.only ? ` for ${args.only}` : ""} in ${SOURCE}.`);
        process.exit(1);
    }

    const history = readHistory(editions);
    let errors = 0;
    let warnings = 0;

    for (const [date, file] of chosen)
    {
        const findings = checkEdition(date, file, history);

        errors += findings.filter((entry) => entry.level === "error").length;
        warnings += findings.filter((entry) => entry.level === "warn").length;

        console.log(`\n${date} — ${findings.length === 0 ? "clean" : `${findings.length} finding${findings.length === 1 ? "" : "s"}`}`);

        for (const { check, level, message } of findings)
        {
            console.log(`  ${level === "error" ? "✖" : "⚠"} ${check.padEnd(12)} ${message}`);
        }
    }

    console.log(`\n${chosen.length} edition${chosen.length === 1 ? "" : "s"} checked: ${errors} error${errors === 1 ? "" : "s"}, ${warnings} warning${warnings === 1 ? "" : "s"}.`);
    process.exit(errors > 0 ? 1 : 0);
}

// Guarded so the tests can import the checks without running one.
if (process.argv[1] === fileURLToPath(import.meta.url))
{
    main(process.argv.slice(2));
}
