import type { Metadata } from "next";
import Link from "next/link";

import { site } from "../../../site.config";
import bands from "../../../theme/swiss/bands.module.css";
import primitives from "../../../theme/swiss/primitives.module.css";
import styles from "../../furniture.module.css";
import { listBulletins } from "../bulletin-list";
import { Stamp } from "../stamp";

/* Bare, not `Archive — <site>`: the layout's title template adds the site name for the
   browser, and Nextra labels this route's sidebar entry with whatever is written here. */
export const metadata: Metadata = {
    title: "Archive",
    description: `Every edition of ${site.name}, newest first.`,
};

/**
 * The complete run of bulletins, newest first.
 *
 * DELIBERATELY UNPAGED. Seventy-two rows is a long page and a short archive, and one page
 * is the version a reader can search with their own browser, link to a position in, and
 * read offline — none of which survives being cut into four. Revisit when the run is long
 * enough that the HTML weight is the argument rather than the scroll.
 *
 * NO HERO. The front page leads with the newest edition because a front page leads with
 * something; an archive's job is the opposite, and a lead here would only be row one
 * printed twice.
 *
 * The rows are the front page's bulletin column with the summary moved into a third track
 * instead of under the headline — same stamp, same headline, the width spent on the text
 * rather than on a longer line. Not indexed by Pagefind: a page carrying every headline on
 * the site would match every query and bury the bulletin that actually says it.
 */
export default async function ArchivePage()
{
    const bulletins = await listBulletins();

    return (
        <>
            <header className={styles.indexPage}>
                <div className={`${primitives.grid} ${bands.meta}`}>
                    <p className={`${bands.metaLabel} ${bands.kicker}`}>Every morning</p>
                    <p className={bands.metaLabel}>Machine-written</p>
                    <p className={`${bands.metaLabel} ${bands.metaRight} ${styles.metaEditions}`}>{bulletins.length} editions</p>
                </div>

                {/* No `headerRule` under the hed, unlike a model's page: the listing
                    brings its own 2px top border, and the two land a hundred pixels apart
                    with nothing between them. One rule, doing both jobs. */}
                <h1 className={primitives.title}>Archive</h1>
                <p className={`${bands.metaLabel} ${styles.yearLink}`}><Link href="/2026/">The year in AI: 2026 ›</Link></p>
            </header>

            <section className={styles.indexSection}>
                <ol className={styles.archiveList}>
                    {bulletins.map((bulletin) => (
                        <li key={bulletin.route}>
                            <Link className={styles.indexRow} href={bulletin.route}>
                                <Stamp date={bulletin.date} />
                                <span className={styles.indexHeadline}>{bulletin.headline}</span>
                                {bulletin.summary && <span className={styles.indexSummary}>{bulletin.summary}</span>}
                            </Link>
                        </li>
                    ))}
                </ol>
            </section>
        </>
    );
}
