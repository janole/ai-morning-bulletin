# AGENTS.md

AI Morning Bulletin — an archive of a daily, machine-written AI news digest,
built on Nextra and deployed to GitHub Pages as a static export. Generated from
the `janole/nextra-template` template.

One bulletin per day lives at `/YYYY-MM-DD/`; `/` is the archive index.

## Hard rules

They hold for every work session, and none of them bends to get a merge or a push through.

- **Stay out of the main checkout.** The morning pipeline runs in it and works out from git
  state where it left off, so a branch switch, a pull or a stray file there can derail a run.
  Work-item changes belong in a worktree.
- **Never push a work item to `main` directly and never force-push.** Work lands through a
  self-merged pull request (see **Committing**). Only the bulletin and wire pipelines push
  to `main` themselves.
- **Never relax `noindex`** in `site.config.ts`. It is a legal interlock (see **Known traps**).
- **Never relax a doctor check** (`doctor`, `doctor:wire`, `doctor:models`), or lower a
  rule's severity, to get a push through.
- **Never add `git commit` or `git push` to any agent's allowlist** in
  `botbandit.config.yaml`. Only the pipeline scripts commit or push an edition.
- **Never run the bulletin tasks from a work item:** `bulletin:run`, `bulletin:proofread`,
  `bulletin:publish`, `bulletin:pipeline`, or `registry:run`. They belong to the morning run.

## Quality Gate

Before finishing any code, config, content, or behavior-affecting change, run:

```bash
pnpm run ok  # => build + typecheck + lint:fix + test
```

For documentation-only changes, do not run the full gate by default.

**The gate says nothing about an edition.** `pnpm run doctor` is the check that reads
`bulletins/`: the frontmatter contract, the ledger against earlier editions, the edition's
style caps, the output format, and every URL against the transcript of the run that wrote
it. Errors are things provably wrong and set the exit code; warnings are editorial and do
not. It checks the newest edition by default; `--only=`, `--since=` and `--all` widen it,
and `--all` is clean at 0 errors, so a new error in a sweep is a real regression. Read
`docs/doctor.md` before adding, changing or interpreting a doctor rule.

The gate cannot see a styling regression: a build that lost half a stylesheet still
typechecks, still lints, and emits near-identical HTML. So a CSS or layout change is
checked by screenshots of the built `out/` against a build of `origin/main`, at phone
(390), iPad (820 and 1180) and desktop (1440) widths.

## Committing

Read `docs/pipelines.md` before changing either pipeline, `scripts/run-task.mjs`, a
workflow in `.github/workflows/`, or a profile in `botbandit.config.yaml`.

- **Work lands on `main` through a self-merged pull request.** A work item gets its own
  branch in its own worktree; once the gate is green it goes up as a PR that its author
  squash-merges, with no reviewer and no wait for CI. The PR exists so each change lands as
  one squash commit with a description. The vault's Dispatch template for this project
  (`projects/ai-bulletin/prompts/dispatch.md`) carries out the steps.
- **Pushing `main` publishes.** `.github/workflows/deploy.yml` deploys every push to GitHub
  Pages, with no staging step and no approval. The gate is the only thing between a commit
  and the public site.
- **A writer or proofread run ends dirty on purpose.** Neither agent commits, and neither
  may. Committing a bulletin is a separate, deliberate act, never a tidy-up.
- **`pnpm run bulletin:publish` is that act, automated, and it publishes before a human
  reads.** It drives `pnpm run bulletin:pipeline` (`scripts/publish-bulletin.mjs`) one step
  at a time: writer, checks, commit, source check, proofread, checks, commit, push, deploy. The agent may
  fix a draft; only the script commits or pushes, and only after its checks agree. The human
  read happens afterwards, on the commits, and a correction lands as a `fix:` commit. A
  `human` stop leaves the day local, and the pipeline refuses to go on until a person has
  dealt with it.
- **`pnpm run wire:pipeline` is the same act for the intraday wire,** with no agent in
  front of it. It commits and pushes `wire/<date>.yaml`, and `reviews/wire/` when a second run
  checked a card, only on a day whose edition is already on `origin/main`. A rejected draft
  goes to `.sessions/wire-rejected/`.
- **One automated data commit lands on `main` every day:** `.github/workflows/snapshot.yml`
  commits `data/snapshots/` with the workflow's own token, so it neither deploys nor runs CI.
  Merge `origin/main` before pushing, or the push is rejected.

