# AGENTS.md

AI Morning Bulletin — an archive of a daily, machine-written AI news digest,
built on Nextra and deployed to GitHub Pages as a static export. Generated from
the `janole/nextra-template` template.

One bulletin per day lives at `/YYYY-MM-DD/`; `/` is the archive index.

## Quality Gate

Before finishing any code, config, content, or behavior-affecting change, run:

```bash
pnpm run ok  # => build + typecheck + lint:fix + test
```

For documentation-only changes, do not run the full gate by default.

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

**`pnpm run doctor:articles` is the same idea for `articles/`,** against
`docs/article-contract.md`: the fields and their budgets, a source list that covers every
link in the body, and the body compiled through the real MDX compiler rather than a
guess at one. It checks every article by default — `--only=<slug>` narrows it — and is
clean today at 0 errors. It is a separate command because the two contracts guard
opposite things: a bulletin's checks are about continuity between editions, an article's
about whether one piece stands up alone.

**It also carries five prose rules, all warnings**, each earned by a real failure rather
than guessed at: a dated claim must name its subject, bold is capped at four, the
withheld-noun reveal at two, "not X, but Y" at one (and at none in a title or heading),
and the three frontmatter layers must say three different things. The first is the load-bearing one — an article once shipped three errors in a
single sentence and survived a full pass because it said "its most capable model" instead
of naming the model, and an unnamed subject cannot be checked against `bulletins/`. The
caps are constants, so the right number stays an editorial choice. `docs/article-contract.md`
says what each rule is for and, just as importantly, **which rules were left out because a
checker cannot judge them.**

The gate cannot see a styling regression: a build that lost half a stylesheet still
typechecks, still lints, and emits near-identical HTML. For a change that only moves CSS
around, build the previous commit too and compare against it —
`node scripts/compare-layout.mjs <baseline-out> <current-out>` for what the pages render,
`node scripts/compare-css.mjs` for what they ship. Both are described in
`docs/theme-contract.md`; the layout one is the check that decides.

**`compare-layout.mjs` drives its own browser and exits with a code.** Only a browser can
lay a page out, so it still serves both exports from one origin — but it now launches
headless Chrome over the DevTools protocol, reads the verdict, and exits 0 on `PASS`,
1 on `FAIL`, 2 if it could not find a browser (`CHROME_PATH` overrides the search; it
needs no npm dependency). A full sweep is every exported route (908 on 2026-12-14, 625 of
them story pages) × 5 widths × 2 schemes and takes about 8 minutes; `--routes=`,
`--widths=` and `--schemes=` cut it down, `--jobs=` and `--timeout=` tune it. Each frame
gets its own browser storage, so the deck's seen marks and row position cannot leak
between the two sides. Pass `--serve` to get the old behaviour and drive it yourself.

It is a **self-comparison oracle**: run it against a copy of the same export and anything
other than a `PASS` with every case identical is a bug in the tool, not in the site. Four flake classes were
fixed that way and all four are still latent — forced schemes being overwritten by
next-themes' hydration, snapshots taken while the DOM is still settling, colours caught
mid-transition, which serialize as `oklab()` while animating and `lab()` once landed, and
the phone deck's seen mark, which lands on a 1.2 s timer and reaches the other frame
through shared storage. If
the sweep starts reporting diffs it cannot explain, check it against itself before
believing a word of it.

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
out of search engines, but it does not keep it off the internet: see **Known traps**.

That makes the *bulletin's* working tree the exception to all of this. A writer or
proofread run ends dirty on purpose: neither agent commits, and neither may. Committing a
bulletin is a separate, deliberate act, never a tidy-up.

**`pnpm run bulletin:publish` is that act, automated, and it publishes before a human
reads.** It is what the scheduled morning run calls: a task (`tasks/publish-ai-morning-bulletin.md`,
profile `publisher`) that drives `pnpm run bulletin:pipeline` (`scripts/publish-bulletin.mjs`)
one step at a time — writer, checks, a commit of the edition as written, proofread, checks, a
commit of the proofread, push, deploy — and fixes the writer's draft when the pipeline says it
may. The split is the point: the agent can make a draft pass doctor, but only the script
commits or pushes, and only after its checks agree. Neither `git commit` nor `git push` is on
any agent's allowlist; do not add them. That ordering is the operator's decision, and its
price is that the checks are the only thing between a draft and the public site. None may be
relaxed to get a push through. The human read happens afterwards, on the commits:
`git show HEAD` is exactly what the proofread changed, and a correction lands as a `fix:`
commit. A `human` stop leaves the day's work local, and the pipeline refuses to go on until
a person has dealt with it.

