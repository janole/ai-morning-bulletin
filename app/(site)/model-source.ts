import fs from "node:fs";
import path from "node:path";

import { parse as parseYaml } from "yaml";

import { rankRuns } from "../../scripts/benchmark-runs.mjs";
import { modelNames, normalize, resolver, tableRows } from "../../scripts/model-names.mjs";

const MODELS = path.join(process.cwd(), "models");
const BULLETINS = path.join(process.cwd(), "bulletins");
const TERMINAL_BENCH = path.join(process.cwd(), "data", "snapshots", "terminal-bench.json");

/** A field value the registry has not sourced, or one it has sourced as not existing. */
export type Unsourced = "unknown" | "none";

/** One entry of a model's `sources:` list. */
export type ModelSource = {
    title: string;
    url: string;
    publisher: string;
    kind: "primary" | "independent" | "catalogue" | "press";
    date: string;
    supports: string[];
    note?: string;
};

/** One benchmark score, with the harness and reporter that make it a fact. */
export type Benchmark = {
    name: string;
    score: string;
    harness: string;
    reported_by: "vendor" | "independent";
    date: string;
    url: string;
};

/** A model file as `docs/model-registry-contract.md` defines it; `doctor:models` has checked the shape. */
export type Model = {
    id: string;
    name: string;
    aliases: string[];
    maker: string;
    line: string;
    variant_of: string;
    tier: "frontier-lab" | "other";
    status: "announced" | "preview" | "ga" | "gated" | "deprecated" | "unknown";
    announced: string;
    released: string;
    open_weights: boolean | "unknown";
    context: number | Unsourced;
    max_output: number | Unsourced;
    modalities: { in: string[]; out: string[] } | "unknown";
    tool_use: boolean | "unknown";
    pricing: { in: number | Unsourced; out: number | Unsourced; cached: number | Unsourced } | Unsourced;
    benchmarks: Benchmark[];
    strengths: { text: string; by: string; url: string }[];
    sources: ModelSource[];
};

/** One edition whose "Models on the move" table names a model. */
export type Mention = { date: string; route: string };

/** One run from the Terminal-Bench snapshot, as `scripts/snapshot-benchmarks.mjs` trims it. */
export type BenchmarkRun = {
    file: string;
    url: string;
    listed: string | null;
    model_name: string | null;
    model_label: string | null;
    agent: string | null;
    agent_version: string | null;
    effort: string | null;
    accuracy: number;
    ci95: number | null;
    trials: number | null;
    cost_usd: number | null;
};

/** One registry model's place on the leaderboard: its best run ranks it, the rest stay attached. */
export type RankedModel = { id: string; rank: number; tied: boolean; best: BenchmarkRun; runs: BenchmarkRun[] };

/** The leaderboard snapshot, ranked against the registry; `null` when no snapshot is committed. */
export type Leaderboard = { title: string; source: string; date: string; rows: RankedModel[] };

/** The contract's **Makers** table, display column. */
export const MAKER_NAMES: Record<string, string> = {
    alibaba: "Alibaba",
    anthropic: "Anthropic",
    deepseek: "DeepSeek",
    google: "Google",
    meta: "Meta",
    minimax: "MiniMax",
    mistral: "Mistral",
    moonshot: "Moonshot AI",
    openai: "OpenAI",
    stepfun: "StepFun",
    tencent: "Tencent",
    xai: "xAI",
    xiaomi: "Xiaomi",
    zai: "Z.ai",
};

/** The contract's **Benchmarks** table, display column. */
export const BENCHMARK_NAMES: Record<string, string> = {
    "terminal-bench": "Terminal-Bench",
    "metr-time-horizon": "METR time horizon",
    "swe-bench-verified": "SWE-bench Verified",
    "swe-bench-pro": "SWE-bench Pro",
    "osworld": "OSWorld",
};

