---
title: Proofread AI Morning Bulletin — the second reader
type: task
profile: bulletin
model: glm-5.2:cloud
scheduled:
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

Step 2 is what makes your changes a readable diff. Your review file is the record that
survives even if step 2 is skipped.

## What you may touch

- `bulletins/ai-morning-bulletin-<date>.md` for today's date only, and only with `fs_patch`.
  Never `fs_write` the whole edition: a rewrite cannot be reviewed.
- `reviews/<date>.md`, which you create.
- The `content/` files that `pnpm run import` regenerates.

The approval policy is the writer's: see **Approval / unattended execution** in
`tasks/update-ai-morning-bulletin.md`. It adds `bash(pnpm run evidence*)` and
`fs_write(reviews/*)` for this task.

**Never touch in `coverage`:** `id`, `status`, `url`. Those are what tomorrow's run
classifies against, and changing one breaks a serial. You may correct a `line`, but only
when the same fact is corrected in the body.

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

The teaser, TL;DR, 🔮 and 🏛️ are written first and compressed hardest, so they are where a
punchy line outruns the facts. Test every *"X, not Y"* and every *"the only…"* against the
section that holds the detail.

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

## How to edit

- **The smallest edit that makes the sentence true.** Not the best sentence you could
  write. If a correction wants more than a sentence or two, flag it rather than rewrite.
- **Never remove a qualifier.** *Reportedly*, *per*, *alleged*, *according to*, *claims* —
  every one in the original survives your edit unless the fact it hedges was cut entirely.
  Plain prose is paid for in hedges, and `docs/newsroom-pipeline.md` records a reviewer
  that traded away exactly that without being asked.
- **No new stories, no new claims.** You may use the research tools to check a claim. A
  URL you add must come from your own tool results, and `doctor` checks that.
- **Do not restyle.** Voice, structure, section order and emoji are the writer's. A
  sentence you would have written differently but is true stays.
- **When unsure, flag instead of fix.** A question for the editor costs nothing. A
  confident wrong correction on a site that publishes on push costs a retraction.

**The last pass, before you write the review:** re-read each changed sentence beside its
original and ask only one thing. Did a qualifier go missing? This is cheap, and it is the
failure a second reader is most likely to introduce.

## The review file

Write `reviews/<date>.md`. It is the log of what a writer run could not catch. Read across
a month of them, it is how the next rule for the writer earns its place (see
`docs/bulletin-task.md`). `reviews/2026-09-23.md` is the reference. Match its shape:

```markdown
---
edition: YYYY-MM-DD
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

## Procedure

1. **Get the date** from the session's current-date context.
2. **Read the edition**, `bulletins/ai-morning-bulletin-<date>.md`, in full. Do not read
   `content/<date>.mdx` or the writer's transcript.
3. **Read `reviews/2026-09-23.md`** for the shape of the output.
4. **Check** in the order of **What you are looking for**, running `pnpm run evidence` for
   every named-party claim in the summary layers and every one you doubt below them.
5. **Edit** with `fs_patch`, one hunk per change.
6. **Re-read your changes for lost qualifiers.**
7. **Write** `reviews/<date>.md`.
8. **Check it:** `pnpm run doctor -- --only=<date>`. Errors fail the run. You should not
   have introduced a new warning; if you did, undo the edit that caused it.
9. **Compile and build:** `pnpm run import -- --only=<date>`, then `pnpm run build`. Three
   attempts, then stop and report the error verbatim.

## Post-run

- Do **not** commit or push. The operator commits the edition and the review together.
- **Report** the number of changes and questions, and whether doctor, import and build
  passed.
