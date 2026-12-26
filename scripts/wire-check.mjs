#!/usr/bin/env node
/**
 * Decide what a wire update's cards are published as, from the report of the run that checked them.
 *
 * Run: pnpm run wire:verdicts      (what today's report would do to each card; changes nothing)
 *
 * A wire update with a card gets a second agent run before it is published. That run
 * (`tasks/check-wire-cards.md`, profile `wire-check`) opens each card's source in a browser and
 * writes one verdict per card to `reviews/wire/<date>-<HHMM>.yaml`:
 *
 *     cards:
 *       - story: openai-gpt-6-astra
 *         verdict: correct                 # keep, correct, line or drop
 *         source: blocked                  # read, or blocked by a paywall, a robot check, a blank page
 *         pages:                           # what was opened and read, and what it says
 *           - url: https://example.com/other-report
 *             shows: Every fact in the card except the price, which it gives as $3.
 *         changes:                         # on correct only
 *           - { field: why, before: $2, after: $3 }
 *         reason: The price was wrong.     # required unless the verdict is keep
 *
 * The run never edits the wire file. This module applies the verdicts, so a checking run can
 * only ever shorten an update or change words inside a card, and it takes nothing on trust: a
 * card stays a card only if the run's own transcript shows the pages were opened. The
 * operator's rule (2026-12-25): the cited page if it can be read; if it is blocked, a search
 * must return its exact link, and a page on another site must confirm the facts. Anything else,
 * a failed run and a missing verdict included, makes the card the plain line it also is.
 *
 * `scripts/publish-wire.mjs` calls `checkCards` and publishes what it returns. The report is
 * then rewritten as the record of the check: each card's outcome beside the run's own words.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import YAML from "yaml";

import { todayIn } from "./publish-bulletin.mjs";
import { CHECK_PROFILE, flat, malformedEntry, newestCheckFacts, nonEmpty, readReport, runChecker, unconfirmed, VERDICTS } from "./source-check.mjs";
import { isCard, parseWire, WIRE_CARD_KEYS, wirePath } from "./wire.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** The task that checks an update's cards, and the profile it runs under. */
export const CHECKER = { profile: CHECK_PROFILE, task: "tasks/check-wire-cards.md" };

/** The fields a correction may touch. Never `url`: every link stays the writer's, from the writer's transcript. */
const CORRECTABLE = ["title", "line", "headline", "why", "analysis"];

/** The repository-relative path of the report on one update's cards. */
export function reportPath(date, time)
{
    return `reviews/wire/${date}-${time.replace(":", "")}.yaml`;
}

/** What is wrong with the shape of one report entry, or nothing. */
function malformed(entry)
{
    const changes = entry.changes ?? [];

    if (!Array.isArray(changes)) return "`changes` is not a list";
    if (VERDICTS.includes(entry.verdict) && entry.verdict !== "correct" && changes.length > 0) return `a \`${entry.verdict}\` verdict carries changes; only \`correct\` may`;

    return malformedEntry(entry) ?? (entry.verdict === "correct" && changes.length === 0 ? "it is a correction with no `changes`" : undefined);
}

/** The card with every change applied, or why one does not fit. */
function corrected(item, changes)
{
    const fields = {};

    for (const change of changes)
    {
        const { after, before, field } = change ?? {};

        if (!CORRECTABLE.includes(field) || !nonEmpty(item[field])) return { problem: `a change names \`${field}\`, which is not text this card has` };
        if (!nonEmpty(before) || typeof after !== "string") return { problem: `a change to \`${field}\` has no \`before\` or no \`after\`` };

        const now = fields[field] ?? flat(item[field]).trim();
        const found = now.split(flat(before)).length - 1;

        if (found !== 1) return { problem: `a change to \`${field}\` quotes text that is there ${found === 0 ? "nowhere" : `${found} times`}` };

        fields[field] = flat(now.replace(flat(before), () => flat(after))).trim();

        if (fields[field] === "") return { problem: `a change leaves \`${field}\` empty` };
    }

    return { fields };
}

/**
 * What each item of an update is published as.
 *
 * `outcome` is `plain` for an item that was never a card, else `kept`, `corrected`, `line` (the
 * card fields go, `lead` among them) or `dropped`. `note` says why a verdict was overruled.
 *
 * A card that loses its fields keeps its `line`, so one case needs more care: if the check had
 * a change for the `line` or the `title` and that change cannot be used, the text is known to be
 * wrong and the item is dropped instead.
 *
 * @param {{ items: Record<string, any>[] }} update
 * @param {unknown} report the parsed report, or undefined when there is none
 * @param {{ failed?: boolean, linked: Set<string>, read: Set<string> }} facts what the run did; `failed` when it did not end well
 */
