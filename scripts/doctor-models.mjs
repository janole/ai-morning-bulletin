#!/usr/bin/env node
/**
 * Check the model registry against `docs/model-registry-contract.md`.
 *
 * Run: pnpm run doctor:models                     # every model, plus the registry-wide checks
 *      pnpm run doctor:models -- --only=<id>      # one model
 *
 * The contract's own section "What `doctor:models` checks" is the specification, and the
 * rules below follow it in its order. Separate from the bulletin and article doctors
 * because a model file is a record rather than a log or a claim: the unit of sourcing is
 * the field, so most of what is worth checking is whether each field that says something
 * names a source of a kind that field accepts.
 *
 * What it cannot check is the same gap the contract names: whether the page at the other
 * end of a source says what the field claims. It proves a source is listed, of an
 * accepted kind and, for a snapshot, really committed — never that it is right.
 *
 * Errors are things provably wrong and set the exit code. Warnings are editorial.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { parse as parseYaml } from "yaml";

import { finding, parseArgv } from "./doctor.mjs";
import { keyOf, modelNames, NOT_A_MODEL, tableRows } from "./extract-models.mjs";
import { MAKERS } from "./snapshot-models.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "models");
const BULLETINS = path.join(ROOT, "bulletins");

/** Every field of a model file, in the contract's order. Each must be written out. */
export const FIELDS = [
    "name", "aliases", "maker", "line", "variant_of", "tier", "status", "announced", "released",
    "open_weights", "context", "max_output", "modalities", "tool_use", "pricing", "benchmarks",
    "strengths", "sources",
];

/** Fields that are claims about the world and so need a source when they hold a value or `none`. */
export const SOURCED = ["name", "status", "announced", "released", "open_weights", "context", "max_output", "modalities", "tool_use", "pricing"];

/* Sourced per entry: each benchmark and strength carries its own `url`. A source may still
   name them in `supports`, but nothing requires it to. */
const PER_ENTRY = ["benchmarks", "strengths"];

/** Which fields each source kind may back — the contract's **Sources** table. */
export const KINDS = {
    primary: new Set(FIELDS),
    independent: new Set(["benchmarks", "strengths", "status", "open_weights"]),
    catalogue: new Set(["context", "max_output", "modalities", "tool_use", "pricing", "released"]),
    press: new Set(["announced", "status"]),
};

/** The contract's **Lines** table: each line id and the maker it belongs to. */
export const LINES = {
    "gpt-astra": "openai",
    "gpt-sol": "openai",
    "gpt-terra": "openai",
    "gpt-luna": "openai",
    "claude-mythos": "anthropic",
    "claude-fable": "anthropic",
    "claude-opus": "anthropic",
    "claude-sonnet": "anthropic",
    "gemini-pro": "google",
    "gemini-flash": "google",
    "gemini-flash-lite": "google",
    "gemma": "google",
    "grok": "xai",
    "muse-spark": "meta",
    "kimi": "moonshot",
    "glm": "zai",
    "qwen-max": "alibaba",
    "deepseek": "deepseek",
    "deepseek-flash": "deepseek",
    "minimax": "minimax",
    "step": "stepfun",
    "hy": "tencent",
    "mimo": "xiaomi",
};

/** The contract's **Benchmarks** table. */
export const BENCHMARKS = ["terminal-bench", "metr-time-horizon", "swe-bench-verified", "swe-bench-pro", "osworld"];

const TIERS = ["frontier", "open", "other"];
const STATUSES = ["announced", "preview", "ga", "gated", "deprecated"];
const MODALITIES = ["text", "image", "audio", "video", "pdf"];
const REPORTERS = ["vendor", "independent"];

/** The only two paths a `catalogue` source may cite. */
export const SNAPSHOTS = ["data/snapshots/models-dev.json", "data/snapshots/openrouter.json"];

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const ISO_PARTIAL = /^\d{4}(?:-\d{2}(?:-\d{2})?)?$/;
/* This site's own editions, in any of the forms a citation could take: the authored
   source, the compiled page, or the published URL (`/<repo>/YYYY-MM-DD/`). */
