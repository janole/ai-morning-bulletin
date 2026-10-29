import type { Metadata } from "next";

import { COMBINED_PARTS } from "../../../scripts/benchmark-runs.mjs";
import bands from "../../../theme/swiss/bands.module.css";
import primitives from "../../../theme/swiss/primitives.module.css";
import styles from "../../furniture.module.css";
import { formatDay, formatPrice, formatTokensShort, NOT_SOURCED, price, statusLabel } from "../model-format";
import { formatScore, type Leaderboard, MAKER_NAMES, type Model, readBoards, readModels } from "../model-source";
import { ModelTable, type ScoreCell, type TableRow } from "./model-table";

/* Bare, for the same reason as the archive's: the layout's template adds the site name. */
export const metadata: Metadata = {
    title: "Models",
    description: "The models the bulletin tracks, with every specification sourced field by field.",
};

/**
 * Shorter column heads where a board's name is too long for the table's head band. The
 * head's tooltip still names the whole board, and every other page uses the full name.
 */
const HEAD_LABELS: Record<string, string> = { "terminal-bench": "T-Bench" };

/** Epoch's boards, which share one attribution: CC BY 4.0 requires it wherever their numbers appear. */
function EpochCredit({ boards }: { boards: Leaderboard[] })
{
    const epoch = boards.find((board) => board.attribution);

    return epoch && (
        <>
            {" "}ECI, FrontierMath and GPQA are from {epoch.attribution}
            {" "}<a href="https://epoch.ai/benchmarks" rel="noopener noreferrer" target="_blank">epoch.ai/benchmarks</a>,
            {" "}licensed <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener noreferrer" target="_blank">CC BY 4.0</a>;
            {" "}Terminal-Bench is from its <a href={boards.find((board) => board.key === "terminal-bench")?.source ?? ""} rel="noopener noreferrer" target="_blank">leaderboard&apos;s submission files</a>.
            {" "}Snapshot of {formatDay(epoch.date)}.
        </>
    );
}

/** One model's table row, formatted here so the client component ships no formatting code. */
function tableRow(model: Model, names: Map<string, string>, boards: Leaderboard[]): TableRow
{
    const number = (value: unknown) => typeof value === "number" ? value : null;
    const scores: Record<string, ScoreCell> = {};

    for (const board of boards)
    {
        const row = board.rows.find((entry) => entry.id === model.id);

        if (row) {scores[board.key] = { value: row.best.accuracy, label: formatScore(row.best.accuracy, board), rank: row.rank, tied: row.tied };}
    }

    return {
        id: model.id,
        name: model.name,
        variantOf: model.variant_of === "none" ? null : names.get(model.variant_of) ?? model.variant_of,
        maker: MAKER_NAMES[model.maker] ?? model.maker,
        status: model.status,
        statusLabel: statusLabel(model.status),
        releasedLabel: formatDay(model.released),
        context: number(model.context),
        contextLabel: formatTokensShort(model.context),
        priceIn: number(price(model, "in")),
        priceInLabel: formatPrice(price(model, "in")),
        priceOut: number(price(model, "out")),
        priceOutLabel: formatPrice(price(model, "out")),
        openWeights: typeof model.open_weights === "boolean" ? model.open_weights : null,
        scores,
    };
}

/**
 * The model registry as one flat table, newest release first, sortable by every number in it.
 *
 * FLAT ON PURPOSE, for now: grouping by maker and a scope toggle are both expected, and each
 * is a choice about what the reader is comparing. The operator chose the plain table first so
 * that those choices are made against real rows.
 *
 * NO FOOTNOTES HERE. Every value on this page is a cell of a model's spec sheet, where it
 * carries its source; repeating the numbers in a table of seven columns would make the
 * index unreadable to cite what one click already shows.
 */
export default function ModelsPage()
{
    const models = readModels();
    const names = new Map(models.map((model) => [model.id, model.name]));
    const boards = readBoards(models);
    const combined = boards.find((board) => board.key === "combined");
    const parts = COMBINED_PARTS.flatMap((key) => boards.filter((board) => board.key === key));
    const columns = boards.map((board) => ({ key: board.key, label: HEAD_LABELS[board.key] ?? board.label, title: `${board.title}: ${board.rows.length} of ${models.length} models have a score` }));

    return (
        <>
            <header className={styles.indexPage}>
                <div className={`${primitives.grid} ${bands.meta}`}>
                    <p className={`${bands.metaLabel} ${bands.kicker}`}>Registry</p>
                    <p className={bands.metaLabel}>Sourced field by field</p>
                    <p className={`${bands.metaLabel} ${bands.metaRight} ${styles.metaEditions}`}>{models.length} models</p>
                </div>

                <h1 className={primitives.title}>Models</h1>
            </header>

            <section className={styles.indexSection}>
                <p className={`${primitives.micro} ${styles.modelLegend}`}>
                    Prices are the maker&apos;s own list price in US dollars per million tokens.
                    {" "}{NOT_SOURCED} means not yet sourced; <em>none</em> means it does not exist.
                    {boards.length > 0 && <>
                        {" "}Each benchmark column is the model&apos;s best published run, measured by someone other than its maker;
                        {" "}an empty cell means there is none. Sort by a column to rank by it:
                        {" "}<span aria-hidden="true">≈</span> then marks a score within the leader&apos;s interval, not distinguishable from first.
                    </>}
                    {combined && <>
                        {" "}<a href="#combined-score">Combined</a> is this site&apos;s own score, for the {combined.rows.length} models measured on all three of its parts.
                    </>}
                    <EpochCredit boards={boards} />
                </p>

                <div className={styles.modelTableWrap}>
                    <ModelTable columns={columns} rows={models.map((model) => tableRow(model, names, boards))} />
                </div>
            </section>

            {combined && (
                <section className={styles.indexSection} id="combined-score">
                    <h2 className={`${primitives.headline} ${styles.columnHead}`}>The combined score</h2>
                    <p className={`${primitives.micro} ${styles.modelLegend}`}>
                        The mean of three independent measurements, each rescaled so that guessing scores 0 and the
                        benchmark&apos;s ceiling 100: {parts.map((part, index) => (
                            <span key={part.key}>
                                {index > 0 && (index === parts.length - 1 ? " and " : ", ")}
                                {part.title} ({part.baseline}% to {part.ceiling}%)
                            </span>
                        ))}. Terminal-Bench measures agentic work in a terminal, FrontierMath research mathematics, and
                        GPQA Diamond graduate-level science questions with four choices, which is why a guess scores
                        a quarter of it. Each part is the model&apos;s best run on that board, at whatever effort it was
                        run. A model needs all three to get a score, so one missing a board is absent, not penalised.
                        The Epoch Capabilities Index is shown beside it but is not a part: it is fitted from
                        FrontierMath, GPQA and dozens of other benchmarks, and including it would count two of the
                        parts twice. The interval combines the parts&apos; own as if they were independent.
                        {" "}<a href="#sort=combined">Sort by it</a>.
                    </p>
                </section>
            )}
        </>
    );
}
