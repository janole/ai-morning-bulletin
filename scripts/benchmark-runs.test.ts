import { describe, expect, it } from "vitest";

import { combinedRuns, rankRuns, runModel, snapshotBoards, unmatchedRuns } from "./benchmark-runs.mjs";
import { leaderboardFindings } from "./doctor-models.mjs";
import { resolver } from "./model-names.mjs";
import { epochRuns, parseCsv, splitVersion, trimSubmission, unzip } from "./snapshot-benchmarks.mjs";

const resolve = resolver(new Map([
    ["claude-opus-5-5", { name: "Claude Opus 5.5", aliases: [] }],
    ["claude-sonnet-5-5", { name: "Claude Sonnet 5.5", aliases: [] }],
    ["gpt-6-1-sol", { name: "GPT-6.1 Sol", aliases: [] }],
    ["qwen3-8-max", { name: "Qwen3.8-Max", aliases: ["Qwen3.8-Max-0902"] }],
    ["deepseek-v4-1-flash", { name: "DeepSeek V4.1 Flash", aliases: [] }],
]));

/** A trimmed run with only the fields ranking reads. */
function run(model_name: string, accuracy: number, margin = 3, extra = {})
{
    return { file: `${model_name.replace("/", "-")}.json`, model_name, model_label: null, accuracy, margin, ...extra };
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

    it("drops a dated build suffix the registry does not spell", () =>
    {
        expect(runModel({ model_name: "deepseek-v4.1-flash-1017", model_label: null }, resolve)).toBe("deepseek-v4-1-flash");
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

        expect(trimmed).toMatchObject({ listed: "2026-09-30", model_label: "Opus 5.5", agent: "Claude Code", effort: "max", accuracy: 64.85, margin: 3.11, trials: 330, disqualified: 0 });
        expect(trimmed.url).toBe("https://github.com/harbor-framework/terminal-bench/blob/abc123/leaderboard/submissions/2026-09-30-anthropic-claude-opus-5-5-max-claude-code.json");
        expect(JSON.stringify(trimmed)).not.toContain("\"a\"");
    });
});

describe("leaderboardFindings", () =>
{
    it("warns once per unmatched name, and only for recent releases on a board with a window", () =>
    {
        const boards = snapshotBoards(
            { leaderboard: "Terminal-Bench 4.0", runs: [run("acme/unknown-1", 50), run("acme/unknown-1", 40), run("anthropic/claude-opus-5-5", 60)] },
            { date: "2026-10-29", benchmarks: [{ key: "gpqa-diamond", title: "GPQA Diamond", runs: [
                { model_name: "gpt-4o", accuracy: 50, released: "2024-05-13" },
                { model_name: "acme-new", accuracy: 50, released: "2026-10-01" },
            ] }] },
        );
        const findings = leaderboardFindings(boards, resolve);

        expect(findings.map((entry: { message: string }) => entry.message)).toEqual([
            "Terminal-Bench 4.0 run of \"acme/unknown-1\" resolves to no id — add a model or an alias",
            "GPQA Diamond run of \"acme-new\" resolves to no id — add a model or an alias",
        ]);
        expect(findings[0]).toMatchObject({ level: "warn", check: "leaderboard" });
        expect(leaderboardFindings(snapshotBoards(null, null), resolve)).toEqual([]);
    });
});

describe("snapshotBoards", () =>
{
    it("puts the index first and the combined score's parts after it, Terminal-Bench scaled 0 to 100", () =>
    {
        const boards = snapshotBoards({ leaderboard: "Terminal-Bench 4.0", runs: [] }, { date: "2026-10-29", benchmarks: [
            { key: "gpqa-diamond", title: "GPQA Diamond", baseline: 25, ceiling: 97, runs: [] },
            { key: "eci", title: "ECI", baseline: null, ceiling: null, runs: [] },
        ] });

        expect(boards.map((board) => board.key)).toEqual(["eci", "terminal-bench", "gpqa-diamond"]);
        expect(boards[1]).toMatchObject({ baseline: 0, ceiling: 100, warnSince: null });
        expect(boards[0]!.warnSince).toBe("2026-07-31");
    });
});

