import fs from "node:fs";

import { describe, expect, it } from "vitest";

import { ADAPTERS, formatReport, loadSources, MAX_ITEMS, parseFeed, parseHours, parseSource, PER_SOURCE, readFeeds, selectItems, titleKey, urlKey } from "./feeds.mjs";

const NOW = Date.parse("2026-12-15T06:00:00Z");
const CUTOFF = NOW - 24 * 3_600_000;

const RSS = `<?xml version="1.0"?>
<rss version="2.0"><channel><title>Lab</title>
  <item>
    <title><![CDATA[Model 5 & friends]]></title>
    <link>https://lab.example/news/model-5</link>
    <pubDate>Tue, 15 Dec 2026 04:00:00 GMT</pubDate>
  </item>
  <item>
    <title>Old news &#8212; last week</title>
    <link>https://lab.example/news/old</link>
    <pubDate>Tue, 08 Dec 2026 04:00:00 GMT</pubDate>
  </item>
  <item>
    <title>No date</title>
    <link>https://lab.example/news/undated</link>
  </item>
</channel></rss>`;

const ATOM = `<?xml version="1.0"?>
<feed xmlns="http://www.w3.org/2005/Atom"><title>Office</title>
  <entry>
    <title type="html">Safety &amp;amp; security update</title>
    <link rel="self" href="https://office.example/self"/>
    <link rel="alternate" type="text/html" href="https://office.example/news/update"/>
    <updated>2026-12-14T20:00:00Z</updated>
  </entry>
</feed>`;

const source = (name: string, extra: object = {}) => ({ beat: "labs", kind: "rss", name, terms: "test", url: `https://${name}.example/feed`, ...extra });
const at = (iso: string) => ({ ms: Date.parse(iso) });
const entry = (title: string, url: string, iso: string) => ({ published: at(iso), title, url });

describe("parseFeed", () =>
{
    it("reads RSS items, unwrapping CDATA and decoding entities", () =>
    {
        const items = parseFeed(RSS);

        expect(items.map((item) => item.title)).toEqual(["Model 5 & friends", "Old news — last week", "No date"]);
        expect(items[0]).toEqual({ published: at("2026-12-15T04:00:00Z"), title: "Model 5 & friends", url: "https://lab.example/news/model-5" });
        expect(items[2]?.published).toBeNull();
    });

    it("reads Atom entries and takes the alternate link", () =>
    {
        expect(parseFeed(ATOM)).toEqual([{ published: at("2026-12-14T20:00:00Z"), title: "Safety & security update", url: "https://office.example/news/update" }]);
    });

    it("returns nothing for a page that is not a feed", () =>
    {
        expect(parseFeed("<html><body>Not found</body></html>")).toEqual([]);
    });
});

