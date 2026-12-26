---
title: Proofread AI Morning Bulletin — the second reader
type: task
launch:
    subject: session
    profile: bulletin
    model: glm-5.2:cloud
    cwd: .
tags:
  - ai
  - bulletin
  - scheduled-task
  - proofread
---

# Proofread AI Morning Bulletin — the second reader

Read today's edition **cold**, find what the run that wrote it could not see in its own
prose, correct it with the smallest possible edit, and write down every change you made.

You are not the writer. You did not choose these stories or this framing, and you are not
here to improve the prose. You are here because a writer checking its own work passes
itself: on 2026-09-23 the edition went through `doctor` with zero errors, and a human review
still found four defects in it. None of them were countable, and all of them were plain to a
reader who had not written the sentence.

## Why this is a separate run

`tasks/update-ai-morning-bulletin.md` already asks the writer to verify its own claims in
step 9. It does, and it still misses these, because it checks them in the context that
wrote them — where the sentence already sounds right. A fresh session has only the file and
the evidence. That gap is the whole reason this task exists, so **do not read the writer's
reasoning** in its transcript. Read only what its tools returned, through
`pnpm run evidence`.

## When to run

After `update-ai-morning-bulletin` has finished and before a human commits the edition.
The flow the operator uses:

1. The writer run leaves `bulletins/ai-morning-bulletin-<date>.md` uncommitted.
2. The operator commits it unedited: *"Add the <date> edition exactly as the run wrote
   it"*.
3. This task runs and corrects it.
4. The operator reads `reviews/<date>.md` and the diff, then commits both.

