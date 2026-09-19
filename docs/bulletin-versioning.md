# Bulletin versioning — deferred

**Status: parked, not scheduled.** Nothing in the site is waiting on this, and the two
blockers below are reasons the feature would currently ship empty or wrong rather than
reasons it is hard. Pick it up when the trigger in the last section actually fires.

The idea: a bulletin page shows the edition's revision history — `v1 08:00`, `v2 12:00` —
so a reader can see that the morning's edition was updated and when.

## Where this came from

On 2026-09-19 the generator ran twice against the same date: once as the scheduled
edition, once as the first supervised test run. The second edition was a strict superset of
the first — every story, plus a federal antitrust suit the morning run had missed, plus a
licensing correction (Damo Radar's weights are non-commercial; the first edition called the
whole release Apache-2.0).

That is the case for versioning in one example: the day's edition got materially better
after publication, and the site had no way to say so. It is also the only example, and it
happened because of a re-run nobody planned.

## What already exists

Two thirds of this is built, which is the main argument for keeping the eventual version
small.

- **Git is the version store.** Every edition is one file under `content/`; each revision is
  a commit with an author date. No new storage, no new file format, no migration.
- **The pages already print a revision date.** Nextra's "Last updated on" line renders on
  every bulletin page, read from git history. It is why `fetch-depth: 0` is set in both
  workflows — at the default depth of 1 every page would claim the deploy commit's date.

So the cheap version of this feature is not "build version history", it is "say more with
the history already on the page."

## Why it is not buildable today

### 1. There is nothing to version

Editions are published once. A version list would render `v1` on all 74 pages, which
advertises a capability the publication does not have and invites a reader to look for a
`v2` that never exists. The 2026-09-19 double-run was an accident, not a workflow.

### 2. A git commit is not an edition revision

The obvious implementation — count commits touching `content/<date>.mdx` — is wrong on the
existing corpus, and it is worth knowing why before anyone writes it:

```
content/2026-09-15.mdx
  09-16 16:51  Strip leading emoji from blockquote callouts in imported bulletins
  09-15 22:31  Strip decorative emoji from headings at import
  09-15 19:39  Turn the template into the AI Morning Bulletin archive
```

Three commits, one edition. Two of them are changes to `scripts/import-bulletins.mjs` that
rewrote **every** edition in the archive at once. A naive implementation labels this edition
`v3` and dates its "latest revision" to a day after publication, when the prose never
changed. Any pipeline change — a new escape rule, a frontmatter rewrite, a re-import —
does this to all 74 pages simultaneously.

So a revision counter has to distinguish an *editorial* revision from a *mechanical*
rewrite. Git alone cannot: both are commits that change the file. The signal has to come
from the generator, which is the only thing that knows it wrote a new edition.

## The decision upstream

The feature is downstream of a product question that has not been asked: **should this
publish more than once a day?**

Arguments it should not:

- The masthead says *Morning* Bulletin. A `v3 16:00` makes it a news feed, which is a
  different product for a different reader.
- The continuity machinery treats one edition as the unit of the serial. `coverage` ids and
  the NEW / ESCALATING / CARRYOVER classification assume "the previous edition" names one
  document. Multiple versions per day need a rule for which one tomorrow reads — answerable,
  but it is a contract change, not a view change.
- A run costs about 2.2M input tokens and eleven minutes, currently with no prompt caching.
  Three runs a day roughly triples that.

Arguments it should:

- The 2026-09-19 case is real. News filed in the evening is missed by a morning run, and a
  midday pass caught it.
- Corrections are currently silent. The Damo Radar licensing error would have been fixed by
  overwriting the page, with nothing telling a reader the earlier version was wrong — which
  is the part a publication normally treats as an obligation rather than a feature.

That second point stands on its own: **a correction notice is worth having even at one
edition per day.** It is the smallest useful version of this idea and does not require
answering the product question at all.

## If we do it, in two stages

### Stage 1 — "Updated HH:MM", one line

Keep one edition per day. When a run revises an already-published edition, the page carries
a dateline note next to the existing "Last updated" — the standard newspaper correction
line, not a version list.

What it needs: the generator records the revision in frontmatter when it rewrites an
existing date, because git cannot tell an editorial revision from a pipeline rewrite (see
above). One field, written by the run, read by the bulletin page — the one-consumer rule the
frontmatter contract holds everywhere else.

This is small, honest, and shippable without deciding anything about publishing cadence.

### Stage 2 — the version list

Only if the cadence question is answered "yes, more than once a day". Then the same
frontmatter field grows from a timestamp to a list, the page renders `v1 / v2 / v3`, and git
holds the actual prose of each version for anyone who wants a diff.

Decide at that point, not before:

- Which version tomorrow's `coverage` classification reads (presumably the last).
- Whether a version is addressable by URL, which turns one static page per day into several
  and touches the archive's shape.
- Whether the archive listing shows that an edition was revised, or only the edition itself.

## What would trigger picking this up

Any one of these, not the passage of time:

- A decision to run the generator more than once a day.
- A second real correction — an edition published with a factual error that had to be
  overwritten. One is an anecdote; two is a pattern the site should be honest about.
- The `noindex` interlock coming off. A site that is genuinely published has a stronger
  obligation to show when a page changed than one that is merely reachable.

## What not to do

Do not build the version list first because it is the more interesting half. On the current
corpus it renders `v1` seventy-four times, and the one number it would show — a commit count
— is wrong on at least three editions for reasons that have nothing to do with the news.
