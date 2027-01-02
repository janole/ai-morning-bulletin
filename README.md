# AI Morning Bulletin

Daily AI news, written by AI, loosely supervised by a human. One bulletin per morning,
published as a static archive: `/` lists every edition, `/YYYY-MM-DD/` is one of them.

**This site is not published yet.** It builds and deploys, but `noindex` in
`site.config.ts` keeps it out of search indexes until the Impressum and
Datenschutzerklärung are in place. Do not announce the URL before flipping it.

The local legal drafts open in German at `/impressum/` and `/datenschutz/`. The language
switch opens `/en/imprint/` and `/en/privacy/`. The marked details still need review
before publication. GitHub Pages excludes all four routes and the footer has no legal links. See
[the Pages contact settings](docs/pipelines.md#contact-details-for-github-pages) for the
local preview instructions and the three secrets reserved for publication.

The repository and GitHub Pages site are public. Keep personal contact values out of
source files and Git history. Anyone can read them in the legal pages once deployed.

```bash
pnpm install
pnpm run import  # compile bulletins/ into content/
pnpm run dev     # http://localhost:3000
pnpm run ok      # build + typecheck + lint + test
pnpm run doctor  # check the newest edition (--only= / --since= / --all)
pnpm run ledger -- --before=<date>  # the story index the bulletin run classifies against (--search= / --id=)
pnpm run doctor:models  # check the model registry in models/ (--only=<id>)
pnpm run doctor:wire  # check the newest intraday wire file in wire/ (--only=<date> / --all)
pnpm run wire:verdicts  # what the card check's report would do to today's last wire update (changes nothing)
pnpm run evidence -- --only=<date> "phrase"  # what the writing run was told about a phrase (--failed-searches: the searches that failed, which the wire starts from)
pnpm run feeds  # the morning run's lead list beyond Hacker News, from data/feeds.yaml (--since=<hours>, default 24; network, writes nothing)
pnpm run edition-stats -- --since=<date>  # per edition: stories by status, cards, finds, words, links, and the run's searches, tokens and minutes (read-only)
pnpm run snapshot:models  # refresh data/snapshots/ from OpenRouter + models.dev
pnpm run snapshot:benchmarks  # refresh data/snapshots/terminal-bench.json
```

`ok` checks the code; `doctor` checks an edition — measured frontmatter budgets, the
continuity ledger against the story index of every edition before it, the output format, and every URL against
the transcript of the run that wrote it, which is what catches a citation that came from
no tool result.

`doctor:models` checks `models/*.yaml` against `docs/model-registry-contract.md`: every
field written out, every claim backed by a source of a kind that field accepts, aliases
claimed once, every catalogue citation matched to a committed snapshot, and the newest
edition's model names, every benchmark run and every recent first-party models.dev entry
resolved to an id. `--since=<date>` widens the name check; `--markdown` prints only those
gaps, which `.github/workflows/registry-gaps.yml` keeps in one open issue, "Model registry
gaps", refreshed after each snapshot and on every push to `models/` or `bulletins/`.
`pnpm run registry:run` closes those gaps: an agent run (`tasks/update-model-registry.md`)
that writes up to eight sourced model files and leaves them uncommitted for review.
`pnpm run doctor:models -- --session=<id>` then checks that every URL the run added came
from one of its own tool results. `models/` is empty until the registry is seeded,
and the check passes on it.

`snapshot:models` and `snapshot:benchmarks` are the only scripts that touch the network,
and they are run by hand, never by the build. It overwrites `data/snapshots/openrouter.json` and
`models-dev.json` — the gateway and catalogue data the models registry
(`docs/model-registry-contract.md`) cites and compares against — and the result is
committed daily by `.github/workflows/snapshot.yml`, so pull before committing an
edition. Git history is the archive: each file carries
its own `date`, so `git log -p data/snapshots/` is the price history. Values are kept in
each catalogue's own units, and fields that churn between fetches (uptime, latency) are
dropped, so a day's diff shows only real changes.

`snapshot:benchmarks` does the same for the independent benchmarks the registry ranks by,
one file per publisher. `terminal-bench.json` holds Terminal-Bench 4.0, read from the
leaderboard's Apache-2.0 repository at one pinned commit; the script refuses once the
leaderboard moves to another version. `epoch.json` holds three of Epoch AI's own
measurements (the Epoch Capabilities Index, FrontierMath tiers 1–3 and GPQA Diamond), read
from its CC BY 4.0 download, whose attribution `/models/` prints. Why these and no others is
in `docs/model-leaderboard-references.md`; the combined score built from them is defined in
`docs/model-registry-contract.md`.

## Surfaces

| URL | What it is |
| --- | --- |
| `/` | The front page: the latest bulletin (as its deck of story cards when it carries `cards`, from 2026-12-13), then the six editions before it |
| `/archive/` | Every edition, newest first |
| `/2026/` | The year in AI, a one-off page: what the editions from 8 July to 31 December 2026 add up to. Counted from the archive and closed to later editions. The front page links to it until 7 January 2027, `/archive/` for good |
| `/finds/` | Every edition's 🔗 Finds as a directory: posts, repos and tools worth a reader's time, newest first, filtered by shelf (`category`), kind, subject (`tags`) and a search box, with the filter in the query string. Read from each edition's `finds` frontmatter, which starts with 2026-10-10; finds before 2026-12-15 take their shelf and subjects from `data/find-facets.json`. One colour per shelf; see `docs/story-design.md` |
| `/YYYY-MM-DD/` | One morning's bulletin: its deck of story cards when it carries `cards`, the day's wire when it has one (`wire/<date>.yaml`: "Since this morning", newest update first, an "Updated" mark on each card it moved, and any card it added, rewrote or gave the lead), then the written edition, then the previous and next edition. `/` shows the latest day's wire the same way |
| `/YYYY-MM-DD/og.png` | That edition's social card, the picture a shared link shows: its date, its headline, the EU's "AI generated" label and, from 2026-12-09, the drawing of its lead story. Drawn by the build, not kept in the repository. A story with a card has one too, at `/stories/<id>/og.png`; every other page shares `/og.png` |
| `/search/` | Full-text search over every edition (Pagefind, built after the export) |
| `/bulletins/YYYY-MM-DD.md` | That morning's authored markdown from `bulletins/`, not the escaped MDX in `content/` |
| `/models/` | The model registry as one table, sortable by price, context and five benchmark columns: the site's combined score, ECI, Terminal-Bench 4.0, FrontierMath and GPQA Diamond. `#sort=<board>` opens it ranked by one — **unlinked for now**: no masthead entry, and out of the search index |
| `/models/<id>/` | One model's spec sheet, every value footnoted to its source in `models/<id>.yaml` |
| `/stories/` | Every story in the ledger, newest movement first: threads that more than one edition touched, then the stories reported once — no masthead entry; reached from the story cards, each of which opens its story's page |
| `/stories/<id>/` | One story, in the card deck's design: the latest card's headline and why-line (else the story's title, else its ledger line), a derived state, and for a thread a fact row, a strip of one tick per edition, where it stands and a timeline with carry runs folded and absences shown. A story reported once reads as an opened card. Its sources and the other stories of its edition sit in a rail. Folded by `storyThreads` in `scripts/story-index.mjs`, laid out by `app/(site)/story-view.ts`. Opens on a block of its topic's colour with a drawing; see `docs/story-design.md` |
| `/feed.xml` | The Atom feed: the newest 30 editions, each with its summary and links to its page and its `.md` source. Advertised in every page's `<head>` and by the colophon's Subscribe link. The wire is not in it |
| `/manifest.webmanifest` | The web app manifest that makes the site installable, with its icons at `/icon-192.png`, `/icon-512.png`, `/icon-maskable.png` and `/apple-touch-icon.png`, all drawn at build time. No service worker; see `docs/pwa.md` |

A deck remembers what its reader has seen. Opening a card marks it, and on a phone so does
stopping on it in the swipeable row. A line above the deck counts the marks. They live in
the reader's localStorage, per edition, for 14 days (`app/(site)/deck-reader.tsx`). A card the
day's wire rewrites loses its mark, because its text is new.

The nine HTML surfaces render one design, the Swiss theme in `theme/swiss/`. `docs/theme-contract.md`
says what the theme owns and what a page owns; read it before moving anything visual.

All of them share the masthead in `app/masthead.tsx`, which below 44rem folds its links
into a disclosure menu. The bulletin pages used to be the exception, inside Nextra's docs
theme with its own navbar; since Plan 011 they render in `app/(site)/` like the rest.

`/` opens with the lead in `app/hero.tsx` when the newest edition has no deck: one piece at
the size it carries on its own page. `/archive/` deliberately does not —
an archive's job is to hold every edition, and a lead there is row one printed twice.

## Content is generated

`content/*.mdx` is written by `pnpm run import`, never by hand — it compiles each
`bulletins/ai-morning-bulletin-YYYY-MM-DD.md`, escaping the prose for MDX and regenerating
`content/_meta.js`. To publish a single day:

```bash
pnpm run import -- --only=2026-09-15
```

`bulletins/` holds the source of **every** edition, and publishing one commits the source
and the compiled page together. With no `--only=`, the import recompiles all of them — an
archive rebuild rather than a daily step, and the check that the sources are real: it
reproduces `content/` byte for byte. `content/` is what the index is rebuilt from either
way.

What writes one in the first place is an agent, described entirely by two files in this
repo: `botbandit.config.yaml` (the model, the tools, and the allowlist that bounds it) and
`tasks/update-ai-morning-bulletin.md` (what it is told to do). The task's **frontmatter
contract** section is the agreement between the generator and the pages that render it, so
a new field and its surface change in one commit.

```bash
pnpm run bulletin:run         # boba run-task tasks/update-ai-morning-bulletin.md, guarded
git commit …                  # the edition exactly as written
pnpm run bulletin:proofread   # boba run-task tasks/proofread-ai-morning-bulletin.md, guarded
```

The two scripts (`scripts/run-task.mjs`) run the task from the repository root with
`BOTBANDIT_CONFIG_PATH` and `BOTBANDIT_HOME` cleared, so the root `botbandit.config.yaml`
is the one that loads even when they are started from inside another botbandit agent, and
they fail if the run left no transcript in `.sessions/`. A bare `boba run-task` from the
root still works in a plain shell. With `--report`, for a caller that is itself an agent,
the session's event stream goes to `.sessions/<id>.log` and only the run's final answer is
printed.

The second task reads the edition cold, corrects what a writer cannot see in its own prose
(a claim about a named party that no tool returned, a summary the body contradicts, a
point made three times) and logs every change in `reviews/<date>.md`. Committing the
edition in between is what turns the proofreader's work into a readable diff, and it is
required: the proofread is safe to run again after an interruption because
`pnpm run proofread:state` compares the committed edition, the edited one and the
journal, and tells the run to start, resume or stop.

`pnpm run bulletin:publish` is that whole morning, and what the scheduled run calls. It is a
third task, `tasks/publish-ai-morning-bulletin.md`, run by the same model under a profile of
its own (`publisher`), and it works by calling `pnpm run bulletin:pipeline`
(`scripts/publish-bulletin.mjs`) until that says it is done. Each pipeline call reads from
git where the day stands and runs one step: the writer; the checks on its draft (doctor, a
green build) and a commit of it as written; the proofread; the final checks (`pnpm run ok`),
a commit of the proofread, the push and the deploy. When the writer's draft fails a check,
the pipeline stops with `fix` and the agent corrects the draft, logging every fix in
`reviews/publish/<date>.md`; any later failure stops with `human` and leaves the day local.
The script is the only thing that commits or pushes; the agent's allowlist has neither.
`pnpm run bulletin:pipeline -- --status` names the next step without running it.

`pnpm run wire:pipeline` (`scripts/publish-wire.mjs`) is the intraday wire, at most two short
updates a day to an edition that is already published. One call is one update: it runs
`tasks/update-ai-wire.md` once, which writes up to three items to `wire/<date>.yaml` or nothing;
then `doctor:wire` and the build; then it commits, pushes and watches the deploy. An item is one
line, and can also add, rewrite or lead with a card on the front page. An update with a card
first goes to a second agent (`tasks/check-wire-cards.md`, profile `wire-check`), which opens each
card's source in a read-only browser. `scripts/wire-check.mjs` then keeps the card, corrects it,
reduces it to its line or drops it, and the record is committed as
`reviews/wire/<date>-<HHMM>.yaml`. There is no fix step. A draft that fails a check is
copied to `.sessions/wire-rejected/` and the file goes back to its committed state, because
an afternoon without an update loses nothing. `docs/bulletin-task.md` (**The wire**) has the
contract and what it trades away.

Long-form articles, with their tasks, `doctor:articles` and the Newsroom agent, were
retired on 2026-12-17; `docs/articles-plan.md` lists what was removed and how to bring it
back.

That config is loaded because it sits in the working directory, and it **replaces** the
global one rather than merging with it — so it governs any agent session started here, not
just the bulletin run. Transcripts land in `.sessions/` (gitignored), beside the edition
they produced. `docs/pipelines.md` has the details.

Pushing to `main` deploys to GitHub Pages. Site-wide strings live in `site.config.ts`;
`AGENTS.md` lists the traps worth knowing before changing the build.
