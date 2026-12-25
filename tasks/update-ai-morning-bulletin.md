---
title: Update AI Morning Bulletin — daily AI news briefing
type: task
launch:
    subject: session
    profile: bulletin
    model: glm-5.2:cloud
    cwd: .
tags:
  - ai
  - bulletin
  - scheduled-task
  - news
  - morning-briefing
---

# Update AI Morning Bulletin — daily AI news briefing

Produce a fresh, high-signal **AI Morning Bulletin** document each morning: the latest AI
news across **models/companies**, **coding**, and **new apps/services**, with sourced
reporting plus an **insider-commentary layer** that connects the dots.

This file is the task's source of truth and lives in the site repository, beside the code
that renders what it produces. A frontmatter field and the surface that reads it can then
change in one commit. The scheduler's own state — cron, executor, credentials — is not
here; it stays with the scheduled task.

*Editing this file rather than running it? Read `docs/bulletin-task.md` first.*

## Target document

- A **new** dated file each run: `bulletins/ai-morning-bulletin-YYYY-MM-DD.md`
  (where `YYYY-MM-DD` is **today**), written with `fs_write`.
- Write the path **relative to the repository root**, exactly as spelled above. The
  approval policy allows `fs_write` under `bulletins/` and nothing else, and it matches
  the path you pass literally — an absolute path to the same file is refused.
- Do **not** overwrite previous bulletins. `bulletins/` holds the source of every edition
  ever published, including the frozen reference edition named in **Data sources**. All of
  them are read-only to this run: the one file you write is today's, and it is the only
  one in the directory that does not yet exist.

Writing the file is not the end of the run: an edition that does not compile is not
published, and you can find that out yourself. See **Procedure**.

## When to run

Scheduled once a day, but designed to be **repeatable**: each run rebuilds the bulletin
from fresh sources.

## Continuity — NEW vs. ESCALATING vs. CARRYOVER

The bulletin is a daily serial, not a standalone recap — cover the **delta**, not the
story. Before drafting, classify every candidate story against the previous editions:

- **NEW** — not covered in a previous edition → full treatment.
- **ESCALATING** — covered before, but there is a **new primary fact** since the last
  edition: a new number, an official confirmation of a rumor, a regulator actually acting,
  a major fresh thread on a *new development*. Cover **only the delta**, opening with a
  one-line recap ("as covered Wednesday: …"). The test is concrete: *new primary source or
  new number — new commentary on the same facts does not qualify.*
- **CARRYOVER** — covered extensively before, nothing materially new → degrade to a
  one-line bullet in **🔁 Still developing**, or a "(carryover)" row in the models table.
  Never re-explain a carryover.

### Retiring a carryover

**A carryover stops being printed long before it stops being remembered.** The memory and
the page have different readers: the story index (`pnpm run ledger`) is tomorrow's
classifier and costs you nothing, 🔁 Still developing is a person at 6am and costs their
attention. So a story leaves the page on its own schedule, and **leaving the page means
leaving `coverage` too**: the index derives every story from every edition that ever
recorded it, which is what lets it come back as ESCALATING months later with its serial
intact.

Two limits, and the tighter one wins:

- **Third strike.** A story that is CARRYOVER in three consecutive editions has stopped
  developing. From the third, **stop printing it** and leave it out of `coverage`. If it
  produces a new primary fact later it is ESCALATING again, under the id the index holds,
  and returns to the page on its own merit.
- **Six bullets.** 🔁 Still developing prints **at most six** — the ones with something at
  stake this week: a date, a hearing, a promised release, a pending response. The rest
  stay in the index, unprinted and out of `coverage`.

The test is the sentence you are about to write. "No new filings", "stayed in focus", "no
new figure", "awaited delivery" — a bullet whose content is *that nothing happened* is not
an ongoing-story ledger, it is a status board, and the 2026-09-21 edition printed eleven of
them in a row. A reader tracking a story is served by six live ones; the other five taught
them nothing and cost them the page.

**And a floor, which the two limits above do not give you.** Both of them only ever say
print *less*, so the safe reading of this section is to print nothing — which is what
2026-09-22 did, dropping the section whole while two carryovers held dated commitments,
one of them nine days out. An over-long section is visible; the bullet that was never
printed is not.

- **A pending date keeps a story on the page.** A CARRYOVER whose latest `line` names a
  day-precision date still ahead — a release, a hearing, a summit, a deadline — is printed
  regardless of its streak, because the date is the thing at stake. It leaves the page
  when the date passes or the story resolves, not on a count.
- **Within 30 days.** A date further out is scheduled, not pending: give its last ledger
  entry a `line` that still names the date, stop printing it, and it comes back on its own
  once the date is inside the window — the index shows it in full with the date flagged. `openai-cursor-model-access` was printed for a November 12
  date from its first carryover, five editions running, a month before anything was at
  stake.
- **A day, not a period.** A bare year is a plan, not a commitment: "doubling output in
  2027" earns nothing. Nor does a month or part of one — "opposition briefs due in early
  October" kept `authors-guild-piracy-lawsuit` printed into its fifth carryover. Find the
  actual date, or let the streak retire it.
- **Zero bullets is a real answer**, but only when no carryover holds a pending date.
  `doctor` checks exactly this and reports it as `pending`.

**The TL;DR is delta-first:** a story covered in a previous edition earns a TL;DR bullet
only when it is ESCALATING.

