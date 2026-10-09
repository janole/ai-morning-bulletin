import type { Metadata } from "next";
import Link from "next/link";

import { site } from "../../../site.config";
import bands from "../../../theme/swiss/bands.module.css";
import primitives from "../../../theme/swiss/primitives.module.css";
import styles from "../../furniture.module.css";
import { listFinds, splitBulletinDate } from "../bulletin-list";

/* Bare, for the reason the archive's is: Nextra labels this route's sidebar entry in every
   bulletin with whatever is written here, and the layout's template adds the site name. */
export const metadata: Metadata = {
    title: "Finds",
    description: `Posts worth reading and repos and tools worth trying, as ${site.name} found them.`,
};

const KIND_LABELS = { post: "Post", repo: "Repo", tool: "Tool" } as const;

/** The host a find lives on, so a reader knows where a click goes before making it. */
function hostOf(url: string)
{
    try
    {
        return new URL(url).hostname.replace(/^www\./, "");
    }
    catch
    {
        return undefined;
    }
}

/**
 * Every edition's 🔗 Finds, newest first: the one list on the site that is not news.
 *
 * A row is a find, not an edition, because a reader comes here for the thing and not for the
 * day. The day stays in the rail and links back to the edition that recommended it.
 *
 * THE TITLE IS THE LINK, NOT THE ROW. Every other listing makes its whole row one anchor;
 * here a row points two ways — out to the thing, back to the edition — and anchors cannot
 * nest. The outbound link is a hand-written `<a>`, so it carries no external-link arrow, the
 * same as an article's source list (see `docs/external-link-icon.md`): on a page where every
 * title leaves the site, an arrow on each would distinguish nothing.
 *
 * Unpaged, like the archive, for the archive's reasons.
 */
export default async function FindsPage()
{
    const finds = await listFinds();

    return (
        <>
            <header className={styles.indexPage}>
                <div className={`${primitives.grid} ${bands.meta}`}>
                    <p className={`${bands.metaLabel} ${bands.kicker}`}>Worth your time</p>
                    <p className={bands.metaLabel}>Posts, repos, tools</p>
                    <p className={`${bands.metaLabel} ${bands.metaRight}`}>{finds.length} finds</p>
                </div>

                <h1 className={primitives.title}>Finds</h1>
            </header>

            <section className={styles.indexSection}>
                {finds.length === 0
                    ? <p className={styles.findsEmpty}>Finds begin with the edition of 10 October 2026.</p>
                    : (
                        <ol className={styles.findList}>
                            {finds.map((find) =>
                            {
                                const { day, month, year } = splitBulletinDate(find.date);
                                const host = hostOf(find.url);

                                return (
                                    <li className={styles.findRow} key={`${find.date}-${find.id}`}>
                                        <span className={`${bands.metaLabel} ${styles.findRail}`}>
                                            <span>{KIND_LABELS[find.kind]}{find.release ? ` · ${find.release}` : ""}</span>
                                            <Link className={styles.metaLink} href={find.route}>{`${day} ${month} ${year}`}</Link>
                                        </span>
                                        <span>
                                            <a className={`${styles.indexHeadline} ${styles.findTitle}`} href={find.url}>{find.title}</a>
                                            {host && <span className={`${bands.metaLabel} ${styles.findHost}`}>{host}</span>}
                                            <span className={styles.findLine}>{find.line}</span>
                                        </span>
                                    </li>
                                );
                            })}
                        </ol>
                    )}
            </section>
        </>
    );
}
