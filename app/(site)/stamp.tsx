import styles from "../furniture.module.css";
import { splitBulletinDate } from "./bulletin-list";

/**
 * A bulletin's date as a calendar block: day, weekday, month, year, one per line.
 *
 * Its own file because the front page and the archive both list bulletins, and two copies
 * of four spans is how the two listings would start to drift apart.
 */
export function Stamp({ date }: { date: string })
{
    const { day, weekday, month, year } = splitBulletinDate(date);

    return (
        <time className={styles.stamp} dateTime={date}>
            <span className={styles.stampLead}>
                <span className={styles.stampDay}>{day}</span>
                <span className={styles.stampWeekday}>{weekday}</span>
            </span>
            <span className={styles.stampTail}>
                <span className={styles.stampMonth}>{month}</span>
                <span className={styles.stampYear}>{year}</span>
            </span>
        </time>
    );
}
