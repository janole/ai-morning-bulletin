import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { BulletinHeading } from "./bulletin-heading";

function renderHeading(overrides: Record<string, unknown> = {})
{
    return renderToStaticMarkup(createElement(BulletinHeading, {
        date: "2026-09-15",
        headline: "The Accountability Wave Replaces the Pacing Debate",
        children: "AI Morning Bulletin — Tuesday, 2026-09-15",
        id: "edition-title",
        ...overrides,
    }));
}

describe("BulletinHeading", () =>
{
    it("separates the edition date from one news headline and preserves the heading anchor", () =>
    {
        const html = renderHeading();

        expect(html).toContain("dateTime=\"2026-09-15\"");
        expect(html).toContain("Tuesday, 15 September 2026");
        expect(html).toContain("Tue, 15 Sept 2026");
        expect(html).toContain("Briefing");
        expect(html).toContain("id=\"edition-title\"");
        expect(html).toContain("The Accountability Wave Replaces the Pacing Debate");
        expect(html.match(/<h1\b/g)).toHaveLength(1);
        expect(html).not.toContain("AI Morning Bulletin — Tuesday");
    });

    it.each([undefined, "", "not-a-date", "2026-02-30", "2026-99-99", 20260915])("keeps the authored heading for an invalid or missing date (%s)", (date) =>
    {
        const html = renderHeading({ date });

        expect(html).toBe("<h1 id=\"edition-title\">AI Morning Bulletin — Tuesday, 2026-09-15</h1>");
    });

    it.each([undefined, "", "   ", 42])("keeps the authored heading when no usable news headline exists (%s)", (headline) =>
    {
        const html = renderHeading({ headline });

        expect(html).not.toContain("<time");
        expect(html).toContain("AI Morning Bulletin — Tuesday, 2026-09-15");
    });

    it("escapes headline text rather than interpreting it as markup", () =>
    {
        expect(renderHeading({ headline: "<script> & news" })).toContain("&lt;script&gt; &amp; news");
    });
});
