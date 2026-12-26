#!/usr/bin/env node
/**
 * Take today's edition one step further towards publication, and say what comes next.
 *
 * Run: pnpm run bulletin:pipeline                       (the next step for today, Europe/Berlin)
 *      pnpm run bulletin:pipeline -- --status            (name the next step, run nothing)
 *      pnpm run bulletin:pipeline -- --no-push           (the last step stops before committing)
 *      pnpm run bulletin:pipeline -- --date=YYYY-MM-DD
 *
 * This is the mechanical half of `tasks/publish-ai-morning-bulletin.md`, which an agent runs
 * with `pnpm run bulletin:publish` and which calls this script until it says DONE. Each call
 * reads where the day stands from git alone, runs exactly one step and exits:
 *
 *   write     no edition yet: run the writer (`tasks/update-ai-morning-bulletin.md`).
 *   draft     an uncommitted edition: doctor 0 errors, nothing touched beyond it, a green
 *             build, then commit it as written. The proofread compares against that commit.
 *   check     the original is committed: run `tasks/check-morning-cards.md`, which compares the
 *             first three cards with the pages they cite, and commit the record of it. It edits
 *             nothing. A check that crashes, hangs or leaves no usable report is recorded as not
 *             run, and the day goes on without it.
 *   proofread run `tasks/proofread-ai-morning-bulletin.md` until `proofread:state` says DONE,
 *             which it does only when every finding of the check was corrected or removed.
 *   publish   the proofread is done: doctor 0 errors, nothing touched beyond the edition and
 *             its logs, `pnpm run ok`, commit the proofread, push only this day's commits,
 *             and watch the deploy.
 *
 * Because the state lives in git, a call can die anywhere and the next one carries on. The
 * last line is always one of:
 *
 *   pipeline: NEXT <step>                  run this script again
 *   pipeline: DONE — <what happened>       nothing left to do today
 *   pipeline: STOPPED (retry) — <why>      a step failed in a way that running it again may fix
 *   pipeline: STOPPED (fix) — <why>        the writer's draft is wrong and may be corrected
 *   pipeline: STOPPED (human) — <why>      leave everything as it is; a person decides
 *
 * Only the draft step ever stops with `fix`: before the original is committed, a correction
 * is still the writer's text. After it, an edit outside the proofread's journal would read as
 * an unlogged proofread change, so every later failure is for a human.
 *
 * Pushing `main` deploys the public site. This script is the only thing in the morning run
 * that commits or pushes, and every check is a reason for it not to.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import YAML from "yaml";

import { checkEdition, checkNote, checkPath, EDITION_CHECKER, leadAfter, renderRecord } from "./edition-check.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WRITER = "tasks/update-ai-morning-bulletin.md";
const PROOFREADER = "tasks/proofread-ai-morning-bulletin.md";

/**
 * The directories a waiting edition, proofread or wire update leaves changes in.
 *
 * `wire/` because a wire run that died mid-way leaves its draft there, and the site's build
 * reads it: the morning would otherwise build, and stop on, a file nobody checked.
 */
export const GUARDED = ["bulletins/", "content/", "reviews/", "wire/"];

/** The files one day's run may write: the edition, its page, the index, the check's record and two logs. */
export function pathsFor(date)
{
    return {
        check: checkPath(date),
        edition: `bulletins/ai-morning-bulletin-${date}.md`,
        log: `reviews/publish/${date}.md`,
        meta: "content/_meta.js",
        page: `content/${date}.mdx`,
        review: `reviews/${date}.md`,
    };
}

/** The commit subjects this script writes for one day. */
export function subjectsFor(date)
{
    return {
        check: `docs: record the source check of the ${date} bulletin`,
        original: `feat: add the ${date} AI Morning Bulletin exactly as the run wrote it`,
        proofread: `fix: proofread the ${date} AI Morning Bulletin`,
        review: `docs: add proofread review for the ${date} bulletin`,
    };
}

