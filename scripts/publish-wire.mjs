#!/usr/bin/env node
/**
 * Write, check and publish one intraday wire update for today, or say why not.
 *
 * Run: pnpm run wire:pipeline                  (one update for today, Europe/Berlin)
 *      pnpm run wire:pipeline -- --status       (say whether an update would run, run nothing)
 *      pnpm run wire:pipeline -- --no-push      (stop before committing)
 *
 * The wire (`scripts/wire.mjs`) is at most two short updates a day, appended to the stories of
 * an edition that is already published. One call is the whole update, with no agent to drive
 * it: the writer (`tasks/update-ai-wire.md`) runs once, then `doctor:wire` and the build, then
 * a commit of the one file, the push and the deploy.
 *
 * There is no `fix` step and no proofread, and both are on purpose. A wire update is optional:
 * a day without one loses nothing, so a draft that fails a check is set aside rather than
 * repaired. It is copied to `.sessions/wire-rejected/` and the file goes back to its committed
 * state, which leaves the checkout exactly as the next run, or the next morning, expects to
 * find it. `docs/bulletin-task.md` (**The wire**) says what that trades away.
 *
 * The last line is always one of:
 *
 *   wire: DONE — <what happened>          an update was published, or there was nothing to add
 *   wire: SKIPPED — <why>                 nothing ran or nothing was kept; the checkout is as it was
 *   wire: STOPPED (human) — <why>         something here needs a person before the next run
 *
 * Pushing `main` deploys the public site. Like `scripts/publish-bulletin.mjs`, this is the
 * only thing in its run that commits or pushes.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { appendsOnly } from "./doctor-wire.mjs";
import { capture, foreignChanges, git, inTree, must, pull, run, status, Stop, todayIn, unexpectedChanges, unpushedSubjects, watchDeploy } from "./publish-bulletin.mjs";
import { parseWire, WIRE_BUDGET, wirePath } from "./wire.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WRITER = "tasks/update-ai-wire.md";
const REJECTED = ".sessions/wire-rejected";

/** The commit subject of one wire update. */
export function wireSubject(date, time)
{
    return `feat: add the ${date} wire update at ${time}`;
}

/** The clock time in the bulletin's time zone, as `HH:MM`. */
export function clockIn(now, timeZone = "Europe/Berlin")
{
    return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", minute: "2-digit", timeZone }).format(now);
}

/**
 * Whether an update may run, from what git says, or why not.
 *
 * `unpushed`: commit subjects on HEAD that origin/main lacks. `foreign`: changed paths under a
 * guarded directory. `published`: today's edition is on origin/main. `committed`: how many
 * updates today's wire file already holds on HEAD.
 */
export function precheck({ committed, date, foreign, published, unpushed })
{
    if (unpushed.length > 0) return { reason: `${unpushed.length} local commit(s) are not on origin/main; pushing would deploy them`, stop: "human" };
    if (foreign.length > 0) return { reason: `uncommitted changes are waiting: ${foreign.join(", ")}`, skip: true };
    if (!published) return { reason: `the ${date} edition is not published yet; the wire only extends a published day`, skip: true };
    if (committed >= WIRE_BUDGET.updates) return { reason: `the ${date} wire already has ${committed} updates, the most a day takes`, skip: true };

    return {};
}

/**
 * What is wrong with the writer's file before `doctor:wire` reads it, or nothing.
 *
 * `doctor:wire` checks the file on its own; these are the rules that need the committed
 * version beside it or the clock, which only the pipeline has.
 */
export function draftProblem(committed, next, { from, to })
{
    if (!appendsOnly(committed, next)) return "it changes or removes an update that is already published";

    const before = Array.isArray(committed?.updates) ? committed.updates.length : 0;
    const after = Array.isArray(next?.updates) ? next.updates : [];

    if (after.length !== before + 1) return `it adds ${after.length - before} updates; a run adds exactly one`;

    const time = after.at(-1)?.time;

    if (typeof time !== "string" || time < from || time > to) return `its time ${JSON.stringify(time)} is not between ${from} and ${to}, when the writer ran`;

    return undefined;
}

/** `--status`, `--no-push` and `--help` from argv. */
function parseArgv(argv)
{
    const args = { push: true };

    for (const entry of argv)
    {
        if (entry === "--") continue;
        if (entry === "--no-push") args.push = false;
        else if (entry === "--status") args.status = true;
        else if (entry === "--help" || entry === "-h") args.help = true;
        else args.unknown = entry;
    }

    return args;
}

/** A skip: nothing was kept and the checkout is as it was. */
class Skip extends Error
{
}

const log = (message) => console.error(`wire: ${message}`);

