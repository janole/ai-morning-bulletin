import { describe, expect, it } from "vitest";

import { findLooks } from "./find-look";
import type { DirectoryFind } from "./finds-directory";

const month = (length: number, category?: string) => Array.from({ length }, (_, index) => ({ category, date: "2026-12-31", id: `find-${index}` }) as DirectoryFind);

describe("findLooks", () =>
{
    it("makes the newest find the one poster, and only while nothing is filtered", () =>
    {
        const months = [month(12, "agents"), month(12, "local").map((find) => ({ ...find, date: "2026-11-30" }))];
        const rolesOf = (leads: boolean) => [...findLooks(months, leads).values()].map(({ role }) => role);

        expect(rolesOf(true).filter((role) => role === "lead")).toHaveLength(1);
        expect(rolesOf(true)[0]).toBe("lead");
        expect(rolesOf(true)[12]).toBe("wide");
        expect(rolesOf(false)).not.toContain("lead");
        expect(rolesOf(false)[0]).toBe("wide");
    });

    it("draws the poster and the wide cards only, never the same drawing twice in a row", () =>
    {
        const looks = [...findLooks([month(60, "essays")], false).values()];
        const drawn = looks.filter(({ motif }) => motif !== undefined);

        expect(drawn.every(({ role }) => role === "wide")).toBe(true);
        expect(drawn.length).toBeGreaterThan(3);
        drawn.slice(1).forEach(({ motif }, index) => expect(motif).not.toBe(drawn[index]?.motif));
    });

    it("alternates the two shades over the coloured cards of one shelf", () =>
    {
        const tones = [...findLooks([month(20, "math")], false).values()].flatMap(({ tone }) => tone ?? []);

        expect(tones.slice(0, 4)).toEqual([0, 1, 0, 1]);
    });
});