**`pnpm run wire:pipeline` is the same act for the intraday wire,** and runs with no agent
in front of it. One call writes one update (`tasks/update-ai-wire.md`), checks it with
`doctor:wire` and the build, and commits, pushes and deploys `wire/<date>.yaml` alone. It
runs only on a day whose edition is already on `origin/main`, with a clean tree and nothing
unpushed. A draft that fails is set aside to `.sessions/wire-rejected/` and the file is
restored, so a failed update never blocks the next morning. `wire/` is one of the morning
pipeline's guarded directories, so a wire run that died mid-write does stop it: that file is
for a human. The schedule that calls it lives in the vault, like the morning's.

**A `publisher` session can never evidence a URL.** `doctor` checks an edition's links
against every transcript that touched it, and a publisher session touches it while relaying
doctor's own list of unevidenced URLs. `transcriptsFor` therefore skips that profile
(`NO_EVIDENCE_PROFILES`); a new profile that edits editions without search tools belongs on
the same list.

**One automated commit lands on `main` every day, and it is data.**
`.github/workflows/snapshot.yml` takes the models catalogue snapshot each morning and
commits `data/snapshots/` when it changed. Its push is made with the workflow's own
token, which by GitHub's rule starts no other workflow, so it neither deploys nor runs CI.
That makes it the one exception to "a human reads it before it deploys", and it is
acceptable only because it is catalogue data, never prose. In practice: **pull before
committing an edition**, or the push is rejected.

## Content

`content/*.mdx` is **generated, not authored**. The bulletins are written one per morning
into `bulletins/` and compiled by `pnpm run import` (`scripts/import-bulletins.mjs`), which
escapes the prose for MDX, strips the wayfinding emoji and regenerates `content/_meta.js`.
Editing a bulletin page by hand is a change the next import silently discards — fix the
source, then re-import.

**Every edition has its source, and the archive is regenerable.** Committing an edition
means committing both files: `bulletins/<date>.md`, which the agent wrote, and
`content/<date>.mdx`, which the import compiled. Keeping only the compiled page was a
one-way door — the escape and the emoji strip do not invert — so the sources were brought
in: 73 copied out of the DB-synced store they were originally written to, and 2026-09-19
reconstructed from its run transcript in `.sessions/` (the `fs_write` plus the two
`fs_patch` hunks that followed it).

**The proof is the recompile, not the provenance.** Importing all 75 reproduces `content/`
byte for byte, which is the only evidence that a file in `bulletins/` is really the source
of the page beside it. Re-run it after any bulk change to the directory; a source that does
not reproduce its page is not a source.

**The store they came from must still never be built from, checked out into, or written
back to** — and there is now a sharper reason than tidiness. See **Known traps**.

**That makes a bare `pnpm run import` an archive rebuild** — all 75 editions, every time.
That is what keeping the sources buys: when the importer changes, the archive can be
regenerated and the diff read. It is also why it is a deliberate act on a published
archive and never a reflex. The daily run passes `--only=<today>`, which is what keeps one
morning's work from touching the other seventy-four. `_meta.js` is rebuilt from `content/`
either way.

**What writes them is `tasks/update-ai-morning-bulletin.md`**, kept here rather than beside
the scheduler that runs it. Its *frontmatter contract* section is the agreement between the
generator and this site, so a new field and the surface that renders it land in one commit.
Each field there has exactly one consumer, which is the rule the first version broke:
`description` was both the public standfirst and the machine-readable memory the next
morning reads, the machine won, and 73 editions carry a median of 700 characters of
semicolon-separated inventory that the front page prints as its standfirst. When adding a
field, say who reads it — and expect the old editions not to have it. The site degrades
(`teaser` falls back to `description`, `topics` to `tags` minus the base four); it does not
assume.

