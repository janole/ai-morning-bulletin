/**
 * The pure half of the independent benchmark snapshots: the boards they hold, which registry
 * model a run belongs to, the ranking the `/models/` page prints, and the combined score.
 * Shared by `doctor:models`, which warns about runs that match no model, and the site, which
 * cannot bundle a script that shells out to git — the same split as `model-names.mjs`.
 */
import { normalize } from "./model-names.mjs";

/**
 * The registry id a run belongs to, or undefined. Tried in order: the API model name
 * without its provider prefix (`anthropic/claude-opus-5-5`), then the leaderboard's display
 * label (`Opus 5.5`, `Qwen3.8-Max-0902`), both through the registry's alias resolver.
 */
export function runModel(run, resolve)
{
    const name = run.model_name?.split("/").pop();
    // Epoch pins a dated build (`deepseek-v4.1-flash-1017`) where the registry names the model.
    const candidates = [name, run.model_label, name?.replace(/-(\d{4}|\d{8}|\d{4}-\d{2}-\d{2})$/, "")];

    for (const name of candidates)
    {
        const id = name ? resolve.get(normalize(name)) : undefined;

        if (id) return id;
    }

    return undefined;
}

/**
 * One row per registry model, best accuracy first, with a competition rank (1, 2, 2, 4).
 *
 * A model with several runs is ranked by its best one, and its other runs stay attached:
 * the leaderboard's own effort sweeps would otherwise put one model in five rows. `tied`
 * says whether the row's interval overlaps the leader's, which is the honest reading
 * of a gap of two points with error bars of three. Unmatched runs are not ranked.
 */
export function rankRuns(runs, resolve)
{
    const byModel = new Map();

    for (const run of runs)
    {
        const id = runModel(run, resolve);

        if (!id || typeof run.accuracy !== "number") continue;
        byModel.set(id, [...(byModel.get(id) ?? []), run]);
    }

    const rows = [...byModel].map(([id, list]) =>
    {
        const sorted = [...list].sort((a, b) => b.accuracy - a.accuracy);

        return { id, best: sorted[0], runs: sorted };
    });

    rows.sort((a, b) => b.best.accuracy - a.best.accuracy || a.id.localeCompare(b.id));

    const leader = rows[0]?.best;
    const ranked = [];

    for (const [index, row] of rows.entries())
    {
        const previous = ranked[index - 1];
        const rank = previous && previous.best.accuracy === row.best.accuracy ? previous.rank : index + 1;
        const tied = row.best.accuracy + (row.best.margin ?? 0) >= leader.accuracy - (leader.margin ?? 0);

        ranked.push({ ...row, rank, tied });
    }

    return ranked;
}

/** Runs that resolve to no registry id: a model the registry lacks, or an alias it is missing. */
export function unmatchedRuns(runs, resolve)
{
    return runs.filter((run) => !runModel(run, resolve));
}

/** The three boards the combined score averages, each scaled between its random baseline and its ceiling. */
export const COMBINED_PARTS = ["terminal-bench", "frontiermath", "gpqa-diamond"];

/** The index first, then the three boards the combined score is built from. */
const BOARD_ORDER = ["eci", ...COMBINED_PARTS];

/** The window, in days before a snapshot, in which an unmatched Epoch model's release is worth a warning. */
const RECENT_DAYS = 90;

/**
 * Every board in the two snapshot files, in the order the `/models/` table prints them, each
 * reduced to one shape. A missing file is a missing board, not an error: the site degrades.
 *
 * `warnSince` is the release date before which `doctor:models` ignores an unmatched run.
 * Terminal-Bench 4.0's roster is the registry's own era, so every run counts; Epoch measures
 * hundreds of models released since 2023 that the bulletin never named — and re-runs old ones,
 * so the run date would not do — and only a recently released one is a missing model or alias.
 */
export function snapshotBoards(terminalBench, epoch)
{
    const boards = [];

    for (const benchmark of epoch?.benchmarks ?? [])
    {
        boards.push({
            key: benchmark.key,
            title: benchmark.title,
            source: benchmark.url,
            date: epoch.date,
            license: epoch.license,
            attribution: epoch.attribution,
            unit: benchmark.unit,
            baseline: benchmark.baseline,
            ceiling: benchmark.ceiling,
            interval: benchmark.margin,
            by: benchmark.key === "eci" ? "fitted by Epoch AI from its benchmark runs" : "run by Epoch AI",
            warnSince: shiftDays(epoch.date, -RECENT_DAYS),
            runs: benchmark.runs,
        });
    }

    if (terminalBench?.runs)
    {
        boards.push({
            key: "terminal-bench",
            title: terminalBench.leaderboard,
            source: terminalBench.source,
            date: terminalBench.date,
            license: terminalBench.license,
            attribution: null,
            unit: "%",
            baseline: 0,
            ceiling: 100,
            interval: "95% (the leaderboard's own)",
            by: "run by the benchmark's maintainers",
            warnSince: null,
            runs: terminalBench.runs,
        });
    }

    return boards.sort((a, b) => BOARD_ORDER.indexOf(a.key) - BOARD_ORDER.indexOf(b.key));
}

/** `2026-10-29` moved by a number of days, as a date string. */
export function shiftDays(date, days)
{
    const day = new Date(`${date}T00:00:00Z`);

    day.setUTCDate(day.getUTCDate() + days);

    return day.toISOString().slice(0, 10);
}

/** Round to one decimal, the precision every score on the site is printed at. */
function round1(value)
{
    return Math.round(value * 10) / 10;
}

/**
 * The combined score, as runs `rankRuns` can rank: one per registry model that has a run on
 * every board in `COMBINED_PARTS`, and none for a model missing any of them.
 *
 * Each part is the model's best run on that board, rescaled so the board's random baseline
 * is 0 and its ceiling 1 (clamped), so a four-way multiple-choice test that a guesser passes
 * a quarter of does not count for more than a terminal task nobody completes by chance. The
 * score is the plain mean of the parts, times 100. Its margin assumes the parts' errors are
 * independent: 100 × √Σ(mᵢ / rangeᵢ)² / n. The Epoch Capabilities Index is not a part: it is
 * itself fitted from FrontierMath, GPQA Diamond and dozens more, and would count them twice.
 */
export function combinedRuns(boards, resolve)
{
    const parts = COMBINED_PARTS.map((key) => boards.find((board) => board.key === key));

    if (parts.some((board) => !board || typeof board.baseline !== "number" || typeof board.ceiling !== "number")) return [];

    const best = parts.map((board) => new Map(rankRuns(board.runs, resolve).map((row) => [row.id, row.best])));
    const ids = [...best[0].keys()].filter((id) => best.every((map) => map.has(id)));

    return ids.map((id) =>
    {
        const components = parts.map((board, index) =>
        {
            const run = best[index].get(id);
            const range = board.ceiling - board.baseline;

            return {
                key: board.key,
                accuracy: run.accuracy,
                normalized: Math.min(1, Math.max(0, (run.accuracy - board.baseline) / range)),
                margin: run.margin === null || run.margin === undefined ? null : run.margin / range,
            };
        });
        const margins = components.map((part) => part.margin);

        return {
            model_name: id,
            model_label: null,
            effort: null,
            accuracy: round1(100 * components.reduce((sum, part) => sum + part.normalized, 0) / components.length),
            margin: margins.includes(null) ? null : round1(100 * Math.sqrt(margins.reduce((sum, margin) => sum + margin * margin, 0)) / components.length),
            components,
            listed: null,
            url: null,
        };
    });
}