**Classify from the story index, not from prose.** `pnpm run ledger -- --before=YYYY-MM-DD`
(today's date) prints every story any edition's `coverage` has recorded, one entry per `id`
with its latest `line` and `url`. Match candidates by `id`: an id you do not find is NEW; an
id you find with a new primary fact is ESCALATING; an id you find with nothing new is
CARRYOVER. That is a set comparison, not a reading-comprehension exercise, and it is the
reason the field exists. Each entry also prints the story's `title`: **reuse it as printed**
(see `coverage` below).

The index prints two tiers. Stories that moved in the last week, sit in yesterday's ledger,
or hold a date inside the 30-day window come in full. The rest of the archive is one row
each, an `id` and the date it last moved, which is enough to recognise a story and not
enough to write about it. **Before reusing a dormant id, look it up:**
`pnpm run ledger -- --search=<word>` or `--id=<id>` prints it in full. A candidate that
looks new is worth one search too: `doctor` fails an id marked `new` that any earlier
edition recorded, and it cannot catch the same story under a fresh id.

**Yesterday's wire comes last.** If yesterday had intraday wire updates (`wire/<date>.yaml`),
the index ends with a `## Wire since the <date> edition` section: stories reported after
yesterday's edition went out, which no ledger holds yet. A wire item is not in the index, so
covering its story is NEW if the index does not have it, and ESCALATING if it does. Either
way, reuse the wire's `id`, and the `title` of a story the wire opened, so the thread stays
one story. Its URL is printed there, so you may cite it.

**A story the wire already made a card gets another only for a new fact.** The front page
changes during the day: a wire item can add a card or rewrite one. The section marks such an
item with a `card added:` or `card rewritten:` line, which holds the headline and the why
that readers saw. With no such line, this rule does not apply. A new fact is one that neither
the marked item nor an earlier wire item on the story states. A later item without a mark
does count as one, because it never was a card.

- **With a new fact:** NEW or ESCALATING as above, with a card if it earns one. The card's
  `headline` and `why` say the new fact, not the wire's again.
- **Without one:** no card, no TL;DR bullet and no section. Print one line in 🔁 Still
  developing and give the story a `coverage` entry with the last marked item's `line` and
  `url`, copied. Its `status` is `carryover` if the index has the story. If the index lacks it,
  the `status` is `new`, with the wire's `title`, because `doctor` fails a carryover that no
  earlier edition recorded. Always print this line, inside the six and even on a third strike:
  it is how the wire's fact enters the index, and without it the same fact looks new again
  tomorrow.

Editions written before `coverage` existed have none, and the index starts on 2026-09-19.
For a story older than that, `grep` the archive's prose, and do not backfill it from here.

## Approval / unattended execution

This task runs **unattended on a schedule**. The research tools are loaded from the first
turn and cannot be switched off — `botbandit.config.yaml` runs that extension in `fixed`
mode — so use them directly; there is no `research_activate` to call.

The `launch:` block in the frontmatter above sets the run: `run-task` reads its `profile`,
`model` and `cwd` and nothing else. Without a `cwd` a run starts in botbandit's scratch home
instead of the repository, and `fs_write(bulletins/*)`, a relative path the policy approves
wherever it lands, writes the edition into that scratch directory and reports success. The
first test run survived it only because the model noticed and called `session_context_set_cwd`
itself; do not rely on that.

The run still has to **start from the repository root.** From anywhere else botbandit loads a
different config and there is no `bulletin` profile to find, so the config, the session store
and the working directory hold together or fail together.

Nothing else in the frontmatter configures the run: the tools, the provider and the approval
policy all come from the named profile, which is defined in `botbandit.config.yaml` at the
root of this repository.

That profile denies by default. An unattended run has no approver, so anything not on its
allowlist is **refused** the moment it is asked for — which fails the run rather than
stalling it. What it grants, and the whole of it:

| Allowed | For |
| --- | --- |
| `fs_read`, `fs_ls`, `bash(grep *)`, `bash(wc *)` | reading and searching the repo — past editions, the reference, this contract. There is no `grep` *tool*; grep is a shell command |
| `fs_write(bulletins/*)`, `fs_patch(bulletins/*)` | writing today's edition, and only that |
| `bash(pnpm run ledger*)` | the story index you classify against |
| `bash(pnpm run feeds*)` | the lead list from sources beyond Hacker News |
| `bash(pnpm run doctor*)`, `bash(pnpm run import*)`, `bash(pnpm run build)`, `bash(pnpm run ok*)` | the self-check |
| `bash(pnpm run evidence*)`, `bash(pnpm run proofread*)`, `fs_write(reviews/*)`, `fs_patch(reviews/*)` | the proofread task and its journal, which run under this profile too. Not yours: this run writes nothing outside `bulletins/` |
| `bash(git status*)`, `bash(git diff*)`, `bash(ls *)`, `bash(cat *)` | reading back what the import produced |

A command may pipe into `grep`, `head`, `tail` or `wc`, merge stderr with `2>&1`, and chain
allowed commands with `&&`. It may not redirect into a file, use `$(…)`, or contain a `..`
path segment; those are refused even when the command itself is allowed.

| Refused | Why |
| --- | --- |
| `bash(cd *)`, alone or as `cd <dir> && …` | no step needs another directory. With a current `boba` a line that starts with `cd` is refused as a whole, even when the rest is allowed: drop the `cd` and use a relative path |

The session already starts in the repository root, and every command runs there: never `cd`,
and write every path relative to the root (`pnpm run feeds`, `grep -n … bulletins/…`). When
every command in a line fails with `ENOENT` (`Failed to start 'pnpm'`, and `head` with it),
the directory is wrong, not the tool: drop the `cd` rather than hunting for `pnpm`. To check finds, one `grep -rn -e <url> -e <id> bulletins/` searches the whole
archive in one call.

Nothing else — no network beyond the research tools and `pnpm run feeds`, no `git commit`,
no `git push`. A run
finishes by leaving a dirty working tree for a human to read. Do not attempt to publish.

If you find yourself needing a command that isn't listed, that is a signal the task has
drifted from its policy, not an invitation to work around it: say so in the run summary.

## Data sources (read several of these)

| Source             | Tool                                                                                  | What it yields                                                                         |
| ------------------ | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| HN front page      | `hackernews_top({ list: "top", limit: 30 })`                                          | Day's highest-signal stories (points + comments rank them; never printed)              |
| HN search — models | `hackernews_search({ query, tags:["story"], sort:"date", numericFilters, limit:25 })` | Model/company news                                                                     |
| HN search — coding | same, queries around "AI coding agent / Claude Code / Codex / Cursor / MCP"           | Coding-tool news                                                                       |
| HN search — apps   | same, queries around "AI app / service / launch"                                      | New apps/services                                                                      |
| HN — finds         | `hackernews_top({ list: "show", limit: 30 })`, `hackernews_search` with `tags:["show_hn"]` | Repos, tools and posts for 🔗 Finds — see **Finds**                                   |
| HN discussion      | `hackernews_thread({ id, depth:1, limit:10-12 })` for the 3-5 biggest items           | Nuance, counter-takes, the "why"                                                       |
| Feeds              | `pnpm run feeds` (last 24 h; `-- --since=<hours>` to widen)                           | Lab and vendor posts, open-weight uploads, coding-tool releases, policy offices, Techmeme — **leads, not citations** |
| Web — models       | `web_search`                                                                          | Official announcements + non-HN coverage (Axios, FT, BI, Verge, Guardian, AP, Reuters) |
| Web — coding       | `web_search`                                                                          | Tool changelogs/releases (Claude Code, Codex CLI, Cursor)                              |
| Web — apps         | `web_search`                                                                          | Product launches the HN crowd misses (e.g. Meta, Google)                               |
| Web — beats        | `web_search`, one query per beat (see **Beats cover what the feeds cannot**)                                | What neither HN nor the feeds reach: Chinese labs and press, Europe, money, compute, policy elsewhere |
| Format reference   | `fs_read` on `bulletins/ai-morning-bulletin-2026-07-08.md`                            | The canonical example to match in structure & voice — kept beside yours for this      |
| Story index        | `pnpm run ledger -- --before=<today>`, plus `fs_read` on yesterday's edition         | NEW / ESCALATING / CARRYOVER classification                                      |
| Today's date       | session current-date context (avoid shell)                                            | Filename + header date                                                                 |

**Time window.** Search HN with `created_at_i` > (now − 7 days), but **prioritize today /
yesterday / day-before**. Include items up to a week old **only when they are genuinely
important** or supply essential context for a current story (e.g. a regulatory backstory).
Always run HN searches in parallel; fetch threads only for the few highest-leverage items.

**Feeds are a lead list.** `pnpm run feeds` reads the sources in `data/feeds.yaml` and prints
up to 80 recent items, title and link only. HN chooses what gets discussed; the feeds catch
what was *published* without a thread: a lab post on the day, an open-weight upload, a
policy notice. Treat each line as a candidate, exactly like an HN story. A lab's own post
or a release page is a primary source and may be cited as one. An aggregator's entry
(Techmeme) is a tip that points at someone else's story: find that story and cite it, never
the aggregator's permalink. Any host you cite still goes through
`docs/source-reliability.md`. A source the script could not read is listed at the bottom of
its output; carry on without it. A model upload or a paper with nothing said about it yet is
rarely a story on its own: it earns a place when someone shipped something that changes what
a reader can do, and a 🔗 Finds line otherwise.

**Beats cover what the feeds cannot.** HN chooses what a US crowd discusses and the feeds list
what a fixed set of publishers posted; neither reaches a Chinese lab with no Hugging Face
upload that day, a European government, a funding round or a data-centre deal. Each beat is
**one** `web_search` query for the last day or two, run in the step 5 batch:

| Beat | Look for | Already on a feed, so not this beat's job |
| --- | --- | --- |
| China | Chinese labs and companies (Moonshot, Zhipu, MiniMax, ByteDance, Alibaba, Tencent, Baidu) and Chinese AI policy, in Chinese and English press | DeepSeek and Qwen uploads on Hugging Face |
| Europe | national governments, regulators and courts, European labs, European press | European Commission press releases, Mistral |
| Money | funding rounds, acquisitions, valuations, partnerships and big contracts | — |
| Compute | chips, export controls, data centres, power and cloud capacity | — |
| Policy elsewhere | the UK government, Japan, Korea, India, the Gulf, Canada, Australia; the UN and the OECD | the UK AI Security Institute, the US Federal Register |

Search every beat every morning, and keep only what clears the bar in **Sourcing &
fact-checking rules** rule 5. A beat is a place to look, not a slot to fill: a quiet beat
contributes nothing, and no section owes a beat a line. A story a beat turns up needs a
source of its own like any other; the search result is where you found it, not what proves
it, and `docs/source-reliability.md` still applies to the host you cite. Phrase a beat's
query broadly ("China AI model launch", "AI startup funding round") with the date in it. A
candidate a beat turns up gets the follow-up searches its sourcing needs; the beat itself
stays one query. In the run summary, name the beat behind each story in the edition that
neither HN nor the feeds raised, so a beat that never produces one can be dropped on
evidence.

**Web search fallback.** If `web_search` errors (token/provider issue), do not abort — fall
back to **HN-only**, and add a single one-line note at the **bottom** of the bulletin:
*"Web search was unavailable this edition — HN-only."* (this is the only permitted footer
line — not a `*Compiled …*` block). Future runs will restore full sourcing.

**Derived queries — mine the threads, don't just read them.** HN has a strong
US/English-language bias and routinely misses policy and geopolitics stories: it had *zero*
story hits on the July 2026 Reuters scoop that China was weighing curbs on overseas access
to its own frontier models — even though that was the direct counterpart to the US gating
of Mythos/GPT-5.6. The threads compensate: discussion on a big story often flags the
adjacent theme before it becomes its own HN post. So treat HN threads as a **lead
generator**, not just a source of quotes — scan the comments on the biggest items for
adjacent/predictive themes (other actors, counter-moves, "X is coming," regulatory
follow-ons) that aren't yet standalone stories, derive 2-4 web-search queries from them,
and fold those into the web sweep. Phrase derived queries **broadly around the theme**, not
narrowly around the prediction, so you catch whichever direction the real news actually
took. HN discussion is the lead; web search is the catcher.

## Sourcing & fact-checking rules

1. **Attribute and hedge.** Every factual claim ties to a source. Use "reported" / "per
   Axios" / "reportedly" for press-sourced claims; reserve plain assertions for primary
   sources (official blogs, release notes). Model names, prices, dates, and access scopes
   must be sourced — never guessed.
2. **Separate news from opinion.** Reported news is normal prose. **Your analysis lives
   only in marked commentary blocks** (below) — never blended into a news sentence as if it
   were fact.
3. **Verify model/version claims against multiple sources** where possible. HN commenters'
   version numbers (e.g. "GPT-5.5", "Opus 4.8") are sentiment, not fact — attribute as
   community framing or omit.
   **The same holds for what a named party did or said.** A comment is evidence of what the
   commenter said, never of a company's, person's or agency's position. "Per the thread" is
   not attribution when the thread is one comment, and such a claim may not carry an
   argument. 2026-09-23 built a strategic read, a Big Picture paragraph and an Insider take
   on "Palantir blames bad data", which was one anonymous comment paraphrasing both sides.
4. **No invention.** Don't fabricate launches, prices, or dates. If a rumor can't be
   sourced, drop it.
5. **Significance over volume.** Lead with what's *important*, not what's *newest* or what
   is loudest. A story that drew a big HN thread or an Axios scoop usually leads; a small
   Show HN earns a one-line mention at most. HN traction is evidence that a story matters,
   never the reason it does: the reason is who shipped what, and what it changes.
6. **Link every story.** Inline markdown links per the Linking rules below — the reader
   must never have to Google a story the tools already returned a URL for.
7. **Some outlets are a lead, not a fact.** `docs/source-reliability.md` lists them, each
   with a tier that says what it can carry alone. `fs_read` it once per run and look up
   any host you are about to cite. For a listed source, look for a second one: the
   document it links, or an independent outlet. If you find one, cite that too. If you
   do not, name the outlet in the sentence ("per a Klippenstein report") and keep its
   *reading* of events out of the strategic read, the Big Picture and the Insider take.
   Its documents can still go there, cited as what they are. A carryover adds no new
   fact, so it does not count as a second source. 2026-09-24 and 09-25 both put
   Klippenstein's link between a DOJ notice that names no movement and the
   administration's view of AI critics into the strategic read, and 09-25 also put it
   into the Insider take. At the end of the run, list in the run summary each listed
   source you cited, its tier, and what you found to back it up (or "none").
   *This is a soft rule on trial from 2026-09-26. The doc says when it will be judged
   and how.*
8. **Engagement is for choosing, never for printing.** Points, comment counts and "hit the
   HN front page" are what the tools hand you to rank stories with. They do not go in the
   edition, anywhere: not "(306 pts)", not "reaching 306 points on HN". Two reasons. A
   count is a snapshot of the moment the run read it, and a reader opening the page that
   afternoon, or from the archive a month later, sees a stale number stated as fact. And
   it makes HN read as the subject of the bulletin when it is only how the run finds
   stories. If a story's weight needs stating, say why it matters. If the reaction itself
   is the news, describe it without a number: "drew a long, sceptical thread". Naming
   what a thread *said* stays fine; see rule 3 for how to attribute it.
   The habit came from the reference edition, whose headings carry `(162 pts, 50
   comments)`. That is a period habit of the canon, not part of its voice. It then
   compounded through the ledger: "reaching N points on HN" first appeared on 2026-09-29
   and ran 1, 2, 1, 5, then 11 times by 2026-10-03, seven of them in `coverage` lines
   that the next morning reads as house style. `doctor` fails a count in `headline`,
   `teaser`, `description` or a ledger `line`, and warns on one in the body.

### Linking rules

- **Header quote:** if the sourced form is used, the attribution carries an inline link to
  the quote's source (URL copied verbatim from a tool result). The editorial-epigraph form
  carries no link. This link may be a story's first mention; the same story can still carry
  its own link again below.
- **Body items:** link the attribution inline — "(per [The Verge](https://…))", with no
  em dash introducing the parenthesis; see **Output format**. For
  HN-sourced items link both the artifact and the discussion:
  `([article](https://…) · [HN](https://news.ycombinator.com/item?id=<id>))`.
- **The artifact is the story, the HN item is the discussion.** Wherever a story gets one
  link (a TL;DR bullet, a ledger `url`, a first mention), it is the artifact: the post,
  the paper, the repo, the video. `hackernews_*` returns the artifact's URL beside the
  item id, so it is always in the transcript. An HN item link stands alone only for a
  story that *is* the thread: an Ask HN or Tell HN with no external URL. 2026-09-30 put
  three TL;DR bullets on HN links alone, OpenAI's Dots launch among them, and 2026-10-03
  sent Greg Kroah-Hartman's talk to the thread instead of the video.
- **Models table:** put the links in the Source column.
- **TL;DR:** **exactly one link per bullet** — the primary source, set on the words that
  name the story: `- [OpenAI shipped GPT-6.3 Astra](https://…) with native audio and video.`
  No source in brackets after it; who published the link is on the story's own section
  below, and a "([OpenAI](https://…))" tail costs a skim line its last few words. Zero
  links in a TL;DR bullet is a violation, not a style choice; one is the cap so the skim
  layer stays skimmable.
- **First mention carries the link.** A story's first appearance in the bulletin (usually
  TL;DR or 🚨) is where its link lives — never defer a story's only link to the models
  table or a lower section. Later mentions of the same story may stay plain, or link a
  *different* artifact (e.g. the HN discussion vs. the article). This applies to the top
  sections (🔮, 🚨, 🏛️) too: link each load-bearing story on first reference unless it is
  already linked above.
