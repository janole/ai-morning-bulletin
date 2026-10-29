"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";

import bands from "../../../theme/swiss/bands.module.css";
import styles from "../../furniture.module.css";

/** One board's cell for one model: the printed score, the value it sorts by, and its place on the board. */
export type ScoreCell = { value: number; label: string; rank: number; tied: boolean };

/** One model as the table prints it, every value already formatted on the server. */
export type TableRow = {
    id: string;
    name: string;
    variantOf: string | null;
    maker: string;
    status: string;
    statusLabel: string;
    releasedLabel: string;
    context: number | null;
    contextLabel: string;
    priceIn: number | null;
    priceInLabel: string;
    priceOut: number | null;
    priceOutLabel: string;
    openWeights: boolean | null;
    scores: Record<string, ScoreCell>;
};

/** A benchmark column: its key in `TableRow.scores`, its head, and the tooltip naming the whole board. */
export type ScoreColumn = { key: string; label: string; title: string };

type Sort = { key: string; descending: boolean };

/** The server's order: newest release first, which is what a reader without JavaScript sees. */
const DEFAULT_SORT: Sort = { key: "released", descending: true };

/** The benchmark sort a `#sort=<key>` fragment asks for, so a model page can link to its board's order. */
function sortFromHash(hash: string, keys: string[]): Sort | null
{
    const key = /^#sort=([a-z0-9-]+)$/.exec(hash)?.[1];

    return key && keys.includes(key) ? { key, descending: true } : null;
}

/** The value a row sorts by under a key; null sorts last whichever way the column runs. */
function sortValue(row: TableRow, key: string): number | null
{
    switch (key)
    {
        case "context": return row.context;
        case "in": return row.priceIn;
        case "out": return row.priceOut;
        default: return row.scores[key]?.value ?? null;
    }
}

/** The rows in a sort's order. Release order is the server's, so it is kept by index, not re-derived. */
function sorted(rows: TableRow[], sort: Sort): TableRow[]
{
    if (sort.key === "released")
    {
        return sort.descending ? rows : [...rows].reverse();
    }

    return rows
        .map((row, index) => ({ row, index, value: sortValue(row, sort.key) }))
        .sort((a, b) =>
        {
            if (a.value === null || b.value === null)
            {
                return a.value === b.value ? a.index - b.index : a.value === null ? 1 : -1;
            }

            return (sort.descending ? b.value - a.value : a.value - b.value) || a.index - b.index;
        })
        .map(({ row }) => row);
}

/**
 * A column head set at 60°, between rules that continue the column's edges up and to the
 * right. Thirteen columns of short numbers under flat heads were as wide as their names and
 * pushed the table past the page; slanted, a head takes no width from its column. Every
 * head is slanted, so the band reads as one.
 */
function Slant({ children }: { children: ReactNode })
{
    return (
        <span className={styles.slant}>
            <span className={styles.slantLabel}>{children}</span>
        </span>
    );
}

/**
 * The model registry as one table, sortable by release, context, price and every benchmark.
 *
 * Sorting by a benchmark adds a rank column and marks the scores within the leader's interval
 * with ≈, because the top of every board is closer than its error bars. A model with no run on
 * the board keeps an empty cell and sorts last: absent, not ranked last.
 */
