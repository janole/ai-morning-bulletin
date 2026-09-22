# Writing articles: the trigger, and what is not built

An article surface exists, two articles are published, and `docs/article-contract.md` says
what a valid one looks like. **Nothing writes them.** There is no `tasks/` file for an
article the way there is for a bulletin, and no schedule that would run one.

This records the decision behind that gap, so a later reader can tell "decided against for
now" from "nobody has thought about it".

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

## What blocks building it

Not much, deliberately — the gate was put in first. What remains is the hard part, and it
is editorial rather than mechanical:

1. **Choosing the thread.** A trigger that fires on a carryover streak is easy to compute
   and will mostly select the *loudest* story, which is the one least in need of another
   thousand words. Ranking by "has been reported and not explained" is the actual
   requirement and nobody has written it down.
2. **Research depth.** The two founding articles run to 40-odd sources including primary
   documents — a 1934 Supreme Court case, an executive order, a circuit opinion. A run
   that reads five news summaries and writes confidently produces something that passes
   `doctor:articles` and is worthless. The checker verifies that sources are *listed*, not
   that they were *read*, and it cannot be made to.
3. **Review.** A bulletin ends its run dirty on purpose, so a human reads it before it
   becomes a deploy. An article needs more of that, not less, and no lighter process has
   been designed.

## What would trigger picking this up

A written answer to (1) — which ledger condition selects a thread worth explaining — is
the thing standing in the way. The rest follows the bulletin task's shape closely enough
to copy.

Until then, an article is written by hand, checked with `pnpm run doctor:articles`, and
committed like any other change.