const EDITION = /(?:^|\/)(?:bulletins|content)\/[^/]*\d{4}-\d{2}-\d{2}|ai-morning-bulletin\/\d{4}-\d{2}-\d{2}(?:\/|$)/;

const NAME_BUDGET = 40;
const STRENGTH_BUDGET = 140;
const STRENGTHS_MAX = 2;
const STATUS_MAX_AGE_DAYS = 30;

/** Fold a name, id or alias into one comparable form: lower-case, punctuation runs to `-`. */
export function normalize(name)
{
    return String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Parse one model file; YAML that does not parse, or is not a mapping, is an error. */
export function readModel(source)
{
    try
    {
        const model = parseYaml(source);

        if (model === null || typeof model !== "object" || Array.isArray(model))
        {
            return { error: "is not a YAML mapping of fields" };
        }

        return { model };
    }
    catch (cause)
    {
        return { error: `is not valid YAML — ${cause.message.split("\n")[0]}` };
    }
}

/** Whether a field's value is `unknown`, which needs no source and may not be cited. */
export function isUnknown(field, value)
{
    if (value === "unknown") return true;

    // `pricing` is one field of three prices; it says nothing only when all three are unknown.
    return field === "pricing" && isMapping(value) && ["in", "out", "cached"].every((key) => value[key] === "unknown");
}

/** A plain object, as YAML gives a mapping. */
function isMapping(value)
{
    return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** One value's shape against the field's description in the contract. Returns a reason or null. */
function shapeOf(field, value)
{
    const unknownOr = (test, wanted) => value === "unknown" || test(value) ? null : wanted;
    const unknownNoneOr = (test, wanted) => value === "none" ? null : unknownOr(test, wanted);
    const count = (entry) => Number.isInteger(entry) && entry > 0;
    const price = (entry) => entry === "unknown" || entry === "none" || (typeof entry === "number" && entry >= 0);
    const list = (entry) => Array.isArray(entry) && entry.every((item) => MODALITIES.includes(item));

    switch (field)
    {
        case "name": return unknownOr((entry) => typeof entry === "string" && entry.trim() !== "", "a non-empty string");
        case "aliases": return Array.isArray(value) && value.every((entry) => typeof entry === "string" && entry.trim() !== "") ? null : "a list of strings";
        case "maker": return Object.hasOwn(MAKERS, value) ? null : `a maker id from the Makers table (${Object.keys(MAKERS).join(", ")})`;
        case "line": return value === "none" || Object.hasOwn(LINES, value) ? null : "a line id from the Lines table, or `none`";
        case "variant_of": return value === "none" || (typeof value === "string" && ID.test(value)) ? null : "a model id, or `none`";
        case "tier": return TIERS.includes(value) ? null : TIERS.join(", ");
        case "status": return unknownOr((entry) => STATUSES.includes(entry), `one of ${STATUSES.join(", ")}, or \`unknown\``);
        case "announced":
        case "released": return unknownNoneOr((entry) => typeof entry === "string" && ISO.test(entry), "a YYYY-MM-DD date, `unknown` or `none` — a month alone is `unknown`, with the month in a source note");
        case "open_weights":
        case "tool_use": return unknownOr((entry) => typeof entry === "boolean", "`true`, `false` or `unknown`");
        case "context":
        case "max_output": return unknownNoneOr(count, "a whole number of tokens (`1000000`, not `1M`), `unknown` or `none`");
        case "modalities": return unknownOr((entry) => isMapping(entry) && Object.keys(entry).sort().join() === "in,out" && list(entry.in) && list(entry.out),
            `\`in:\` and \`out:\`, each a list drawn from ${MODALITIES.join(", ")}`);
        case "pricing": return unknownNoneOr((entry) => isMapping(entry) && Object.keys(entry).sort().join() === "cached,in,out" && price(entry.in) && price(entry.out) && price(entry.cached),
            "`in`, `out` and `cached` in USD per million tokens, each a number, `unknown` or `none`");
        case "benchmarks":
        case "strengths":
        case "sources": return Array.isArray(value) ? null : "a list (empty when there is nothing yet)";
        default: return null;
    }
}

/** Keys, the id, and the shape of every value — the checks that need only the one file. */
export function checkFields(model, id)
{
    const out = [];

    if (!ID.test(id))
    {
        out.push(finding("error", "id", `"${id}" is not lower-cased and hyphenated — the filename is the URL`));
    }

    for (const key of Object.keys(model))
    {
        if (!FIELDS.includes(key))
        {
            out.push(finding("error", "contract", `\`${key}\` is not a field — ${key === "id" ? "the filename is the id" : "remove it or add it to the contract with its one consumer"}`));
        }
    }

    for (const field of FIELDS)
    {
        if (!Object.hasOwn(model, field) || model[field] === null)
        {
            out.push(finding("error", "contract", `\`${field}\` is missing — write \`unknown\` rather than leave it out`));
            continue;
        }

        const wanted = shapeOf(field, model[field]);

        if (wanted)
        {
            out.push(finding("error", "value", `\`${field}\` is ${JSON.stringify(model[field])}, expected ${wanted}`));
        }
    }

    if (model.line && model.maker && Object.hasOwn(LINES, model.line) && LINES[model.line] !== model.maker)
    {
        out.push(finding("error", "value", `\`line: ${model.line}\` belongs to ${LINES[model.line]}, not ${model.maker}`));
    }

    if (STATUSES.includes(model.status) && model.released !== undefined)
    {
        if (ISO.test(String(model.released)) && ["announced", "gated"].includes(model.status))
        {
            out.push(finding("error", "released", `\`released\` is ${model.released} while \`status\` is ${model.status} — a release means public availability, so it is \`none\``));
        }
        else if (model.released === "none" && ["preview", "ga"].includes(model.status))
        {
            out.push(finding("error", "released", `\`released\` is \`none\` while \`status\` is ${model.status} — the public can use it, so it has a release date or \`unknown\``));
        }
    }

    if (model.tier === "open" && model.open_weights !== true)
    {
        out.push(finding("error", "tier", `\`tier: open\` needs \`open_weights: true\`, not ${JSON.stringify(model.open_weights)}`));
    }

    if (typeof model.name === "string" && model.name.length > NAME_BUDGET)
    {
        out.push(finding("warn", "budget", `\`name\` is ${model.name.length} characters, over ${NAME_BUDGET}`));
    }

    return out;
}

/** Each benchmark entry: an id from the table, a reporter, and the harness and url it cannot go without. */
export function checkBenchmarks(benchmarks)
{
    const out = [];

    for (const [index, entry] of (Array.isArray(benchmarks) ? benchmarks : []).entries())
    {
        const where = `benchmarks[${index}]${isMapping(entry) && entry.name ? ` (${entry.name})` : ""}`;

        if (!isMapping(entry))
        {
            out.push(finding("error", "benchmark", `${where} is not a mapping`));
            continue;
        }

        if (!BENCHMARKS.includes(entry.name))
        {
            out.push(finding("error", "benchmark", `${where}: \`name\` is not in the Benchmarks table (${BENCHMARKS.join(", ")})`));
        }

        for (const key of ["harness", "url"])
        {
            if (typeof entry[key] !== "string" || entry[key].trim() === "")
            {
                out.push(finding("error", "benchmark", `${where} has no \`${key}\` — ${key === "harness" ? "a score without a harness is not recorded" : "every score carries where it was published"}`));
            }
        }

        if (!REPORTERS.includes(entry.reported_by))
        {
            out.push(finding("error", "benchmark", `${where}: \`reported_by\` is ${JSON.stringify(entry.reported_by)}, expected vendor or independent`));
        }

        if (entry.score === undefined || entry.score === null || entry.score === "")
        {
            out.push(finding("error", "benchmark", `${where} has no \`score\``));
        }

        if (typeof entry.date !== "string" || !ISO_PARTIAL.test(entry.date))
        {
            out.push(finding("error", "benchmark", `${where}: \`date\` is ${JSON.stringify(entry.date)}, expected YYYY-MM-DD, YYYY-MM or YYYY`));
        }
    }

    return out;
}

/** At most two strengths, each attributed, linked and one line long. */
export function checkStrengths(strengths)
{
    const out = [];
    const list = Array.isArray(strengths) ? strengths : [];

    if (list.length > STRENGTHS_MAX)
    {
        out.push(finding("error", "strengths", `${list.length} entries, at most ${STRENGTHS_MAX}`));
    }

    for (const [index, entry] of list.entries())
    {
        if (!isMapping(entry))
        {
            out.push(finding("error", "strengths", `strengths[${index}] is not a mapping`));
            continue;
        }

        for (const key of ["text", "by", "url"])
        {
            if (typeof entry[key] !== "string" || entry[key].trim() === "")
            {
                out.push(finding("error", "strengths", `strengths[${index}] has no \`${key}\`${key === "by" ? " — an unattributed strength is the registry's own opinion, and it has none" : ""}`));
            }
        }

        if (typeof entry.text === "string" && entry.text.length > STRENGTH_BUDGET)
        {
            out.push(finding("warn", "budget", `strengths[${index}] is ${entry.text.length} characters, over ${STRENGTH_BUDGET}`));
        }
    }

    return out;
}

/**
 * The sources list against the fields: shape, kinds, `supports`, and the catalogue and
 * bulletin rules. `frontierLine` decides whether `released` may rest on a catalogue;
 * `isCommitted(path, date)` answers whether a snapshot with that date was ever committed.
 */
export function checkSources(model, { frontierLine, isCommitted, today })
{
    const out = [];
    const sources = Array.isArray(model.sources) ? model.sources : [];
    const valid = [];

    for (const [index, source] of sources.entries())
    {
        const where = `sources[${index}]${isMapping(source) && source.title ? ` ("${source.title}")` : ""}`;

        if (!isMapping(source))
        {
            out.push(finding("error", "source", `${where} is not a mapping`));
            continue;
        }

        for (const key of ["title", "url", "publisher", "kind", "date"])
        {
            if (typeof source[key] !== "string" || source[key].trim() === "")
            {
                out.push(finding("error", "source", `${where} has no \`${key}\``));
            }
        }

        if (source.kind !== undefined && !Object.hasOwn(KINDS, source.kind))
        {
            out.push(finding("error", "source", `${where}: \`kind\` is ${JSON.stringify(source.kind)}, expected ${Object.keys(KINDS).join(", ")}`));
        }

        if (typeof source.date === "string" && !ISO_PARTIAL.test(source.date))
        {
            out.push(finding("error", "source", `${where}: \`date\` is "${source.date}", expected YYYY-MM-DD, YYYY-MM or YYYY`));
        }

        if (typeof source.url === "string" && EDITION.test(source.url))
        {
            out.push(finding("error", "source", `${where} cites a bulletin edition — the bulletin is a lead; follow its link and cite that`));
        }

        if (source.kind === "catalogue")
        {
            if (!SNAPSHOTS.includes(source.url))
            {
                out.push(finding("error", "catalogue", `${where}: \`url\` is ${JSON.stringify(source.url)} — a catalogue is cited as ${SNAPSHOTS.join(" or ")}, never as the live site`));
            }
            else if (typeof source.date !== "string" || !ISO.test(source.date))
            {
                out.push(finding("error", "catalogue", `${where}: \`date\` must be the snapshot's own YYYY-MM-DD`));
            }
            else if (!isCommitted(source.url, source.date))
            {
                out.push(finding("error", "catalogue", `${where}: no committed version of ${source.url} carries \`date: ${source.date}\``));
            }
        }

        const supports = Array.isArray(source.supports) ? source.supports : null;

        if (!supports)
        {
            out.push(finding("error", "source", `${where}: \`supports\` must list the fields it backs`));
            continue;
        }

        for (const field of supports)
        {
            if (!SOURCED.includes(field) && !PER_ENTRY.includes(field))
            {
                out.push(finding("error", "supports", `${where} supports \`${field}\`, which ${FIELDS.includes(field) ? "is this site's own taxonomy and needs no source" : "is not a field"}`));
            }
            else if (isUnknown(field, model[field]))
            {
                out.push(finding("error", "supports", `${where} supports \`${field}\`, which is \`unknown\` — either the field has a value or the source is not for it`));
            }
        }

        valid.push(source);
    }

    for (const field of SOURCED)
    {
        if (!Object.hasOwn(model, field) || model[field] === null || isUnknown(field, model[field]))
        {
            continue;
        }

        const citing = valid.filter((source) => source.supports.includes(field));
        const accepted = citing.filter((source) => KINDS[source.kind]?.has(field) && !(field === "released" && frontierLine && source.kind === "catalogue"));

        if (accepted.length > 0)
        {
            continue;
        }

        if (field === "released" && frontierLine && citing.some((source) => source.kind === "catalogue"))
        {
            out.push(finding("error", "sources", "`released` in a frontier-tier line rests on a catalogue alone — the cycle verdict needs a `primary` source"));
        }
        else
        {
            const kinds = Object.keys(KINDS).filter((kind) => KINDS[kind].has(field)).join(", ");

            out.push(finding("error", "sources", `\`${field}\` holds ${model[field] === "none" ? "`none`" : "a value"} but no source of an accepted kind (${kinds}) lists it in \`supports\``));
        }
    }

    const statusDates = valid
        .filter((source) => source.supports.includes("status") && typeof source.date === "string" && ISO_PARTIAL.test(source.date))
        .map((source) => source.date);

    if (STATUSES.includes(model.status) && statusDates.length > 0)
    {
        const newest = statusDates.sort().at(-1);
        const age = daysBetween(newest, today);

        if (age > STATUS_MAX_AGE_DAYS)
        {
            out.push(finding("warn", "stale", `\`status\` rests on a source from ${newest}, ${age} days ago — status changes; re-check it`));
        }
    }

    return out;
}

/** Whole days from a (possibly partial) date to `today`; a partial date counts from its first day. */
function daysBetween(date, today)
{
    const [year, month = "01", day = "01"] = date.split("-");

    return Math.floor((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${year}-${month}-${day}T00:00:00Z`)) / 86_400_000);
}

/** Checks that need every model at once: aliases, `variant_of`. Returns findings keyed by id. */
export function checkRegistry(models)
{
    /** @type {Map<string, { check: string, level: string, message: string }[]>} */
    const out = new Map([...models.keys()].map((id) => [id, []]));
    const claims = new Map();
    const names = new Map();

    for (const [id, model] of models)
    {
        if (typeof model.name === "string") names.set(normalize(model.name), id);
    }

    for (const [id, model] of models)
    {
        for (const alias of Array.isArray(model.aliases) ? model.aliases : [])
        {
            const key = normalize(alias);
            const owner = names.get(key);

            if (owner && owner !== id)
            {
                out.get(id).push(finding("error", "alias", `alias "${alias}" is the name of ${owner}`));
            }

            if (claims.has(key) && claims.get(key) !== id)
            {
                out.get(id).push(finding("error", "alias", `alias "${alias}" is also claimed by ${claims.get(key)} — an alias belongs to exactly one model`));
            }
            else
            {
                claims.set(key, id);
            }
        }

        const parent = model.variant_of;

        if (typeof parent === "string" && parent !== "none")
        {
            if (!models.has(parent))
            {
                out.get(id).push(finding("error", "variant", `\`variant_of: ${parent}\` names no model in models/`));
            }
            else if (![undefined, "none"].includes(models.get(parent).variant_of))
            {
                out.get(id).push(finding("error", "variant", `\`variant_of: ${parent}\` is itself a variant — point at its base, ${models.get(parent).variant_of}`));
            }
        }
    }

    return out;
}

