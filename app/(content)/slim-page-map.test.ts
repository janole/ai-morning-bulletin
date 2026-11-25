import { describe, expect, it } from "vitest";

import { slimPageMap } from "./slim-page-map";

describe("slimPageMap", () =>
{
    it("keeps the theme's frontmatter keys and drops the rest, at every depth", () =>
    {
        const pageMap = [
            { name: "2026-11-25", route: "/2026-11-25", frontMatter: { title: "Bulletin", coverage: [{ id: "x" }], finds: [] } },
            { name: "articles", route: "/articles", children: [
                { name: "one", route: "/articles/one", frontMatter: { title: "One", sidebarTitle: "1", date: "2026-11-01" } },
            ] },
            { data: { "2026-11-25": "2026-11-25" } },
        ];

        expect(slimPageMap(pageMap as never)).toEqual([
            { name: "2026-11-25", route: "/2026-11-25", frontMatter: { title: "Bulletin" } },
            { name: "articles", route: "/articles", children: [
                { name: "one", route: "/articles/one", frontMatter: { title: "One", sidebarTitle: "1" } },
            ] },
            { data: { "2026-11-25": "2026-11-25" } },
        ]);
    });
});
