---
title: Update the AI wire — one short intraday update to today's stories
type: task
launch:
    subject: session
    profile: bulletin
    model: glm-5.2:cloud
    cwd: .
tags:
  - ai
  - bulletin
  - wire
---

# Update the AI wire — one short intraday update to today's stories

This morning's AI Morning Bulletin is already published. Your job is to say what has
**moved since then**, or what it missed, in at most three items, or to say nothing at all. Every
item is one line of fact, and an item that matters enough can also be a **card** on the front
page (see **Cards**). You write one file, `wire/<today>.yaml`, and stop. `pnpm run wire:pipeline`
(`scripts/publish-wire.mjs`) started you. It checks what you wrote, and commits and publishes it,
or sets it aside.

*Editing this file rather than running it? Read `docs/bulletin-task.md` (**The wire**) first.*

**Writing nothing is a good outcome.** A wire update is optional. One that restates the
morning, pads a quiet afternoon or rests on a single social post makes the site worse than
no update. Most afternoons will have one or two real items, and some will have none.

**A card is checked after you; a plain line is not.** When your update has a card, a second
agent opens the page it cites and compares every claim with it. It can correct a word, take the
card away and leave the `line`, or drop the item. It cannot save a card whose source does not say
what the card says. Nobody checks an item without a card. There you are the only reader before
the public one. So in both cases each `line` says what its source says and no more.

## What counts

An item is **one new primary fact** that today's edition does not have, published either after
this morning's edition was written or in the day before it (see **A story the morning missed**).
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

### A story the morning missed

The morning can miss a story, and on 2026-12-24 a failed search engine cost it most of the
day's news. You may catch up on one if all of these are true:

- **It was published since yesterday's edition**, which means since 06:00 yesterday, Berlin time.
  Anything older is not wire, however good it is.
- **Today's edition does not have it.** Look for it in the edition's `cards` and `coverage`, and
  `grep` the text for its names. An edition that gave it one line has it. Then only a newer fact
  counts, as for any other story.
- **Yesterday's wire does not have it.** `fs_read` `wire/<yesterday>.yaml` if there is one. Readers
  had that fact yesterday, so again only a newer one counts, under the same `id`.

**Start with the leads the morning could not source.** Step 2 lists the web searches that failed
while today's edition was written. Most mornings there are none. When there are, each one that
names a story is a lead: something the morning had heard of and found no source for.

- **A lead is a tip, never a source.** Its text is what the morning's writer typed, and it may be
  wrong. Search for the story, and write only what a source you found says, with that source's `url`.
- **A bare mention does not count as having it.** On such a morning the edition may name a story
  in its text without a link. If the story is one of these leads and is in neither `cards` nor
  `coverage`, you may still cover it.
- **Everything else holds:** the time window, the bar, three items at most. A lead you cannot
  source, or that would not have made a card, is dropped. "No update" is still a good result.

A missed story is `new` when the index lacks it and `escalating` when an older edition has it, and it
meets the same bar as today's news. If the fact is from yesterday, the `line` says so
("on Wednesday"), because it is printed under the heading "Since this morning".

## Cards

The front page is a row of story cards, the most important first. Most items are a line and
nothing more. Make an item a card when a reader who saw the page this morning would want to see
that it changed: the story would have had a card in this morning's edition, or its card there no
longer tells the news. One card in an update is usual. None is common.

**The `line` of a card states its main fact**, the one the headline is about, with the name, the
act and the number that matter. It is not a second sentence about the story. Tomorrow's edition
copies the `line` to record what the card reported, and the `line` is all that remains if the
check takes the card away.

**Which kind of card depends on whether the story has one on the page today.** It has one if it is
in the `cards` of today's edition, or if an earlier update in today's wire file made it one.

- **It has none: write a full card.** Add all four fields, `kind`, `headline`, `why` and `analysis`,
  whether the item is `new` or `escalating`.
