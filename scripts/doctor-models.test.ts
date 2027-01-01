import { describe, expect, it } from "vitest";

import { catalogueFindings, checkBenchmarks, checkDrift, checkFields, checkRegistry, checkSources, checkStrengths, committedSnapshot, gapsMarkdown, isRegistryMaker, provenanceFindings, readModel, registryToolResults, requiresPrimaryRelease, unresolvedFindings, unresolvedNames, writtenModels } from "./doctor-models.mjs";
import { resolver } from "./model-names.mjs";

type Finding = { check: string; level: string; message: string };
type Model = Record<string, unknown>;

/** A model file that passes every check, for a test to break one field of. */
function valid(overrides: Model = {}): Model
{
    return {
        name: "Claude Sonnet 5.5",
        aliases: ["Sonnet 5.5", "claude-sonnet-5-5"],
        maker: "anthropic",
        line: "claude-sonnet",
        variant_of: "none",
        tier: "frontier-lab",
        status: "ga",
        announced: "2026-09-28",
        released: "2026-09-28",
        open_weights: false,
        context: 1000000,
        max_output: 128000,
        modalities: { in: ["text", "image", "pdf"], out: ["text"] },
        tool_use: true,
        pricing: { in: 2, out: 10, cached: 0.2 },
        benchmarks: [],
        strengths: [],
        sources: [
            { title: "Introducing Claude Sonnet 5.5", url: "https://www.anthropic.com/news/claude-sonnet-5-5", publisher: "Anthropic", kind: "primary", date: "2026-09-28", supports: ["name", "status", "announced", "released", "open_weights"] },
            { title: "models.dev", url: "data/snapshots/models-dev.json", publisher: "models.dev", kind: "catalogue", date: "2026-10-04", supports: ["context", "max_output", "modalities", "tool_use", "pricing"] },
        ],
        ...overrides,
    };
}

const SOURCES = { primaryRelease: true, isCommitted: () => true, today: "2026-10-04" };

/** The messages of every finding at a level, for asserting on one rule at a time. */
function at(findings: Finding[], level: string, check: string)
{
    return findings.filter((entry) => entry.level === level && entry.check === check).map((entry) => entry.message);
}

/** Replace one source of the valid model, keeping the rest. */
function withSource(index: number, patch: Model)
{
    const sources = (valid().sources as Model[]).map((source, i) => i === index ? { ...source, ...patch } : source);

    return valid({ sources });
}

describe("readModel", () =>
{
    it("reports YAML that does not parse, and YAML that is not a mapping", () =>
    {
        expect(readModel("name: [unclosed\n").error).toMatch(/not valid YAML/);
        expect(readModel("- a list\n").error).toMatch(/not a YAML mapping/);
    });

    it("keeps `unknown`, `none` and dates as strings", () =>
    {
        expect(readModel("released: 2026-09-28\nline: none\nstatus: unknown\n").model).toEqual({ released: "2026-09-28", line: "none", status: "unknown" });
    });
});

