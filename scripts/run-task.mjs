#!/usr/bin/env node
/**
 * Run a task under this repository's own botbandit config, and fail if it ran under another.
 *
 * Run: pnpm run bulletin:run      (tasks/update-ai-morning-bulletin.md)
 *      pnpm run bulletin:proofread
 *      pnpm run registry:run        (tasks/update-model-registry.md)
 *      node scripts/run-task.mjs tasks/<task>.md
 *
 * botbandit normally loads `./botbandit.config.yaml` from the working directory, but
 * `BOTBANDIT_CONFIG_PATH` and `BOTBANDIT_HOME` override that. A session of the Newsroom agent
 * (`newsroom/botbandit.config.yaml`) carries both, so anything it launches inherits the
 * Newsroom's config, home and daemon. On 2026-10-10 a bulletin run started that way failed at
 * once ("Profile \"bulletin\" not found"). That failure was the lucky case: a config that
 * did define a `bulletin` profile would have run the edition under its approval policy and
 * written the transcript into its own home, where `pnpm run doctor` cannot read it, and the
 * doctor only warns when a transcript is missing.
 *
 * So this clears both variables and runs from the repository root, and then checks the one
 * outcome that proves the root config was used: a new transcript in `.sessions/`, which only
 * that config writes to. No new transcript is an error, whatever boba's exit code said.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SESSIONS = path.join(ROOT, ".sessions");

/** The variables that point botbandit at a config other than the one in the working directory. */
export const OVERRIDES = ["BOTBANDIT_CONFIG_PATH", "BOTBANDIT_HOME"];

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

    return after.filter((name) => name.endsWith(".jsonl") && !seen.has(name));
}

/** The transcript file names currently in `.sessions/`, or none if it does not exist yet. */
function listTranscripts()
{
    return fs.existsSync(SESSIONS) ? fs.readdirSync(SESSIONS) : [];
}

/** Run one task file and return the process exit code. */
function main(argv)
{
    const task = argv[0];

    if (!task || !fs.existsSync(path.join(ROOT, task)))
    {
        console.error(`usage: node scripts/run-task.mjs tasks/<task>.md (got ${task ?? "nothing"})`);

        return 2;
    }

    const inherited = OVERRIDES.filter((name) => process.env[name] !== undefined);

    if (inherited.length > 0) console.error(`run-task: clearing ${inherited.join(", ")} so the repository's config is used`);

    const before = listTranscripts();
    /* Plain `boba` from PATH: the Newsroom also sets BOBA_BIN to a wrapper in its own home. */
    const run = spawnSync("boba", ["run-task", task], { cwd: ROOT, env: taskEnv(process.env), stdio: "inherit" });

    if (run.error)
    {
        console.error(`run-task: could not start boba: ${run.error.message}`);

        return 1;
    }

    const written = newTranscripts(before, listTranscripts());

    if (written.length === 0)
    {
        console.error("run-task: no new transcript in .sessions/ — the run did not use this repository's botbandit config");

        return 1;
    }

    console.error(`run-task: transcript .sessions/${written.join(", .sessions/")}`);

    return run.status ?? 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
{
    process.exitCode = main(process.argv.slice(2));
}