describe("combinedRuns", () =>
{
    const boards = [
        { key: "terminal-bench", baseline: 0, ceiling: 100, runs: [run("anthropic/claude-opus-5-5", 60, 3), run("openai/gpt-6.1-sol", 40, 3)] },
        { key: "frontiermath", baseline: 0, ceiling: 95, runs: [run("anthropic/claude-opus-5-5", 95, 4), run("anthropic/claude-opus-5-5", 50, 4), run("openai/gpt-6.1-sol", 47.5, 4)] },
        { key: "gpqa-diamond", baseline: 25, ceiling: 97, runs: [run("anthropic/claude-opus-5-5", 25, 3), run("openai/gpt-6.1-sol", 99, 3), run("anthropic/claude-sonnet-5-5", 90, 3)] },
    ];

    it("averages each model's best runs rescaled from baseline to ceiling, clamped", () =>
    {
        const byId = new Map(combinedRuns(boards, resolve).map((entry) => [entry.model_name, entry]));

        // Opus: 0.6, 1.0, 0.0 → 53.3. Sol: 0.4, 0.5, 1.0 (99 clamps to the ceiling) → 63.3.
        expect(byId.get("claude-opus-5-5")!.accuracy).toBe(53.3);
        expect(byId.get("gpt-6-1-sol")!.accuracy).toBe(63.3);
        expect(byId.get("gpt-6-1-sol")!.components!.map((part) => part.key)).toEqual(["terminal-bench", "frontiermath", "gpqa-diamond"]);
    });

    it("leaves out a model missing any part, and combines the margins as independent", () =>
    {
        const runs = combinedRuns(boards, resolve);

        expect(runs.map((entry) => entry.model_name).sort()).toEqual(["claude-opus-5-5", "gpt-6-1-sol"]);
        // 100 × √((3/100)² + (4/95)² + (3/72)²) / 3
        expect(runs[0]!.margin).toBe(2.2);
        expect(rankRuns(runs, resolve).map((row) => row.id)).toEqual(["gpt-6-1-sol", "claude-opus-5-5"]);
    });

    it("is empty when a part's board or its scale is missing", () =>
    {
        expect(combinedRuns(boards.slice(1), resolve)).toEqual([]);
        expect(combinedRuns([...boards.slice(0, 2), { ...boards[2]!, ceiling: null }], resolve)).toEqual([]);
    });
});

/** `a.csv` stored and `dir/b.csv` deflated, written by Python's `zipfile` so the reader is not tested against itself. */
const FIXTURE_ZIP = "UEsDBBQAAAAAAAAAIQAVPNCkBAAAAAQAAAAFAAAAYS5jc3Z4CjEKUEsDBBQAAAAIAAAAIQCzrFLeCQAAAFAAAAAJAAAAZGlyL2IuY3N2q+Qy4qqkIgYAUEsBAhQDFAAAAAAAAAAhABU80KQEAAAABAAAAAUAAAAAAAAAAAAAAIABAAAAAGEuY3N2UEsBAhQDFAAAAAgAAAAhALOsUt4JAAAAUAAAAAkAAAAAAAAAAAAAAIABJwAAAGRpci9iLmNzdlBLBQYAAAAAAgACAGoAAABXAAAAAAA=";

describe("unzip and parseCsv", () =>
{
    it("reads stored and deflated entries", () =>
    {
        const files = unzip(Buffer.from(FIXTURE_ZIP, "base64"));

        expect(files.get("a.csv")!.toString()).toBe("x\n1\n");
        expect(files.get("dir/b.csv")!.toString()).toBe("y\n2\n".repeat(20));
    });

    it("parses quoted commas, doubled quotes and newlines inside a field", () =>
    {
        expect(parseCsv("a,b\r\n\"1,5\",\"say \"\"hi\"\"\nthere\"\n\n")).toEqual([{ a: "1,5", b: "say \"hi\"\nthere" }]);
    });
});

describe("epochRuns", () =>
{
    it("splits the effort off a model version", () =>
    {
        expect(splitVersion("gpt-6.1-sol_max")).toEqual({ model_name: "gpt-6.1-sol", effort: "max" });
        expect(splitVersion("Yi-34B-Chat")).toEqual({ model_name: "Yi-34B-Chat", effort: null });
    });

    it("turns a fraction into a percentage and a standard error into a 95% margin", () =>
    {
        const [only] = epochRuns({ key: "gpqa-diamond", url: "https://epoch.ai/benchmarks/gpqa-diamond" }, [
            { "Model version": "gpt-6.1-sol_max", "Best score (across scorers)": "0.9539", "stderr": "0.0150", "Started at": "2026-10-01T10:00:00", "Release date": "2026-09-30", "Log viewer": "" },
            { "Model version": "unscored", "Best score (across scorers)": "", "stderr": "" },
        ], { score_column: "Best score (across scorers)" });

        expect(only).toEqual({ model_name: "gpt-6.1-sol", effort: "max", model_label: null, accuracy: 95.39, margin: 2.94, listed: "2026-10-01", released: "2026-09-30", url: "https://epoch.ai/benchmarks/gpqa-diamond" });
    });

    it("keeps ECI's index points and half its published interval", () =>
    {
        const [only] = epochRuns({ key: "eci", url: "https://epoch.ai/benchmarks/eci" }, [
            { "Model": "claude-opus-5-5", "Display name": "Claude Opus 5.5", "eci": "168.83", "eci_ci_low": "166.1", "eci_ci_high": "171.5", "date": "2026-09-20" },
        ], undefined);

        expect(only).toMatchObject({ model_label: "Claude Opus 5.5", accuracy: 168.83, margin: 2.7, released: "2026-09-20" });
    });
});
