# The newsroom pipeline

**Status: partly built.** The roles below are now two tasks. `tasks/write-article.md` is the
writer. `tasks/review-article.md` is the fact-checker, proofreader and hedge check in one
session, in the order argued for below. The human editor is the operator reading the
result. Still not built: separate sessions per role, a second *model* for the reviewer,
and the marking interface. This page records why the roles exist, because the first
hand-written article demonstrated the argument for them by failing in exactly the places
the missing roles would have covered.

## The idea

Traditional reporting separates three jobs that one agent currently does at once:

| role | asks | what it catches |
| --- | --- | --- |
| **writer** | is there an argument, and does it hold? | a thesis that does not survive its own evidence |
| **proofreader** | can a reader follow this on one pass? | mannerism, obliqueness, a buried thesis |
| **fact-checker** | is each claim true, and traceable? | a wrong date, an invented citation, a missing hedge |

They are not stages of politeness. They are **adversarial to each other**, and that is the
point — the writer wants the sentence to land, the proofreader wants it plain, the
fact-checker wants it hedged. A single agent doing all three resolves the conflict in its
own favour every time and never notices.

Above them, a **human editor** who marks rather than rewrites.

## Why this is not speculation

Every role on that list has already earned itself on the one article that exists.

**The fact-checker.** `pacing-alone-is-legal` opened on "On 1 September 2026, OpenAI slowed
down." The pause was 18 August; 1 September was the *disclosure*; the model shipped on
3 September. Three errors in one sentence. It passed `doctor:articles` and a self-review,
and was caught by a human who remembered the launch date.

**The proofreader.** A second model (GLM 5.2) read the piece cold and reported that it
"withholds its own point until the reader has already done the work the article should have
done for them" — locating the thesis two-thirds of the way in. It also found ten instances
of one mannerism. Neither was visible to the writer, because a writer cannot read their own
prose cold. That is not a model limitation; it is the same reason human newsrooms employ
sub-editors.

**The adversarial part, demonstrated.** Asked for a plainer closing sentence, that same
second model returned three, and **all three asserted as fact an agreement that is so far
only alleged** — about four named companies, on a site that publishes the moment `main` is
pushed. It fixed exactly what it was asked to fix and silently traded away a hedge nobody
had told it to keep.

That is the strongest finding here. A helper does not degrade gracefully outside the metric
it was handed. So the roles cannot simply be run in sequence and trusted; **the
fact-checker has to run after the proofreader**, because plainness is bought with hedges.

**The line editor, which the table above does not have.** `a-contract-not-a-law` went
through two rounds of revision. The writer revised and the reviewer checked facts, twice.
Every fact got better, and the prose got worse:

- the body grew from 1,973 to 2,536 words;
- one paragraph appeared twice;
- "beyond the law" ran to fourteen uses;
- a section restated the standfirst;
- a heading claimed two limits were drawn on the same day;
- the first version's reveal was cut for no factual reason.

The operator saw all of it in one read. The cause was structural. Every pass *adds*: a
correction arrives as a new sentence, and a moved fact stays where it was too. The
proofreader is scoped to smallest edits and told not to restyle, so no role owned the
question "does this read worse than the version it replaced?" The task files now carry the
cheap half of that role: a revision rewrites rather than patches, grows at most 10%, and
the reviewer reads it against the previous version. A separate line-editing pass is the
expensive half. It goes after the writer and before the fact-checker, because like the
proofreader it can trade away a hedge.

## Ordering, which matters more than the roster

    writer → fact-checker → proofreader → fact-checker (hedges only) → human

The second fact-checking pass is narrow on purpose: it re-verifies nothing, it only asks
whether any qualifier — *alleged*, *reportedly*, *according to* — went missing during the
rewrite. Cheap, and it closes the failure demonstrated above.

## The human-in-the-loop part

The editor marks; the agents rewrite. The marks are deliberately **not instructions**:

- *don't like it*
- *this way is better* (with a suggested phrasing)
- *don't understand*
- *is that really correct?*

The distinction is the whole design. "Don't understand" is not a request to simplify — it
is a **report of where comprehension failed**, and the fix might be a different structure,
an added gloss, or cutting the sentence. An editor who has to specify the fix is doing the
writer's job; an editor who marks is doing the editor's.

"Is that really correct?" is the most valuable mark, because it routes to the fact-checker
rather than the writer, and because a human's suspicion is a better selector than any
heuristic. The Astra error was caught by exactly this instinct, expressed in exactly these
words.

**The interactive form** — marking passages in the article view itself — is the obvious
interface and the part most likely to be over-built. What is actually required is a stable
way to address a passage and attach a mark to it. A review document with quoted passages
already does this, at zero cost; the review of `pacing-alone-is-legal` was conducted that
way and worked.

The target is still the article view. The operator marks passages in botbandit's document
editor. Each mark routes by its kind: *is that really correct?* goes to the fact-checker,
and the rest go to the writer. The loop runs until a read produces no marks. That gives
the loop the stopping rule it is missing (blocker 2 below): it stops when the human has
nothing left to mark. Until that exists, a round is a list of quoted passages in the
instruction the operator hands the Newsroom agent. That is how the operator's critique of
`a-contract-not-a-law`'s revision 2 reached its revision 3.

## What blocks it

1. **Addressing a passage.** Every mark needs to survive a rewrite of the sentence next to
   it. Quoted text is stable until the quote changes; a line number is stable until
   anything above it moves. Neither is obviously right.
2. **Knowing when to stop.** Writer and proofreader can trade edits indefinitely, each
   improvement provoking the next. A newsroom stops at deadline. This has no deadline, so
   it needs a stopping rule, and a round cap is the crude version.
3. **Cost.** Four passes plus a human over ~1,900 words, against a trigger expected to fire
   a few times a week.
4. **The fact-checker's actual power is limited.** It can verify a URL was returned by a
   tool and that a date matches the archive. It cannot verify that a source *says* what the
   sentence claims. That gap is real and does not close with more passes — see
   `docs/articles-plan.md`, blocker 2.

## What already exists and would be reused

- `pnpm run doctor:articles` — the mechanical floor. Contract, budgets, source coverage, a
  real MDX compile, and the withheld-noun cap. **A rule that lives here binds whoever
  writes**, which is the point: the generator may be a different model in a month, with its
  own mannerisms and no awareness of these.
- `pnpm run doctor` — the bulletin checker, including the provenance check that reads a
  run's tool results rather than its own prose.
- The `bulletins/` archive — pre-verified URLs and a per-day record that a date claim can
  be checked against. This is what caught the Astra error, once someone thought to look.

## What would trigger the rest

The roles are hypotheses fitted to a single article. `reviews/articles/<slug>.md` now
records, for every article the tasks produce, what the reviewer changed under each pass.
Read across a few of them, that shows which roles keep earning their pass and which fire
once and never again. That is when to split a role into its own session, or drop one.

The model is the other open lever. The strongest evidence on this page, a cold reader
finding the buried thesis, came from a *different* model than the writer. Both tasks run on
`glm-5.2:cloud` today, because it is the only model this repository's config defines; the
fresh context is what they get. `docs/articles-plan.md` says what adding a second model
would take.

The bulletins' `tasks/proofread-ai-morning-bulletin.md` is the sibling of the review task:
a fact-checker and a proofreader in one pass, scoped to corrections, logging to `reviews/`.
