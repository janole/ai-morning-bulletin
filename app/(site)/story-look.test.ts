import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("./story-look.css", import.meta.url), "utf8");

/** WCAG relative luminance of `#rgb` or `#rrggbb`. */
function luminance(hex: string): number
{
    const digits = hex.length === 4 ? [...hex.slice(1)].map((digit) => digit + digit).join("") : hex.slice(1);
    const channel = (at: number) =>
    {
        const value = parseInt(digits.slice(at, at + 2), 16) / 255;

        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    };

    return 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
}

function contrast(one: string, other: string): number
{
    const levels = [luminance(one), luminance(other)];

    return (Math.max(...levels) + 0.05) / (Math.min(...levels) + 0.05);
}

describe("the topic colours", () =>
{
    const grounds = [...css.matchAll(/([^\n]*\[data-topic[^\n]*)\n\{([^}]*--ground:[^}]*)\}/g)].map(([, selector = "", body = ""]) => ({
        ground: /--ground: (#\w+)/.exec(body)?.[1] ?? "",
        on: /--on: (#\w+)/.exec(body)?.[1] ?? "#0a0a0a",
        selector: selector.trim(),
    }));

    it("finds six story topics in three shades, three shelves in two, and the neutral one", () =>
    {
        expect(grounds).toHaveLength(25);
    });

    it.each(grounds)("keeps text readable on $selector", ({ ground, on }) =>
    {
        expect(contrast(ground, on)).toBeGreaterThanOrEqual(4.5);
    });
});
