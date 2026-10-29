import type { Metadata } from "next";
import Link from "next/link";

import bands from "../../../theme/swiss/bands.module.css";
import primitives from "../../../theme/swiss/primitives.module.css";
import styles from "../../furniture.module.css";
import { formatDay, formatFlag, formatPrice, formatTokensShort, NOT_SOURCED, price, statusLabel } from "../model-format";
import { type Leaderboard, MAKER_NAMES, type Model, readLeaderboard, readModels } from "../model-source";

/* Bare, for the same reason as the archive's: the layout's template adds the site name. */
export const metadata: Metadata = {
    title: "Models",
    description: "The models the bulletin tracks, with every specification sourced field by field.",
};

/**
 * Open weights as a check mark: the column is scanned for the models you can download, so
 * only those carry a mark and a closed model leaves the cell empty. The word is kept for
 * screen readers; an unsourced value stays the dash.
 */
function WeightsMark({ value }: { value: Model["open_weights"] })
{
    if (typeof value !== "boolean")
    {
        return <span className={styles.notSourced}>{NOT_SOURCED}</span>;
    }

    return (
        <>
            {value && <span aria-hidden="true" className={styles.modelCheck}>✓</span>}
            <span className={styles.visuallyHidden}>{formatFlag(value)}</span>
        </>
    );
}

/**
 * One leaderboard, ranked. A ranking only within one benchmark and one setup: the contract
 * forbids a combined score, and a model with no run here is absent, not last.
 *
 * The interval is printed beside every score and the rows within the leader's interval are
 * marked, because Terminal-Bench's own error bars (about three points) are wider than most
 * gaps at the top, and a bare rank would claim an order the measurement does not support.
 */
function Ranking({ board, names }: { board: Leaderboard; names: Map<string, string> })
{
    return (
        <section className={styles.indexSection} id="terminal-bench">
            <h2 className={`${primitives.headline} ${styles.columnHead}`}>Ranked by {board.title}</h2>
            <p className={`${primitives.micro} ${styles.modelLegend}`}>
                Share of the benchmark&apos;s terminal tasks completed, with its 95% interval. Every run is the
                benchmark maintainers&apos; own, at the setting shown; a model with several runs is ranked by its best.
                {" "}<span aria-hidden="true">≈</span> marks a score within the leader&apos;s interval: not
                distinguishable from first. {board.rows.length} of {names.size} models have a run. From the
                {" "}<a href={board.source} rel="noopener noreferrer" target="_blank">leaderboard&apos;s submission files</a>,
                {" "}snapshot of {formatDay(board.date)}.
            </p>

            <div className={styles.modelTableWrap}>
                <table className={styles.modelTable}>
                    <thead className={bands.metaLabel}>
                        <tr>
                            <th className={styles.numeric} scope="col">Rank</th>
                            <th scope="col">Model</th>
                            <th className={styles.numeric} scope="col">Score</th>
                            <th scope="col">Agent</th>
                            <th scope="col">Effort</th>
                            <th className={styles.end} scope="col">Run</th>
                        </tr>
                    </thead>
                    <tbody>
                        {board.rows.map((row) => (
                            <tr key={row.id}>
                                <td className={styles.numeric}>{row.rank}</td>
                                <th scope="row">
                                    <Link className={styles.modelName} href={`/models/${row.id}/`}>{names.get(row.id) ?? row.id}</Link>
                                </th>
                                <td className={styles.numeric}>
                                    {row.tied && row.id !== board.rows[0]?.id && <span title="Within the leader's 95% interval">≈ </span>}
                                    {row.best.accuracy.toFixed(1)}%
                                    {row.best.ci95 !== null && <span className={styles.notSourced}> ±{row.best.ci95.toFixed(1)}</span>}
                                </td>
                                <td>{row.best.agent ?? NOT_SOURCED}</td>
                                <td>{row.best.effort ?? NOT_SOURCED}</td>
                                <td className={`${styles.tabular} ${styles.end}`}>
                                    <a href={row.best.url} rel="noopener noreferrer" target="_blank">{row.best.listed ? formatDay(row.best.listed) : "file"}</a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

/**
 * The model registry as one flat table, newest release first.
 *
 * FLAT ON PURPOSE, for now: grouping by maker, a scope toggle and sortable columns are all
 * expected, and each is a choice about what the reader is comparing. The operator chose the
 * plain table first so that those choices are made against real rows.
 *
 * NO FOOTNOTES HERE. Every value on this page is a cell of a model's spec sheet, where it
 * carries its source; repeating the numbers in a table of seven columns would make the
 * index unreadable to cite what one click already shows.
 */
export default function ModelsPage()
{
    const models = readModels();
    const names = new Map(models.map((model) => [model.id, model.name]));
    const board = readLeaderboard(models);
    const scores = new Map(board?.rows.map((row) => [row.id, row.best]) ?? []);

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
                    {board && <>{" "}Terminal-Bench is the model&apos;s best score on {board.title}; an empty cell means the benchmark has no run of it. <a href="#terminal-bench">Ranked below</a>.</>}
                </p>

                <div className={styles.modelTableWrap}>
                    <table className={styles.modelTable}>
                        <thead className={bands.metaLabel}>
                            <tr>
                                <th scope="col">Model</th>
                                <th scope="col">Maker</th>
                                <th className={styles.center} scope="col">Status</th>
                                <th className={styles.end} scope="col">Released</th>
                                <th className={styles.numeric} scope="col">Context</th>
                                <th className={styles.numeric} scope="col">In</th>
                                <th className={styles.numeric} scope="col">Out</th>
                                {board && <th className={styles.numeric} scope="col">Terminal-Bench</th>}
                                <th className={styles.end} scope="col">Open weights</th>
                            </tr>
                        </thead>
                        <tbody>
                            {models.map((model) => (
                                <tr data-status={model.status} key={model.id}>
                                    <th scope="row">
                                        <Link className={styles.modelName} href={`/models/${model.id}/`}>{model.name}</Link>
                                        {model.variant_of !== "none" && (
                                            <span className={styles.modelVariant}>variant of {names.get(model.variant_of) ?? model.variant_of}</span>
                                        )}
                                    </th>
                                    <td>{MAKER_NAMES[model.maker] ?? model.maker}</td>
                                    <td className={styles.center}><span className={styles.modelStatus} data-status={model.status}>{statusLabel(model.status)}</span></td>
                                    <td className={`${styles.tabular} ${styles.end}`}>{formatDay(model.released)}</td>
                                    <td className={styles.numeric}>{formatTokensShort(model.context)}</td>
                                    <td className={styles.numeric}>{formatPrice(price(model, "in"))}</td>
                                    <td className={styles.numeric}>{formatPrice(price(model, "out"))}</td>
                                    {board && <td className={styles.numeric}>{scores.has(model.id) && `${scores.get(model.id)!.accuracy.toFixed(1)}%`}</td>}
                                    <td className={styles.end}><WeightsMark value={model.open_weights} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {board && board.rows.length > 0 && <Ranking board={board} names={names} />}
        </>
    );
}
