#!/usr/bin/env node
/**
 * Take a dated snapshot of the independent benchmarks the models registry ranks by.
 *
 * Run: pnpm run snapshot:benchmarks
 *
 * Overwrites two files in `data/snapshots/`, one per publisher, because each carries its
 * own licence, commit or download date, and attribution:
 *
 * - `terminal-bench.json` — the Terminal-Bench 4.0 leaderboard's submission files in
 *   `harbor-framework/terminal-bench` on GitHub, Apache-2.0, read at one pinned commit. Not
 *   the Harbor Hub page, which renders the same rows: the repository is the licensed copy.
 *   Every 4.0 row is a maintainer run ("Community submissions are currently closed",
 *   `leaderboard/SUBMIT.md`). The Hub lists rows the repository lacks (GPT-6 Astra); those
 *   are not scraped, and `docs/model-leaderboard-references.md` says why.
 * - `epoch.json` — three of Epoch AI's own measurements from its benchmarking hub's ZIP,
 *   CC BY 4.0: the Epoch Capabilities Index, FrontierMath tiers 1–3 and GPQA Diamond. The
 *   ZIP's `*_external.csv` files are other projects' data under their own licences and are
 *   never read.
 *
 * Every run is reduced to one shape — model, effort, score, margin, link — so the site
 * ranks all of them with one function. Scores are kept in the unit the page prints
 * (percent, or index points for ECI); each benchmark records what its `margin` is, because
 * the three publishers do not state the same kind of interval.
 */
import { mkdir, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateRawSync } from "node:zlib";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUT = join(ROOT, "data", "snapshots");
const REPO = "harbor-framework/terminal-bench";
const DIR = "leaderboard/submissions";
const TIMEOUT_MS = 30_000;
const EPOCH_ZIP = "https://epoch.ai/data/benchmark_data.zip";
const EPOCH_LICENSE = "CC-BY-4.0";
const EPOCH_ATTRIBUTION = "Epoch AI, ‘Capabilities & benchmarking’. Published online at epoch.ai.";

/**
 * The Epoch measurements the registry uses. `file` is the CSV inside the ZIP; for the two
 * scored benchmarks the score column, random baseline and ceiling come from the ZIP's own
 * `benchmark_metadata.csv`, so the combined score's scaling is Epoch's, not ours.
 */
export const EPOCH_BENCHMARKS = [
    { key: "eci", title: "Epoch Capabilities Index", file: "epoch_capabilities_index/eci_scores.csv", url: "https://epoch.ai/benchmarks/eci" },
    { key: "frontiermath", title: "FrontierMath tiers 1–3", file: "frontiermath_tiers_1_3_v2.csv", url: "https://epoch.ai/benchmarks/frontiermath" },
    { key: "gpqa-diamond", title: "GPQA Diamond", file: "gpqa_diamond.csv", url: "https://epoch.ai/benchmarks/gpqa-diamond" },
];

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
        // The leaderboard's own 95% half-width, in percentage points.
        margin: metrics.accuracy_ci95_half_width ?? null,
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

/** Every file in a ZIP archive, by path. Stored and deflated entries only, which is all a ZIP of CSVs uses. */
export function unzip(buffer)
{
    const files = new Map();
    let end = buffer.length - 22;

    while (end >= 0 && buffer.readUInt32LE(end) !== 0x06054b50) end--;
    if (end < 0) throw new Error("not a ZIP archive: no end-of-central-directory record");

    let offset = buffer.readUInt32LE(end + 16);
    const count = buffer.readUInt16LE(end + 10);

    for (let index = 0; index < count; index++)
    {
        if (buffer.readUInt32LE(offset) !== 0x02014b50) throw new Error("corrupt ZIP central directory");

        const method = buffer.readUInt16LE(offset + 10);
        const size = buffer.readUInt32LE(offset + 20);
        const nameLength = buffer.readUInt16LE(offset + 28);
        const extraLength = buffer.readUInt16LE(offset + 30);
        const commentLength = buffer.readUInt16LE(offset + 32);
        const local = buffer.readUInt32LE(offset + 42);
        const name = buffer.toString("utf8", offset + 46, offset + 46 + nameLength);
        const start = local + 30 + buffer.readUInt16LE(local + 26) + buffer.readUInt16LE(local + 28);
        const data = buffer.subarray(start, start + size);

        if (!name.endsWith("/")) files.set(name, method === 0 ? data : inflateRawSync(data));
        offset += 46 + nameLength + extraLength + commentLength;
    }

    return files;
}

