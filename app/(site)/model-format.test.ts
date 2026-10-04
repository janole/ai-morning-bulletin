import { describe, expect, it } from "vitest";

import { formatDay, formatPrice, formatTokensShort } from "./model-format";

describe("formatTokensShort", () =>
{
    it("shortens a binary limit in binary units, so 2^20 reads as the 1M its maker calls it", () =>
    {
        expect(formatTokensShort(1048576)).toBe("1M");
        expect(formatTokensShort(262144)).toBe("256K");
        expect(formatTokensShort(393216)).toBe("384K");
    });

    it("keeps a round decimal limit decimal, even one that divides by 1,024", () =>
    {
        expect(formatTokensShort(1000000)).toBe("1M");
        expect(formatTokensShort(256000)).toBe("256K");
    });

    it("truncates to one decimal, so a limit its maker calls 1M never reads larger or finer", () =>
    {
        expect(formatTokensShort(1050000)).toBe("1M");
        expect(formatTokensShort(1024000)).toBe("1M");
        expect(formatTokensShort(1500000)).toBe("1.5M");
        expect(formatTokensShort(2097152)).toBe("2M");
        expect(formatTokensShort(400000)).toBe("400K");
    });

    it("prints the dash for an unsourced limit and the word for a missing one", () =>
    {
        expect(formatTokensShort("unknown")).toBe("—");
        expect(formatTokensShort("none")).toBe("none");
    });
});

describe("formatDay", () =>
{
    it("uses one three-letter month for every month", () =>
    {
        expect(formatDay("2026-09-28")).toBe("28 Sep 2026");
        expect(formatDay("2026-07-09")).toBe("9 Jul 2026");
    });
});

describe("formatPrice", () =>
{
    it("prints a whole price bare and a fractional one to the cent or finer", () =>
    {
        expect(formatPrice(2)).toBe("$2");
        expect(formatPrice(0.1)).toBe("$0.10");
        expect(formatPrice(0.435)).toBe("$0.435");
    });
});
