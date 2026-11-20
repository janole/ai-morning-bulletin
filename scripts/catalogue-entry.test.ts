import { describe, expect, it } from "vitest";

import { findEntries } from "./catalogue-entry.mjs";

describe("findEntries", () =>
{
    const snapshot = {
        providers: {
            openai: { models: [{ id: "gpt-6.2-sol", name: "GPT-6.2 Sol" }, { id: "gpt-6.2-astra", name: "GPT-6.2 Astra" }, { id: "gpt-6.1-sol", name: "GPT-6.1 Sol" }] },
            opencode: { models: [{ id: "gpt-6.2-sol", name: "GPT-6.2 Sol (Zen)" }] },
        },
    };

    it("reads only the maker's own provider, never the reseller's copy", () =>
    {
        expect(findEntries(snapshot, "openai", { id: "gpt-6.2-sol" })).toEqual([{ id: "gpt-6.2-sol", name: "GPT-6.2 Sol" }]);
    });

    it("searches ids and names by their normalized form", () =>
    {
        expect(findEntries(snapshot, "openai", { search: "6.2" }).map((entry: { id: string }) => entry.id)).toEqual(["gpt-6.2-sol", "gpt-6.2-astra"]);
    });

    it("finds nothing for a maker outside the registry", () =>
    {
        expect(findEntries(snapshot, "apple", { id: "gpt-6.2-sol" })).toEqual([]);
    });
});
