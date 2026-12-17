# Archive sources: where `bulletins/` came from

`AGENTS.md`'s **Content** section keeps the rules for `bulletins/` and `content/`; this is the
account of how the archive's sources were brought in, and the full version of the trap about
the DB-synced store they came from. Moved out of `AGENTS.md` on 2026-12-18. Read this before
a bulk change to `bulletins/` or `content/`, a change to `scripts/import-bulletins.mjs`, or
copying anything out of the DB-synced store.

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
back to** — and there is now a sharper reason than tidiness. See **The DB-synced store** below.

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

**Long-form articles were retired on 2026-12-17.** `docs/articles-plan.md` lists every file
that went and the commit to revert; read it before adding any long-form or explainer surface.

## The DB-synced store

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
