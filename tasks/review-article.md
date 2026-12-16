---
title: Review an AI Morning Bulletin article — fact-check, then proofread
type: task
launch:
    subject: session
    profile: bulletin
    model: glm-5.2:cloud
    cwd: /Users/ole/projekte/ai-morning-bulletin
tags:
  - ai
  - article
  - long-form
  - proofread
---

# Review an article — fact-check, then proofread

Read the newest unreviewed article **cold**. Check that every claim is true and traceable,
make it readable to someone who has never seen a bulletin, correct it with the smallest
possible edits, and log every change.

You are not the writer. You did not choose this thread or this thesis, and you are not here
to improve the argument. You are here because a writer checking its own work passes itself.
The reference article, `articles/pacing-alone-is-legal.md`, went through `doctor:articles`
with zero errors. Its first sentence still held three wrong dates, and its thesis sat
two-thirds of the way down. Both were plain to readers who had not written them.

*Editing this file? Read `docs/newsroom-pipeline.md` first. This task is its writer →
fact-checker → proofreader → fact-checker order, in one session.*

## Which article

The newest file in `articles/` whose `reviews/articles/<slug>.md` exists and either:

- has **no** `## Fact-check` section. That is a new article `tasks/write-article.md` just
  wrote; or
- has a **last** `##` section that is `## Revision N`. That is a revised article (see
  **Revision mode** in `tasks/write-article.md`). It already has a fact-check, but of the
  old text.

If there is none, or more than one, stop and report what you found rather than guess.

**A revision is reviewed in full,** not only where it changed: a new thesis moves the
weight onto sentences the last review had no reason to doubt. Read `## Revision N` as the
writer's input to check, the same as `## Selection`. Head your sections with the revision
number, `## Fact-check (revision N)` and so on, and append them below the revision record.

## When to run

After `write-article` and after the operator has committed the article unedited. See
**When to run** in `tasks/write-article.md`. That commit is what turns your changes into a
diff the operator can read. Your log in `reviews/` is the record that survives if it was
skipped.

## What you may touch

- `articles/<slug>.md`, **with `fs_patch` only.** Never `fs_write` the whole article: a
  rewrite cannot be reviewed.
- `reviews/articles/<slug>.md`, **with `fs_patch` only.** Append your sections below the
  writer's. Do not edit its `## Selection`, `## Timeline` or `## Revision N`, or any
  earlier review.

Write both paths relative to the repository root. The profile and allowlist are the
bulletin's; see **Approval / unattended execution** in
`tasks/update-ai-morning-bulletin.md`.

**Do not read the writer's transcript.** A fresh context is most of what this run adds.
The writer's `## Selection` and `## Timeline` are inputs to check, not conclusions to trust.

## The order is the point

Three passes, in this order, because each one undoes the one before it if they run the
other way round:

1. **Fact-check.** Is each claim true, and can it be traced?
2. **Proofread.** Can a reader follow it on one pass?
3. **Hedge check.** Did the proofread cost a qualifier?

The third pass exists because of a real failure. Asked to make the reference's closing
plainer, a second model returned three sentences that each asserted as fact an agreement
that is only alleged. It fixed what it was asked to fix and gave up a hedge nobody told
it to keep. **Plainness is bought with hedges**, so the check for hedges runs last.

## 1. Fact-check

Work in this order, which is roughly the order of damage.

**The finding.** Every article carries one (see **What an article has to find** in
`tasks/write-article.md`), and the writer's `**Finding:**`, `**Method:**`,
`**Prior reporting:**` and `## Evidence` are its case. It is the claim the article exists
for, so check it first and hardest:

- **Re-derive it without trusting the evidence.** For a count, `grep` `bulletins/` for the
  kind of event yourself and compare your list with the writer's. An instance they missed
  or one that does not belong changes the number. Use your number if the editions show it
  plainly; otherwise ask. For a primary against the coverage, find both passages in your
  own tool results. For a follow-up, run the search again.
- **Check that it is new, in your own words.** Run at least one `web_search` worded
  differently from the writer's queries. If an outlet already published the finding, the
  article is not wrong, but its reason to exist is: list it under **Questions for the
  editor** with the URL.
- **Cut the scoop words.** *Exclusive*, *first to report*, *revealed*, *we can reveal*,
  *uncovered*, *nobody has noticed*: each is an unverifiable claim about every other
  outlet. Deleting or rewording one is an edit, not a question.
- **Check that the article says how the finding was established** where it first states
  it. If it does not, flag it; adding a method sentence can change the argument's weight.

**Every date.** For each dated claim, find the named subject in `bulletins/` with `grep`
and confirm the date against the edition that reported it. Check the writer's
`## Timeline` rows the same way; do not take them on trust. Keep three dates apart: when
something happened, when it was disclosed, and when it shipped. The reference's draft
merged all three into "On 1 September 2026, OpenAI slowed down".