describe("api adapters", () =>
{
    it("reads GitHub releases, naming the repository and skipping drafts and prereleases", () =>
    {
        const releases = [
            { draft: false, html_url: "https://github.com/acme/tool/releases/tag/v2.0.0", name: "", prerelease: false, published_at: "2026-12-15T01:00:00Z", tag_name: "v2.0.0" },
            { draft: false, html_url: "https://github.com/acme/tool/releases/tag/b123", name: "b123", prerelease: true, published_at: "2026-12-15T02:00:00Z", tag_name: "b123" },
            { draft: true, html_url: "https://github.com/acme/tool/releases/tag/v3", name: "v3", prerelease: false, published_at: null, tag_name: "v3" },
        ];

        expect(ADAPTERS["github-releases"](releases)).toEqual([{ published: at("2026-12-15T01:00:00Z"), title: "acme/tool v2.0.0", url: "https://github.com/acme/tool/releases/tag/v2.0.0" }]);
    });

    it("reads Daily Papers most upvoted first, dated by the day they were listed", () =>
    {
        const papers = [
            { paper: { id: "2612.00001", submittedOnDailyAt: "2026-12-15T00:00:00.000Z", title: "Quiet", upvotes: 1 } },
            { paper: { id: "2612.00002", submittedOnDailyAt: "2026-12-15T00:00:00.000Z", title: "Loud", upvotes: 30 } },
        ];

        expect(ADAPTERS["huggingface-papers"](papers).map((item: { url: string }) => item.url)).toEqual(["https://huggingface.co/papers/2612.00002", "https://huggingface.co/papers/2612.00001"]);
    });

    it("keeps a Federal Register date as a date", () =>
    {
        const json = { results: [{ html_url: "https://www.federalregister.gov/documents/2026/12/14/x/ai-rule", publication_date: "2026-12-14", title: "Artificial Intelligence Rule" }] };

        expect(ADAPTERS["federal-register"](json)[0].published).toEqual({ date: "2026-12-14" });
    });

    it("links a Hugging Face model by its id and skips re-uploads of someone else's weights", () =>
    {
        const models = [
            { createdAt: "2026-12-15T03:00:00.000Z", id: "lab/Model-7B" },
            { createdAt: "2026-12-15T04:00:00.000Z", id: "unsloth/Model-7B-GGUF" },
            { createdAt: "2026-12-15T04:00:00.000Z", id: "lab/Model-7B-FP8" },
            { createdAt: "2026-12-15T04:00:00.000Z", id: "someone/Model-7B-Uncensored" },
        ];

        expect(ADAPTERS["huggingface-models"](models)).toEqual([{ published: at("2026-12-15T03:00:00.000Z"), title: "lab/Model-7B", url: "https://huggingface.co/lab/Model-7B" }]);
    });

    it("filters titles by a source's `match`", () =>
    {
        const press = `<rss><channel>
            <item><title>Commission fines platform under the AI Act</title><link>https://ec.example/a</link><pubDate>Tue, 15 Dec 2026 04:00:00 GMT</pubDate></item>
            <item><title>Statement on fisheries</title><link>https://ec.example/b</link><pubDate>Tue, 15 Dec 2026 04:00:00 GMT</pubDate></item>
        </channel></rss>`;

        expect(parseSource(source("ec", { match: "\\bAI\\b" }), press).map((item: { url: string }) => item.url)).toEqual(["https://ec.example/a"]);
    });
});

describe("dedup keys", () =>
{
    it("treats tracking parameters, www, a trailing slash and a fragment as the same page", () =>
    {
        expect(urlKey("https://www.Lab.example/news/x/?utm_source=rss#top")).toBe(urlKey("https://lab.example/news/x"));
        expect(urlKey("https://lab.example/news/x?id=2")).not.toBe(urlKey("https://lab.example/news/x?id=3"));
    });

    it("treats punctuation and case in a title as the same headline", () =>
    {
        expect(titleKey("Lyria 4: Evolving music generation")).toBe(titleKey("lyria 4 — evolving music generation"));
    });
});

describe("selectItems", () =>
{
    it("keeps only the window, newest first, and counts what it dropped", () =>
    {
        const { items, stats } = selectItems([{ items: parseFeed(RSS), source: source("lab") }], { cutoffMs: CUTOFF });

        expect(items.map((item) => item.title)).toEqual(["Model 5 & friends"]);
        expect(stats[0]).toMatchObject({ inWindow: 1, listed: 1, name: "lab", read: 3, undated: 1 });
    });

    it("gives a duplicate to the source listed first, by link or by title", () =>
    {
        const primary = { items: [entry("Lyria 4: Evolving music generation", "https://deepmind.example/lyria-4", "2026-12-15T01:00:00Z")], source: source("primary") };
        const aggregator = {
            items: [
                entry("Something else", "https://deepmind.example/lyria-4/?utm_medium=feed", "2026-12-15T02:00:00Z"),
                entry("Lyria 4 — evolving music generation", "https://aggregator.example/p1", "2026-12-15T02:00:00Z"),
                entry("Only here", "https://aggregator.example/p2", "2026-12-15T02:00:00Z"),
            ],
            source: source("aggregator"),
        };

        const { items, stats } = selectItems([primary, aggregator], { cutoffMs: CUTOFF });

        expect(items.map((item) => [item.source, item.url])).toEqual([["aggregator", "https://aggregator.example/p2"], ["primary", "https://deepmind.example/lyria-4"]]);
        expect(stats[1]).toMatchObject({ duplicates: 2, listed: 1 });
    });

    it("caps one source and the whole list", () =>
    {
        const many = (name: string, count: number) => ({
            items: Array.from({ length: count }, (_, index) => entry(`${name} ${index}`, `https://${name}.example/${index}`, new Date(NOW - (index + 1) * 60_000).toISOString())),
            source: source(name),
        });

        const one = selectItems([many("busy", PER_SOURCE + 5)], { cutoffMs: CUTOFF });

        expect(one.items).toHaveLength(PER_SOURCE);
        expect(one.stats[0]).toMatchObject({ capped: 5, listed: PER_SOURCE });

        const results = Array.from({ length: 10 }, (_, index) => many(`s${index}`, PER_SOURCE));
        const all = selectItems(results, { cutoffMs: CUTOFF });

        expect(all.items).toHaveLength(MAX_ITEMS);
        expect(all.stats.reduce((sum, stat) => sum + stat.listed, 0)).toBe(MAX_ITEMS);
        expect(all.stats.reduce((sum, stat) => sum + stat.capped, 0)).toBe(10 * PER_SOURCE - MAX_ITEMS);
    });

    it("keeps a bare date from the cutoff's day on", () =>
    {
        const register = {
            items: [
                { published: { date: "2026-12-14" }, title: "Yesterday's AI notice", url: "https://fr.example/1" },
                { published: { date: "2026-12-13" }, title: "Older AI notice", url: "https://fr.example/2" },
            ],
            source: source("register"),
        };

        expect(selectItems([register], { cutoffMs: CUTOFF }).items.map((item) => item.url)).toEqual(["https://fr.example/1"]);
    });
});