**Read `docs/bulletin-task.md` before changing that file.** It is a contract with two
consumers — this site and tomorrow's run — not a prompt, and the doc says how a rule earns
its place there, which rules belong in `doctor` instead, and what is missing from it on
purpose. It also records where the file came from, because the session that produced it is
gone.

## Articles

**An article is authored in `articles/` and rendered from where it sits.** There is no
compile step and no second copy in `content/` — `app/(article)/article-source.ts` reads
the directory at build time and that is the whole pipeline. It is the opposite arrangement
to the bulletins, where the authored form is compiled into a generated page, and the
difference is deliberate: a bulletin is escaped and stripped on the way through, an
article is authored MDX and must not be touched.

**`docs/article-contract.md` is the agreement, and `pnpm run doctor:articles` enforces
it.** Every frontmatter field named there has exactly one consumer — the rule the bulletin
contract broke. The filename is the slug; there is no `slug:` key.

**Sources live in frontmatter and nowhere else.** The footer renders them, and every URL
in the body must appear in the list. That last check is the article's version of the
transcript check `doctor` runs on a bulletin: not proof a claim is true, but proof the
piece is not resting on something the reader cannot follow.

**These began life in a document vault and `pnpm run import:articles` copied them out.**
That importer is gone. It was a bare bulk copy with no `--only=` and an unconditional
overwrite, pointed at the same store the **Known traps** warn about — the one that
receives content by remote sync from another host. The bulletin importer learned that
lesson and grew a `--only=`; this one never did, and retiring it was cheaper than
guarding it. The two founding articles were verified to reproduce from the vault byte for
byte before it was deleted, so nothing was lost.

**The cadence is a trigger, not a quota.** An article is written when a thread in the
bulletins earns one: a point the strategic reads and insider takes keep making across
several `coverage` ids without explaining it, or two editions whose facts contradict each
other, which is how both `a-tool-not-a-person` and `pacing-alone-is-legal` came about. A
streak on one id is not the signal; the second article's thread looked dormant by that
measure. A fixed articles-per-day number would be met by padding, and a padded argument
asserts things its sources do not support.

**A thread is not enough: an article must carry a finding.** That means something the run
established itself from public material and, as far as its searches show, nobody has
published: a count across the archive, a follow-up on a dated promise, a primary document
set against its coverage, or a contradiction no edition drew. The rule dates from
2026-09-29, after a well-sourced piece turned out to know nothing its sources had not
already said. `docs/articles-plan.md` says what "scoop" can and cannot mean for a site with
no sources of its own.

**Two tasks write and review them, run by hand.** `tasks/write-article.md` picks a thread
(or declines to), researches it from `bulletins/` outward and writes one new file.
Handed a slug and a finding instead, it revises that one article and appends
`## Revision N` to its review log.
`tasks/review-article.md` then fact-checks, proofreads and re-checks hedges in a fresh
session, logging to `reviews/articles/<slug>.md`. There is no schedule on purpose: the
trigger is fitted to one example, and each run's selection record is the evidence for
tuning it. See `docs/articles-plan.md`.

**How an article cites is undecided, and the three published ones disagree.** Two name
their sources in prose and let the numbered footer carry the URLs; the third cites inline
because it was written by someone fresh from a morning of bulletins, where that is the
house style. `docs/citation-affordance.md` records the options and recommends splitting by
need — an identity gloss belongs in prose and is never a link, a citation belongs in the
footer. Read it before making any article's apparatus match another's; the divergence has a
useful half.

**A separate agent should read an article before it ships.** `docs/newsroom-pipeline.md`
sets out writer, fact-checker and proofreader as distinct passes, why their order matters,
and the failure that proves it: asked for plainer prose, a second model returned three
sentences that each asserted as fact an agreement that is only alleged. Plainness is bought
with hedges, so the fact-checker runs last.

## Known traps

These cost real time to rediscover. Do not "clean them up".

