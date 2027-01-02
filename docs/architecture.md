# Architecture: routes, files and scripts

What each route group, directory and script is for, and the non-obvious facts about each.
Moved out of `AGENTS.md`'s **Layout** section on 2026-12-18; `AGENTS.md` keeps a short map
and points here. Read this before adding, renaming or removing a script, a route or a
top-level directory, and update it in the same commit. A file's own doc comment is the
authority on what it does; this file says where it sits and why.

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
  link, found by `scripts/story-passages.mjs` (`docs/bulletin-task.md`, **A story's depth**). The
  topic colours of the cards, the story pages, the finds and `/2026/` are in
  `app/(site)/topics.css` and their drawings in `app/(site)/story-art.tsx`;
  `app/(site)/story-opening.tsx` lets a card grow into its story page. Read
  `docs/story-design.md` before changing any of them. The group's layout owns the colophon and renders the shared masthead; every page
  in the group wants the same ones.
- `app/(site)/[date]/` — one edition at `/YYYY-MM-DD/`, since Plan 011's `new-shell` outside
  the Nextra docs theme (no sidebar, TOC or theme switch; the scheme follows the system, as
  every other page's does). An edition that carries `cards` opens with concept A's deck
  (`app/(site)/deck.tsx`) and prints the written edition under it; one without is the page it
  always was. `/` leads with the same deck when the newest edition has one, and with the hero
  otherwise. `app/(site)/deck-wire.ts` merges the day's wire cards into that deck. Previous and
  next edition close the page.
- `app/(site)/2026/` — `/2026/`, "The year in AI": a one-off page, counted at build time by
  `yearInAi` in `year.ts`, which drops every edition after 2026-12-31 before it counts, so the
  page never changes and needs no upkeep. Each figure states the date it counts from: the
  editions start on 2026-07-08, their `coverage` and `topics` on 2026-09-19, and only from
  2026-11-04 does `coverage` say what really moved. The company ranking is the second reader of
  `topics`, after the edition page. The six month headlines are picked by hand in
  `MONTH_LEADS`. `year-link.tsx` is the front page's link, shown while the newest edition is
  dated 2027-01-07 or earlier; from 2027-01-08 it is dead code and can go, with `linksToYear`.
- `app/(site)/(legal)/` — the German legal notice at `/impressum/` and privacy notice at
  `/datenschutz/`, with English versions at `/en/imprint/` and `/en/privacy/`. Only local and CI builds
  include these routes. The colophon omits them. Each translation has its own static page so the language
  switch works without scripts or saved preferences. The article sets its own language
  inside the English site layout. The group's layout keeps all four URLs on `noindex`
  independently of the site setting. Pagefind ignores the notices. Keep these paths out
  of any future sitemap. The Pages workflow moves the route group outside the checkout
  before building and receives no contact secrets (see [Contact details for GitHub Pages](pipelines.md#contact-details-for-github-pages)).
- `app/(site)/search/` — `/search/`, the Pagefind search the docs shell's box used to be. The
  index is written by `postbuild` and only covers what sits inside `data-pagefind-body`: an
  edition's `<article>`.
- `theme/swiss/` — the theme, in four layers. See `docs/theme-contract.md`.
- `app/furniture.module.css` — what this site adds on top of the theme: the sources
  index, the tag row, the dated listing, the masthead's narrow-width menu. It sits at the
  root of `app/` because a route group owns its layout, not its vocabulary, and the
  shared pieces beside it use it too.
- `app/ai-label.tsx` — the EU's official "AI generated" label, drawn beside the wordmark;
  below 44rem it is the EU's round "AI" icon instead.
- `app/social-card.tsx` — the one template behind every social card, the picture an app shows
  for a shared link. There are three routes: the site's own card at `app/og.png/route.tsx`, one
  per edition at `app/(site)/[date]/og.png/route.tsx`, and one per story that ever had a story
  card at `app/(site)/stories/[id]/og.png/route.tsx`. An edition's shows its date, its headline
  and, from 2026-12-09, its lead story's drawing; a story's shows its latest card the same way.
  All carry the EU's label inside the picture, so it survives a reshare. They are drawn by every
  build and never committed. `/` keeps the site's card, because apps cache a preview and would go
  on showing an old headline; stories without a card keep it because they have no topic to draw.
  Each file is cut to 256 colours (`sharp`), about 27 KB, because the stories add several a day and
  GitHub Pages allows a site 1 GB. The renderer has no CSS and cannot read the pages' web fonts,
  so the colours are read out of `topics.css` and the type is
  `theme/swiss/inter-tight-600.ttf`, a static copy of the display face, its licence beside it.
- `app/masthead.tsx` — the wordmark and navigation band. A server component, because it
  counts the editions. It lives at the root of `app/` for the reason `furniture.module.css`
  does: any route group's layout may render it.
- `app/hero.tsx` — the lead piece of the front page, when the newest edition has no deck.
  `/archive/` stays leadless on purpose, and the page says why.
- `app/nav-menu.tsx` — the narrow-width disclosure menu. A `<details>`, so it opens with
  no JavaScript; the client boundary exists only to close the panel after a client-side
  navigation, which `/` ↔ `/archive/` do without remounting the layout.
- `app/scroll-keeper.tsx` — puts a page back at the offset the reader left on Back and
  Forward, from the root layout. It saves the offset per history entry in sessionStorage and
  restores it in the commit that swaps the page, because iOS Safari's own restore comes some
  frames later. To test it, set `history.scrollRestoration` to `manual` on every entry:
  with the browser's restore on, a broken keeper looks fine in desktop browsers.
  It then holds the offset for two seconds or until the reader touches the page, because iOS
  writes the previous page's offset onto the new one when an edge swipe's animation ends.
  Safari's toolbar button and `history.back()` never show that: it takes a real swipe on a
  phone, or a `WKWebView` in the simulator driven with `_beginBackSwipeForTesting` and
  `_completeBackSwipeForTesting`.
- `content/*.mdx` — one bulletin per day, generated; `_meta.js` sets the order.
- `bulletins/*.md` — the authored form of every edition since 2026-09-20, plus the frozen
  reference edition the generator matches its structure and voice against.
- `scripts/import-bulletins.mjs` — compiles `bulletins/` into `content/`. See `docs/archive-sources.md`.
- `scripts/doctor.mjs` — checks an edition against the frontmatter contract, the output
  format and its own run transcript. See `docs/doctor.md`.
- `wire/<date>.yaml` — the day's intraday wire: at most two updates of at most three
  items, each one line and some also a card, appended after the edition is published. Read as it sits, with no
  compile step. `scripts/wire.mjs` is its format and the site's reader, `scripts/doctor-wire.mjs`
  (`pnpm run doctor:wire`) its checks, `scripts/publish-wire.mjs` (`pnpm run wire:pipeline`)
  its pipeline, `tasks/update-ai-wire.md` its writer, and `app/(site)/wire.tsx` the band under
  the deck. **It is not in the story index:** each item is a beat on its story's thread on the
  site, and `pnpm run ledger` prints the latest day's wire after the index so that the next
  morning reuses its ids and does not repeat a card the wire already made. `docs/bulletin-task.md` (**The wire**) says why.
- `scripts/wire-check.mjs` — settles a wire update's cards from the report of the run that checked
  them (`tasks/check-wire-cards.md`): keeps, corrects, reduces to a line or drops each, and
  believes a verdict only if that run's transcript shows the pages were read. The wire pipeline
  calls it; `pnpm run wire:verdicts` prints what today's report would do and changes nothing.
  `reviews/wire/<date>-<HHMM>.yaml` is the record of each check. See `docs/pipelines.md`.
- `scripts/ledger.mjs` — `pnpm run ledger -- --before=<date>`: prints the story index, every
  `coverage` id the archive has recorded folded into one entry per story, which the bulletin
  run classifies against. `scripts/story-index.mjs` is its pure half, shared with `doctor`.
  **The index is the memory, not the frontmatter:** from 2026-11-04 an edition's `coverage`
  lists only what it covered. Until 2026-11-03 every ledger carried every story ever covered,
  copied forward by hand each morning, and at 333 entries the run began to truncate it. Do not
  bring the copy back. Each story's `title` rides in the index too; the threads that ran before
  titles existed take theirs from `data/story-titles.json`. See `docs/bulletin-task.md`.
- `scripts/evidence.mjs` — `pnpm run evidence -- --only=<date> "phrase"`: every tool result of the
  run that wrote an edition that mentions the phrase, which the proofread checks claims against.
  With `--failed-searches` it lists that run's web searches that never succeeded, the leads the
  next wire run starts from. Reads `.sessions/`, writes nothing.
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
  drives it. See `docs/pipelines.md`.
- `scripts/run-task.mjs` — `pnpm run bulletin:run` / `bulletin:proofread`: runs a task under
  the root `botbandit.config.yaml` whatever the caller's environment, and fails unless the
  run's transcript landed in `.sessions/`, started in this repository and shows no `AGENTS.md`
  in its system prompt. See `docs/pipelines.md`, **The agent config**.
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
  see `docs/pipelines.md`. Its `MAKERS` table mirrors the contract's **Makers** table; a maker added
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
- `botbandit.config.yaml` — the agent that writes a bulletin: its four profiles, one model,
  and the allowlist that bounds it. Its runs do not load `AGENTS.md`. See `docs/pipelines.md`, **The agent config**.
- `tasks/update-ai-morning-bulletin.md` — what that agent is told to do.
- `tasks/update-model-registry.md` — `pnpm run registry:run`, by hand after the bulletin: the
  same agent files models from `doctor:models`' gap list into `models/`, at most eight a run,
  uncommitted, with a log in `reviews/models/`. `pnpm run catalogue` is its read-only view of a
  maker's own entry in the models.dev snapshot.
- `site.config.ts` — name, description, repository, footer, `noindex`. Edit this,
  not the layouts.
- `site-base-path.mjs` — deployment URL derivation. Covered by tests; change with care.

## The design competition is over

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

## Changing a route changes other pages

While the bulletins lived in `nextra-theme-docs`, its navigation was built from the page
map, which spans the whole `app/` tree: the `/design` routes were listed in the sidebar of
**every bulletin**, and removing them changed 72 pages nobody edited. That shell is gone,
but the lesson holds in a smaller form: the masthead is on every page, so a link added to
it changes every route at once. Expect a route change to show up far from the route.

## The build traps in full

The full versions of the build and site traps that `AGENTS.md`'s **Known traps** keeps short, moved on 2026-12-18.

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
- **There is no `app/layout.tsx`.** `app/(site)` is the only route group and carries
  its own root layout. Keeping the root free is what lets a design competition run as
  a group with a root layout of its own (see **The design competition is over**).
  Adding a shared root layout ends that.
- **`fetch-depth: 0` in the workflows** fed Nextra's "Last updated" line, which went
  with the docs shell. Nothing the site renders reads git history now; the setting is
  harmless and kept so a returning "last updated" date does not silently claim the
  deploy commit's.
- **The social card is a route handler at `app/og.png/route.tsx`,** not the
  `app/opengraph-image` file convention. The convention emits no `og:image` at all
  for pages inside a route group when there is no root `app/layout.tsx`, and the
  file it does emit has no extension, so hosts serve it as
  `application/octet-stream` and scrapers drop it. The URL in `site.config.ts` is
  absolute for the same reason `basePath` is derived — a relative one resolves
  against `metadataBase` and loses `/<repo>`.