- **It has one: rewrite it.** Add `headline` and `why`, and nothing else. The item is
  `escalating`. The new text replaces the old on the same card, which keeps its `kind` and its
  `analysis`. So read the card's `analysis` first: if your new fact makes it false, write a
  plain line instead. Rewrite a card only when its headline is out of date. A detail that leaves
  the headline true is a plain line, and the page then marks the card as updated by itself.

The fields are the morning's, with the same limits:

- `kind`: `launch` (a model, product or feature shipped), `coding` (coding tools and agents),
  `research` (a paper, benchmark or measured finding), `policy` (law, regulation, a government act),
  `business` (money, deals, people, lawsuits) or `security` (an incident, a vulnerability, a misuse).
- `headline`: what happened, the actor and the act, present tense, sentence case. **At most 75
  characters.** It names the thing: "Google gates Gemini Titanium behind approved partners", not
  "Google gates a frontier model".
- `why`: what it changes, for whom, or what it starts. **At most 20 words.** It does not repeat the
  headline with a number added.
- `analysis`: what the story means: where it leads, what it connects to in earlier editions, what
  would change the picture. **60 to 120 words**, one paragraph of plain prose. It does not retell
  the `line`, it names its subject instead of saying "the story", and it never says what someone
  intended unless a source does.

None of them carries a link, a source name in brackets, bold or an engagement count. All of them
keep the source's hedges: a `line` that says "reportedly" needs a headline that does not say it
as fact.

**Write a card only from what your tools returned, and cite a page that can be opened.** The check
reads the page behind your `url`, so a claim you inferred from a search summary will not survive
it. If a company, a court or an agency published the thing itself, cite that. Many news
sites block the check's browser. It then needs a second, independent report before it keeps the
card, so prefer a story that more than one outlet has.

### Asking for the lead

The first card on the page is the lead. `lead: true` on a card, full or rewritten, puts it there and
moves this morning's lead to second place.

- **The bar is high.** Ask only if the story clearly outweighs the current lead: a reader who opened
  the page now and saw the old lead first would think the page had missed the news of the day.
  Being newer is not a reason. If you have to weigh the two, leave it out.
- **Most updates leave the lead alone,** and most days end with the lead they started with.
- **At most one item per update** may ask, and it must be a card.
- **Never on the story that already leads.** That is the first of the edition's `cards`, or the
  story of the last item in today's wire file with `lead: true`. To update it, rewrite its card
  without `lead`; it keeps its place.

## Procedure

1. **Today, the time, and what is already out.** Run `date +%Y-%m-%d` and `date +%H:%M`.
   `fs_read` today's edition, `bulletins/ai-morning-bulletin-<today>.md`: its `cards` and
   `coverage` are what readers already have, and the first card is the lead. If
   `wire/<today>.yaml` exists, `fs_read` it too. Its updates are already published, and you do
   not repeat an item from them. Note which stories have a card by now and which one leads.
2. **The story index.** `pnpm run ledger -- --before=<tomorrow>` (the day after today) prints
   every story up to and including today's edition, with its `id`, `title`, `line` and
   `url`. Classify every candidate against it by `id`, as the morning does: in the index
   with a new fact is `escalating`, not in it is `new`. `--search=<word>` finds a story by
   name before you mint an id for something that already has one.
   In the same batch, run `pnpm run evidence -- --only=<today> --failed-searches`. It lists the
   leads this morning's run could not source (**A story the morning missed**), or says there are
   none. Make it a call of its own, never chained with `&&`: `doctor:wire` accepts no link from the
   output of a command that contains it.
