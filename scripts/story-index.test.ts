import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { readEdition } from "./doctor.mjs";
import { foldTimeline, STORY_TITLES_FILE, storyIndex, storyThreads } from "./story-index.mjs";

const entry = (id: string, status: string, line = `${id} line.`, url = `https://example.com/${id}`) => ({ id, line, status, url });
const beat = (date: string, status: string, line = `${date} line.`) => ({ date, line, status, url: `https://example.com/${date}` });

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

    it("orders threads by their latest movement and takes the headline from the latest card", () =>
    {
        const threads = storyThreads([
            { coverage: [entry("older", "new"), entry("newer", "new")], date: "2026-12-13", cards: [{ headline: "First take", story: "newer" }] },
            { coverage: [entry("newer", "escalating"), entry("older", "carryover")], date: "2026-12-14", cards: [{ headline: "Second take", story: "newer" }] },
        ]);

        expect(threads.map((t) => t.id)).toEqual(["newer", "older"]);
        expect(threads[0]?.headline).toBe("Second take");
        expect(threads[1]).not.toHaveProperty("headline");
    });
});

describe("foldTimeline", () =>
{
    it("folds a run of carryovers into one row and leaves a lone carryover alone", () =>
    {
        const timeline = foldTimeline([
            beat("2026-11-04", "new"),
            beat("2026-11-05", "carryover"),
            beat("2026-11-06", "carryover"),
            beat("2026-11-07", "carryover", "Latest held."),
            beat("2026-11-08", "escalating"),
            beat("2026-11-09", "carryover"),
        ]);

        expect(timeline.map((row) => row.kind)).toEqual(["beat", "carried", "beat", "beat"]);
        expect(timeline[1]).toEqual({ count: 3, from: "2026-11-05", kind: "carried", line: "Latest held.", to: "2026-11-07", url: "https://example.com/2026-11-07" });
        expect(timeline[3]).toMatchObject({ date: "2026-11-09", kind: "beat", status: "carryover" });
    });
});

describe("story titles", () =>
{
    const titled = (id: string, status: string, title?: string) => ({ ...entry(id, status), ...title === undefined ? {} : { title } });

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
