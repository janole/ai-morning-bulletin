#!/usr/bin/env node
/**
 * Check a morning edition's first cards against their sources, before the proofread reads it.
 *
 * Run: pnpm run check:verdicts      (the newest edition's cards to check, and what a report says about them; changes nothing)
 *
 * The writer works from search results, whose text is a model's summary, and the proofread looks
 * claims up in those same results, so both pass what a summary got wrong. On 2026-12-25 and
 * 2026-12-26 the lead story carried a claim its cited page does not make. So the pipeline
 * (`scripts/publish-bulletin.mjs`) has a second agent open the pages between the two:
 * `tasks/check-morning-cards.md`, for the lead and the next two cards. It uses the wire check's
 * verdicts and its rule for a source (`scripts/source-check.mjs`), and it never edits the edition.
 *
 * What differs from the wire is what happens next. A wire card's claim stands in one place, so a
 * script can replace it. A morning claim also stands in `coverage`, the headline, the teaser, the
 * summaries and the body, so the proofread corrects it, and this module decides whether it did:
 *
 *   - `settleEdition` turns the agent's report into a record, `reviews/check/<date>.yaml`, with a
 *     numbered list of findings. The pipeline commits it, so an interrupted morning finds it again.
 *   - `openFindings` compares the edition with that record. A finding is closed when every passage
 *     it quotes is gone from the whole edition and the proofread's journal has a change naming it.
 *     It cannot tell whether the new sentence is true; that is the proofread's judgement.
 *
 * A finding's `action` says what closing it takes:
 *
 *   correct   the claim is wrong or unconfirmed: correct it or cut it, everywhere it stands.
 *   post      a post on X or a similar site was neither read nor confirmed: its link goes, with what rests on it.
 *   line      the story is not confirmed: it loses its card and its place in the TL;DR, as in the wire.
 *   drop      the story is untrue, old or a duplicate: nothing of it stays.
 *
 * An edition whose lead is a `line` or a `drop` leads with the next card the check confirmed. If
 * it confirmed none, a person decides. A person can also overrule a finding, by adding
 * `waived: "<reason>"` to it in the committed record. Only the committed record counts.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import YAML from "yaml";

import { collectUrls, readEdition, sectionBullets } from "./doctor.mjs";
import { CHECK_PROFILE, flat, host, malformedEntry, newestCheckFacts, nonEmpty, pageKey, readReport, runChecker, unconfirmed } from "./source-check.mjs";
import { editionPassages } from "./story-passages.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FILENAME = /^ai-morning-bulletin-(\d{4}-\d{2}-\d{2})\.md$/;

/**
 * The task that checks an edition's cards, its profile, and the minutes it may take. A trial on
 * three wire cards took about twelve; a run still going after thirty hangs, and the edition
 * should not wait for it.
 */
export const EDITION_CHECKER = { minutes: 30, profile: CHECK_PROFILE, task: "tasks/check-morning-cards.md" };

/** How many cards are checked, from the lead down: the operator's choice of 2026-12-26. */
export const CHECKED_CARDS = 3;

/** The shortest passage that says enough to be looked for. A shorter one is in true sentences too. */
const PASSAGE_MIN = 12;

/** Sites where a link is somebody's post. Hacker News is left out: its links are mostly pointers to a discussion. */
const POST_HOSTS = ["x.com", "bsky.app", "threads.net", "threads.com", "reddit.com", "linkedin.com", "mastodon.social"];

/** The repository-relative path of the record of one edition's check. */
export function checkPath(date)
{
    return `reviews/check/${date}.yaml`;
}

const editionPath = (date) => `bulletins/ai-morning-bulletin-${date}.md`;
const list = (value) => (Array.isArray(value) ? value : []);