- **Never invent a URL.** Use only URLs copied verbatim from tool results (`hackernews_*`
  returns story URLs + item ids; `web_search` returns result URLs). The one allowed
  construction is an HN item link built from a returned id. If no URL was captured for a
  claim, keep the plain-text attribution — a missing link is fine; a wrong link is not.

### Naming rules

The reader has not read the sources, yesterday's edition or your research. A morning
reader skims, and an archive reader arrives months later from a search.

- **Name the subject wherever a claim is made.** "OpenAI's GPT-6.3 Astra", not "its newest
  model"; "the FTC", not "the regulator". A named thing can be checked against the sources
  and the archive, and a pronoun or a description cannot: an article once carried a wrong
  date through a full review because it said "its most capable model" where it meant a
  named one.
- **First mention carries the gloss.** A person gets their role ("Brad Smith, Microsoft's
  president"), a case gets what it is, and a term of art gets a plain sentence. Once, at
  first use, and not again. *2026-10-27* quoted Brad Smith in an Insider take with no role,
  and the proofread noted that a reader who did not know him lost the point.
- **A gloss is a claim, and is sourced like one.** Take the role from a tool result. If none
  gives it, search for it; if the search finds nothing, describe the person by what this
  story's sources say they did. Never supply it from memory: *2026-10-07* and *2026-11-04*
  each glossed a person with a credential no tool had returned.

## Insider commentary — the two-layer system

This is what turns a recap into a briefing. Use **both** layers, selectively.

### Layer 1 — `🔮 The strategic read` (one section, right after the TL;DR)

A numbered list of **2-3 cross-story threads** — the 30,000-ft synthesis no single item
gives you. Each thread connects multiple news items into one strategic claim (e.g. "the
frontier now unbundles by capability *type*"; "the fight has moved to model-plus-coding-surface
bundles"; "retention warfare is live"). State the claim; do not frame it against one
nobody made (see **Say what it is**). This is the signature of the bulletin;
always include it.

### Layer 2 — `💡 Insider take` (inline, only where earned)

A block-quote callout placed inline after a specific item, **only when the take is
non-obvious and substantial**. Format:

```
> 💡 **Insider take — <sharp label>.** <2-4 sentences of analysis: the why, the
> counter-move, the second-order effect, the cross-reference to another item.>
```

### Rules (hold the line every run)

- **Earned, not scheduled.** A `💡` appears only when there's a genuinely non-obvious read.
  Items with nothing to add stay clean. Expect ~4-7 per edition, never one per item.
- **Marked as opinion.** Always a `💡 Insider take` block-quote, so news vs. analysis never
  blurs.
- **Cross-reference other items** in the same bulletin (e.g. a Fable 5 take pointing at
  GPT-5.6) — that's the connective tissue that makes it feel "insider."
- **Be concrete and opinionated**, not hedged filler. "This is a retention counter-move
  timed to the launch" beats "this may have strategic implications."
- **Opinionated about consequence, never about motive.** A take argues what a fact means or
  leads to. It does not say what someone *intended* (*not by accident*, *deliberately*,
  *by design*) unless a source says so; that is the one place confidence turns into a claim
  about a named party that nothing supports.
- **A take adds what its section does not.** A take that retells the paragraph above it is
  the same fact told again (see **Say it once**).
- **Examples of good takes:** a model release → which coding surface it lands in; an
  access-policy change → which competitor move it counters; a gating decision → which
  capability type the regime draws the line at; a big-lab launch → the
  distribution advantage or branding read.

## Say it once

`teaser`, TL;DR, 🔮 and 🏛️ are four summaries of the same day, read one after another
before the reader reaches a single detail. Nothing in the format says what one of them may
contain that the others may not, so on a day with a dominant story all four restate its
framing and the edition reads as a stuck record. It is the most common defect in the
archive: across the ledgered editions the three worst-restating pairs of sections are all
inside that stack.

**Naming a story is free; stating a fact about it is not.** Repeat a name as often as a
reader needs to follow the thread. A given fact belongs to exactly one layer, and the
others point at it.

Give each layer the job the others cannot do:

- **`teaser`** — why the day mattered. It may name the day's stories; it carries no
  figure, roster or claim that appears below.
- **TL;DR** — what happened. Past tense, the fact and the link. Not the consequence.
- **🔮 The strategic read** — the consequence. It may name the story in its opening clause
  and must then leave the facts behind. *Test:* if deleting a thread loses a fact rather
  than a claim, it is the TL;DR again with adjectives.
- **🏛️ The Big Picture** — only what a single day cannot show. Every timeline row carries
  a date other than today; a row restating today's news is the defect itself.
- **The story's own section** — the detail, the numbers and the sources. This is where a
  fact lives by default, and what every layer above refers to.

Paraphrase is the same defect. Four sentences saying "Meta, OpenAI, Apple and xAI are
racing for the user's persistent context" in four different word orders is one fact told
four times, and the reader feels it exactly as they feel a repeated phrase.

`pnpm run doctor` measures the literal half — a distinctive phrase reaching three layers,
two of them summary layers — and names the phrase and the layers. It cannot see
paraphrase; that one is yours.

## Output format

Write these sections, in order. Match the voice of the previous bulletins (like
`bulletins/ai-morning-bulletin-2026-07-08.md`):

1. **Header** (see below) — the masthead line + the day's themed quote block. No
   `Sources this edition:` line.
2. **TL;DR — the 60-second version:** **at most 5 bullets of about 20 words each**, the
   highest-signal items, one plain sentence apiece: who did what, and the one number that
   makes it news. No bold, because at twenty words the whole bullet is the lead-in. This
   is the skim layer, and it is the part the reader finishes: over November and December
   2026 it ran a median of 8 bullets of 29 words, 305 of 331 bullets were over 20 words,
   and the reader read it and stopped. Everything a bullet drops (the second figure, the
   roster, the qualifier) belongs in the story's section below, which is where a fact lives
   anyway. Every bullet carries **exactly one link**, on the story's name (see Linking
   rules). **Delta-first:** a story from a previous edition appears here only when
   ESCALATING. Five is a cap, not a quota; a slow day has fewer. `doctor` errors on a
   sixth bullet or a bullet over 25 words and warns over 20 or on a bracketed source.
3. **🔮 The strategic read** — the section header is exactly `## 🔮 The strategic read`,
   with **no subtitle** (no "— three threads to hold in your head", no trailing count). 2-3
   numbered threads (Layer 1).
4. **🚨 Breaking today** *(only if same-day news warrants)* — a dedicated section for the
   freshest development.
5. **🏛️ The Big Picture:** the dominant narrative of the week, with timeline + synthesis +
   a `💡` take.
6. **🧠 Models on the move:** a markdown table (Model / Maker / Status / Source), then
   short prose for the items needing color, with `💡` takes where earned.
7. **🎨 Big-lab launch** *(only if a top-tier lab shipped something major this window)* —
   e.g. Meta/Google/OpenAI/Anthropic product launch.
8. **💻 AI & Coding:** today's coding news first, then the rest. Include `💡` takes on the
   highest-leverage items (e.g. a model→coding-surface read).
9. **🚀 New apps & services:** the standout launch gets a paragraph; smaller ones get
   one-line bullets.
10. **🔗 Finds:** 3-6 one-line bullets — a blog post worth reading, a repo or tool worth
    trying, each new to this bulletin. The section header is exactly `## 🔗 Finds`. See
    **Finds**.
11. **🔁 Still developing:** one-line bullets for CARRYOVER stories — the ongoing-story
    ledger a reader can track day to day. **At most six**, and nothing on its third
    consecutive carryover; see **Retiring a carryover**. Drop the section when empty.
12. **👀 What to watch this week:** 4-5 numbered items — imminent launches, cliffs,
    expected follow-ons.
13. **📰 Notable context & opinion:** 3-5 bullets of analysis pieces / Tell HN / research.
14. **Footer:** **none.** Do **not** emit a `*Compiled …*` block — no compile date, no
    source list, no "scheduled, unattended run" / "want it daily?" reminder, no trailing
    `---` divider to introduce one. The bulletin ends on its last content section. The
    **only** permitted footer line is the one-line HN-only note **when web search was
    unavailable this edition**; otherwise emit nothing.

Drop any section that has no content this run (e.g. no big-lab launch). Keep tables tight.
Use emoji section markers consistently so the eye can navigate.

**The em dash is not the only connector.** The archive runs at roughly 2.8 per hundred
words and every edition is near that, so this is a habit rather than a bad day. Two rules,
both mechanical:

- **A dash pair is a parenthesis, and parentheses do not chain.** One pair, or one solo
  dash, per bullet. After a second dash a reader cannot tell whether the aside closed or a
  new one opened, and a third clause welded on is a sentence that never resolves. The
  third clause is a new sentence, or a comma, or it was not needed.
- **No dash before a link.** Write `… faster third-party runners ([Linear](https://…)).`
  The parenthesis already separates the attribution; the dash in front of it is
  decoration. The same edition writes it both ways — 8 with the dash and 12 without on
  2026-09-22 — so this is a consistency rule, not a taste one.

`doctor` counts both and reports them as `em-dash`.

**Say what it is.** "The halt is the breach saga reaching the pipeline, not the press
cycle." "Not just a price cut but a signal." "It isn't a pause; it's a halt." Style guides
call this *negative parallelism*: deny a reading nobody offered, then assert the real one.
It sounds like insight and costs nothing, which is why a model reaches for it, and a reader
who has seen it three times in one edition hears a machine. The archive runs at a median of
3 per edition in the prose. What makes it feel constant is where it sits: 68 of 494 Insider
take labels, and 118 contrasts across 84 editions' headlines, bold lead-ins and header
quotes. The fix is almost always to delete the denied half:

- *"the halt is the breach saga reaching the pipeline, not the press cycle"* → "the breach
  saga has reached the training pipeline".
- *"It is not a memo. It is a waiver."* → "It is a waiver."
- *"these were remarks, not a rule"*, the scope hedge. It is often needed, but it reads
  better as a status: "these were remarks; no rule or enforcement followed".

Deny X only when someone named claimed X, and name them. Reporting a contrast someone else
drew ("the FTC chair said developers, not agents, bear responsibility") is news, not the
device. `doctor` warns past two in the prose and past one in the headline-sized lines, and
reports both as `antithesis`.

**No link leakage.** The bulletin body and footer must **never** contain `[[doc:...]]`
wikilinks, internal document paths, vault paths, or task/spec references. Those are an
internal concern; the bulletin is public-facing output and must read as self-contained.
Cross-references between *bulletin items* are fine (e.g. "see the 🔮 thread"), but never
link out to internal documents.

## Finds

**The one section that is not news.** Everything else in the edition asks *what happened*;
🔗 Finds asks *what is worth a reader's evening*: a blog post that explains something well,
a repo or tool someone would actually install. A find does not need to be from today, only
new to this bulletin. The site collects every edition's finds into one running list at
`/finds/`, which is why each one must still make sense out of the day's context.

It exists because the good ones were already turning up and getting lost. Each of the 14
editions to 2026-10-09 linked 0-4 GitHub repos and a handful of posts, all of them
incidental to a news item, and nothing marked any of them as worth the reader's time.

**Where they come from.** Show HN (`hackernews_top({ list: "show" })`, or
`hackernews_search` with `tags: ["show_hn"]`), the blog posts on the front page, and the
repos and write-ups HN threads point at. A story's artifact can be a find when the thing
itself outlasts the news — the essay, not the controversy about it.

**What makes one new.** Three rules, and doctor checks each:

- **Not in 🚀 New apps & services.** That section is the day's launches; a find is not a
  second mention of one. Pick something else, or leave it to the launch section.
- **Not a previous find.** Before choosing, `grep` `bulletins/` for the URL and for the
  `id` you are about to use. A thing is a find once.
- **Except a major new release.** When something that was a find ships a genuinely new
  version (a 2.0, a rewrite, a successor), it may return once for that version: reuse the
  earlier `id` and set `release` to the version. A point release or a changelog entry is
  not one.

**Ideally not linked anywhere in an earlier edition either.** A repo that was the source of
a news item last week is not a discovery today. doctor warns rather than fails here, because
a passing link in a story about something else is not the same as having been recommended.

**Format.** One bullet each:
`- **<title>** (<kind>): <one line on what it is and why it is worth the time> ([<source>](<url>)).`
The link is the thing itself — the post, the repo, the tool's site — never an HN item. The
line is a recommendation, so say what a reader gets out of it; it is not a `💡` take and
needs none.

**Filing.** `/finds/` is a directory a reader filters by shelf and by subject, so each find
also takes a `category` and 1-4 `tags` in frontmatter (see **`finds` — the link list**). The
end of `pnpm run ledger`'s output lists the categories and every tag already in use. File a
find where a reader would look for it first; tag what it is about, reusing a listed tag
wherever one fits, because a tag one find carries filters nothing.

## Header

The document must start with:

```
# ☀️ AI Morning Bulletin — <Weekday>, <YYYY-MM-DD>

> *<the day's quote — see "The header quote" below>*
```

There is **no** `Sources this edition:` line and **no** static "no-fluff, high-signal"
tagline — both are removed.

### The header quote

A single quote block under the masthead that captures **this edition's dominant theme** —
the same story/thread as the `headline`. Generate it **fresh every run**. Two forms, in
priority order; pick exactly one:

1. **Sourced quote (preferred).** A short line quoted **verbatim** from today's reporting
   (an exec, researcher, official, or notable commentator that appears in a tool result),
   when one genuinely captures the theme and can be safely attributed. Quote in italics;
   attribution on its own line with an **inline link** to the source:

   ```
   > *"<verbatim quote, ≤ ~20 words>"*
   >
   > — <Name>, [<Outlet>](https://…)
   ```

   Use only words copied **verbatim** from a tool result, with a URL copied **verbatim**
   from that same result. **Never fabricate, paraphrase-then-quote, or guess an attribution
   or link.** If you cannot source *both* the exact words and the URL, do not use this form
   — fall back to the epigraph.

2. **Editorial epigraph (fallback).** When no safe sourced quote fits, write one original
   sentence in the bulletin's **own voice** distilling the day's dominant theme — evocative
   and specific to today's findings, never a generic tagline. No attribution:

   ```
   > *<one sharp sentence — the day's theme, in the bulletin's voice>*
   ```

## The frontmatter contract

Nine fields carry meaning, and each has exactly one consumer — plus `type: note`, which is
vault taxonomy that the site's import strips. That one-consumer rule is what the old
version broke: `description` was asked to be a public summary *and* the machine-readable
memory the next morning reads, the machine won because it was the reader with a spec, and
the result — a median of 700 characters of semicolon-separated inventory, 1125 at its
longest — was rendered verbatim as the front page's standfirst.

Write every field on every run, including re-runs via `document_update`. A field that goes
missing or `null` is a defect.

```yaml
title: "AI Morning Bulletin — 2026-09-18"
headline: Labs Race to Own the Workflow as the Safety Coalition Fractures
teaser: >-
  Anthropic folded Cowork into Claude on the same morning OpenAI opened a legal vertical,
  turning a week of model launches into a fight over whose workflow a professional lives
  inside rather than whose model scores best. Underneath, the voluntary safety pact lost
  its third signatory in a month, with no replacement named and no regulator willing to say
  what happens if the last one leaves.
description: >-
  Anthropic merges Cowork into Claude, OpenAI launches Astra for Law, and a third lab
  exits the safety coalition.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["anthropic", "openai", "coding-agents", "regulation"]
coverage:
  - id: anthropic-cowork-claude
    title: Anthropic folds Cowork into Claude
    line: Anthropic merged Cowork into Claude with Docs, Slides and Design, competing directly with Microsoft 365.
    url: https://www.anthropic.com/news/...
    status: new
  - id: openai-astra-law
    title: OpenAI's Astra for Law
    line: OpenAI launched Astra for Law with a dedicated US legal search index.
    url: https://openai.com/index/...
    status: new
  - id: safety-coalition-exits
    title: Labs leave the voluntary safety coalition
    line: A third lab left the voluntary safety coalition, the second exit this month.
    url: https://www.reuters.com/...
    status: escalating
  - id: huawei-peerium
    line: Huawei's million-processor Peerium architecture drew further analysis; no new specifications.
    url: https://www.huawei.com/...
    status: carryover
cards:
  - story: anthropic-cowork-claude
    kind: launch
    headline: Anthropic folds Cowork into Claude with Docs, Slides and Design
    why: Claude now competes for the hours a professional spends in Microsoft 365.
    analysis: >-
      <60–120 words: what the edition makes of this story, the strategic read's argument for it>
  - story: openai-astra-law
    kind: launch
    headline: OpenAI opens a legal vertical with its own US case-law index
    why: OpenAI's first product built for one profession puts it in competition with the legal tools it supplies.
  - story: safety-coalition-exits
    kind: policy
    headline: A third lab leaves the voluntary safety coalition in a month
    why: No replacement signatory is named, and no regulator says what happens if the pact empties.
finds:
  - id: whistle-speech-to-text
    kind: repo
    title: Whistle
    line: A 16.9 MB speech-to-text model that runs on a laptop CPU, with the training recipe in the README.
    url: https://github.com/...
    category: local
    tags: [speech, training]
```

The last entry is the one to copy: `huawei-peerium` got a single 🔁 Still developing
bullet, not a section, and it is in the ledger anyway. A carryover the page prints is a
story this edition covered. One it does not print is not in the ledger at all; the story
index keeps it.

### `title` — the archive's spine

**Exactly** `AI Morning Bulletin — YYYY-MM-DD`, never an editorial title. The date format is
what orders the archive. The editorial line goes in `headline` and nowhere else.

### `headline` — the public post title

One line, title case, no date, no "AI Morning Bulletin" prefix. Names the day's single most
consequential story or theme.

**When the lead story is a named thing, the headline names it**: a model, product, company,
bill or case, by the name its `coverage` title gives it. On 2026-12-17 the edition led with
Gemini Titanium and ran "Google Gates a Frontier Cyber Model as AI Attacks Force Allstate
Offline". The run had the name in its `description`, in the story's `title` and `line`, and
the previous evening's wire had carried the story by name, so a reader who saw it there
could not recognise it the next morning. "Google Gates Gemini Titanium…" costs nothing.
Measured across the 53 editions whose lead story has a title, 22 headlines named nothing in it,
among them GPT-6 Sol (2026-09-23) and Gemini 4 Carbon (2026-10-29). `doctor` warns when the
headline carries no proper name from the lead card's story title. It is a warning because
sometimes the actor alone is the headline: a theme day, or a story whose title is only its
actor. Overrule it on purpose, never by accident.

**Budget: ≤ 80 characters. Hard cap 90.** This is measured, not a matter of taste. In the
archive listing a headline sets at 22px in a 384px column, which gives:

| length | lines |
| ------ | ----- |
| 49–77 chars | 2 |
| 74–104 chars | 3 |
| 107–117 chars | 4 |

Three of the first 73 editions ran to four lines and broke the listing's rhythm; the median
was 77. Eighty keeps almost every edition at two lines without flattening the writing.

### `teaser` — the standfirst

**What the front page and the archive print under the headline.** Two or three sentences,
written for a person: the day's story in plain prose, not an inventory. No semicolon lists,
no parenthetical outlet attributions, no HN metadata.

Think **executive summary**, not caption — a reader who reads only this should be able to
say what happened today and why it matters.

**Budget: 320–390 characters.** Measured, like `headline`'s. Two surfaces print it and both
clamp. The front page prints the newest edition's as a hero standfirst — five lines, 18px,
in a 68-character measure — and ~390 is what fills those five lines without the clamp
dropping words.

The ceiling was 420 for one edition and that was arithmetic, not measurement: `ch` is the
width of a zero, and prose in this face sets narrower, so the 68ch column takes about 77
characters to the line. Five lines is ~385, which the 2026-09-20 edition hit exactly — 139
pixels of text in a 139-pixel box, one word from being trimmed. Past ~390 the clamp starts
eating the last sentence, and the sentence it eats is the one that said why it mattered.

The listing rows print every edition's at **two** lines and trim the rest, which is the
constraint that decides how to write it: **front-load.** The opening sentence has to stand
alone, because for all but one morning of an edition's life it is the only part shown. What
the extra length buys is the hero on the day the edition leads — not a longer listing row.

The test: read it aloud. If it sounds like a list of everything that happened, it is a
`coverage` ledger wearing a standfirst's clothes — rewrite it.

### `description` — the meta line

**What search engines and social cards show, and nothing else.** One sentence, **≤ 155
characters**, because that is where Google truncates. It may be a tightened `teaser`; it may
not be a paragraph.

### `tags` — the vault's taxonomy

Exactly the four base tags: `["ai", "bulletin", "news", "morning-briefing"]`. They are what
makes the document store filterable. They are **not** public — every edition carries all
four, so they distinguish none of them, and the site does not render them.

### `topics` — the public tags

2-5 topical tags for this edition's dominant stories: actors, models, themes (`openai`,
`anthropic`, `open-weights`, `pricing`, `china`, `regulation`, `coding-agents`). Lowercase
kebab-case. **These are rendered on the bulletin page.**

