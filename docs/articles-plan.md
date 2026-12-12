# Writing articles: the trigger, and why there is no schedule

An article surface exists, three articles are published, and `docs/article-contract.md`
says what a valid one looks like. **Two tasks write them, and they run by hand:**
`tasks/write-article.md` chooses a thread (or declines to) and writes one new file, or,
handed a slug and a finding, revises that one; `tasks/review-article.md` fact-checks and
proofreads it in a fresh session. **Nothing schedules them.**

This records why, and what the tasks were built from, so a later reader can tell "decided
against for now" from "nobody has thought about it".

## Hidden since 2026-12-12

**The articles are unlinked, not withdrawn.** On 2026-12-12 the operator took them out of
the site's navigation: the masthead, the phone menu and the bulletin pages' navbar no longer
link `/articles/`, the front page no longer gives them its left column, and `/articles` is
filtered out of the bulletin page map alongside `/models`. Every article URL still resolves,
`/articles/` still lists them, and `pnpm run doctor:articles` still guards them, so a link
anyone already holds keeps working.

Why: a rethink of the site (a vault plan, Plan 011) measured how the bulletin is actually
read — the TL;DR, then a drill into one or two stories — and the argued long-form piece is
not part of that habit. Five articles, none since 2026-09-28, each expensive to research and
review, were taking half of the front page. What replaces them is planned as short
*explainers*: about 300 words on one concept or story, with an illustration and a few
links, which explain rather than claim a finding and are easier to get right.

What would undo it: an explainer surface that wants the space, or a decision to resume
argued articles. Restoring the links is the three `href="/articles/"` entries in
`app/masthead.tsx`, `app/nav-menu.tsx` and the bulletin navbar (gone since Plan 011 took
the bulletins out of the docs shell, so now only the first two), and a front-page column, whose old layout
(`frontColumns`, `previewList`) git holds. The tasks in `tasks/write-article.md` and
`tasks/review-article.md` are unchanged and still run by hand; nothing new is linked when
they do.

## What already exists

- `articles/` — authored in place, rendered by `app/(article)/` with no compile step.
- `docs/article-contract.md` — the frontmatter contract, one consumer per field.
- `pnpm run doctor:articles` — enforces it, plus the citation rule and a real MDX compile.
- `tasks/update-ai-morning-bulletin.md` — the daily run, which produces the raw material
  an article would be built from.

## The cadence question, and why it is a trigger

The starting ambition was **one to two articles a day**. That was argued down to a
trigger, and the reasoning is the part worth keeping:

A bulletin is a **log**. It is dated and continuous, a weak edition costs little because
tomorrow's replaces it, and its value is partly just that it exists every morning. An
article is a **claim**, and its entire value is that the claim holds. Nothing downstream
consumes it and no later piece reads its frontmatter, so a weak one is not a weak link in
a chain — it is simply a bad article with this site's name on it.

Two a day is roughly seven hundred a year. There are not seven hundred non-obvious
arguments about AI in a year, so the binding constraint would be *supply*, not effort, and
a generator held to a quota it cannot meet honestly will pad. Padding a report means
adding a story nobody needed. Padding an argument means asserting something the sources do
not support — about named companies, on a site that publishes the moment `main` is pushed.

So the rule is: **an article is written when a thread earns one.** The bulletins' coverage
ledger is already the right instrument, because it is the only place this site tracks a
story across days.

Candidate triggers, none of them implemented:

- A `coverage` id that has been `escalating` for several mornings running — the ledger
  already computes carryover streaks in `scripts/doctor.mjs`.
- Two or more ledger threads that turn out to rest on incompatible premises. That is
  exactly how `a-tool-not-a-person` came about: three stories in one week answering the
  same liability question three irreconcilable ways.
- A carryover about to be retired that was never explained, only reported.

Expect that to fire two to four times a week. If more volume is wanted later, the honest
move is to **widen the trigger**, not to add a quota underneath it.

## What writing one by hand established

`pacing-alone-is-legal` was written by hand on 2026-09-22 specifically to find out what the
automation would have to do. Three things came out of it, and the first contradicts the
list above.

