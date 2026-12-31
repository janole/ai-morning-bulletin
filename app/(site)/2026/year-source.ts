import fs from "node:fs";
import path from "node:path";

import { getPageMap } from "nextra/page-map";

import { proseWords } from "../../../scripts/prose-words.mjs";
import { STORY_TITLES_FILE } from "../../../scripts/story-index.mjs";
import { listBulletins } from "../bulletin-list";
import { type YearInAi, yearInAi } from "./year";

/** What `/2026/` and the front page's link to it print, read from the archive once per build. */
export function readYear(): Promise<YearInAi>
{
    year ??= countYear();

    return year;
}

let year: Promise<YearInAi> | undefined;

async function countYear(): Promise<YearInAi>
{
    const frontMatters = new Map((await getPageMap()).flatMap((item) => "route" in item && "frontMatter" in item && item.frontMatter ? [[item.route, item.frontMatter as Record<string, unknown>] as const] : []));
    const titles = JSON.parse(fs.readFileSync(path.join(process.cwd(), STORY_TITLES_FILE), "utf8")) as Record<string, string>;

    return yearInAi((await listBulletins()).map(({ date, headline, route }) =>
    {
        const { cards, coverage, topics } = frontMatters.get(route) ?? {};

        return { cards, coverage, date, headline, topics: Array.isArray(topics) ? topics.map(String) : [], words: wordsOf(date) };
    }), titles);
}

/** Counted in `bulletins/`, because `content/` holds the same text escaped for MDX. */
function wordsOf(date: string)
{
    const source = fs.readFileSync(path.join(process.cwd(), "bulletins", `ai-morning-bulletin-${date}.md`), "utf8");

    return proseWords(source.replace(/^---\n[\s\S]*?\n---\n/, ""));
}
