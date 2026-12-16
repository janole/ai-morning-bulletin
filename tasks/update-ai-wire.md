---
title: Update the AI wire — one short intraday update to today's stories
type: task
launch:
    subject: session
    profile: bulletin
    model: glm-5.2:cloud
    cwd: /Users/ole/projekte/ai-morning-bulletin
tags:
  - ai
  - bulletin
  - wire
---

# Update the AI wire — one short intraday update to today's stories

This morning's AI Morning Bulletin is already published. Your job is to say what has
**moved since then**, in at most three one-line items, or to say nothing at all. You write
one file, `wire/<today>.yaml`, and stop. `pnpm run wire:pipeline` (`scripts/publish-wire.mjs`)
started you. It checks what you wrote, and commits and publishes it, or sets it aside.

*Editing this file rather than running it? Read `docs/bulletin-task.md` (**The wire**) first.*

**Writing nothing is a good outcome.** A wire update is optional. One that restates the
morning, pads a quiet afternoon or rests on a single social post makes the site worse than
no update. Most afternoons will have one or two real items, and some will have none.

**There is no proofread after you.** The morning edition gets a second agent that checks
every claim against its source. The wire does not, because an update is three sentences.
That makes you the only reader before the public one: each `line` says what its source
says and no more.

## What counts

An item is **one new primary fact**, published after this morning's edition was written.
Either:

- **`escalating`**: a story already in the story index moved. A launch shipped, a ruling
  came down, a company answered, or a number changed. Its `url` is the new source, never
  the one the index already holds for that story (`doctor:wire` fails that).
- **`new`**: a story the index does not have and that would have made this morning's cards
  had it broken in time. That bar is high: a frontier model release, a major policy action,
  a large acquisition, a serious security incident.

Not an item: commentary, a reaction thread, a benchmark someone posted, a rumour without a
named source, or a carried story with nothing new. A Hacker News discussion is never the
source of an item. Cite the artifact it discusses: the post, the filing, the repo. Never
print an engagement count (points, comments, "front page").

## Procedure

1. **Today, the time, and what is already out.** Run `date +%Y-%m-%d` and `date +%H:%M`.
   `fs_read` today's edition, `bulletins/ai-morning-bulletin-<today>.md`: its `cards` and
   `coverage` are what readers already have. If `wire/<today>.yaml` exists, `fs_read` it too.
   Its updates are already published, and you do not repeat an item from them.
2. **The story index.** `pnpm run ledger -- --before=<tomorrow>` (the day after today) prints
   every story up to and including today's edition, with its `id`, `title`, `line` and
   `url`. Classify every candidate against it by `id`, as the morning does: in the index
   with a new fact is `escalating`, not in it is `new`. `--search=<word>` finds a story by
   name before you mint an id for something that already has one.
3. **Search, briefly.** This run is meant to be cheap. Use at most about ten searches in
   total, run in parallel where you can.
   - `web_search` for AI news from the last few hours, plus one query for each of today's
     carded stories (by its `title`), to see whether any of them moved.
   - `hackernews_top` once, to see what broke since the morning. Cite what a story links
     to, not the thread.
   - `pnpm run feeds -- --since=<hours>` in the same batch, where `<hours>` is the current
     hour plus one (13 at 12:40), so the window reaches back past midnight. It reads the
     labs, open-weight uploads, tool releases and policy offices in `data/feeds.yaml` and
     costs no search from the ten. Treat it as the morning does (**Feeds are a lead list**
     in `tasks/update-ai-morning-bulletin.md`): a lab's own post or a release page is a
     primary source and may be the `url`; an aggregator's line (Techmeme) is a tip, so find
     the story it points at and cite that, never the aggregator. A source the script could
     not read is listed at the bottom; carry on without it.
   Note when each source was published. Anything from before this morning's edition is
   not wire. The feeds print times in UTC, and `date` gives Berlin time (UTC+1, UTC+2 in
   summer). A feed item from before the morning run, or one today's edition already has,
   is not wire, and nor is one that carries a bare date with no time until its own page
   shows when it went out.
4. **Choose at most three.** Rank by consequence, not by noise. If nothing clears the bar
   in **What counts**, stop here and end with one line saying so. Do not write the file.
5. **Write the file.** If `wire/<today>.yaml` does not exist, create it with `fs_write`.
   If it does, append one update to its `updates` list with `fs_patch`, and change nothing
   above it: the pipeline refuses a run that edits a published update. Run `date +%H:%M`
   again and use that as the update's `time`.

   ```yaml
   updates:
     - time: "13:05"
       items:
         - story: openai-gpt-6-astra
           status: escalating
           line: OpenAI made GPT-6 Astra generally available in the API at the preview's prices, with a 1M-token context window.
           url: https://openai.com/index/gpt-6-astra-availability
         - story: eu-ai-act-gpai-delay
           status: new
           title: EU delays the AI Act's general-purpose rules
           line: The European Commission proposed pushing the general-purpose AI obligations back twelve months, citing missing standards.
           url: https://ec.europa.eu/commission/presscorner/detail/en/ip_26_0000
   ```

   - `story`: the index's `id` for an `escalating` item. For a `new` one, a fresh
     kebab-case id named for the story, not the day (`eu-ai-act-gpai-delay`, not
     `eu-news-dec-14`). Tomorrow's edition reuses it.
   - `title`: required on `new`. At most about 60 characters, and it names the story the
     way a coverage `title` does. On `escalating`, leave it out unless the index prints
     `title: (none yet)`.
   - `line`: **one sentence of fact, at most 30 words.** It says what happened, who did it
     and what changed. Keep every qualifier the source has ("proposed", "reportedly",
     "according to"). No links, no markup and no opinion. The site prints it as written,
     under the story's title.
   - `url`: copied from a tool result in this session, never typed from memory or built
     from a pattern. `doctor:wire` checks every one against your transcript.
   - `time`: quoted, `"HH:MM"`, from `date`.
6. **Check it.** `pnpm run doctor:wire -- --only=<today>` must report 0 errors. Fix what it
   names in your own update and run it again, at most three times. If it still fails, end
   and say so: the pipeline will set the draft aside.

End with at most three lines: how many items you wrote (or "no update"), their `story`
ids, and doctor's warning count.

## Tools

You run under the `bulletin` profile and its allowlist in `botbandit.config.yaml`. You use
`web_search` and the Hacker News tools, `fs_read`, `fs_write`/`fs_patch` on `wire/` only,
`date`, `pnpm run feeds`, `pnpm run ledger` and `pnpm run doctor:wire`. Write every path relative to the
repository root, as `wire/<today>.yaml`. An absolute path is refused. The session already
starts in the repository root: never `cd`. When every command in a line fails with `ENOENT`,
the directory is wrong, not the tool.

Never touch `bulletins/`, `content/`, `reviews/` or anything else. Never commit or push:
the pipeline does both, and only after its checks pass.
