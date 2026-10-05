import { describe, expect, it } from "vitest";

import { findEvidence, rankHits, resultParts } from "./evidence.mjs";

describe("findEvidence", () =>
{
    const results = [
        JSON.stringify([{ output: { comments: [{ by: "banubis", text: "Palantir says it was bad data" }] }, toolName: "hackernews_thread", type: "tool-result" }]),
        JSON.stringify([{ output: "Opus 5.5 was evaluated by METR", toolName: "web_search", type: "tool-result" }]),
    ].join("\n");

    it("names the tool, and the commenter when a thread said it", () =>
    {
        const hits = findEvidence(resultParts(results), "palantir");

        expect(hits).toHaveLength(1);
        expect(hits[0]?.tool).toBe("hackernews_thread, by banubis");
    });

    it("matches without regard to case and reports every hit", () =>
    {
        expect(findEvidence(resultParts(results), "metr").map((hit) => hit.tool)).toEqual(["web_search"]);
    });

    it("finds nothing for a phrase no tool returned", () =>
    {
        expect(findEvidence(resultParts(results), "not by accident")).toEqual([]);
    });

    it("undoes the entities a thread comes back with", () =>
    {
        const escaped = JSON.stringify([{ output: "it&#x27;s Palantir&#x27;s fault", toolName: "hackernews_thread" }]);

        expect(findEvidence(resultParts(escaped), "palantir's fault")).toHaveLength(1);
    });
});

describe("rankHits", () =>
{
    it("puts what research tools returned ahead of what was read from the repository", () =>
    {
        const hits = [
            ...Array.from({ length: 5 }, () => ({ snippet: "bloomberg.com/gemini", tool: "fs_read" })),
            { snippet: "bloomberg.com/news/openai-blames-moonshot", tool: "web_search" },
            { snippet: "bloomberg.com", tool: "grep" },
            { snippet: "bloomberg.com", tool: "hackernews_thread, by someone" },
        ];
        const { repository, research } = rankHits(hits);

        expect(research.map((hit: { tool: string }) => hit.tool)).toEqual(["web_search", "hackernews_thread, by someone"]);
        expect(repository).toHaveLength(6);
    });
});
