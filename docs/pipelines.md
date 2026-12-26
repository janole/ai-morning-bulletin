# Pipelines and committing: the full account

`AGENTS.md`'s **Committing** section keeps the rules; this is the reasoning behind them and
the detail of the two publishing pipelines, the snapshot workflow and the agent config they
run under. Moved out of `AGENTS.md` on 2026-12-18. Read this before changing
`scripts/publish-bulletin.mjs`, `scripts/publish-wire.mjs`, `scripts/run-task.mjs`, a
workflow in `.github/workflows/`, or a profile in `botbandit.config.yaml`.

## Committing


**Work lands on `main` through a self-merged pull request.** A change made for a work item
goes on its own branch in its own worktree. Once the gate is green it goes up as a PR that
its author squash-merges, with no reviewer and no wait for CI. Nobody approves the PR. It is
there so each change lands as one squash commit with a description, which is what makes a
reading after the fact possible. The vault's Dispatch template for this project
(`projects/ai-bulletin/prompts/dispatch.md`) carries out the steps. Never push a work item
to `main` directly and never force-push. The one exception is the bulletin pipeline below,
which commits and pushes editions to `main` itself, and so does its intraday sibling, the
wire pipeline.

**Keep out of the main checkout.** The morning pipeline runs in it and works out from git
state where it left off, so a branch switch, a pull or a stray file there can derail a run.
Work-item changes belong in a worktree. The pipeline pulls with `--rebase` before it pushes,
so a PR merged overnight is picked up rather than overwritten.

**Pushing `main` publishes.** `.github/workflows/deploy.yml` fires on every push to
`main` and deploys to GitHub Pages; there is no staging step and no approval between the
push and the live URL. So the gate is not a formality here — it is the only thing standing
between a commit and a broken public site. `noindex` in `site.config.ts` keeps the result
out of search engines, but it does not keep it off the internet: see `AGENTS.md`, **Known traps**.

That makes the *bulletin's* working tree the exception to all of this. A writer or
proofread run ends dirty on purpose: neither agent commits, and neither may. Committing a
bulletin is a separate, deliberate act, never a tidy-up.

**`pnpm run bulletin:publish` is that act, automated, and it publishes before a human
reads.** It is what the scheduled morning run calls: a task (`tasks/publish-ai-morning-bulletin.md`,
profile `publisher`) that drives `pnpm run bulletin:pipeline` (`scripts/publish-bulletin.mjs`)
one step at a time — writer, checks, a commit of the edition as written, the source check and a
commit of its record, proofread, checks, a commit of the proofread, push, deploy — and fixes the writer's draft when the pipeline says it
may. The split is the point: the agent can make a draft pass doctor, but only the script
commits or pushes, and only after its checks agree. Neither `git commit` nor `git push` is on
any agent's allowlist; do not add them. That ordering is the operator's decision, and its
price is that the checks are the only thing between a draft and the public site. None may be
relaxed to get a push through. The human read happens afterwards, on the commits:
`git show HEAD` is exactly what the proofread changed, and a correction lands as a `fix:`
commit. A `human` stop leaves the day's work local, and the pipeline refuses to go on until
a person has dealt with it.

**The source check runs between the draft's commit and the proofread.** The step `check` runs
`tasks/check-morning-cards.md`, which opens the sources of the lead and the next two cards.
`scripts/edition-check.mjs` turns its report into numbered findings and the pipeline commits them as
`reviews/check/<date>.yaml`. The proofread corrects them, and the pipeline does not reach `publish`
while one is open. How a morning ends:

| What happened | What the pipeline does |
| --- | --- |
| No findings | proofreads and publishes; the report says the check ran |
| Findings, all closed by the proofread | publishes; the report says how many |
| A finding still open after the proofread | runs the proofread once more, then stops for a human |
| The lead not confirmed, another checked card confirmed | publishes with that card as the lead |
| The lead not confirmed, and none of the other checked cards | stops for a human |
| The check crashed, ran longer than 30 minutes, or left no usable report | publishes as if there were no check; the report says it did not run, and why |
| One card's entry missing or unusable | publishes that card as written; the report names it |
| The check changed any file but its report | puts back the edition and counts the check as not run; stops for a human on any other file |