/** Parse CSV with quoted fields (Epoch's notes columns hold commas and newlines) into records. */
export function parseCsv(text)
{
    const rows = [];
    let row = [];
    let cell = "";
    let quoted = false;

    for (let index = 0; index < text.length; index++)
    {
        const char = text[index];

        if (quoted)
        {
            if (char === "\"" && text[index + 1] === "\"") { cell += "\""; index++; }
            else if (char === "\"") quoted = false;
            else cell += char;
        }
        else if (char === "\"") quoted = true;
        else if (char === ",") { row.push(cell); cell = ""; }
        else if (char === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
        else if (char !== "\r") cell += char;
    }

    if (cell || row.length) { row.push(cell); rows.push(row); }

    const [header = [], ...body] = rows;

    return body.filter((cells) => cells.some(Boolean)).map((cells) => Object.fromEntries(header.map((key, index) => [key, cells[index] ?? ""])));
}

/** A number from a CSV cell, or null for an empty or non-numeric one. */
function number(value)
{
    const parsed = Number.parseFloat(value);

    return Number.isFinite(parsed) ? parsed : null;
}

/** `gpt-6.1-sol_max` → the model and the effort Epoch ran it at. */
export function splitVersion(version)
{
    const match = /^(.*?)(?:_([a-z]+))?$/.exec(version);

    return { model_name: match[1], effort: match[2] ?? null };
}

/**
 * One Epoch benchmark CSV, as runs. A scored benchmark's fraction becomes a percentage and
 * its standard error a 95% margin (1.96 σ); ECI keeps its index points and half the width
 * of Epoch's published interval, whose confidence level the hub does not state.
 */
export function epochRuns(benchmark, records, meta)
{
    if (benchmark.key === "eci")
    {
        return records.filter((record) => number(record.eci) !== null).map((record) => ({
            model_name: null,
            model_label: record["Display name"] || record.Model,
            effort: null,
            accuracy: number(record.eci),
            margin: number(record.eci_ci_high) !== null && number(record.eci_ci_low) !== null ? Math.round((number(record.eci_ci_high) - number(record.eci_ci_low)) * 50) / 100 : null,
            listed: null,
            released: record.date || null,
            url: benchmark.url,
        }));
    }

    const column = meta?.score_column || "Best score (across scorers)";

    return records.filter((record) => number(record[column]) !== null).map((record) =>
    {
        const stderr = number(record.stderr);

        return {
            ...splitVersion(record["Model version"]),
            model_label: null,
            accuracy: Math.round(number(record[column]) * 10000) / 100,
            margin: stderr === null ? null : Math.round(stderr * 196 * 100) / 100,
            listed: record["Started at"]?.slice(0, 10) || null,
            released: record["Release date"] || null,
            url: record["Log viewer"] || benchmark.url,
        };
    });
}

/** Write a snapshot file atomically, so a failed run never leaves half a file. */
async function write(name, value)
{
    await mkdir(OUT, { recursive: true });
    await writeFile(join(OUT, `${name}.tmp`), `${JSON.stringify(value, null, 2)}\n`);
    await rename(join(OUT, `${name}.tmp`), join(OUT, name));
}

/** Download Epoch's ZIP and overwrite `epoch.json` with the three benchmarks. */
async function snapshotEpoch()
{
    const response = await fetch(EPOCH_ZIP, { signal: AbortSignal.timeout(TIMEOUT_MS * 4) });

    if (!response.ok) throw new Error(`${EPOCH_ZIP}: HTTP ${response.status}`);

    const files = unzip(Buffer.from(await response.arrayBuffer()));
    const read = (name) =>
    {
        const file = files.get(name) ?? [...files].find(([path]) => path.endsWith(`/${name}`))?.[1];

        if (!file) throw new Error(`Epoch's ZIP has no ${name} — update EPOCH_BENCHMARKS`);

        return parseCsv(file.toString("utf8"));
    };
    const metadata = read("benchmark_metadata.csv");

    const benchmarks = EPOCH_BENCHMARKS.map((benchmark) =>
    {
        const meta = metadata.find((row) => row.source_file === benchmark.file);
        const scale = number(meta?.scale) ?? 1;
        const runs = epochRuns(benchmark, read(benchmark.file), meta).sort((a, b) => String(a.model_name ?? a.model_label).localeCompare(String(b.model_name ?? b.model_label)) || String(a.effort).localeCompare(String(b.effort)));

        if (!runs.length) throw new Error(`${benchmark.file} has no scored rows`);

        return {
            key: benchmark.key,
            title: benchmark.title,
            url: benchmark.url,
            unit: benchmark.key === "eci" ? "index" : "%",
            margin: benchmark.key === "eci" ? "half the width of Epoch's published interval" : "95% (1.96 × Epoch's standard error)",
            // Percent, like `accuracy`: the floor a guesser scores and the ceiling Epoch treats as full marks.
            baseline: meta && number(meta.random_baseline) !== null ? Math.round(number(meta.random_baseline) / scale * 10000) / 100 : null,
            ceiling: meta && number(meta.score_ceiling) !== null ? Math.round(number(meta.score_ceiling) / scale * 10000) / 100 : null,
            runs,
        };
    });

    const out = { source: EPOCH_ZIP, license: EPOCH_LICENSE, attribution: EPOCH_ATTRIBUTION, date: today(), fetched: new Date().toISOString(), benchmarks };

    await write("epoch.json", out);
    console.log(`${benchmarks.map((benchmark) => `${benchmark.runs.length} ${benchmark.title}`).join(", ")} → data/snapshots/epoch.json (${out.date})`);
}

/** Read every submission at the head of `main` and overwrite the snapshot file. */
async function snapshotTerminalBench()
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

    await write("terminal-bench.json", out);

    console.log(`${runs.length} ${LEADERBOARD.title} runs at ${commit.slice(0, 7)} → data/snapshots/terminal-bench.json (${out.date})`);
}

/**
 * Both publishers, each on its own: one failing (Terminal-Bench moving to 5.0, Epoch
 * renaming a file) must not stop the other, and the exit code still says something failed.
 */
async function snapshot()
{
    const results = await Promise.allSettled([snapshotTerminalBench(), snapshotEpoch()]);
    const failed = results.filter((result) => result.status === "rejected");

    for (const failure of failed) console.error(failure.reason?.message ?? failure.reason);
    if (failed.length) process.exit(1);
}

if (process.argv[1] === fileURLToPath(import.meta.url))
{
    await snapshot();
}
