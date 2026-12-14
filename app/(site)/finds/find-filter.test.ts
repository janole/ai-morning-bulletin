import { describe, expect, it } from "vitest";

import { facetCounts, type Filterable, isFiltered, matches, NO_FILTER, readFilter, tagFacetCounts, writeFilter } from "./find-filter";

const find = (extra: Partial<Filterable>): Filterable => ({ title: "Whistle", line: "A tiny speech model.", url: "https://github.com/cactus/whistle", kind: "repo", category: "local", tags: ["speech"], ...extra });

const finds = [
    find({}),
    find({ title: "Memro", line: "Shared agent memory.", url: "https://github.com/memro/memro", kind: "repo", category: "agents", tags: ["memory", "mcp"] }),
    find({ title: "MCP Explained", line: "The protocol end to end.", url: "https://mcp.example", kind: "tool", category: "learn", tags: ["mcp"] }),
];

describe("matches", () =>
{
    it("passes everything with no filter", () =>
    {
        expect(finds.filter((entry) => matches(entry, NO_FILTER))).toHaveLength(3);
    });

    it("needs every word of the query somewhere in the find, tags included", () =>
    {
        expect(finds.filter((entry) => matches(entry, { q: "MCP memory" })).map((entry) => entry.title)).toEqual(["Memro"]);
        expect(finds.filter((entry) => matches(entry, { q: "github whistle" })).map((entry) => entry.title)).toEqual(["Whistle"]);
    });

    it("ands the facets together", () =>
    {
        expect(finds.filter((entry) => matches(entry, { q: "", tag: "mcp", kind: "tool" })).map((entry) => entry.title)).toEqual(["MCP Explained"]);
    });
});

describe("facetCounts", () =>
{
    it("counts a facet with every other filter kept and its own dropped", () =>
    {
        const counts = facetCounts(finds, { q: "", tag: "mcp", category: "agents" }, "category");

        expect(Object.fromEntries(counts)).toEqual({ agents: 1, learn: 1 });
    });
});

describe("tagFacetCounts", () =>
{
    it("counts the tags of what the other filters leave, its own dropped", () =>
    {
        expect(tagFacetCounts(finds, { q: "", tag: "speech" })).toEqual([["mcp", 2], ["memory", 1], ["speech", 1]]);
        expect(tagFacetCounts(finds, { q: "", kind: "tool" })).toEqual([["mcp", 1]]);
    });
});

describe("readFilter and writeFilter", () =>
{
    it("round-trip through short keys and drop what is empty", () =>
    {
        const filter = { q: "speech model", category: "local", tag: "speech" };

        expect(writeFilter(filter)).toBe("?q=speech+model&c=local&t=speech");
        expect(readFilter(writeFilter(filter))).toEqual({ ...filter, kind: undefined });
        expect(writeFilter({ q: "  " })).toBe("");
        expect(isFiltered(readFilter(""))).toBe(false);
    });
});