/** Text as passages are compared: no bold or code marks, plain quotes, one space, lower case. */
const plain = (text) => flat(String(text).replace(/\\"/g, "\"").replace(/[“”]/g, "\"").replace(/[‘’]/g, "'").replace(/[*`]/g, "")).trim().toLowerCase();

const isPost = (url) => POST_HOSTS.some((site) => host(url) === site || host(url)?.endsWith(`.${site}`));

/**
 * The cards to check: story, headline and cited link, and the posts its own passages link to.
 *
 * @returns {{ headline: string, posts: string[], story: string, url: string }[]}
 */
export function topCards(source)
{
    const { body, meta = {} } = readEdition(source);
    const urls = new Map(list(meta.coverage).map((entry) => [entry?.id, String(entry?.url ?? "")]));

    return list(meta.cards).slice(0, CHECKED_CARDS).map((card) =>
    {
        const url = urls.get(card?.story) ?? "";
        const cited = list(editionPassages(body, [url]).get(url)).flatMap((passage) => passage.blocks.flatMap(({ text }) => collectUrls(text)));

        return { headline: String(card?.headline ?? ""), posts: [...new Set(cited)].filter((link) => isPost(link) && pageKey(link) !== pageKey(url)), story: String(card?.story ?? ""), url };
    });
}

/** A `correct` finding from the report, its passages split by whether the edition has them. */
function claimFinding(story, { claim, evidence, passages }, draft)
{
    const text = plain(draft);
    const quoted = list(passages).filter(nonEmpty);
    const usable = (passage) => plain(passage).length >= PASSAGE_MIN && text.includes(plain(passage));
    const unplaced = quoted.filter((passage) => !usable(passage));

    return { action: "correct", story, claim, ...nonEmpty(evidence) ? { evidence } : {}, passages: quoted.filter(usable), ...unplaced.length > 0 ? { unplaced } : {} };
}

/**
 * What the check of an edition comes to: one result per card, and the findings to close.
 *
 * A card without a usable entry is `not checked`, and is published as it would have been without
 * a check. An entry that says a page was read when the transcript does not show it is something
 * else: the check ran and did not confirm the card, so the card is a `line`.
 *
 * @param {string} draft the edition's text
 * @param {unknown} report the agent's parsed report
 * @param {{ linked: Set<string>, read: Set<string> }} facts what its transcript shows it did
 */
export function settleEdition(draft, report, facts)
{
    const findings = [];
    const cards = topCards(draft).map(({ posts, story, url }) =>
    {
        const mine = list(report?.cards).filter((entry) => entry?.story === story);
        const [entry] = mine;
        const skipped = (note) => ({ story, url, result: "not checked", note, ...mine.length > 0 ? { check: mine.length === 1 ? entry : mine } : {} });

        if (mine.length !== 1) return skipped(mine.length === 0 ? "the report has no entry for it" : "the report has more than one entry for it");

        const claims = list(entry.findings).filter((finding) => nonEmpty(finding?.claim));
        const wrong = malformedEntry(entry)
            ?? (claims.length !== (Array.isArray(entry.findings) ? entry.findings.length : entry.findings === undefined ? 0 : -1) ? "`findings` is not a list of findings with a `claim`" : undefined)
            ?? (entry.verdict === "correct" && claims.length === 0 ? "it is a correction with no `findings`" : undefined)
            ?? (url === "" ? "the card's story has no link" : undefined);

        if (wrong) return skipped(`its entry cannot be used: ${wrong}`);

        const reduced = entry.verdict === "line" || entry.verdict === "drop";
        const doubt = reduced ? undefined : unconfirmed({ url }, entry, facts);
        const action = reduced ? entry.verdict : doubt ? "line" : undefined;

        if (action) findings.push({ action, story, claim: action === "drop" ? "The story should not be in the edition." : "The story is not confirmed.", evidence: doubt ?? entry.reason, passages: [], url });

        findings.push(...claims.map((finding) => claimFinding(story, finding, draft)));

        for (const post of action === "drop" ? [] : posts)
        {
            const source = facts.read.has(pageKey(post)) ? "read" : "blocked";
            const why = unconfirmed({ url: post }, { pages: list(entry.pages), source }, facts);

            if (why) findings.push({ action: "post", story, claim: "The edition cites this post, and the check could not confirm it.", evidence: why.replace("the cited page", "the post"), passages: [], url: post });
        }

        return { story, url, result: action ?? (claims.length > 0 ? "correct" : "keep"), ...doubt ? { note: doubt } : {}, check: entry };
    });

    return { cards, findings: findings.map((finding, index) => ({ id: `F${index + 1}`, ...finding })) };
}

/**
 * Have an edition's first cards checked, and return the record of it.
 *
 * `run` runs the checking task and returns its exit code. `blob` is git's id for the committed
 * draft: once the proofread is committed, HEAD no longer has the text the passages were quoted
 * from. A `problem` in the record means the check did not run, and then it has no findings.
 *
 * @param {{ blob: string, date: string, draft: string, root?: string, run: (task: string) => number }} options
 */
export function checkEdition({ blob, date, draft, root = ROOT, run })
{
    const report = checkPath(date);

    /* Left by a check that was interrupted. Its transcript is not this run's, so neither is its report. */
    fs.rmSync(path.join(root, report), { force: true });

    const { facts, problem: failed, transcript, value } = runChecker({ report, root, run, source: editionPath(date), task: EDITION_CHECKER.task, text: draft });
    const head = { edition: editionPath(date), draft: blob, run: transcript ?? "no transcript" };
    const settled = failed ? undefined : settleEdition(draft, value, facts);
    const problem = failed ?? (settled.cards.every(({ result }) => result === "not checked") ? "the report has no usable entry for any card" : undefined);

    if (problem) return { ...head, problem, ...value === undefined ? {} : { report: value } };

    return { ...head, lead: settled.cards[0].story, ...settled };
}

/** A record as the file the pipeline commits. */
export function renderRecord(record)
{
    return YAML.stringify(record, { aliasDuplicateObjects: false, lineWidth: 0 });
}

const active = (record) => list(record?.findings).filter((finding) => !nonEmpty(finding.waived));

/** Whether the lead lost its card, and the first card the check confirmed, which leads instead. */
export function leadAfter(record)
{
    const reduced = new Set(active(record).filter(({ action }) => action === "line" || action === "drop").map(({ story }) => story));

    return {
        lost: reduced.has(record?.lead),
        story: list(record?.cards).find(({ result, story }) => !reduced.has(story) && result !== "not checked")?.story,
    };
}

/**
 * The findings an edition still has open, each with what is missing.
 *
 * @param {Record<string, any> | undefined} record the committed record
 * @param {{ changes: { before?: string, findings?: string[] }[], current: string, draft: string }} edition
 * the journal's logged changes, the edition's text now, and the draft the check read
 * @returns {{ finding: Record<string, any>, why: string[] }[]}
 */
export function openFindings(record, { changes, current, draft })
{
    const { body, meta = {} } = readEdition(current);
    const now = plain(current);
    const then = plain(draft);
    const lines = current.split("\n").map(plain);
    const cards = list(meta.cards);
    const lead = leadAfter(record);
    const cites = (text, url) => collectUrls(text).some((link) => pageKey(link) === pageKey(url));

    return active(record).map((finding) =>
    {
        const { action, id, passages, story, url } = finding;
        const reduced = action === "line" || action === "drop";
        const why = [];

        for (const passage of list(passages).filter((entry) => now.includes(plain(entry))))
        {
            const at = lines.flatMap((line, index) => (line.includes(plain(passage)) ? [index + 1] : []));

            why.push(`still in the edition${at.length > 0 ? ` at line ${at.join(", ")}` : ""}: "${passage}"`);
        }

        if (reduced && cards.some((card) => card?.story === story)) why.push("its card is still in `cards`");
        if (action === "line" && sectionBullets(body, "TL;DR").some((bullet) => cites(bullet, url))) why.push("the TL;DR still links it");
        if (action === "drop" && list(meta.coverage).some((entry) => entry?.id === story)) why.push("its entry is still in `coverage`");
        /* A duplicate may cite the page another story rests on, and that story keeps its link. */
        const shared = action === "drop" && list(meta.coverage).some((entry) => entry?.id !== story && pageKey(entry?.url) === pageKey(url));

        if ((action === "drop" || action === "post") && !shared && cites(current, url)) why.push(`the edition still links ${url}`);

        if (reduced && story === record.lead)
        {
            if (cards[0]?.story !== lead.story) why.push(`the first card must be \`${lead.story}\`, the first one the check confirmed`);
            if (meta.headline === readEdition(draft).meta?.headline) why.push("the edition's `headline` is still the old lead's");
        }

        const logged = changes.some(({ before, findings }) => findings?.includes(id) && nonEmpty(before) && then.includes(plain(before)) && !now.includes(plain(before)));

        if (!logged) why.push(`no change in the journal says \`**Finding:** ${id}\` and quotes, under **Before:**, draft text that is now gone`);

        return { finding, why };
    }).filter(({ why }) => why.length > 0);
}

