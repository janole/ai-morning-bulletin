#!/usr/bin/env node
/**
 * Print one row per edition: what it covered, how long it ran, and what the run cost.
 *
 * Run: pnpm run edition-stats -- --since=2026-12-01
 *      pnpm run edition-stats -- --since=2026-12-01 --until=2026-12-15 --json
 *      pnpm run edition-stats -- --since=2026-12-01 --sessions=/path/to/.sessions
 *
 * It exists so a change to what a morning covers can be judged against measured mornings
 * rather than remembered ones: the move from six cards to ten, and the wider sweep after it,
 * are reviewed against the same columns measured before them. Read-only, like `ledger`: it
 * reads `bulletins/` and the transcripts and writes nothing.
 *
 * The run columns come from `.sessions/`, which only the checkout that runs the morning has.
 * `--sessions=` points a worktree at that directory; without transcripts the run columns
 * print as `–` and the edition columns are still exact.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { collectUrls, parseArgv, readEdition } from "./doctor.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "bulletins");
const FILENAME = /^ai-morning-bulletin-(\d{4}-\d{2}-\d{2})\.md$/;

/* The task heading each run's first prompt opens with: which session wrote an edition and
   which proofread it. The publisher session also touches the edition, but only relays the
   other two, so its cost is theirs counted twice. */
const RUN_KINDS = { proofread: "# Proofread AI Morning Bulletin", writer: "# Update AI Morning Bulletin" };

/** Tools that go looking for news, grouped the way the task's procedure names them. */
export const SEARCH_TOOLS = {
    github: /^github_/,
    hn: /^hackernews_/,
    web: /^web_search$/,
};

/**
 * What an edition carries, read from its source.
 *
 * Words are the body's prose: a markdown link counts its text, never its URL, so a story
 * with five citations does not read as longer than one with one. Links are the distinct
 * URLs in the body, which is where every citation sits.
 */