/** Today's date in the bulletin's time zone, as `YYYY-MM-DD`. */
export function todayIn(now, timeZone = "Europe/Berlin")
{
    return new Intl.DateTimeFormat("en-CA", { day: "2-digit", month: "2-digit", timeZone, year: "numeric" }).format(now);
}

/** The paths named by `git status --porcelain` output, renames reported by their new path. */
export function changedPaths(porcelain)
{
    return porcelain
        .split("\n")
        .filter((line) => line.length > 3)
        .map((line) => line.slice(3).split(" -> ").pop().replace(/^"|"$/g, ""));
}

/** The changed paths under a guarded directory that are not in `allowed`. */
export function foreignChanges(paths, allowed)
{
    return paths.filter((file) => GUARDED.some((dir) => file.startsWith(dir)) && !allowed.includes(file));
}

/** The paths in `after` that were not already changed in `before` and are not in `allowed`. */
export function unexpectedChanges(before, after, allowed)
{
    const known = new Set([...before, ...allowed]);

    return after.filter((file) => !known.has(file));
}

/** The error and warning totals from doctor's last line, or undefined if it printed none. */
export function doctorCounts(output)
{
    const match = /checked: (\d+) errors?, (\d+) warnings?\./.exec(output);

    return match ? { errors: Number(match[1]), warnings: Number(match[2]) } : undefined;
}

/** The verdict word `proofread:state` opens its output with. */
export function proofreadVerdict(output)
{
    return /^(FRESH|RESUME|DONE|UNRESOLVED|STOP)\b/m.exec(output)?.[1];
}

/**
 * The next step for one day, from what git says about it, or a stop that needs a human.
 *
 * `published`: the edition is on origin/main. `written`: the file exists. `committed`: HEAD
 * has it. `unpushed`: subjects of the commits on HEAD that origin/main lacks. `foreign`:
 * changes under a guarded directory that are not this day's. `verdict`: proofread:state's
 * first word, when the edition is committed. `checked`: HEAD has the record of the source check.
 * `leadless`: that check confirmed no card the edition could lead with.
 *
 * Only an edition nobody has started to proofread is checked: a proofread under way has already
 * read it without the findings.
 *
 * @param {{ checked?: boolean, committed: boolean, date: string, foreign: string[], leadless?: boolean, published: boolean, unpushed: string[], verdict?: string, written: boolean }} day
 * @returns {{ done?: string, reason?: string, step?: string, stop?: string }}
 */
export function nextStep({ checked, committed, date, foreign, leadless, published, unpushed, verdict, written })
{
    const ours = Object.values(subjectsFor(date));
    const theirs = unpushed.filter((subject) => !ours.includes(subject));

    if (theirs.length > 0) return { reason: `${theirs.length} local commit(s) that are not this run's are not on origin/main; pushing would deploy them`, stop: "human" };
    if (foreign.length > 0) return { reason: `uncommitted changes are waiting for a human: ${foreign.join(", ")}`, stop: "human" };
    if (published && unpushed.length === 0) return { done: `the ${date} edition is already on origin/main` };
    if (!written) return { step: "write" };
    if (!committed) return { step: "draft" };
    if (verdict === "FRESH" && !checked) return { step: "check" };
    if (leadless) return { reason: `the source check could not confirm the lead or any other card it read, so nothing is fit to lead the edition; ${checkPath(date)} has its reasons`, stop: "human" };
    if (verdict === "FRESH" || verdict === "RESUME" || verdict === "UNRESOLVED") return { step: "proofread" };
    if (verdict === "DONE") return { step: "publish" };

    return { reason: `proofread:state says ${verdict ?? "nothing"}; run \`pnpm run proofread:state -- --only=${date}\` for its reason`, stop: "human" };
}

/** `--date=`, `--no-push`, `--status` and `--help` from argv. */
export function parseArgv(argv)
{
    /** @type {{ date?: string, help?: boolean, push: boolean, status?: boolean, unknown?: string }} */
    const args = { push: true };

    for (const entry of argv)
    {
        // `pnpm run bulletin:pipeline -- --status` passes the separator through.
        if (entry === "--") continue;
        if (entry === "--no-push") args.push = false;
        else if (entry === "--status") args.status = true;
        else if (entry === "--help" || entry === "-h") args.help = true;
        else if (entry.startsWith("--date=")) args.date = entry.slice("--date=".length);
        else args.unknown = entry;
    }

    return args;
}