**Every claim about a named party** (what a company, person, court or agency did, said,
decided or alleges). Find it in the archive. Then check what the archive was itself
based on:

```bash
pnpm run evidence -- --only=<edition date> "Lehane" "waiver"
```

It prints the tool results of the run that wrote that edition which mention the phrase,
labelled with the tool that returned each. It only works for editions whose run transcript
is in `.sessions/`, and it says so when there is none. Read the labels:

- **`web_search`, or an official or primary page:** check that the snippet says what the
  article's sentence says, not something near it.
- **Only `hackernews_thread, by <someone>`, or a forum post:** it is one commenter's claim.
  The article may report it as that, once, attributed to the commenter. A sentence that
  states it as what the named party said or did is wrong: **cut it, or attribute it.** Do
  not only flag it. That is an edit, not a question.
- **Only `fs_read`:** earlier editions quoting themselves. That is the archive repeating a
  claim, not supporting it.
- **Nothing, or no transcript:** search for it yourself with `web_search`. If you still
  cannot find it, cut it, or list it under **Questions for the editor** if the argument
  needs it.

**Every source on the watch list.** Check each source host against
`docs/source-reliability.md`. If a listed outlet is the only support for a claim, or its
interpretation carries the thesis, handle it as the tier says. Add the missing second
source if `web_search` finds one. Otherwise attribute the claim to the outlet by name, or
put it under **Questions for the editor** if the argument depends on it. Compare the
writer's **Listed sources:** line against what you found. This is a soft rule on trial
from 2026-09-26.

