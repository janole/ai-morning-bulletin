# How the bulletin task is designed

`tasks/update-ai-morning-bulletin.md` is the longest file in this repository and the only
one no human reads end to end. This explains what kind of document it is and how to change
it. It deliberately does **not** restate its rules: each rule carries its own reason inline,
next to the rule, because a reason kept in another file is a reason the next reader
deletes.

## It is a contract, not a prompt

A prompt asks for a good result. This file specifies one, and two other things depend on
the specification holding:

- **The site.** Its *frontmatter contract* section is the agreement between the generator
  and the pages that render the output. A new field and the surface that renders it land in
  one commit, or the site ships a page with a hole in it.
- **Tomorrow's run.** `coverage` is not documentation of what was covered; it is the input
  the next morning classifies against. An id written carelessly today is a story that
  silently restarts as NEW tomorrow.

So a change here is a schema change with two consumers, not an edit to some wording.

## Where it came from, and why that matters

The account of its origin is the author's: one bulletin was written by hand-prompting a
model until the result was good, and then the *same* model was asked to write a prompt that
would reproduce it. Everything since is patches on that.

The session is gone — no local store holds anything about the bulletin before
2026-07-08, and the earliest reference is a passing one. The first eleven commits of the
file in this repo begin after it had already moved here from the notes store it was written
in. There is no earlier record to consult.

Two consequences are live today:

- **The first edition is still the style canon.** `bulletins/ai-morning-bulletin-2026-07-08.md`
  is frozen and the task points the generator at it for voice and structure. The style of
  every edition since is anchored to one hand-made example rather than to a style guide.
  That is a feature — a worked example says more about voice than any list of adjectives —
  but it means the canon is *evidence*, not law. Do not edit it to match a new rule.
- **Some rules are over-fitted to that example**, because they were induced from it. The
  archive is now the better evidence base: seventy-odd editions, all machine-written, all
  measurable. Prefer it.

## How a rule earns its place

Every rule added since the file came into this repo followed the same five steps, and a new
one should too:

1. **A reader notices a defect in a published edition.** Not a hypothetical — something that
   made the morning worse.
2. **Measure it across the archive.** Nearly every "this feels wrong" is either chronic or
   was one bad day. The two want different fixes, and a throwaway script over `bulletins/`
   settles it in minutes. The teaser budget, the carryover retirement rule and the say-it-once
   rule were each written against numbers, and each turned out to be a format defect the
   generator was faithfully obeying rather than a writing failure.
3. **Write the prose rule**, with the measurement that justified it kept beside it. The
   number is the part that stops a future reader from "tidying up" the rule.
4. **Make `pnpm run doctor` measure whatever half of it is countable.** A rule only the
   model checks is a rule the model grades itself on, in the context that just broke it.
5. **Leave the other half in step 9 explicitly.** Say outright what doctor cannot see, so
   the run spends its attention there instead of re-counting characters.

The split in steps 4 and 5 is the load-bearing one. Step 9 used to carry the countable rules
too; a run would assert it had checked them and be wrong. Errors from doctor fail a run;
warnings are editorial and are meant to be read and overruled, not silenced.

## Where a rule goes

| It is… | It belongs in… |
| --- | --- |
| something the edition must say or not say | the task, as prose with its measurement |
| countable in a finished edition | `scripts/doctor.mjs`, with a test |
| a fact about the build or the repo that costs time to rediscover | **Known traps** in `AGENTS.md` |
| a field the pages render | the *frontmatter contract*, plus the surface, in one commit |
| an idea decided against for now | a doc in `docs/`, with what would trigger picking it up |

## One consumer per thing

The same doctrine now appears at two levels, and both arrived by breaking it first:

- **Each frontmatter field has exactly one consumer.** `description` was originally both the
  public standfirst and the machine-readable memory the next run reads. The machine won, and
  73 editions carry a median of 700 characters of semicolon-separated inventory where a
  standfirst should be. `teaser` exists because of that.
- **Each fact has exactly one layer.** `teaser`, TL;DR, 🔮 and 🏛️ are four summaries of the
  same day read one after another, and nothing said what one may contain that the others may
  not — so a dominant story got its framing restated four times. See **Say it once**.

When adding anything, name its single consumer. If it has two, it will be written for the
machine and the reader will get the leftovers.

## Items, not only a document

From 2026-12-13 an edition also carries `cards`: the day's top stories as structured items
(a `story` id, a `kind`, a `headline`, a `why`) for the card surface Plan 011 chose over the
long page. Three decisions in it are worth keeping:

