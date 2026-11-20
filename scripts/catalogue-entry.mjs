#!/usr/bin/env node
/**
 * Print a maker's own models.dev entry from the committed snapshot, with the date to cite it by.
 *
 * Run: pnpm run catalogue -- --maker=openai --id=gpt-6.2-sol
 *      pnpm run catalogue -- --maker=openai --search=6.2      # entries whose id or name contains it
 *
 * For the registry task (tasks/update-model-registry.md). The snapshot lists most models
 * twice, under the maker and under OpenCode Zen, which resells them at its own prices, so a
 * grep for the id finds both and the wrong one is easy to read. A `catalogue` source may cite
 * only the maker's entry, and only by the snapshot's `date`; this prints exactly that.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { parseArgv } from "./doctor.mjs";
import { normalize } from "./model-names.mjs";
import { MAKERS } from "./snapshot-models.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SNAPSHOT = "data/snapshots/models-dev.json";

/**
 * The entries of one maker's first-party provider that match an exact id, or contain a search string.
 * @param {{ providers?: Record<string, { models: { id: string, name?: string }[] }> }} snapshot
 * @param {string} maker
 * @param {{ id?: string, search?: string }} query
 */
export function findEntries(snapshot, maker, { id, search })
{
    const models = snapshot.providers?.[MAKERS[maker]?.modelsDev]?.models ?? [];

    if (id) return models.filter((entry) => entry.id === id);

    const wanted = normalize(search ?? "");

    return models.filter((entry) => normalize(entry.id).includes(wanted) || normalize(entry.name ?? "").includes(wanted));
}

function main(argv)
{
    const args = parseArgv(argv);

    if (!MAKERS[args.maker] || (typeof args.id !== "string" && typeof args.search !== "string"))
    {
        console.error(`usage: pnpm run catalogue -- --maker=<${Object.keys(MAKERS).join("|")}> (--id=<models.dev id> | --search=<text>)`);

        return 2;
    }

    const snapshot = JSON.parse(fs.readFileSync(path.join(ROOT, SNAPSHOT), "utf8"));
    const entries = findEntries(snapshot, args.maker, args);

    console.log(JSON.stringify({ cite: { url: SNAPSHOT, date: snapshot.date }, provider: MAKERS[args.maker].modelsDev, entries }, null, 2));

    return entries.length > 0 ? 0 : 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
{
    process.exitCode = main(process.argv.slice(2));
}
