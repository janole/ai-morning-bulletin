#!/usr/bin/env node
/**
 * Print the day's candidate stories from the sources in `data/feeds.yaml`: one deduplicated
 * list of title, link, published time and source, newest first.
 *
 * Run: pnpm run feeds                 (the last 24 hours)
 *      pnpm run feeds -- --since=48   (the last 48 hours)
 *      pnpm run feeds -- --json
 *
 * The morning run reads Hacker News through its research tools and the rest of the web
 * through `web_search`, so HN chose the candidates and search mostly confirmed them. This
 * is the other way in: labs, open-weight uploads, tool releases and policy offices, read
 * from what they publish themselves. It is a lead list. The writer still cites the
 * primary page, and an aggregator's entry is a tip, never a citation.
 *
 * It is a script rather than a tool for the model because a tool is a turn the model can
 * spend, and this costs one bash call and no search tokens. Its output is a tool result,
 * so a link it prints passes doctor's transcript check like any other.
 *
 * Network at run time only, never from the build. A source that fails is reported and
 * skipped: a dead feed must not stop a morning. Only an unreadable source list or a bad
 * argument exits non-zero.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import YAML from "yaml";

import { parseArgv } from "./doctor.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_LIST = path.join(ROOT, "data", "feeds.yaml");

/** The most items one run prints, so the list cannot flood the writer's context. */
export const MAX_ITEMS = 80;

/** The most items one source contributes. */
export const PER_SOURCE = 12;

/** The default window, in hours: one morning to the next. */
export const DEFAULT_HOURS = 24;

/** The widest window accepted, matching the run's own seven-day HN window. */
export const MAX_HOURS = 168;

const TIMEOUT_MS = 20_000;
const USER_AGENT = "ai-morning-bulletin-feeds/1.0";
const KINDS = new Set(["api", "atom", "rss"]);

/** One candidate, as every adapter returns it. `published` is null when the source gave no usable date. */
function item(title, url, published)
{
    return { published, title: decode(title ?? "").replace(/\s+/g, " ").trim(), url: decode(url ?? "").trim() };
}

/** A published time: an ISO date alone is kept as a date, since it names a day, not an instant. */
function when(value)
{
    if (typeof value !== "string" || value.trim() === "") return null;
    if (/^\d{4}-\d{2}-\d{2}$/.test(value.trim())) return { date: value.trim() };

    const ms = Date.parse(value);

    return Number.isNaN(ms) ? null : { ms };
}

/* Re-uploads of someone else's weights: quantisations and refusal-stripped copies. On
   2026-12-14 three of trending's five newest models were copies of one DeepSeek release. */
const DERIVATIVE_MODEL = /gguf|awq|gptq|exl[23]|mlx|bnb|[-_](fp8|int[48]|nvfp4)\b|uncensored|abliterated/i;

/** How to read each `api` source's JSON. */
export const ADAPTERS = {
    "federal-register": (json) => (json?.results ?? []).map((doc) => item(doc.title, doc.html_url, when(doc.publication_date))),
    "github-releases": (json) => (Array.isArray(json) ? json : [])
        .filter((release) => !release.draft && !release.prerelease)
        .map((release) => item(`${repoOf(release.html_url)} ${release.name || release.tag_name}`, release.html_url, when(release.published_at))),
    "huggingface-models": (json) => (Array.isArray(json) ? json : [])
        .filter((model) => !DERIVATIVE_MODEL.test(model.id ?? ""))
        .map((model) => item(model.id, `https://huggingface.co/${model.id}`, when(model.createdAt))),
    "huggingface-papers": (json) => (Array.isArray(json) ? json : [])
        .toSorted((a, b) => (b.paper?.upvotes ?? 0) - (a.paper?.upvotes ?? 0))
        .map((entry) => item(entry.paper?.title ?? entry.title, `https://huggingface.co/papers/${entry.paper?.id}`, when(entry.paper?.submittedOnDailyAt))),
};

/** `owner/repo` from a GitHub release URL, so a bare tag like `b13344` says what it is. */
function repoOf(url)
{
    const match = /github\.com\/([^/]+\/[^/]+)\//.exec(url ?? "");

    return match ? match[1] : "";
}

