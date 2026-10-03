#!/usr/bin/env node
/**
 * Take a dated snapshot of the two model catalogues the models registry compares against.
 *
 * Run: pnpm run snapshot:models [-- --date=YYYY-MM-DD]
 *
 * Writes `data/snapshots/<date>/openrouter.json` (OpenRouter's model list, plus every
 * provider endpoint for the makers the registry tracks) and `models-dev.json` (models.dev,
 * narrowed to those makers' first-party entries and OpenCode Zen). Plan-008, work item
 * `snapshot`; `docs/model-registry-contract.md` cites these files as `catalogue` sources.
 *
 * Run deliberately and commit the result, never from the build: a build that calls the
 * network is not reproducible, and the page's "prices as of" is only honest if it names
 * the file it read. Nothing here is transformed beyond selection — prices stay in each
 * catalogue's own units and spelling — so a value can be checked against what was read.
 * Fields that change between two fetches minutes apart (uptime, latency, throughput) are
 * dropped, so the diff between two days is a price and spec history and nothing else.
 */
import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OPENROUTER = "https://openrouter.ai/api/v1";
const MODELS_DEV = "https://models.dev/api.json";
const CONCURRENCY = 6;
const TIMEOUT_MS = 30_000;

/**
 * Each maker in the contract's Makers table, with its first-party provider id in
 * models.dev and its slug prefixes on OpenRouter. This table is the snapshot's scope:
 * endpoints are fetched only for these prefixes, and models.dev keeps only these
 * providers. A maker added to the contract is added here too.
 */
export const MAKERS = {
    alibaba: { modelsDev: "alibaba", openrouter: ["qwen"] },
    anthropic: { modelsDev: "anthropic", openrouter: ["anthropic"] },
    deepseek: { modelsDev: "deepseek", openrouter: ["deepseek"] },
    google: { modelsDev: "google", openrouter: ["google"] },
    meta: { modelsDev: "meta", openrouter: ["meta", "meta-llama"] },
    minimax: { modelsDev: "minimax", openrouter: ["minimax"] },
    mistral: { modelsDev: "mistral", openrouter: ["mistralai"] },
    moonshot: { modelsDev: "moonshotai", openrouter: ["moonshotai"] },
    openai: { modelsDev: "openai", openrouter: ["openai"] },
    stepfun: { modelsDev: "stepfun", openrouter: ["stepfun"] },
    tencent: { modelsDev: "tencent-tokenhub", openrouter: ["tencent"] },
    xai: { modelsDev: "xai", openrouter: ["x-ai"] },
    xiaomi: { modelsDev: "xiaomi", openrouter: ["xiaomi"] },
    zai: { modelsDev: "zai", openrouter: ["z-ai"] },
};

/** models.dev's provider id for OpenCode Zen, the coding agent's curated gateway. */
export const ZEN = "opencode";

/** Copy only `keys` from `source`, skipping absent ones, in the order given. */
function pick(source, keys)
{
    const out = {};

    for (const key of keys)
    {
        if (source?.[key] !== undefined) out[key] = source[key];
    }

    return out;
}

/** Whether an OpenRouter slug belongs to a tracked maker. `~` aliases are excluded by this. */
export function isTracked(slug)
{
    const prefix = slug.split("/")[0];

    return Object.values(MAKERS).some((maker) => maker.openrouter.includes(prefix));
}

/** One OpenRouter model, narrowed to what the registry and comparison block use. */
export function trimOpenRouterModel(model)
{
    return {
        ...pick(model, ["id", "canonical_slug", "name", "created", "hugging_face_id", "context_length", "knowledge_cutoff", "expiration_date"]),
        modalities: {
            in: model.architecture?.input_modalities ?? [],
            out: model.architecture?.output_modalities ?? [],
        },
        max_completion_tokens: model.top_provider?.max_completion_tokens ?? null,
        tools: (model.supported_parameters ?? []).includes("tools"),
        pricing: model.pricing ?? null,
        benchmarks: model.benchmarks ?? null,
    };
}

/** One provider endpoint of an OpenRouter model, without its live health figures. */
export function trimEndpoint(endpoint)
{
    return {
        ...pick(endpoint, ["provider_name", "tag", "quantization", "context_length", "max_completion_tokens"]),
        tools: (endpoint.supported_parameters ?? []).includes("tools"),
        pricing: endpoint.pricing ?? null,
    };
}

/** One models.dev model, without its prose and per-client tuning knobs. */
export function trimModelsDevModel(model)
{
    return pick(model, [
        "id", "name", "family", "canonical_model_id", "status", "release_date", "last_updated", "knowledge",
        "open_weights", "reasoning", "tool_call", "modalities", "limit", "cost",
    ]);
}

