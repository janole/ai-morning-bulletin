"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useState, useSyncExternalStore } from "react";

import { findTopic, StoryArt } from "../story-art";
import { facetCounts, type FindFilter, isFiltered, matches, NO_FILTER, readFilter, tagFacetCounts, writeFilter } from "./find-filter";
import { findKey, findLooks } from "./find-look";
import styles from "./finds.module.css";

/** One find as the directory prints it: the edition's entry, filed and dated. */
export type DirectoryFind = {
    id: string;
    kind: "post" | "repo" | "tool";
    title: string;
    line: string;
    url: string;
    host?: string;
    release?: string;
    category?: string;
    tags: string[];
    date: string;
    /** "12 Dec", the rail's link back to the edition. */
    dateLabel: string;
    /** "December 2026", the section a find is listed under. */
    month: string;
    route: string;
};

/** What the directory needs besides the finds: the shelves to offer. */
export type FindsDirectoryProps = {
    finds: DirectoryFind[];
    categories: { id: string; label: string }[];
};

/** The kinds as a reader acts on them, which is what the row of buttons offers. */
const KINDS = [
    { id: "post", label: "Read", noun: "Post" },
    { id: "repo", label: "Clone", noun: "Repo" },
    { id: "tool", label: "Try", noun: "Tool" },
] as const;

const KIND_NOUNS: Record<string, string> = Object.fromEntries(KINDS.map((kind) => [kind.id, kind.noun]));

/** How many subjects show before "More subjects"; the rest are one tap away. */
const TAGS_SHOWN = 14;

/**
 * `/finds/` as a directory: shelves, kinds, subjects and a search box over every find.
 *
 * Progressive enhancement over a list that works without it. Every find is server-rendered,
 * newest month first, and the controls stay hidden until this has hydrated, because without
 * JavaScript a button that filters nothing is a broken promise. The filter lives in the
 * query string (`?c=agents&t=mcp`), so a filtered view can be linked to and survives Back.
 *
 * Unfiltered, the newest find leads as the deck's lead card does, inverted and two columns
 * wide; filtered, every card weighs the same, because the order is no longer the news.
 */