**Reuse topics from the recent editions you read** whenever the topic recurs. Invent a new
one only for a genuinely new topic, never a synonym of an existing one — a tag that appears
once is noise, and the value is entirely in matching across days.

### `coverage` — what this edition covered

The structured record of what this edition actually covered. Every edition's ledger
together is the bulletin's memory: `pnpm run ledger` folds them into the story index that
tomorrow's NEW/ESCALATING/CARRYOVER classification reads.

**8-12 entries for the stories that got real treatment** — roughly the TL;DR set plus
anything with its own section — **plus one entry for every carryover id the edition prints
anywhere else**, which do not count against the 8-12. A story named in 🔁 Still developing
or in a "(carryover)" row of the models table is a story this edition covered; leaving it
out of the ledger is what breaks the serial.

That is not hypothetical. The 2026-09-20 edition filled the ledger to 12 with its new and
escalating stories, then carried `california-ai-kill-switch-order` as a Still-developing
bullet and the GPT-6 Astra cipher dispute as a models-table row with neither id in
`coverage`. Tomorrow those two read as NEW and get re-explained from the top — the exact
failure this field exists to prevent, caused by the cap rather than by inattention.

**And nothing else. Do not copy yesterday's ledger forward.** A story this edition did not
print is not in its `coverage`; the index remembers it from the editions that did. From
2026-10-05 to 2026-11-03 the rule was the opposite, every ledger carrying every story ever
covered so that tomorrow could still find the id, and the copy grew by about ten entries a
day. Past about 280 the run began retyping carried URLs a character off (1, 1, 3 and 5 a
day, each a dead link); at 323, on 2026-11-02, it ran out of context before writing
anything; at 333, on 2026-11-03, it stopped 61 entries short. The memory is now derived,
because a list copied by hand every morning only gets longer. `doctor` warns when a
ledger passes 24 entries.