export function settle(update, report, facts)
{
    const entries = Array.isArray(report?.cards) ? report.cards : [];

    return update.items.map((item) =>
    {
        if (!isCard(item)) return { item, outcome: "plain" };

        const mine = entries.filter((entry) => entry?.story === item.story);
        const settled = (outcome, note, fields) => ({ ...mine.length === 1 ? { entry: mine[0] } : {}, ...fields ? { fields } : {}, item, ...note ? { note } : {}, outcome });
        const lineWrong = mine.some((entry) => Array.isArray(entry.changes) && entry.changes.some((change) => change?.field === "line" || change?.field === "title"));
        const demote = (note) => (lineWrong ? settled("dropped", `${note}; the check had found its line or title wrong, so not even the line is published`) : settled("line", note));

        /* Taking something away needs no proof, so a drop counts even from a run that then failed. */
        if (mine.some((entry) => entry.verdict === "drop")) return settled("dropped");
        if (facts.failed) return demote("the checking run failed");
        if (mine.length === 0) return demote("the check gave no verdict on it");
        if (mine.length > 1) return demote("the check gave more than one verdict on it");

        const [entry] = mine;
        const wrong = malformed(entry);

        if (wrong) return demote(`its verdict cannot be used: ${wrong}`);
        if (entry.verdict === "line") return settled("line");

        const doubt = unconfirmed(item, entry, facts);

        if (doubt) return demote(doubt);
        if (entry.verdict === "keep") return settled("kept");

        const { fields, problem } = corrected(item, entry.changes);

        return problem ? demote(`its correction cannot be used: ${problem}`) : settled("corrected", undefined, fields);
    });
}

/**
 * The wire file's text with its last update as settled, or undefined when nothing of it is left.
 *
 * Edits the parsed document rather than writing the value back, so the updates above, which are
 * published, keep their text.
 *
 * @param {string} draft
 * @param {ReturnType<typeof settle>} outcomes
 */
export function applyOutcomes(draft, outcomes)
{
    if (outcomes.every(({ outcome }) => outcome === "dropped")) return undefined;
    if (outcomes.every(({ outcome }) => outcome === "plain" || outcome === "kept")) return draft;

    const document = YAML.parseDocument(draft);
    const at = ["updates", document.toJS().updates.length - 1, "items"];

    for (const [index, { fields, outcome }] of [...outcomes.entries()].reverse())
    {
        if (outcome === "dropped") document.deleteIn([...at, index]);
        if (outcome === "line") for (const key of WIRE_CARD_KEYS) document.deleteIn([...at, index, key]);
        for (const [key, value] of Object.entries(fields ?? {})) document.setIn([...at, index, key], value);
    }

    return document.toString({ lineWidth: 0 });
}

/** The record the report becomes: what was published, beside what the check said and, for a changed card, the draft. */
function record({ date, outcomes, problem, time, transcript })
{
    return YAML.stringify({
        wire: wirePath(date),
        update: time,
        run: transcript ?? "no transcript",
        ...problem ? { problem } : {},
        cards: outcomes.filter(({ outcome }) => outcome !== "plain").map(({ entry, item, note, outcome }) => ({
            story: item.story,
            url: item.url,
            published: outcome === "line" ? "as a plain line" : outcome,
            ...note ? { note } : {},
            check: entry ?? "none",
            ...outcome === "kept" ? {} : { draft: item },
        })),
    }, { lineWidth: 0 });
}

/**
 * Have the cards of a draft's last update checked, and settle them.
 *
 * `run` runs the checking task and returns its exit code. Returns the text to publish
 * (undefined when every item was dropped), the record's path and each item's outcome. The
 * wire file itself is left as the writer wrote it, and put back if the run touched it.
 *
 * @param {{ date: string, draft: string, root?: string, run: (task: string) => number }} options
 */
export function checkCards({ date, draft, root = ROOT, run })
{
    const update = parseWire(draft).value.updates.at(-1);
    const report = reportPath(date, update.time);
    const { facts, problem, transcript, value } = runChecker({ report, root, run, source: wirePath(date), task: CHECKER.task, text: draft });
    const outcomes = settle(update, value, { ...facts, failed: problem !== undefined });

    fs.writeFileSync(path.join(root, report), record({ date, outcomes, problem, time: update.time, transcript }));

    return { outcomes, problem, report, text: applyOutcomes(draft, outcomes) };
}

/** One line per card: what it is published as, and why when the verdict did not decide it. */
export function describeOutcomes(outcomes)
{
    return outcomes
        .filter(({ outcome }) => outcome !== "plain")
        .map(({ item, note, outcome }) => `${item.story}: ${outcome === "line" ? "a plain line" : outcome}${note ? ` (${note})` : ""}`);
}

/** Print what the report on today's last update would do, for the checking run to read before it ends. */
function main()
{
    const date = todayIn(new Date());
    const wire = path.join(ROOT, wirePath(date));
    const update = fs.existsSync(wire) ? parseWire(fs.readFileSync(wire, "utf8")).value?.updates?.at(-1) : undefined;

    if (!Array.isArray(update?.items) || typeof update.time !== "string")
    {
        console.error(`${wirePath(date)} has no update to check.`);

        return 2;
    }

    const file = reportPath(date, update.time);
    const { problem, value } = readReport(path.join(ROOT, file));

    if (problem)
    {
        console.log(`${file}: ${problem}. Every card would become a plain line.`);

        return 1;
    }

    const outcomes = settle(update, value, newestCheckFacts(ROOT));

    console.log(`${file}, as it stands:\n${describeOutcomes(outcomes).map((entry) => `  ${entry}`).join("\n")}`);

    return outcomes.some(({ note }) => note) ? 1 : 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
{
    process.exitCode = main();
}