**What counts as closed.** `openFindings` compares the edition with the draft that was checked. Every
passage the check quoted must be gone from the whole file, and the proofread's journal must log a change
that names the finding and quotes draft text that is gone. A story that lost its card must be out of
`cards` and the TL;DR, and a dropped one out of `coverage` and every link. An unconfirmed lead must
also have cost the edition its `headline`. The script cannot tell whether a new sentence is true, and it
does not see a paraphrase the check did not quote.

**To overrule a finding,** a person adds `waived: "<reason>"` to it in `reviews/check/<date>.yaml`,
commits that (`git commit --amend --no-edit` while the check's commit is the newest) and runs the
pipeline again. Only the committed record counts, and an uncommitted edit to it stops the pipeline. The
pipeline refuses to push a local commit whose subject is not one of its own, which is why it is an amend.

**To try the check without publishing,** use a separate clone. Its only remote is a local bare
repository, so nothing in it can reach GitHub:

```bash
git clone --bare <this repository> /tmp/trial/origin.git
git clone /tmp/trial/origin.git /tmp/trial/site && cd /tmp/trial/site && pnpm install
# Make an old draft the newest edition. a8490c9 is the draft of 2026-12-25, 46c0fac that of 2026-12-26.
git rm -q bulletins/ai-morning-bulletin-2026-12-26.md reviews/2026-12-26.md reviews/2026-12-25.md
git checkout a8490c9 -- bulletins/ai-morning-bulletin-2026-12-25.md
git commit -qm "trial"
node scripts/run-task.mjs --report --timeout=30 tasks/check-morning-cards.md
pnpm run check:verdicts
```

That uses real tokens and searches. The report is `reviews/check/<date>.yaml` in the clone.

**`pnpm run wire:pipeline` is the same act for the intraday wire,** and runs with no agent
in front of it. One call writes one update (`tasks/update-ai-wire.md`), checks it with
`doctor:wire` and the build, and commits, pushes and deploys `wire/<date>.yaml`, with the record
of the card check when there was one and nothing else. It
runs only on a day whose edition is already on `origin/main`, with a clean tree and nothing
unpushed. A draft that fails is set aside to `.sessions/wire-rejected/` and the file is
restored, so a failed update never blocks the next morning. `wire/` is one of the morning
pipeline's guarded directories, so a wire run that died mid-write does stop it: that file is
for a human. The schedule that calls it lives in the vault, like the morning's.

**After its first pull the wire pipeline starts itself again if the pull brought commits,** so the
script that checks an update is never older than the task that wrote it. On 2026-12-25 it was: the
running script had been loaded before the pull, the writer read the new task after it, and the first
wire card was published without its check. The morning pipeline needs no restart, because it runs
each step as a process of its own, so the checks after the writer load the pulled code.

**An update with a card runs a second agent before the build.** After the draft passes
`doctor:wire`, the pipeline runs `tasks/check-wire-cards.md`, which opens each card's source and
writes a verdict to `reviews/wire/<date>-<HHMM>.yaml`. `scripts/wire-check.mjs` applies the verdicts,
and the result goes through the append-only check, `doctor:wire` and the build. How it ends:

| What happened | What is published |
| --- | --- |
| Every card confirmed, or corrected | the update, with its cards |
| A card not confirmed, or without a usable verdict | that item as a plain line |
| The checking run failed (non-zero exit, no transcript, no readable report, `wire/` touched) | every card as a plain line; a `drop` it had already written still counts |
| Every item dropped, or the checked update fails `doctor:wire` or the build | nothing; the draft and the record go to `.sessions/wire-rejected/` |
| The checking run changed any other file | nothing; the pipeline stops for a human |

An update of plain lines skips the second run. `pnpm run wire:verdicts` prints what the report on
today's last update would do. The checking run calls it before it ends, and it changes nothing.
`docs/bulletin-task.md` (**Cards in the wire**) has the reasoning. Neither wire run has a time limit, so
one that hangs holds the pipeline, and killing it leaves the draft in `wire/` for a human.

**A `publisher` session can never evidence a URL.** `doctor` checks an edition's links
against every transcript that touched it, and a publisher session touches it while relaying
doctor's own list of unevidenced URLs. `transcriptsFor` therefore skips that profile
(`NO_EVIDENCE_PROFILES`); a new profile that edits editions without search tools belongs on
the same list. So does one that opens links another run cited: `wire-check` is there because
`browser_navigate` repeats any address it is given, so its transcript would vouch for a link the
writer invented. The morning's source check runs under that profile too.

**One automated commit lands on `main` every day, and it is data.**
`.github/workflows/snapshot.yml` takes the models catalogue snapshot each morning and
commits `data/snapshots/` when it changed. Its push is made with the workflow's own
token, which by GitHub's rule starts no other workflow, so it neither deploys nor runs CI.
That makes it the one exception to "a human reads it before it deploys", and it is
acceptable only because it is catalogue data, never prose. In practice: **pull before
committing an edition**, or the push is rejected.


## The agent config

The full versions of the config traps that `AGENTS.md`'s **Known traps** keeps short.

- **`botbandit.config.yaml` at the root shadows the global one for any agent session
  started here.** botbandit loads the *first* config it finds — cwd, then
  `~/.botbandit/` — and does not merge them, so a session started in this directory
  gets one profile, deny-by-default approvals and no daemon. That is right for the
  daily bulletin run and wrong for everything else; start general-purpose sessions
  somewhere else, or set `BOTBANDIT_CONFIG_PATH`. Its approval patterns are exact
  matches unless they end in `*`, which makes them a prefix — there is no interior
  glob, so `fs_write(bulletins/*)` covers a repo-relative path and not an absolute
  one pointing at the same file. It also redirects the session store to `.sessions/`
  (gitignored) by a **relative** path, which resolves against the working directory
  — the same condition that makes the config findable, so both hold or neither does.
- **The runs under that config do not read `AGENTS.md`.** Its four profiles set
  `systemPrompt: { includeProjectPrompt: false }`, so a writer, proofread, wire, card check,
  publisher or registry run no longer gets `AGENTS.md` in its system prompt; what they needed from it
  (naming the subject, the gloss at first mention) is in their tasks. A rule a run must
  follow therefore goes in its task, not in `AGENTS.md`. The option is undocumented in botbandit
  0.0.47, so `scripts/run-task.mjs` fails a run whose transcript shows the file loaded, or
  shows no `contextParts` to check.
- **`default: deny` does not cover reading.** botbandit applies an approval policy's default only
  to calls that write, execute or use the network. `fs_read`, `browser_scrape` and `web_search`
  run unless a rule names them. A profile that should read only some paths, as `wire-check` does,
  allows those and then denies the bare `fs_read`.
- **A session started under another config hands it to everything it launches.** With
  `BOTBANDIT_CONFIG_PATH` and `BOTBANDIT_HOME` set, both override the "first config in the
  working directory" rule above, so a `boba run-task` it starts for the bulletin loads that
  config, not the root one. On 2026-10-10 the Newsroom agent (an article agent with its own
  config, retired with the articles) failed loudly that way, because its config had no
  `bulletin` profile. Had it had one, the edition would have run under the wrong approval
  policy and written its transcript somewhere `doctor` cannot read, and `doctor` only
  *warns* when a transcript is missing. Do not fix this by copying the `bulletin` profile
  into another config: that creates exactly that silent case. Run the bulletin tasks with `pnpm run bulletin:run` and
  `pnpm run bulletin:proofread` (`scripts/run-task.mjs`), which clear both variables, run
  from the root, and exit non-zero if no new transcript landed in `.sessions/`.
- **`run-task` reads a task's profile, model and `cwd` from its `launch:` block only.**
  Since BotBandit 0.0.46 the old top-level `profile`/`model` and `scheduled.cwd` are
  ignored there (later versions refuse them). A task that names no `cwd` starts in
  botbandit's scratch home while the config still loads from this directory, and
  because `fs_write(bulletins/*)` matches a relative path wherever it lands, a run
  that does not notice writes the edition into the scratch directory and reports
  success. That is why every task's `launch.cwd` is `.`, which BotBandit 0.0.47 and later
  resolve to the repository holding the task (0.0.46 refuses it: it takes only an
  absolute path). `scripts/run-task.mjs` also fails a run whose session did not start in
  this repository, so the scratch case is an error even if a task loses its `cwd` again.