/**
 * The lines that count as frontier-tier: any line with a `frontier` model in it. A model
 * with no line is judged by its own tier.
 */
export function frontierLines(models)
{
    return new Set([...models.values()].filter((model) => model.tier === "frontier" && model.line !== "none").map((model) => model.line));
}

/** The name resolver: every normalized id, name and alias, mapped to its id. */
export function resolver(models)
{
    const map = new Map();

    for (const [id, model] of models)
    {
        for (const name of [id, model.name, ...(Array.isArray(model.aliases) ? model.aliases : [])])
        {
            if (typeof name === "string" && !map.has(normalize(name))) map.set(normalize(name), id);
        }
    }

    return map;
}

/** Names in an edition's "Models on the move" table that resolve to no id. Non-models are skipped. */
export function unresolvedNames(text, resolve)
{
    const missing = new Set();

    for (const { cells } of tableRows(text))
    {
        for (const name of modelNames(cells[0] ?? ""))
        {
            if (!resolve.has(normalize(name)) && !Object.hasOwn(NOT_A_MODEL, keyOf(name))) missing.add(name);
        }
    }

    return [...missing];
}

/** The first-party models.dev entry a model matches: by id, or by any alias, within its maker's provider. */
export function firstPartyEntry(id, model, snapshot)
{
    const provider = snapshot?.providers?.[MAKERS[model.maker]?.modelsDev];

    if (!provider) return null;

    const wanted = new Set([id, ...(Array.isArray(model.aliases) ? model.aliases : [])].map(normalize));

    return provider.models.find((entry) => wanted.has(normalize(entry.id))) ?? null;
}

