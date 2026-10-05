#!/usr/bin/env node
/**
 * Show what the run that wrote an edition was actually told about a phrase.
 *
 * Run: pnpm run evidence -- --only=2026-09-23 "Palantir" "bad data"
 *
 * `doctor` proves a URL came from a tool; it cannot say whether a sentence did. This is
 * the manual half of that: every tool result of the writing run that mentions the phrase,
 * labelled with the tool that returned it. The label is the point. On 2026-09-23 the
 * edition built its strategic read on "Palantir blames bad data", and the only result
 * mentioning Palantir was a `hackernews_thread` — one anonymous commenter's paraphrase.
 * A claim whose every hit is a thread comment is a commenter's claim, whatever the
 * sentence around it says.
 *
 * It reads the same filtered results `doctor` does, so the edition read back and
 * doctor's own output never count as evidence for the edition.
 */
import { fileURLToPath } from "node:url";

import { parseArgv, toolResults, transcriptsFor } from "./doctor.mjs";

/* What a run read out of this repository (earlier editions, mostly) is worth knowing but
   rarely decisive, and there is a lot of it; what a research tool returned is the evidence.
   On 2026-10-05 a flat cap of four showed only repository reads for "bloomberg.com", and the
   web_search result that sourced the sentence was hit 6 of 13 — so the proofreader cut a
   true claim as unsourced. Research hits come first, under a cap high enough to show them. */
const RESEARCH_SNIPPETS = 12;
const REPOSITORY_SNIPPETS = 4;
const REPOSITORY_TOOLS = /^(fs_|grep|bash)/;
const RADIUS = 220;

/** The handful of entities HN and search results carry, undone so a phrase can match. */
function decode(text)
{
    return text
        .replace(/\\n/g, " ")
        .replace(/\\"/g, "\"")
        .replace(/&#x27;|&#39;/g, "'")
        .replace(/&quot;/g, "\"")
        .replace(/&gt;/g, ">")
        .replace(/&lt;/g, "<")
        .replace(/&amp;/g, "&")
        .replace(/<p>/g, " ")
        .replace(/\s+/g, " ");
}

/** Filtered tool results as `{ tool, text }`, one per tool call. */
export function resultParts(results)
{
    const parts = [];

    for (const line of results.split("\n"))
    {
        let record;
        try { record = JSON.parse(line); } catch { continue; }

        const content = Array.isArray(record) ? record : record?.message?.content;

        for (const part of Array.isArray(content) ? content : [{ output: content }])
        {
            parts.push({ text: decode(JSON.stringify(part?.output ?? part)), tool: part?.toolName ?? "unknown" });
        }
    }

    return parts;
}

/** Every mention of a phrase, case-insensitive, with the tool that returned it. */
export function findEvidence(parts, phrase)
{
    const needle = phrase.toLowerCase();
    const hits = [];

    for (const { text, tool } of parts)
    {
        const haystack = text.toLowerCase();

        for (let at = haystack.indexOf(needle); at !== -1; at = haystack.indexOf(needle, at + needle.length))
        {
            /* In a thread, who said it is the whole question: a story title and a comment
               come back in the same result and read identically out of context. */
            const author = tool.startsWith("hackernews") ? [...text.slice(0, at).matchAll(/"by": ?"([^"]+)"/g)].at(-1)?.[1] : undefined;

            hits.push({ snippet: text.slice(Math.max(0, at - RADIUS), at + needle.length + RADIUS), tool: author ? `${tool}, by ${author}` : tool });
        }
    }

    return hits;
}

/** Hits split into what research tools returned and what was read out of this repository. */
export function rankHits(hits)
{
    const repository = (hit) => REPOSITORY_TOOLS.test(hit.tool);

    return { repository: hits.filter(repository), research: hits.filter((hit) => !repository(hit)) };
}

function main(argv)
{
    const args = parseArgv(argv);
    const phrases = argv.filter((entry) => !entry.startsWith("--"));

    if (typeof args.only !== "string" || phrases.length === 0)
    {
        console.error("Usage: pnpm run evidence -- --only=YYYY-MM-DD \"phrase\" [\"phrase\" …]");
        process.exit(2);
    }

    const transcripts = transcriptsFor(args.only);

    if (transcripts.length === 0)
    {
        console.error(`No transcript in .sessions/ touched bulletins/ai-morning-bulletin-${args.only}.md.`);
        process.exit(2);
    }

    const parts = transcripts.flatMap((text) => resultParts(toolResults(text, args.only)));

    for (const phrase of phrases)
    {
        const hits = findEvidence(parts, phrase);
        const tally = Object.entries(Object.groupBy(hits, (hit) => hit.tool)).map(([tool, list]) => `${tool} ×${list.length}`);

        console.log(`\n"${phrase}" — ${hits.length === 0 ? "NO tool result mentions it" : tally.join(", ")}`);

        const { repository, research } = rankHits(hits);

        for (const [list, cap, label] of [[research, RESEARCH_SNIPPETS, "from research tools"], [repository, REPOSITORY_SNIPPETS, "read from this repository"]])
        {
            for (const { snippet, tool } of list.slice(0, cap))
            {
                console.log(`  [${tool}] …${snippet}…`);
            }

            if (list.length > cap)
            {
                console.log(`  (${list.length - cap} more ${label} not shown)`);
            }
        }
    }
}

if (process.argv[1] === fileURLToPath(import.meta.url))
{
    main(process.argv.slice(2));
}