/** A step that cannot go on: `retry`, `fix` or `human`, and the reason the agent reads. */
export class Stop extends Error
{
    constructor(kind, message)
    {
        super(message);
        this.kind = kind;
    }
}

const log = (message) => console.error(`pipeline: ${message}`);

/** Run a command in the repository root with inherited output, returning its exit code. */
export function run(command, args)
{
    log(`$ ${command} ${args.join(" ")}`);

    const result = spawnSync(command, args, { cwd: ROOT, stdio: "inherit" });

    if (result.error) throw new Stop("human", `could not start ${command}: ${result.error.message}`);

    return result.status ?? 1;
}

/** Run a command and capture its output, echoing it unless told not to. */
export function capture(command, args, { echo = true } = {})
{
    const result = spawnSync(command, args, { cwd: ROOT, encoding: "utf8" });

    if (result.error) throw new Stop("human", `could not start ${command}: ${result.error.message}`);

    const output = `${result.stdout ?? ""}${result.stderr ?? ""}`;

    if (echo) process.stderr.write(output);

    return { output, status: result.status ?? 1, stdout: result.stdout ?? "" };
}

/** Run a command that must succeed, or stop with `kind`. */
export function must(command, args, kind, failure)
{
    if (run(command, args) !== 0) throw new Stop(kind, failure);
}

/** A git command's captured output, never echoed. */
export const git = (...args) => capture("git", args, { echo: false });
/** Every changed or untracked path in the checkout. */
export const status = () => changedPaths(git("status", "--porcelain", "--untracked-files=all").stdout);
const exists = (file) => fs.existsSync(path.join(ROOT, file));
/** Whether `ref` holds `file`. */
export const inTree = (ref, file) => git("cat-file", "-e", `${ref}:${file}`).status === 0;
/** Subjects of the local commits origin/main does not have. */
export const unpushedSubjects = () => git("log", "--format=%s", "origin/main..HEAD").stdout.split("\n").filter(Boolean);
const verdictFor = (date) => proofreadVerdict(capture("node", ["scripts/proofread-state.mjs", `--only=${date}`], { echo: false }).output);

/** The committed record of the day's source check, or undefined when HEAD has none. */
function checkRecord(date)
{
    const file = checkPath(date);

    return inTree("HEAD", file) ? YAML.parse(git("show", `HEAD:${file}`).stdout) : undefined;
}

/** What git says about the day, for `nextStep`. */
function facts(date, files)
{
    if (git("rev-parse", "--abbrev-ref", "HEAD").stdout.trim() !== "main") throw new Stop("human", "the checkout is not on main");
    if (git("fetch", "--quiet", "origin", "main").status !== 0) throw new Stop("retry", "git fetch failed");

    const committed = inTree("HEAD", files.edition);
    const record = checkRecord(date);
    const lead = leadAfter(record);
    /* Once committed, the record is what the proofread answers to: only a commit may change it. */
    const own = Object.values(files).filter((file) => record === undefined || file !== files.check);

    return {
        checked: record !== undefined,
        committed,
        date,
        foreign: foreignChanges(status(), own),
        leadless: lead.lost && lead.story === undefined,
        published: inTree("origin/main", files.edition),
        unpushed: unpushedSubjects(),
        verdict: committed ? verdictFor(date) : undefined,
        written: exists(files.edition),
    };
}

/** Doctor on one date: its counts, stopping with `kind` on any error. */
function doctor(date, kind, when)
{
    const { output, status: code } = capture("node", ["scripts/doctor.mjs", `--only=${date}`]);
    const counts = doctorCounts(output);

    if (code !== 0 || !counts) throw new Stop(kind, `doctor reports errors ${when}; its output is above`);

    return counts;
}

