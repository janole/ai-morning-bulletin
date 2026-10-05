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
 * - STOP    something a run must not proofread on top of; a human decides.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { parseArgv, readEdition } from "./doctor.mjs";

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

/** Every logged change as `{ before, after }`, verbatim from the journal's bold labels. */
export function loggedChanges(review)
{
    const changes = [];

    for (const section of review.split(/^### /m).slice(1))
    {
        const field = (label) => new RegExp(`^\\*\\*${label}:\\*\\*\\s*(.+)$`, "m").exec(section)?.[1].trim();

        changes.push({ after: field("After"), before: field("Before") });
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
 */
export function proofreadState({ committed, current, review })
{
    if (committed === undefined)
    {
        return {
            reason: "the edition is not committed. Without the writer's version in git, an edit cannot be told from the original and an interrupted run cannot be resumed. Commit it exactly as the writer left it, then run this task again.",
            state: "STOP",
        };
    }

    const hunks = lineHunks(committed, current);

    if (review === undefined)
    {
        return hunks.length === 0
            ? { state: "FRESH" }
            : {
                hunks,
                reason: "the edition differs from its commit and there is no journal, so these edits were made outside this task. Do not proofread on top of them; a human decides whether to commit or discard them.",
                state: "STOP",
            };
    }

    const status = journalStatus(review);
    const changes = loggedChanges(review);

    if (status === "done")
    {
        return { changes, state: "DONE" };
    }

    if (status !== "in_progress")
    {
        return { reason: `the journal's status is "${status}"; expected in_progress or done.`, state: "STOP" };
    }

    return {
        changes: changes.map((change) => ({ ...change, applied: hunks.some((hunk) => accounts(change, hunk)) })),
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

    return out.join("\n");
}

/** The edition's text at HEAD, or undefined when git has never seen it. */
function committedText(file)
{
    try
    {
        return execFileSync("git", ["show", `HEAD:${file}`], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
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

    const verdict = proofreadState({ committed: committedText(edition), current, review: read(review) });

    console.log(render(args.only, verdict));
    process.exit(verdict.state === "STOP" ? 1 : 0);
}

if (process.argv[1] === fileURLToPath(import.meta.url))
{
    main(process.argv.slice(2));
}
