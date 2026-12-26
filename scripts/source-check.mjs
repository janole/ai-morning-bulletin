/**
 * What a run that checks cards against their sources did, read from its transcript.
 *
 * Two checks share this: the wire's (`scripts/wire-check.mjs`, `tasks/check-wire-cards.md`) and
 * the morning's (`scripts/edition-check.mjs`, `tasks/check-morning-cards.md`). Both send an agent
 * with a read-only browser to open the pages a card cites, under the profile `wire-check`, and
 * neither takes its word for it. The operator's rule for one source (2026-12-25): the cited page
 * if it can be read; if it is blocked, a search must return its exact link, and a page on another
 * site must confirm the facts. This module holds that rule, so the two checks cannot drift apart.
 */
import fs from "node:fs";
import path from "node:path";

import { transcriptProfile, urlKey } from "./doctor.mjs";
import { newTranscripts, TIMED_OUT } from "./run-task.mjs";
import { parseWire } from "./wire.mjs";

const SESSIONS = ".sessions";

/** The profile both checking tasks run under. Its transcripts are never evidence for a URL. */
export const CHECK_PROFILE = "wire-check";

/** What a checking run may say about a card. */
export const VERDICTS = ["keep", "correct", "line", "drop"];

/**
 * The fewest characters a page's text may have to count as read. A backstop for the run's own
 * judgement: in a browser on 2026-12-25, Bloomberg's robot check gave 665 characters and The
 * Information's paywall page 1254, while an article is thousands. A genuine page shorter than
 * this counts as blocked, so its card needs a second source or becomes a plain line.
 */
const PAGE_MIN = 1500;

/**
 * Query parameters that say how a reader reached a page, never which page it is. A search returns
 * NYT and WSJ articles with `?eafs_enabled=false`. Only names with no other known use belong here:
 * `ref`, `source` or `id` can pick the page, so they stay part of the address.
 */
const TRACKING = /^(?:utm_\w+|eafs_enabled|fbclid|gclid|gclsrc|dclid|gbraid|wbraid|msclkid|twclid|ttclid|yclid|igshid|mc_cid|mc_eid|mkt_tok|_ga|_gl|_hsenc|_hsmi|srsltid|smid|cmpid|reflink)$/i;