export function editionStats(source)
{
    const { body, meta = {} } = readEdition(source);
    const coverage = Array.isArray(meta.coverage) ? meta.coverage : [];
    const count = (status) => coverage.filter((entry) => entry?.status === status).length;
    const prose = body
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/https?:\/\/\S+/g, " ");

    return {
        cards: Array.isArray(meta.cards) ? meta.cards.length : 0,
        carryover: count("carryover"),
        escalating: count("escalating"),
        finds: Array.isArray(meta.finds) ? meta.finds.length : 0,
        links: collectUrls(body).length,
        new: count("new"),
        words: (prose.match(/[\p{L}\p{N}][\p{L}\p{N}'’.,%$-]*/gu) ?? []).length,
    };
}

/** Each JSON record of a transcript, skipping lines that do not parse. */
function records(transcript)
{
    return transcript.split("\n").flatMap((line) =>
    {
        try
        {
            return line.trim() ? [JSON.parse(line)] : [];
        }
        catch
        {
            return [];
        }
    });
}

/**
 * Which run a transcript is for an edition: `writer`, `proofread`, or nothing.
 *
 * Decided by the task the session was sent and by whether it wrote the edition's file,
 * so a wire or registry session that only read the edition is never counted.
 */
export function runKind(transcript, date)
{
    const all = records(transcript);
    const prompt = all.find((record) => record.type === "send")?.prompt?.trimStart() ?? "";
    const kind = Object.keys(RUN_KINDS).find((key) => prompt.startsWith(RUN_KINDS[key]));
    const file = `bulletins/ai-morning-bulletin-${date}.md`;
    const wrote = toolCalls(all).some((call) => ["fs_patch", "fs_write"].includes(call.toolName) && String(call.input?.path ?? "").endsWith(file));

    return kind && wrote ? kind : undefined;
}

/** Every tool call an assistant message made. */
function toolCalls(all)
{
    return all
        .filter((record) => record.type === "message" && record.message?.role === "assistant" && Array.isArray(record.message.content))
        .flatMap((record) => record.message.content.filter((part) => part?.type === "tool-call"));
}

/**
 * What one session cost: searches by kind, turns, tokens and the time its loops ran.
 *
 * Input tokens are summed over turns, because every turn resends the whole context and that
 * is what is billed; `peak` is the largest single context. Time is the sum of each
 * `loop_start` to the `loop_end` after it, so a session resumed hours later is not charged
 * for the hours in between.
 */
export function runStats(transcript)
{
    const all = records(transcript);
    const searches = { github: 0, hn: 0, web: 0 };

    for (const call of toolCalls(all))
    {
        const kind = Object.keys(SEARCH_TOOLS).find((key) => SEARCH_TOOLS[key].test(call.toolName ?? ""));

        if (kind) searches[kind] += 1;
    }

    let input = 0;
    let output = 0;
    let peak = 0;
    let turns = 0;
    let ms = 0;
    let started;

    for (const record of all)
    {
        if (record.type === "turn_end")
        {
            const usage = record.usage ?? {};

            turns += 1;
            input += usage.inputTokens ?? 0;
            output += usage.outputTokens ?? 0;
            peak = Math.max(peak, usage.inputTokens ?? 0);
        }
        else if (record.type === "loop_start")
        {
            started = Date.parse(record.timestamp);
        }
        else if (record.type === "loop_end" && started !== undefined)
        {
            ms += Date.parse(record.timestamp) - started;
            started = undefined;
        }
    }

    return { input, ms, output, peak, searches, turns };
}

/** Two sessions' costs added, for a date that took more than one attempt. */
export function addRuns(a, b)
{
    if (!a) return b;

    return {
        input: a.input + b.input,
        ms: a.ms + b.ms,
        output: a.output + b.output,
        peak: Math.max(a.peak, b.peak),
        searches: { github: a.searches.github + b.searches.github, hn: a.searches.hn + b.searches.hn, web: a.searches.web + b.searches.web },
        turns: a.turns + b.turns,
    };
}

/** The writer and proofread runs of every date in `dates`, with how many sessions each took. */
export function runsByDate(transcripts, dates)
{
    const out = new Map(dates.map((date) => [date, { proofread: undefined, proofreads: 0, writer: undefined, writers: 0 }]));

    for (const transcript of transcripts)
    {
        for (const date of dates)
        {
            if (!transcript.includes(`ai-morning-bulletin-${date}.md`)) continue;

            const kind = runKind(transcript, date);

            if (!kind) continue;

            const entry = out.get(date);

            entry[kind] = addRuns(entry[kind], runStats(transcript));
            entry[`${kind}s`] += 1;
        }
    }

    return out;
}

const thousands = (tokens) => `${Math.round(tokens / 1000)}k`;
const minutes = (ms) => `${(ms / 60000).toFixed(1)}`;

/** The rows as a markdown table, one edition per row. */
export function formatTable(rows)
{
    const head = ["Date", "New", "Esc.", "Carry", "Cards", "Finds", "Words", "Links", "HN", "Web", "GitHub", "Writer turns", "Writer in / out", "Writer min", "Proofread in / out", "Proofread min"];
    const lines = [`| ${head.join(" | ")} |`, `|${head.map((_, index) => (index === 0 ? "---" : "--:")).join("|")}|`];

    for (const { date, edition, runs } of rows)
    {
        const { proofread, writer } = runs ?? {};
        const dash = "–";
        const cells = [
            date,
            edition.new, edition.escalating, edition.carryover, edition.cards, edition.finds, edition.words, edition.links,
            writer ? writer.searches.hn : dash,
            writer ? writer.searches.web : dash,
            writer ? writer.searches.github : dash,
            writer ? writer.turns : dash,
            writer ? `${thousands(writer.input)} / ${thousands(writer.output)}` : dash,
            writer ? minutes(writer.ms) : dash,
            proofread ? `${thousands(proofread.input)} / ${thousands(proofread.output)}` : dash,
            proofread ? minutes(proofread.ms) : dash,
        ];

        lines.push(`| ${cells.join(" | ")} |`);
    }

    return lines.join("\n");
}

/** Every edition date in `bulletins/` inside the inclusive range. */
function editionDates(since, until)
{
    return fs.readdirSync(SOURCE)
        .map((entry) => FILENAME.exec(entry)?.[1])
        .filter((date) => date && (!since || date >= since) && (!until || date <= until))
        .sort();
}

function main(argv)
{
    const args = parseArgv(argv);

    if (typeof args.since !== "string")
    {
        console.error("Usage: pnpm run edition-stats -- --since=<YYYY-MM-DD> [--until=<YYYY-MM-DD>] [--sessions=<dir>] [--json]");
        process.exit(2);
    }

    const dates = editionDates(args.since, typeof args.until === "string" ? args.until : undefined);
    const sessions = path.resolve(ROOT, typeof args.sessions === "string" ? args.sessions : ".sessions");
    const transcripts = fs.existsSync(sessions)
        ? fs.readdirSync(sessions).filter((entry) => entry.endsWith(".jsonl")).map((entry) => fs.readFileSync(path.join(sessions, entry), "utf8"))
        : [];
    const runs = runsByDate(transcripts, dates);
    const rows = dates.map((date) => ({
        date,
        edition: editionStats(fs.readFileSync(path.join(SOURCE, `ai-morning-bulletin-${date}.md`), "utf8")),
        runs: runs.get(date),
    }));

    if (args.json)
    {
        console.log(JSON.stringify(rows, null, 2));
        return;
    }

    if (transcripts.length === 0)
    {
        console.error(`No transcripts in ${sessions}: run columns are empty.`);
    }

    console.log(formatTable(rows));

    const retried = rows.filter(({ runs: entry }) => entry.writers > 1 || entry.proofreads > 1).map(({ date }) => date);

    if (retried.length > 0)
    {
        console.log(`\nMore than one writer or proofread session, costs summed: ${retried.join(", ")}`);
    }
}

if (process.argv[1] === fileURLToPath(import.meta.url))
{
    main(process.argv.slice(2));
}
