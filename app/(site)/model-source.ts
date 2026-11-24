import fs from "node:fs";
import path from "node:path";

import { parse as parseYaml } from "yaml";

import { combinedRuns, rankRuns, snapshotBoards } from "../../scripts/benchmark-runs.mjs";
import { modelNames, normalize, resolver, tableRows } from "../../scripts/model-names.mjs";

const MODELS = path.join(process.cwd(), "models");
const BULLETINS = path.join(process.cwd(), "bulletins");
const SNAPSHOTS = path.join(process.cwd(), "data", "snapshots");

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

/**
 * One run from a benchmark snapshot, as `scripts/snapshot-benchmarks.mjs` trims it. The agent
 * fields are Terminal-Bench's; `components` belongs to the combined score alone.
 */
export type BenchmarkRun = {
    url: string | null;
    listed: string | null;
    model_name: string | null;
    model_label: string | null;
    agent?: string | null;
    agent_version?: string | null;
    effort: string | null;
    accuracy: number;
    margin: number | null;
    trials?: number | null;
    components?: { key: string; accuracy: number; normalized: number }[];
};

/** One registry model's place on a board: its best run ranks it, the rest stay attached. */
export type RankedModel = { id: string; rank: number; tied: boolean; best: BenchmarkRun; runs: BenchmarkRun[] };

/** One benchmark board ranked against the registry, as `snapshotBoards` describes it, or the combined score. */
export type Leaderboard = {
    key: string;
    title: string;
    /** The table's column head: short, because five of them sit side by side. */
    label: string;
    source: string | null;
    date: string;
    license: string | null;
    attribution: string | null;
    unit: "%" | "index" | "score";
    /** Percent: what guessing scores, and what the publisher treats as full marks. Null for an index. */
    baseline: number | null;
    ceiling: number | null;
    interval: string;
    /** Who produced the numbers, as a phrase: `run by Epoch AI`. */
    by: string;
    rows: RankedModel[];
};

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
    thinkingmachines: "Thinking Machines",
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

/** Column heads for the boards, by key. */
export const BOARD_LABELS: Record<string, string> = {
    "combined": "Combined",
    "eci": "ECI",
    "terminal-bench": "Terminal-Bench",
    "frontiermath": "FrontierMath",
    "gpqa-diamond": "GPQA",
};

/** A committed snapshot file, or null when it is absent. */
function readSnapshot(file: string): unknown
{
    const full = path.join(SNAPSHOTS, file);

    return fs.existsSync(full) ? JSON.parse(fs.readFileSync(full, "utf8")) : null;
}

/**
 * Every committed benchmark board, ranked against the registry, the combined score first.
 * Boards with no matched model are dropped, and the combined score is dropped when any of
 * its parts is missing, so a lost snapshot loses its columns rather than failing the build.
 *
 * Computed, never authored: `docs/model-registry-contract.md` lists these under "What is
 * computed", because a score copied into a model file would drift from the snapshot it
 * was read from. Matching goes through the same alias resolver as the mentions.
 */
export function readBoards(models: Model[]): Leaderboard[]
{
    const resolve: Map<string, string> = resolver(new Map(models.map((model) => [model.id, model])));
    const boards = snapshotBoards(readSnapshot("terminal-bench.json"), readSnapshot("epoch.json"));
    const combined = combinedRuns(boards, resolve);
    const ranked: Leaderboard[] = boards.map((board) => ({
        key: board.key,
        title: board.title,
        label: BOARD_LABELS[board.key] ?? board.title,
        source: board.source,
        date: board.date,
        license: board.license,
        attribution: board.attribution,
        unit: board.unit,
        baseline: board.baseline,
        ceiling: board.ceiling,
        interval: board.interval,
        by: board.by,
        rows: rankRuns(board.runs, resolve) as RankedModel[],
    }));

    if (combined.length > 0)
    {
        ranked.unshift({
            key: "combined",
            title: "Combined score",
            label: BOARD_LABELS.combined!,
            source: null,
            date: boards.map((board) => board.date).sort()[0]!,
            license: null,
            attribution: null,
            unit: "score",
            baseline: 0,
            ceiling: 100,
            interval: "the parts' intervals, combined as if independent",
            by: "computed by this site from the three boards",
            rows: rankRuns(combined, resolve) as RankedModel[],
        });
    }

    return ranked.filter((board) => board.rows.length > 0);
}

/** A score as the page prints it: `61.8%`, or `168.8` for an index or the combined score. */
export function formatScore(value: number, board: Leaderboard): string
{
    return `${value.toFixed(1)}${board.unit === "%" ? "%" : ""}`;
}

/** A board's run as a benchmark entry, so a spec sheet lists it beside the authored ones. */
export function runAsBenchmark(run: BenchmarkRun, board: Leaderboard): Benchmark
{
    const setup = [
        board.title,
        run.agent && `${run.agent}${run.agent_version ? ` ${run.agent_version}` : ""}`,
        run.effort && `effort ${run.effort}`,
        run.trials && `${run.trials} trials`,
        board.by,
    ];

    return {
        name: board.label,
        score: `${formatScore(run.accuracy, board)}${run.margin === null ? "" : ` ± ${run.margin.toFixed(1)}`}`,
        harness: setup.filter(Boolean).join(", "),
        reported_by: "independent",
        date: run.listed ?? board.date,
        url: run.url ?? board.source ?? "",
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
