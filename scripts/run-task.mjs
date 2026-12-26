#!/usr/bin/env node
/**
 * Run a task under this repository's own botbandit config, and fail if it ran under another.
 *
 * Run: pnpm run bulletin:run      (tasks/update-ai-morning-bulletin.md)
 *      pnpm run bulletin:proofread
 *      pnpm run bulletin:publish    (tasks/publish-ai-morning-bulletin.md, which runs both)
 *      pnpm run registry:run        (tasks/update-model-registry.md)
 *      node scripts/run-task.mjs [--report] [--timeout=<minutes>] tasks/<task>.md
 *
 * `--report` is for a caller that is itself an agent. boba streams every event of the session
 * to stdout, which in a terminal is the progress display and in a tool result is a whole
 * session's transcript in one reply. With it, the stream goes to `.sessions/<id>.log` and only
 * the run's final answer is printed.
 *
 * `--timeout` ends a run that is still going after that many minutes, browser and all, and exits
 * with `TIMED_OUT`. Without it a run may take as long as it likes.
 *
 * botbandit normally loads `./botbandit.config.yaml` from the working directory, but
 * `BOTBANDIT_CONFIG_PATH` and `BOTBANDIT_HOME` override that. A session of an agent with its
 * own config carries both — the Newsroom article agent did, until it was retired with the
 * articles — so anything it launches inherits that config, home and daemon. On 2026-10-10 a bulletin run started that way failed at
 * once ("Profile \"bulletin\" not found"). That failure was the lucky case: a config that
 * did define a `bulletin` profile would have run the edition under its approval policy and
 * written the transcript into its own home, where `pnpm run doctor` cannot read it, and the
 * doctor only warns when a transcript is missing.
 *
 * So this clears both variables and runs from the repository root, and then checks the one
 * outcome that proves the root config was used: a new transcript in `.sessions/`, which only
 * that config writes to. No new transcript is an error, whatever boba's exit code said.
 *
 * The right config is not enough: on 2026-12-16 a task whose `cwd` boba no longer read loaded
 * this config, wrote its transcript here, and ran in botbandit's scratch home. So the session's
 * first working directory must be this repository too, or the run is an error.
 *
 * And no run may carry `AGENTS.md` in its system prompt. botbandit loads the nearest one for the
 * ollama provider unless the profile sets `systemPrompt: { includeProjectPrompt: false }`, an
 * option botbandit 0.0.47 reads but does not document. Every profile in the root config sets
 * it, and the transcript proves it held: the `contextParts.sections` of a `turn_end` name each
 * part of the system prompt. A transcript that records no `contextParts` at all is an error
 * too, because then this check can no longer see, and a botbandit update that drops the option
 * would bring the file back in silence.
 */
import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SESSIONS = path.join(ROOT, ".sessions");

/** The variables that point botbandit at a config other than the one in the working directory. */
export const OVERRIDES = ["BOTBANDIT_CONFIG_PATH", "BOTBANDIT_HOME"];

/** The exit code of a run stopped at its `--timeout`, as `timeout(1)` has it. */
export const TIMED_OUT = 124;

/** A copy of `env` with every config override removed. */
export function taskEnv(env)
{
    const clean = { ...env };

    for (const name of OVERRIDES) delete clean[name];

    return clean;
}

/** The transcript files in `after` that were not in `before`. */
export function newTranscripts(before, after)
{
    const seen = new Set(before);

    /* Sorted: transcript names are ULIDs, so the first is the run's own session and later ones
       are the nested runs it started (the publisher's pipeline runs the writer and proofreader). */
    return after.filter((name) => name.endsWith(".jsonl") && !seen.has(name)).sort();
}

/** The text of the last assistant message in a transcript, or undefined if it has none. */
export function finalReply(transcript)
{
    let reply;

    for (const line of transcript.split("\n"))
    {
        if (!line.includes("\"assistant\"")) continue;

        let record;
        try { record = JSON.parse(line); } catch { continue; }

        if (record?.type !== "message" || record.message?.role !== "assistant") continue;

        const text = (Array.isArray(record.message.content) ? record.message.content : [])
            .filter((part) => part?.type === "text")
            .map((part) => part.text)
            .join("\n")
            .trim();

        if (text.length > 0) reply = text;
    }

    return reply;
}

