// Removes every generated artifact in the repo, so the next build starts cold.
// Deliberately dependency-free (no rimraf): node:fs covers this on every platform
// the repo supports.

import { rmSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// `.sessions/` is agent transcript data, not build output, and never belongs here.
const TARGETS =
[
    ".next",              // dev server state + production build
    "out",                // static export, including out/_pagefind
    ".eslintcache",
    "tsconfig.tsbuildinfo",
];

const DEV_LOCK = ".next/dev/lock";

const force = process.argv.includes("--force");

const exists = path =>
{
    try { statSync(path); return true; }
    catch { return false; }
};

// Deleting .next under a live `next dev` leaves it serving from a directory that
// no longer exists, and frees its lock so a second instance starts on top of the
// first. The lock also survives a crash, so this is a warning with an override
// rather than a hard stop.
if (!force && exists(join(repoRoot, DEV_LOCK)))
{
    console.error(`refusing to clean: ${DEV_LOCK} exists, so a dev server may be running.`);
    console.error("Stop it first, or re-run with --force if the lock is stale.");
    process.exitCode = 1;
}
else
{
    let removed = 0;

    for (const target of TARGETS)
    {
        const path = join(repoRoot, target);

        // Checked first so the output reports what actually went, rather than
        // claiming to have removed paths that were never there.
        if (!exists(path)) { continue; }

        rmSync(path, { recursive: true, force: true });
        console.log(`removed ${target}`);
        removed += 1;
    }

    console.log(removed === 0 ? "nothing to clean" : `cleaned ${removed} path(s)`);
}
