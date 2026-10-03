# How the bulletin task is designed

`tasks/update-ai-morning-bulletin.md` is the longest file in this repository and the only
one no human reads end to end. This explains what kind of document it is and how to change
it. It deliberately does **not** restate its rules: each rule carries its own reason inline,
next to the rule, because a reason kept in another file is a reason the next reader
deletes.

## It is a contract, not a prompt

A prompt asks for a good result. This file specifies one, and two other things depend on
the specification holding:

- **The site.** Its *frontmatter contract* section is the agreement between the generator
  and the pages that render the output. A new field and the surface that renders it land in
  one commit, or the site ships a page with a hole in it.
- **Tomorrow's run.** `coverage` is not documentation of what was covered; it is the input
  the next morning classifies against. An id written carelessly today is a story that
  silently restarts as NEW tomorrow.

So a change here is a schema change with two consumers, not an edit to some wording.

## Where it came from, and why that matters

The account of its origin is the author's: one bulletin was written by hand-prompting a
model until the result was good, and then the *same* model was asked to write a prompt that
would reproduce it. Everything since is patches on that.

The session is gone — no local store holds anything about the bulletin before
2026-07-08, and the earliest reference is a passing one. The first eleven commits of the
file in this repo begin after it had already moved here from the notes store it was written
in. There is no earlier record to consult.

Two consequences are live today:

- **The first edition is still the style canon.** `bulletins/ai-morning-bulletin-2026-07-08.md`
  is frozen and the task points the generator at it for voice and structure. The style of
  every edition since is anchored to one hand-made example rather than to a style guide.
  That is a feature — a worked example says more about voice than any list of adjectives —
  but it means the canon is *evidence*, not law. Do not edit it to match a new rule.
- **Some rules are over-fitted to that example**, because they were induced from it. The
  archive is now the better evidence base: seventy-odd editions, all machine-written, all
  measurable. Prefer it.

## How a rule earns its place

Every rule added since the file came into this repo followed the same five steps, and a new
one should too:

1. **A reader notices a defect in a published edition.** Not a hypothetical — something that
   made the morning worse.
2. **Measure it across the archive.** Nearly every "this feels wrong" is either chronic or
   was one bad day. The two want different fixes, and a throwaway script over `bulletins/`
   settles it in minutes. The teaser budget, the carryover retirement rule and the say-it-once
   rule were each written against numbers, and each turned out to be a format defect the
   generator was faithfully obeying rather than a writing failure.
3. **Write the prose rule**, with the measurement that justified it kept beside it. The
   number is the part that stops a future reader from "tidying up" the rule.
4. **Make `pnpm run doctor` measure whatever half of it is countable.** A rule only the
   model checks is a rule the model grades itself on, in the context that just broke it.
5. **Leave the other half in step 9 explicitly.** Say outright what doctor cannot see, so
   the run spends its attention there instead of re-counting characters.

The split in steps 4 and 5 is the load-bearing one. Step 9 used to carry the countable rules
too; a run would assert it had checked them and be wrong. Errors from doctor fail a run;
warnings are editorial and are meant to be read and overruled, not silenced.

## Where a rule goes

| It is… | It belongs in… |
| --- | --- |
| something the edition must say or not say | the task, as prose with its measurement |
| countable in a finished edition | `scripts/doctor.mjs`, with a test |
| a fact about the build or the repo that costs time to rediscover | **Known traps** in `AGENTS.md` |
| a field the pages render | the *frontmatter contract*, plus the surface, in one commit |
| an idea decided against for now | a doc in `docs/`, with what would trigger picking it up |

## One consumer per thing

The same doctrine now appears at two levels, and both arrived by breaking it first:

- **Each frontmatter field has exactly one consumer.** `description` was originally both the
  public standfirst and the machine-readable memory the next run reads. The machine won, and
  73 editions carry a median of 700 characters of semicolon-separated inventory where a
  standfirst should be. `teaser` exists because of that.
- **Each fact has exactly one layer.** `teaser`, TL;DR, 🔮 and 🏛️ are four summaries of the
  same day read one after another, and nothing said what one may contain that the others may
  not — so a dominant story got its framing restated four times. See **Say it once**.

When adding anything, name its single consumer. If it has two, it will be written for the
machine and the reader will get the leftovers.

## The second reader

Step 5 above leaves the uncountable half of a rule to the run itself, and the run grades it
in the context that wrote the sentence. For most rules that is the best available. For one
class it is not: whether a sentence says what its source says. 2026-09-23 passed `doctor`
with zero errors and still had four defects a cold reader found in minutes. The worst was
"Palantir blames bad data", which was one anonymous HN comment carrying three paragraphs of
argument.

So `tasks/proofread-ai-morning-bulletin.md` runs after the writer as a separate session,
under the same profile, with `pnpm run evidence` to see what the writer's tools actually
returned about a phrase and which tool returned it. It edits by patch, never removes a
qualifier, and logs every change in `reviews/<date>.md`.

The reviews feed step 1 of **How a rule earns its place**. A defect that shows up in a
month of reviews is chronic and earns a rule for the writer. One that shows up once was a
bad day. Today's four are already in the writer's task, because the reference review found
each of them in a published edition.

What it does not buy: a different model. It runs on the writer's model today, and a
fresh context is most of the gain. `docs/newsroom-pipeline.md` has evidence that a second
*model* catches more. That is a one-line change in the task's frontmatter once there is a
provider for it in `botbandit.config.yaml`.

## A side job: the catalogue snapshot

Step 14 runs `pnpm run snapshot:models`, which has nothing to do with the edition. It rides
on this run for one reason: this is the one thing that runs every morning, and the models
registry (plan-008, `docs/model-registry-contract.md`) wants a daily snapshot of OpenRouter
and models.dev whose history only grows on days it is taken. Its one consumer is the
registry; the edition neither reads it nor waits for it.

So it is built to be unable to hurt the edition. It runs **last**, after the build has
already proven the edition renders. It is **best-effort**: a failure is reported and is not
a failed run. Its allowlist entry is an **exact** match with no arguments, because it is
the only command on the list that reaches the network outside the research tools. And the
script stamps the files with the day it ran, so a missed day cannot be backfilled from a
later fetch: a gap in the history is a real gap, and is visible as one.

If the registry ever gets its own scheduled task (`maintain` in plan-008), the step moves
there and this section goes.

## Deliberately absent

- **Committing and pushing.** Not in the agent's allowlist and not an oversight: pushing
  `main` publishes, so a run ends with a dirty tree on purpose and a human reads the edition
  before it becomes a deploy.
- **A style guide.** The frozen reference edition does that job; see above.
- **Per-edition revision history.** Parked with its reasoning in `docs/bulletin-versioning.md`.
- **The countable rules in the checklist.** Moved to doctor in full; putting one back means
  the run certifies its own homework again.
