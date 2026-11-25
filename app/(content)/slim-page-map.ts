import type { getPageMap } from "nextra/page-map";

type PageMapItem = Awaited<ReturnType<typeof getPageMap>>[number];

/**
 * The frontmatter keys `nextra-theme-docs` reads from the page map (checked against
 * 4.6.1: sidebar and navbar titles, folder index pages, icons). Anything else is
 * dead weight, since the page map is serialized into every page's RSC payload.
 */
const THEME_KEYS = ["title", "sidebarTitle", "asIndexPage", "icon"] as const;

export function slimPageMap(items: PageMapItem[]): PageMapItem[]
{
    return items.map(slimItem);
}

function slimItem(item: PageMapItem): PageMapItem
{
    if ("children" in item)
    {
        return { ...item, children: slimPageMap(item.children) };
    }

    if ("frontMatter" in item && item.frontMatter)
    {
        const frontMatter: Record<string, unknown> = {};

        for (const key of THEME_KEYS)
        {
            if (key in item.frontMatter)
            {
                frontMatter[key] = item.frontMatter[key];
            }
        }

        return { ...item, frontMatter };
    }

    return item;
}
