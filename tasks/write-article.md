---
title: Write an AI Morning Bulletin article — one finding, argued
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
---

# Write an article — one finding, argued

Find **one thing the bulletin archive can show that nobody has published yet**, establish it
from the archive outward, and argue what it means in a single article in `articles/`. If
no candidate earns one today, write nothing and say why. That is a successful run.

A bulletin is a log: a weak one is replaced tomorrow. An article is a claim. It stays at the
top of `/articles/` until another one displaces it, and it argues about named companies on a
site that publishes when `main` is pushed. So this task is built to stop you writing a piece
the sources do not support, before it helps you write a good one.

*Editing this file rather than running it? Read `docs/articles-plan.md` and
`docs/newsroom-pipeline.md` first. They record where every rule below came from.*

## Where this came from

On 2026-09-22 one article was written by hand to learn what this task would have to do.
It was `articles/pacing-alone-is-legal.md`, and it is the reference for this file the way
the frozen 2026-07-08 edition is the reference for the bulletin. Its first draft passed
`doctor:articles` cleanly. A human review still opened twenty work items against it,
among them a wrong date, a buried thesis, and a term never explained. Every rule below that
cites the reference comes from that review. The review's work list is in the document
store at `notes/review-pacing-alone-is-legal.md`, and the commits that fixed it are
`5484b11`, `c89f5cb`, `144530c` and `1288998`.

## When to run

**By hand, and not on a schedule.** The trigger below is a hypothesis fitted to one example
(see `docs/articles-plan.md`). Every run is also data for tuning it, which is why the run
records what it selected and what it passed over.

**The operator steers through the Newsroom agent, not a file.** The Newsroom's manager
(`newsroom/botbandit.config.yaml`) starts this run with instructions: a theme, or a slug and
a finding. A plain `boba run-task` passes nothing but this file, so it runs with no
instruction and picks a thread or declines.

The full flow:

1. **This task** writes `articles/<slug>.md` and `reviews/articles/<slug>.md`, then
   leaves the tree dirty.
2. The operator commits both unedited: *"Add <slug> exactly as the run wrote it"*.
3. `tasks/review-article.md` fact-checks and proofreads it in a fresh session.
4. The operator reads the article, marks it, and commits.

Step 2 is what makes the reviewer's changes a readable diff.

A revision (see **Revision mode**) runs the same flow on an existing slug. In step 1 this
task rewrites `articles/<slug>.md` and appends `## Revision N` to its review log. In step 2
the commit reads *"Revise <slug>: <new thesis in a few words>"*. In step 3 the reviewer
picks the article up again because the log's last section is a revision.

## What you may touch

- `articles/<slug>.md`: **a new file only.** Check with `fs_ls articles` that the slug is
  free. The policy allows `fs_write` anywhere under `articles/`, so this task's rule is the
  only thing that keeps you from overwriting a published piece. The one exception is
  **Revision mode**, which rewrites exactly the slug it was handed.
- `reviews/articles/<slug>.md`, which you create (see **The selection record**).

Write both paths **relative to the repository root**, exactly as spelled. The approval
policy matches the path you pass literally and refuses an absolute one. Nothing else is
writable: not `bulletins/`, `content/`, `public/`, `scripts/`, the theme or this file.

The profile, allowlist and research tools are the bulletin's. See **Approval / unattended
execution** in `tasks/update-ai-morning-bulletin.md`. The research tools are loaded from
the first turn; there is no `research_activate` to call. You cannot fetch a web page, only
search. Keep that in mind when you check a source.

## Read first

1. `docs/article-contract.md`: the frontmatter fields, their budgets, and the prose
   rules `doctor:articles` checks. **This is the format. Do not guess it from an example.**
2. `articles/pacing-alone-is-legal.md` **in full**. It is the reference for voice,
   structure, how it cites, and how it hedges. `articles/a-tool-not-a-person.md` is a second
   example of the same form.
3. The section **The reader is not in your session** in `AGENTS.md`. It is the most
   frequent failure in this repository, and the reference article's first draft failed it
   throughout.