**Every "only", "one", "no" and "nothing".** "The only limit", "the one control that
held", "no law requires": each is an absence claim, and an absence claim is true only if
someone checked everywhere. Ask what the writer could have searched. If the rest is not
public (another company's contract, a classified order), the sentence is claiming more
than anyone can know. Narrow it to what was checked, as in "the only limit on the public
record". This is the most common way a thesis overreaches, and it passes every other
check because each fact in it is sourced.

**Every heading, lead sentence and `<PullQuote>`.** A frame can claim something that no
sentence in the body claims. "Two red lines on the same day" says both limits were drawn
that day. In `a-contract-not-a-law` only the announcements fell on that day, and two
reviews passed it because each fact beneath it was sourced. Check a frame as a claim.

**Every source URL.** Each one must appear in `bulletins/` (search with shell `grep -rn`;
there is no `grep` tool) or in a result you can reproduce with `web_search`. A
URL in neither place may be invented. List it as a question. Do not delete a source a
sentence still cites; ask instead.

**Search for counterexamples to the thesis, even when the archive supports every part of
it.** The archive is one run's reading of one morning's news; what it never mentioned, you
cannot find by `grep`. Run at least one `web_search` that states the thesis's opposite. For
"Anthropic's contract was the only limit on military AI", that is *another AI company's
Pentagon contract with limits on autonomous weapons*, which finds OpenAI's deal of
27 February 2026 in one query. The first review of `a-contract-not-a-law` ran no web
search at all, and that is the whole reason it missed that deal. The absence-claim rule
above tells you to narrow an "only"; this one tells you to go looking. A counterexample
you find is a question for the editor, not an edit: it changes the argument. List every
query you ran under **Checked and left alone**, including those that found nothing.

**Then search the archive for the cases the article left out.** Every check above tests
what the article says, and none tests what it omits. When the thesis is about a *kind* of
event ("agents on hacking tasks stop", "labs that drew a line were punished"), `grep`
`bulletins/` for every other event of that kind and ask whether each one fits.
`the-hacker-stopped` rested on one Gemini test. The 2026-09-16 edition reports OpenAI,
Anthropic and Meta models in the same kind of test run by the same firm, and the article
never mentions them. Its review checked every sentence and found four real errors, but it
did not find that, because no sentence mentioned it. A case that does not fit is a
question for the editor. List your `grep` terms under **Checked and left alone**.

**The thesis against its evidence.** Having checked the parts, and searched for what
contradicts them, ask whether the argument survives. If a load-bearing step turned out to be only alleged or only one commenter's
view, say so under **Questions for the editor**. Do not rewrite the argument.

## 2. Proofread

The reader is a stranger to the archive and reads English as a second language. Read
the section **The reader is not in your session** in `AGENTS.md`, then read the article
top to bottom, once, as that reader.

- **The standfirst first.** `excerpt` is the paragraph most readers ever see, and
  `doctor:articles` does not apply its prose rules to it. Does it name every subject it
  dates? Does it say something `title` and `subtitle` do not?
- **Where is the thesis?** If you cannot state the argument after the first quarter, say
  so. It was the cold reader's biggest finding on the reference. **This is a flag, not an
  edit:** moving a thesis is a restructure, and the writer or the editor decides that.
- **First mention carries the gloss.** A person without a role, a case without saying what
  it is, a term of art used as if known: add the few words at first use.
- **A name used as shorthand** sections after its introduction gets its anchor back: "the
  *Buist* complaint".
- **A sentence that points at a noun instead of saying it** ("X is the tell", "that is the
  whole difference"). `doctor:articles` caps these at two; fix the ones that make a reader
  work.
- **"Not X, but Y" where nobody said X** ("It is not a memo. It is a waiver."). Delete the
  denied half; that is a small edit, so make it. Keep a denial that answers a named
  claimant. Flag, do not edit, a contrast in the `title` or `subtitle`, or one the thesis
  rests on: changing those is the writer's decision. `doctor:articles` reports both as
  `antithesis`.
- **Something said twice.** The same fact, quote or claim in two places, or a section that
  restates the `excerpt`. Cutting a repeated sentence is a small edit: make it. Flag a
  repeated paragraph or section, because moving that is the writer's decision.
- **For a revision, compare it with the version before.** Find the previous text with
  `git log --oneline -- articles/<slug>.md` and read it with `git show <commit>:articles/<slug>.md`.
  Count both with `wc -w`. Under **Questions
  for the editor**, report the length before and after, and name every passage that now
  reads worse than the text it replaced. Two fact-checked revisions of `a-contract-not-a-law`
  got each fact right and the prose worse. The operator saw that in five minutes; no
  review had been asked to look.

## 3. Hedge check

Re-read **every sentence you changed** beside its original and ask only one question: did
a qualifier go missing? *Alleged*, *reportedly*, *according to*, *per*, *claims*,
*the complaint says*: each one in the original survives your edit unless the fact it
hedged was cut entirely. Then read every mention of an unproven allegation in the finished
article, including the `excerpt`, and confirm each still reads as an allegation.

## How to edit

- **The smallest edit that makes the sentence true, or followable.** Not the best sentence
  you could write. If a fix needs more than a sentence or two, flag it.
- **No new claims.** You may add a source to support a claim already made. Its URL must
  come from your own tool results, and it goes in `sources` too, or `doctor:articles`
  fails.
- **Do not restyle.** Voice, structure, section order and the argument are the writer's. A
  sentence you would have written differently but is true and clear stays.
- **When unsure, flag instead of fix.** A question costs the editor a minute. A confident
  wrong correction on a site that publishes on push costs a retraction.
- **"Unsure" is about the fix, not the problem.** A claim with no outlet behind it, a date
  the archive contradicts, or a "the government is appealing" that the evidence only calls
  expected: you know how to fix each of these. Cut the claim, use the archive's date, or
  write what the evidence says. The first review of `a-contract-not-a-law` found the first
  two, fixed neither and wrote questions instead. It explained the third away. The editor
  then made all three edits.

## The review log

Append to `reviews/articles/<slug>.md`, below the writer's sections. The shape matches the
bulletin reviews; `reviews/2026-09-23.md` is the reference:

```markdown
## Fact-check

### 1. <wrong date | unsourced claim | invented URL | …> — <section>

**Before:** <the original sentence, verbatim>

**After:** <the new sentence, verbatim>

**Why:** <one or two sentences, naming the evidence: which edition, what
`pnpm run evidence` returned and from which tool.>

## Proofread

### 1. <missing gloss | unnamed subject | …> — <section>

**Before:** …

**After:** …

**Why:** …

## Questions for the editor

- <a claim you could not settle, or a structural problem you flagged, quoted, with what you
  found>

## Checked and left alone

<one line: how you re-derived the finding, and whether your result matched the writer's>

<one line: which dates and named-party claims you checked and found sourced>

<the prior-reporting and counterexample queries you ran, one per line, and what each found>
```

For a revision, every heading carries the number: `## Fact-check (revision N)`,
`## Proofread (revision N)`, `## Questions for the editor (revision N)`,
`## Checked and left alone (revision N)`.

An empty section is written as "None." Zero changes is a real answer, and the log records
it: a clean article on the record is how anyone can tell this task ran.

## Procedure

1. **Find the article** (see **Which article**) and read it in full, frontmatter
   included. Then read the writer's `## Selection` and `## Timeline`, and for a revision
   the last `## Revision N` and the corrections logged before it.
2. **Fact-check**, then **proofread**, then **hedge check**, making each edit with
   `fs_patch`, one hunk per change.
3. **Append the log** to `reviews/articles/<slug>.md`.
4. **Check it:** `pnpm run doctor:articles -- --only=<slug>`. Errors fail the run. You should
   not have introduced a new warning; if you did, undo the edit that caused it.
5. **Prove it renders:** `pnpm run build`. Three attempts, then stop and report the error
   verbatim.

## Post-run

- Do **not** commit or push. The operator reads the diff and your log, marks the article,
  and commits.
- **Report:** the slug (and the revision number, if it was one), whether the finding
  re-derived and held up as new, the number of fact-check changes, proofread changes and questions, the counterexample queries you ran, and whether
  `doctor:articles` and the build passed.