- **The DB-synced store still receives a bulletin every morning, and it is not this
  site's.** Its copies of 2026-07-08 through 2026-09-18 are the sources this repository
  now holds — they recompile to the published pages byte for byte. Its 2026-09-19 and
  2026-09-20 are **different editions of the same days**: another headline, another lead
  story, pre-contract frontmatter with no `teaser`, `topics` or `coverage`. They arrive by
  remote sync from another host (2026-09-20's landed at 11:27, hours after this repo's run
  had already published). So a bulk copy out of that store is not idempotent and not
  safe — it silently replaces a published edition with a competing one. Copy a date only
  after checking it recompiles to the page already in `content/`, and never copy a date
  this repository has written itself.
- **`noindex` in `site.config.ts` is a legal interlock, not a preference.** A GitHub
  Pages URL is live the moment the workflow succeeds; there is no separate publish
  step to hold back. Until the Impressum and Datenschutzerklärung are up, that meta
  tag is the only thing keeping a German-operated news site from being *published*.
  A `robots.txt` cannot substitute: under a project-page `basePath` it would be
  served at `/<repo>/robots.txt` and crawlers only read the one at the origin root.
- **The repository being private does NOT make the site private.** A Pages site
  published from a private repository is still publicly reachable on the internet —
  privately published Pages ("access control") requires an *organization* on GitHub
  Enterprise Cloud and is not available to individual accounts at all. Private repo
  means the *source* is hidden; anyone with the URL still reads every bulletin.
  Do not relax `noindex` on the strength of the repository setting.
- **Bulletin prose is escaped for MDX at import time** (`escapeMdx`). Nextra runs
  `.md` and `.mdx` through the same pipeline, where a bare `<` or `{` in prose is a
  JSX opener — "priced at &lt;half the cost" fails the build. The escape deliberately
  skips code spans and fences, where those characters are meant literally.
- **The `zod` override in `package.json` was load-bearing, and has not been proven
  idle.** `nextra@4.6.1` declares `zod: ^4.1.12`, and on a newer zod every bulletin
  failed to render with `Invalid input: expected nonoptional, received undefined → at
  children` — an error that names no source file. The cause was `nextra-theme-docs`'
  `<Layout>`, which destructured `children` and then parsed the rest against a
  `z.strictObject` that still required it. That theme left with the docs shell (Plan
  011), and its override with it; `nextra>zod` stays, because `nextra` still compiles
  every page and nobody has checked it against a newer zod. Drop it only with a build
  that proves it idle.
- **`basePath` is derived, never hardcoded** (`site-base-path.mjs`). GitHub Pages
  serves a project site under `/<repo>` but a user site and a custom domain at the
  root. A wrong `basePath` fails *silently*: the HTML loads and every asset 404s,
  and under `output: "export"` nothing corrects it at runtime. Set `SITE_BASE_PATH`
  to override; do not edit `next.config.mjs`.
- **An edition is `app/(site)/[date]/page.tsx`, not a Nextra catch-all.** It still
  loads the page with `importPage` from `nextra/pages`, so `content/` is compiled
  exactly as before; only the docs theme around it is gone. `dynamicParams = false`
  and `generateStaticParams` from the page map are what make it one static page per
  edition, and the static routes beside it (`archive`, `finds`, `search`, …) win over
  the dynamic segment, so a new top-level route needs no exception here.
- **There is no `app/layout.tsx`.** `app/(site)` and `app/(article)` are separate
  root layouts. They wrap the same masthead and colophon today; the split is what
  lets a design competition run as its own group (see **The design competition is
  over**). Adding a shared root layout ends that.
- **`fetch-depth: 0` in the workflows** fed Nextra's "Last updated" line, which went
  with the docs shell. Nothing the site renders reads git history now; the setting is
  harmless and kept so a returning "last updated" date does not silently claim the
  deploy commit's.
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
- **The runs under that config do not read this file.** Its three profiles set
  `systemPrompt: { includeProjectPrompt: false }`, so a writer, proofread, wire, publisher
  or registry run no longer gets `AGENTS.md` in its system prompt; what they needed from it
  (naming the subject, the gloss at first mention) is in their tasks. A rule a run must
  follow therefore goes in its task, not here. The option is undocumented in botbandit
  0.0.47, so `scripts/run-task.mjs` fails a run whose transcript shows the file loaded, or
  shows no `contextParts` to check. The article tasks still `fs_read` **The reader is not in
  your session** by its heading; keep the heading.