4. The `title`, `excerpt` and `tags` of every file in `articles/`, so you do not write a
   thread that already has an article, argue again what one already argues, or add a
   sixth piece to a beat that has five (see **Choosing the thread**).

## Revision mode

**Only when you are handed a revision:** a slug that exists under `articles/`, **and** a
*finding*, meaning the reason the argument must change, with its sources. They come in the
instructions that started this run. `run-task` passes nothing but this file, so an
unattended run never enters this mode. A slug without a finding, a finding without a slug,
or a slug that does not exist is not a revision. Run the task as if neither had been given,
and say so in your report.

In revision mode:

- **Skip *Choosing the thread*.** The thread is chosen. Everything else still applies:
  *Read first*, *Research* (from the finding outward, then the archive), *Writing*, the
  hedges, and the doctor and build steps.
- **Test the finding; do not just adopt it.** Check its sources yourself before you cite
  them. If you were given a suggested new thesis, it is one reading, not an instruction.
  You may find a better one, or conclude the finding is wrong, and say which.
- **Rewrite that one file** with `fs_write`, keeping the slug. The thesis, structure,
  `title`, `subtitle` and `excerpt` may all change. Change the `title` or `subtitle` only
  if the new thesis makes it false, and say so in the revision record. Keep `date` as it
  is.
- **Do not quietly drop an earlier correction.** Read the review log's `## Editor` section
  and every fact-check before you write. Each correction listed there stays in the new
  text, unless the finding shows it wrong. If so, say which and why in the revision record.
- **A revision rewrites; it does not patch.** Work from the whole text, not down the list
  of corrections. A correction replaces a sentence, it does not follow one. When a fact
  moves, delete it where it was. `a-contract-not-a-law` went through two patch rounds. It
  grew from 1,973 to 2,536 words and repeated one paragraph almost word for word. It said
  "beyond the law" fourteen times. Its opening lost the reveal that made the first version
  read well. None of that was forced by a fact.
- **Keep what read well.** If the instructions name a baseline version, read it with
  `git show <commit>:articles/<slug>.md`. Keep its structure and its reveal wherever the
  facts allow, and fit the corrections into it, not it into them.
- **The body may not grow more than 10%** over the text you revise, or over the named
  baseline, unless the revision record says why. Count both with `wc -w`.
- **Append the revision record** to `reviews/articles/<slug>.md` with `fs_patch`, below
  everything already there. Do not touch the earlier sections. `N` is one more than the
  highest `## Revision` already in the log, or 1. Copy the instructions that started the
  run into **Instruction** verbatim; **Finding** is your own summary of them:

```markdown
## Revision N

**Revised:** YYYY-MM-DD

**Instruction:** <the instructions that started this run, verbatim>

**Finding:** <one paragraph: what was wrong and the sources that show it>

**Old thesis:** <the one sentence from Selection, or the last revision>

**New thesis:** <the one sentence>

**Cut:** <what came out, and why>

**Added:** <what went in>

**New sources:** <every URL added to `sources`, one per line>

**Title, subtitle, excerpt:** <unchanged, or what changed and why>

**Length:** <words before> → <words after>, by `wc -w`; the reason if it grew more than 10%
```

Add timeline rows for any new dates under the record, as a `### Timeline` table in the same
shape as the original. Do not edit the original table.

## What an article has to find

**Every article carries a finding: something true, checkable from public sources, and not
published anywhere else as far as your searches can tell.** The thesis says what the
finding means. Without one, the piece is commentary on news every reader already had, and
the bulletins already carry commentary every morning.

*This rule dates from 2026-09-29. `the-labs-set-the-standard` passed every test below and
was well sourced, but its signal was a strategic read that had already named its pattern,
and every fact in it had been in the bulletins or the outlets they cite. The operator asked
for unique angles, scoops and investigative work instead.*

**What a scoop can mean here.** There are no sources to call and no documents leaked to
this site, and the research tools search but cannot fetch a page. So a finding is
established *by work on public material*, not handed over. Four kinds of work produce one.
Each uses something only this site holds, or something only this run will bother to do:

