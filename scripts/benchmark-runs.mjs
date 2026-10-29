/**
 * The pure half of the independent benchmark snapshot: which registry model a leaderboard run
 * belongs to, and the ranking the `/models/` page prints. Shared by `doctor:models`, which
 * warns about runs that match no model, and the site, which cannot bundle a script that
 * shells out to git — the same split as `model-names.mjs`.
 */
import { normalize } from "./model-names.mjs";

/**
 * The registry id a run belongs to, or undefined. Tried in order: the API model name
 * without its provider prefix (`anthropic/claude-opus-5-5`), then the leaderboard's display
 * label (`Opus 5.5`, `Qwen3.8-Max-0902`), both through the registry's alias resolver.
 */
export function runModel(run, resolve)
{
    const candidates = [run.model_name?.split("/").pop(), run.model_label];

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
 * says whether the row's 95% interval overlaps the leader's, which is the honest reading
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
        const tied = row.best.accuracy + (row.best.ci95 ?? 0) >= leader.accuracy - (leader.ci95 ?? 0);

        ranked.push({ ...row, rank, tied });
    }

    return ranked;
}

/** Runs that resolve to no registry id: a model the registry lacks, or an alias it is missing. */
export function unmatchedRuns(runs, resolve)
{
    return runs.filter((run) => !runModel(run, resolve));
}