- **A session of the Newsroom agent hands its config to everything it launches.** It runs
  with `BOTBANDIT_CONFIG_PATH` and `BOTBANDIT_HOME` set to `newsroom/`'s config and
  `~/.botbandit-newsroom`, and both override the "first config in the working directory"
  rule above. A `boba run-task` it starts for the bulletin therefore loads the Newsroom's
  config, not the root one. On 2026-10-10 that failed loudly, because the Newsroom has no
  `bulletin` profile. Had it had one, the edition would have run under the Newsroom's
  approval policy and written its transcript to `~/.botbandit-newsroom/sessions/`, where
  `doctor` cannot read it, and `doctor` only *warns* when a transcript is missing. Do not
  fix this by copying the `bulletin` profile into the Newsroom config: that creates exactly
  that silent case. Run the bulletin tasks with `pnpm run bulletin:run` and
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
- **The social card is a route handler at `app/og.png/route.tsx`,** not the
  `app/opengraph-image` file convention. The convention emits no `og:image` at all
  for pages inside a route group when there is no root `app/layout.tsx`, and the
  file it does emit has no extension, so hosts serve it as
  `application/octet-stream` and scrapers drop it. The URL in `site.config.ts` is
  absolute for the same reason `basePath` is derived — a relative one resolves
  against `metadataBase` and loses `/<repo>`.

## Layout

Every surface renders the Swiss theme, inside two route groups that wrap it the same way.
There were three until Plan 011 moved the bulletins out of the Nextra docs theme.