/** One finding as the lines the proofread reads. */
export function describeFinding({ action, claim, evidence, id, passages, story, unplaced, url })
{
    return [
        `${id} (${action}, \`${story}\`): ${claim}`,
        ...evidence ? [`    source: ${evidence}`] : [],
        ...url ? [`    link: ${url}`] : [],
        ...list(passages).map((passage) => `    stands as: "${passage}"`),
        ...list(unplaced).map((passage) => `    look for something like: "${passage}"`),
    ];
}

/** What the pipeline's report says about the check, in one clause. */
export function checkNote(record)
{
    if (record === undefined) return "the source check did not run: it left no record";
    if (record.problem) return `the source check did not run: ${record.problem}`;

    const skipped = list(record.cards).filter(({ result }) => result === "not checked").map(({ story }) => story);
    const waived = list(record.findings).length - active(record).length;
    const count = active(record).length;

    return [
        `the source check ran, with ${count === 0 ? "no findings" : `${count} finding${count === 1 ? "" : "s"}, all corrected or removed`}`,
        ...waived > 0 ? [`${waived} waived by a person`] : [],
        ...skipped.length > 0 ? [`it did not check ${skipped.join(", ")}`] : [],
    ].join("; ");
}

/** Print the cards to check, and what the report as it stands would come to. */
function main()
{
    const date = fs.readdirSync(path.join(ROOT, "bulletins")).map((name) => FILENAME.exec(name)?.[1]).filter(Boolean).sort().at(-1);
    const draft = fs.readFileSync(path.join(ROOT, editionPath(date)), "utf8");
    const file = checkPath(date);

    console.log(`${editionPath(date)}: the cards to check, and the posts each one's section links to`);

    for (const { headline, posts, story, url } of topCards(draft))
    {
        console.log(`  ${story}: ${headline}\n    cites ${url}${posts.map((post) => `\n    post  ${post}`).join("")}`);
    }

    const { problem, value } = readReport(path.join(ROOT, file));

    if (problem)
    {
        console.log(`\n${file}: ${problem}.`);

        return 1;
    }

    const { cards, findings } = settleEdition(draft, value, newestCheckFacts(ROOT));

    console.log(`\n${file}, as it stands:`);
    for (const { note, result, story } of cards) console.log(`  ${story}: ${result}${note ? ` (${note})` : ""}`);
    for (const finding of findings)
    {
        for (const line of describeFinding(finding)) console.log(`  ${line}`);
        for (const passage of list(finding.unplaced)) console.log(`      NOT USABLE, shorter than ${PASSAGE_MIN} characters or not in the edition as quoted: "${passage}"`);
    }

    return cards.some(({ note }) => note) || findings.some(({ unplaced }) => unplaced) ? 1 : 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
{
    process.exitCode = main();
}