/**
 * Fields resting on a catalogue that disagree with the maker's own entry in the newest
 * models.dev snapshot: the registry's daily fact-check feed. A field the snapshot does not
 * carry is not a disagreement.
 */
export function checkDrift(id, model, snapshot)
{
    const entry = firstPartyEntry(id, model, snapshot);

    if (!entry) return [];

    const sources = Array.isArray(model.sources) ? model.sources : [];
    const byCatalogue = (field) => sources.some((source) => source?.kind === "catalogue" && Array.isArray(source.supports) && source.supports.includes(field));
    const sameSet = (a, b) => Array.isArray(a) && Array.isArray(b) && [...a].sort().join() === [...b].sort().join();
    const out = [];
    const pairs = [
        ["context", model.context, entry.limit?.context],
        ["max_output", model.max_output, entry.limit?.output],
        ["tool_use", model.tool_use, entry.tool_call],
        ["released", model.released, entry.release_date],
        ["pricing.in", model.pricing?.in, entry.cost?.input],
        ["pricing.out", model.pricing?.out, entry.cost?.output],
        ["pricing.cached", model.pricing?.cached, entry.cost?.cache_read],
    ];

    for (const [label, ours, theirs] of pairs)
    {
        if (!byCatalogue(label.split(".")[0]) || ours === undefined || ours === "unknown" || theirs === undefined) continue;

        if (ours !== theirs)
        {
            out.push(finding("warn", "drift", `\`${label}\` is ${JSON.stringify(ours)}; models.dev's ${snapshot.date} snapshot says ${JSON.stringify(theirs)} (${entry.id})`));
        }
    }

    if (byCatalogue("modalities") && isMapping(model.modalities) && entry.modalities)
    {
        for (const [ours, theirs] of [["in", "input"], ["out", "output"]])
        {
            if (entry.modalities[theirs] && !sameSet(model.modalities[ours], entry.modalities[theirs]))
            {
                out.push(finding("warn", "drift", `\`modalities.${ours}\` is [${model.modalities[ours]}]; models.dev's ${snapshot.date} snapshot says [${entry.modalities[theirs]}] (${entry.id})`));
            }
        }
    }

    return out;
}