/** The working directory a transcript's session started in, or undefined if it records none. */
export function sessionCwd(transcript)
{
    for (const line of transcript.split("\n"))
    {
        if (!line.includes("\"context\"")) continue;

        let record;
        try { record = JSON.parse(line); } catch { continue; }

        if (record?.type === "context" && typeof record.cwd === "string") return record.cwd;
    }

    return undefined;
}

/**
 * The labels of the system-prompt sections a transcript's `turn_end` events record, or
 * undefined when none records `contextParts`.
 */
export function promptSections(transcript)
{
    let labels;

    for (const line of transcript.split("\n"))
    {
        if (!line.includes("\"contextParts\"")) continue;

        let record;
        try { record = JSON.parse(line); } catch { continue; }

        const sections = record?.type === "turn_end" ? record.contextParts?.sections : undefined;

        if (!Array.isArray(sections)) continue;

        labels ??= [];
        for (const section of sections) if (typeof section?.label === "string" && !labels.includes(section.label)) labels.push(section.label);
    }

    return labels;
}

/** The sections among `labels` that are a project prompt file the runs must not load. */
export function projectPrompts(labels)
{
    return labels.filter((label) => /(^|\/)AGENTS\.md$/.test(label));
}

/** `dir` with symlinks resolved, or as given when it no longer exists. */
function realPath(dir)
{
    try { return fs.realpathSync(dir); } catch { return path.resolve(dir); }
}

/** The transcript file names currently in `.sessions/`, or none if it does not exist yet. */
function listTranscripts()
{
    return fs.existsSync(SESSIONS) ? fs.readdirSync(SESSIONS) : [];
}

/** The process ids below `root` in `ps -axo pid=,ppid=` output, `root` first. */
export function processTree(ps, root)
{
    const pairs = ps.split("\n").map((line) => line.trim().split(/\s+/).map(Number));
    const tree = [root];

    for (const parent of tree) tree.push(...pairs.filter(([pid, ppid]) => ppid === parent && !tree.includes(pid)).map(([pid]) => pid));

    return tree;
}

/**
 * Run a command and resolve to its exit status, `TIMED_OUT` when it had to be stopped.
 *
 * `boba` is a launcher that starts the real program, which starts a browser, and killing only the
 * launcher would leave both at work on the repository. So a timeout kills the whole tree.
 *
 * @param {string} command
 * @param {string[]} args
 * @param {{ cwd: string, env: NodeJS.ProcessEnv, minutes?: number, stdio: import("node:child_process").StdioOptions }} options
 * @returns {Promise<{ error?: Error, status: number }>}
 */
export function runLimited(command, args, { cwd, env, minutes, stdio })
{
    return new Promise((resolve) =>
    {
        const child = spawn(command, args, { cwd, env, stdio });
        let stopped = false;
        const timer = minutes === undefined ? undefined : setTimeout(() =>
        {
            stopped = true;

            for (const pid of processTree(spawnSync("ps", ["-axo", "pid=,ppid="], { encoding: "utf8" }).stdout ?? "", child.pid))
            {
                try { process.kill(pid, "SIGKILL"); } catch { /* It ended by itself in the meantime. */ }
            }
        }, minutes * 60000);
        const done = (result) =>
        {
            clearTimeout(timer);
            resolve(result);
        };

        child.on("error", (error) => done({ error, status: 1 }));
        child.on("exit", (code) => done({ status: stopped ? TIMED_OUT : code ?? 1 }));
    });
}