- **The archive as a record.** Every edition since 2026-07-08 is in `bulletins/`, dated;
  the structured `coverage` ledger exists from 2026-09-19, and `pnpm run ledger` folds it
  into one entry per story (`--search=<word>` finds one). An id's appearances measure
  nothing from 2026-09-22 to 2026-11-03, when every ledger carried every story ever
  covered; from 2026-11-04 a ledger lists only what its edition printed. Count across them: every agent
  incident and the gap between when it happened and when it was disclosed; every launch
  reported as planned and whether it shipped; every outlet's scoop and whether it held. A
  pattern across three months of editions is invisible to an outlet that covered each
  event once. Before 2026-09-19 a count is a `grep` of prose, so read every hit.
- **The follow-up.** A ledger `line` that names a date — a hearing, a deadline, a promised
  release, "a possible launch by end of 2026" — is a promise on the record. When the date
  has passed, find out what happened. A promise that lapsed quietly is news that nobody
  else is watching for.
- **The primary against the coverage.** A lab's system card, model card or incident
  report; a benchmark's own leaderboard; a pricing page; an earnings call; a court opinion
  or a government readout. Set it beside what the coverage said it says.
  `a-tool-not-a-person` did this with *FTC v. R. F. Keppel & Bro.*, a 1934 Supreme Court
  case that the coverage reported as a precedent it is not. Its review found another: on
  25 September China's Foreign Ministry was reported as declining to confirm the US–China
  AI-incident channel, and on the 26th its own readout confirmed it. Search results carry
  snippets of primary pages; quote only what a snippet actually says.
- **The contradiction.** Two editions or two outlets whose facts cannot both be true, or a
  fact from one that changes what another meant. The first articles were found this way
  (see **Choosing the thread**). It still counts, but only when the conjunction itself is
  the finding and no edition drew it.

**Check that it is new.** Run at least two `web_search` queries that state the finding the
way a headline would. If an outlet has already published it, the finding is theirs: cite
them and look for what their piece lacks, or choose another candidate. Record every query
in the selection record.

**A published finding is a starting point, not a dead end.** What the outlet counted up to
its date, what happened after it, which cases it left out, what it said would happen next:
each is a follow-up only the archive can do. Try that before you drop the candidate.

**This check is easiest to pass with the weakest kind of finding.** A technical or incident
finding (a benchmark claim, a disclosure lag) is usually published by someone within days.
A synthesis that ties several stories together rarely is, because nobody else chose that
combination. So "no outlet has published this" is the least informative for exactly the
candidate most likely to survive it. On 2026-09-29 a run dropped a benchmark candidate and a
disclosure-lag candidate as already published, then wrote a legal synthesis whose novelty
was only its combination, and the operator deleted it the same day. "Nobody has published this" is an absence claim you cannot fully
check, so the article never makes it (see below).

**Show the work.** A finding that a reader cannot re-derive is an assertion. A count lists
every instance counted, with the edition that reported each, in the selection record's
`## Evidence`. A primary-against-coverage finding quotes both passages. A follow-up records
each search and what it found, including searches that found nothing. The article says in
a sentence or two how the finding was established, where it first states it.

**Never call it a scoop.** Do not write *exclusive*, *first to report*, *revealed*, *we can
reveal*, *uncovered* or *nobody has noticed*. Each is a claim about every other outlet that
nobody can check, and a finding that is real does not need the label. Write what was found
and how.

**A finding is not yet a thesis.** A table of disclosure lags is a fact. What it means is
the argument, and every test below still applies to that. Some findings mean nothing
beyond themselves. That is a bulletin item, not an article.

## Choosing the thread

**An article's unit is a thread across ledger entries, not one entry.** Each bulletin's
`coverage` frontmatter lists its stories by `id`. It is tempting to rank ids, e.g. "escalating
five mornings running". That would have missed the reference article. Its thread,
`ai-pacing-antitrust-lawsuit`, read *no new filings* for four editions in a row. Meanwhile
the story moved under neighbouring ids: the math advisory group, the IPO report, the
standards body, Zuckerberg's refusal. None of them had a streak either.