- **A card points at the ledger; it does not copy it.** Its link and its NEW / ESCALATING
  status come from the `coverage` entry named by `story`, so a card can never disagree with
  the ledger about either. That is the next section's rule applied before the fact.
- **`why` is the strategic read, cut to one line per story.** The reading audit measured
  the strategic read and the Big Picture synthesis at about 750 words a day of
  restatement. A `why` that repeats its `headline` with a figure added is the TL;DR again,
  which **Say it once** already forbids.
- **The field ships before its surface.** That breaks "a new field and the surface that
  renders it land in one commit", deliberately: the surface is to be designed against real
  editions, and an unrendered field leaves no hole on any page. Until the surface lands,
  `doctor` is its only reader. Once it lands, the surface is the field's one consumer. It
  landed the day before the first edition with cards: `app/(site)/deck.tsx`, on the
  edition's page and, for the newest edition, on the front page.
- **The deck follows the TL;DR and then goes past it.** The TL;DR's stories are the first
  cards, in its order; up to ten in all, the rest by consequence (Plan 013). The cap was six
  until 2026-12-15, and it held the deck below what the run already covered: every December
  edition to then moved 8 to 11 new or escalating stories and carded at most six. The ten is
  a ceiling `doctor` counts; whether the cards past the TL;DR earn their place is step 9's,
  because a checker cannot tell a story worth opening from a slot filled.

The TL;DR stays in the body for now. When the card surface replaces the page, whether the
TL;DR is then generated from `cards` or dropped is that surface's decision, not this one's.

## A story's depth

A card opens a story page, and from 2026-12-14 that page carries what the edition wrote about
the story, in two layers from two sources:

- **The report is found, not written.** The body is not tagged by story, but it cites its
  sources inline, and a `coverage` entry names the one link that identifies its story. So
  `scripts/story-passages.mjs` takes every passage that cites it: a `###` subsection whole,
  or a bullet or paragraph with the insider take that follows it, outside the TL;DR, 🔁, the
  finds and What to watch. Measured over the 361 beats editions reported from 2026-11-04 to
  2026-12-14, 339 find a passage, at a median of 181 words. It works back over the whole
  archive, and it asks nothing of the run.
- **The analysis is written, because it cannot be found.** The strategic read and the Big
  Picture synthesis cite no link, so no story ever finds them, and they are where the
  edition says what a story means. From 2026-12-15 each card carries an `analysis` of 60 to
  120 words: that argument, per story. Its one consumer is the story page, which prints it
  above the report. It must not retell the report, which sits right under it on the page;
  that is **Say it once** across two layers of one page rather than four of one edition.

The operator chose both over either alone: extraction alone would have left the analysis
out, and tagging alone would have given depth only to editions from 2026-12-15 on.

## A story's name

From 2026-12-14 every `coverage` entry the edition moves carries a `title`: the story's
short, stable name, for its page, `/stories/` and the story index. It exists because a story
page had nothing to lead with. A story no edition carded, which is every carryover and every
story before 2026-12-13, had only its ledger `line`, 20 to 45 words of one day's fact.

- **A title is not a card headline.** The card says what happened today and changes daily;
  the title says which story it happened to and changes only when an escalation changes what
  the story is. On a story page the latest card headline still leads, then the title, then
  the line set a size down.
- **It is state, so it lives in the index.** `storyIndex` keeps the latest title through
  entries that leave it out, and `pnpm run ledger` prints it beside the id, so the run reuses
  it by copying, not by remembering. That is the next section's rule applied before the fact.
- **The archive was not edited.** A published edition stays as it was written, because
  changing one alters a live page and breaks the recompile check. The 97 stories with more
  than one entry before the field got their titles once, in `data/story-titles.json`, and an
  edition's own title overrides them. Stories reported once before the field keep their line.

## A find's shelf

From 2026-12-15 each `finds` entry carries a `category` and 1-4 `tags`, so `/finds/` can be
a directory a reader filters rather than one long list (Plan 011). Three decisions in it:

- **One closed list, one open one.** The nine categories live in `scripts/find-facets.mjs`
  and `doctor` refuses any other, because a shelf nobody else stands on is not a filter.
  Tags stay open, since subjects arrive faster than a list can be edited, but `pnpm run
  ledger` prints every tag in use with its count and `doctor` warns on a new one: a tag
  carried by one find filters nothing, and most new tags are synonyms of old ones.