**A carryover's `url` is copied from the index output, character for character, never
retyped from memory.** Change one only when the story has a new primary source this run's
tools returned. You cannot see a swapped hex digit, so trust `doctor` here, not your own
reading: on 2026-11-01 the run compared seven mangled URLs by eye, called them
"byte-identical" and shipped them. `doctor` reports a URL a character or two off the last
ledger that held the id as a `drift` error and names the value to restore. Patch it in,
copied, in the ledger and anywhere the body prints the same link. A drift error is never a
quirk.

| key | meaning |
| --- | ------- |
| `id` | Stable kebab-case slug for the *story*, not the article — `openai-astra-law`, not `openai-launches-astra-for-law-today`. **Reuse the id the index holds** when continuing a story; that match is the whole mechanism. |
| `title` | The story's short, stable name, **≤ 60 characters, hard cap 80**. Required on `new` and `escalating`, optional on `carryover`. See below. |
| `line` | One factual sentence. No opinion, no hedging prose, no links, no engagement counts (Sourcing rule 8). |
| `url` | The primary source, copied verbatim from a tool result: the artifact, not its HN item. |
| `status` | `new`, `escalating`, or `carryover` — as classified for *this* edition. |

Ids are the part to get right. `anthropic-cowork-claude` covered today and continued next
week must carry the same id both times, or the serial silently restarts.