- `app/(site)/` — the front page at `/`, the archive at `/archive/`, the finds directory at
  `/finds/` (every edition's `finds`, the one list on the site that is not news, filtered by the
  `category` and `tags` that `scripts/find-facets.mjs` defines, with the finds before 2026-12-15
  filed in `data/find-facets.json`), and the model registry at
  `/models/` and `/models/<id>/`, which is unlinked for now: nothing points at it. Story
  threads live at `/stories/` and `/stories/<id>/`: one page per `coverage` id, its timeline
  folded by `storyThreads` in `scripts/story-index.mjs`, reached from the story cards and from
  nowhere else yet. A story page also prints what the editions wrote about it: the card's
  `analysis`, and the passages of each edition's body in `bulletins/` that cite the story's
  link, found by `scripts/story-passages.mjs` (`docs/bulletin-task.md`, **A story's depth**). Its layout owns the colophon and renders the shared masthead; every page
  in the group wants the same ones.
- `app/(site)/[date]/` — one edition at `/YYYY-MM-DD/`, since Plan 011's `new-shell` outside
  the Nextra docs theme (no sidebar, TOC or theme switch; the scheme follows the system, as
  every other page's does). An edition that carries `cards` opens with concept A's deck
  (`app/(site)/deck.tsx`) and prints the written edition under it; one without is the page it
  always was. `/` leads with the same deck when the newest edition has one, and with the hero
  otherwise. Previous and next edition close the page.
- `app/(site)/search/` — `/search/`, the Pagefind search the docs shell's box used to be. The
  index is written by `postbuild` and only covers what sits inside `data-pagefind-body`: an
  edition's `<article>` and an article's.
- `app/(article)/` — `/articles/` and `/articles/<slug>`. Its layout owns the colophon
  and renders the shared masthead; both pages wanted the same ones. `/articles/` is a
  **front, not an archive**: it leads with the newest piece and lists the rest with their
  standfirsts. `/archive/` stays leadless on purpose, and the page says why.
- `theme/swiss/` — the theme, in four layers. See `docs/theme-contract.md`.
- `app/furniture.module.css` — what this site adds on top of the theme: the sources
  index, the tag row, the dated listing, the masthead's narrow-width menu. It sits at the
  root of `app/` because surfaces in both route groups use it; a route group owns
  its layout, not its vocabulary.
- `app/masthead.tsx` — the wordmark and navigation band, shared by `(site)` and
  `(article)`. A server component, because it counts the editions. It lives at the root of
  `app/` for the reason `furniture.module.css` does: two route groups render it.
- `app/hero.tsx` — the lead piece of a front, shared by `/` and `/articles/`. At the root
  of `app/` for the reason the masthead is: two route groups render it. A bulletin has no
  dek, so that part of it renders on the article index only.
- `app/nav-menu.tsx` — the narrow-width disclosure menu. A `<details>`, so it opens with
  no JavaScript; the client boundary exists only to close the panel after a client-side
  navigation, which `/` ↔ `/archive/` do without remounting the layout.
- `content/*.mdx` — one bulletin per day, generated; `_meta.js` sets the order.
- `bulletins/*.md` — the authored form of every edition since 2026-09-20, plus the frozen
  reference edition the generator matches its structure and voice against.
- `articles/*.md` — long-form pieces, authored in place; authored MDX, not escaped.
  See **Articles**.
- `scripts/import-bulletins.mjs` — compiles `bulletins/` into `content/`. See **Content**.
- `scripts/doctor.mjs` — checks an edition against the frontmatter contract, the output
  format and its own run transcript. See **Quality Gate**.
- `scripts/doctor-articles.mjs` — checks an article against `docs/article-contract.md`.
- `wire/<date>.yaml` — the day's intraday wire: at most two updates of at most three
  one-line items, appended after the edition is published. Read as it sits, like
  `articles/`. `scripts/wire.mjs` is its format and the site's reader, `scripts/doctor-wire.mjs`
  (`pnpm run doctor:wire`) its checks, `scripts/publish-wire.mjs` (`pnpm run wire:pipeline`)
  its pipeline, `tasks/update-ai-wire.md` its writer, and `app/(site)/wire.tsx` the band under
  the deck. **It is not in the story index:** each item is a beat on its story's thread on the
  site, and `pnpm run ledger` prints the latest day's wire after the index so that the next
  morning reuses its ids. `docs/bulletin-task.md` (**The wire**) says why.
- `scripts/ledger.mjs` — `pnpm run ledger -- --before=<date>`: prints the story index, every
  `coverage` id the archive has recorded folded into one entry per story, which the bulletin
  run classifies against. `scripts/story-index.mjs` is its pure half, shared with `doctor`.
  **The index is the memory, not the frontmatter:** from 2026-11-04 an edition's `coverage`
  lists only what it covered. Until 2026-11-03 every ledger carried every story ever covered,
  copied forward by hand each morning, and at 333 entries the run began to truncate it. Do not
  bring the copy back. Each story's `title` rides in the index too; the threads that ran before
  titles existed take theirs from `data/story-titles.json`. See `docs/bulletin-task.md`.
- `scripts/feeds.mjs` — `pnpm run feeds -- --since=<hours>`: the morning run's lead list beyond
  Hacker News. It reads the sources in `data/feeds.yaml` (lab blogs, Hugging Face, GitHub
  releases, policy offices, Techmeme) and prints at most 80 deduplicated items, title and link
  only. **Network at run time, never from the build**; a source that fails is reported and
  skipped. Each source records what its terms allow, and a candidate left out records why:
  check a new one's robots.txt and terms before adding it. The writer runs it under
  `bash(pnpm run feeds*)` and cites the primary page, never the feed line.
- `scripts/edition-stats.mjs` — `pnpm run edition-stats -- --since=<date>`: one row per edition,
  its stories by status, cards, finds, prose words and links, and from `.sessions/` the writer's
  and proofread's searches, tokens and minutes. Read-only. It is the baseline a change to how many
  stories a morning covers is reviewed against; a worktree passes `--sessions=` to read the main checkout's transcripts.
- `scripts/publish-bulletin.mjs` — `pnpm run bulletin:pipeline`: one step of the morning per
  call (write, draft, proofread, publish), resumed from git, and the only code that commits
  or pushes an edition. `tasks/publish-ai-morning-bulletin.md` (`pnpm run bulletin:publish`)
  drives it. See **Committing**.
- `scripts/run-task.mjs` — `pnpm run bulletin:run` / `bulletin:proofread`: runs a task under
  the root `botbandit.config.yaml` whatever the caller's environment, and fails unless the
  run's transcript landed in `.sessions/`, started in this repository and shows no `AGENTS.md`
  in its system prompt. See **Known traps**.
- `scripts/proofread-state.mjs` — `pnpm run proofread:state -- --only=<date>`: the proofread
  task's first step. Compares the committed edition, the edited one and the journal in
  `reviews/<date>.md`, and says whether a run starts, resumes or stops — which is what
  makes an interrupted proofread safe to run again.
- `scripts/doctor-models.mjs` — `pnpm run doctor:models`: checks `models/*.yaml` against
  `docs/model-registry-contract.md`, whose "What `doctor:models` checks" section is its spec.
- `scripts/model-names.mjs` — the pure half of reading model names out of a bulletin table
  (rows, keys, the name resolver), shared by both model scripts and the site's `/models/` pages,
  which cannot bundle a script that shells out to git.
- `scripts/extract-models.mjs` — one-off: parses every "Models on the move" row into
  `data/model-extract/` (rows plus a proposed canonical model list) for the models
  registry. Nothing the site builds reads it.
- `scripts/snapshot-models.mjs` — `pnpm run snapshot:models`: fetches OpenRouter (with
  per-provider endpoints for the makers in the registry contract) and models.dev (those
  makers' first-party entries plus OpenCode Zen) and overwrites the two files in
  `data/snapshots/`. Run by hand and committed, never from the build — a build that calls
  the network does not reproduce. **One file per catalogue, not a folder per day:** git
  history is the archive, and each file's `date` field is what a citation names. A
  folder per day would put every day's 1.6 MB in every checkout. It runs daily in
  `.github/workflows/snapshot.yml`, not in the bulletin agent, which commits to `main`;
  see **Committing**. Its `MAKERS` table mirrors the contract's **Makers** table; a maker added
  there is added here.
- `scripts/snapshot-benchmarks.mjs` — `pnpm run snapshot:benchmarks`: reads the Terminal-Bench
  4.0 leaderboard's submission files from its Apache-2.0 repository at a pinned commit into
  `data/snapshots/terminal-bench.json`, and three of Epoch AI's own boards from its CC BY 4.0
  ZIP into `data/snapshots/epoch.json`, daily in the same workflow. It refuses any other
  Terminal-Bench version, and never reads the ZIP's `*_external.csv` files, which are other
  projects' data under their own terms. Why these and not ARC-AGI-3, whose terms forbid it,
  is in `docs/model-leaderboard-references.md`.
- `scripts/benchmark-runs.mjs` — the pure half of those snapshots: the boards, which registry
  model a run belongs to, the rankings `/models/` prints and the combined score, whose
  definition is in `docs/model-registry-contract.md`. Shared with `doctor:models` for the
  reason `model-names.mjs` is.
- `botbandit.config.yaml` — the agent that writes a bulletin: its three profiles, one model,
  and the allowlist that bounds it. Its runs do not load this file. See **Known traps**.
- `newsroom/botbandit.config.yaml` — a second agent, "Newsroom", for articles: a Claude
  manager with GLM-5.2 writer and reviewer sub-agents, reachable from the botbandit web page.
  Its `home:` key (`~/.botbandit-newsroom`) gives it an identity of its own. Start it
  **from `newsroom/`**: from the repository root you get the bulletin's config instead.
  Experimental; the file's header says how to run it.
- `tasks/update-ai-morning-bulletin.md` — what that agent is told to do.
- `tasks/update-model-registry.md` — `pnpm run registry:run`, by hand after the bulletin: the
  same agent files models from `doctor:models`' gap list into `models/`, at most eight a run,
  uncommitted, with a log in `reviews/models/`. `pnpm run catalogue` is its read-only view of a
  maker's own entry in the models.dev snapshot.
- `site.config.ts` — name, description, repository, footer, `noindex`. Edit this,
  not the layouts.
- `site-base-path.mjs` — deployment URL derivation. Covered by tests; change with care.

### The design competition is over

Swiss won and ships on every surface. The `app/(design-*)/` route groups, the `/design`
index that listed them and the scratch type panel are deleted; git holds them if a
rejected direction is ever worth reading again.

While designs were competing, each variant duplicated everything visual so that one
design's choices could not bind the next. **That rule has inverted.** Sharing is now the
point and duplication is drift: two surfaces that both want a dated listing use the same
one. What the theme owns, what a surface owns, and how a theme is expected to survive
being copied to another site are set out in `docs/theme-contract.md`. Read it before
moving anything visual out of a surface and into shared code.

To run a fresh competition, build the candidate in its own `app/(design-<name>)/` group
with its own root layout — Next permits one per route group only while no
`app/layout.tsx` exists — and delete the group when it is decided.

### Changing a route changes other pages

While the bulletins lived in `nextra-theme-docs`, its navigation was built from the page
map, which spans the whole `app/` tree: the `/design` routes were listed in the sidebar of
**every bulletin**, and removing them changed 72 pages nobody edited. That shell is gone,
but the lesson holds in a smaller form: the masthead is on every page, so a link added to
it changes every route at once. Expect a route change to show up far from the route, and
check with `compare-layout.mjs` rather than assuming.

That also makes positional diffs misleading: removing ten DOM nodes near the top offsets
every index after them, and the report reads as hundreds of differences in pages that are
otherwise untouched. Read what was removed before believing the count.

## The reader is not in your session

**Assume the reader has none of the context you have.** This is the most reliable failure
in this repository, it is not specific to prose, and it does not feel like a mistake from
the inside — which is what makes it worth a section.

An agent works one session at a time, fully in the loop, holding every file it just read.
A human operator is switching between several sessions and several projects, and comes back
to this one hours or weeks later. Everything the agent knows without effort — which lawsuit
*Buist* is, why a helper's rewrite was rejected, what the waiver actually does, what the
variable was called two functions ago — the reader has to reconstruct. The agent never
notices the gap, because from inside the session there is no gap.

It shows up the same way in every register:

- **Prose.** `pacing-alone-is-legal` named *Buist* once and then used it a dozen times as
  if the reader had filed it. It said "waiver" repeatedly without ever saying what a
  business review letter is. It mentioned Greg Brockman with no role. Each is the same
  error: a term introduced once and thereafter assumed.
- **Code.** A comment explaining *what* the line does, because the *why* felt obvious while
  writing it. Six weeks later the why is the only part anyone needs.
- **Commit messages.** A subject that makes sense only if you remember the conversation
  that prompted it.
- **Docs.** "Keep committed docs self-contained. A reader has only this repository" under
  **Documentation** is the same rule; this section is the general case.

The practical tests, in order of how often they catch something:

1. **Name the subject wherever a claim is made.** "its most capable model" hid a wrong date
   for a full review pass; "GPT-6 Astra" would have exposed it immediately, because a named
   thing can be checked against the archive and a pronoun cannot. Vagueness is not only
   unclear, it is **where errors hide**.
2. **First mention carries the gloss.** A person gets their role, a case gets what it is, a
   term of art gets a plain sentence. Once, at first use, then never again.
3. **Re-anchor anything load-bearing.** A term the argument rests on is worth restating
   after a few hundred words. Repetition is cheaper than a reader who has lost the thread.
4. **Ask what a reader would have to already know.** If the answer is "the previous
   session", rewrite it.

This is a rule about the audience, not about length. Glossing a term costs six words;
assuming it costs the reader the paragraph.

## Style

- TypeScript strict mode is authoritative.
- Follow the existing ESLint rules: Allman braces, sorted single-line imports,
  4-space indent, double quotes, semicolons.
- Add a one-liner JSDoc (`/** ... */`) to every exported function, type, and class —
  skip only when the name alone is unambiguous.
- Keep comments focused on non-obvious intent. Do not narrate changes; git holds that.
- Do not leave dead code. If a helper isn't called, remove it.
- Do not rewrite existing code for style. Only touch what the task requires.
- Do **not** remove TODO comments unless they are implemented or fixed.

## Documentation

- Keep committed docs self-contained. A reader has only this repository.
- When a surface is added or removed, update `README.md`.
- An idea deliberately not built goes in `docs/` with its reasoning, not into a TODO. A
  parked plan states what already exists, what blocks it, and what would trigger picking it
  up, so the next reader can tell "decided against for now" from "nobody has thought about
  it". `docs/bulletin-versioning.md` is the pattern — read it before building per-edition
  revision history, which is less obvious than it looks.
- A parked idea also records a thing that is **liked and must not be tidied away**.
  `docs/external-link-icon.md` is that case: the measurement argues for removing Nextra's
  outbound arrow from bulletin pages, and the decision was to keep it. Read it before
  touching link affordance on any surface.
