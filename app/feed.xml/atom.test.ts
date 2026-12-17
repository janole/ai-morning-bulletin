import { describe, expect, it } from "vitest";

import { feedEntries } from "../feed-entries";
import { atomFeed, escapeXml } from "./atom";

const SITE = "https://example.github.io/repo";

const bulletins = [
    { date: "2026-12-14", headline: "Monday", summary: "Older." },
    { date: "2026-12-16", headline: "Wednesday", summary: "Newest." },
    { date: "2026-12-15", headline: "Tuesday" },
];

describe("feedEntries", () =>
{
    it("lists editions newest first", () =>
    {
        const entries = feedEntries(bulletins, SITE);

        expect(entries.map((entry) => entry.title)).toEqual(["Wednesday", "Tuesday", "Monday"]);
    });

    it("caps the editions", () =>
    {
        const entries = feedEntries(bulletins, SITE, 1);

        expect(entries.map((entry) => entry.title)).toEqual(["Wednesday"]);
    });

    it("builds absolute page and markdown URLs under the base path", () =>
    {
        const [edition] = feedEntries(bulletins, SITE, 1);

        expect(edition).toMatchObject({ url: `${SITE}/2026-12-16/`, markdownUrl: `${SITE}/bulletins/2026-12-16.md` });
    });
});

describe("escapeXml", () =>
{
    it("escapes markup characters and drops the control characters XML forbids", () =>
    {
        expect(escapeXml("Priced at <half & \"cheap\" >\u0007")).toBe("Priced at &lt;half &amp; &quot;cheap&quot; &gt;");
    });
});

describe("atomFeed", () =>
{
    const xml = atomFeed({
        title: "Site & Co",
        subtitle: "A digest.",
        author: "Site",
        homeUrl: `${SITE}/`,
        selfUrl: `${SITE}/feed.xml`,
        entries: feedEntries([{ date: "2026-12-16", headline: "R&D <now>", summary: "A & B < C" }], SITE),
    });

    it("escapes a teaser and a headline rather than emitting them raw", () =>
    {
        expect(xml).toContain("<title>R&amp;D &lt;now&gt;</title>");
        expect(xml).toContain("<summary>A &amp; B &lt; C</summary>");
        expect(xml).not.toMatch(/&(?!amp;|lt;|gt;|quot;)/);
    });

    it("stamps the feed with its newest entry and links both forms of each entry", () =>
    {
        expect(xml).toContain("<updated>2026-12-16T00:00:00Z</updated>");
        expect(xml).toContain(`<link rel="self" type="application/atom+xml" href="${SITE}/feed.xml"/>`);
        expect(xml).toContain(`<link rel="alternate" type="text/markdown" href="${SITE}/bulletins/2026-12-16.md"/>`);
    });
});
