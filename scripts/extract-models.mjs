#!/usr/bin/env node
/**
 * Turn every "Models on the move" row in `bulletins/` into a candidate model list.
 *
 * Run: node scripts/extract-models.mjs
 *
 * One-off groundwork for the models registry (plan-008, work item `extract`). The table
 * is prose, not data: one model appears as `Astra` and `GPT-6 Astra`, `Qwen3.8-Max` and
 * `Qwen 3.8 Max`, and some rows name five models at once. This script does the
 * mechanical half of reconciling that — split rows that name several models, expand
 * variant lists, normalise spelling into a key — and leaves the semantic half to the
 * explicit tables below, where a reviewer can read and overrule every decision.
 *
 * Writes `data/model-extract/rows.json` (one record per row) and
 * `data/model-extract/candidates.md` (the proposed canonical list). Nothing it writes is
 * read by the site; the registry that follows is authored, not generated from this.
 */
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const BULLETINS = join(ROOT, "bulletins");
const OUT = join(ROOT, "data", "model-extract");
const SECTION = /^##\s.*Models on the move/;

/** Brand words that some rows prefix and others omit; dropped from the key only. */
const KEY_PREFIXES = ["claude", "meta", "xiaomi", "huawei", "nari", "poolside"];

/**
 * Keys normalisation cannot merge, mapped to the key they belong to. Each line is a
 * judgement read off the rows themselves, so each says why.
 */
const ALIASES = {
    "astra": "gpt 6 astra",                     // OpenAI's own rows use both from Sep on
    "luna": "gpt 5.6 luna",                     // 2026-08-22: "replacing Sol medium", a 5.6 tier
    "mythos": "mythos 5",                       // "Mythos (Preview)", Jul 29–30, gated to Glasswing
    "deepseek flash": "deepseek 4 flash",       // 2026-07-08, before the 0731 snapshot
    "neon 4b": "castform",                      // "Castform / Neon 4B" is one model, two names
    "qwen 3.8 2.4t": "qwen 3.8",                // "Qwen 3.8 (2.4T)" and "Qwen3.8-2.4T"
    "seed mega model": "seed mega",
    "gemini 3.8 flash tts": "gemini 3.8 tts",
    "jev system one": "jev",                    // TypeSafe's Jev; "System One" is the product line
    "kimi k 3 256k": "kimi k 3",                // a context variant, not a release
    "soofi s 30b a3b": "soofi s",
    "ornith 1.5 35b a3b": "ornith 1.5",
    "bonsai 27b": "ternary bonsai 2 27b",       // PrismML's ternary 27B, named both ways
    "muse glimmer": "muse glimmer 30b",         // 2026-08-21 "Meta Muse Glimmer", the same 30B
};

/**
 * Keys that are in the table but are not one model: chips, results, families, people.
 * They stay in the report so the count is honest, under their own heading.
 */
export const NOT_A_MODEL = {
    "anthropic chip team": "chip",
    "jalapeño": "chip",
    "m 5 ultra": "chip",
    "peerium": "chip",
    "taalas hardcore models": "chip",
    "hc 1": "chip",
    "jacobian counterexample": "result",
    "enzyme discovery": "result",
    "openai internal math model": "result",
    "ternary llm <1.58 bit": "research",
    "deepseek": "family",
    "qwen family": "family",
    "gemini": "family",
    "nemotron": "family",
    "gpt 5.6": "family",
    "apple china model": "unnamed",
};

/** A row's cells, trimmed, or null when the line is not a table body row. */
function cells(line)
{
    if (!line.startsWith("|") || /^\|\s*-/.test(line)) return null;

    return line.split("|").slice(1, -1).map((cell) => cell.trim());
}

/** Every "Models on the move" body row in one edition, with its line number. */
export function tableRows(text)
{
    const rows = [];
    const lines = text.split("\n");
    let inSection = false;
    let header = false;

    for (const [index, line] of lines.entries())
    {
        if (SECTION.test(line)) { inSection = true; continue; }
        if (!inSection) continue;
        if (line.startsWith("## ")) break;

        const row = cells(line);
        if (!row) continue;
        if (!header) { header = true; continue; }

        rows.push({ cells: row, line: index + 1 });
    }

    return rows;
}