describe("checkFields", () =>
{
    it("passes a complete model", () =>
    {
        expect(checkFields(valid(), "claude-sonnet-5-5")).toEqual([]);
    });

    it("rejects an unknown key, and says why `id` in particular", () =>
    {
        expect(at(checkFields(valid({ id: "x", vibe: "good" }), "claude-sonnet-5-5"), "error", "contract"))
            .toEqual(["`id` is not a field — the filename is the id", "`vibe` is not a field — remove it or add it to the contract with its one consumer"]);
    });

    it("treats a missing key as an error, not as `unknown`", () =>
    {
        const model = valid();

        delete model.max_output;
        expect(at(checkFields(model, "claude-sonnet-5-5"), "error", "contract")).toEqual(["`max_output` is missing — write `unknown` rather than leave it out"]);
    });

    it("rejects an id that is not the hyphenated form", () =>
    {
        expect(at(checkFields(valid(), "Claude_Sonnet.5"), "error", "id")).toHaveLength(1);
    });

    it("rejects a maker, line, tier or status outside its table", () =>
    {
        const findings = at(checkFields(valid({ maker: "Anthropic", line: "claude-haiku", tier: "top", status: "beta" }), "claude-sonnet-5-5"), "error", "value");

        expect(findings.map((message) => message.split(" ")[0])).toEqual(["`maker`", "`line`", "`tier`", "`status`"]);
    });

    it("rejects a line that belongs to another maker", () =>
    {
        expect(at(checkFields(valid({ line: "gpt-sol" }), "claude-sonnet-5-5"), "error", "value")).toEqual(["`line: gpt-sol` belongs to openai, not anthropic"]);
    });

    it("rejects shapes the contract rules out: `1M`, a month-only date, a stray modality", () =>
    {
        const findings = at(checkFields(valid({ context: "1M", released: "2026-09", modalities: { in: ["text", "smell"], out: ["text"] } }), "claude-sonnet-5-5"), "error", "value");

        expect(findings).toHaveLength(3);
    });

    it("accepts `unknown` and `none` where the contract allows them", () =>
    {
        expect(checkFields(valid({ status: "gated", released: "none", context: "unknown", pricing: { in: "unknown", out: "unknown", cached: "none" } }), "claude-sonnet-5-5")).toEqual([]);
    });

    it("ties `released` to `status`", () =>
    {
        expect(at(checkFields(valid({ status: "gated" }), "x"), "error", "released")[0]).toMatch(/while `status` is gated/);
        expect(at(checkFields(valid({ status: "announced" }), "x"), "error", "released")).toHaveLength(1);
        expect(at(checkFields(valid({ released: "none" }), "x"), "error", "released")[0]).toMatch(/`none` while `status` is ga/);
        expect(at(checkFields(valid({ released: "unknown", status: "preview" }), "x"), "error", "released")).toEqual([]);
    });

    it("accepts closed or unsourced weights in Frontier labs, but rejects retired tier values", () =>
    {
        expect(checkFields(valid({ open_weights: false }), "x")).toEqual([]);
        expect(checkFields(valid({ open_weights: "unknown" }), "x")).toEqual([]);
        expect(at(checkFields(valid({ tier: "open" }), "x"), "error", "value")).toHaveLength(1);
        expect(checkFields(valid({ tier: "other", open_weights: true }), "x")).toEqual([]);
    });

    it("warns on a name over 40 characters", () =>
    {
        expect(at(checkFields(valid({ name: "A".repeat(41) }), "x"), "warn", "budget")).toHaveLength(1);
    });
});

describe("checkBenchmarks", () =>
{
    const score = { name: "terminal-bench", score: "61.2%", harness: "Terminal-Bench 2.0, Terminus 2", reported_by: "vendor", date: "2026-09-28", url: "https://example.com/card" };

    it("passes a complete entry", () =>
    {
        expect(checkBenchmarks([score])).toEqual([]);
    });

    it("rejects a score without a harness or url, and a benchmark outside the table", () =>
    {
        const { harness: _harness, url: _url, ...bare } = score;
        const findings = checkBenchmarks([{ ...bare, name: "arc-agi" }]).map((entry: Finding) => entry.message);

        expect(findings).toHaveLength(3);
        expect(findings.join(" ")).toMatch(/a score without a harness is not recorded/);
    });

    it("rejects a reporter that is neither vendor nor independent", () =>
    {
        expect(checkBenchmarks([{ ...score, reported_by: "press" }])).toHaveLength(1);
    });
});

