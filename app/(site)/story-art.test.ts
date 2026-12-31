import { describe, expect, it } from "vitest";

import { ownMotif, spreadMotifs, spreadTones, storyMotif,type StoryTopic } from "./story-art";

const TOPICS: StoryTopic[] = ["launch", "coding", "research", "policy", "business", "security", "story"];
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

describe("spreadMotifs", () =>
{
    const deck = (topics: StoryTopic[]) => topics.map((topic, index) => ({ id: `card-${index}`, topic }));

    it("gives three stories of one topic three motifs, and never the same one twice in a row", () =>
    {
        const motifs = [...spreadMotifs(deck(Array.from({ length: 9 }, () => "policy" as const)), () => 1).values()];

        expect(new Set(motifs.slice(0, 3)).size).toBe(3);
        motifs.slice(1).forEach((motif, index) => expect(motif).not.toBe(motifs[index]));
    });

    it("leaves a story its own motif while no other story of its topic has it", () =>
    {
        const cards = deck(["policy", "security", "launch"]);

        expect([...spreadMotifs(cards)]).toEqual(cards.map(({ id }) => [id, ownMotif(id)]));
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