export function FindsDirectory({ categories, finds }: FindsDirectoryProps)
{
    // True once hydrated, false in the server render: the controls show only when they work.
    const ready = useSyncExternalStore(subscribeNothing, () => true, () => false);
    const [filter, setFilter] = useState<FindFilter>(NO_FILTER);
    // The URL is written back only after it has been read, or the first pass would erase it.
    const [loaded, setLoaded] = useState(false);
    const [allTags, setAllTags] = useState(false);
    // Typing stays responsive while the grid catches up a beat later.
    const query = useDeferredValue(filter.q);
    const applied = useMemo(() => ({ ...filter, q: query }), [filter, query]);

    useEffect(() =>
    {
        const read = () =>
        {
            setFilter(readFilter(window.location.search));
            setLoaded(true);
        };

        read();
        window.addEventListener("popstate", read);

        return () => window.removeEventListener("popstate", read);
    }, []);

    useEffect(() =>
    {
        if (!loaded)
        {
            return;
        }

        const next = `${window.location.pathname}${writeFilter(applied)}${window.location.hash}`;

        if (next !== `${window.location.pathname}${window.location.search}${window.location.hash}`)
        {
            window.history.replaceState(window.history.state, "", next);
        }
    }, [applied, loaded]);

    const shown = useMemo(() => finds.filter((find) => matches(find, applied)), [finds, applied]);
    const byCategory = useMemo(() => facetCounts(finds, applied, "category"), [finds, applied]);
    const byKind = useMemo(() => facetCounts(finds, applied, "kind"), [finds, applied]);
    const months = useMemo(() => groupByMonth(shown), [shown]);
    const tags = useMemo(() => tagFacetCounts(finds, applied), [finds, applied]);
    const labels = useMemo(() => new Map(categories.map((category) => [category.id, category.label])), [categories]);
    const leads = !isFiltered(applied);
    const looks = useMemo(() => findLooks(months.map(([, entries]) => entries), leads), [months, leads]);

    const update = (change: Partial<FindFilter>) => setFilter((current) => ({ ...current, ...change }));
    const toggle = (key: "category" | "kind" | "tag", value: string) => setFilter((current) => ({ ...current, [key]: current[key] === value ? undefined : value }));
    // The picked subject leads the row, so it is in view to be cleared even where the row
    // scrolls sideways, and whether or not it is among the most used.
    const picked = tags.find(([tag]) => tag === filter.tag) ?? (filter.tag ? [filter.tag, 0] as [string, number] : undefined);
    const rest = tags.filter(([tag]) => tag !== filter.tag);
    const subjects = [...(picked ? [picked] : []), ...(allTags ? rest : rest.slice(0, TAGS_SHOWN))];
    const sumOf = (counts: Map<string, number>) => [...counts.values()].reduce((sum, count) => sum + count, 0);

    return (
        <>
            <div className={styles.controls} hidden={!ready}>
                <label className={styles.search}>
                    <span className={styles.visuallyHidden}>Search the finds</span>
                    <input
                        className={styles.searchInput}
                        onChange={(event) => update({ q: event.target.value })}
                        placeholder="Search titles, subjects, sites"
                        type="search"
                        value={filter.q}
                    />
                </label>

                <div aria-label="Shelf" className={styles.shelves} role="group">
                    <button aria-pressed={!filter.category} className={styles.shelf} onClick={() => update({ category: undefined })} type="button">
                        <span className={styles.shelfCount}>{sumOf(byCategory)}</span>
                        <span className={styles.shelfLabel}>Everything</span>
                    </button>
                    {categories.map((category) => (
                        <button
                            aria-pressed={filter.category === category.id}
                            className={styles.shelf}
                            data-topic={findTopic(category.id)}
                            disabled={!byCategory.get(category.id) && filter.category !== category.id}
                            key={category.id}
                            onClick={() => toggle("category", category.id)}
                            type="button"
                        >
                            <span className={styles.shelfCount}>{byCategory.get(category.id) ?? 0}</span>
                            <span className={styles.shelfLabel}>{category.label}</span>
                        </button>
                    ))}
                </div>

                <div className={styles.filterRow}>
                    <div aria-label="Kind" className={styles.kinds} role="group">
                        <button aria-pressed={!filter.kind} className={styles.kind} onClick={() => update({ kind: undefined })} type="button">All</button>
                        {KINDS.map((kind) => (
                            <button aria-pressed={filter.kind === kind.id} className={styles.kind} key={kind.id} onClick={() => toggle("kind", kind.id)} type="button">
                                {kind.label} <span className={styles.kindCount}>{byKind.get(kind.id) ?? 0}</span>
                            </button>
                        ))}
                    </div>

                    <div aria-label="Subject" className={`${styles.subjects} ${allTags ? styles.subjectsOpen : ""}`} role="group">
                        {subjects.map(([tag, count]) => (
                            <button aria-pressed={filter.tag === tag} className={styles.subject} key={tag} onClick={() => toggle("tag", tag)} type="button">
                                #{tag}{count > 0 && <span className={styles.subjectCount}>{count}</span>}
                            </button>
                        ))}
                        {rest.length > TAGS_SHOWN && (
                            <button aria-expanded={allTags} className={styles.moreSubjects} onClick={() => setAllTags(!allTags)} type="button">
                                {allTags ? "Fewer subjects" : `All ${rest.length + (picked ? 1 : 0)} subjects`}
                            </button>
                        )}
                    </div>
                </div>

                <p aria-live="polite" className={styles.status}>
                    <span>{isFiltered(applied) ? `${shown.length} of ${finds.length} finds` : `${finds.length} finds, newest first`}</span>
                    {isFiltered(filter) && <button className={styles.clear} onClick={() => setFilter(NO_FILTER)} type="button">Clear filters</button>}
                </p>
            </div>

            {shown.length === 0
                ? (
                    <div className={styles.empty}>
                        <p className={styles.emptyHeadline}>Nothing on that shelf.</p>
                        <button className={styles.clear} onClick={() => setFilter(NO_FILTER)} type="button">Clear filters</button>
                    </div>
                )
                : months.map(([month, entries]) => (
                    <section className={styles.month} data-topic={findTopic(entries[0]?.category)} key={month}>
                        <h2 className={styles.monthHeading}>
                            {month}
                            <span className={styles.monthCount}>{entries.length}</span>
                        </h2>
                        <ol className={styles.grid}>
                            {entries.map((find) =>
                            {
                                const { motif, role, tone } = looks.get(find) ?? {};
                                const topic = findTopic(find.category);
                                const key = findKey(find);

                                return (
                                    <li className={`${styles.card} ${role ? styles[role] : ""}`} data-find="" data-tone={tone} data-topic={topic} key={key}>
                                        <p className={styles.kicker}>
                                            {find.category && <span className={styles.category}>{labels.get(find.category) ?? find.category}</span>}
                                            <span className={styles.chip}>{KIND_NOUNS[find.kind]}{find.release ? ` ${find.release}` : ""}</span>
                                        </p>
                                        <h3 className={styles.title}>
                                            {/* Stretched over the card, as on the deck: the card is one
                                            target, and the tags and the edition link sit above it. */}
                                            <a className={styles.open} href={find.url}>{find.title}</a>
                                        </h3>
                                        <p className={styles.line}>{find.line}</p>
                                        {find.tags.length > 0 && (
                                            <p className={styles.tags}>
                                                {/* Plain labels until the filter can act on a press. */}
                                                {find.tags.map((tag) => ready
                                                    ? <button aria-pressed={filter.tag === tag} className={styles.tag} key={tag} onClick={() => toggle("tag", tag)} type="button">#{tag}</button>
                                                    : <span className={styles.tag} key={tag}>#{tag}</span>)}
                                            </p>
                                        )}
                                        <p className={styles.foot}>
                                            <span className={styles.host}>{find.host ? `${find.host} ↗` : "Open ↗"}</span>
                                            <Link className={styles.edition} href={find.route}>{find.dateLabel}</Link>
                                        </p>
                                        {motif !== undefined && <StoryArt className={styles.art} disc={role === "lead"} id={key} motif={motif} topic={topic} />}
                                    </li>
                                );
                            })}
                        </ol>
                    </section>
                ))}
        </>
    );
}

/** `useSyncExternalStore` needs a subscription; whether the page has hydrated never changes. */
function subscribeNothing(): () => void
{
    return () => undefined;
}

/** The finds in month sections, in the order they arrive (newest first). */
function groupByMonth(finds: DirectoryFind[]): [string, DirectoryFind[]][]
{
    const months = new Map<string, DirectoryFind[]>();

    for (const find of finds)
    {
        months.set(find.month, [...(months.get(find.month) ?? []), find]);
    }

    return [...months];
}