describe("checkStrengths", () =>
{
    const strength = { text: "Leads Terminal-Bench among closed models", by: "Artificial Analysis", url: "https://example.com" };

    it("caps the list at two and the text at 140 characters", () =>
    {
        expect(at(checkStrengths([strength, strength, strength]), "error", "strengths")).toHaveLength(1);
        expect(at(checkStrengths([{ ...strength, text: "x".repeat(141) }]), "warn", "budget")).toHaveLength(1);
    });

    it("rejects an unattributed strength", () =>
    {
        expect(at(checkStrengths([{ ...strength, by: "" }]), "error", "strengths")[0]).toMatch(/registry's own opinion/);
    });
});

describe("checkSources", () =>
{
    it("passes a model whose every field is sourced by an accepted kind", () =>
    {
        expect(checkSources(valid(), SOURCES)).toEqual([]);
    });

    it("requires a source for a value, and for `none`, but not for `unknown`", () =>
    {
        expect(at(checkSources(valid({ context: "unknown", max_output: "unknown", modalities: "unknown", tool_use: "unknown", pricing: "none", sources: [(valid().sources as Model[])[0]] }), SOURCES), "error", "sources"))
            .toEqual(["`pricing` holds `none` but no source of an accepted kind (primary, catalogue) lists it in `supports`"]);
    });

    it("rejects a source of a kind the field does not accept", () =>
    {
        const findings = at(checkSources(withSource(0, { kind: "press" }), SOURCES), "error", "sources");

        // press backs announced and status; it cannot back name, released or open_weights.
        expect(findings.map((message) => message.split(" ")[0])).toEqual(["`name`", "`released`", "`open_weights`"]);
    });

    it("rejects a primary-source release `released` that rests on a catalogue alone", () =>
    {
        const model = withSource(1, { supports: ["context", "max_output", "modalities", "tool_use", "pricing", "released"] });

        (model.sources as Model[])[0]!.supports = ["name", "status", "announced", "open_weights"];
        expect(at(checkSources(model, SOURCES), "error", "sources")).toEqual(["`released` in a primary-source release line rests on a catalogue alone — the cycle verdict needs a `primary` source"]);
        expect(checkSources(model, { ...SOURCES, primaryRelease: false })).toEqual([]);
    });

    it("rejects `supports` naming taxonomy, a non-field, or an `unknown` field", () =>
    {
        const model = withSource(0, { supports: ["name", "status", "announced", "released", "open_weights", "maker", "price"] });
        const findings = at(checkSources({ ...model, announced: "unknown" }, SOURCES), "error", "supports");

        expect(findings).toHaveLength(3);
        expect(findings.join(" ")).toMatch(/`maker`, which is this site's own taxonomy/);
        expect(findings.join(" ")).toMatch(/`price`, which is not a field/);
        expect(findings.join(" ")).toMatch(/`announced`, which is `unknown`/);
    });

    it("rejects a catalogue cited as the live site, or by a date never committed", () =>
    {
        expect(at(checkSources(withSource(1, { url: "https://models.dev/api.json" }), SOURCES), "error", "catalogue")[0]).toMatch(/never as the live site/);
        expect(at(checkSources(valid(), { ...SOURCES, isCommitted: () => false }), "error", "catalogue")[0]).toMatch(/no committed version/);
    });

    it("rejects a bulletin edition in every form it could be cited", () =>
    {
        for (const url of ["bulletins/ai-morning-bulletin-2026-10-03.md", "content/2026-10-03.mdx", "https://janole.github.io/ai-morning-bulletin/2026-10-03/"])
        {
            expect(at(checkSources(withSource(0, { url }), SOURCES), "error", "source")[0]).toMatch(/cites a bulletin edition/);
        }
    });

    it("warns when the newest status source is older than 30 days", () =>
    {
        expect(at(checkSources(valid(), { ...SOURCES, today: "2026-10-28" }), "warn", "stale")).toEqual([]);
        expect(at(checkSources(valid(), { ...SOURCES, today: "2026-10-29" }), "warn", "stale")[0]).toMatch(/2026-09-28, 31 days ago/);
    });
});

describe("checkRegistry", () =>
{
    it("rejects an alias claimed twice, or equal to another model's name", () =>
    {
        const models = new Map([
            ["gpt-6-astra", valid({ name: "GPT-6 Astra", aliases: ["Astra"] })],
            ["gpt-6-1-astra", valid({ name: "GPT-6.1 Astra", aliases: ["astra", "GPT-6 Astra"] })],
        ]);
        const findings = checkRegistry(models).get("gpt-6-1-astra")!.map((entry: Finding) => entry.message);

        expect(findings).toEqual(["alias \"astra\" is also claimed by gpt-6-astra — an alias belongs to exactly one model", "alias \"GPT-6 Astra\" is the name of gpt-6-astra"]);
    });

    it("rejects a variant of a missing model or of a variant", () =>
    {
        const models = new Map([
            ["gpt-5-6-sol", valid({ name: "GPT-5.6 Sol", aliases: [] })],
            ["gpt-5-6-sol-ultrafast", valid({ name: "GPT-5.6 Sol Ultrafast", aliases: [], variant_of: "gpt-5-6-sol" })],
            ["gpt-5-6-sol-ultrafast-mini", valid({ name: "x", aliases: [], variant_of: "gpt-5-6-sol-ultrafast" })],
            ["orphan", valid({ name: "y", aliases: [], variant_of: "gone" })],
        ]);
        const findings = checkRegistry(models);

        expect(findings.get("gpt-5-6-sol-ultrafast")).toEqual([]);
        expect(findings.get("gpt-5-6-sol-ultrafast-mini")![0]!.message).toMatch(/is itself a variant — point at its base, gpt-5-6-sol/);
        expect(findings.get("orphan")![0]!.message).toMatch(/names no model/);
    });

    it("preserves release-date requirements independently of category and other seeded models", () =>
    {
        expect(requiresPrimaryRelease(valid({ tier: "other" }), "sonnet")).toBe(true);
        expect(requiresPrimaryRelease(valid({ line: "gemma" }), "gemma")).toBe(false);
        expect(requiresPrimaryRelease(valid({ line: "none", tier: "other" }), "gemini-4-argon")).toBe(true);
        expect(requiresPrimaryRelease(valid({ line: "none" }), "glm-5-3-flash")).toBe(false);
    });
});

describe("unresolvedNames", () =>
{
    const edition = [
        "## 🧠 Models on the move",
        "",
        "| Model | Maker | Status | Source |",
        "| --- | --- | --- | --- |",
        "| **Sonnet 5.5** | Anthropic | GA | [x](https://example.com) |",
        "| **Gemini 3.8 Flash** | Google | preview | [x](https://example.com) |",
        "| **M5 Ultra** | Apple | chip | [x](https://example.com) |",
        "| **Jev** | TypeSafe | GA | [x](https://example.com) |",
        "",
        "## Next",
    ].join("\n");

    it("resolves through aliases, skips non-models, and names the rest", () =>
    {
        expect(unresolvedNames(edition, resolver(new Map([["claude-sonnet-5-5", valid()]])))).toEqual(["Gemini 3.8 Flash"]);
    });

    it("skips rows from makers the registry cannot hold, and keeps joint strings that name one", () =>
    {
        expect(isRegistryMaker("TypeSafe")).toBe(false);
        expect(isRegistryMaker("**OpenAI / Broadcom**")).toBe(true);
        expect(isRegistryMaker("Zhipu / z.ai")).toBe(true);
        expect(isRegistryMaker("SpaceX Super Intelligence")).toBe(true);
        expect(isRegistryMaker("SpaceX")).toBe(false);
        expect(isRegistryMaker("Metaculus")).toBe(false);
    });

    it("folds a name seen in several editions into one warning with its date range", () =>
    {
        const findings = unresolvedFindings([["2026-07-29", edition], ["2026-07-30", edition]], resolver(new Map([["claude-sonnet-5-5", valid()]])));

        expect(findings).toHaveLength(1);
        expect(findings[0]!.message).toContain("in 2 editions' tables (2026-07-29 to 2026-07-30)");
    });
});

describe("catalogueFindings", () =>
{
    const entry = (id: string, release_date: string, output = ["text"]) => ({ id, name: id, release_date, modalities: { input: ["text"], output } });
    const snapshot = {
        date: "2026-11-20",
        providers: {
            anthropic: { models: [entry("claude-sonnet-5-5", "2026-09-28"), entry("claude-haiku-5-5", "2026-10-07"), entry("claude-old", "2026-07-01")] },
            xai: { models: [entry("grok-imagine-video", "2026-10-01", ["video"]), entry("grok-latest", "2026-11-01")] },
            opencode: { models: [entry("gateway-only", "2026-11-01")] },
        },
    };

    it("names a recent first-party text model no file resolves to, and nothing else", () =>
    {
        const messages = catalogueFindings(snapshot, resolver(new Map([["claude-sonnet-5-5", valid()]]))).map((found: Finding) => found.message);

        expect(messages).toEqual(["models.dev lists \"claude-haiku-5-5\" (anthropic/claude-haiku-5-5, released 2026-10-07) and no model resolves to it — add a model or an alias"]);
    });

    it("reports nothing without a snapshot", () =>
    {
        expect(catalogueFindings(null, resolver(new Map()))).toEqual([]);
    });
});

describe("gapsMarkdown", () =>
{
    it("groups the gaps by the feed that saw them and leaves other checks out", () =>
    {
        const markdown = gapsMarkdown([
            { check: "unresolved", level: "warn", message: "b" },
            { check: "catalogue", level: "warn", message: "a" },
            { check: "stale", level: "warn", message: "ignored" },
        ]);

        expect(markdown).toBe("### In the models.dev catalogue\n\n- a\n\n### Named in a bulletin\n\n- b");
        expect(gapsMarkdown([])).toBe("");
    });
});

describe("checkDrift", () =>
{
    const snapshot = {
        date: "2026-10-04",
        providers: { anthropic: { models: [{ id: "claude-sonnet-5-5", limit: { context: 1000000, output: 64000 }, tool_call: true, modalities: { input: ["text", "image", "pdf"], output: ["text"] }, cost: { input: 2, output: 10, cache_read: 0.2 } }] } },
    };

    it("warns where a catalogue-backed value differs from the maker's own entry", () =>
    {
        expect(checkDrift("claude-sonnet-5-5", valid(), snapshot).map((entry: Finding) => entry.message))
            .toEqual(["`max_output` is 128000; models.dev's 2026-10-04 snapshot says 64000 (claude-sonnet-5-5)"]);
    });

    it("leaves primary-backed fields and unmatched models alone", () =>
    {
        expect(checkDrift("claude-sonnet-5-5", withSource(1, { kind: "primary", url: "https://example.com" }), snapshot)).toEqual([]);
        expect(checkDrift("something-else", valid({ aliases: [] }), snapshot)).toEqual([]);
    });
});

describe("committedSnapshot", () =>
{
    it("finds a snapshot date in git history, and not one that was never taken", () =>
    {
        expect(committedSnapshot("data/snapshots/models-dev.json", "2026-10-03")).toBe(true);
        expect(committedSnapshot("data/snapshots/models-dev.json", "1999-01-01")).toBe(false);
    });
});

describe("registry provenance", () =>
{
    const call = (id: string, toolName: string, input: object) => JSON.stringify({ type: "message", message: { role: "assistant", content: [{ type: "tool-call", toolCallId: id, toolName, input }] } });
    const result = (id: string, toolName: string, value: string) => JSON.stringify({ type: "message", message: { role: "tool", content: [{ type: "tool-result", toolCallId: id, toolName, output: { type: "text", value } }] } });
    const prose = (text: string) => JSON.stringify({ type: "message", message: { role: "assistant", content: [{ type: "text", text }] } });
    const transcript = [
        call("a", "browser_navigate", { url: "https://openai.com/index/real/" }),
        result("a", "browser_navigate", "Navigated to https://openai.com/index/real/"),
        call("b", "fs_read", { path: "models/gpt-6-1-sol.yaml" }),
        result("b", "fs_read", "url: https://developers.openai.com/api/docs/changelog"),
        prose("I will cite https://openai.com/index/invented/"),
        call("c", "fs_write", { path: "models/gpt-6-2-sol.yaml", content: "url: https://openai.com/index/invented/" }),
    ].join("\n");

    it("reads which models a run wrote from its own tool calls", () =>
    {
        expect(writtenModels(transcript)).toEqual(["gpt-6-2-sol"]);
    });

    it("passes a URL a tool returned, and fails one only the run's prose or a model file read back contains", () =>
    {
        const results = registryToolResults(transcript);
        const findings = provenanceFindings(results, new Map([["gpt-6-2-sol", ["https://openai.com/index/real/", "https://openai.com/index/invented/", "https://developers.openai.com/api/docs/changelog"]]]));
        const messages = findings.get("gpt-6-2-sol")!.map((entry: Finding) => entry.message);

        expect(messages).toHaveLength(2);
        expect(messages[0]).toContain("index/invented");
        expect(messages[1]).toContain("changelog");
    });
});