/** Stop if anything outside this day's files changed since the call began. */
function noStrays(before, allowed, who)
{
    const stray = unexpectedChanges(before, status(), allowed);

    if (stray.length > 0) throw new Stop("human", `${who} changed files beyond the edition: ${stray.join(", ")}`);
}

/** Pull, rebasing this day's commits onto whatever the snapshot workflow pushed. */
export function pull()
{
    if (run("git", ["pull", "--rebase", "--autostash"]) !== 0)
    {
        run("git", ["rebase", "--abort"]);
        throw new Stop("human", "git pull --rebase hit a conflict; nothing was pushed");
    }
}

/** The write step: one writer run. */
function write(files, before)
{
    pull();

    if (exists(files.edition)) return;

    const code = run("node", ["scripts/run-task.mjs", "--report", WRITER]);

    if (!exists(files.edition)) throw new Stop("retry", `the writer exited ${code} and left no edition`);

    noStrays(before, Object.values(files), "the writer");
}

/** The draft step: check the writer's edition, then commit it as written. */
function draft(date, files, before)
{
    doctor(date, "fix", "on the draft");
    noStrays(before, Object.values(files), "the draft step");

    if (run("pnpm", ["run", "build"]) !== 0) throw new Stop("fix", "the build fails on the draft; the error naming the line is above");

    const staged = [files.edition, files.page, files.meta, files.log].filter((file) => status().includes(file));

    must("git", ["add", "--", ...staged], "human", "git add failed");
    must("git", ["commit", "-m", subjectsFor(date).original], "human", "git commit failed");
}

/** The check step: one checking run on the committed draft, then a commit of what it came to. */
function check(date, files, before)
{
    const draft = git("show", `HEAD:${files.edition}`).stdout;
    let record;

    try
    {
        record = checkEdition({
            blob: git("rev-parse", `HEAD:${files.edition}`).stdout.trim(),
            date,
            draft,
            run: (task) => run("node", ["scripts/run-task.mjs", "--report", `--timeout=${EDITION_CHECKER.minutes}`, task]),
        });
    }
    catch (error)
    {
        /* Whatever broke, it is the check that broke and not the edition, which goes on without it. */
        record = { edition: files.edition, problem: `its script failed: ${error.message}` };
    }

    noStrays(before, [files.check], "the source check");
    fs.mkdirSync(path.dirname(path.join(ROOT, files.check)), { recursive: true });
    fs.writeFileSync(path.join(ROOT, files.check), renderRecord(record));

    if (record.problem) log(checkNote(record));
    for (const { note, result, story } of record.cards ?? []) log(`${story}: ${result}${note ? ` (${note})` : ""}`);

    must("git", ["add", "--", files.check], "human", "git add failed");
    must("git", ["commit", "-m", subjectsFor(date).check], "human", "git commit failed");
}

/**
 * The proofread step: a proofreader run, then its verdict.
 *
 * A proofread that finishes with a finding of the source check still open gets one more run,
 * which is told what is missing. After that a person decides.
 */
function proofread(date)
{
    const once = () =>
    {
        run("node", ["scripts/run-task.mjs", "--report", PROOFREADER]);

        return verdictFor(date);
    };
    let verdict = once();

    if (verdict === "UNRESOLVED")
    {
        log("the proofread left findings of the source check open; running it once more");
        verdict = once();
    }

    if (verdict === "UNRESOLVED") throw new Stop("human", `the proofread left findings of the source check open; \`pnpm run proofread:state -- --only=${date}\` lists them`);

    if (verdict === "RESUME") throw new Stop("retry", "the proofread was interrupted; running it again resumes it");
    if (verdict !== "DONE") throw new Stop("human", `proofread:state says ${verdict ?? "nothing"} after the proofread`);
}

