/**
 * What a find is filed under: one `category` and a few `tags`, the facets `/finds/` filters on.
 *
 * Pure, so `doctor`, `pnpm run ledger` and the site share one list of categories and one
 * reading of the backfill.
 */

/**
 * The categories, in the order `/finds/` offers them. One per find: the shelf a reader would
 * look on first, not every one that applies. Tags carry the rest.
 */
export const FIND_CATEGORIES = [
    { id: "agents", label: "Agent tooling", blurb: "Harnesses, memory, orchestration and the MCP servers agents plug into." },
    { id: "local", label: "Local AI", blurb: "Models on your own laptop, phone, browser or microcontroller." },
    { id: "inference", label: "Inference & GPUs", blurb: "Serving engines, kernels, gateways and the hardware under them." },
    { id: "research", label: "Research & models", blurb: "Papers, open weights, benchmarks and experiments." },
    { id: "math", label: "Math & proofs", blurb: "Formal verification, Lean and AI doing mathematics." },
    { id: "security", label: "Security", blurb: "Agent sandboxes, scanners and cryptography." },
    { id: "learn", label: "Explainers", blurb: "Courses, primers and interactive walkthroughs." },
    { id: "essays", label: "Essays", blurb: "Arguments and practitioners' accounts." },
    { id: "apps", label: "Apps & tools", blurb: "Things to install and use, many of them built with AI." },
];

/** The category ids, for a membership test. */
export const FIND_CATEGORY_IDS = new Set(FIND_CATEGORIES.map((category) => category.id));

/**
 * Category and tags for the finds published before the fields existed, keyed by find id.
 *
 * Written once by an agent pass rather than edited into the editions, for the reason
 * `data/story-titles.json` is: a published edition is never changed, because that would
 * alter a live page and break the recompile check. An edition's own fields win over it.
 */
export const FIND_FACETS_FILE = "data/find-facets.json";

/** The first edition whose finds carry `category` and `tags` themselves. */
export const FIND_FACETS_SINCE = "2026-12-15";

/** The most tags a find carries: enough to cross-file it, few enough to stay a filter. */
export const MAX_FIND_TAGS = 4;

const TAG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * @typedef {object} FindFacets
 * @property {string} category one of `FIND_CATEGORIES`
 * @property {string[]} tags kebab-case, at most `MAX_FIND_TAGS`
 */

/** Whether a value is a well-formed facet pair, as both the edition and the backfill must hold it. */
export function isFindFacets(value)
{
    return Boolean(value)
        && FIND_CATEGORY_IDS.has(value.category)
        && Array.isArray(value.tags)
        && value.tags.length > 0
        && value.tags.length <= MAX_FIND_TAGS
        && value.tags.every((tag) => typeof tag === "string" && TAG.test(tag))
        && new Set(value.tags).size === value.tags.length;
}

/** Whether a string is a well-formed tag. */
export function isFindTag(tag)
{
    return typeof tag === "string" && TAG.test(tag);
}

/**
 * A find's facets: its own, when it carries a well-formed pair, else the backfill's.
 *
 * Undefined when neither holds one, so a reader can file it under nothing rather than
 * under a guess.
 *
 * @param {{ id?: unknown, category?: unknown, tags?: unknown }} find
 * @param {Record<string, FindFacets>} backfill
 * @returns {FindFacets | undefined}
 */
export function findFacets(find, backfill)
{
    const own = { category: find?.category, tags: find?.tags };

    if (isFindFacets(own))
    {
        return /** @type {FindFacets} */ (own);
    }

    const filed = typeof find?.id === "string" ? backfill[find.id] : undefined;

    return isFindFacets(filed) ? { category: filed.category, tags: [...filed.tags] } : undefined;
}

/**
 * Every tag in use with how many finds carry it, most used first, then by name.
 *
 * @param {Iterable<{ tags: string[] } | undefined>} facets
 * @returns {[string, number][]}
 */
export function tagCounts(facets)
{
    const counts = new Map();

    for (const entry of facets)
    {
        for (const tag of entry?.tags ?? [])
        {
            counts.set(tag, (counts.get(tag) ?? 0) + 1);
        }
    }

    return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
