import Link from "next/link";

import { StoryArt } from "../story-art";
import styles from "./year.module.css";
import { readYear } from "./year-source";

/** The front page's link to `/2026/`, a poster in the page's own colours; `linksToYear` says for how long. */
export async function YearLink()
{
    const { editions, months, stories } = await readYear();

    return (
        <aside className={styles.poster} data-look="new">
            <div data-topic="story">
                <Link className={styles.posterLink} href="/2026/">
                    <span className={styles.posterText}>
                        <b>The year in AI</b>
                        <span>{`2026 in ${editions} editions and ${stories} stories ›`}</span>
                    </span>
                    <span className={styles.posterArt}>
                        {months.map(({ date, motif, tone, topic }) => <span data-tone={tone} data-topic={topic} key={date}><StoryArt className={styles.drawing} id={date} motif={motif} topic={topic} /></span>)}
                    </span>
                </Link>
            </div>
        </aside>
    );
}
