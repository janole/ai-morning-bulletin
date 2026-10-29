import { describe, expect, it } from "vitest";

import { rankRuns, runModel, unmatchedRuns } from "./benchmark-runs.mjs";
import { leaderboardFindings } from "./doctor-models.mjs";
import { resolver } from "./model-names.mjs";
import { trimSubmission } from "./snapshot-benchmarks.mjs";

const resolve = resolver(new Map([
    ["claude-opus-5-5", { name: "Claude Opus 5.5", aliases: [] }],
    ["claude-sonnet-5-5", { name: "Claude Sonnet 5.5", aliases: [] }],
    ["gpt-6-1-sol", { name: "GPT-6.1 Sol", aliases: [] }],
    ["qwen3-8-max", { name: "Qwen3.8-Max", aliases: ["Qwen3.8-Max-0902"] }],
]));

/** A trimmed run with only the fields ranking reads. */
function run(model_name: string, accuracy: number, ci95 = 3, extra = {})
{
    return { file: `${model_name.replace("/", "-")}.json`, model_name, model_label: null, accuracy, ci95, ...extra };
}

describe("runModel", () =>
{
    it("resolves the API name without its provider prefix", () =>
    {
        expect(runModel(run("anthropic/claude-opus-5-5", 60), resolve)).toBe("claude-opus-5-5");
        expect(runModel(run("openai/gpt-6.1-sol", 60), resolve)).toBe("gpt-6-1-sol");
    });

    it("falls back to the display label through the aliases", () =>
    {
        expect(runModel({ model_name: "qwen/qwen3.8-max-0902", model_label: "Qwen3.8-Max-0902" }, resolve)).toBe("qwen3-8-max");
    });

    it("leaves a model the registry lacks unmatched", () =>
    {
        expect(runModel(run("acme/unknown-1", 60), resolve)).toBeUndefined();
        expect(unmatchedRuns([run("acme/unknown-1", 60), run("anthropic/claude-opus-5-5", 60)], resolve)).toHaveLength(1);
    });
});

describe("rankRuns", () =>
{
    it("ranks one row per model by its best run and keeps the others attached", () =>
    {
        const rows = rankRuns([
            run("anthropic/claude-opus-5-5", 50, 3, { effort: "high" }),
            run("anthropic/claude-opus-5-5", 64.85, 3.11, { effort: "max" }),
            run("openai/gpt-6.1-sol", 58.18, 3.11),
        ], resolve);

        expect(rows.map((row) => row.id)).toEqual(["claude-opus-5-5", "gpt-6-1-sol"]);
        expect(rows[0]!.best.effort).toBe("max");
        expect(rows[0]!.runs).toHaveLength(2);
    });

    it("marks a row tied only when its interval reaches the leader's", () =>
    {
        const rows = rankRuns([
            run("anthropic/claude-opus-5-5", 64.85, 3.11),
            run("anthropic/claude-sonnet-5-5", 61.82, 2.94),
            run("openai/gpt-6.1-sol", 58.18, 3.11),
        ], resolve);

        expect(rows.map((row) => row.tied)).toEqual([true, true, false]);
    });

    it("gives equal scores the same competition rank", () =>
    {
        const rows = rankRuns([
            run("anthropic/claude-opus-5-5", 60),
            run("anthropic/claude-sonnet-5-5", 50),
            run("openai/gpt-6.1-sol", 50),
            run("qwen/qwen3-8-max", 40),
        ], resolve);

        expect(rows.map((row) => row.rank)).toEqual([1, 2, 2, 4]);
    });

    it("drops unmatched runs instead of ranking them", () =>
    {
        expect(rankRuns([run("acme/unknown-1", 99)], resolve)).toEqual([]);
    });
});

describe("trimSubmission", () =>
{
    it("keeps the scoring fields, pins the URL to the commit and drops the trial ids", () =>
    {
        const trimmed = trimSubmission("2026-09-30-anthropic-claude-opus-5-5-max-claude-code.json", {
            source_jobs: ["job"],
            source_filter: { agent_version: "2.1.284", model_name: "anthropic/claude-opus-5-5", reasoning_effort: "max" },
            metadata: { agent_display: { label: "Claude Code" }, model_display: { label: "Opus 5.5" }, model_org: { label: "Anthropic" }, reasoning_effort: "max" },
            metrics: { accuracy: 64.85, accuracy_ci95_half_width: 3.11, n_trials: 330, successes: 214, total_cost_usd: 4718.65, total_tokens: 8034082467 },
            disqualified_trials: [],
            trials: ["a", "b"],
        }, "abc123");

        expect(trimmed).toMatchObject({ listed: "2026-09-30", model_label: "Opus 5.5", agent: "Claude Code", effort: "max", accuracy: 64.85, ci95: 3.11, trials: 330, disqualified: 0 });
        expect(trimmed.url).toBe("https://github.com/harbor-framework/terminal-bench/blob/abc123/leaderboard/submissions/2026-09-30-anthropic-claude-opus-5-5-max-claude-code.json");
        expect(JSON.stringify(trimmed)).not.toContain("\"a\"");
    });
});

describe("leaderboardFindings", () =>
{
    it("warns once per run that resolves to no id, and says nothing without a snapshot", () =>
    {
        const findings = leaderboardFindings({ leaderboard: "Terminal-Bench 4.0", runs: [run("acme/unknown-1", 50), run("anthropic/claude-opus-5-5", 60)] }, resolve);

        expect(findings).toHaveLength(1);
        expect(findings[0]).toMatchObject({ level: "warn", check: "leaderboard" });
        expect(leaderboardFindings(null, resolve)).toEqual([]);
    });
});
