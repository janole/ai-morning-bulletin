import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import bands from "../../../../theme/swiss/bands.module.css";
import primitives from "../../../../theme/swiss/primitives.module.css";
import styles from "../../../furniture.module.css";
import { footnotes, formatDay, formatFlag, formatPrice, formatTokens, NOT_SOURCED, price, statusLabel } from "../../model-format";
import { type Benchmark, BENCHMARK_NAMES, BOARD_LABELS, formatScore, type Leaderboard, MAKER_NAMES, type Mention, type Model, type ModelSource, type RankedModel, readBoards, readMentions, readModel, readModels, runAsBenchmark } from "../../model-source";

/** Every model is a build-time page; the site is a static export. */
export function generateStaticParams()
{
    return readModels().map((model) => ({ id: model.id }));
}

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata>
{
    const { id } = await props.params;
    const model = readModel(id);

    return model ? { title: model.name, description: `${model.name} by ${MAKER_NAMES[model.maker] ?? model.maker}: status, release, limits and list price, each with its source.` } : {};
}

function Label({ children }: { children: ReactNode })
{
    return <p className={bands.metaLabel}>{children}</p>;
}

/** The footnote numbers beside a value, each a link to its entry in the sources list. */
function Refs({ numbers }: { numbers: number[] })
{
    if (numbers.length === 0)
    {
        return null;
    }

    return (
        <sup className={styles.ref}>
            {numbers.map((number, index) => (
                <span key={number}>{index > 0 && ","}<a href={`#source-${number}`}>{number}</a></span>
            ))}
        </sup>
    );
}

/** A spec-sheet value, dimmed when it is the not-sourced dash so a gap reads as a gap. */
function Value({ children }: { children: string })
{
    return children === NOT_SOURCED
        ? <span className={styles.notSourced} title="Not yet sourced">{children}</span>
        : <>{children}</>;
}

/** One row of the spec sheet: a label, a value, and the sources that back it. */
function Spec({ label, value, refs, children }: { label: string; value?: string; refs?: number[]; children?: ReactNode })
{
    return (
        <div className={styles.specRow}>
            <dt className={bands.metaLabel}>{label}</dt>
            <dd>
                {children ?? <Value>{value ?? NOT_SOURCED}</Value>}
                {refs && <Refs numbers={refs} />}
            </dd>
        </div>
    );
}

/** One reporter's benchmark scores, or a sentence saying why there are none. */
function Benchmarks({ entries, title }: { entries: Benchmark[]; title: string })
{
    return (
        <div className={styles.benchmarkBlock}>
            <Label>{title}</Label>
            {entries.length === 0
                ? <p className={styles.benchmarkEmpty}>None recorded. A score is recorded only with the harness it was produced under.</p>
                : (
                    <ul className={styles.benchmarkList}>
                        {entries.map((entry) => (
                            <li key={`${entry.name}-${entry.harness}`}>
                                <span className={styles.benchmarkName}>{BENCHMARK_NAMES[entry.name] ?? entry.name}</span>
                                <span className={styles.benchmarkScore}>{entry.score}</span>
                                <span className={styles.benchmarkHarness}>{entry.harness}</span>
                                <a href={entry.url} rel="noopener noreferrer" target="_blank">{entry.date}</a>
                            </li>
                        ))}
                    </ul>
                )}
        </div>
    );
}

/**
 * A catalogue source is a file in this repository, not a page: it is printed as its path and
 * snapshot date rather than linked, because the repository is private and a link would 404.
 */
function SourceTitle({ source }: { source: ModelSource })
{
    if (source.kind === "catalogue")
    {
        return <>{source.title} <code className={styles.sourcePath}>{source.url}</code></>;
    }

    return <a href={source.url} rel="noopener noreferrer" target="_blank">{source.title}</a>;
}

/** The modalities line: `text, image → text`. */
function modalities(model: Model): string
{
    return typeof model.modalities === "string" ? NOT_SOURCED : `${model.modalities.in.join(", ")} → ${model.modalities.out.join(", ")}`;
}