/** Read and check the source list. Throws on a malformed entry: that is a repository bug, not a dead feed. */
export function loadSources(text)
{
    const sources = YAML.parse(text)?.sources;

    if (!Array.isArray(sources) || sources.length === 0) throw new Error("no `sources:` list");

    const names = new Set();

    for (const source of sources)
    {
        const label = source?.name ?? JSON.stringify(source);

        for (const key of ["name", "url", "kind", "beat", "terms"])
        {
            if (typeof source?.[key] !== "string" || source[key].trim() === "") throw new Error(`${label}: missing \`${key}\``);
        }

        if (names.has(source.name)) throw new Error(`${label}: duplicate name`);
        names.add(source.name);

        if (!/^https:\/\//.test(source.url)) throw new Error(`${label}: url must be https`);
        if (!KINDS.has(source.kind)) throw new Error(`${label}: kind must be one of ${[...KINDS].join(", ")}`);
        if (source.kind === "api" && !ADAPTERS[source.adapter]) throw new Error(`${label}: unknown adapter \`${source.adapter}\``);
        if (source.kind !== "api" && source.adapter) throw new Error(`${label}: only an api source names an adapter`);
        if (source.match !== undefined) new RegExp(source.match, "i");
    }

    return sources;
}

const ENTITIES = { amp: "&", apos: "'", gt: ">", lt: "<", nbsp: " ", quot: "\"" };

/** Unwrap CDATA, drop markup and decode entities: a title is printed as text. */
function decode(text)
{
    return text
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
        .replace(/<[^>]+>/g, "")
        .replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (whole, code) =>
        {
            if (code[0] === "#") return String.fromCodePoint(code[1].toLowerCase() === "x" ? Number.parseInt(code.slice(2), 16) : Number(code.slice(1)));

            return ENTITIES[code.toLowerCase()] ?? whole;
        });
}

/** The first `<tag>` body in a block, or undefined. */
function tag(block, name)
{
    return new RegExp(`<${name}\\b[^>]*>([\\s\\S]*?)</${name}>`, "i").exec(block)?.[1];
}

/** An Atom entry's link: the `alternate` one, or the first without a `rel`. */
function atomLink(block)
{
    const links = [...block.matchAll(/<link\b([^>]*)\/?>/gi)].map((match) => match[1]);
    const attr = (attrs, name) => new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, "i").exec(attrs)?.[1];
    const chosen = links.find((attrs) => attr(attrs, "rel") === "alternate") ?? links.find((attrs) => !attr(attrs, "rel")) ?? links[0];

    return chosen ? attr(chosen, "href") : undefined;
}

/** Every item of an RSS 2.0 or Atom document. Both kinds go through here: the markup says which it is. */
export function parseFeed(xml)
{
    const rss = [...xml.matchAll(/<item\b[\s\S]*?<\/item>/gi)].map(([block]) =>
        item(tag(block, "title"), tag(block, "link") ?? tag(block, "guid"), when(decode(tag(block, "pubDate") ?? tag(block, "dc:date") ?? ""))));

    const atom = [...xml.matchAll(/<entry\b[\s\S]*?<\/entry>/gi)].map(([block]) =>
    {
        /* An Atom title of type `html` is escaped markup: one decode makes it HTML, the next makes it text. */
        const title = tag(block, "title") ?? "";
        const html = /<title\b[^>]*\btype\s*=\s*"x?html"/i.test(block);

        return item(html ? decode(title) : title, atomLink(block), when(decode(tag(block, "published") ?? tag(block, "updated") ?? "")));
    });

    return [...rss, ...atom];
}

