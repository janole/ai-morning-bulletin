import type { Model, ModelSource } from "./model-source";

/** What a reader sees for a field the registry has not sourced. */
export const NOT_SOURCED = "—";

const STATUS_LABELS: Record<Model["status"], string> = {
    announced: "Announced",
    preview: "Preview",
    ga: "Available",
    gated: "Gated",
    deprecated: "Deprecated",
    unknown: NOT_SOURCED,
};

/** The status badge's text. `ga` reads as "Available" because a badge is not a place for jargon. */
export function statusLabel(status: Model["status"]): string
{
    return STATUS_LABELS[status] ?? NOT_SOURCED;
}

// Spelled out rather than `toLocaleDateString`, whose en-GB short month is "Sept" beside "Jul".
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** A field date as `28 Sep 2026`; `none` stays a word and `unknown` becomes the dash. */
export function formatDay(value: string): string
{
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value))
    {
        return value === "none" ? "none" : NOT_SOURCED;
    }

    const [year, month, day] = value.split("-");

    return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
}

/** Tokens in full, for the spec sheet: `1,048,576`. */
export function formatTokens(value: number | string): string
{
    return typeof value === "number" ? value.toLocaleString("en-GB") : value === "none" ? "none" : NOT_SOURCED;
}

/**
 * Tokens in short, for the index column: `1M`, `128K`, `1.5M`.
 *
 * Makers publish limits in two systems: 1,048,576 is 2^20 and OpenAI's 1,050,000 is a round
 * decimal, and both are what their makers call "1M". So the short form truncates to one
 * decimal rather than rounding, which keeps the column honest about what a reader would
 * compare ("1M" beside "1M", not "1.05M" beside "1M") without ever overstating a limit.
 * A binary figure below a million is shortened in binary units, so 262,144 is "256K".
 * The spec sheet prints every limit in full.
 */
export function formatTokensShort(value: number | string): string
{
    if (typeof value !== "number")
    {
        return formatTokens(value);
    }

    if (value < 1048576 && value % 1000 !== 0 && value % 1024 === 0)
    {
        return `${value / 1024}K`;
    }

    if (value % 1048576 === 0)
    {
        return `${value / 1048576}M`;
    }

    const [unit, suffix] = value >= 1e6 ? [1e6, "M"] : value >= 1e3 ? [1e3, "K"] : [1, ""];

    return `${Math.trunc(value / unit * 10) / 10}${suffix}`;
}

/** A list price in US dollars per million tokens, as published: `$2`, `$0.15`, `$0.959`. */
export function formatPrice(value: number | string): string
{
    return typeof value === "number" ? `$${value.toLocaleString("en-US", { maximumFractionDigits: 3, minimumFractionDigits: value % 1 === 0 ? 0 : 2 })}` : value === "none" ? "none" : NOT_SOURCED;
}

/** One of a model's three prices, whether `pricing` is a mapping or one word for all three. */
export function price(model: Model, key: "in" | "out" | "cached"): number | string
{
    return typeof model.pricing === "string" ? model.pricing : model.pricing[key];
}

/** `true` / `false` / `unknown` as a reader word. */
export function formatFlag(value: boolean | string): string
{
    return value === true ? "Yes" : value === false ? "No" : NOT_SOURCED;
}

/** The 1-based numbers of the sources whose `supports` names a field: the footnotes beside its value. */
export function footnotes(sources: ModelSource[], field: string): number[]
{
    return sources.flatMap((source, index) => source.supports.includes(field) ? [index + 1] : []);
}