/** Mentions grouped under `Jul 2026`, so a model in twenty-six editions reads as a calendar, not a wall of dates. */
function byMonth(mentions: Mention[]): [string, Mention[]][]
{
    const months = new Map<string, Mention[]>();

    for (const mention of mentions)
    {
        const month = formatDay(mention.date).replace(/^\d+ /, "");
        months.set(month, [...(months.get(month) ?? []), mention]);
    }

    return [...months];
}

/** Aliases a reader learns something from: not the id or the name re-spelled, which exist for the resolver. */
function readerAliases(model: Model): string[]
{
    const plain = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "");

    return model.aliases.filter((alias) => plain(alias) !== plain(model.name) && plain(alias) !== plain(model.id));
}

/** The rider on a rank the error bars do not support: the leader with company, or a row level with it. */
function tieNote(row: RankedModel, rows: RankedModel[]): string
{
    const level = rows.filter((other) => other.tied && other.id !== row.id).length;

    if (row.rank === 1)
    {
        return level === 0 ? "" : `, though ${level === 1 ? "one other score falls" : `${level} other scores fall`} within its interval`;
    }

    return row.tied ? ", within the leader's interval: not distinguishable from first" : "";
}

/**
 * A model's place on one board, linked to the table sorted by it. The combined score has no
 * run to list above, so its line carries the score and its parts too.
 */
function Placing({ board, row }: { board: Leaderboard; row: RankedModel })
{
    const place = <Link href={`/models/#sort=${board.key}`}>#{row.rank} of {board.rows.length}</Link>;

    if (board.key !== "combined")
    {
        return <>{place} on {board.title}{tieNote(row, board.rows)}.</>;
    }

    return (
        <>
            <Link href="/models/#combined-score">Combined score</Link> {formatScore(row.best.accuracy, board)}
            {row.best.margin !== null && <> ± {row.best.margin.toFixed(1)}</>}, {place}{tieNote(row, board.rows)}.
            {" "}Its parts, each rescaled from guessing to ceiling: {row.best.components?.map((part) => `${BOARD_LABELS[part.key] ?? part.key} ${(part.normalized * 100).toFixed(1)}`).join(", ")}.
        </>
    );
}