/** Run one task file and return the process exit code. */
async function main(argv)
{
    const report = argv.includes("--report");
    const limit = argv.find((arg) => arg.startsWith("--timeout="))?.slice("--timeout=".length);
    const minutes = limit === undefined ? undefined : Number(limit);
    const task = argv.find((arg) => arg !== "--report" && !arg.startsWith("--timeout="));

    if (!task || !fs.existsSync(path.join(ROOT, task)) || (minutes !== undefined && !(minutes > 0)))
    {
        console.error(`usage: node scripts/run-task.mjs [--report] [--timeout=<minutes>] tasks/<task>.md (got ${task ?? "nothing"})`);

        return 2;
    }

    const inherited = OVERRIDES.filter((name) => process.env[name] !== undefined);

    if (inherited.length > 0) console.error(`run-task: clearing ${inherited.join(", ")} so the repository's config is used`);

    const before = listTranscripts();
    /* Plain `boba` from PATH: such an agent may also set BOBA_BIN to a wrapper in its own home. */
    const logPath = path.join(SESSIONS, `run-task-${Date.now()}.log`);

    if (report) fs.mkdirSync(SESSIONS, { recursive: true });

    const logFd = report ? fs.openSync(logPath, "w") : undefined;
    const run = await runLimited("boba", ["run-task", task], { cwd: ROOT, env: taskEnv(process.env), minutes, stdio: report ? ["ignore", logFd, logFd] : "inherit" });

    if (logFd !== undefined) fs.closeSync(logFd);

    if (run.error)
    {
        console.error(`run-task: could not start boba: ${run.error.message}`);

        return 1;
    }

    if (run.status === TIMED_OUT) console.error(`run-task: stopped after ${minutes} minutes`);

    const written = newTranscripts(before, listTranscripts());

    if (written.length === 0)
    {
        console.error("run-task: no new transcript in .sessions/ — boba refused the task or did not use this repository's botbandit config");
        if (report) console.error(`run-task: boba's output ${path.relative(ROOT, logPath)}`);

        return 1;
    }

    const transcript = fs.readFileSync(path.join(SESSIONS, written[0]), "utf8");
    const cwd = sessionCwd(transcript);

    if (cwd === undefined || realPath(cwd) !== realPath(ROOT))
    {
        console.error(`run-task: the session started in ${cwd ?? "an unrecorded directory"}, not ${ROOT} — check the task's launch.cwd`);
        console.error(`run-task: transcript .sessions/${written.join(", .sessions/")}`);
        if (report) console.error(`run-task: boba's output ${path.relative(ROOT, logPath)}`);

        return 1;
    }

    const sections = promptSections(transcript);
    const loaded = sections === undefined ? [] : projectPrompts(sections);

    /* A run that failed before its first turn ended records no sections; its own failure is the
       report, and this check has nothing to add to it. */
    if (loaded.length > 0 || (sections === undefined && run.status === 0))
    {
        console.error(loaded.length > 0
            ? `run-task: the session's system prompt carried ${loaded.join(", ")} — check that every profile in botbandit.config.yaml sets systemPrompt: { includeProjectPrompt: false }`
            : "run-task: the transcript records no contextParts, so it cannot show the session ran without AGENTS.md — check what the installed botbandit writes to turn_end");
        console.error(`run-task: transcript .sessions/${written.join(", .sessions/")}`);
        if (report) console.error(`run-task: boba's output ${path.relative(ROOT, logPath)}`);

        return 1;
    }

    if (report)
    {
        const id = written[0].replace(/\.jsonl$/, "");
        const kept = path.join(SESSIONS, `${id}.log`);

        fs.renameSync(logPath, kept);
        console.log(finalReply(transcript) ?? "(the run gave no final answer)");
        console.error(`run-task: output .sessions/${id}.log`);
    }

    console.error(`run-task: transcript .sessions/${written.join(", .sessions/")}`);

    return run.status;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
{
    process.exitCode = await main(process.argv.slice(2));
    /* Always the last line: a caller that started this detached (`boba proc start`) has only
       the log to learn how it ended, and `boba proc list` reports no exit code. */
    console.error(`run-task: exit ${process.exitCode}`);
}
