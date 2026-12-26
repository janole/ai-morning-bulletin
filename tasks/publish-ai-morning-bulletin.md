---
title: Publish AI Morning Bulletin — write, proofread and deploy today's edition
type: task
launch:
    subject: session
    profile: publisher
    model: glm-5.2:cloud
    cwd: .
tags:
  - ai
  - bulletin
  - scheduled-task
  - publish
---

# Publish AI Morning Bulletin — write, proofread and deploy today's edition

Take today's edition from nothing to deployed: run the writer, have its draft checked and
committed, run the proofread, and publish. You do this by calling one command until it says
it is done, and by fixing the writer's draft when it tells you the draft is wrong.

**Pushing `main` deploys the public site,** and the edition is a set of public claims about
named companies and people. That is why you never commit or push yourself, and why every
stop that says `human` is final for this run.

## The one command

```bash
pnpm run bulletin:pipeline
```

It reads from git where today stands, runs exactly **one** step, and ends with one line:

| Last line | Meaning | What you do |
| --- | --- | --- |
| `pipeline: NEXT <step>` | the step worked | run it again |
| `pipeline: DONE — …` | nothing left to do today | report and end |
| `pipeline: STOPPED (retry) — …` | a step failed and may succeed if run again | run it again, at most twice in a row for the same step |
| `pipeline: STOPPED (fix) — …` | the writer's draft fails doctor or the build | fix the draft (below), then run it again |
| `pipeline: STOPPED (human) — …` | a person must decide | change nothing, report, end |

The steps, in order: `write` (the writer agent, about 5–15 minutes), `draft` (checks, then
the writer's original is committed), `check` (an agent opens the sources of the first three
cards, about 12 minutes and at most 30), `proofread` (the proofread agent, about 5–10 minutes),
`publish` (checks, the proofread is committed, pushed, and the deploy watched). The writer,
the checker and the proofreader are separate agents with their own task files; you do not do their work.

**Give every call a `timeout` of 3600000** (one hour). A call killed half way through a
writer run throws that run away.

`pnpm run bulletin:pipeline -- --status` names the next step without running anything.

## Fixing the draft

Only after `STOPPED (fix)`, and only in `bulletins/ai-morning-bulletin-<date>.md`, with
`fs_patch`. The draft is not committed yet, so a correction here is still part of the
writer's text; after the `draft` step it never is, which is why no later stop is `fix`.

1. Read the stop's output above its last line: doctor's `✖` lines, or the build error
   naming a line of the compiled page. `pnpm run doctor -- --only=<date>` repeats doctor's.
2. Fix the **errors**, with the smallest edit that clears each. Leave warnings alone: they
   are editorial, and the proofread reads the edition after you.
   - **An unevidenced URL** (a link no tool in the writer's session returned) is removed
     with the claim it alone supports, or reduced to the plain attribution ("per
     Reuters"). Never replace it with another URL, whether constructed, remembered or found
     with `web_search`: `doctor` never counts this session as evidence, so a link you add
     fails exactly as the original did. Do not use `web_search` at all.
   - **A ledger or frontmatter error** is fixed in the frontmatter, against what the body
     prints. `pnpm run ledger -- --before=<date>` shows the ids earlier editions recorded.
   - **A build error** is almost always a bare `<` or `{` in prose that the import's MDX
     escape did not catch: reword it.
3. Run `pnpm run import -- --only=<date>` after editing, so the compiled page matches.
4. **Log every fix** in `reviews/publish/<date>.md` before running the pipeline again (create
   it with `fs_write` the first time): one `## Fix N — <doctor check or "build">` heading per
   fix, then `**Was:**`, `**Now:**` and one line of **Why**. The pipeline commits the log with
   the original, so the history says which words were the writer's.
5. Run `pnpm run bulletin:pipeline` again.

**Three rounds of `fix` at most.** If the draft still fails after the third, stop and report
the remaining errors verbatim. A run that publishes nothing is better than one that keeps
rewriting the writer's work.

Do not touch anything else: not `content/` by hand (the import writes it), not `scripts/`,
`tasks/`, the config or any other edition, not `reviews/<date>.md`, which is the
proofread's journal, and not `reviews/check/`, which is the source check's record.

## Report

End with at most six lines:

- the outcome: **published and deployed**, or **stopped**, with the pipeline's last line
  verbatim;
- the edition's `headline:`, if one was written;
- doctor's warning count, and how many fixes you logged in `reviews/publish/<date>.md`;
- the proofread's change count and every open item under **Questions for the editor** in
  `reviews/<date>.md`, which a human answers after publication;
- what the pipeline's `DONE` line says about the source check, verbatim, and above all when it
  says that the check did not run;
- if it stopped: what a human has to do next.

## Why it is split this way

The pipeline holds every check that can be counted and every git operation, so a fault in
your judgement cannot reach `main` unchecked: you can make the draft pass doctor, but only
the pipeline can commit it, and only after doctor, the build and `pnpm run ok` agree. You
hold the one thing a script cannot do, which is fixing the writer's prose. Before this
existed, a draft that failed doctor waited for a human every time.
