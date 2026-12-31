import type { Metadata } from "next";

import { FIND_CATEGORIES } from "../../../scripts/find-facets.mjs";
import { site } from "../../../site.config";
import bands from "../../../theme/swiss/bands.module.css";
import { hostOf, listFinds, splitBulletinDate } from "../bulletin-list";
import { StoryLookSwitch } from "../story-look";
import styles from "./finds.module.css";
import { type DirectoryFind, FindsDirectory } from "./finds-directory";

/* Bare, for the reason the archive's is: the layout's template adds the site name. */
export const metadata: Metadata = {
    title: "Finds",
    description: `Posts worth reading and repos and tools worth trying, as ${site.name} found them.`,
};

/**
 * Every edition's 🔗 Finds as a directory: the one list on the site that is not news.
 *
 * A card is a find, not an edition, because a reader comes here for the thing and not for the
 * day. The day stays in the card's foot and links back to the edition that recommended it.
 * The card opens the thing itself, with no external-link arrow on the title (see
 * `docs/external-link-icon.md`): on a page where every card leaves the site, an arrow on
 * each would distinguish nothing. The host in the foot says where it goes.
 *
 * `StoryLookSwitch` offers a second design, one colour per shelf, while the site's look is being
 * decided (`docs/story-looks.md`).
 *
 * Shelves, kinds, subjects and search are `FindsDirectory`'s, over a list that is complete
 * without them. Unpaged, like the archive, for the archive's reasons.
 */
export default async function FindsPage()
{
    const finds = await listFinds();
    const first = finds.at(-1)?.date;
    const entries: DirectoryFind[] = finds.map((find) =>
    {
        const { day, month } = splitBulletinDate(find.date);

        return {
            id: find.id,
            kind: find.kind,
            title: find.title,
            line: find.line,
            url: find.url,
            host: hostOf(find.url),
            release: find.release,
            category: find.category,
            tags: find.tags,
            date: find.date,
            dateLabel: `${Number(day)} ${month}`,
            month: new Date(find.date).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }),
            route: find.route,
        };
    });

    return (
        <div className={styles.page}>
            <StoryLookSwitch />
            <header className={styles.top}>
                <p className={`${bands.metaLabel} ${bands.kicker}`}>Finds</p>
                <h1 className={styles.heading}>Worth your evening.</h1>
                <p className={styles.dek}>
                    {first
                        ? `${finds.length} posts to read, repos to clone and tools to try, picked one morning at a time since ${new Date(first).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}. None of it is news.`
                        : "Finds begin with the edition of 10 October 2026."}
                </p>
            </header>

            {finds.length > 0 && (
                <FindsDirectory
                    categories={FIND_CATEGORIES.map(({ id, label }) => ({ id, label }))}
                    finds={entries}
                />
            )}
        </div>
    );
}
