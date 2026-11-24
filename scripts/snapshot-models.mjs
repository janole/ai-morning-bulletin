#!/usr/bin/env node
/**
 * Take a dated snapshot of the two model catalogues the models registry compares against.
 *
 * Run: pnpm run snapshot:models
 *
 * Overwrites `data/snapshots/openrouter.json` (OpenRouter's model list, plus every
 * provider endpoint for the makers the registry tracks) and `models-dev.json` (models.dev,
 * narrowed to those makers' first-party entries and OpenCode Zen). Plan-008, work item
 * `snapshot`; `docs/model-registry-contract.md` cites these files as `catalogue` sources.
 *
 * Two fixed paths, not a folder per day: git history is the snapshot archive. Each
 * file carries its own `date`, so a citation names the date and the checker finds the
 * committed version that carries it — while a checkout holds one day, not every day.
 *
 * Run deliberately and commit the result, never from the build: a build that calls the
 * network is not reproducible, and the page's "prices as of" is only honest if it names
 * the snapshot it read. Nothing here is transformed beyond selection — prices stay in each
 * catalogue's own units and spelling — so a value can be checked against what was read.
 * Fields that change between two fetches minutes apart (uptime, latency, throughput) are
 * dropped, so the diff between two days is a price and spec history and nothing else.
 */
import { mkdir, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUT = join(ROOT, "data", "snapshots");
const OPENROUTER = "https://openrouter.ai/api/v1";
const MODELS_DEV = "https://models.dev/api.json";
const CONCURRENCY = 6;
const TIMEOUT_MS = 30_000;

/**
 * Each maker in the contract's Makers table, with its first-party provider id in
 * models.dev and its slug prefixes on OpenRouter. This table is the snapshot's scope:
 * endpoints are fetched only for these prefixes, and models.dev keeps only these
 * providers. A maker added to the contract is added here too.
 *
 * `ownPrefix`, where set, keeps only the provider's models whose id starts with it. The
 * `thinkingmachines` provider is Tinker, which hosts mostly other makers' models under
 * their own ids (`Qwen/…`, `moonshotai/…`); without the filter those would be filed under
 * Thinking Machines and surface as its catalogue gaps.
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
    thinkingmachines: { modelsDev: "thinkingmachines", openrouter: ["thinkingmachines"], ownPrefix: "thinkingmachines/" },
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
    const wanted = [...Object.entries(MAKERS).map(([maker, m]) => [m.modelsDev, maker, m.ownPrefix ?? ""]), [ZEN, null, ""]];

    for (const [id, maker, ownPrefix] of wanted.sort((a, b) => a[0].localeCompare(b[0])))
    {
        const provider = api[id];

        if (!provider) throw new Error(`models.dev has no provider "${id}" — update MAKERS`);

        const models = Object.values(provider.models ?? {}).filter((model) => String(model.id).startsWith(ownPrefix));

        providers[id] = {
            ...pick(provider, ["id", "name", "doc"]),
            maker,
            models: byKey(models.map(trimModelsDevModel)),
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

/** Today's local date, as the snapshot's `date` — the same day the edition carries. */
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

/** Fetch both catalogues and overwrite the two files in `data/snapshots/`. */
async function snapshot()
{
    const date = today();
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
        date,
        fetched,
        models: byKey(list.data.map((model) =>
        {
            const trimmed = trimOpenRouterModel(model);

            return bySlug.has(model.id) ? { ...trimmed, endpoints: bySlug.get(model.id) } : trimmed;
        })),
    };

    const modelsDev = { source: MODELS_DEV, date, fetched, providers: trimModelsDev(api) };

    // Write both before replacing either, so a failed run never leaves a mixed pair.
    const files = [["openrouter.json", openrouter], ["models-dev.json", modelsDev]];

    await mkdir(OUT, { recursive: true });
    for (const [name, value] of files) await writeFile(join(OUT, `${name}.tmp`), serialize(value));
    for (const [name] of files) await rename(join(OUT, `${name}.tmp`), join(OUT, name));

    const zen = modelsDev.providers[ZEN].models.length;

    console.log(`${openrouter.models.length} OpenRouter models (${tracked.length} with endpoints), ${Object.keys(modelsDev.providers).length - 1} first-party providers + Zen (${zen} models) → data/snapshots/ (${date})`);
}

if (process.argv[1] === fileURLToPath(import.meta.url))
{
    await snapshot();
}