**`title` names the story, not the day.** It is what the story's page leads with, what
`/stories/` lists it under and what the story index prints beside the id, so it has to stay
true for as long as the story runs: "GitHub retires models from Copilot", not "GitHub
confirms Nov 16 retirements". No date, no figure that will change, no link, no engagement
count. It is not the card's `headline` either: the card says what happened today, the title
says which story it happened to, and both appear on the story's page.

- **Reuse the title the index prints**, character for character. Change it only when an
  escalation changes what the story *is* (a rumour became a launch, a probe became a
  lawsuit), not because today's development is more interesting than the name.
- **A story the index shows with `title: (none yet)`** gets one the first time it is NEW or
  ESCALATING. A carryover may leave the key out; the index keeps the title it already has.

Before 2026-12-14 no edition gave a story one, so a story with no card had only its ledger
`line`, 20 to 45 words of the day's fact, as the headline of its own page. Titles for the threads that ran
before the field exist in `data/story-titles.json` and reach you through the index, so a
returning story already has its name. `doctor` errors from 2026-12-14 on a `new` or
`escalating` entry with no title and on a title over 80 characters, and warns over 60.

### `finds` — the link list

**What `/finds/` prints, and nothing else reads it.** One entry per 🔗 Finds bullet, in the
same order; see **Finds** for what earns one. The page lists every edition's finds newest
first, so `title` and `line` are read with no edition around them: say what the thing is,
not how it relates to today's news.

