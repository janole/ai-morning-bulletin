#!/usr/bin/env node
/**
 * Say where a proofread of one edition stands, so an interrupted run can be run again.
 *
 * Run: pnpm run proofread:state -- --only=2026-10-05
 *
 * The proofread task edits the edition in place and logs each change in
 * `reviews/<date>.md`. On 2026-10-05 a run timed out between its second edit and writing
 * that log, and a second run would have read the half-corrected file as the writer's
 * original: the two edits invisible, and neither one open to question again. A model
 * cannot tell an original sentence from its predecessor's correction by reading it, so
 * this answers from three things it can compare instead — the edition as committed, the
 * edition on disk, and the journal — and prints one verdict:
 *
 * - FRESH   committed, untouched, no journal: start from step 1.
 * - RESUME  a journal marked in progress: every edit on disk is listed, logged or not.
 * - DONE    the journal is finished: only the checks are left to run.
 * - UNRESOLVED  the journal is finished, but the source check has findings the edition still carries.
 * - STOP    something a run must not proofread on top of; a human decides.
 *
 * The findings are those of `reviews/check/<date>.yaml`, which the pipeline commits before the
 * proofread (`scripts/edition-check.mjs`). They are read from HEAD, so an edit to the file on
 * disk closes nothing. An edition without that record, or whose check failed, has none.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import YAML from "yaml";

import { parseArgv, readEdition } from "./doctor.mjs";
import { checkPath, describeFinding, leadAfter, openFindings } from "./edition-check.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** The repo-relative paths of one date's edition and its proofread journal. */
export function pathsFor(date)
{
    return { edition: `bulletins/ai-morning-bulletin-${date}.md`, review: `reviews/${date}.md` };
}

/**
 * A journal's status. Reviews written before the journal existed carry none, and every one
 * of them was written in one go at the end of a finished run, so no status means done.
 */
export function journalStatus(review)
{
    const status = readEdition(review).meta?.status;

    return status === undefined ? "done" : String(status);
}

/** Every logged change as `{ before, after, findings }`, verbatim from the journal's bold labels; `findings` are the source check's ids it closes. */
export function loggedChanges(review)
{
    const changes = [];

    for (const section of review.split(/^### /m).slice(1))
    {
        const field = (label) => new RegExp(`^\\*\\*${label}:\\*\\*\\s*(.+)$`, "m").exec(section)?.[1].trim();

        const findings = field("Finding")?.match(/\bF\d+\b/g);

        changes.push({ after: field("After"), before: field("Before"), ...findings ? { findings } : {} });
    }

    return changes;
}

/**
 * The edits between two texts as hunks of `{ line, removed, added }`, by longest common
 * subsequence of lines. An edition is a few hundred lines and a paragraph is one line,
 * so a line diff is a sentence diff and the quadratic table is small.
 */
export function lineHunks(before, after)
{
    const a = before.split("\n");
    const b = after.split("\n");
    const table = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));

    for (let i = a.length - 1; i >= 0; i--)
    {
        for (let j = b.length - 1; j >= 0; j--)
        {
            table[i][j] = a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
        }
    }

    const hunks = [];
    let open;
    let i = 0;
    let j = 0;

    while (i < a.length || j < b.length)
    {
        if (i < a.length && j < b.length && a[i] === b[j])
        {
            open = undefined;
            i++;
            j++;
            continue;
        }

        if (!open)
        {
            open = { added: [], line: j + 1, removed: [] };
            hunks.push(open);
        }

        if (j < b.length && (i === a.length || table[i][j + 1] >= table[i + 1][j]))
        {
            open.added.push(b[j++]);
        }
        else
        {
            open.removed.push(a[i++]);
        }
    }

    return hunks;
}

/** Whether a logged change accounts for a hunk: its text on either side of the edit. */
function accounts(change, hunk)
{
    const within = (needle, lines) => needle !== undefined && needle.length > 0 && lines.some((line) => line.includes(needle));

    return within(change.after, hunk.added) || within(change.before, hunk.removed);
}

/**
 * The verdict for one edition, from its committed text (undefined when it was never
 * committed), its text on disk, and its journal (undefined when there is none).
 *
 * `record` is the committed record of the source check, if there is one, and `checked` the draft
 * that check read. `committed` is not that draft once the proofread itself is committed.
 *
 * @param {{ checked?: string, committed?: string, current: string, record?: Record<string, any>, review?: string }} edition
 * @returns {{
 *   changes?: { after?: string, applied?: boolean, before?: string, findings?: string[] }[],
 *   hunks?: ReturnType<typeof lineHunks>,
 *   lead?: ReturnType<typeof leadAfter>,
 *   open?: ReturnType<typeof openFindings>,
 *   reason?: string,
 *   state: string,
 *   unlogged?: ReturnType<typeof lineHunks>,
 * }}
 */
