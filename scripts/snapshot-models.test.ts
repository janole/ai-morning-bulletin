import { describe, expect, it } from "vitest";

import { isTracked, MAKERS, trimEndpoint, trimModelsDev, trimOpenRouterModel, ZEN } from "./snapshot-models.mjs";

describe("isTracked", () =>
{
    it("accepts a tracked maker's slug", () =>
    {
        expect(isTracked("qwen/qwen3.8-max")).toBe(true);
        expect(isTracked("x-ai/grok-5")).toBe(true);
    });

    it("rejects an untracked maker and OpenRouter's ~ aliases", () =>
    {
        expect(isTracked("nvidia/nemotron")).toBe(false);
        expect(isTracked("~openai/gpt-latest")).toBe(false);
    });
});

describe("trimOpenRouterModel", () =>
{
    it("keeps prices verbatim and derives tool support", () =>
    {
        const trimmed = trimOpenRouterModel({
            id: "openai/gpt-6.1-sol",
            name: "OpenAI: GPT-6.1 Sol",
            description: "prose that is dropped",
            context_length: 1050000,
            architecture: { input_modalities: ["text", "image"], output_modalities: ["text"] },
            pricing: { prompt: "0.000002", completion: "0.00001" },
            top_provider: { max_completion_tokens: 128000, is_moderated: true },
            supported_parameters: ["tools", "seed"],
        });

        expect(trimmed).toEqual({
            id: "openai/gpt-6.1-sol",
            name: "OpenAI: GPT-6.1 Sol",
            context_length: 1050000,
            modalities: { in: ["text", "image"], out: ["text"] },
            max_completion_tokens: 128000,
            tools: true,
            pricing: { prompt: "0.000002", completion: "0.00001" },
            benchmarks: null,
        });
    });
});

describe("trimEndpoint", () =>
{
    it("drops live health figures and keeps the discount", () =>
    {
        const trimmed = trimEndpoint({
            provider_name: "StreamLake",
            tag: "streamlake/fp8",
            quantization: "fp8",
            context_length: 1024000,
            pricing: { prompt: "0.0000002088", completion: "0.0000004176", discount: 0.88 },
            supported_parameters: ["temperature"],
            uptime_last_30m: 99.3,
            latency_last_30m: null,
            status: 0,
        });

        expect(trimmed).toEqual({
            provider_name: "StreamLake",
            tag: "streamlake/fp8",
            quantization: "fp8",
            context_length: 1024000,
            tools: false,
            pricing: { prompt: "0.0000002088", completion: "0.0000004176", discount: 0.88 },
        });
    });
});

type Provider = { id: string; name: string; maker?: string | null; models: unknown };

/** `trimModelsDev` is untyped JavaScript; this is the shape the tests read back. */
const trim = (api: Record<string, Provider>) => trimModelsDev(api) as Record<string, Provider>;

describe("trimModelsDev", () =>
{
    const provider = (id: string): Provider => ({ id, name: id, models: {} });
    const api: Record<string, Provider> = Object.fromEntries([...Object.values(MAKERS).map((m) => m.modelsDev), ZEN, "poe"].map((id) => [id, provider(id)]));

    api.anthropic = {
        ...provider("anthropic"),
        models: {
            b: { id: "b", name: "B", description: "dropped", cost: { input: 4, output: 20 } },
            a: { id: "a", name: "A", release_date: "2026-09-22" },
        },
    };

    it("keeps the tracked providers and Zen, nothing else", () =>
    {
        const out = trim(api);

        expect(Object.keys(out)).toContain(ZEN);
        expect(Object.keys(out)).not.toContain("poe");
        expect(out.anthropic?.maker).toBe("anthropic");
        expect(out[ZEN]?.maker).toBeNull();
    });

    it("sorts models by id and drops their prose", () =>
    {
        expect(trim(api).anthropic?.models).toEqual([
            { id: "a", name: "A", release_date: "2026-09-22" },
            { id: "b", name: "B", cost: { input: 4, output: 20 } },
        ]);
    });

    it("keeps only a maker's own ids when the provider hosts other makers' models", () =>
    {
        const out = trim({
            ...api,
            thinkingmachines: {
                ...provider("thinkingmachines"),
                models: {
                    own: { id: "thinkingmachines/Inkling", name: "Inkling" },
                    hosted: { id: "Qwen/Qwen3.8-27B", name: "Qwen3.8 27B" },
                },
            },
        });

        expect(out.thinkingmachines?.models).toEqual([{ id: "thinkingmachines/Inkling", name: "Inkling" }]);
    });

    it("fails loudly when models.dev renames a provider", () =>
    {
        const { anthropic: _, ...rest } = api;

        expect(() => trim(rest)).toThrow(/no provider "anthropic"/);
    });
});