/** Every model in `models/`, newest release first; unreleased and undated models after, by announcement. */
export function readModels(): Model[]
{
    if (!fs.existsSync(MODELS))
    {
        return [];
    }

    const sortKey = (model: Model) => isDate(model.released) ? `1${model.released}` : `0${isDate(model.announced) ? model.announced : ""}`;

    return fs.readdirSync(MODELS)
        .filter((file) => file.endsWith(".yaml"))
        .map((file) => ({ ...parseYaml(fs.readFileSync(path.join(MODELS, file), "utf8")), id: file.replace(/\.yaml$/, "") }) as Model)
        .sort((a, b) => sortKey(b).localeCompare(sortKey(a)) || a.name.localeCompare(b.name));
}

/**
 * The committed Terminal-Bench snapshot, one row per registry model, best first.
 *
 * Computed, never authored: `docs/model-registry-contract.md` lists it under "What is
 * computed", because a score copied into a model file would drift from the snapshot it
 * was read from. Matching goes through the same alias resolver as the mentions.
 */
export function readLeaderboard(models: Model[]): Leaderboard | null
{
    if (!fs.existsSync(TERMINAL_BENCH))
    {
        return null;
    }

    const snapshot = JSON.parse(fs.readFileSync(TERMINAL_BENCH, "utf8")) as { leaderboard: string; source: string; date: string; runs: BenchmarkRun[] };
    const resolve: Map<string, string> = resolver(new Map(models.map((model) => [model.id, model])));

    return { title: snapshot.leaderboard, source: snapshot.source, date: snapshot.date, rows: rankRuns(snapshot.runs, resolve) as RankedModel[] };
}

/** A leaderboard run as a benchmark entry, so a spec sheet lists it beside the authored ones. */
export function runAsBenchmark(run: BenchmarkRun, title: string): Benchmark
{
    const setup = [title, run.agent && `${run.agent}${run.agent_version ? ` ${run.agent_version}` : ""}`, run.effort && `effort ${run.effort}`, run.trials && `${run.trials} trials`, "run by the benchmark's maintainers"];

    return {
        name: "terminal-bench",
        score: `${run.accuracy.toFixed(1)}%${run.ci95 === null ? "" : ` ± ${run.ci95.toFixed(1)}`}`,
        harness: setup.filter(Boolean).join(", "),
        reported_by: "independent",
        date: run.listed ?? "",
        url: run.url,
    };
}

/** One model by id, or undefined. */
export function readModel(id: string): Model | undefined
{
    return readModels().find((model) => model.id === id);
}

/** Whether a field holds a real date rather than `unknown` or `none`. */
export function isDate(value: unknown): value is string
{
    return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

/**
 * The editions whose "Models on the move" table names each model, oldest first, keyed by id.
 *
 * Resolved through the same `resolver` `doctor:models` uses for its unresolved-name warning:
 * the contract makes the timeline and that warning one consumer of `aliases`, so they must
 * not be able to disagree about what a name means.
 */
export function readMentions(models: Model[]): Map<string, Mention[]>
{
    const resolve: Map<string, string> = resolver(new Map(models.map((model) => [model.id, model])));
    const mentions = new Map<string, Mention[]>(models.map((model) => [model.id, []]));
    const files = fs.existsSync(BULLETINS) ? fs.readdirSync(BULLETINS).filter((file) => /\d{4}-\d{2}-\d{2}\.md$/.test(file)).sort() : [];

    for (const file of files)
    {
        const date = /(\d{4}-\d{2}-\d{2})\.md$/.exec(file)![1]!;
        const ids = new Set<string>();

        for (const { cells } of tableRows(fs.readFileSync(path.join(BULLETINS, file), "utf8")))
        {
            for (const name of modelNames(cells[0] ?? ""))
            {
                const id = resolve.get(normalize(name));

                if (id) {ids.add(id);}
            }
        }

        for (const id of ids) {mentions.get(id)!.push({ date, route: `/${date}` });}
    }

    return mentions;
}
