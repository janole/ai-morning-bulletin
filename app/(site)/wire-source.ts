import fs from "node:fs";
import path from "node:path";

import { parseWire, WIRE_FILENAME, type WireUpdate, wireUpdates } from "../../scripts/wire.mjs";

export type { WireUpdate };

/* A literal, not `WIRE_DIR`: Turbopack traces the files a build reads, and a path built from
   an imported constant widens its pattern to the whole repository. */
const WIRE = path.join(process.cwd(), "wire");

/**
 * Every day's wire, by date, read from `wire/` at build time.
 *
 * Read from where it sits, like the articles: a wire file is YAML with no prose to escape, so
 * it needs no compile step into `content/`. `wireUpdates` drops what would print half-empty;
 * `pnpm run doctor:wire` is what fails a file for it before it is committed.
 */
export function listWire(): Map<string, WireUpdate[]>
{
    wire ??= readWire();

    return wire;
}

let wire: Map<string, WireUpdate[]> | undefined;

function readWire(): Map<string, WireUpdate[]>
{
    const days = new Map<string, WireUpdate[]>();

    for (const entry of fs.existsSync(WIRE) ? fs.readdirSync(WIRE).sort() : [])
    {
        const date = WIRE_FILENAME.exec(entry)?.[1];

        if (date)
        {
            const updates = wireUpdates(parseWire(fs.readFileSync(path.join(WIRE, entry), "utf8")).value);

            if (updates.length > 0)
            {
                days.set(date, updates);
            }
        }
    }

    return days;
}

/** The latest wire time per story on one day: what a card says when its story moved since the morning. */
export function wireTimes(updates: WireUpdate[]): Map<string, string>
{
    const times = new Map<string, string>();

    for (const update of updates)
    {
        for (const item of update.items)
        {
            times.set(item.story, update.time);
        }
    }

    return times;
}