| key | meaning |
| --- | ------- |
| `id` | Stable kebab-case slug for the *thing*, not today's mention of it: `whistle-speech-to-text`. A returning find reuses its earlier id. |
| `kind` | `post` (something to read), `repo` (source code to clone) or `tool` (a product or site to use). |
| `title` | The thing's own name, as its author writes it. |
| `line` | The bullet's sentence: what it is and why it is worth the time. No links, no engagement counts. |
| `url` | The thing itself, copied verbatim from a tool result, and the same URL the bullet links. Never an HN item. |
| `release` | **Only on a returning find**: the major version that earned the return, e.g. `"2.0"`. Absent on a first appearance. |
| `category` | The one shelf it sits on: `agents` (harnesses, memory, orchestration, MCP servers), `local` (models on your own hardware, phone, browser or microcontroller), `inference` (serving engines, kernels, gateways, GPUs), `research` (papers, open weights, benchmarks, experiments), `math` (formal verification, Lean, AI doing mathematics), `security`, `learn` (courses, primers, interactive explainers), `essays` (arguments and practitioners' accounts) or `apps` (things to install and use). |
| `tags` | 1-4 kebab-case subjects, the cross-filing a category cannot do: `[mcp, rust]`. Reuse the tags `pnpm run ledger` prints; coin one only for a subject none of them names. |

`category` and `tags` are what `/finds/` filters on, and the page's only reader of them.
There is no separate "why look" field: `line` is that sentence already. `doctor` errors from
2026-12-15 on a missing or unknown `category`, on missing tags, more than four, a tag that
is not kebab-case and a repeated tag, and warns on a tag no find has used before. Finds
published before then are filed in `data/find-facets.json`, written once, because a
published edition is never edited.

### `cards` — the deck

**What the card surface prints, and nothing else reads it.** The deck leads the edition's
page and, for the newest edition, the front page: a card per top story, then a finds card
built from `finds`, each opening into the detail (Plan 011, concept A). `cards` holds the
story cards, **at most ten, in deck order, the lead first.** The TL;DR's stories come first,
in the TL;DR's order, so on a day the TL;DR runs to five they are the first five cards; the
rest are the day's next new or escalating stories, by consequence. A carryover still gets no
card, and nor does a story that yesterday's wire made a card and that has no new fact since
(see **Yesterday's wire comes last**).

**Ten is a ceiling, not a quota.** It was six through the 2026-12-15 edition, and the December editions
moved 8 to 11 new or escalating stories a day while the deck showed at most six of them, so
stories with a section and a story page of their own had no way in from the deck. A slow
day writes fewer. A card that only restates a minor 📰 item makes the deck worse: each card
past the fifth must be a story a reader would want to open, not one that fills a slot.

This field ships ahead of the surface that renders it, on purpose: the surface is designed
against real editions, so the run starts writing them first. Until it ships, `doctor` is
the field's only reader, and a page that never prints a card shows no hole.

| key | meaning |
| --- | ------- |
| `story` | The `id` of this edition's `coverage` entry the card opens into. The card's link and its NEW / ESCALATING chip come from that entry, so they are never written twice. A `carryover` story gets no card: it is a 🔁 line, not today's news. |
| `kind` | One of `launch` (a model, product or feature shipped), `coding` (coding tools and agents), `research` (a paper, benchmark or measured finding), `policy` (law, regulation, a government act), `business` (money, deals, people, lawsuits) or `security` (an incident, a vulnerability, a misuse). The card's kicker. Pick the one a reader would file it under, not every one that applies. |
| `headline` | What happened, as a headline: the actor and the act, present tense, sentence case. **≤ 75 characters, hard cap 90:** a phone card sets it at three lines. When the story is a named thing, the headline names it, as the edition `headline` does: "Google gates Gemini Titanium behind approved partners", not 2026-12-17's "Google gates a frontier cyber model behind approved partners". `doctor` warns when it carries no proper name from the story's `title`. |
| `why` | **Why it matters**: what it changes, for whom, or what it starts. The one line of the strategic read this story earns. **≤ 20 words, hard cap 25.** |
| `analysis` | **What it means**, for the story's own page: the edition's reading of this story, the argument the 🔮 strategic read and 🏛️ synthesis make about it. **60–120 words, hard cap 150**, one paragraph of plain prose. |

`headline` and `why` are two layers with two jobs, and **Say it once** holds between them:
a `why` that restates the headline with a number added is the TL;DR again. Neither carries
a link, a source name in brackets or an engagement count; the link is the story's. Both are
claims, held to the same hedges as the section the story sits in: a `why` built on
"reportedly" keeps the "reportedly".

**`analysis` is the one layer the story page cannot find for itself.** A card opens
`/stories/<id>/`, which already prints the edition's own report of the story: every passage
of the body that cites the story's `coverage` URL, which is its section, its Big Picture
bullet or its 📰 item, each with the insider take under it. The strategic read and the Big
Picture synthesis cite no link, so the page never finds them, and on 2026-12-14 that left
the lead story with about 50 of the edition's 400 words on it. So `analysis` says what the
edition thinks the story means: where it leads, what it connects to in the archive, what
would change the picture. It does **not** retell the facts or the insider take, which sit
right under it on the page; an `analysis` that does is the section twice. It is prose, not a
second `why`: under 60 words it is a `why` with padding. It holds to the hedges of the
section it draws on, carries no link, no source name in brackets, no bold, and no
engagement count, and it is written for one card at a time, so it names its subject rather
than saying "the story". The 🔮 strategic read stays in the body as it is.

`doctor` errors from 2026-12-13 on a missing `cards`, an eleventh card, an unknown `kind`, a
`story` that is not in this edition's `coverage` or is a `carryover`, a duplicate story, a
link, and a `headline` or `why` over its cap; from 2026-12-15 on a card with no `analysis`,
or one over 150 words or carrying a link. It warns over the budgets, an `analysis` under 60
words, under three cards, and when a TL;DR bullet links a story that has no card.

### What the site does with a missing field

The 73 editions written before this contract have no `teaser`, no `topics` and no
`coverage`, nothing before 2026-10-10 has `finds` — `/finds/` simply starts there — no
find before 2026-12-15 has a `category` or `tags`, where `/finds/` reads `data/find-facets.json`, and
nothing before 2026-12-13 has `cards`, where the card surface falls back to the TL;DR, no
card before 2026-12-15 has an `analysis`, where a story page prints the edition's report
alone, and
no `coverage` entry before 2026-12-14 has a `title`, where a story page falls back to the
backfill in `data/story-titles.json` and then to the ledger `line`. The site degrades rather than breaking: it falls back to `description` where a
`teaser` is missing, and to `tags` minus the four base tags where `topics` is missing. Those
editions will keep showing their long descriptions until they are backfilled, which is a
separate job and not this task's.

**Do not backfill from this task.** It writes today's edition and never modifies a previous
one.

## Procedure

1. **Get the date.** Read today's date from the session's current-date context, not from
   `date` — the approval policy does not allow it, and the context already has it. That is
   the `YYYY-MM-DD` for the filename and the header.
2. **Gather HN and the feeds.** Run the HN searches (top + models + coding + apps) **in
   parallel**, and `pnpm run feeds` in the same batch. Use a ~7-day `created_at_i` window for
   HN; the feeds default to the last 24 hours. The research tools need no enabling — see
   **Approval / unattended execution**. A feed item worth covering joins the candidates
   from HN, and step 5 finds its primary source if the feed line is not one (see
   **Feeds are a lead list**).
3. **Dig deeper into the biggest items.** For the 3-5 highest-signal items, fetch
   `hackernews_thread` (depth 1, ~10-12 comments) to extract nuance and the sharpest takes.
4. **Mine the threads → derive queries.** Scan those threads' comments for
   adjacent/predictive themes that are not yet standalone HN stories — other actors
   (countries, labs), counter-moves, "X is coming," regulatory follow-ons. Derive 2-4
   web-search queries from those themes, phrased **broadly around the theme**. (Worked
   example: the Mythos/GPT-5.6 threads were full of "Chinese models" chatter → a derived
   query like "China AI model restrictions" caught the July 7 Reuters scoop "China weighs
   curbs on overseas access to its advanced AI models," which had **zero** HN story hits.)
5. **Web sweep — fixed topics, beats + derived queries.** Run `web_search` in parallel, in
   one batch, for: today/yesterday's AI news, coding-tool updates, new app launches, **one
   query for each of the five beats** (China, Europe, money, compute, policy elsewhere; see
   **Beats cover what the feeds cannot**), **the derived queries from step 4, and the feed
   items from step 2 that need a primary source or a second one**. If web_search fails,
   note it and proceed HN-only.
   Collect **finds** as you go: `hackernews_top({ list: "show" })` and the posts and repos
   the threads point at (see **Finds**).
6. **Read the example + the story index.** `fs_read` on
   `bulletins/ai-morning-bulletin-2026-07-08.md` to calibrate structure, voice and
   commentary style (the style canon — do not restyle against newer editions). Then run
   `pnpm run ledger -- --before=YYYY-MM-DD` with today's date, read yesterday's edition for
   what the page said, and classify every candidate story NEW / ESCALATING / CARRYOVER by
   matching `id` (see Continuity). Yesterday's own ledger is already in the index; an
   edition from before 2026-11-04 carries some 300 lines of it that you need not read.

   Every edition has two forms and they are not equivalent. Prefer the source,
   `bulletins/ai-morning-bulletin-<date>.md`, which is what was actually written. The
   compiled `content/<date>.mdx` beside it has the prose escaped for MDX (`<` reads as
   `&lt;`) and the wayfinding emoji stripped from headings; read it only if a source is
   somehow missing.

   Read either form for **what was covered**, never for **how to write.** The reference
   edition is the only style input, which is the whole reason a frozen copy of it sits in
   `bulletins/`. Yesterday's source being readable prose now makes that easier to forget,
   not less true: style calibrated against yesterday drifts a little every morning, and a
   month of little drifts is a different publication.
7. **Synthesize.** Identify the 2-3 cross-story threads for the strategic read; identify
   the ~4-7 items that earn a `💡` take.
8. **Draft.** Write all sections per the output format. Attribute every claim; link every
   story per the Linking rules; mark all analysis as `💡` or in the 🔮 section.
9. **Verify what only you can.** `pnpm run doctor` counts the countable, so do not spend
   attention here on lengths, key names or link tallies — spend it on the things a script
   cannot see:
   - Are model names, prices and dates sourced? Is every opinion inside a marked block,
     and is no analysis blended into news prose?
   - Is the header a **single themed quote block** — and if sourced, are the words and the
     link both verbatim from the same result?
   - Is every CARRYOVER genuinely degraded to a line, rather than re-explained?
   - **Take the lead story and read only its mentions, in order.** Does each one add a
     fact the last did not, or is it the same frame in new word order? See **Say it
     once** — doctor catches the repeated phrase, never the paraphrase.
   - Does the `teaser` read as prose a person would say out loud, and does its opening
     sentence stand alone? The listing shows only that sentence.
   - Does the `headline` describe the story the edition actually leads with?
   - **Does each headline name the thing it is about?** The edition's and every card's.
     Doctor warns when a headline carries no proper name from its story's `title`; it cannot
     tell a withheld name ("a frontier cyber model" for Gemini Titanium) from a headline
     where the actor alone is right. Name it, or keep the warning on purpose.
   - **Every "X, not Y" in a summary layer:** does the section with the detail say not-Y?
     2026-09-23's TL;DR had the frontier getting "cheaper, not smarter" above a body
     reporting Opus 5.5 at Fable 5.1's level.
   - **Every TL;DR bullet against its section.** Doctor counts the twenty words, not what
     was cut to reach them. A bullet that dropped "reportedly", "in a preview" or "per a
     leaked memo" now states as fact what the section below only alleges.
   - **Every title against the index.** Does each `title` repeat the one `pnpm run ledger`
     printed for that id? A changed one needs an escalation that changed what the story is.
     A new one names the story, not today's development, and would still be true in a
     month.
   - **Every card against its story.** Does each `headline` describe what the section
     says happened, and does each `why` say what it changes rather than repeat the
     headline with a figure? A `why` is the most compressed claim in the edition and the
     likeliest to drop a qualifier. Does each `analysis` argue what the story means rather
     than retell its section or its insider take, and does it keep their hedges? And does
     every card past the TL;DR's stories earn its place? Doctor counts to ten; it cannot
     tell a story a reader would open from a minor item that fills a slot. Cut the latter.
   - **Every find is new.** `grep` `bulletins/` for each find's URL and `id`. A hit in an
     earlier `finds:` list means pick another, unless this is a major new release (then
     reuse the id and set `release`); a hit anywhere else in an earlier edition is worth
     reconsidering. And none of them may be in today's 🚀 New apps & services. Each has a
     `category` and tags from the ledger's list unless no listed tag names its subject.
   - **Ledger completeness:** does every id this edition prints — including every 🔁 Still
     developing bullet and every "(carryover)" table row — appear in `coverage`? Those
     entries sit *above* the 8-12, so there is never a reason to drop one. And the reverse:
     a story the page does not print has no entry.
10. **Write.** `fs_write` to `bulletins/ai-morning-bulletin-YYYY-MM-DD.md` — that exact
    relative path — with the full frontmatter contract.
11. **Check it.** `pnpm run doctor -- --only=YYYY-MM-DD`. It measures every budget, reads
    the ledger against the editions before it, and checks that every URL in the edition
    appears verbatim in this session's transcript — so a citation you did not get from a
    tool result is caught here rather than by a reader. **Errors fail the run; fix them.**
    Warnings are editorial: read each one and decide, do not reflexively silence it.

    This step exists because the checklist above used to carry the countable rules too,
    and a model grading its own homework in the context that wrote it passes itself. The
    2026-09-20 edition certified "12 entries with stable ids carried over" while printing
    two carryover stories whose ids never reached the ledger.
12. **Compile it.** `pnpm run import -- --only=YYYY-MM-DD`. This is the step that turns the
    file you just wrote into the page the site serves, and it is where a malformed edition
    announces itself: a missing frontmatter block fails outright.
13. **Prove it renders.** `pnpm run build`. The prose you wrote goes through an MDX
    compiler, and a bare `<` or `{` that the import's escape did not catch fails the build
    naming the line. A green build is the difference between an edition that is published
    tomorrow morning and one that breaks the deploy.

    If either step fails: **fix your own file and run them again.** The fault is in
    `bulletins/…md`, which you own; it is not in `scripts/`, `content/`, the theme or the
    config, none of which you may edit. Three attempts, then stop and report the error
    verbatim — a run that leaves a broken edition behind is worse than one that leaves none.

## Post-run

- Do **not** modify previous bulletins or this task document.
- A second run, `tasks/proofread-ai-morning-bulletin.md`, reads the edition cold after you
  and logs what it corrects in `reviews/`. That is not a reason to check less: everything
  it finds is a defect that reached it.
- Do **not** commit, push, or touch anything outside `bulletins/` and the `content/` files
  the import regenerates. The run ends with a dirty working tree on purpose: a human reads
  the edition before it becomes a deploy.
- **Report** in the final summary: the filename written, whether the import and the build
  passed, the beat behind each story only a beat raised, and anything you wanted to do and
  were refused.
- If web_search was down, the bottom-of-bulletin note already covers it; no extra action.
- If a genuinely huge story broke too late to fully source, include it in **👀 What to
  watch** rather than overclaiming in the body.

## Notes

- **Voice:** confident, synthesized, "why it matters" — not a link dump. The reader should
  finish feeling *ahead* of the news, not just scrolled-at.
- **Length:** as long as the news warrants; favor cutting filler over padding.
- **Consistency:** the section markers, the 🔮/💡 convention, and the TL;DR-first shape are
  the product. Keep them stable across runs so the reader's eye learns the layout.