- **No "why look" field.** The plan asked for one; `line` already is that sentence by
  contract, and a second would be **Say it once** broken inside one find.
- **The archive was not edited.** The 237 finds before the field are filed in
  `data/find-facets.json`, written once by an agent pass, for the reason the story titles
  were: a published edition stays as it was written. An edition's own pair overrides it, and
  a test fails if a find before 2026-12-15 is missing from it.

## The wire

A published day can take up to two short **wire** updates, each at most
three items, in `wire/<date>.yaml` (`scripts/wire.mjs` has the format). An item is one line of
fact, and can also be a card on the front page (**Cards in the wire**, below). They are
written by `tasks/update-ai-wire.md` and published by `pnpm run wire:pipeline`
(`scripts/publish-wire.mjs`). Plan 011 chose this frequency: a morning edition, plus one or
two intraday updates.

- **A separate file, never the edition.** An update arrives hours after the edition's
  proofread. Appending it to the edition would change a published, proofread file, and
  the proofread's state, its commit pair and the recompile check all assume that file is
  finished.
- **An item is a ledger entry with a time.** It has `story`, `status`, `title`, `line` and
  `url`, and on a card the fields below. The site folds each item into its story's thread as a
  beat stamped with the time it went out. The `line` is the band's text and the timeline's.
  That is two readers for one field, as a coverage `line` already has, and it is the same
  sentence in both places.
- **It is not in the ledger of record.** `storyIndex`, which `doctor` and `pnpm run ledger`
  build from editions, does not read the wire. A story the wire broke at 18:00 can
  therefore still be the next morning's NEW card. Were the wire in the index, the morning
  would have to call it a carryover, and a carryover gets no card. Continuity comes from
  the ledger's printout instead: `pnpm run ledger` ends with the latest day's wire, so the
  morning reuses its ids and titles and can cite its URLs. `doctor:wire` checks continuity
  the other way. An `escalating` item must name a story the index or an earlier update has.
  A `new` one must not.
- **No proofread for a plain line, and no fix step.** Three sentences do not repay a second
  agent's run. A wire update is also optional: a draft that fails `doctor:wire` or the build is
  set aside rather than repaired. So for an update of plain lines `doctor:wire` is all that
  stands between the wire and the site. It checks the shape, the budgets, continuity, a new
  source on every escalation, engagement counts and every URL against the writer's transcript.
  What it cannot check is whether a `line` says what its source says. That is the price, and
  the task tells the writer it is the only reader of such a line. The trigger for checking plain
  lines too is the first one a human finds wrong. A card does get a second reader
  (**The check on a card**, below).
- **Cheap by design.** The writer is told to use about ten searches, and to write nothing
  on a quiet afternoon. Plan 009, cheaper bulletin runs, decides what a run may cost. If
  the wire turns out to cost a large share of the morning, that is the plan to revisit.
- **The feeds are in, the beats are not.** `pnpm run feeds` is one bash call that spends
  none of the ten searches, and what it lists (a lab post, a release, a policy notice with
  no thread yet) is what an afternoon most often adds. The morning's five beat queries would
  take half the budget for news that is no less news the next morning, when the morning
  sweep catches it. Revisit only if a review of the morning sweep (Plan 013) finds a beat often turning up
  same-day news.

### Cards in the wire

The front page changes during the day: a wire item can add a story card, rewrite one, or take
the lead, while the edition file stays as the morning wrote it. `tasks/update-ai-wire.md`
(**Cards**) tells the writer how, and `WIRE_CARDS` in `scripts/wire.mjs` is the switch. To stop
cards, set it to `false` and take that section out of the task, in one commit: `doctor:wire`
then refuses a card field as an unknown key. It refuses the published days that have cards as
well, so a later update on the same day is set aside too, and `doctor:wire -- --all` stops being clean.

- **A full card has `kind`, `headline`, `why` and `analysis`,** all four, within the limits a
  morning card has. It is for a story with no card that day: a `new` one, or a known,
  `escalating` one, so a big development the morning missed can still become a card.
  `doctor:wire` fails an incomplete one. The item keeps its `line`, which is still the band's
  text and the timeline's.
- **A card update is an `escalating` item with `headline` and `why`,** both, and only for a story
  that has a card that day: the morning's, or one an earlier update added. The card keeps
  its `kind` and `analysis`.
- **`lead: true` asks for the front page's lead.** At most one item per update may, it must
  be a full card or a card update, and not of the story that already leads: the edition's
  first card, or the last item before it that asked. The edition's own order never changes.
  Whether a story outweighs the current lead is the writer's judgement; doctor cannot tell.
