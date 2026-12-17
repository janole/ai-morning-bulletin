# doctor: what it checks

`pnpm run doctor` (`scripts/doctor.mjs`) is the check that reads `bulletins/`. `pnpm run ok`
says nothing about an edition; this does. `AGENTS.md` keeps the commands and the rule that
errors fail and warnings do not. This file is the full rule list, moved out of `AGENTS.md`'s
**Quality Gate** on 2026-12-18. The code and `scripts/doctor.test.ts` are the authority; when
they and this list disagree, fix this list.

## The rules

**The gate says nothing about an edition.** `pnpm run doctor` is the one that reads
`bulletins/`: measured budgets, ledger integrity against the editions before it (an id
marked new that any earlier edition recorded, a carried URL that came back a character or
two off the last ledger that held it, and, for editions up to 2026-11-03, an id the previous
ledger held and this one dropped), one claim restated across the summary layers, a carryover still
printed past its third strike **or retired while it still holds a pending date**, em dashes chained past the pair that is a
parenthesis, "not X, but Y" past its cap, an HN engagement count anywhere in the edition
(an error in the frontmatter and the ledger, a warning in the body) or a lone HN link where
the story has an artifact, a line opening with two list markers (`- - `), a headline (the
edition's or a card's) that carries no proper name from its story's title, the output format, and every URL checked against the transcript of the run that wrote it.
That last check reads the run's **tool results only** — never its own prose or the echo of
the file it is writing, which is where a fabricated citation lives. It does not demand the
URL verbatim, because a search tool returns an item id and the run builds the link around
it; it demands that every distinguishing part — host, path and query segments — came from
something a tool said.
Errors are things provably wrong and set the exit code; warnings are editorial and do not.
It checks the newest edition by default — `--only=`, `--since=` and `--all` widen it, and
`--all` is clean today at 0 errors, so a new error in a sweep is a real regression.
Editions written before the frontmatter contract are checked only against the rules that
predate them.