/** Sort a list of records by `id`, or by `key`, so a re-fetch diffs only on real change. */
function byKey(list, key = "id")
{
    return [...list].sort((a, b) => String(a[key]).localeCompare(String(b[key])) || String(a.tag).localeCompare(String(b.tag)));
}

/** Narrow models.dev's api.json to the tracked first-party providers and Zen. */
export function trimModelsDev(api)
{
    const providers = {};
    const wanted = [...Object.entries(MAKERS).map(([maker, m]) => [m.modelsDev, maker]), [ZEN, null]];

    for (const [id, maker] of wanted.sort((a, b) => a[0].localeCompare(b[0])))
    {
        const provider = api[id];

        if (!provider) throw new Error(`models.dev has no provider "${id}" — update MAKERS`);

        providers[id] = {
            ...pick(provider, ["id", "name", "doc"]),
            maker,
            models: byKey(Object.values(provider.models ?? {}).map(trimModelsDevModel)),
        };
    }

    return providers;
}

/** Fetch JSON with a timeout and one retry; a 404 resolves to `null`. */
async function getJson(url)
{
    for (let attempt = 1; ; attempt++)
    {
        try
        {
            const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS), headers: { accept: "application/json" } });

            if (response.status === 404) return null;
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

/** Run `task` over `items` with at most `limit` in flight, preserving order. */
async function mapLimit(items, limit, task)
{
    const results = Array.from({ length: items.length });
    let next = 0;

    const worker = async () =>
    {
        while (next < items.length)
        {
            const index = next++;

            results[index] = await task(items[index]);
        }
    };

    await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));

    return results;
}

/** Today's local date, as the snapshot directory's name — the same day the edition carries. */
function today()
{
    const now = new Date();

    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

/** Serialize for a committed file: two-space JSON with a trailing newline, like the extract. */
function serialize(value)
{
    return `${JSON.stringify(value, null, 2)}\n`;
}

/** Fetch both catalogues and write them into `data/snapshots/<date>/`. */
async function snapshot(date)
{
    const fetched = new Date().toISOString();

    const [list, api] = await Promise.all([getJson(`${OPENROUTER}/models`), getJson(MODELS_DEV)]);

    if (!list?.data?.length) throw new Error("OpenRouter returned no models");
    if (!api) throw new Error("models.dev returned nothing");

    const tracked = list.data.filter((model) => isTracked(model.id)).map((model) => model.id);
    let done = 0;

    const endpoints = await mapLimit(tracked, CONCURRENCY, async (slug) =>
    {
        const body = await getJson(`${OPENROUTER}/models/${slug}/endpoints`);

        done++;
        if (process.stderr.isTTY) process.stderr.write(`\rendpoints ${done}/${tracked.length}`);

        return [slug, body?.data?.endpoints ? byKey(body.data.endpoints.map(trimEndpoint), "provider_name") : null];
    });

    if (process.stderr.isTTY) process.stderr.write("\n");

    const bySlug = new Map(endpoints);

    const openrouter = {
        source: `${OPENROUTER}/models`,
        endpoints_source: `${OPENROUTER}/models/<slug>/endpoints`,
        fetched,
        models: byKey(list.data.map((model) =>
        {
            const trimmed = trimOpenRouterModel(model);

            return bySlug.has(model.id) ? { ...trimmed, endpoints: bySlug.get(model.id) } : trimmed;
        })),
    };

    const modelsDev = { source: MODELS_DEV, fetched, providers: trimModelsDev(api) };

    // Write into a temporary directory and rename, so a failed run leaves no half snapshot.
    const dir = join(ROOT, "data", "snapshots", date);
    const tmp = `${dir}.tmp-${process.pid}`;

    await mkdir(tmp, { recursive: true });
    await writeFile(join(tmp, "openrouter.json"), serialize(openrouter));
    await writeFile(join(tmp, "models-dev.json"), serialize(modelsDev));
    await rm(dir, { recursive: true, force: true });
    await rename(tmp, dir);

    const zen = modelsDev.providers[ZEN].models.length;

    console.log(`${openrouter.models.length} OpenRouter models (${tracked.length} with endpoints), ${Object.keys(modelsDev.providers).length - 1} first-party providers + Zen (${zen} models) → data/snapshots/${date}/`);
}

if (process.argv[1] === fileURLToPath(import.meta.url))
{
    const arg = process.argv.find((a) => a.startsWith("--date="));
    const date = arg ? arg.slice("--date=".length) : today();

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date))
    {
        console.error(`--date must be YYYY-MM-DD, got "${date}"`);
        process.exit(1);
    }

    await snapshot(date);
}
