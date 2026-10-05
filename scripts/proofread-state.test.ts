import { describe, expect, it } from "vitest";

import { journalStatus, lineHunks, loggedChanges, proofreadState, render } from "./proofread-state.mjs";

const ORIGINAL = ["---", "title: x", "---", "", "Tom's Hardware and Bloomberg carried the attribution.", "", "Sol directs Codex users toward it.", ""].join("\n");
const ONE_EDIT = ORIGINAL.replace("Sol directs Codex users toward it.", "Sol held with no new development.");
const TWO_EDITS = ONE_EDIT.replace("Tom's Hardware and Bloomberg carried", "Tom's Hardware carried");

/** A journal with the given status and one logged change per `[before, after]`. */
function journal(status: string | undefined, changes: [string, string][])
{
    const head = status === undefined ? "---\nedition: 2026-10-05\n---\n" : `---\nedition: 2026-10-05\nstatus: ${status}\n---\n`;
    const body = changes.map(([before, after], index) => `### ${index + 1}. kind — section\n\n**Before:** ${before}\n\n**After:** ${after}\n\n**Why:** because.\n`);

    return `${head}\n# Proofread — 2026-10-05\n\n## Changes\n\n${body.join("\n")}`;
}

describe("lineHunks", () =>
{
    it("finds nothing between identical texts", () =>
    {
        expect(lineHunks(ORIGINAL, ORIGINAL)).toEqual([]);
    });

    it("pairs a changed line with its replacement and numbers it in the new text", () =>
    {
        expect(lineHunks(ORIGINAL, ONE_EDIT)).toEqual([{ added: ["Sol held with no new development."], line: 7, removed: ["Sol directs Codex users toward it."] }]);
    });

    it("keeps separate edits separate", () =>
    {
        expect(lineHunks(ORIGINAL, TWO_EDITS)).toHaveLength(2);
    });
});

describe("loggedChanges and journalStatus", () =>
{
    it("reads every change's before and after", () =>
    {
        expect(loggedChanges(journal("in_progress", [["a b", "a"], ["c", "d"]]))).toEqual([{ after: "a", before: "a b" }, { after: "d", before: "c" }]);
    });

    it("treats a journal without a status as finished, because every old review was", () =>
    {
        expect(journalStatus(journal(undefined, []))).toBe("done");
        expect(journalStatus(journal("in_progress", []))).toBe("in_progress");
    });
});

describe("proofreadState", () =>
{
    it("stops when the edition was never committed", () =>
    {
        expect(proofreadState({ committed: undefined, current: ORIGINAL, review: undefined }).state).toBe("STOP");
    });

    it("starts fresh on an untouched, committed edition with no journal", () =>
    {
        expect(proofreadState({ committed: ORIGINAL, current: ORIGINAL, review: undefined }).state).toBe("FRESH");
    });

    it("stops on edits that no journal accounts for — the 2026-10-05 case", () =>
    {
        const verdict = proofreadState({ committed: ORIGINAL, current: TWO_EDITS, review: undefined });

        expect(verdict.state).toBe("STOP");
        expect(verdict.hunks).toHaveLength(2);
    });

    it("resumes, and names the edit made after the last log entry", () =>
    {
        const verdict = proofreadState({ committed: ORIGINAL, current: TWO_EDITS, review: journal("in_progress", [["Sol directs Codex users toward it.", "Sol held with no new development."]]) });

        expect(verdict.state).toBe("RESUME");
        expect(verdict.changes?.map((change) => ("applied" in change ? change.applied : undefined))).toEqual([true]);
        expect(verdict.unlogged?.map((hunk) => hunk.added)).toEqual([["Tom's Hardware carried the attribution."]]);
    });

    it("matches a logged sentence inside a longer paragraph", () =>
    {
        const verdict = proofreadState({ committed: ORIGINAL, current: ONE_EDIT, review: journal("in_progress", [["directs Codex users toward it", "held with no new development"]]) });

        expect(verdict.unlogged).toEqual([]);
    });

    it("flags a change that is logged but no longer in the edition", () =>
    {
        const verdict = proofreadState({ committed: ORIGINAL, current: ORIGINAL, review: journal("in_progress", [["x", "y"]]) });

        expect(verdict.changes?.map((change) => ("applied" in change ? change.applied : undefined))).toEqual([false]);
    });

    it("is done when the journal says so, whatever the diff", () =>
    {
        expect(proofreadState({ committed: ORIGINAL, current: ONE_EDIT, review: journal("done", []) }).state).toBe("DONE");
    });

    it("stops on a status it does not know", () =>
    {
        expect(proofreadState({ committed: ORIGINAL, current: ORIGINAL, review: journal("paused", []) }).state).toBe("STOP");
    });
});

describe("render", () =>
{
    it("puts the state word first, where the task looks for it", () =>
    {
        expect(render("2026-10-05", { state: "FRESH" }).split("\n")[0]).toBe("FRESH — 2026-10-05");
    });
});
