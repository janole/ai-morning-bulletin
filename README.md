# AI Morning Bulletin

A daily, machine-written digest of what happened in AI. One bulletin per morning,
published as a static archive: `/` lists every edition, `/YYYY-MM-DD/` is one of them.

**This site is not published yet.** It builds and deploys, but `noindex` in
`site.config.ts` keeps it out of search indexes until the Impressum and
Datenschutzerklärung are in place. Do not announce the URL before flipping it.

The repository is private; the **site is not**. GitHub serves a Pages site from a
private repository to anyone with the URL — private publishing needs an organization
on Enterprise Cloud. The repository setting hides the source, nothing more.

```bash
pnpm install
pnpm run import  # copy bulletins in from the source directory
pnpm run dev     # http://localhost:3000
pnpm run ok      # build + typecheck + lint + test
```

## Surfaces

| URL | What it is |
| --- | --- |
| `/` | The front page: the latest bulletin, then recent articles beside recent editions |
| `/archive/` | Every edition, newest first |
| `/YYYY-MM-DD/` | One morning's bulletin |
| `/articles/` | The long-form pieces, newest first |
| `/articles/<slug>` | One article |

All five render one design, the Swiss theme in `theme/swiss/`. `docs/theme-contract.md`
says what the theme owns and what a page owns; read it before moving anything visual.

## Content is generated

`content/*.mdx` is written by `pnpm run import`, never by hand — it copies each
`ai-morning-bulletin-YYYY-MM-DD.md` out of the source directory, escapes the prose
for MDX, and regenerates `content/_meta.js`. To publish a single day:

```bash
pnpm run import -- --only=2026-09-15
```

What writes them in the first place is `tasks/update-ai-morning-bulletin.md` — the daily
briefing task, run by an agent on a schedule. It lives here rather than beside the
scheduler so that a frontmatter field and the surface that renders it change in one
commit; its **frontmatter contract** section is the agreement between the two.

Pushing to `main` deploys to GitHub Pages. Site-wide strings live in `site.config.ts`;
`AGENTS.md` lists the traps worth knowing before changing the build.
