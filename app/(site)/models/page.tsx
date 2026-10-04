import type { Metadata } from "next";
import Link from "next/link";

import bands from "../../../theme/swiss/bands.module.css";
import primitives from "../../../theme/swiss/primitives.module.css";
import styles from "../../furniture.module.css";
import { formatDay, formatFlag, formatPrice, formatTokensShort, NOT_SOURCED, price, statusLabel } from "../model-format";
import { MAKER_NAMES, type Model, readModels } from "../model-source";

/* Bare, for the same reason as the archive's: the layout's template adds the site name. */
export const metadata: Metadata = {
    title: "Models",
    description: "The models the bulletin tracks, with every specification sourced field by field.",
};

/**
 * Open weights as a switch rather than a word: a column of Yes and No reads as text to be
 * read, a column of switches as a state to be scanned. It is not a control, so it is a
 * plain span whose words are kept for screen readers; an unsourced value stays the dash.
 */
function WeightsSwitch({ value }: { value: Model["open_weights"] })
{
    if (typeof value !== "boolean")
    {
        return <span className={styles.notSourced}>{NOT_SOURCED}</span>;
    }

    return (
        <span className={styles.modelSwitch} data-on={value}>
            <span className={styles.visuallyHidden}>{formatFlag(value)}</span>
        </span>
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
                </p>

                <div className={styles.modelTableWrap}>
                    <table className={styles.modelTable}>
                        <thead className={bands.metaLabel}>
                            <tr>
                                <th scope="col">Model</th>
                                <th scope="col">Maker</th>
                                <th scope="col">Status</th>
                                <th scope="col">Released</th>
                                <th className={styles.numeric} scope="col">Context</th>
                                <th className={styles.numeric} scope="col">In</th>
                                <th className={styles.numeric} scope="col">Out</th>
                                <th scope="col">Open weights</th>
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
                                    <td><span className={styles.modelStatus} data-status={model.status}>{statusLabel(model.status)}</span></td>
                                    <td className={styles.tabular}>{formatDay(model.released)}</td>
                                    <td className={styles.numeric}>{formatTokensShort(model.context)}</td>
                                    <td className={styles.numeric}>{formatPrice(price(model, "in"))}</td>
                                    <td className={styles.numeric}>{formatPrice(price(model, "out"))}</td>
                                    <td><WeightsSwitch value={model.open_weights} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </>
    );
}
