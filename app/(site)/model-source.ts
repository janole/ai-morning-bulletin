import fs from "node:fs";
import path from "node:path";

import { parse as parseYaml } from "yaml";

import { modelNames, normalize, resolver, tableRows } from "../../scripts/model-names.mjs";

const MODELS = path.join(process.cwd(), "models");
const BULLETINS = path.join(process.cwd(), "bulletins");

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
    tier: "frontier" | "open" | "other";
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
