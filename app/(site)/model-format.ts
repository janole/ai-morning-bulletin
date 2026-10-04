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
 * Tokens in short, for the index column: `1M`, `128K`, `1.05M`.
 *
 * Makers publish limits in two systems. 1,048,576 is 2^20, which every maker that ships it
 * calls "1M"; shortened in decimal it would print "1.05M" beside a decimal 1,000,000 and
 * suggest a difference that is not there. So a limit that is a binary figure is shortened in
 * binary units. A round decimal figure stays decimal even when it happens to divide by 1,024
 * (256,000 is 250 × 1,024, and is "256K"), and GPT-5.6 Sol's 1,050,000 keeps its digits.
 * The spec sheet prints every limit in full.
 */
export function formatTokensShort(value: number | string): string
{
    if (typeof value !== "number")
    {
        return formatTokens(value);
    }

    if (value % 1000 !== 0 && value % 1024 === 0)
    {
        return value % 1048576 === 0 ? `${value / 1048576}M` : `${value / 1024}K`;
    }

    return new Intl.NumberFormat("en", { maximumFractionDigits: 2, notation: "compact" }).format(value);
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
