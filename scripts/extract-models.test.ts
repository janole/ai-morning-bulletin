import { describe, expect, it } from "vitest";

import { keyOf, modelNames } from "./model-names.mjs";

describe("modelNames", () =>
{
    it("drops a parenthetical qualifier", () =>
    {
        expect(modelNames("**Kimi K3** (2.8T)")).toEqual(["Kimi K3"]);
    });

    it("expands a trailing variant list", () =>
    {
        expect(modelNames("**GPT-5.6** (Sol / Terra / Luna)")).toEqual(["GPT-5.6 Sol", "GPT-5.6 Terra", "GPT-5.6 Luna"]);
    });

    it("expands a slash list inside the name", () =>
    {
        expect(modelNames("**Gemini 3.7/3.6/3.5 Flash-Lite**")).toEqual(["Gemini 3.7 Flash-Lite", "Gemini 3.6 Flash-Lite", "Gemini 3.5 Flash-Lite"]);
    });

    it("carries the family into a part that starts with a version", () =>
    {
        expect(modelNames("**Gemini 2.5 Pro / 3 Flash**")).toEqual(["Gemini 2.5 Pro", "Gemini 3 Flash"]);
    });

    it("carries everything through the version into a single-word part", () =>
    {
        expect(modelNames("**GPT-5.6 Luna / Terra**")).toEqual(["GPT-5.6 Luna", "GPT-5.6 Terra"]);
        expect(modelNames("Gemini 4 Carbon & Hydrogen")).toEqual(["Gemini 4 Carbon", "Gemini 4 Hydrogen"]);
    });

    it("reads an unbolded cell", () =>
    {
        expect(modelNames("GPT-6 Sol/Luna")).toEqual(["GPT-6 Sol", "GPT-6 Luna"]);
    });
});

describe("keyOf", () =>
{
    it("merges spacing and hyphen variants", () =>
    {
        expect(keyOf("Qwen3.8-Max")).toBe(keyOf("Qwen 3.8 Max"));
    });

    it("merges a version prefixed with v and a dropped brand", () =>
    {
        expect(keyOf("MiMo v2.6")).toBe(keyOf("Xiaomi Mimo 2.6"));
    });

    it("merges a bare codename into its full name through the alias table", () =>
    {
        expect(keyOf("Astra")).toBe(keyOf("GPT-6 Astra"));
    });
});
