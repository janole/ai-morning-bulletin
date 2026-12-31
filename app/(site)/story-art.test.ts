import { describe, expect, it } from "vitest";

import { FIND_CATEGORIES } from "../../scripts/find-facets.mjs";
import { type ArtTopic, findTopic, ownMotif, spreadMotifs, spreadTones, storyMotif, type StoryTopic } from "./story-art";

const TOPICS: ArtTopic[] = ["launch", "coding", "research", "policy", "business", "security", "story", ...FIND_CATEGORIES.map(({ id }) => findTopic(id))];
const IDS = Array.from({ length: 40 }, (_, index) => `story-${index}`);

describe("storyMotif", () =>
{
    it("draws the same story the same way every time", () =>
    {
        expect(storyMotif("policy", "nvidia-chip-smuggling-china")).toBe(storyMotif("policy", "nvidia-chip-smuggling-china"));
    });

    it.each(TOPICS)("draws every %s story with finite numbers and the topic's second colour", (topic) =>
    {
        const drawings = IDS.map((id) => storyMotif(topic, id));

        expect(new Set(drawings).size).toBeGreaterThan(IDS.length / 2);
        drawings.forEach((drawing) =>
        {
            expect(drawing).not.toMatch(/NaN|undefined|Infinity/);
        });
        expect(drawings.filter((drawing) => drawing.includes("var(--second)")).length).toBeGreaterThan(IDS.length * 0.9);
    });
});

describe("storyMotif for a disc", () =>
{
    it("draws an object that a disc would cut whole, and any other motif as it always is", () =>
    {
        const [piggyBank, briefcase] = [0, 1].map((motif) => [false, true].map((disc) => storyMotif("business", "story", motif, disc)));

        expect(piggyBank?.[1]).toBe(piggyBank?.[0]);
        expect(briefcase?.[1]).not.toBe(briefcase?.[0]);
    });
});

describe("spreadMotifs", () =>
{
    const deck = (topics: StoryTopic[]) => topics.map((topic, index) => ({ id: `card-${index}`, topic }));

    it.each([["policy", 3], ["business", 4]] as const)("uses all of the %s motifs, %i of them, before one comes back, and never the same one twice in a row", (topic, count) =>
    {
        const motifs = [...spreadMotifs(deck(Array.from({ length: 9 }, () => topic)), () => 1).values()];

        expect(new Set(motifs.slice(0, count)).size).toBe(count);
        expect(new Set(motifs).size).toBe(count);
        motifs.slice(1).forEach((motif, index) => expect(motif).not.toBe(motifs[index]));
    });

    it("leaves a story its own motif while no other story of its topic has it", () =>
    {
        const cards = deck(["policy", "security", "launch"]);

        expect([...spreadMotifs(cards)]).toEqual(cards.map(({ id }) => [id, ownMotif(id) % 3]));
    });
});

describe("spreadTones", () =>
{
    it("counts each topic's stories through its three shades", () =>
    {
        const cards = (["policy", "security", "policy", "policy", "policy"] as const).map((topic, index) => ({ id: `card-${index}`, topic }));

        expect([...spreadTones(cards).values()]).toEqual([0, 0, 1, 2, 0]);
    });
});

describe("findTopic", () =>
{
    it("gives every shelf of the finds page a look of its own, and an unfiled find the neutral one", () =>
    {
        const topics = FIND_CATEGORIES.map(({ id }) => findTopic(id));

        expect(new Set(topics).size).toBe(FIND_CATEGORIES.length);
        expect(topics).not.toContain("story");
        expect(findTopic(undefined)).toBe("story");
        expect(findTopic("toString")).toBe("story");
    });
});