The signal that did find it was already in the bulletins. **Read the last seven to ten
editions' `## 🔮 The strategic read`, every `💡 Insider take`, and every `**The
synthesis:**` paragraph.** Those blocks exist to say what spans the day's separate items. A
candidate is a point that:

- **ties two or more `coverage` ids together**, and
- **recurs in more than one edition** without being explained. It was noticed, not
  argued. 2026-09-22's take "the only brakes being built are advisory" is the pattern.

Then look for the stronger signal, which no summary will surface: **two editions that
contradict each other, or a fact from one edition that changes the meaning of a fact in
another.** The keystone of the reference article was two bulletins, three days apart: Chris
Lehane saying no antitrust waiver was needed, and Anthropic's waiver request already
refused. No edition set them side by side. `a-tool-not-a-person` came from the same
faculty: three stories in one week answered the same liability question three
incompatible ways. **Read the archive for contradictions, not for a summary.**

Then look for the other three kinds of finding, which no take or synthesis will point at:
ledger lines whose dates have passed, the same kind of event reported across many editions,
and a primary document the coverage summarized. A thread from the strategic reads is where
to start looking, not a finding in itself.

Choose between two and four candidates, then test each one:

- **Does it carry a finding** (see **What an article has to find**), and did your
  searches for it come back without an outlet that already published it? A thread without
  a finding is commentary, however well argued.
- **Can you state the thesis in one sentence that no single edition says?** If an edition
  already says it, the article is a recap.
- **Could a reasonable reader disagree with it?** If not, it is a fact, not an argument.
- **Does the archive hold the primary sources?** You need the filings, official posts and
  named reporting, not only thread comments. A thesis that rests on one HN comment is one
  commenter's view.
- **Is it a story the bulletins have not already told many times?** Count the editions
  that carry the same kind of story, not the same `coverage` id: another model breaking out
  of a test, another price cut, another lawsuit. If it is a familiar kind, the article
  needs something groundbreaking: an event that changes what the earlier ones meant, not
  one more instance of them. The operator dropped `the-hacker-stopped` on 2026-09-24 as
  "just another hacking story", after a month of bulletins full of them.
- **Is the thesis more than a contrast?** Two templates are banned as the spine of an
  article: *"this one did X, that one did the opposite"* and *"it's not X, it's Y"*. Both
  sound like insight and are cheap to produce. The first rests on two picked cases and
  hides every case that fits neither; the second knocks down a view nobody stated. If the
  thesis only works as one of these, it is not an argument yet. The first template has a
  third form: *"A was punished for doing X, while B faced nothing for doing Y."* Its
  "nothing" half is an absence claim (no lawsuit, no enforcement, no response), and an
  article cannot make one. The deleted 2026-09-29 piece was built on it.
- **Has an article already argued it?** Read every existing `excerpt`. If one of them would
  support your thesis as its conclusion, your candidate is a repeat, however new its facts
  and title. The deleted 2026-09-29 piece argued that the law had reached labs for slowing
  down but not for their agents' breaches. `the-labs-set-the-standard`, the day before, had
  already argued that no regulator had made the labs answer for their agents.
- **Is it off the last three articles' beat?** Read the `tags` of the three newest
  articles. If a tag other than `ai` and `analysis` is on all three, and your candidate
  would carry it too, pass it over. On 2026-09-29 all five articles carried `regulation`,
  and the operator asked why every piece was about law. The beat is not banned; it has had
  its turn. An operator's theme (see below) overrides this test and nothing else does. A
  run that finds nothing off the beat writes nothing.
- **Does every case of that kind in the archive fit?** A thesis about a kind of event
  ("agents told to hack stop") is a claim about all of them. `grep` the archive for the
  others before choosing. `the-hacker-stopped` rested on Gemini stopping, and the
  2026-09-16 edition held three more models in the same kind of test that it never
  mentioned.

If no candidate passes all nine, **stop.** Do not write an article. Report the candidates
and the test each one failed. There is no quota to meet: two articles a day was argued down
to a trigger because a writer held to a quota it cannot meet honestly will pad, and padding
an argument means asserting what the sources do not support.

### An instruction from the operator

The operator can point you at a theme through the Newsroom agent. Its manager puts the
theme in the instructions that start this run: a theme, a question, or a hunch at a thesis,
sometimes with editions, names or ledger ids to start from. Without one, choose as above.

- **It narrows the search; it does not skip the tests.** Draw your candidates from inside
  the theme, then apply the same tests. The one exception is the beat test: a theme the
  operator chose may sit on the last articles' beat. A hunch at a thesis is a candidate
  like any other, and it can fail.
- **Declining is still allowed, and it is the answer that matters most here.** A topic
  chosen in advance is exactly how padding starts: the piece has to exist, so the argument
  stretches to fit what the archive holds. If nothing in the theme passes, write nothing
  and report what the archive would need to hold for it to pass.

## Research: from the archive outward

**Start in `bulletins/`, not in a search engine.** The archive's links passed `doctor`'s
provenance check on the day each edition was written, so they are pre-verified. For the
chosen thread:

1. `grep` the archive for its `coverage` ids and the names of its people, companies and
   cases. Read every edition that carries them.
2. **Build a dated timeline before writing a word.** Record every event with the **named
   subject**, the **date it happened**, and the **edition that reported it**. Keep three
   dates apart that a draft tends to merge: when something happened, when it was
   disclosed, and when it shipped. The reference draft opened "On 1 September 2026, OpenAI
   slowed down". The pause was 18 August, 1 September was the disclosure, and GPT-6 Astra
   shipped on 3 September. That was three errors in one sentence, all hidden behind "its
   most capable model".
3. **Build the finding's evidence alongside the timeline**, in the shape **Show the work**
   asks for. If the count, the follow-up or the primary reading does not come out, there is
   no article; go back to choosing.
4. Collect each primary source's URL **from the edition that cited it**, copied verbatim.
5. Use `web_search` to check what the archive may have compressed: a court filing's
   number, a quote's exact words, whether something reported as planned happened. You may
   also add a source the archive lacks, but only with a URL copied verbatim from a result.
6. **Check every source's host against `docs/source-reliability.md`.** An archive link is
   pre-verified in one sense only: a tool really returned it. It is not verified in the
   sense that the outlet's claim holds. For a listed source, find what its tier requires,
   usually the underlying document or an independent outlet, and cite that alongside it.
   Without that, name the outlet in the sentence, and do not let its interpretation carry
   the thesis. In the selection record, add a **Listed sources:** line after **Thesis**:
   each listed host, its tier, and what backs it up (or "none").
   *This is a soft rule on trial from 2026-09-26. The doc says when it will be judged.*

Expect this to take most of the run. The reference article took about an hour of reading
before its first sentence.

## Writing

Aim for **1,200 to 1,500 words of body**. The reference ran to about 2,000, and the
operator found that longer than the argument needed. Otherwise, take its shape as a guide
and not a target: six `##` sections, about twenty sources, one `<PullQuote>`. A
`<Note kind="caution">` goes in only when the piece reports an unproven allegation (see
**Hedges are not optional**).

