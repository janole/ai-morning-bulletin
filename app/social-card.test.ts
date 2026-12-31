import { describe, expect, it } from "vitest";

import { sharedMetadata, site, siteUrl, socialCardMetadata } from "../site.config";
import { fitHeadline, headlineSize } from "./social-card";

describe("headlineSize", () =>
{
    it("steps down as the headline grows", () =>
    {
        expect([55, 56, 85, 86, 117].map((length) => headlineSize("x".repeat(length)))).toEqual([96, 82, 82, 70, 70]);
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

describe("socialCardMetadata", () =>
{
    it("points both networks at the page's own image by absolute URL", () =>
    {
        const { openGraph, twitter } = socialCardMetadata("/2026-12-31/og.png", "A headline");
        const image = { url: `${siteUrl}/2026-12-31/og.png`, width: 1200, height: 630, alt: "A headline" };

        expect(openGraph?.images).toEqual([image]);
        expect(twitter?.images).toEqual([image]);
    });

    it("restates what the layout's block says, which a page's own block replaces", () =>
    {
        expect(socialCardMetadata("/x.png", "").openGraph).toMatchObject({ siteName: site.name, type: "website" });
        expect(Object.keys(socialCardMetadata("/x.png", "").openGraph ?? {})).toEqual(Object.keys(sharedMetadata.openGraph ?? {}));
    });
});