- **A story the morning missed needs no field and no rule.** It is `new` when the index lacks
  it, and `escalating` with a new source when an older edition has it. `doctor:wire` accepts
  both, because it reads no publication dates. The task sets the window: news published since
  the previous day's edition, if neither today's edition nor yesterday's wire has it.
- **After a morning without web search, the wire starts from that morning's failed searches.** On
  2026-12-24 every search failed, and the edition went out with three cards. Its text named three
  of the lost stories without a link and left two out. The run's transcript in `.sessions/` had all
  of them, because the writer had searched for each by name. So
  `pnpm run evidence -- --only=<date> --failed-searches` reads them from there, and the morning
  has nothing extra to write down. A list in the edition would need a new field, and would depend
  on a run that is already failing to fill it in. The price is that only the checkout that ran the
  morning has the list, which is also where the wire runs. The list is a set of tips: `doctor:wire`
  does not count this command's output as evidence for a link.
- **The `line` of a card states its main fact.** The next morning copies the `line` into its
  ledger (below), and it is what remains when the check takes the card away.

**The check on a card.** A card adds a headline, a reason and an analysis to one line, and all of
them are written from search results. The text of a search result is a model's summary: on
2026-12-25 one gave the wrong date for the story that led the morning edition. So
`scripts/publish-wire.mjs` starts a second run when, and only when, the new update has a card
field: `tasks/check-wire-cards.md`, under the profile `wire-check`, with a browser that only reads.

The operator's rule for one card (2026-12-25):

1. Open the cited page. If it can be read, check the card against it.
2. If it is blocked, search for the article. Its exact link must come back, which shows it exists.
3. Then confirm the facts on another outlet's page or in the original document. The card still
   links to the article it cites.
4. If the link does not come back, or no readable page confirms the facts, the item is published
   as a plain line without any card field, `lead` included.

The morning's cards are checked by the same rule and the same code (`scripts/source-check.mjs`); see
**The source check**.

