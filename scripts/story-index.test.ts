import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { readEdition } from "./doctor.mjs";
import { STORY_TITLES_FILE, storyIndex, storyThreads } from "./story-index.mjs";

const entry = (id: string, status: string, line = `${id} line.`, url = `https://example.com/${id}`) => ({ id, line, status, url });

describe("storyThreads", () =>
{
    it("keeps every edition that touched a story, oldest first", () =>
    {
        const [thread] = storyThreads([
            { coverage: [entry("astra", "carryover", "Held.")], date: "2026-11-06" },
            { coverage: [entry("astra", "new", "Began.")], date: "2026-11-04" },
            { coverage: [entry("astra", "escalating", "Moved.")], date: "2026-11-05" },
        ]);

        expect(thread?.beats.map((b) => `${b.date}:${b.status}`)).toEqual(["2026-11-04:new", "2026-11-05:escalating", "2026-11-06:carryover"]);
        expect(thread).toMatchObject({ first: "2026-11-04", last: "2026-11-06", line: "Held.", moved: "2026-11-05", status: "carryover" });
    });

    it("drops the copy-forward era's carryovers but keeps a story's first record", () =>
    {
        const [inherited, copied] = storyThreads([
            { coverage: [entry("copied", "new"), entry("inherited", "carryover")], date: "2026-10-01" },
            { coverage: [entry("copied", "carryover"), entry("inherited", "carryover")], date: "2026-10-02" },
            { coverage: [entry("copied", "escalating")], date: "2026-10-03" },
            { coverage: [entry("inherited", "carryover")], date: "2026-11-04" },
        ]).sort((a, b) => b.id.localeCompare(a.id));

        expect(copied?.beats.map((b) => b.date)).toEqual(["2026-10-01", "2026-10-03"]);
        expect(inherited?.beats.map((b) => b.date)).toEqual(["2026-10-01", "2026-11-04"]);
    });

    it("orders threads by their latest movement and keeps the latest card", () =>
    {
        const threads = storyThreads([
            { coverage: [entry("older", "new"), entry("newer", "new")], date: "2026-12-13", cards: [{ headline: "First take", story: "newer" }] },
            { coverage: [entry("newer", "escalating"), entry("older", "carryover")], date: "2026-12-14", cards: [{ headline: "Second take", kind: "launch", story: "newer", why: "Because.", analysis: "  What it means.  " }] },
        ]);

        expect(threads.map((t) => t.id)).toEqual(["newer", "older"]);
        expect(threads[0]?.card).toEqual({ date: "2026-12-14", headline: "Second take", kind: "launch", why: "Because.", analysis: "What it means." });
        expect(threads[1]).not.toHaveProperty("card");
    });
});

describe("story titles", () =>
{
    const titled = (id: string, status: string, title?: string) => ({ ...entry(id, status), ...title === undefined ? {} : { title } });

    it("dates a card the wire wrote, which wins over its edition's", () =>
    {
        const card = { story: "astra", kind: "launch", headline: "Morning", why: "Because." };
        const [thread] = storyThreads([
            { cards: [{ ...card, headline: "Afternoon" }], coverage: [], date: "2026-12-14", time: "13:02" },
            { cards: [card], coverage: [titled("astra", "new")], date: "2026-12-14" },
        ]);

        expect(thread?.card).toEqual({ date: "2026-12-14", headline: "Afternoon", kind: "launch", time: "13:02", why: "Because." });
    });

    it("keeps the latest title through entries that leave it out", () =>
    {
        const index = storyIndex([
            { coverage: [titled("astra", "new", "OpenAI's GPT-6.3 Astra")], date: "2026-12-14" },
            { coverage: [titled("astra", "carryover")], date: "2026-12-15" },
        ]);

        expect(index.get("astra")?.title).toBe("OpenAI's GPT-6.3 Astra");

        const renamed = storyIndex([
            { coverage: [titled("astra", "new", "First name")], date: "2026-12-14" },
            { coverage: [titled("astra", "escalating", "Second name")], date: "2026-12-15" },
        ]);

        expect(renamed.get("astra")?.title).toBe("Second name");
    });

    it("falls back to the backfill, which any edition's title overrides", () =>
    {
        const backfill = { named: "From the edition loses", old: "From the backfill" };
        const [named, old, untitled] = storyThreads([
            { coverage: [titled("old", "new"), titled("untitled", "new")], date: "2026-11-01" },
            { coverage: [titled("named", "new", "From the edition")], date: "2026-12-14" },
        ], backfill);

        expect(named?.title).toBe("From the edition");
        expect(old?.title).toBe("From the backfill");
        expect(untitled).not.toHaveProperty("title");
    });

    it("backfills only real threads, within the title budget", () =>
    {
        const root = path.resolve(__dirname, "..");
        const backfill = JSON.parse(fs.readFileSync(path.join(root, STORY_TITLES_FILE), "utf8")) as Record<string, string>;
        const dir = path.join(root, "bulletins");
        const ledgers = fs.readdirSync(dir)
            .map((file) => [/(\d{4}-\d{2}-\d{2})\.md$/.exec(file)?.[1], file] as const)
            .filter((pair): pair is readonly [string, string] => pair[0] !== undefined)
            .map(([date, file]) => ({ date, coverage: readEdition(fs.readFileSync(path.join(dir, file), "utf8")).meta?.coverage }));
        const threads = new Map(storyThreads(ledgers).map((thread) => [thread.id, thread]));

        for (const [id, title] of Object.entries(backfill))
        {
            expect(threads.get(id)?.beats.length, id).toBeGreaterThan(1);
            expect(title.trim().length, id).toBeGreaterThan(0);
            expect(title.length, id).toBeLessThanOrEqual(60);
        }
    });
});