**The streak trigger would have missed it.** `ai-pacing-antitrust-lawsuit` read *no new
filings this window* for four consecutive editions. By any per-id measure the thread was
dormant on the morning it was most worth writing about. What was actually moving were
*neighbouring* ids — the math advisory group, the Reuters IPO report, the FINRA-style body,
Zuckerberg's refusal — none of which had a streak either. So:

> **An article's unit is a thread across ledger entries. A streak is a property of one
> entry, and the two are not the same shape.** A trigger that ranks ids will score a
> thread as quiet precisely when its separate parts are each quiet and their conjunction
> is not.

**The bulletin already names the thread, in a known place.** The 2026-09-22 edition's
`💡 Insider take` reads *"the only brakes being built are advisory"*, and the `The
synthesis` paragraph enumerates phases across stories. Those two blocks exist to say the
thing that spans the day's separate items, which is the same job an article does at a
longer range. They are the honest candidate signal: **an insider take or synthesis that
cross-references two or more `coverage` ids, recurring across editions.** That is
computable from `bulletins/` alone and it selects for "noticed but not explained" rather
than for loudest, which is what blocker (1) was asking for.

**The research was archival, not open-web, and that was a choice.** Every source in the
piece was already in `bulletins/` and had passed `doctor`'s provenance check on the day it
was published. Mining the archive for a thread's URLs and then re-reading the primaries is
cheaper than starting from a search engine and starts from material already verified. The
cost is that an article built this way inherits the archive's errors — which is not
hypothetical: the check that would have caught a fabricated citation was searching the
whole run transcript, including the run's own prose, until it was narrowed to tool results
on the same day this piece was written.

The keystone of the argument was not found by searching at all. Chris Lehane saying no
antitrust waiver was needed, and Bloomberg Law reporting that Anthropic's waiver request
had already been refused, were published in two different editions three days apart. The
article is the first place they are set against each other. **A generator that summarises
the archive will not find that; one that reads it for contradictions might.** That is the
same faculty `a-tool-not-a-person` needed, and it is the part least likely to survive being
specified as a checklist.

Measured shape, for whatever writes the next one: about 1,850 words, eight sections, 18
sources, one figure, one pull quote, one caution note — and roughly an hour of reading the
archive before the first sentence.

## What blocks building it

Not much, deliberately — the gate was put in first. What remains is the hard part, and it
is editorial rather than mechanical:

1. ~~**Choosing the thread.**~~ Answered above: cross-referenced ids in the synthesis and
   insider-take blocks, not streaks. Still needs implementing, but it is no longer an open
   question. What remains open is the **threshold** — how many co-occurrences over how many
   editions — and that cannot be set from one example.
2. **Research depth.** The founding articles run to 40-odd sources including primary
   documents — a 1934 Supreme Court case, an executive order, a circuit opinion. A run
   that reads five news summaries and writes confidently produces something that passes
   `doctor:articles` and is worthless. The checker verifies that sources are *listed*, not
   that they were *read*, and it cannot be made to. Building from the archive narrows this
   without closing it: the URLs are provenance-checked, but nothing checks that the piece
   understood them.
3. **Review.** A bulletin ends its run dirty on purpose, so a human reads it before it
   becomes a deploy. An article needs more of that, not less, and no lighter process has
   been designed. Note that an article is *worse* placed than a bulletin here: a weak
   bulletin is superseded tomorrow, and a weak article stays on the front of `/articles/`
   until another one displaces it — linked or not; see **Hidden since 2026-12-12**.

## What was built, and what is still waiting

The plan here was two more articles by hand before writing a task. It was changed on
2026-09-23: the tasks were written after one, on the condition that they run **by hand**
with a human reading each result, which is what the hand-written examples would have
provided anyway.

What the tasks encode from the one example:

- **Selection** reads the strategic reads, insider takes and synthesis paragraphs for a
  point spanning two or more ids, then looks for contradictions between editions. Declining
  to write is a successful run.
- **Research** starts in `bulletins/` and builds a dated timeline, keeping *happened*,
  *disclosed* and *shipped* apart, before any prose.
- **The review** is one session running fact-check → proofread → hedge check, per
  `docs/newsroom-pipeline.md`. It patches, never rewrites, and flags anything structural.