describe("readFeeds", () =>
{
    it("reports a failing source and still lists the rest", async () =>
    {
        const sources = [source("lab"), source("dead"), source("broken", { adapter: "github-releases", kind: "api" })];
        const fake = async (input: string | URL | Request) =>
        {
            const url = String(input);

            if (url.startsWith("https://dead.")) {throw new Error("getaddrinfo ENOTFOUND dead.example");}
            if (url.startsWith("https://broken.")) {return new Response("{not json", { status: 200 });}

            return new Response(RSS, { status: 200 });
        };

        const report = await readFeeds(sources, { fetch: fake, now: NOW });

        expect(report.items.map((item) => item.url)).toEqual(["https://lab.example/news/model-5"]);
        expect(report.stats.map((stat) => [stat.name, Boolean(stat.error)])).toEqual([["lab", false], ["dead", true], ["broken", true]]);

        const text = formatReport(report);

        expect(text).toContain("from 1 of 3 sources");
        expect(text).toContain("2026-12-15 04:00  [labs] lab: Model 5 & friends\n    https://lab.example/news/model-5");
        expect(text).toMatch(/Failed and skipped:\n {2}dead: getaddrinfo ENOTFOUND dead\.example\n {2}broken: /);
    });

    it("treats an HTTP error as a failed source", async () =>
    {
        const report = await readFeeds([source("gone")], { fetch: async () => new Response("", { status: 404 }), now: NOW });

        expect(report.stats[0]?.error).toBe("HTTP 404");
        expect(formatReport(report)).toContain("(nothing inside the window)");
    });
});

describe("the source list", () =>
{
    it("loads the committed data/feeds.yaml", () =>
    {
        const sources = loadSources(fs.readFileSync(new URL("../data/feeds.yaml", import.meta.url), "utf8"));

        expect(sources.length).toBeGreaterThan(0);
    });

    it("refuses an entry without terms, an unknown adapter, or a duplicate name", () =>
    {
        expect(() => loadSources("sources:\n  - { name: a, url: https://a.example, kind: rss, beat: labs }")).toThrow("missing `terms`");
        expect(() => loadSources("sources:\n  - { name: a, url: https://a.example, kind: api, adapter: nope, beat: labs, terms: t }")).toThrow("unknown adapter");
        expect(() => loadSources("sources:\n  - { name: a, url: https://a.example, kind: rss, beat: labs, terms: t }\n  - { name: a, url: https://b.example, kind: rss, beat: labs, terms: t }")).toThrow("duplicate name");
    });
});

describe("parseHours", () =>
{
    it("defaults to a day and accepts up to a week", () =>
    {
        expect(parseHours(undefined)).toBe(24);
        expect(parseHours("48")).toBe(48);
        expect(() => parseHours("0")).toThrow();
        expect(() => parseHours("169")).toThrow();
        expect(() => parseHours("abc")).toThrow();
    });
});