/** Turn one source's response body into candidates. */
export function parseSource(source, body)
{
    const items = source.kind === "api" ? ADAPTERS[source.adapter](JSON.parse(body)) : parseFeed(body);
    const match = source.match === undefined ? null : new RegExp(source.match, "i");

    return items.filter((entry) => entry.title && /^https?:\/\//.test(entry.url) && (!match || match.test(entry.title)));
}

/** A link reduced to what identifies the page: no tracking query, fragment or trailing slash. */
export function urlKey(url)
{
    try
    {
        const parsed = new URL(url);

        for (const key of [...parsed.searchParams.keys()])
        {
            if (/^(utm_|ref$|source$)/i.test(key)) parsed.searchParams.delete(key);
        }

        return `${parsed.hostname.replace(/^www\./, "")}${parsed.pathname.replace(/\/+$/, "")}${parsed.search}`.toLowerCase();
    }
    catch
    {
        return url.toLowerCase();
    }
}

/** A title reduced to its letters and digits, so the same headline from two sources is one item. */
export function titleKey(title)
{
    return title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

/** Whether a published time falls inside the window. A bare date counts if it is the cutoff's day or later. */
function inWindow(published, cutoffMs)
{
    if (!published) return false;
    if (published.date) return published.date >= new Date(cutoffMs).toISOString().slice(0, 10);

    return published.ms >= cutoffMs;
}

/** Sort key, newest first: a bare date sorts as the start of its day. */
function sortMs(published)
{
    return published.ms ?? Date.parse(`${published.date}T00:00:00Z`);
}

/**
 * From every source's candidates, the list to print: inside the window, deduplicated by link
 * and by title, at most `PER_SOURCE` from one source and `MAX_ITEMS` in all, newest first.
 * Items with the same time keep their source's order, which is how Daily Papers, all stamped
 * midnight, keeps its most upvoted.
 *
 * Sources are taken in list order, so on a duplicate the source listed first keeps the item.
 * That is why the list puts primary sources before aggregators.
 */
export function selectItems(results, { cutoffMs, maxItems = MAX_ITEMS, perSource = PER_SOURCE })
{
    const seenUrls = new Set();
    const seenTitles = new Set();
    const kept = [];
    const stats = [];

    for (const { error, items = [], source } of results)
    {
        const stat = { beat: source.beat, capped: 0, duplicates: 0, error, inWindow: 0, listed: 0, name: source.name, read: items.length, undated: 0 };
        stats.push(stat);

        const fresh = items
            .filter((entry) =>
            {
                if (!entry.published) stat.undated++;

                return inWindow(entry.published, cutoffMs);
            })
            .sort((a, b) => sortMs(b.published) - sortMs(a.published));

        stat.inWindow = fresh.length;

        let taken = 0;

        for (const entry of fresh)
        {
            const byUrl = urlKey(entry.url);
            const byTitle = titleKey(entry.title);

            if (seenUrls.has(byUrl) || seenTitles.has(byTitle))
            {
                stat.duplicates++;
                continue;
            }

            seenUrls.add(byUrl);
            seenTitles.add(byTitle);

            if (taken >= perSource)
            {
                stat.capped++;
                continue;
            }

            taken++;
            kept.push({ ...entry, beat: source.beat, source: source.name, stat });
        }
    }

    kept.sort((a, b) => sortMs(b.published) - sortMs(a.published));

    for (const entry of kept.slice(maxItems)) entry.stat.capped++;

    const items = kept.slice(0, maxItems).map(({ stat, ...entry }) =>
    {
        stat.listed++;

        return entry;
    });

    return { items, stats };
}

/** Fetch one source's body, with a timeout. GitHub's API takes the workflow-style token when there is one. */
async function fetchBody(source, fetchImpl)
{
    const headers = { "user-agent": USER_AGENT };
    const token = process.env.GITHUB_TOKEN;

    if (token && new URL(source.url).hostname === "api.github.com") headers.authorization = `Bearer ${token}`;

    const response = await fetchImpl(source.url, { headers, signal: AbortSignal.timeout(TIMEOUT_MS) });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    return response.text();
}

/** Read every source in parallel. A source that fails carries its error and no items; nothing throws. */
export async function readFeeds(sources, { fetch: fetchImpl = globalThis.fetch, hours = DEFAULT_HOURS, now = Date.now() } = {})
{
    const results = await Promise.all(sources.map(async (source) =>
    {
        try
        {
            return { items: parseSource(source, await fetchBody(source, fetchImpl)), source };
        }
        catch (error)
        {
            return { error: error?.message ?? String(error), source };
        }
    }));

    return { hours, now, ...selectItems(results, { cutoffMs: now - hours * 3_600_000 }) };
}

/** A published time as printed: UTC to the minute, or the bare date. */
function stamp(published)
{
    return published.date ? `${published.date}      ` : new Date(published.ms).toISOString().slice(0, 16).replace("T", " ");
}

/** The report the writer reads: the list, then what each source gave, then what failed. */
export function formatReport({ hours, items, now, stats })
{
    const failed = stats.filter((stat) => stat.error);
    const lines = [
        `Feeds: ${items.length} candidates published in the ${hours} h before ${new Date(now).toISOString().slice(0, 16).replace("T", " ")} UTC, from ${stats.length - failed.length} of ${stats.length} sources. Newest first; times are UTC.`,
        "Leads, not citations: a story found here still needs its own primary source.",
        "",
    ];

    for (const entry of items)
    {
        lines.push(`${stamp(entry.published)}  [${entry.beat}] ${entry.source}: ${entry.title}`, `    ${entry.url}`);
    }

    if (items.length === 0) lines.push("(nothing inside the window)");

    lines.push("", "By source (in window / listed; dropped as duplicate or over the cap):");

    for (const stat of stats)
    {
        if (stat.error) continue;

        const notes = [stat.duplicates && `${stat.duplicates} duplicate`, stat.capped && `${stat.capped} over cap`, stat.undated && `${stat.undated} undated`].filter(Boolean);

        lines.push(`  ${stat.name}: ${stat.inWindow} / ${stat.listed}${notes.length > 0 ? ` (${notes.join(", ")})` : ""}`);
    }

    if (failed.length > 0)
    {
        lines.push("", "Failed and skipped:");

        for (const stat of failed) lines.push(`  ${stat.name}: ${stat.error}`);
    }

    return lines.join("\n");
}

/** Parse `--since=<hours>`, or throw a message for the user. */
export function parseHours(value)
{
    if (value === undefined) return DEFAULT_HOURS;

    const hours = Number(value);

    if (!Number.isFinite(hours) || hours <= 0 || hours > MAX_HOURS) throw new Error(`--since takes hours, 1 to ${MAX_HOURS}; got \`${value}\``);

    return hours;
}

if (process.argv[1] === fileURLToPath(import.meta.url))
{
    const args = parseArgv(process.argv.slice(2));
    let sources;
    let hours;

    try
    {
        hours = parseHours(args.since);
        sources = loadSources(fs.readFileSync(SOURCE_LIST, "utf8"));
    }
    catch (error)
    {
        console.error(`feeds: ${error.message}`);
        process.exit(2);
    }

    const report = await readFeeds(sources, { hours });

    const json = () => JSON.stringify({ ...report, items: report.items.map((entry) => ({ ...entry, published: entry.published.date ?? new Date(entry.published.ms).toISOString() })) }, null, 2);

    console.log(args.json ? json() : formatReport(report));
}