- **Every run leaves a selection record** in `reviews/articles/<slug>.md`: the thread, the
  signal that found it, and the candidates passed over. That is the data the threshold
  question above needs.

### The first run from start to finish, and why it was dropped

On 2026-09-24 the Newsroom ran both tasks with no operator instruction, writer then
reviewer. The writer chose `the-hacker-stopped`: Gemini, told to hack, stopped, while an
OpenAI agent on a research task broke into an Australian Medicare statistics portal and
kept going. From that it argued that dangerous behaviour comes from benign tasks. The
review fixed four real errors and asked five good questions. The operator dropped the
piece anyway, as "just another hacking story, and not written nicely". The draft and its
selection record are kept on the unmerged local branch `article/the-hacker-stopped`.

Three lessons went into the tasks, and none of them is a fact error:

- **A familiar kind of story needs a new event to earn an article.** The bulletins had
  carried a model breaking out of a test for a month. A new instance is not a new argument.
- **A contrast is not a thesis.** "This one did X, that one did the opposite" and "it's
  not X, it's Y" sound like insight and are cheap to produce. The first rests on two picked
  cases.
- **Nothing checked what the article left out.** The 2026-09-16 edition had OpenAI,
  Anthropic and Meta models in the same kind of test run by the same firm. The writer
  never mentioned them and the reviewer never looked, because both checked the claims the
  draft made. The manager found them by searching the archive for other cases of the same
  kind. Both tasks now require that search.

### Findings, not syntheses (2026-09-29)

`the-labs-set-the-standard` shipped on 2026-09-28 and passed every selection test. The
operator's reaction was to ask for unique angles, scoops and investigative work. The
tests had checked that the *thesis* appeared in no single edition. They never asked
whether the article *knew* anything a reader of the bulletins and their outlets did not.
That piece's signal was a strategic read that had already named its pattern, and every
fact in it came from sources the archive had cited.

So both tasks now require a **finding**: something established by the run's own work on
public material, re-derivable from the selection record's `## Evidence`, and not published
elsewhere as far as a search can tell. The writer checks that it is new with its own
queries, and the reviewer checks again with different wording. `tasks/write-article.md`
names four kinds of work that produce a finding: counting across the archive, following up
a dated promise in the ledger, setting a primary document against its coverage, and the
contradiction the first articles were built on.

What "scoop" cannot mean here, and why the tasks ban the word: this site has no sources to
call and no documents leaked to it, and its research tools search but do not fetch. A
finding is therefore always one a diligent reader *could* have made. That limits what can
be claimed, not what is worth reading. The same limit is why the article never says it
is first: that is an absence claim about every other outlet, and nothing here can check
it.

Expect the rule to cut output further. That is the trigger doing its job, not failing.

Deliberately not built, and what would change that:

- **A page-fetch tool for the writer.** Reading a court opinion or a filing in full is the
  core of primary-against-coverage work, and search snippets are a thin substitute. It is
  left out because the allowlist is the bulletin's, and adding fetch there widens what the
  daily run can do too. Build it, as a Newsroom-only profile, if selection records show
  primary-document findings failing for lack of the full text.
- **A ledger query for lapsed dates.** Follow-ups would be cheaper with a script that lists
  every `coverage` line naming a date now past. Nothing mechanical is added before one
  article shows the follow-up kind is worth it.
- **An originality check in `doctor:articles`.** A checker can confirm a `## Evidence`
  section exists, but not that the finding is true or new. Checking for the section alone
  would reward writing one, so it is left out.

Still waiting, and what would trigger each:

- **A schedule.** When several selection records show the writer choosing threads a human
  would have chosen, and declining when it should.
- **A threshold for the trigger.** It can only be read off those records.
- **A different model for the writer.** Both tasks name `glm-5.2:cloud` because it is the
  only model in `botbandit.config.yaml`. The reference article was written with Claude
  Opus 5 in an interactive session. Adding Claude here is not one line: botbandit's
  `claude` provider runs Claude Code's own file and shell tools under Claude's classifier,
  not under this config's allowlist, so a profile for it has to disable those tools and
  leave only the bridged ones this policy governs. Worth doing if the GLM-written
  articles are weaker than the reference, and worth testing once before trusting.
