import { describe, expect, it } from "vitest";

import { storyMotif,type StoryTopic } from "./story-art";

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