**Take the reference's form, not its subject.** Both examples named in *Read first* are
legal arguments, and so are most of the examples below, because they are what this file
was built from. They tell you how to structure, cite and hedge. They say nothing about what
an article should be about.

**Say each thing once**

- **The `excerpt` states the thesis. The body argues it.** No section restates the
  standfirst, and no heading repeats it. Put the thesis in bold once.
- **Each fact appears once.** Refer back to it; do not tell it again.
- **Repeat a phrase because it is precise, not as a refrain.** Two or three uses of the
  phrase the argument turns on is emphasis. Fourteen is a tic.
- **No signpost sentences.** Delete any sentence that announces what the next one will show.
- **No "not X, but Y" as a device.** Say Y. Deny X only when someone named actually claimed
  it, and name them. The same goes for paired opposites ("one stopped, the other kept
  going") used as a rhythm. The rejected draft of `the-hacker-stopped` was built from them.
  Style guides call this *negative parallelism*, and it is the most recognisable habit of
  machine-written prose. It has three shapes, and each has a plain rewrite:
  - *"It is not a memo. It is a waiver."* Delete the first sentence: "It is a waiver."
  - *"not just a price cut but a signal"*: "a price cut, and a signal that …" Say what it
    signals.
  - *"a directive to propose, not a law"*, the scope hedge. This one is often needed, but
    it reads better as a status: "a directive to propose one; no law has been drafted."
- **No contrast in a line read out of context:** the `title`, the `subtitle`, a `##`
  heading or a `<PullQuote>`. A reader meets those before the paragraph that earns the
  denial. `doctor:articles` warns at one "not X, but Y" in the body and at any contrast in
  those lines. The first two articles' titles, "A Tool, Not a Person" and the slug
  `a-contract-not-a-law`, are the pattern.
- **A `<PullQuote>` is read out of context.** It names its own subjects. "The one that
  asked for more" means nothing to someone who has not read the paragraph around it.
- **A framing phrase is a claim.** "Two labs drew red lines on the same day" says both
  lines were drawn that day. If only the announcements fell on that day, say that.

**Structure**

- **Open on the finding**, through its most concrete instance, in short paragraphs of
  one idea each, and **state the thesis in the first quarter.** A cold reader (GLM 5.2) found the reference draft
  withholding its point until two-thirds of the way in.
- **Close by returning to the opening event.** The reference article opens on the Astra
  pause and its last bullet returns to it.
- **Answer the strongest objection at full strength,** in its own subsection. The
  reference's is "The objection that would undo all of this".
- **Give the load-bearing idea its own heading,** not a passing mention. In the reference
  that is regulatory capture.
- **"What to watch" is plain questions**, each answered in one short paragraph: "Does
  StepFun publish the weights on 15 October?", "Do the labs try to have the case thrown
  out?" A human reader found the abstract version the
  hardest section of the reference draft.

**The reader has not read the archive**

- **Every dated claim names its subject.** Write "GPT-6 Astra", not "its most capable
  model". A named subject can be checked against `bulletins/` and a pronoun cannot. The
  wrong date in the reference hid behind exactly that phrase. `doctor:articles` checks the
  body. It does **not** check the `excerpt`, which is where that error started, so apply
  the rule there yourself.
- **First mention carries the gloss.** A person gets a role ("Greg Brockman, OpenAI's
  co-founder and president"), a case gets what it is, and a term of art gets plain
  sentences. The reference's draft said "waiver" a dozen times without saying it was a
  Department of Justice business review letter. The fix was three plain paragraphs.
- **Re-anchor what the argument rests on.** A case name used again sections later gets its
  anchor back: "the *Buist* complaint", not "*Buist*".
- **Plain words over jargon.** The site's owner reads English as a second language. "Learned
  to break into computers on its own" is better than a paragraph of security terms.

**Hedges are not optional**

- An **allegation stays an allegation** in every sentence that mentions it: *alleges*,
  *according to the complaint*, *reportedly*. Put a `<Note kind="caution" label="…">` near
  the first account of an unproven allegation. The reference's says "Allegations, not
  findings".
- **Say what a source says, not what it implies.** No intent without a source: *not by
  accident*, *deliberately*, *by design*. A thread comment is one commenter's view, never
  a company's position.
- A second model, asked to make the reference's closing plainer, returned three sentences
  that each asserted as fact an agreement that is only alleged. **Plain prose is bought
  with hedges. Do not pay that way.**

**Form**

- The frontmatter is exactly `title`, `subtitle`, `excerpt`, `date` (today), `tags`, and
  `sources`. **The three layers say three different things**: `title` is the hed,
  `subtitle` is one line of *what it argues*, and `excerpt` is a standfirst that works on
  its own in a search result.
- **Cite inline and in `sources`.** Link a claim where it is made, like the reference does,
  and list every URL used in the body in `sources`. `doctor:articles` fails an unlisted one.
  Do not add a `## Sources` heading in the body. `docs/citation-affordance.md` explains why
  the three articles differ; follow the reference.
- **Bold at most four sentences**, and only the conclusions the piece rests on.
- **No `# heading`** in the body; the page renders the title. **No `<Figure>`:** articles carry
  no figures for now (`docs/article-contract.md`). `<PullQuote>` and `<Note>` are available.
- **A bare `<` or `{` in prose breaks the MDX build.** Write "less than" or use a code span.

## The selection record

Write `reviews/articles/<slug>.md`. It has two readers. `tasks/review-article.md` appends
its findings to it, and whoever tunes the trigger later reads the selection:

```markdown
---
article: <slug>
written: YYYY-MM-DD
---

# <title>

## Selection

**Instruction:** <the instructions that started this run, verbatim, or "none">

**Thread:** <coverage ids, comma-separated>

**Signal:** <what found it: which take, synthesis or contradiction, in which editions>

**Thesis:** <the one sentence>

**Finding:** <one sentence: what the article establishes that was not published>

**Method:** <archive count | follow-up | primary against coverage | contradiction>, and how

**Prior reporting:** <each query run to check it is new, and what it found>

**Listed sources:** <host: tier, what backs it up, or "none"> (see `docs/source-reliability.md`)

**Beat:** <the tag the three newest articles share, or "none"; whether this piece carries it>

**Passed over:**

- <candidate>: <which test it failed>

## Evidence

<for a count, a table of every instance, with the edition that reported each; for a
primary against the coverage, both passages quoted; for a follow-up, each search and what
it found>

## Timeline

| date | subject | event | reported in |
| --- | --- | --- | --- |
| YYYY-MM-DD | <named subject> | <what happened> | <edition date> |
```

The timeline and the evidence are the parts the fact-checker will use. Include every date
the article states, and enough evidence that the finding can be re-derived without you.

## Procedure

1. **Get the date** from the session's current-date context.
2. **Read** everything under **Read first**.
3. **Choose the thread**, inside the instruction's theme if there is one, and test the
   candidates. If none passes, go to **Post-run** and
   write nothing. In **Revision mode**, skip this step and read the review log instead.
4. **Research**, and write the timeline down as you build it.
5. **Draft** the article.
6. **Verify what only you can.** `doctor:articles` counts what can be counted, so spend your
   attention on what it cannot see:
   - Read the `excerpt` alone. Does it name every subject it dates? Would a stranger learn
     the thesis from it?
   - Check every date in the piece against your timeline, and every timeline row against
     the edition it cites.
   - Read each paragraph that mentions the allegation. Is it still hedged in all of them?
   - At each first mention of a person, case or term, would a reader who has never seen
     the bulletin know what it is?
   - Is every URL copied from `bulletins/` or from one of your own tool results? Never
     build one.
   - Can the finding be re-derived from `## Evidence` alone? Does the article say how it
     was established? Does any sentence call it a scoop?
7. **Write** `articles/<slug>.md` and `reviews/articles/<slug>.md`. In **Revision mode**,
   overwrite the article and append `## Revision N` to the log.
8. **Check it:** `pnpm run doctor:articles -- --only=<slug>`. Errors fail the run; fix
   them. Read each warning and decide. They are editorial; do not silence one reflexively.
9. **Prove it renders:** `pnpm run build`. If either step fails, fix your article and run
   it again. Three attempts, then stop and report the error verbatim.

## Post-run

- Do **not** commit or push. A human reads the article before it becomes a deploy.
- **Report:** whether an instruction was given and how it narrowed the search; the slug;
  the finding and the method; the prior-reporting queries; the thesis in one sentence; the candidates passed over; and whether `doctor:articles` and
  the build passed. If you wrote nothing, report the candidates and the test each one
  failed. That is the evidence the trigger is tuned from.
- **In a revision, report instead:** the slug, the revision number, the old thesis and the
  new one, whether the `title` or `subtitle` changed and why, any earlier correction you
  reversed, and whether `doctor:articles` and the build passed.