- **The run judges, and a script acts.** The run writes one verdict per card to
  `reviews/wire/<date>-<HHMM>.yaml` and may not write to `wire/`. `scripts/wire-check.mjs` applies the
  verdicts: `keep`, `correct` (exact replacements in the card's own text), `line` or `drop`. So a
  checking run can only change words inside a card or take something away. It cannot add an item,
  touch a published update or change a link, and the pipeline does not have to work out
  afterwards whether it did.
- **A verdict needs proof from the transcript.** `keep` and `correct` count only if the run's own
  transcript shows the text of the cited page. For a blocked one it must show the exact link in
  a search result's `Sources:` list and the text of a page on another site. The script cannot
  tell whether the page supports the card. It can tell that the page was read.
- **A page counts as read from 1,500 characters of text** (`PAGE_MIN`). In a browser on 2026-12-25
  Bloomberg's robot check gave 665 and The Information's paywall page 1254. The price is that a
  genuine page shorter than that counts as blocked: its card needs a second source, or becomes a plain line.
- **Tracking parameters do not make a link a different one.** A search returns some articles with
  `?eafs_enabled=false` or `utm_` parameters, and the check ignores those (`TRACKING`). It keeps every
  other parameter, such as `?id=`. `doctor` still compares whole addresses.
- **When in doubt, the card goes and the line stays.** That covers a failed run, a missing or
  unusable verdict, and a correction that does not fit. One case goes further: if the check had
  found the `line` or `title` itself wrong and its correction cannot be used, the item is dropped,
  because the text left over is known to be false.
- **The checking run is not evidence for a URL.** `doctor:wire` accepts a link only from the
  transcript of a run that touched the wire file, and `wire-check` is excluded
  (`NO_EVIDENCE_PROFILES` in `scripts/doctor.mjs`). `browser_navigate` repeats the address it was given
  even when there is no such page, so counting it would let an invented link vouch for itself.
  Excluding it cannot fail a good card, because the check never adds or changes a link: each
  one still has the writer's transcript behind it.
- **The report becomes the record.** The script rewrites it with what was published beside what
  the check said, which pages it read, and the draft of any card it changed. It is committed with
  the update. If the update is set aside, the record goes with the draft to
  `.sessions/wire-rejected/`.

**What the site does with them.** `mergeWire` in `app/(site)/deck-wire.ts` computes the deck
of `/` and of the day's page from the edition's cards and the day's updates, in order:

- An added card stands behind the lead, newest update first, and says "Added 13:02". A
  rewritten card stays where it is, links the wire item's source and says "Updated 13:02".
- A new lead goes to the front. The card it replaced takes second place with a small mark
  that says "Led until 13:02" on hover, tap or focus.
- The deck holds ten cards. Past that, the last card still as the morning wrote it leaves
  the deck and stays in the edition. A card the wire rewrote or that led is not the one to go.
- A new or rewritten text clears the reader's seen mark on that card. A plain line does not.
- The story page prints the wire card's `headline`, `why` and `analysis` as it does a
  morning card's.
- A malformed item that slips past `doctor:wire` shows as its plain line. The comment on
  `mergeWire` lists the cases.

**The morning after a wire card.** A reader who saw the card at 18:00 should not meet it again
at 06:15 as news. `pnpm run ledger` marks each wire item that was a card (`markCards` in
`scripts/wire.mjs`, which decides as `mergeWire` does) and prints its headline and why. The
morning gives that story a card only for a fact the wire's card did not have. A rewritten card
is marked as well, since its text is as familiar to the reader as an added one's.

| The story | With a new fact | Without one |
| --- | --- | --- |
| In no edition; the wire opened it | `new`, may have a card | `new`, no card, one 🔁 line |
| In an earlier edition | `escalating`, may have a card | `carryover`, no card, one 🔁 line |

- **The wire stays out of the ledger of record.** The marks are only in the printout, so no
  `doctor` rule changes. That is why a story the wire opened is `new` even when nothing has
  happened since: `doctor` fails a `carryover` that no earlier edition recorded. Nothing
  requires a `new` story to have a card.
- **The one line is not optional.** The ledger prints only the latest day's wire. A story the
  morning skipped would be in no ledger, and the day after could report the same fact as new.
  The line's `coverage` entry takes the wire's `line` and `url` for the same reason. It also
  tells readers of the feed, which has no wire.
- **`doctor` does not check any of this.** Whether a fact is new is a judgement about two
  sentences, as it is for `escalating`.

## Derive what can be derived

**A model should never be asked to copy what a script can compute.** The `coverage` ledger
broke this for six weeks, and the failure looked like a model getting worse when it was a
task getting bigger.

The ledger began as what it says: the 8-12 stories an edition covered, which tomorrow's run
matched candidates against. On 2026-10-05 a run dropped 91 ids, and the next morning a
months-old story came back as the weekend's news under a fresh id. The fix was a rule —
every ledger carries every story ever covered, and `doctor` fails a dropped id — which
fixed the memory by making the run retype it. The ledger then grew by about ten entries a
day with nothing that would ever shrink it:

| Edition | Entries | File |
| --- | --- | --- |
| 2026-10-01 | 90 | 50 KB |
| 2026-10-16 | 199 | 77 KB |
| 2026-10-28 | 279 | 107 KB |
| 2026-11-03 | 333 | 134 KB |

Past about 280 the run began retyping carried URLs a character off, then ran out of context
before writing on 2026-11-02, then stopped 61 entries short on 2026-11-03. Two of every
three entries said only "kept in the ledger unprinted".

Every edition's ledger was already in `bulletins/`. So from 2026-11-04 the memory is the
**story index**, `scripts/story-index.mjs`, which folds every ledger into one entry per id;
`pnpm run ledger` prints it for the run, and `doctor` builds the same thing for its checks.
The edition's `coverage` is back to what that edition covered. The continuity check that
matters — an id marked `new` that any earlier edition recorded — always read the whole
archive and still does. Retention stops applying at the cut-over, drift compares against the
last ledger that held the id, and the pending-date floor reads retired stories from the
index. Every one of those is gated on the date, so `doctor --all` judges the archive exactly
as it did before.

**The index is generated on every call, never committed.** It is a pure function of files
that are already committed, so a stored copy could only ever be the same or stale. Its
output reaching the run as a tool result is also what lets a printed carryover's URL pass the
transcript check without being typed from memory.

The test for the next field like this: if its content on day N is mostly its content on day
N-1, it is state, and state belongs to a script.

## The second reader

Step 5 above leaves the uncountable half of a rule to the run itself, and the run grades it
in the context that wrote the sentence. For most rules that is the best available. For one
class it is not: whether a sentence says what its source says. 2026-09-23 passed `doctor`
with zero errors and still had four defects a cold reader found in minutes. The worst was
"Palantir blames bad data", which was one anonymous HN comment carrying three paragraphs of
argument.

So `tasks/proofread-ai-morning-bulletin.md` runs after the writer as a separate session,
under the same profile, with `pnpm run evidence` to see what the writer's tools actually
returned about a phrase and which tool returned it. It edits by patch, never removes a
qualifier, and logs every change in `reviews/<date>.md` as it makes it. The log is a
journal rather than a report because a run can die between two edits: on 2026-10-05 one
timed out after two unlogged edits, and a rerun would have taken them for the writer's
prose. `pnpm run proofread:state` reads git and the journal and says whether a run
starts, resumes or stops, so that call is not left to a model reading the file.

It also makes a last, separate round for typos and grammar over the whole edition. That was
added after 2026-10-28 published a doubled list marker and a dropped slash in its TL;DR. The
writer had read past both, and so had a proofread aimed only at claims. The round fixes the
word or character and leaves a clumsy but correct sentence alone.

The reviews feed step 1 of **How a rule earns its place**. A defect that shows up in a
month of reviews is chronic and earns a rule for the writer. One that shows up once was a
bad day. Today's four are already in the writer's task, because the reference review found
each of them in a published edition.

What it does not buy: a different model. It runs on the writer's model today, and a
fresh context is most of the gain. The article review pipeline, retired on 2026-12-17
(`docs/articles-plan.md`; git holds its `docs/newsroom-pipeline.md`), had evidence that a
second *model* catches more. That is a one-line change in the task's frontmatter once there is a
provider for it in `botbandit.config.yaml`.

## The source check

The proofread looks a claim up in what the writer's tools returned. For a web search that is a
summary written by a model, so an error in the summary passes both. On 2026-12-25 the lead gave a wrong
date, and on 2026-12-26 it turned replayed video into AI-made calls and 900 seized videos into 900
victims. Nobody had opened the cited pages.

So `tasks/check-morning-cards.md` runs between the writer and the proofread. It opens the sources of the
**lead and the next two cards**, the operator's choice of 2026-12-26: they carry the front page, and a run
on three wire cards took about twelve minutes. The rule for one source is the wire's, above.

- **It reports, and the proofread corrects.** A wire card's claim stands in one card, so a script can
  replace it. A morning claim also stands in the headline, the teaser, `coverage`, the TL;DR and the
  body, in different words, and correcting that takes a writer. The proofread is one already, with a journal.
- **It never overwrites the draft.** The report is committed beside the edition, so the draft, the
  findings and the corrections stay three separate commits that can be compared.
- **The findings quote.** Each lists the exact passages where its claim stands, and a script holds the
  proofread to them. What that proves and what it cannot is in `docs/pipelines.md`.
- **An unconfirmed story is treated as in the wire:** the card goes and the plain report stays, attributed
  to the outlet. If it was the lead, the next confirmed card leads.
- **Posts count as sources.** A post on X that a checked card's section links to is opened too. If it cannot be
  read or confirmed, the link goes with whatever rests on it. The script knows only the posts the
  section links to, so a claim about a post cited through a Hacker News thread is the agent's to find.
- **A failed check does not stop the morning.** The edition is then as good as it was before this check
  existed, and the pipeline's last line says that nobody opened its sources.

## Deliberately absent

- **Committing and pushing.** Not in the agent's allowlist and not an oversight: pushing
  `main` publishes, so a run ends with a dirty tree on purpose and a human reads the edition
  before it becomes a deploy.
- **A style guide.** The frozen reference edition does that job; see above.
- **Per-edition revision history.** Parked with its reasoning in `docs/bulletin-versioning.md`.
- **A browser or a feed tool for the writer.** Every tool is a turn the model can spend, and
  the writer reads dozens of stories rather than one page each. Sources beyond Hacker News
  reach it as `pnpm run feeds`, one bash call whose output is a tool result like any search's,
  so its links pass the transcript check. The list it reads, `data/feeds.yaml`, is a lead
  list: the task says a story found there still needs its own primary source.
- **A quota per beat.** The web sweep searches five fixed beats (China, Europe, money,
  compute, policy elsewhere) for what neither HN nor the feeds reach, one query each in the
  same parallel batch, so they add searches but no turns: on 2026-12-01 to 12-15 a run's
  cost tracked its turns, not its 4 to 12 web searches. A beat is a place to look, and
  nothing counts how many stories one yields. `doctor` cannot tell a quiet beat from a
  skipped one, so the run names in its summary the beat behind each story only a beat
  raised, and the beat list is trimmed against that.
- **The countable rules in the checklist.** Moved to doctor in full; putting one back means
  the run certifies its own homework again.
