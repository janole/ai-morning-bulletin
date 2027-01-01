import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { sharedMetadata, site, siteUrl, socialCardMetadata } from "../site.config";
import type { StoryTopic } from "./(site)/story-art";
import { fitHeadline, headlineSize, topicColours } from "./social-card";

describe("headlineSize", () =>
{
    it("steps down as the headline grows", () =>
    {
        expect([55, 56, 85, 86, 117].map((length) => headlineSize("x".repeat(length), false))).toEqual([96, 82, 82, 70, 70]);
        expect([50, 51, 85, 86].map((length) => headlineSize("x".repeat(length), true))).toEqual([74, 64, 64, 54]);
    });
});

describe("fitHeadline", () =>
{
    it("leaves a headline that fits alone", () =>
    {
        expect(fitHeadline("x".repeat(120))).toBe("x".repeat(120));
    });

    it("cuts a longer one at a word, without the punctuation before the cut", () =>
    {
        expect(fitHeadline(`${"word ".repeat(22)}word — another one that runs on`)).toBe(`${"word ".repeat(22)}word…`);
    });
});

describe("topicColours", () =>
{
    const css = readFileSync(new URL("./(site)/story-look.css", import.meta.url), "utf8");

    it.each<StoryTopic>(["launch", "coding", "research", "policy", "business", "security"])("finds the plain shade of %s", (topic) =>
    {
        expect(Object.values(topicColours(css, topic))).toEqual([expect.stringMatching(/^#/), expect.stringMatching(/^#/), expect.stringMatching(/^#/)]);
    });

    it("reads the shade the pages show first, not a paler or a deeper one", () =>
    {
        expect(topicColours(css, "business")).toEqual({ ground: "#ffc21a", second: "#ff2e93", mark: "#ffc21a" });
    });

    it("fails loudly on a topic without colours", () =>
    {
        expect(() => topicColours("", "policy")).toThrow("policy");
    });
});

describe("socialCardMetadata", () =>
{
    it("points both networks at the page's own image by absolute URL", () =>
    {
        const { openGraph, twitter } = socialCardMetadata("/2026-12-31/og.png", "A headline");
        const image = { url: `${siteUrl}/2026-12-31/og.png`, width: 1200, height: 630, alt: "A headline" };

        expect(openGraph?.images).toEqual([image]);
        expect(twitter?.images).toEqual([image]);
    });

    it("gives an app another title than the page's only when asked to", () =>
    {
        expect(socialCardMetadata("/x.png", "", "A headline")).toMatchObject({ openGraph: { title: "A headline" }, twitter: { title: "A headline" } });
        expect(socialCardMetadata("/x.png", "").openGraph).not.toHaveProperty("title");
    });

    it("restates what the layout's block says, which a page's own block replaces", () =>
    {
        expect(socialCardMetadata("/x.png", "").openGraph).toMatchObject({ siteName: site.name, type: "website" });
        expect(Object.keys(socialCardMetadata("/x.png", "").openGraph ?? {})).toEqual(Object.keys(sharedMetadata.openGraph ?? {}));
    });
});