export function ModelTable({ rows, columns }: { rows: TableRow[]; columns: ScoreColumn[] })
{
    const [sort, setSort] = useState<Sort>(DEFAULT_SORT);
    const board = columns.find((column) => column.key === sort.key);

    useEffect(() =>
    {
        const keys = columns.map((column) => column.key);
        const apply = () => setSort(sortFromHash(window.location.hash, keys) ?? DEFAULT_SORT);

        apply();
        window.addEventListener("hashchange", apply);

        return () => window.removeEventListener("hashchange", apply);
    }, [columns]);

    /** First click sorts high to low, a second reverses; the fragment follows a benchmark sort only. */
    const choose = (key: string) =>
    {
        const next = sort.key === key ? { key, descending: !sort.descending } : { key, descending: key !== "in" && key !== "out" };
        const url = columns.some((column) => column.key === key) && next.descending ? `#sort=${key}` : window.location.pathname;

        window.history.replaceState(null, "", url);
        setSort(next);
    };

    const head = (key: string, label: string, title?: string, display = false) => (
        <th
            aria-sort={sort.key === key ? (sort.descending ? "descending" : "ascending") : undefined}
            className={display ? `${styles.slantHead} ${styles.slantKey}` : styles.slantHead}
            scope="col"
        >
            <Slant>
                <button className={styles.sortButton} onClick={() => choose(key)} title={title} type="button">
                    {label}
                    <span aria-hidden="true" className={styles.sortMark}>{sort.key === key ? (sort.descending ? "↓" : "↑") : ""}</span>
                </button>
            </Slant>
        </th>
    );

    return (
        <table className={styles.modelTable}>
            <thead className={bands.metaLabel}>
                <tr>
                    {board && <th className={`${styles.slantHead} ${styles.slantKey}`} scope="col"><Slant>Rank</Slant></th>}
                    <th className={`${styles.slantHead} ${styles.slantKey}`} scope="col"><Slant>Model</Slant></th>
                    <th className={`${styles.slantHead} ${styles.slantKey}`} scope="col"><Slant>Maker</Slant></th>
                    <th className={`${styles.slantHead} ${styles.slantKey}`} scope="col"><Slant>Status</Slant></th>
                    {head("released", "Released", undefined, true)}
                    {head("context", "Context", undefined, true)}
                    {head("in", "In", undefined, true)}
                    {head("out", "Out", undefined, true)}
                    {columns.map((column) => head(column.key, column.label, column.title, column.key === "combined"))}
                    <th className={`${styles.slantHead} ${styles.weightsHead}`} scope="col"><Slant>Open weights</Slant></th>
                    {/* The closing band: its rule closes the last head's, and the row rules run on under it. */}
                    <th aria-hidden="true" className={`${styles.slantHead} ${styles.slantEnd}`}><span className={styles.slant} /></th>
                </tr>
            </thead>
            <tbody>
                {sorted(rows, sort).map((row) =>
                {
                    const cell = board ? row.scores[board.key] : undefined;

                    return (
                        <tr data-status={row.status} key={row.id}>
                            {board && <td className={`${styles.numeric} ${styles.rankCell}`}>{cell?.rank}</td>}
                            <th scope="row">
                                <Link className={styles.modelName} href={`/models/${row.id}/`}>{row.name}</Link>
                                {row.variantOf && <span className={styles.modelVariant}>variant of {row.variantOf}</span>}
                            </th>
                            <td>{row.maker}</td>
                            <td className={styles.center}><span className={styles.modelStatus} data-status={row.status}>{row.statusLabel}</span></td>
                            <td className={`${styles.tabular} ${styles.end}`}>{row.releasedLabel}</td>
                            <td className={styles.numeric}>{row.contextLabel}</td>
                            <td className={styles.numeric}>{row.priceInLabel}</td>
                            <td className={styles.numeric}>{row.priceOutLabel}</td>
                            {columns.map((column) =>
                            {
                                const score = row.scores[column.key];
                                const level = column.key === board?.key && score?.tied && score.rank !== 1;

                                return (
                                    <td className={styles.numeric} key={column.key}>
                                        {level && <span title="Within the leader's interval: not distinguishable from first">≈ </span>}
                                        {score?.label}
                                    </td>
                                );
                            })}
                            <td className={styles.end}>
                                {row.openWeights === null
                                    ? <span className={styles.notSourced}>—</span>
                                    : (
                                        <>
                                            {row.openWeights && <span aria-hidden="true" className={styles.modelCheck}>✓</span>}
                                            <span className={styles.visuallyHidden}>{row.openWeights ? "Yes" : "No"}</span>
                                        </>
                                    )}
                            </td>
                            <td aria-hidden="true" />
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );
}
