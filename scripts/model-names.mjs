/**
 * The pure half of reading model names out of the bulletins: table rows, name splitting, the
 * clustering key, and the resolver that maps a name to a registry id.
 *
 * Its own module, with no `node:` import, because three consumers need it and one of them is
 * the site: `app/(site)/model-source.ts` builds the "In the bulletin" timeline with the same
 * resolver `doctor:models` warns from, and a Next bundle cannot pull in `doctor-models.mjs`
 * (child_process, `import.meta.url` paths) to get it.
 */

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
    // Models the archive invented by misreading a list. Google's 2026-09-01 changelog says
    // "Gemini 3.7 Flash, 3.6 Flash and 3.5 Flash-Lite"; its only 3.8 Flash-Lite is the TTS model.
    "gemini 3.6 flash lite": "misreading",
    "gemini 3.7 flash lite": "misreading",
    "gemini 3.8 flash lite": "misreading",
    "gemini 4": "family",
    "gpt 5 family": "family",
    // Speech, audio, image, video and embedding models: outside the registry's scope.
    "gemini transcribe 1": "out of scope",
    "gemini transcribe live 1": "out of scope",
    "gemini live 1": "out of scope",
    "duplex 1": "out of scope",
    "gpt live 1.2": "out of scope",
    "lyria 4": "out of scope",
    "nano banana 3": "out of scope",
    "muse video 2": "out of scope",
    "happywan": "out of scope",
    "mistral multimodal embed": "out of scope",
    "cellgemma": "out of scope",                // predicts cell responses; not general-purpose
    "gemini decision 2": "out of scope",        // scores options, writes no text (GitHub issue #4)
    "o 3": "out of scope",                      // deprecated before it had a file (GitHub issue #24)
    "openai eim 1": "out of scope",             // an internal experiment, never released
    "next olmo": "out of scope",                // Ai2 is not one of the registry's makers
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

    for (const part of name.split(/\s+[/+&]\s+/))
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

/** Fold a name, id or alias into one comparable form: lower-case, punctuation runs to `-`. */
export function normalize(name)
{
    return String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Parse one model file; YAML that does not parse, or is not a mapping, is an error. */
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
