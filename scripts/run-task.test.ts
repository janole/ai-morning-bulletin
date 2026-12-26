import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { finalReply, newTranscripts, OVERRIDES, processTree, projectPrompts, promptSections, runLimited, sessionCwd, taskEnv, TIMED_OUT } from "./run-task.mjs";

describe("taskEnv", () =>
{
    it("removes every config override and keeps the rest", () =>
    {
        const env = { BOTBANDIT_CONFIG_PATH: "/x/other.yaml", BOTBANDIT_HOME: "/x/home", PATH: "/bin", ZAI_API_KEY: "k" };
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

describe("processTree", () =>
{
    it("finds every descendant and nothing else", () =>
    {
        expect(processTree("    1     0\n   10     1\n   11    10\n   12    11\n   20     1\n", 10)).toEqual([10, 11, 12]);
    });
});

describe("runLimited", () =>
{
    const options = { cwd: process.cwd(), env: process.env, stdio: "ignore" as const };

    it("passes on the exit code of a run that ends in time", async () =>
    {
        expect(await runLimited("sh", ["-c", "exit 3"], { ...options, minutes: 1 })).toEqual({ status: 3 });
    });

    it("stops a run at its limit, with the program its launcher started", async () =>
    {
        const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "run-task-")), "pid");
        const run = await runLimited("sh", ["-c", `sleep 30 & echo $! > '${file}'; wait`], { ...options, minutes: 0.01 });
        const pid = Number(fs.readFileSync(file, "utf8"));

        expect(run.status).toBe(TIMED_OUT);
        await expect.poll(() => spawnSync("ps", ["-p", String(pid)]).status).toBe(1);
    });

    it("reports a command that cannot start", async () =>
    {
        expect((await runLimited("no-such-command-here", [], options)).error).toBeDefined();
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