/**
 * Whether any committed version of a snapshot file carried `date`. Git's pickaxe finds
 * the commits that added or removed that exact line, without reading every version.
 */
export function committedSnapshot(file, date, cwd = ROOT)
{
    const hits = execFileSync("git", ["log", "--format=%H", "-S", `"date": "${date}"`, "--", file], { cwd, encoding: "utf8" });

    return hits.trim() !== "";
}

/** Today's local date, as the bulletin and the snapshot date it. */
function today()
{
    const now = new Date();

    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

/** The newest dated edition in `bulletins/`, as `[date, text]`, or null. */
function newestEdition()
{
    const files = fs.existsSync(BULLETINS) ? fs.readdirSync(BULLETINS).filter((file) => /\d{4}-\d{2}-\d{2}\.md$/.test(file)).sort() : [];
    const file = files.at(-1);

    return file ? [file.match(/(\d{4}-\d{2}-\d{2})/)[1], fs.readFileSync(path.join(BULLETINS, file), "utf8")] : null;
}

/** Print one group of findings the way `doctor:articles` does. */
function report(label, findings)
{
    console.log(`\n${label} — ${findings.length === 0 ? "clean" : `${findings.length} finding${findings.length === 1 ? "" : "s"}`}`);

    for (const { check, level, message } of findings)
    {
        console.log(`  ${level === "error" ? "✖" : "⚠"} ${check.padEnd(12)} ${message}`);
    }
}

async function main(argv)
{
    const args = parseArgv(argv);
    const files = fs.existsSync(SOURCE) ? fs.readdirSync(SOURCE).filter((entry) => entry.endsWith(".yaml")).sort() : [];

    if (files.length === 0)
    {
        console.log("models/ is empty — nothing to check until the seed writes the first model.");
        process.exit(0);
    }

    const models = new Map();
    const findings = new Map();

    for (const file of files)
    {
        const id = file.replace(/\.yaml$/, "");
        const { error, model } = readModel(fs.readFileSync(path.join(SOURCE, file), "utf8"));

        findings.set(id, error ? [finding("error", "yaml", `${file} ${error}`)] : []);
        if (model) models.set(id, model);
    }

    const cache = new Map();
    const isCommitted = (file, date) =>
    {
        if (!cache.has(`${file}@${date}`)) cache.set(`${file}@${date}`, committedSnapshot(file, date));

        return cache.get(`${file}@${date}`);
    };
    const snapshotFile = path.join(ROOT, SNAPSHOTS[0]);
    const snapshot = fs.existsSync(snapshotFile) ? JSON.parse(fs.readFileSync(snapshotFile, "utf8")) : null;
    const frontier = frontierLines(models);
    const shared = checkRegistry(models);
    const context = { isCommitted, today: today() };

    for (const [id, model] of models)
    {
        const frontierLine = model.line === "none" ? model.tier === "frontier" : frontier.has(model.line);

        findings.get(id).push(
            ...checkFields(model, id),
            ...checkBenchmarks(model.benchmarks),
            ...checkStrengths(model.strengths),
            ...checkSources(model, { ...context, frontierLine }),
            ...shared.get(id),
            ...checkDrift(id, model, snapshot),
        );
    }

    const chosen = [...findings].filter(([id]) => !args.only || id === args.only);

    if (chosen.length === 0)
    {
        console.error(`No model matched${args.only ? ` for ${args.only}` : ""} in ${SOURCE}.`);
        process.exit(1);
    }

    for (const [id, list] of chosen) report(id, list);

    const all = chosen.flatMap(([, list]) => list);

    // The registry-wide check reads the archive, not one file, so it runs only on a full sweep.
    if (!args.only)
    {
        const edition = newestEdition();
        const missing = edition ? unresolvedNames(edition[1], resolver(models)) : [];
        const registry = missing.map((name) => finding("warn", "unresolved", `"${name}" in the ${edition[0]} edition's table resolves to no id — add a model or an alias`));

        report("registry", registry);
        all.push(...registry);
    }

    const errors = all.filter((entry) => entry.level === "error").length;
    const warnings = all.filter((entry) => entry.level === "warn").length;

    console.log(`\n${chosen.length} model${chosen.length === 1 ? "" : "s"} checked: ${errors} error${errors === 1 ? "" : "s"}, ${warnings} warning${warnings === 1 ? "" : "s"}.`);
    process.exit(errors > 0 ? 1 : 0);
}

// Guarded so the tests can import the checks without running one.
if (process.argv[1] === fileURLToPath(import.meta.url))
{
    await main(process.argv.slice(2));
}