/** One model: the spec sheet, the benchmarks by who reported them, the mentions, and the sources every value cites. */
export default async function ModelPage(props: { params: Promise<{ id: string }> })
{
    const { id } = await props.params;
    const models = readModels();
    const model = models.find((entry) => entry.id === id);

    if (!model)
    {
        notFound();
    }

    const refs = (field: string) => footnotes(model.sources, field);
    const mentions = readMentions(models).get(model.id) ?? [];
    const base = models.find((entry) => entry.id === model.variant_of);
    const variants = models.filter((entry) => entry.variant_of === model.id);
    const placed = readBoards(models).flatMap((board) =>
    {
        const row = board.rows.find((entry) => entry.id === model.id);

        return row ? [{ board, row }] : [];
    });
    const measured = [
        ...model.benchmarks.filter((entry) => entry.reported_by === "independent"),
        ...placed.filter(({ board }) => board.key !== "combined").flatMap(({ board, row }) => row.runs.map((run) => runAsBenchmark(run, board))),
    ];
    const statusDate = model.sources.filter((source) => source.supports.includes("status")).map((source) => source.date).sort().at(-1);

    return (
        <article>
            <header>
                <div className={`${primitives.grid} ${bands.meta} ${styles.articleDateline}`}>
                    <p className={`${bands.metaLabel} ${bands.kicker}`}>
                        <Link className={styles.kickerLink} href="/models/">Models</Link>
                    </p>
                    <p className={bands.metaLabel}>{MAKER_NAMES[model.maker] ?? model.maker}</p>
                    <p className={`${bands.metaLabel} ${bands.metaRight}`}>
                        <span className={styles.modelStatus} data-status={model.status}>{statusLabel(model.status)}</span>
                        {statusDate && <> · as of {statusDate.length === 10 ? formatDay(statusDate) : statusDate}</>}
                    </p>
                </div>

                <h1 className={primitives.headline}>{model.name}</h1>
                <hr className={bands.headerRule} />
            </header>

            <section className={`${primitives.grid} ${styles.specSection}`}>
                <Label>Specification</Label>
                <dl className={styles.specList}>
                    <Spec label="Status" refs={refs("status")} value={statusLabel(model.status)} />
                    <Spec label="Announced" refs={refs("announced")} value={formatDay(model.announced)} />
                    <Spec label="Released" refs={refs("released")} value={formatDay(model.released)} />
                    <Spec label="Open weights" refs={refs("open_weights")} value={formatFlag(model.open_weights)} />
                    <Spec label="Context" refs={refs("context")} value={formatTokens(model.context)} />
                    <Spec label="Max output" refs={refs("max_output")} value={formatTokens(model.max_output)} />
                    <Spec label="Modalities" refs={refs("modalities")} value={modalities(model)} />
                    <Spec label="Tool use" refs={refs("tool_use")} value={formatFlag(model.tool_use)} />
                    <Spec label="Price" refs={refs("pricing")}>
                        <Value>{formatPrice(price(model, "in"))}</Value> in · <Value>{formatPrice(price(model, "out"))}</Value> out · <Value>{formatPrice(price(model, "cached"))}</Value> cached
                    </Spec>
                    {base && <Spec label="Variant of"><Link href={`/models/${base.id}/`}>{base.name}</Link></Spec>}
                    {variants.length > 0 && (
                        <Spec label="Variants">
                            {variants.map((variant, index) => (
                                <span key={variant.id}>{index > 0 && ", "}<Link href={`/models/${variant.id}/`}>{variant.name}</Link></span>
                            ))}
                        </Spec>
                    )}
                    {readerAliases(model).length > 0 && <Spec label="Also called" value={readerAliases(model).join(" · ")} />}
                </dl>
            </section>

            <section className={`${primitives.grid} ${styles.specSection}`}>
                <Label>Benchmarks</Label>
                <div>
                    <Benchmarks entries={model.benchmarks.filter((entry) => entry.reported_by === "vendor")} title="Reported by the maker" />
                    <Benchmarks entries={measured} title="Measured independently" />
                    {placed.length > 0 && (
                        <ul className={styles.rankList}>
                            {placed.map(({ board, row }) => <li key={board.key}><Placing board={board} row={row} /></li>)}
                        </ul>
                    )}
                </div>
            </section>

            <section className={`${primitives.grid} ${styles.specSection}`}>
                <Label>In the bulletin</Label>
                {mentions.length === 0
                    ? <p className={styles.benchmarkEmpty}>Not yet named in a &ldquo;Models on the move&rdquo; table.</p>
                    : (
                        <dl className={styles.mentionList}>
                            {byMonth(mentions).map(([month, days]) => (
                                <div className={styles.mentionMonth} key={month}>
                                    <dt className={bands.metaLabel}>{month}</dt>
                                    <dd>
                                        {days.map((mention, index) => (
                                            <span key={mention.date}>{index > 0 && " "}<Link href={mention.route}>{Number(mention.date.slice(8))}</Link></span>
                                        ))}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    )}
            </section>

            <footer className={bands.footer}>
                <section className={`${primitives.grid} ${styles.sources}`}>
                    <Label>Sources</Label>
                    <ol className={styles.sourceList}>
                        {model.sources.map((source, index) => (
                            <li className={styles.source} id={`source-${index + 1}`} key={`${source.url}-${index}`}>
                                <span className={styles.sourceTitle}>
                                    <SourceTitle source={source} />
                                    {source.note && <span className={styles.sourceNote}>{source.note}</span>}
                                </span>
                                <span className={styles.sourcePublisher}>{source.publisher} · {source.kind}</span>
                                <span className={styles.sourceDate}>{source.date}</span>
                            </li>
                        ))}
                    </ol>
                </section>
            </footer>
        </article>
    );
}