/** A post's address under X's current name: `twitter.com` still works, and both name one page. */
const xHost = (url) => String(url).replace(/^(https?:\/\/)(?:(?:www|mobile)\.)?twitter\.com(?=[/?#]|$)/i, "$1x.com");

/** `urlKey` without tracking parameters. For this check only: `doctor` compares links as they were written. */
export function pageKey(url)
{
    const [address, query] = xHost(url).split("#")[0].split(/\?(.*)/s);
    const kept = (query ?? "").split("&").filter((pair) => pair !== "" && !TRACKING.test(pair.split("=")[0]));

    return urlKey(kept.length > 0 ? `${address}?${kept.join("&")}` : address);
}

/** Text as the site prints it: runs of whitespace are one space. */
export const flat = (text) => String(text).replace(/\s+/g, " ");

/** Whether a value is text with something in it. */
export const nonEmpty = (value) => typeof value === "string" && value.trim() !== "";

/** A URL's host without `www.`, or undefined when it is not a URL. */
export function host(url)
{
    try { return new URL(xHost(url)).hostname.replace(/^www\./, "").toLowerCase(); } catch { return undefined; }
}

/** Whether two URLs are on one site: the same host, or one a subdomain of the other. */
function sameSite(a, b)
{
    const [x, y] = [host(a), host(b)];

    return x === undefined || y === undefined || x === y || x.endsWith(`.${y}`) || y.endsWith(`.${x}`);
}

/**
 * What a checking run's transcript proves it did, as sets of `pageKey`s.
 *
 * `read`: pages opened with `browser_navigate` whose text a later `browser_scrape` or
 * `browser_snapshot` returned. A redirect counts for both addresses, except one that ends on a
 * site's front page, where the article was not. `linked`: the links a `web_search` returned in
 * its `Sources:` list, which comes from the search engine. The prose above that list is a
 * model's, and a link in it proves nothing.
 *
 * @param {string} transcript
 * @returns {{ linked: Set<string>, read: Set<string> }}
 */
export function checkFacts(transcript)
{
    const calls = [];
    const results = new Map();

    for (const raw of transcript.split("\n"))
    {
        if (!raw.includes("\"tool-call\"") && !raw.includes("\"tool-result\"")) continue;

        let record;
        try { record = JSON.parse(raw); } catch { continue; }

        if (record?.type !== "message" || !Array.isArray(record.message?.content)) continue;

        for (const part of record.message.content)
        {
            if (part?.type === "tool-call")
            {
                /* `tool_call` is botbandit's wrapper around a tool it did not load up front. */
                const wrapped = part.toolName === "tool_call";

                calls.push({ id: part.toolCallId, input: (wrapped ? part.input?.input : part.input) ?? {}, name: wrapped ? part.input?.name : part.toolName });
            }
            else if (part?.type === "tool-result" && record.message.role === "tool" && part.output?.type === "text" && typeof part.output.value === "string")
            {
                results.set(part.toolCallId, part.output.value);
            }
        }
    }

    const read = new Set();
    const linked = new Set();
    let open = [];

    for (const { id, input, name } of calls)
    {
        const text = results.get(id) ?? "";
        const failed = text === "" || /^error\b/i.test(text);

        if (name === "browser_navigate")
        {
            const landed = /^url: (\S+)$/m.exec(text)?.[1];

            open = [];

            if (!failed && landed && typeof input.url === "string")
            {
                const frontPage = (url) => { try { return new URL(url).pathname === "/"; } catch { return false; } };

                open = frontPage(landed) && !frontPage(input.url) ? [landed] : [input.url, landed];
            }
        }
        else if ((name === "browser_scrape" && input.format !== "html") || name === "browser_snapshot")
        {
            if (!failed && text.trim().length >= PAGE_MIN) for (const url of open) read.add(pageKey(url));
        }
        else if (name === "web_search" && !failed)
        {
            const sources = text.split(/^Sources:$/m);

            if (sources.length > 1) for (const [, url] of sources.at(-1).matchAll(/^- (https?:\/\/\S+)$/gm)) linked.add(pageKey(url));
        }
    }

    return { linked, read };
}

/**
 * Why the facts of something that cites `item.url` are not confirmed by the pages its check
 * opened, or nothing when they are.
 */
export function unconfirmed(item, entry, facts)
{
    const cited = pageKey(item.url);

    if (entry.source === "read")
    {
        return facts.read.has(cited) ? undefined : `the check says it read the cited page, and its transcript does not show ${PAGE_MIN} characters of that page's text`;
    }

    if (!facts.linked.has(cited)) return "the cited page is blocked and no search returned its exact link";

    return entry.pages.some((page) => !sameSite(page.url, item.url) && facts.read.has(pageKey(page.url)))
        ? undefined
        : `the cited page is blocked and the transcript shows no page on another site with ${PAGE_MIN} characters of text`;
}

/**
 * What is wrong with the parts of a report entry both checks share, or nothing: a known verdict,
 * a reason for anything but `keep`, and for a verdict that keeps the card, the pages behind it.
 */
export function malformedEntry(entry)
{
    if (!VERDICTS.includes(entry.verdict)) return `its verdict is not one of ${VERDICTS.join(", ")}`;
    if (entry.verdict !== "keep" && !nonEmpty(entry.reason)) return "it gives no `reason`";
    if (entry.verdict === "line" || entry.verdict === "drop") return undefined;
    if (entry.source !== "read" && entry.source !== "blocked") return "`source` is not `read` or `blocked`";
    if (!Array.isArray(entry.pages) || entry.pages.length === 0 || !entry.pages.every((page) => nonEmpty(page?.url) && nonEmpty(page?.shows))) return "`pages` does not list what was read, each with a `url` and what it `shows`";

    return undefined;
}

/** A report's parsed value, or undefined with the reason there is none. */
export function readReport(file)
{
    if (!fs.existsSync(file)) return { problem: "the run left no report" };

    const { error, value } = parseWire(fs.readFileSync(file, "utf8"));

    return error ? { problem: `the report is ${error}` } : { value };
}

/** The names of the transcripts in `root`, or none when it has no `.sessions/` yet. */
function listSessions(root)
{
    const dir = path.join(root, SESSIONS);

    return fs.existsSync(dir) ? fs.readdirSync(dir) : [];
}

/** What the newest checking run did, for a checking run to ask about itself before it ends. */
export function newestCheckFacts(root)
{
    /* Transcript names are ULIDs, so the last is the newest: the run that is asking. */
    const own = listSessions(root)
        .filter((name) => name.endsWith(".jsonl"))
        .sort()
        .reverse()
        .map((name) => fs.readFileSync(path.join(root, SESSIONS, name), "utf8"))
        .find((text) => transcriptProfile(text) === CHECK_PROFILE);

    return checkFacts(own ?? "");
}

/**
 * Run a checking task on one file and read back its report.
 *
 * `run` runs the task and returns its exit code. `source` is the file under check and `text` what
 * it holds: a checking run never edits it, so a changed one is put back and the run counts as
 * failed. `problem` says why the run cannot be used, or is undefined.
 *
 * @param {{ report: string, root: string, run: (task: string) => number, source: string, task: string, text: string }} options
 */
export function runChecker({ report, root, run, source, task, text })
{
    const file = path.join(root, source);
    const before = listSessions(root);

    fs.mkdirSync(path.join(root, path.dirname(report)), { recursive: true });

    const code = run(task);
    const read = (name) => fs.readFileSync(path.join(root, SESSIONS, name), "utf8");
    const transcript = newTranscripts(before, listSessions(root)).find((name) => transcriptProfile(read(name)) === CHECK_PROFILE);
    const { problem: unread, value } = readReport(path.join(root, report));
    let problem = code === TIMED_OUT ? "the run was stopped at its time limit" : code !== 0 ? `the run exited ${code}` : transcript === undefined ? `the run left no \`${CHECK_PROFILE}\` transcript` : unread;

    if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text)
    {
        problem = `the run changed ${source}, which was put back`;
        fs.writeFileSync(file, text);
    }

    return {
        facts: transcript === undefined ? { linked: new Set(), read: new Set() } : checkFacts(read(transcript)),
        problem,
        transcript: transcript === undefined ? undefined : `${SESSIONS}/${transcript}`,
        value,
    };
}
