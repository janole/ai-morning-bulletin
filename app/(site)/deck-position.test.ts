import { describe, expect, it } from "vitest";

import { END_POSITION, positionIndex, positionKey, restoreScript, storedPosition } from "./deck-position";

describe("positionIndex", () =>
{
    const ids = ["a", "b", "finds"];

    it("finds a stored card, and the end card after the counted ones", () =>
    {
        expect(positionIndex("b", ids)).toBe(1);
        expect(positionIndex("finds", ids)).toBe(2);
        expect(positionIndex(END_POSITION, ids)).toBe(3);
    });

    it("starts at the front for nothing stored or a card the deck no longer prints", () =>
    {
        expect(positionIndex(null, ids)).toBe(0);
        expect(positionIndex("gone", ids)).toBe(0);
    });
});

describe("storedPosition", () =>
{
    it("stores the card in front, or the end card, but nothing at the start of the row", () =>
    {
        expect(storedPosition(1, "b")).toBe("b");
        expect(storedPosition(3, undefined)).toBe(END_POSITION);
        // Were the lead stored, a new lead would open the row on the one it replaced.
        expect(storedPosition(0, "a")).toBeNull();
    });
});

describe("restoreScript", () =>
{
    /** Runs the script against a row of 120px items behind a 16px snap padding, scrolled to 0. */
    function run(stored: string | null, rowWidth = 200)
    {
        const items = ["a", "b", null].map((story, index) => ({
            getAttribute: () => story,
            getBoundingClientRect: () => ({ left: 16 + index * 120 - row.scrollLeft }),
        }));
        const row = {
            children: items,
            clientWidth: rowWidth,
            getBoundingClientRect: () => ({ left: 0 }),
            scrollLeft: 0,
            scrollWidth: 16 + items.length * 120,
        };
        const globals = {
            document: { currentScript: { previousElementSibling: row } },
            getComputedStyle: () => ({ scrollPaddingInlineStart: "16px" }),
            sessionStorage: { getItem: (key: string) => (key === positionKey("2026-12-14") ? stored : null) },
        };

        new Function(...Object.keys(globals), restoreScript("2026-12-14"))(...Object.values(globals));

        return row.scrollLeft;
    }

    it("scrolls the row to the stored card's snap point", () =>
    {
        expect(run("b")).toBe(120);
        expect(run(END_POSITION)).toBe(240);
    });

    it("leaves the row alone for nothing stored, an unknown card, or a grid that does not scroll", () =>
    {
        expect(run(null)).toBe(0);
        expect(run("gone")).toBe(0);
        expect(run("b", 1000)).toBe(0);
    });
});