/** The committed wire file's text and parsed value, or nothing when HEAD has none. */
function committedWire(file)
{
    if (!inTree("HEAD", file)) return { count: 0, text: undefined, value: undefined };

    const text = git("show", `HEAD:${file}`).stdout;
    const { value } = parseWire(text);

    return { count: Array.isArray(value?.updates) ? value.updates.length : 0, text, value };
}

/** Keep the rejected draft for reading, and put the file back as HEAD has it. */
function setAside(date, file, committed, reason)
{
    const target = path.join(ROOT, REJECTED, `${date}-${Date.now()}.yaml`);

    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(path.join(ROOT, file), target);

    if (committed.text === undefined) fs.rmSync(path.join(ROOT, file));
    else fs.writeFileSync(path.join(ROOT, file), committed.text);

    throw new Skip(`${reason}; the draft is kept at ${path.relative(ROOT, target)} and nothing was published`);
}

function main(argv)
{
    const args = parseArgv(argv);

    if (args.help || args.unknown)
    {
        console.error("usage: pnpm run wire:pipeline [-- --status] [--no-push]");

        return args.help ? 0 : 2;
    }

    const date = todayIn(new Date());
    const file = wirePath(date);

    try
    {
        if (git("rev-parse", "--abbrev-ref", "HEAD").stdout.trim() !== "main") throw new Stop("human", "the checkout is not on main");
        if (git("fetch", "--quiet", "origin", "main").status !== 0) throw new Skip("git fetch failed");

        const facts = () => ({
            committed: committedWire(file).count,
            date,
            foreign: foreignChanges(status(), []),
            published: inTree("origin/main", `bulletins/ai-morning-bulletin-${date}.md`),
            unpushed: unpushedSubjects(),
        });
        const check = precheck(facts());

        if (check.stop) throw new Stop(check.stop, check.reason);
        if (check.skip) throw new Skip(check.reason);
        if (args.status)
        {
            console.log("wire: NEXT write");

            return 0;
        }

        pull();

        const committed = committedWire(file);
        const before = status();
        const from = clockIn(new Date());

        log(`${date}: write`);
        run("node", ["scripts/run-task.mjs", "--report", WRITER]);

        const to = clockIn(new Date());
        const stray = unexpectedChanges(before, status(), [file]);

        if (stray.length > 0) throw new Stop("human", `the writer changed files beyond ${file}: ${stray.join(", ")}`);

        const draft = fs.existsSync(path.join(ROOT, file)) ? fs.readFileSync(path.join(ROOT, file), "utf8") : undefined;

        if (draft === undefined || draft === committed.text)
        {
            console.log(`wire: DONE — nothing new worth an update since the ${date} edition`);

            return 0;
        }

        const parsed = parseWire(draft);

        if (parsed.error) setAside(date, file, committed, `the draft is ${parsed.error}`);

        const problem = draftProblem(committed.value, parsed.value, { from, to });

        if (problem) setAside(date, file, committed, `the draft is refused: ${problem}`);

        const doctor = capture("node", ["scripts/doctor-wire.mjs", `--only=${date}`]);

        if (doctor.status !== 0) setAside(date, file, committed, "doctor:wire reports errors; its output is above");
        if (run("pnpm", ["run", "build"]) !== 0) setAside(date, file, committed, "the build fails with the draft; the error is above");

        const time = parsed.value.updates.at(-1).time;

        if (!args.push)
        {
            console.log(`wire: DONE — the ${time} update passed its checks and was not committed (--no-push)`);

            return 0;
        }

        must("git", ["add", "--", file], "human", "git add failed");
        must("git", ["commit", "-m", wireSubject(date, time)], "human", "git commit failed");

        for (let attempt = 1; ; attempt++)
        {
            pull();

            const theirs = unpushedSubjects().filter((subject) => subject !== wireSubject(date, time));

            if (theirs.length > 0) throw new Stop("human", `${theirs.length} other local commit(s) would be pushed with the update`);
            if (run("git", ["push"]) === 0) break;
            if (attempt === 2) throw new Stop("human", "git push was rejected twice; the update is committed locally and the next morning will stop on it");
        }

        console.log(`wire: DONE — ${watchDeploy(`the ${date} wire update at ${time}`)}`);

        return 0;
    }
    catch (error)
    {
        if (error instanceof Skip)
        {
            console.log(`wire: SKIPPED — ${error.message}`);

            return 0;
        }

        if (!(error instanceof Stop)) throw error;

        console.log(`wire: STOPPED (${error.kind}) — ${error.message}`);

        return 1;
    }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
{
    process.exitCode = main(process.argv.slice(2));
}