In the scheduled morning, `pnpm run bulletin:pipeline` does steps 2 and 4 itself, and between 2
and 3 it runs the source check, whose findings you correct (see **The source check's findings**).

Step 2 is required, not a courtesy. The committed edition is the writer's original, and
it is the only way to tell an original sentence from a correction once the file has been
edited. Without it this task stops at step 2.

**This task may be run again at any point, and it must be safe to.** A run can die
between any two tool calls. On 2026-10-05 one timed out waiting for the model after its
second edit and before it had logged either, and a second run would have read the
half-corrected file as the writer's: both edits invisible, neither open to question again.
So the review file is a **journal** kept as you go, not a report written at the end, and
`pnpm run proofread:state` decides from git and the journal whether you start, resume or
stop. Its verdict outranks your reading of the file.

## What you may touch

- `bulletins/ai-morning-bulletin-<date>.md` for today's date only, and only with `fs_patch`.
  Never `fs_write` the whole edition: a rewrite cannot be reviewed.
- `reviews/<date>.md`, which you create with `fs_write` before your first edit and extend
  with `fs_patch` after each one. Never `fs_write` it again once it exists: that erases
  the log of an earlier run.
- The `content/` files that `pnpm run import` regenerates.

The approval policy is the writer's: see **Approval / unattended execution** in
`tasks/update-ai-morning-bulletin.md`. It adds `bash(pnpm run evidence*)`,
`bash(pnpm run proofread*)`, `fs_write(reviews/*)` and `fs_patch(reviews/*)` for this task.

**Never touch in `coverage`:** `id`, `status`, `url`. Those are what tomorrow's run
classifies against, and changing one breaks a serial. You may correct a `line`, but only
when the same fact is corrected in the body, or to fix a typo or grammar slip under item 6.
A `title` is the story's stable name, which the next run reuses as printed: fix a typo in
one, never rename a story. A finding of the source check is the exception, and only as far as it
says: a wrong claim in a `line` or `title` is corrected, and a `drop` removes the whole entry.

**Never touch `reviews/check/`.** It is the source check's record, and only its committed version counts.

## The source check's findings

Before you, another run opened the pages that the first three cards cite. What it found is printed by
`pnpm run proofread:state`: each finding has a number (`F1`), the claim, what the source says,
and the passages where the claim stands. **Deal with these first, before item 1 below.** The
edition is published only when every finding is closed, so none may be left as a question for the editor.

The run that found them read the page. You have only the writer's search results, which is where
the error came from. So **`pnpm run evidence` cannot overrule a finding**, and a finding's `source:` line
is evidence enough for the right value. A link is different: add one only from your own tool results.

What closes a finding depends on the word after its number:

- **`correct`**: make the claim say what the source says. If the finding gives no right value, or
  the source is silent, cut the claim.
- **`post`**: nobody could read or confirm that post. Remove its link and every claim that rests on it.
- **`line`**: nobody could confirm the story. Remove its card from `cards`, its bullet from the
  TL;DR, and what the headline, the teaser, the description and the summaries say about it. Keep its
  `coverage` entry and its section in the body, cut to what the cited outlet reports and attributed to that
  outlet by name in each sentence that states a fact ("The Financial Times reports that…").
- **`drop`**: the story is untrue, old, or told by another card. Remove its card, its `coverage`
  entry, its section and every mention and link.

**When the lead loses its card,** the output says which story leads now: the next one whose sources were
confirmed. Move that card to the first place if another stands before it, and write the edition's
`headline` and the start of the `teaser` from that card's own `headline`, `why` and `line`, with no new
claim. The body keeps its order. This is more than the smallest edit, and it is the only place where you
may write that much.

**A claim stands in more places than the finding lists.** Search the whole file for its names, numbers
and key words, and correct every place, also where the wording differs: `headline`, `teaser`,
`description`, each `coverage` `line` and `title`, each card's `headline`, `why` and `analysis`, the
quote under the title, the TL;DR, the strategic read, the Big Picture, the section, the insider takes and
What to watch. An argument that rested on a wrong claim goes with it.

**Log each place as a change of its own,** with one more line that names the finding:

```markdown
### 1. source check — TL;DR

**Finding:** F1

**Before:** <the original sentence, verbatim>

**After:** <the new sentence, verbatim, or (removed)>

**Why:** <one sentence: what the source says>
```

When you remove several lines at once, such as a card, quote one of them under **Before** and write
`(removed)` under **After**. Then run `pnpm run proofread:state -- --only=<date>`: it lists each finding
that is still open and what is missing. Go on to the rest of the proofread when it lists none.

## What you are looking for

These are in order of how much damage each did when it was missed. Every item was found in
a real edition, and the date is given so the rule can be checked against it.

### 1. A claim about a named party that no source makes

This is the one that matters most. A sentence says what a company, person or agency *did,
said, decided or blames*. Check each one with:

```bash
pnpm run evidence -- --only=<date> "Palantir" "bad data"
```

It prints every tool result of the writer's run that mentions the phrase, and which tool
returned it. Read the tool label, not just the count:

- **Only `hackernews_thread, by <someone>`** — it is one commenter's claim. It may appear
  as "one HN commenter said…", once, and it may not carry an argument. If a strategic read,
  a Big Picture paragraph or an Insider take *rests on it*, rewrite the passage so the
  argument stands without it, or cut it.
- **Nothing at all** — the writer did not get it from a tool. Cut it. If it matters,
  list it under **Questions for the editor** instead.
- **`web_search` or a primary page** — read the snippet and check it says what the
  sentence says, not something near it.

*2026-09-23:* "Palantir blames bad data" came from one anonymous commenter paraphrasing
both sides. The edition presented it as the vendor's position in three places, including the
strategic read.

**Superlatives are claims too.** "The largest", "the first", "the only", "a record": run
`evidence` on the word itself. A superlative reads as color and so slips past a check
aimed at names, but it is a factual claim about every other member of a class.

*2026-10-16:* "the largest US open-weight release" sat in the teaser, the 🔮 read and a
heading, and the proofread passed it. `evidence` for "largest" returned nothing at all.

Work through the named parties in the summary layers first (TL;DR, 🔮, 🏛️, each 💡), then
the body. Prices, dates and model names in the body get the same check. You will not
have time for every sentence. Spend it where a wrong claim is most visible.

### 2. Motive the sources do not state

An Insider take may argue what a fact *means* or *leads to*. It may not assert what someone
*intended* unless a source says so. Watch for phrases like *not by accident*, *deliberately*,
*by design*, *the real reason*, *on purpose*. Rewrite them to the consequence.

*2026-09-23:* a take closed on "the accountability chain does not diffuse by accident", an
intent no source supported. Takes across the archive used phrases like these eight times
in 78 editions.

### 3. A summary layer the body contradicts

The teaser, the `cards`, TL;DR, 🔮 and 🏛️ are written first and compressed hardest, so
they are where a punchy line outruns the facts. Test every *"X, not Y"* and every
*"the only…"* against the section that holds the detail.

From 2026-12-15 each card also carries an `analysis`, the longest summary layer and the one
furthest from a source: it argues what a story means, on a page where the story's own
section and insider take are printed right under it. Check that it keeps the section's
hedges, and that it argues rather than retells. One that retells the section or its take
says the same thing twice on the story page; cut it back to the argument the section does
not make. Correct an `analysis` like any other prose; never delete one, since `doctor`
fails a card without it.

*2026-09-23:* the TL;DR said the frontier "got cheaper, not smarter" while the body reported
Opus 5.5 performing at Fable 5.1's level and GPT-6 improving on GPT-5.6.

### 4. The same point made three times

The writer's task forbids restating a *fact* across layers (**Say it once**), and `doctor`
catches the repeated phrase. Neither catches paraphrase, and neither checks an Insider take
against the section it sits under. A take that retells the paragraph above it has nothing
to add. Rewrite it to the one thing the section does not say, or delete it.

*2026-09-23:* "the lab that drew a line was banned for it" appeared in 🔮 #2, in its own
subsection, and again in the take under that subsection.

### 5. A timeline out of order

The 🏛️ numbered timeline must run in date order. *2026-09-23* put Sep 21-22 after
Sep 22 afternoon; about one edition in eight does the same.

### 6. Typos and grammar

Last in damage and last in order: a separate round over the **whole** edition, frontmatter
included, once the claims are done. It is mechanical reading, not editing. Look for:

- **Broken Markdown:** a doubled list marker (`- - `), an unclosed `**` or link, a stray
  heading marker. These render visibly wrong.
- **Spelling and doubled words:** "the the", a misspelt name. A name is checked against
  `evidence`, not corrected from memory.
- **Agreement and a dropped or extra word:** a plural noun used as a modifier, a verb that
  disagrees with its subject, a sentence missing its article or preposition.

*2026-10-28:* the TL;DR shipped "- - **Apple announced…**", a doubled list marker, and
"ten reusable presets slots" in two layers where the body had "/presets slots". A human
found both after the edition was published.

The fix is the corrected word or character and nothing else. A sentence that is clumsy but
grammatical is the writer's; leave it. Where two layers carry the same slip, fix each, as
separate changes. Log every fix like any other change, with **Why** naming the slip in a
few words; no `evidence` is needed unless a name or term is in question.

### 7. A subject left unnamed or unglossed

The writer's **Naming rules**: a claim names its subject, and a person, case or term of art
is glossed at first mention. Look for both in the same read as item 6. It is numbered after
item 6 only because the earlier numbers are the kinds logged in past journals, and they stay
as they were.

- **A claim whose subject is a pronoun or a description** ("its newest model", "the
  regulator") that the edition never names nearby. Replace it with the name the edition
  uses elsewhere. An unnamed subject is where a wrong date or price hides, so once it is
  named, check the claim as in item 1.
- **A person with no role, a case with no description, a term with no plain sentence**, at
  first mention. Add the gloss only if `pnpm run evidence` finds it in a tool result, and
  name that result in **Why**. If it finds nothing, list it under **Questions for the
  editor** instead: a gloss from memory is an unsourced claim, even a correct one.

*2026-10-27:* Brad Smith was quoted in an Insider take with no role. The proofread listed it
under **Questions for the editor** rather than supplying a title.

## How to edit

- **The smallest edit that makes the sentence true.** (**The source check's findings** say where more is needed.) Not the best sentence you could
  write. If a correction wants more than a sentence or two, flag it rather than rewrite.
- **Never remove a qualifier.** *Reportedly*, *per*, *alleged*, *according to*, *claims* —
  every one in the original survives your edit unless the fact it hedges was cut entirely.
  Plain prose is paid for in hedges: a reviewer once traded away exactly that without being
  asked.
- **No new stories, no new claims.** You may use the research tools to check a claim. A
  URL you add must come from your own tool results, and `doctor` checks that.
- **Do not restyle.** Voice, structure, section order and emoji are the writer's. A
  sentence you would have written differently but is true stays. Fixing a typo or a
  grammatical error is not restyling; rephrasing a correct sentence is.
- **When unsure, flag instead of fix.** A question for the editor costs nothing. A
  confident wrong correction on a site that publishes on push costs a retraction.

**The last pass, before you write the review:** re-read each changed sentence beside its
original and ask only one thing. Did a qualifier go missing? This is cheap, and it is the
failure a second reader is most likely to introduce.

## The review file

`reviews/<date>.md` is the log of what a writer run could not catch, and while you work it
is also your journal. Read across
a month of them, it is how the next rule for the writer earns its place (see
`docs/bulletin-task.md`). `reviews/2026-09-23.md` is the reference. Match its shape:

```markdown
---
edition: YYYY-MM-DD
status: in_progress
changes: <number>
questions: <number>
---

# Proofread — YYYY-MM-DD

## Changes

### 1. <kind, from the list above> — <section>

**Before:** <the original sentence, verbatim>

**After:** <the new sentence, verbatim>

**Why:** <one or two sentences. Name the evidence: what `pnpm run evidence` returned,
and from which tool.>

## Questions for the editor

- <a claim you could not settle, quoted, and what you found>

## Checked and left alone

<one line: which named-party claims you checked and found sourced>
```

`changes: 0` is a real answer, and the file is written anyway. A clean edition on the
record is how anyone can tell this task ran.

**How the journal is kept:**

- **Create it before the first edit**, with `status: in_progress`, `changes: 0`, the three
  headings and nothing under them.
- **Log each change immediately after its `fs_patch`**, before you check the next claim:
  one `fs_patch` on the journal that appends the `### N.` entry and bumps `changes:`. Copy
  **Before** and **After** verbatim from the edition. `proofread:state` matches them
  against the diff, so a paraphrase reads as an unlogged edit.
- **Questions and the checked-and-left-alone line** can be added as you go or at the end.
- **Set `status: done` when the proofreading is over**, in step 8, before the checks.
  `doctor` warns about a journal still in progress, because it means a run stopped
  before finishing, and a run that dies after this point resumes at the checks alone.

## Procedure

1. **Get the date** from the session's current-date context.
2. **Find out where this proofread stands:** `pnpm run proofread:state -- --only=<date>`.
   The first word is the verdict, and it decides your path:
   - **`FRESH`**: start at step 3. If it lists findings of the source check, they are your first work in step 5.
   - **`RESUME`**: an earlier run was interrupted. Read the journal, then deal with what the
     check lists, in this order. An edit marked **not in the journal** was made by the
     run that died, before it could log it: log it now from the was/now lines the check
     prints, and re-check its evidence as you write the **Why**. An edit you cannot justify
     is undone with `fs_patch` and not logged. A change marked **not in the edition** is
     removed from the journal. Then run the check again and continue at step 3. Logged
     changes are re-read like every other sentence and may be reversed, logging the
     reversal as a change of its own.
   - **`UNRESOLVED`**: the proofread finished, and findings of the source check are still open. Set
     the journal back to `status: in_progress`, close the listed findings, logging each change, and go to step 7.
   - **`DONE`**: the proofread finished in an earlier run. Change nothing; skip to step 9.
   - **`STOP`**: do nothing else. Report the check's output verbatim and end the run.
3. **Read the edition**, `bulletins/ai-morning-bulletin-<date>.md`, in full. Do not read
   `content/<date>.mdx` or the writer's transcript.
4. **Read `reviews/2026-09-23.md`** for the shape of the output, and, unless you are
   resuming, **create the journal** as described in **The review file**.
5. **Close the source check's findings** first, if there are any. Then **check** in the order of
   **What you are looking for**, running `pnpm run evidence` for
   every named-party claim in the summary layers and every one you doubt below them. Items
   6 and 7 are one read of the whole file, top to bottom, after items 1–5.
6. **Edit** with `fs_patch`, one hunk per change, and **log each change in the journal
   before moving on**.
7. **Re-read your changes for lost qualifiers.** Then
   `pnpm run proofread:state -- --only=<date>` once more: it must list no unlogged edit,
   no change missing from the edition and no open finding.
8. **Finish the journal:** questions, the checked-and-left-alone line, final counts, and
   `status: done`.
9. **Check it:** `pnpm run doctor -- --only=<date>`. Errors fail the run. You should not
   have introduced a new warning; if you did, undo the edit that caused it and log that.
10. **Compile and build:** `pnpm run import -- --only=<date>`, then `pnpm run build`. Three
    attempts, then stop and report the error verbatim.

## Post-run

- Do **not** commit or push. The operator commits the edition and the review together.
- **Report** the verdict `proofread:state` gave at the start, how each finding of the source check
  was closed, the number of changes and questions, and whether doctor, import and build passed.
