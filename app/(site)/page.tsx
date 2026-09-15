import Link from "next/link";

import { site } from "../../site.config";
import { formatBulletinDate, listBulletins } from "./bulletin-list";
import styles from "./landing.module.css";

/**
 * Archive index for `/`.
 *
 * Deliberately plain: whether the front page is the latest bulletin or a paginated
 * archive is an open design question, and pagination and tag pages land separately.
 * A flat reverse-chronological list commits to neither and keeps every entry one
 * click away in the meantime.
 */
export default async function HomePage()
{
    const bulletins = await listBulletins();

    return (
        <main className={styles.page}>
            <header className={styles.hero}>
                <p className={styles.eyebrow}>Every morning · Machine-written</p>
                <h1 className={styles.title}>{site.name}</h1>
                <p className={styles.lead}>{site.description}</p>
                <p className={styles.heroLink}>
                    <Link href="/articles/">Read the articles →</Link>
                </p>
            </header>

            <section className={styles.section}>
                <h2 className={styles.sectionHeading}>
                    Archive <span className={styles.count}>{bulletins.length} editions</span>
                </h2>
                <ol className={styles.list}>
                    {bulletins.map((bulletin) => (
                        <li key={bulletin.route} className={styles.item}>
                            <time className={styles.date} dateTime={bulletin.date}>{formatBulletinDate(bulletin.date)}</time>
                            <Link href={bulletin.route} className={styles.headline}>{bulletin.headline}</Link>
                            {bulletin.description && <p className={styles.description}>{bulletin.description}</p>}
                        </li>
                    ))}
                </ol>
            </section>

            <footer className={styles.footer}>{site.footer}</footer>
        </main>
    );
}