## Content

Read `docs/archive-sources.md` before a bulk change to `bulletins/` or `content/`, or a
change to the importer.

- **`content/*.mdx` is generated, not authored.** `pnpm run import`
  (`scripts/import-bulletins.mjs`) compiles `bulletins/` into it, escaping the prose for MDX,
  stripping the wayfinding emoji and regenerating `content/_meta.js`. A hand edit to a page
  is discarded by the next import: fix the source, then re-import.
- **Committing an edition means committing both files,** `bulletins/<date>.md` and
  `content/<date>.mdx`. The escape and the emoji strip do not invert.
- **The proof that a source is a source is the recompile.** Importing every edition
  reproduces `content/` byte for byte; re-run it after any bulk change to `bulletins/`.
- **A bare `pnpm run import` rebuilds the whole archive.** That is a deliberate act on a
  published archive, never a reflex; the daily run passes `--only=<today>`.
- **What writes the editions is `tasks/update-ai-morning-bulletin.md`.** Its *frontmatter
  contract* section is the agreement between the generator and this site: a new field and
  the surface that renders it land in one commit, each field has exactly one consumer (say
  who reads it), and old editions will not have it, so the site degrades rather than
  assumes. Read `docs/bulletin-task.md` before changing that file or any other task.
- **Long-form articles were retired on 2026-12-17.** Read `docs/articles-plan.md` before
  adding any long-form or explainer surface.

## Known traps

These cost real time to rediscover. Do not "clean them up".

- **The DB-synced store is not this site's.** It still receives a bulletin every morning,
  and for some dates holds a *different edition of the same day*, so a bulk copy out of it
  silently replaces a published edition. Never build from it, check out into it or write
  back to it; copy a date only after checking it recompiles to the page already in
  `content/`. The full account is in `docs/archive-sources.md`.
- **`noindex` in `site.config.ts` is a legal interlock, not a preference.** A GitHub Pages
  URL is live the moment the workflow succeeds. Until the Impressum and
  Datenschutzerklärung are up, that meta tag is the only thing keeping a German-operated
  news site from being *published*. A `robots.txt` cannot substitute: under a project-page
  `basePath` it is served at `/<repo>/robots.txt`, and crawlers read only the origin root's.
- **The repository being private does NOT make the site private.** Pages access control
  needs an organization on GitHub Enterprise Cloud; for an individual account anyone with the
  URL reads every bulletin. Do not relax `noindex` on the strength of the repository setting.
- **Bulletin prose is escaped for MDX at import time** (`escapeMdx`). A bare `<` or `{` in
  prose is a JSX opener and fails the build. The escape deliberately skips code spans and
  fences.
- **The `nextra>zod` override in `package.json` has not been proven idle.** On a newer zod
  every bulletin once failed with `Invalid input: expected nonoptional, received undefined →
  at children`, an error that names no file. Drop it only with a build that proves it idle.
- **`basePath` is derived, never hardcoded** (`site-base-path.mjs`). A wrong one fails
  silently: the HTML loads and every asset 404s. Set `SITE_BASE_PATH` to override; do not
  edit `next.config.mjs`.
- **An edition is `app/(site)/[date]/page.tsx`, not a Nextra catch-all.** It loads the page
  with `importPage` from `nextra/pages`; `dynamicParams = false` and `generateStaticParams`
  make one static page per edition, and static routes beside it win over the dynamic segment.
- **There is no `app/layout.tsx`.** `app/(site)` carries its own root layout, which is what
  lets a design competition run as a route group with a root layout of its own. Adding a
  shared root layout ends that.
- **`fetch-depth: 0` in the workflows is kept on purpose,** so a returning "last updated"
  date does not silently claim the deploy commit's. Nothing reads git history today.
- **`botbandit.config.yaml` at the root shadows the global one** for any agent session
  started here (no merge: one profile set, deny-by-default approvals, no daemon). Start
  general-purpose sessions elsewhere, or set `BOTBANDIT_CONFIG_PATH`. Its approval patterns
  are exact unless they end in `*`, with no interior glob, and its session store `.sessions/`
  is a relative path.
- **The runs under that config do not read this file.** Their profiles set
  `systemPrompt: { includeProjectPrompt: false }`, and `scripts/run-task.mjs` fails a run
  whose transcript shows `AGENTS.md` loaded. A rule a run must follow goes in its task.