/** The publish step: final checks, the proofread's commit, the push and the deploy. */
function publish(date, files, before, push)
{
    doctor(date, "human", "after the proofread");
    noStrays(before, Object.values(files), "the proofread");
    must("pnpm", ["run", "ok"], "human", "pnpm run ok fails after the proofread");

    const note = checkNote(checkRecord(date));

    if (!push) return `checked without pushing. Read \`git diff\` and ${files.review}, commit, then push; ${note}`;

    const owned = [files.edition, files.page, files.meta, files.review, files.log];
    const dirty = status().filter((file) => owned.includes(file));

    if (dirty.length > 0)
    {
        const subjects = subjectsFor(date);
        const subject = dirty.some((file) => file !== files.review && file !== files.log) ? subjects.proofread : subjects.review;

        must("git", ["add", "--", ...dirty], "human", "git add failed");
        must("git", ["commit", "-m", subject], "human", "git commit failed");
    }

    for (let attempt = 1; ; attempt++)
    {
        pull();

        const theirs = nextStep({ ...facts(date, files), verdict: "DONE" });

        if (theirs.stop) throw new Stop(theirs.stop, theirs.reason);
        if (run("git", ["push"]) === 0) break;
        if (attempt === 2) throw new Stop("retry", "git push was rejected twice; the commits are local");
    }

    return `${watchDeploy(`the ${date} edition`)}; ${note}`;
}

/** Wait for the deploy run of the pushed commit and report how it ended; `what` names what was pushed. */
export function watchDeploy(what)
{
    const head = git("rev-parse", "HEAD").stdout.trim();

    for (let tries = 0; tries < 12; tries++)
    {
        const list = capture("gh", ["run", "list", "--workflow=deploy.yml", "--branch=main", "--limit=5", "--json=databaseId,headSha"], { echo: false });

        if (list.status !== 0) throw new Stop("human", "pushed, but gh could not list deploy runs; check the deploy by hand");

        const found = JSON.parse(list.stdout).find((entry) => entry.headSha === head);

        if (found)
        {
            if (run("gh", ["run", "watch", String(found.databaseId), "--exit-status", "--interval=15"]) !== 0)
            {
                throw new Stop("human", `pushed, but deploy run ${found.databaseId} failed; the site still serves the previous build`);
            }

            return `${what} is published and deployed`;
        }

        spawnSync("sleep", ["5"]);
    }

    throw new Stop("human", "pushed, but no deploy run for the pushed commit appeared within a minute; check it by hand");
}

function main(argv)
{
    const args = parseArgv(argv);

    if (args.help || args.unknown)
    {
        console.error("usage: pnpm run bulletin:pipeline [-- --status] [--no-push] [--date=YYYY-MM-DD]");

        return args.help ? 0 : 2;
    }

    const date = args.date ?? todayIn(new Date());

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date))
    {
        console.error(`pipeline: --date must be YYYY-MM-DD (got ${date})`);

        return 2;
    }

    const files = pathsFor(date);

    try
    {
        const next = nextStep(facts(date, files));

        if (next.stop) throw new Stop(next.stop, next.reason);
        if (next.done)
        {
            const record = checkRecord(date);

            console.log(`pipeline: DONE — ${next.done}${record ? `; ${checkNote(record)}` : ""}`);

            return 0;
        }
        if (args.status)
        {
            console.log(`pipeline: NEXT ${next.step}`);

            return 0;
        }

        log(`${date}: ${next.step}`);

        const before = status();
        let done;

        if (next.step === "write") write(files, before);
        else if (next.step === "draft") draft(date, files, before);
        else if (next.step === "check") check(date, files, before);
        else if (next.step === "proofread") proofread(date);
        else done = publish(date, files, before, args.push);

        if (done)
        {
            console.log(`pipeline: DONE — ${done}`);

            return 0;
        }

        const after = nextStep(facts(date, files));

        if (after.stop) throw new Stop(after.stop, after.reason);

        console.log(after.done ? `pipeline: DONE — ${after.done}` : `pipeline: NEXT ${after.step}`);

        return 0;
    }
    catch (error)
    {
        if (!(error instanceof Stop)) throw error;

        console.log(`pipeline: STOPPED (${error.kind}) — ${error.message}`);

        return 1;
    }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
{
    process.exitCode = main(process.argv.slice(2));
}
