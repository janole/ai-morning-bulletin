#!/usr/bin/env node
/**
 * Take a dated snapshot of the Terminal-Bench 4.0 leaderboard, the registry's independent benchmark.
 *
 * Run: pnpm run snapshot:benchmarks
 *
 * Overwrites `data/snapshots/terminal-bench.json`. The source is the leaderboard's own
 * submission files in `harbor-framework/terminal-bench` on GitHub, Apache-2.0, read at one
 * pinned commit. Not the Harbor Hub page, which renders the same rows: the repository is
 * the licensed copy, and a file at a commit is a citation a reader can open.
 *
 * Every 4.0 row is a maintainer run ("Community submissions are currently closed",
 * `leaderboard/SUBMIT.md`), which is what lets the registry call it `independent`. The
 * Hub lists more rows than the repository holds (effort sweeps, GPT-6 Astra); those are
 * not here, and `docs/model-leaderboard-references.md` says why they are not scraped.
 *
 * Selection only, as with `snapshot-models.mjs`: numbers keep the leaderboard's units, and
 * the per-trial id lists are dropped so the daily diff is a change in results, nothing else.
 */
import { mkdir, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUT = join(ROOT, "data", "snapshots");
const REPO = "harbor-framework/terminal-bench";
const DIR = "leaderboard/submissions";
const TIMEOUT_MS = 30_000;

/**
 * The leaderboard this snapshot reads. The submissions directory carries no version per
 * file, so the repository's `leaderboard/leaderboard.yaml` title is checked instead: when
 * the maintainers move the directory to 5.0, the snapshot fails rather than mixing scores
 * from two task sets under one name.
 */
export const LEADERBOARD = { title: "Terminal-Bench 4.0", dataset: "terminal-bench/terminal-bench@4.0.0" };

/** One submission file, narrowed to what the registry ranks and cites. */
export function trimSubmission(file, body, commit)
{
    const { metadata = {}, metrics = {}, source_filter: filter = {} } = body;

    return {
        file,
        url: `https://github.com/${REPO}/blob/${commit}/${DIR}/${file}`,
        listed: /^(\d{4}-\d{2}-\d{2})-/.exec(file)?.[1] ?? null,
        model_name: filter.model_name ?? null,
        model_label: metadata.model_display?.label ?? null,
        model_org: metadata.model_org?.label ?? null,
        agent: metadata.agent_display?.label ?? null,
        agent_version: filter.agent_version ?? null,
        effort: metadata.reasoning_effort ?? filter.reasoning_effort ?? null,
        accuracy: metrics.accuracy ?? null,
        ci95: metrics.accuracy_ci95_half_width ?? null,
        trials: metrics.n_trials ?? null,
        successes: metrics.successes ?? null,
        disqualified: Array.isArray(body.disqualified_trials) ? body.disqualified_trials.length : 0,
        cost_usd: metrics.total_cost_usd ?? null,
        tokens: metrics.total_tokens ?? null,
    };
}

/** GitHub's REST headers; a token (the workflow's own) lifts the 60-an-hour anonymous limit. */
function headers()
{
    const token = process.env.GITHUB_TOKEN;

    return { accept: "application/vnd.github+json", ...(token ? { authorization: `Bearer ${token}` } : {}) };
}

/** Fetch JSON with a timeout and one retry. */
async function getJson(url, init = {})
{
    for (let attempt = 1; ; attempt++)
    {
        try
        {
            const response = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });

            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            return await response.json();
        }
        catch (error)
        {
            if (attempt >= 2) throw new Error(`${url}: ${error.message}`);
            await new Promise((resolve) => setTimeout(resolve, 2000));
        }
    }
}

/** Today's local date, as the snapshot's `date`; the workflow sets TZ to Berlin, as for the catalogues. */
function today()
{
    const now = new Date();

    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

/** Read every submission at the head of `main` and overwrite the snapshot file. */
async function snapshot()
{
    const api = `https://api.github.com/repos/${REPO}`;
    const commit = (await getJson(`${api}/commits/main`, { headers: headers() })).sha;
    const definition = await fetch(`https://raw.githubusercontent.com/${REPO}/${commit}/leaderboard/leaderboard.yaml`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    const title = /^title: (.*)$/m.exec(definition.ok ? await definition.text() : "")?.[1]?.trim();

    if (title !== LEADERBOARD.title) throw new Error(`leaderboard.yaml says "${title}", expected "${LEADERBOARD.title}" — update LEADERBOARD and the registry contract`);

    const listing = await getJson(`${api}/contents/${DIR}?ref=${commit}`, { headers: headers() });
    const files = listing.map((entry) => entry.name).filter((name) => name.endsWith(".json")).sort();

    const runs = [];

    for (const file of files)
    {
        // raw.githubusercontent.com is not rate-limited like the API, and the commit pins it.
        const body = await getJson(`https://raw.githubusercontent.com/${REPO}/${commit}/${DIR}/${file}`);

        if (!body.source_jobs?.length) throw new Error(`${file}: no source_jobs, not a leaderboard row`);

        runs.push(trimSubmission(file, body, commit));
    }

    if (!runs.length) throw new Error(`${REPO} has no submissions in ${DIR}`);

    const out = {
        source: `https://github.com/${REPO}/tree/${commit}/${DIR}`,
        license: "Apache-2.0",
        leaderboard: LEADERBOARD.title,
        dataset: LEADERBOARD.dataset,
        commit,
        date: today(),
        fetched: new Date().toISOString(),
        runs,
    };

    await mkdir(OUT, { recursive: true });
    await writeFile(join(OUT, "terminal-bench.json.tmp"), `${JSON.stringify(out, null, 2)}\n`);
    await rename(join(OUT, "terminal-bench.json.tmp"), join(OUT, "terminal-bench.json"));

    console.log(`${runs.length} ${LEADERBOARD.title} runs at ${commit.slice(0, 7)} → data/snapshots/terminal-bench.json (${out.date})`);
}

if (process.argv[1] === fileURLToPath(import.meta.url))
{
    await snapshot();
}
