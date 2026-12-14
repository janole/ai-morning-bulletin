/** What `/finds/` is filtered by: a text query, one category, one kind and one tag, each optional. */
export type FindFilter = {
    q: string;
    category?: string;
    kind?: string;
    tag?: string;
};

/** The fields of a find the filter reads; the page's `Find` carries more. */
export type Filterable = {
    title: string;
    line: string;
    url: string;
    kind: string;
    category?: string;
    tags: string[];
};

/** No filter at all: every find shows. */
export const NO_FILTER: FindFilter = { q: "" };

/** The query-string keys, short because they are the shareable part of the URL. */
const PARAMS = { q: "q", category: "c", kind: "k", tag: "t" } as const;

/** Lower-cased words of a query; a find must contain every one of them somewhere. */
function words(query: string): string[]
{
    return query.toLowerCase().split(/\s+/).filter(Boolean);
}

/**
 * Whether a find passes the filter, skipping the facet named in `ignore`.
 *
 * `ignore` is what makes a facet's counts honest: the number beside a category is how many
 * finds that category would show with every *other* filter kept, which is the number a
 * reader is choosing between.
 */
export function matches(find: Filterable, filter: FindFilter, ignore?: "category" | "kind" | "tag"): boolean
{
    if (ignore !== "category" && filter.category && find.category !== filter.category)
    {
        return false;
    }

    if (ignore !== "kind" && filter.kind && find.kind !== filter.kind)
    {
        return false;
    }

    if (ignore !== "tag" && filter.tag && !find.tags.includes(filter.tag))
    {
        return false;
    }

    const needles = words(filter.q);

    if (needles.length === 0)
    {
        return true;
    }

    const haystack = [find.title, find.line, find.url, find.category ?? "", ...find.tags].join(" ").toLowerCase();

    return needles.every((needle) => haystack.includes(needle));
}

/** How many finds each value of a facet would show, with every other filter kept. */
export function facetCounts(finds: Filterable[], filter: FindFilter, facet: "category" | "kind"): Map<string, number>
{
    const counts = new Map<string, number>();

    for (const find of finds)
    {
        const value = find[facet];

        if (value && matches(find, filter, facet))
        {
            counts.set(value, (counts.get(value) ?? 0) + 1);
        }
    }

    return counts;
}

/** How many finds each tag would show with every other filter kept, most first, then by name. */
export function tagFacetCounts(finds: Filterable[], filter: FindFilter): [string, number][]
{
    const counts = new Map<string, number>();

    for (const find of finds)
    {
        if (matches(find, filter, "tag"))
        {
            for (const tag of find.tags)
            {
                counts.set(tag, (counts.get(tag) ?? 0) + 1);
            }
        }
    }

    return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

/** Whether any filter is set. */
export function isFiltered(filter: FindFilter): boolean
{
    return Boolean(filter.q.trim() || filter.category || filter.kind || filter.tag);
}

/** The filter a URL's query string holds; unknown values are kept and simply match nothing. */
export function readFilter(search: string): FindFilter
{
    const params = new URLSearchParams(search);

    return {
        q: params.get(PARAMS.q) ?? "",
        category: params.get(PARAMS.category) || undefined,
        kind: params.get(PARAMS.kind) || undefined,
        tag: params.get(PARAMS.tag) || undefined,
    };
}

/** The query string for a filter, empty for none, so a filtered view can be linked to. */
export function writeFilter(filter: FindFilter): string
{
    const params = new URLSearchParams();

    for (const key of ["q", "category", "kind", "tag"] as const)
    {
        const value = key === "q" ? filter.q.trim() : filter[key];

        if (value)
        {
            params.set(PARAMS[key], value);
        }
    }

    const query = params.toString();

    return query ? `?${query}` : "";
}
