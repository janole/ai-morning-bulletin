import { describe, expect, it } from "vitest";

import { finalReply, newTranscripts, OVERRIDES, projectPrompts, promptSections, sessionCwd, taskEnv } from "./run-task.mjs";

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

    it("returns them oldest first whatever order the directory lists them in", () =>
    {
        expect(newTranscripts([], ["01B.jsonl", "01A.jsonl"])).toEqual(["01A.jsonl", "01B.jsonl"]);
    });
});

describe("finalReply", () =>
{
    const message = (role: string, content: unknown[]) => JSON.stringify({ message: { content, role }, type: "message" });

    it("returns the text of the last assistant message, skipping its reasoning", () =>
    {
        const transcript = [
            message("assistant", [{ text: "first", type: "text" }]),
            message("tool", [{ type: "tool-result" }]),
            message("assistant", [{ text: "thinking", type: "reasoning" }, { text: "pipeline: DONE", type: "text" }]),
            message("assistant", [{ input: {}, type: "tool-call" }]),
        ].join("\n");

        expect(finalReply(transcript)).toBe("pipeline: DONE");
    });

    it("is undefined when the run never answered", () =>
    {
        expect(finalReply(message("user", [{ text: "hi", type: "text" }]))).toBeUndefined();
    });
});

describe("sessionCwd", () =>
{
    const context = (cwd: string) => JSON.stringify({ type: "context", event_id: "e", cwd });

    it.each([
        ["the first context event's cwd", [context("/repo"), context("/elsewhere")], "/repo"],
        ["undefined without a context event", [JSON.stringify({ type: "message" })], undefined],
        ["undefined for a context event without a cwd", [JSON.stringify({ type: "context" })], undefined],
        ["skips a line that is not JSON", ["{\"context\" broken", context("/repo")], "/repo"],
    ])("returns %s", (_name, lines, expected) =>
    {
        expect(sessionCwd(lines.join("\n"))).toBe(expected);
    });
});

describe("promptSections", () =>
{
    const turnEnd = (...labels: string[]) => JSON.stringify({ contextParts: { sections: labels.map((label) => ({ hash: "h", label })) }, type: "turn_end" });

    it("collects the labels of every turn_end, once each", () =>
    {
        expect(promptSections([turnEnd("model", "date"), turnEnd("date", "research")].join("\n"))).toEqual(["model", "date", "research"]);
    });

    it("is undefined when no turn_end records contextParts", () =>
    {
        expect(promptSections([JSON.stringify({ type: "turn_end" }), JSON.stringify({ contextParts: { sections: [] }, type: "message" })].join("\n"))).toBeUndefined();
    });

    it("is empty, not undefined, for contextParts with no sections listed", () =>
    {
        expect(promptSections(turnEnd())).toEqual([]);
    });
});

describe("projectPrompts", () =>
{
    it("finds an AGENTS.md by path or bare name and nothing else", () =>
    {
        expect(projectPrompts(["model", "/repo/AGENTS.md", "AGENTS.md", "/repo/NOT-AGENTS.md", "research"])).toEqual(["/repo/AGENTS.md", "AGENTS.md"]);
    });
});
