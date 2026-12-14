import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";
import YAML from "yaml";

import { FIND_FACETS_FILE, FIND_FACETS_SINCE, findFacets, isFindFacets, tagCounts } from "./find-facets.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const backfill = JSON.parse(fs.readFileSync(path.join(ROOT, FIND_FACETS_FILE), "utf8"));

describe("findFacets", () =>
{
    const filed = { whistle: { category: "local", tags: ["speech"] } };

    it("prefers the find's own pair and falls back to the backfill", () =>
    {
        expect(findFacets({ id: "whistle", category: "apps", tags: ["audio"] }, filed)).toEqual({ category: "apps", tags: ["audio"] });
        expect(findFacets({ id: "whistle" }, filed)).toEqual({ category: "local", tags: ["speech"] });
        expect(findFacets({ id: "whistle", category: "nonsense", tags: ["audio"] }, filed)).toEqual({ category: "local", tags: ["speech"] });
    });

    it("files a find under nothing when neither holds a pair", () =>
    {
        expect(findFacets({ id: "unknown" }, filed)).toBeUndefined();
    });

    it("counts tags, most used first", () =>
    {
        expect(tagCounts([{ tags: ["b", "a"] }, { tags: ["b"] }, undefined])).toEqual([["b", 2], ["a", 1]]);
    });
});

describe(FIND_FACETS_FILE, () =>
{
    /* The backfill is what files every find published before the fields: one missing is a
       find `/finds/` cannot file, and one malformed would be skipped without a word. */
    it("files every find published before the fields, and nothing else", () =>
    {
        const ids = new Set<string>();
        const dir = path.join(ROOT, "bulletins");

        for (const name of fs.readdirSync(dir))
        {
            const date = /(\d{4}-\d{2}-\d{2})\.md$/.exec(name)?.[1];
            const meta = /^---\n([\s\S]*?)\n---/.exec(fs.readFileSync(path.join(dir, name), "utf8"))?.[1];

            if (!date || !meta || date >= FIND_FACETS_SINCE)
            {
                continue;
            }

            for (const find of YAML.parse(meta)?.finds ?? [])
            {
                ids.add(find.id);
            }
        }

        expect(Object.keys(backfill).filter((id) => !ids.has(id))).toEqual([]);
        expect([...ids].filter((id) => !(id in backfill))).toEqual([]);
        expect(Object.entries(backfill).filter(([, value]) => !isFindFacets(value)).map(([id]) => id)).toEqual([]);
    });
});
