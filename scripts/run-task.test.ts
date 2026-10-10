import { describe, expect, it } from "vitest";

import { newTranscripts, OVERRIDES, taskEnv } from "./run-task.mjs";

describe("taskEnv", () =>
{
    it("removes every config override and keeps the rest", () =>
    {
        const env = { BOTBANDIT_CONFIG_PATH: "/x/newsroom.yaml", BOTBANDIT_HOME: "/x/home", PATH: "/bin", ZAI_API_KEY: "k" };
        const clean = taskEnv(env);

        for (const name of OVERRIDES) {expect(clean).not.toHaveProperty(name);}
        expect(clean).toEqual({ PATH: "/bin", ZAI_API_KEY: "k" });
    });

    it("does not mutate the environment it was given", () =>
    {
        const env = { BOTBANDIT_HOME: "/x/home" };

        taskEnv(env);
        expect(env).toEqual({ BOTBANDIT_HOME: "/x/home" });
    });
});

describe("newTranscripts", () =>
{
    it("returns only transcripts that appeared during the run", () =>
    {
        expect(newTranscripts(["a.jsonl"], ["a.jsonl", "b.jsonl", "notes.txt"])).toEqual(["b.jsonl"]);
    });

    it("returns nothing when the run wrote no transcript here", () =>
    {
        expect(newTranscripts(["a.jsonl"], ["a.jsonl"])).toEqual([]);
    });
});
