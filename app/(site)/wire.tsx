import Link from "next/link";

import bands from "../../theme/swiss/bands.module.css";
import { hostOf } from "./bulletin-list";
import deck from "./deck.module.css";
import styles from "./wire.module.css";
import type { WireUpdate } from "./wire-source";

/** What the wire band needs: the day, its updates, and a name for every story they move. */
export type WireBandProps = {
    date: string;
    updates: WireUpdate[];
    /** A story's short name by id: its title, else its latest card headline. */
    names: Map<string, string>;
};

/**
 * The day's wire under its deck: what moved after the morning edition went out.
 *
 * Newest update first, because a reader who comes back in the evening wants the last word
 * first, and each item is a story's name, one line of fact and its source. The name opens the
 * story page, where the item is one more beat on the timeline. There is no seen state: an
 * update is two or three lines, read in the time it takes to decide whether to.
 *
 * `#wire` is the band's anchor: the deck's header and a story page link to it.
 */
export function WireBand({ date, names, updates }: WireBandProps)
{
    if (updates.length === 0)
    {
        return null;
    }

    const zone = zoneOf(date);

    return (
        <section aria-labelledby="wire-heading" className={styles.wire} id="wire">
            <header className={styles.head}>
                <p className={`${bands.metaLabel} ${bands.kicker}`}>Wire</p>
                <h2 className={styles.title} id="wire-heading">Since this morning</h2>
                <p className={`${bands.metaLabel} ${styles.note}`}>{`${updates.length === 1 ? "One update" : `${updates.length} updates`} · times ${zone}`}</p>
            </header>

            <ol className={styles.updates}>
                {[...updates].reverse().map((update) => (
                    <li className={styles.update} key={update.time}>
                        <p className={styles.time}><time dateTime={`${date}T${update.time}`}>{update.time}</time></p>
                        <ul className={styles.items}>
                            {update.items.map((item) => (
                                <li className={styles.item} key={item.story}>
                                    <p className={deck.kicker}>
                                        <span className={`${deck.chip} ${item.status === "escalating" ? deck.chipMoving : ""}`}>{item.status === "new" ? "New" : "Developing"}</span>
                                    </p>
                                    <h3 className={styles.itemHead}>
                                        <Link href={`/stories/${item.story}/`}>{names.get(item.story) ?? item.title ?? item.story}</Link>
                                    </h3>
                                    <p className={styles.line}>{item.line}</p>
                                    <p className={styles.foot}>
                                        <a href={item.url}>{`${hostOf(item.url) ?? "Source"} ↗`}</a>
                                        <Link href={`/stories/${item.story}/`}>Story ›</Link>
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ol>
        </section>
    );
}

/** The deck header's pointer to the band: "Wire · updated 18:05". */
export function WireNote({ updates }: { updates: WireUpdate[] })
{
    const latest = updates.at(-1);

    return latest ? <p className={`${bands.metaLabel} ${styles.pointer}`}><a href="#wire">{`Wire · updated ${latest.time} ↓`}</a></p> : null;
}

/** The time zone the wire's times are in, as that day spells it: CET or CEST. */
function zoneOf(date: string)
{
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", timeZoneName: "short" }).formatToParts(new Date(`${date}T12:00:00Z`));
    const name = parts.find((part) => part.type === "timeZoneName")?.value ?? "";

    return name === "GMT+1" ? "CET" : name === "GMT+2" ? "CEST" : name || "Berlin";
}