- **A session started under another config hands it to everything it launches.** Run the
  bulletin tasks only through `scripts/run-task.mjs`, which clears `BOTBANDIT_CONFIG_PATH`
  and `BOTBANDIT_HOME`. Do not copy the `bulletin` profile into another config.
- **`run-task` reads a task's profile, model and `cwd` from its `launch:` block only,** and
  every task's `launch.cwd` is `.`. A task with no `cwd` writes its edition into botbandit's
  scratch home and reports success; `run-task` fails a session that did not start here.
- **A `publisher` session can never evidence a URL.** `transcriptsFor` skips that profile
  (`NO_EVIDENCE_PROFILES`), and `wire-check`; a new profile that edits editions without search
  tools, or that opens links another run cited, belongs on the same list.
- **The social card is a route handler at `app/og.png/route.tsx`,** not the
  `app/opengraph-image` convention, which emits no `og:image` inside a route group without a
  root layout. Its URL in `site.config.ts` is absolute for the reason `basePath` is derived.

The full versions are in `docs/pipelines.md`, **The agent config** (the config traps), and
`docs/architecture.md`, **The build traps in full** (the rest).

## Layout

Read `docs/architecture.md` before adding, renaming or removing a script, a route or a
top-level directory; it is the catalogue of each, and it changes in the same commit.

- `app/(site)/` — every page, in one route group with its own root layout: `/`, `/archive/`,
  `/finds/`, `/search/`, `/stories/`, `/models/` (unlinked for now), and one edition at
  `app/(site)/[date]/`.
- `theme/swiss/` — the theme. Read `docs/theme-contract.md` before moving anything visual
  out of a surface and into shared code: sharing is the point now, and duplication is drift.
- `app/furniture.module.css`, `app/masthead.tsx`, `app/hero.tsx`, `app/nav-menu.tsx` — what
  the site adds on top of the theme, at the root of `app/` so any route group can use it.
- `bulletins/` — the source of every edition; `content/` — its compiled pages; `wire/` — the
  intraday wire, read as it sits; `models/` — the model registry; `data/` — snapshots, feeds
  and facets.
- `scripts/` — the import, the doctors, the pipelines, the ledger, feeds and snapshots.
  Network fetches run by hand or from a workflow, never from the build.
- `tasks/` — what the bulletin agent is told to do; `botbandit.config.yaml` — its profiles
  and allowlist.
- `site.config.ts` — name, description, repository, footer, `noindex`. Edit this, not the
  layouts.

**The story index is the memory, not the frontmatter.** From 2026-11-04 an edition's
`coverage` lists only what it covered, and `pnpm run ledger` folds the archive into one
entry per story. Do not bring back the hand-copied ledger.

**The masthead is on every page,** so a link added to it changes every route at once.
Expect a route change to show up far from the route.

## The reader is not in your session

**Assume the reader has none of the context you have.** An agent holds every file it just
read; the operator switches between sessions and projects and comes back hours or weeks
later. That gap does not feel like a mistake from inside the session, in prose, code
comments, commit messages or docs alike. Read `docs/reader-context.md` before writing a doc,
a commit message or a PR body; it has the worked examples.

1. **Name the subject wherever a claim is made.** A named thing can be checked; a pronoun
   is where errors hide.
2. **First mention carries the gloss.** A person gets their role, a case what it is, a term
   of art a plain sentence. Once, then never again.
3. **Re-anchor anything load-bearing** after a few hundred words.
4. **Ask what a reader would have to already know.** If the answer is "the previous
   session", rewrite it.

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
- **Keep this file short.** New detail goes in `docs/`, and this file gets at most a rule
  and a pointer phrased as a trigger ("read `docs/X.md` before touching Y").
- An idea deliberately not built goes in `docs/` with its reasoning, not into a TODO. A
  parked plan states what already exists, what blocks it, and what would trigger picking it
  up, so the next reader can tell "decided against for now" from "nobody has thought about
  it". `docs/bulletin-versioning.md` is the pattern — read it before building per-edition
  revision history, which is less obvious than it looks.
- A parked idea also records a thing that is **liked and must not be tidied away**.
  `docs/external-link-icon.md` is that case: the measurement argues for removing Nextra's
  outbound arrow from bulletin pages, and the decision was to keep it. Read it before
  touching link affordance on any surface.