/** The names a model cell carries: bold text, with parenthetical variant lists expanded. */
export function modelNames(cell)
{
    const plain = cell.replace(/`/g, "");
    const bold = plain.match(/\*\*(.+?)\*\*/);
    let name = bold ? bold[1] : plain;
    const after = bold ? plain.slice(bold.index + bold[0].length).trim() : "";

    // `**GPT-5.6** (Sol/Terra/Luna)`: a trailing list of capitalised words is a variant list.
    const variantList = /^\(([A-Z][a-z]+(?:\s*\/\s*[A-Z][a-z]+)+)\)$/.exec(after);
    if (variantList) name = `${name} ${variantList[1].replace(/\s+/g, "")}`;

    name = name.replace(/\s*\((?:[A-Z][a-z]+(?:\s*\/\s*[A-Z][a-z]+)+)\)/, (match) => ` ${match.replace(/[()\s]/g, "")}`);
    name = name.replace(/\s*\([^)]*\)/g, "").replace(/["“”]/g, "").trim();

    const names = [];
    let previous = null;

    for (const part of name.split(/\s+[/+]\s+/))
    {
        for (const expanded of expand(part.trim(), previous)) names.push(expanded);
        previous = names.at(-1);
    }

    return names;
}

/** One `/`-separated part, completed from the name before it and with slash lists expanded. */
function expand(part, previous)
{
    let full = part;

    if (previous)
    {
        const prior = previous.split(" ");
        const version = prior.findIndex((token) => /\d/.test(token));

        // `Gemini 2.5 Pro / 3 Flash`: the family carries over.
        if (/^\d/.test(part)) full = `${prior[0]} ${part}`;
        // `GPT-5.6 Luna / Terra`: everything through the version carries over.
        else if (!/[\d\s]/.test(part) && version >= 0 && prior.length > version + 1) full = [...prior.slice(0, version + 1), part].join(" ");
    }

    const tokens = full.split(" ");
    const slashed = tokens.findIndex((token) => token.includes("/"));
    if (slashed < 0) return [full];

    const options = tokens[slashed].split("/");
    // `Sol/Terra/Luna` and `3.7/3.6/3.5` expand; `Alibaba/Qwen` would not be in a model cell.
    if (!options.every((option) => /^[A-Z][a-z]+$/.test(option) || /^\d+(\.\d+)?$/.test(option))) return [full];

    return options.map((option) => [...tokens.slice(0, slashed), option, ...tokens.slice(slashed + 1)].join(" "));
}

/** The spelling-independent key a name clusters under. */
export function keyOf(name)
{
    let key = name.toLowerCase()
        .replace(/[-_]/g, " ")
        .replace(/([a-z])(\d)/g, "$1 $2")
        .replace(/\bv\s*(\d)/g, "$1")
        .replace(/\s+/g, " ")
        .trim();

    for (const prefix of KEY_PREFIXES)
    {
        if (key.startsWith(`${prefix} `)) key = key.slice(prefix.length + 1);
    }

    return ALIASES[key] ?? key;
}

/** Plain-text maker, with the qualifiers some rows add stripped for counting. */
function makerOf(cell)
{
    return cell.replace(/\*\*/g, "").replace(/\s*\([^)]*\)/g, "").trim();
}

/** Every http(s) URL in a cell. */
function urls(cell)
{
    return [...cell.matchAll(/https?:\/\/[^\s)\]]+/g)].map((match) => match[0]);
}

/** Spec signals a row gives, so the report can say how thin the archive is. */
function specs(status)
{
    return {
        context: /\b\d+(\.\d+)?\s*[MKk]\b[^|]{0,12}(context|ctx|tokens?)|\bcontext\b/i.test(status),
        price: /\$\d[\d.]*\s*\/\s*\$\d/.test(status),
    };
}

/** Benchmarks to count across the whole archive, prose included, for the `decide` proposal. */
const BENCHMARKS = {
    "ARC-AGI": /ARC-AGI/i,
    "Aider Polyglot": /Aider[\s-]*Polyglot/i,
    "BrowseComp": /BrowseComp/i,
    "GDPval": /GDPval/i,
    "GPQA": /GPQA/i,
    "Humanity's Last Exam": /Humanity.s Last Exam|\bHLE\b/i,
    "LiveCodeBench": /LiveCodeBench/i,
    "METR time horizon": /\bMETR\b/,
    "MLE-bench": /MLE-bench/i,
    "OSWorld": /OSWorld/i,
    "SWE-Lancer": /SWE-Lancer/i,
    "SWE-bench Pro": /SWE-bench Pro/i,
    "SWE-bench Verified": /SWE-bench Verified/i,
    "SWE-bench (any)": /SWE-bench/i,
    "Terminal-Bench": /Terminal[\s-]*Bench/i,
    "τ-bench / tau-bench": /τ[²2]?-bench|tau[²2]?[\s-]*bench/i,
};

/** Rows, clusters and benchmark counts for the whole archive. */
export async function extract()
{
    const files = (await readdir(BULLETINS)).filter((file) => /\d{4}-\d{2}-\d{2}\.md$/.test(file)).sort();
    const rows = [];
    const benchmarks = Object.fromEntries(Object.keys(BENCHMARKS).map((name) => [name, new Set()]));
    let editionsWithTable = 0;

    for (const file of files)
    {
        const date = file.match(/(\d{4}-\d{2}-\d{2})/)[1];
        const text = await readFile(join(BULLETINS, file), "utf8");
        const found = tableRows(text);
        if (found.length) editionsWithTable++;

        for (const [name, pattern] of Object.entries(BENCHMARKS)) if (pattern.test(text)) benchmarks[name].add(date);

        for (const { cells: [model = "", maker = "", status = "", source = ""], line } of found)
        {
            const names = modelNames(model);
            rows.push({
                date,
                keys: names.map(keyOf),
                line,
                maker: makerOf(maker),
                model,
                names,
                specs: specs(status),
                status,
                urls: urls(source),
            });
        }
    }

    return { benchmarks, editions: files.length, editionsWithTable, rows };
}

/** Rows grouped by key, each with its spellings, makers, dates and kind. */
export function cluster(rows)
{
    const clusters = new Map();

    for (const row of rows)
    {
        row.names.forEach((name, index) =>
        {
            const key = row.keys[index];
            const entry = clusters.get(key) ?? { dates: new Set(), key, kind: NOT_A_MODEL[key] ?? "model", makers: new Map(), rows: 0, spellings: new Map(), urls: new Set() };
            entry.rows++;
            entry.dates.add(row.date);
            entry.spellings.set(name, (entry.spellings.get(name) ?? 0) + 1);
            entry.makers.set(row.maker, (entry.makers.get(row.maker) ?? 0) + 1);
            for (const url of row.urls) entry.urls.add(url);
            clusters.set(key, entry);
        });
    }

    return [...clusters.values()].map((entry) =>
    {
        const spellings = [...entry.spellings.entries()].sort((a, b) => b[1] - a[1] || b[0].length - a[0].length);
        // The most frequent spelling names the model, unless another spelling is it with a
        // prefix: "GPT-6 Astra" over the more frequent "Astra", "Claude Mythos 5" over "Mythos 5".
        const names = spellings.map(([name]) => name);
        const canonical = names.find((name) => names.some((other) => name.endsWith(` ${other}`))) ?? names[0];
        const dates = [...entry.dates].sort();

        return {
            canonical,
            editions: dates.length,
            first: dates[0],
            key: entry.key,
            kind: entry.kind,
            last: dates.at(-1),
            maker: [...entry.makers.entries()].sort((a, b) => b[1] - a[1])[0][0],
            makers: [...entry.makers.keys()],
            rows: entry.rows,
            spellings: spellings.map(([name, count]) => ({ count, name })),
            urls: entry.urls.size,
        };
    }).sort((a, b) => b.rows - a.rows || a.canonical.localeCompare(b.canonical));
}

/** The candidate report as markdown. */
function report({ benchmarks, editions, editionsWithTable, rows }, clusters)
{
    const models = clusters.filter((entry) => entry.kind === "model");
    const others = clusters.filter((entry) => entry.kind !== "model");
    const rawNames = new Set(rows.map((row) => row.model.replace(/\*\*/g, "").trim()));
    const makers = new Map();
    for (const row of rows) makers.set(row.maker, (makers.get(row.maker) ?? 0) + 1);
    const latest = rows.at(-1).date;
    const recentFrom = [...new Set(rows.map((row) => row.date))].sort().at(-30);
    const cell = (text) => text.replace(/\|/g, "\\|");

    const lines = [
        "# Models on the move: candidate list",
        "",
        `Generated by \`node scripts/extract-models.mjs\` from \`bulletins/\` through ${latest}. Plan-008, work item \`extract\`.`,
        "Nothing here is published or read by the site. It is the input to `contract` and `seed`, and every merge below is a proposal.",
        "",
        "## Counts",
        "",
        `- **${rows.length} rows** in ${editionsWithTable} of ${editions} editions.`,
        `- **${rawNames.size} distinct model-cell strings**, which become **${clusters.length} clusters**: ${models.length} models and ${others.length} entries that are not one model.`,
        `- **${makers.size} distinct maker strings.**`,
        `- **${rows.filter((row) => row.names.length > 1).length} rows name more than one model** (split here; counted once per model).`,
        `- **${rows.filter((row) => row.specs.price).length} rows give a \`$in/$out\` price**, ${rows.filter((row) => row.specs.context).length} mention context. Specs cannot be harvested from the archive.`,
        `- **${models.filter((entry) => entry.last >= recentFrom).length} models appear in the last 30 editions** — the \`seed\` scope before the frontier filter.`,
        "",
        "The plan measured 719 rows in 87 editions. The difference is 2026-09-26, whose table is the only one with no bold in the Model cell: its 5 rows are real and counted here.",
        "",
        "## How the clusters were made",
        "",
        "1. The bold text in the Model cell is the name. A parenthetical is a qualifier and is dropped — `Kimi K3 (2.8T)` is Kimi K3 — unless it is a list of capitalised words, which is a variant list: `GPT-5.6 (Sol/Terra/Luna)` is three models.",
        "2. `A / B` and `A + B` split into separate models. A part that starts with a digit takes the family from the part before (`Gemini 2.5 Pro / 3 Flash`); a single word takes everything through the version (`GPT-5.6 Luna / Terra`).",
        "3. The key lower-cases, treats `-` as a space, splits letters from digits and drops a `v` before a version, so `Qwen3.8-Max`, `Qwen 3.8 Max`, `MiMo v2.6` and `Xiaomi Mimo 2.6` meet. A brand prefix some rows carry (`Claude`, `Meta`, `Xiaomi`) is dropped from the key.",
        "4. The `ALIASES` table in the script merges what spelling cannot, one commented line each — `Astra` into `GPT-6 Astra` is the important one.",
        "5. The canonical name is the most frequent spelling, unless another spelling is it with a prefix: `GPT-6 Astra` (20 rows) over `Astra` (22), `Claude Mythos 5` over `Mythos 5`. Official spelling (`Qwen3.8-Max` or `Qwen 3.8 Max`) is for `seed` to settle against the maker's own page.",
        "",
        "## Proposed canonical models",
        "",
        "Sorted by rows. **Maker** is the most frequent maker string; the alternatives are listed so `contract` can fix one spelling per maker.",
        "",
        "| Canonical | Maker | Rows | Editions | First | Last | Spellings (rows) | Maker strings |",
        "|---|---|--:|--:|---|---|---|---|",
        ...models.map((entry) => `| ${cell(entry.canonical)} | ${cell(entry.maker)} | ${entry.rows} | ${entry.editions} | ${entry.first} | ${entry.last} | ${cell(entry.spellings.map((spelling) => `${spelling.name} (${spelling.count})`).join("; "))} | ${entry.makers.length > 1 ? cell(entry.makers.join("; ")) : ""} |`),
        "",
        "## Not one model",
        "",
        "Chips, results, families and roundup rows that sat in the table. The registry should not get an id for these; a `family` entry is a hint for `line`, not a model.",
        "",
        "| Entry | Kind | Rows | First | Last |",
        "|---|---|--:|---|---|",
        ...others.map((entry) => `| ${cell(entry.canonical)} | ${entry.kind} | ${entry.rows} | ${entry.first} | ${entry.last} |`),
        "",
        "## Maker strings",
        "",
        "| Maker string | Rows |",
        "|---|--:|",
        ...[...makers.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([maker, count]) => `| ${cell(maker)} | ${count} |`),
        "",
        "## Benchmarks named anywhere in the archive",
        "",
        "For `decide`, which asked extract to propose a benchmark set with coding and agent work first. Counted as editions whose text names the benchmark anywhere, not only in the table.",
        "",
        "| Benchmark | Editions | Last seen |",
        "|---|--:|---|",
        ...Object.entries(benchmarks).sort((a, b) => b[1].size - a[1].size).map(([name, dates]) => `| ${name} | ${dates.size} | ${dates.size ? [...dates].sort().at(-1) : "—"} |`),
        "",
    ];

    return lines.join("\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url))
{
    const result = await extract();
    const clusters = cluster(result.rows);

    await mkdir(OUT, { recursive: true });
    await writeFile(join(OUT, "rows.json"), `${JSON.stringify(result.rows, null, 2)}\n`);
    await writeFile(join(OUT, "candidates.md"), report(result, clusters));

    console.log(`${result.rows.length} rows, ${clusters.length} clusters → data/model-extract/`);
}
