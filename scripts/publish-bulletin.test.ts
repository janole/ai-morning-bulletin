import { describe, expect, it } from "vitest";

import { changedPaths, doctorCounts, foreignChanges, nextStep, parseArgv, pathsFor, proofreadVerdict, subjectsFor, todayIn, unexpectedChanges } from "./publish-bulletin.mjs";

describe("todayIn", () =>
{
    it("uses the Berlin date, not UTC, just after midnight", () =>
    {
        expect(todayIn(new Date("2026-11-25T23:30:00Z"))).toBe("2026-11-26");
    });

    it("handles summer time", () =>
    {
        expect(todayIn(new Date("2026-07-01T21:59:00Z"))).toBe("2026-07-01");
        expect(todayIn(new Date("2026-07-01T22:00:00Z"))).toBe("2026-07-02");
    });
});

describe("changedPaths", () =>
{
    it("reads modified, untracked and renamed entries", () =>
    {
        const porcelain = " M content/_meta.js\n?? reviews/2026-11-26.md\nR  old.md -> new.md\n";

        expect(changedPaths(porcelain)).toEqual(["content/_meta.js", "reviews/2026-11-26.md", "new.md"]);
    });

    it("returns nothing for a clean tree", () =>
    {
        expect(changedPaths("")).toEqual([]);
    });
});

describe("foreignChanges", () =>
{
    it("keeps guarded paths that are not this day's", () =>
    {
        const files = pathsFor("2026-11-26");
        const paths = ["bulletins/ai-morning-bulletin-2026-11-25.md", files.edition, "scripts/a.mjs", files.log, "reviews/2026-11-25.md"];

        expect(foreignChanges(paths, Object.values(files))).toEqual(["bulletins/ai-morning-bulletin-2026-11-25.md", "reviews/2026-11-25.md"]);
    });
});

describe("nextStep", () =>
{
    const date = "2026-11-26";
    const subjects = subjectsFor(date);
    const base = { committed: false, date, foreign: [], published: false, unpushed: [], verdict: undefined, written: false };

    it("walks write, draft, check, proofread, publish", () =>
    {
        expect(nextStep(base)).toEqual({ step: "write" });
        expect(nextStep({ ...base, written: true })).toEqual({ step: "draft" });
        expect(nextStep({ ...base, committed: true, unpushed: [subjects.original], verdict: "FRESH", written: true })).toEqual({ step: "check" });
        expect(nextStep({ ...base, checked: true, committed: true, unpushed: [subjects.original, subjects.check], verdict: "FRESH", written: true })).toEqual({ step: "proofread" });
        expect(nextStep({ ...base, committed: true, unpushed: [subjects.original, subjects.proofread], verdict: "DONE", written: true })).toEqual({ step: "publish" });
    });

    it("does not check an edition whose proofread is already under way", () =>
    {
        expect(nextStep({ ...base, committed: true, unpushed: [subjects.original], verdict: "RESUME", written: true })).toEqual({ step: "proofread" });
    });

    it("sends open findings back to the proofread and never to publish", () =>
    {
        expect(nextStep({ ...base, checked: true, committed: true, verdict: "UNRESOLVED", written: true })).toEqual({ step: "proofread" });
    });

    it("hands an edition with no confirmed card to lead with to a human", () =>
    {
        for (const verdict of ["FRESH", "DONE"]) {expect(nextStep({ ...base, checked: true, committed: true, leadless: true, verdict, written: true }).stop).toBe("human");}
    });

    it("is done once the edition is on origin/main", () =>
    {
        expect(nextStep({ ...base, committed: true, published: true, verdict: "DONE", written: true }).done).toBeDefined();
    });

    it("hands someone else's unpushed commit to a human", () =>
    {
        expect(nextStep({ ...base, unpushed: ["feat: something else"] }).stop).toBe("human");
    });

    it("hands a waiting edition or another day's journal to a human", () =>
    {
        expect(nextStep({ ...base, foreign: ["reviews/2026-11-25.md"] }).stop).toBe("human");
    });

    it("hands a proofread STOP to a human", () =>
    {
        expect(nextStep({ ...base, committed: true, verdict: "STOP", written: true }).stop).toBe("human");
    });
});

describe("unexpectedChanges", () =>
{
    const files = pathsFor("2026-11-26");

    it("ignores what was dirty before and what the step may write", () =>
    {
        const after = ["notes.txt", files.edition, files.page, files.meta];

        expect(unexpectedChanges(["notes.txt"], after, [files.edition, files.page, files.meta])).toEqual([]);
    });

    it("reports anything else", () =>
    {
        expect(unexpectedChanges([], [files.edition, "scripts/doctor.mjs"], [files.edition])).toEqual(["scripts/doctor.mjs"]);
    });
});

describe("doctorCounts", () =>
{
    it("reads the totals, singular or plural", () =>
    {
        expect(doctorCounts("…\n1 edition checked: 0 errors, 4 warnings.\n")).toEqual({ errors: 0, warnings: 4 });
        expect(doctorCounts("1 edition checked: 1 error, 1 warning.")).toEqual({ errors: 1, warnings: 1 });
    });

    it("is undefined when doctor never got to its summary", () =>
    {
        expect(doctorCounts("No edition matched for 2026-11-26 in bulletins/.")).toBeUndefined();
    });
});

describe("proofreadVerdict", () =>
{
    it("reads the verdict from the first word", () =>
    {
        expect(proofreadVerdict("DONE — 2026-11-26\n  reviews/2026-11-26.md is finished")).toBe("DONE");
        expect(proofreadVerdict("RESUME — 2026-11-26\n")).toBe("RESUME");
        expect(proofreadVerdict("UNRESOLVED — 2026-11-26\n")).toBe("UNRESOLVED");
    });

    it("is undefined for anything else", () =>
    {
        expect(proofreadVerdict("No edition at bulletins/x.md.")).toBeUndefined();
    });
});

describe("parseArgv", () =>
{
    it("pushes by default", () =>
    {
        expect(parseArgv([])).toEqual({ push: true });
    });

    it("reads --no-push and --date", () =>
    {
        expect(parseArgv(["--no-push", "--date=2026-11-26"])).toEqual({ date: "2026-11-26", push: false });
        expect(parseArgv(["--status"])).toEqual({ push: true, status: true });
    });

    it("skips the -- that pnpm passes through", () =>
    {
        expect(parseArgv(["--", "--status"])).toEqual({ push: true, status: true });
    });

    it("flags an unknown argument", () =>
    {
        expect(parseArgv(["--force"]).unknown).toBe("--force");
    });
});