export function proofreadState({ checked, committed, current, record, review })
{
    if (committed === undefined)
    {
        return {
            reason: "the edition is not committed. Without the writer's version in git, an edit cannot be told from the original and an interrupted run cannot be resumed. Commit it exactly as the writer left it, then run this task again.",
            state: "STOP",
        };
    }

    const hunks = lineHunks(committed, current);
    const changes = review === undefined ? [] : loggedChanges(review);
    const open = record === undefined ? [] : openFindings(record, { changes, current, draft: checked ?? committed });
    const found = open.length > 0 ? { lead: leadAfter(record), open } : {};

    if (review === undefined)
    {
        return hunks.length === 0
            ? { ...found, state: "FRESH" }
            : {
                hunks,
                reason: "the edition differs from its commit and there is no journal, so these edits were made outside this task. Do not proofread on top of them; a human decides whether to commit or discard them.",
                state: "STOP",
            };
    }

    const status = journalStatus(review);

    if (status === "done")
    {
        return { changes, ...found, state: open.length > 0 ? "UNRESOLVED" : "DONE" };
    }

    if (status !== "in_progress")
    {
        return { reason: `the journal's status is "${status}"; expected in_progress or done.`, state: "STOP" };
    }

    return {
        changes: changes.map((change) => ({ ...change, applied: hunks.some((hunk) => accounts(change, hunk)) })),
        ...found,
        state: "RESUME",
        unlogged: hunks.filter((hunk) => !changes.some((change) => accounts(change, hunk))),
    };
}

/** Where two lines first differ, so a long paragraph is shown at its edit, not its start. */
function divergence(removed, added)
{
    const [a = "", b = ""] = [removed[0], added[0]];
    let at = 0;

    while (at < a.length && at < b.length && a[at] === b[at]) at++;

    return at;
}

/** A line, shortened to a window that starts shortly before `from`. */
function clip(line, from)
{
    const start = Math.max(0, from - 60);
    const text = line.slice(start, start + 240);

    return `${start > 0 ? "…" : ""}${text}${start + 240 < line.length ? "…" : ""}`;
}

/** The verdict as the text the task reads: the state word first, then what to do. */
export function render(date, verdict)
{
    const { review } = pathsFor(date);
    const out = [`${verdict.state} — ${date}`];
    const hunk = ({ added, line, removed }) =>
    {
        const from = divergence(removed, added);

        return [
            `    at line ${line} of the edition:`,
            ...removed.map((text) => `      was: ${clip(text, from)}`),
            ...added.map((text) => `      now: ${clip(text, from)}`),
        ];
    };

    switch (verdict.state)
    {
        case "FRESH":
            out.push("  The edition is as committed and has no journal. Start at step 1.");
            break;

        case "UNRESOLVED":
            out.push(`  ${review} is marked done, and the findings below are still open. Set its status back to in_progress, close them, and set it to done again.`);
            break;

        case "DONE":
            out.push(`  ${review} is finished with ${verdict.changes.length} logged change${verdict.changes.length === 1 ? "" : "s"}. Do not proofread again; run only the checks in step 9.`);
            break;

        case "STOP":
            out.push(`  Stop: ${verdict.reason}`);
            for (const entry of verdict.hunks ?? []) out.push(...hunk(entry));
            break;

        case "RESUME":
            out.push(`  An earlier run was interrupted. ${review} is in progress with ${verdict.changes.length} logged change${verdict.changes.length === 1 ? "" : "s"}.`);
            verdict.changes.forEach((change, index) =>
            {
                out.push(`  ${change.applied ? "✔" : "✖"} change ${index + 1} ${change.applied ? "is in the edition" : "is logged but NOT in the edition — remove it from the journal or make the edit"}`);
            });
            if (verdict.unlogged.length > 0)
            {
                out.push(`  ${verdict.unlogged.length} edit${verdict.unlogged.length === 1 ? " is" : "s are"} in the edition but not in the journal. Log each one before anything else:`);
                for (const entry of verdict.unlogged) out.push(...hunk(entry));
            }
            break;
    }

    if (verdict.open)
    {
        out.push(`  The source check has ${verdict.open.length} open finding${verdict.open.length === 1 ? "" : "s"}. The edition is published only when each is corrected or removed everywhere it stands:`);

        for (const { finding, why } of verdict.open)
        {
            out.push(...describeFinding(finding).map((line) => `    ${line}`), ...verdict.state === "FRESH" ? [] : why.map((reason) => `        ✖ ${reason}`));
        }

        if (verdict.lead.lost) out.push(`  The lead lost its card. The edition now leads with \`${verdict.lead.story}\`.`);
    }

    return out.join("\n");
}

/** What git holds under `name` (`HEAD:<path>` or a blob's id), or undefined when it holds nothing. */
function gitText(name)
{
    try
    {
        return execFileSync("git", ["show", name], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
    }
    catch
    {
        return undefined;
    }
}

function main(argv)
{
    const args = parseArgv(argv);

    if (typeof args.only !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(args.only))
    {
        console.error("Usage: pnpm run proofread:state -- --only=YYYY-MM-DD");
        process.exit(2);
    }

    const { edition, review } = pathsFor(args.only);
    const read = (file) => (fs.existsSync(path.join(ROOT, file)) ? fs.readFileSync(path.join(ROOT, file), "utf8") : undefined);
    const current = read(edition);

    if (current === undefined)
    {
        console.error(`No edition at ${edition}.`);
        process.exit(2);
    }

    const recorded = gitText(`HEAD:${checkPath(args.only)}`);
    const record = recorded === undefined ? undefined : YAML.parse(recorded);
    const verdict = proofreadState({ checked: record?.draft ? gitText(record.draft) : undefined, committed: gitText(`HEAD:${edition}`), current, record, review: read(review) });

    console.log(render(args.only, verdict));
    process.exit(verdict.state === "STOP" ? 1 : 0);
}

if (process.argv[1] === fileURLToPath(import.meta.url))
{
    main(process.argv.slice(2));
}