3. **Search, briefly.** This run is meant to be cheap. Use at most about ten searches in
   total, run in parallel where you can.
   - `web_search` for AI news from the last few hours, plus one query for each of today's
     carded stories (by its `title`), to see whether any of them moved. If today's edition has
     fewer than five cards, use one or two of the ten on what it missed since yesterday morning.
   - If step 2 listed failed searches, search for those leads first, the most consequential first,
     with up to six of the ten. Skip a listed search that names no story ("China AI model launch"),
     and a story that `cards`, `coverage` or today's wire file already has.
   - `hackernews_top` once, to see what broke since the morning. Cite what a story links
     to, not the thread.
   - `pnpm run feeds -- --since=<hours>` in the same batch, where `<hours>` is the current
     hour plus 19 (31 at 12:40), so the window reaches back to yesterday's edition. It reads the
     labs, open-weight uploads, tool releases and policy offices in `data/feeds.yaml` and
     costs no search from the ten. Treat it as the morning does (**Feeds are a lead list**
     in `tasks/update-ai-morning-bulletin.md`): a lab's own post or a release page is a
     primary source and may be the `url`; an aggregator's line (Techmeme) is a tip, so find
     the story it points at and cite that, never the aggregator. A source the script could
     not read is listed at the bottom; carry on without it.
   Note when each source was published. Anything from before 06:00 yesterday is not wire, and
   anything from before this morning's edition is wire only if that edition does not have it
   (**A story the morning missed**). The feeds print times in UTC, and `date` gives Berlin time
   (UTC+1, UTC+2 in summer). A feed item that carries a bare date with no time counts only
   when that date is today, or when a search result shows when it went out.
4. **Choose at most three.** Rank by consequence, not by noise. If nothing clears the bar
   in **What counts**, stop here and end with one line saying so. Do not write the file.
   Then decide for each item whether it is a line or a card, and only after that whether one of
   the cards asks for the lead. If unsure, choose the smaller of the two.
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
           kind: policy
           headline: "EU proposes a twelve-month delay to its general-purpose AI rules"
           why: "Model makers would get another year before the AI Act's documentation duties bind them."
           analysis: "<60 to 120 words>"
   ```

   The first item is a plain line. The second is a full card for a story with no card today. A
   rewrite of a card has `headline` and `why` only. `lead: true` would go on the card as one
   more key. Put the text of a card in double quotes: a colon in an unquoted one breaks the file.

   - `story`: the index's `id` for an `escalating` item. For a `new` one, a fresh
     kebab-case id named for the story, not the day (`eu-ai-act-gpai-delay`, not
     `eu-news-dec-14`). Tomorrow's edition reuses it.
   - `title`: required on `new`. At most about 60 characters, and it names the story the
     way a coverage `title` does. On `escalating`, leave it out unless the index prints
     `title: (none yet)`.
   - `line`: **one sentence of fact, at most 30 words.** It says what happened, who did it
     and what changed. Keep every qualifier the source has ("proposed", "reportedly",
     "according to"). No links, no markup and no opinion. The site prints it as written,
     under the story's title. On a card it states the card's main fact.
   - `url`: copied from a tool result in this session, never typed from memory or built
     from a pattern. `doctor:wire` checks every one against your transcript.
   - `time`: quoted, `"HH:MM"`, from `date`.
   - `kind`, `headline`, `why`, `analysis`, `lead`: only on a card, as **Cards** says. All of a
     card's fields or none.
6. **Check it.** `pnpm run doctor:wire -- --only=<today>` must report 0 errors. Fix what it
   names in your own update and run it again, at most three times. If it still fails, end
   and say so: the pipeline will set the draft aside.

End with at most three lines: how many items you wrote (or "no update"), their `story`
ids and which are cards, and doctor's warning count.

## Tools

You run under the `bulletin` profile and its allowlist in `botbandit.config.yaml`. You use
`web_search` and the Hacker News tools, `fs_read`, `fs_write`/`fs_patch` on `wire/` only,
`date`, `pnpm run feeds`, `pnpm run ledger`, `pnpm run evidence` and `pnpm run doctor:wire`. Write every path relative to the
repository root, as `wire/<today>.yaml`. An absolute path is refused. The session already
starts in the repository root: never `cd`. When every command in a line fails with `ENOENT`,
the directory is wrong, not the tool.

Never touch `bulletins/`, `content/`, `reviews/` or anything else. The report on your cards in
`reviews/wire/` is the check's, not yours. Never commit or push:
the pipeline does both, and only after its checks pass.
