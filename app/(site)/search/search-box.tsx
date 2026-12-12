"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./search.module.css";

type PagefindResult = { data: () => Promise<{ url: string; excerpt: string; meta: { title?: string } }> };
type Pagefind = { debouncedSearch: (query: string) => Promise<{ results: PagefindResult[] } | null> };
type Hit = { url: string; title: string; excerpt: string };

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const MAX_HITS = 20;

/**
 * The site search: an input over the Pagefind index `postbuild` writes to `out/_pagefind`.
 *
 * The index only exists in a built export, so in `next dev` the import fails and the box
 * says so. Pagefind's own URLs already carry the base path, because it indexes the
 * exported files where they sit. The excerpt is Pagefind's HTML, with `<mark>` around the
 * matches and the page text escaped.
 */
export function SearchBox()
{
    const pagefind = useRef<Pagefind | undefined>(undefined);
    const [query, setQuery] = useState("");
    const [hits, setHits] = useState<Hit[]>([]);
    const [error, setError] = useState<string>();

    useEffect(() =>
    {
        let cancelled = false;

        async function run()
        {
            if (!query.trim())
            {
                setHits([]);
                return;
            }

            try
            {
                pagefind.current ??= await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ `${BASE_PATH}/_pagefind/pagefind.js`) as Pagefind;
            }
            catch
            {
                setError("Search works on the built site only: the index is written after the build.");
                return;
            }

            const response = await pagefind.current.debouncedSearch(query);

            if (!response || cancelled)
            {
                return;
            }

            const data = await Promise.all(response.results.slice(0, MAX_HITS).map((result) => result.data()));

            if (!cancelled)
            {
                setHits(data.map((entry) => ({ url: entry.url, title: entry.meta.title ?? entry.url, excerpt: entry.excerpt })));
            }
        }

        void run();

        return () =>
        {
            cancelled = true;
        };
    }, [query]);

    return (
        <div className={styles.search}>
            <input
                aria-label="Search the bulletins"
                autoFocus
                className={styles.input}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the bulletins…"
                type="search"
                value={query}
            />
            {error && <p className={styles.note}>{error}</p>}
            {!error && query.trim() && hits.length === 0 && <p className={styles.note}>No results yet.</p>}
            <ol className={styles.hits}>
                {hits.map((hit) => (
                    <li key={hit.url}>
                        <a className={styles.hit} href={hit.url}>
                            <span className={styles.hitTitle}>{hit.title}</span>
                            <span className={styles.hitExcerpt} dangerouslySetInnerHTML={{ __html: hit.excerpt }} />
                        </a>
                    </li>
                ))}
            </ol>
        </div>
    );
}
