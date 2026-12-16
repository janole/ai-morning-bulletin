import type { FeedEntry } from "../feed-entries";

/** Escape text for an XML element or a double-quoted attribute. */
export function escapeXml(text: string): string
{
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        // Characters XML 1.0 forbids outright; a stray one makes the whole feed unreadable.
        // eslint-disable-next-line no-control-regex
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
}

/**
 * An edition carries only a date, so it is stamped at midnight UTC: Atom requires a full
 * timestamp, and a fixed one keeps `updated` from moving on every rebuild.
 */
function timestamp(date: string): string
{
    return `${date}T00:00:00Z`;
}

/** What the feed says about itself. */
export type AtomFeed = {
    title: string;
    subtitle: string;
    author: string;
    /** The site's home page; also the feed's id. */
    homeUrl: string;
    /** This feed's own URL, for `rel="self"`. */
    selfUrl: string;
    entries: FeedEntry[];
};

/** An Atom 1.0 document. Summaries only: an edition has no HTML rendering outside the page build. */
export function atomFeed(feed: AtomFeed): string
{
    const updated = feed.entries[0]?.date ?? "1970-01-01";

    const entries = feed.entries.map((entry) => [
        "  <entry>",
        `    <id>${escapeXml(entry.url)}</id>`,
        `    <title>${escapeXml(entry.title)}</title>`,
        `    <updated>${timestamp(entry.date)}</updated>`,
        `    <link rel="alternate" type="text/html" href="${escapeXml(entry.url)}"/>`,
        `    <link rel="alternate" type="text/markdown" href="${escapeXml(entry.markdownUrl)}"/>`,
        `    <category term="${entry.kind}"/>`,
        entry.summary ? `    <summary>${escapeXml(entry.summary.trim())}</summary>` : undefined,
        "  </entry>",
    ].filter(Boolean).join("\n"));

    return [
        "<?xml version=\"1.0\" encoding=\"utf-8\"?>",
        "<feed xmlns=\"http://www.w3.org/2005/Atom\">",
        `  <id>${escapeXml(feed.homeUrl)}</id>`,
        `  <title>${escapeXml(feed.title)}</title>`,
        `  <subtitle>${escapeXml(feed.subtitle)}</subtitle>`,
        `  <updated>${timestamp(updated)}</updated>`,
        `  <author><name>${escapeXml(feed.author)}</name></author>`,
        `  <link rel="self" type="application/atom+xml" href="${escapeXml(feed.selfUrl)}"/>`,
        `  <link rel="alternate" type="text/html" href="${escapeXml(feed.homeUrl)}"/>`,
        ...entries,
        "</feed>",
        "",
    ].join("\n");
}
