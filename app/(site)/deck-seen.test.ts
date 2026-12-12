import { describe, expect, it } from "vitest";

import { parseSeen, SEEN_KEEP_DAYS, seenKey, staleSeenKeys } from "./deck-seen";

describe("parseSeen", () =>
{
    const ids = ["a", "b", "finds"];

    it("keeps only ids the deck still prints", () =>
    {
        expect([...parseSeen(JSON.stringify(["a", "gone", "finds", 3]), ids)]).toEqual(["a", "finds"]);
    });

    it("reads anything unparseable as nothing seen", () =>
    {
        expect(parseSeen(null, ids).size).toBe(0);
        expect(parseSeen("not json", ids).size).toBe(0);
        expect(parseSeen(JSON.stringify({ a: true }), ids).size).toBe(0);
    });
});

describe("staleSeenKeys", () =>
{
    it("sweeps marks older than the keep window and leaves everything else", () =>
    {
        const keys = [seenKey("2026-12-13"), seenKey("2026-11-29"), seenKey("2026-11-28"), seenKey("garbage"), "unrelated"];

        expect(SEEN_KEEP_DAYS).toBe(14);
        expect(staleSeenKeys(keys, "2026-12-13")).toEqual([seenKey("2026-11-28"), seenKey("garbage")]);
    });
});
