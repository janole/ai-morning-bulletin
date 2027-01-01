# The model registry contract

The model registry is a directory of files, `models/<id>.yaml`, one per model. Like the
articles were (retired on 2026-12-17), a model file is **authored in this repository and
rendered from where it sits**.
There is no compile step and no second copy. The pages that will read it, `/models/` and
`/models/<id>/`, do not exist yet. Plan-008 in the operator's vault
(`projects/ai-bulletin/plans/plan-008-models-page.md`) sequences them. This file is the
agreement those pages are built against, which is why it came first.

`pnpm run doctor:models` (`scripts/doctor-models.mjs`) enforces it. The checks it runs are
listed under **What `doctor:models` checks**; what it cannot check is listed at the end.

## Why it is neither the bulletin nor the article contract

A bulletin is a **log**: its frontmatter is written for tomorrow's run to read. An article
is a **claim**: its value is that one argument holds up. A registry entry is a **record**.
It makes many small factual claims (a date, a price, a context length), each of which can
be checked on its own and each of which goes stale on its own. So the unit of sourcing is
the field, not the document. That is the one structural idea this contract adds:
**every factual field names the source that supports it.**

The registry exists because the bulletin's "🧠 Models on the move" table is prose, not
data. The extract measured it on 2026-10-04 (`data/model-extract/candidates.md`, written
by `scripts/extract-models.mjs`): 725 rows in 89 editions, 217 distinct strings for 141
models, 73 spellings for the makers, and a price in only 72 rows. **The specs cannot be
harvested from the archive.** They need their own sources, and the archive contributes
only names and mentions.

## The operator decisions it rests on

These were answered on the `decide` item of plan-008 on 2026-10-03. They are copied here
because a reader of this repository cannot see the vault.

- **Scope (revised 2026-10-04):** general-purpose models from the included frontier
  labs, including smaller models such as GPT Luna and Gemini Flash. The future scope
  filter offers Frontier labs and The rest; open weights is an independent filter.
  That scope filter is what `tier` is for. The current index remains one flat table.
- **No deprecated back-catalogue (decided 2026-12-20):** a model that is already
  deprecated when a registry run first meets it gets no file, however notable it was. The
  case was OpenAI's o3 (released 2025-04-16, shut down in the API on 2026-12-11), which
  reached the bulletin only because it was being retired. A file that becomes `deprecated`
  after it was filed stays in the registry, with its status updated. Decided on issue #24.
- **Benchmarks:** coding and agent benchmarks, from the set the extract proposed. See
  **Benchmarks**.
- **Maintenance:** a separate registry task after each bulletin, but run by hand for now,
  as the bulletin currently is. The bulletin task gains no `models:` field. That task is
  `tasks/update-model-registry.md`, run with `pnpm run registry:run` (added 2026-11-20). It
  files up to eight models from the `doctor:models` gap list per run, adds aliases, and
  leaves its files uncommitted with a log in `reviews/models/`.
- **Release forecast grain:** a per-maker overview with a per-line drill-down. That is
  what `maker` and `line` are for.
- **Rumours:** a later phase, if at all. Nothing in a model file is a rumour.
- **Gateway snapshots** (OpenRouter, models.dev): taken daily and committed. They are a
  source kind here, never the registry itself.

## The file

`models/<id>.yaml`, plain YAML, no Markdown body. A model has no prose of its own beyond
the one-line `strengths`, and a body would invite the claims this contract exists to
source.

**The filename is the id.** `models/claude-opus-5-5.yaml` is `/models/claude-opus-5-5/`.
There is no `id:` key, for the reason articles have no `slug:` key: it would be the same
fact twice.

An id is the model's official name, lower-cased, with every run of spaces, dots and
other punctuation turned into one `-`: `GPT-6.1 Sol` → `gpt-6-1-sol`, `Qwen3.8-Max` →
`qwen3-8-max`. A brand the maker puts in the name stays in the id (`claude-`, `gemini-`).
**An id is a URL, so it is never renamed.** A misspelled id is fixed by adding the
correct spelling to `aliases`, not by moving the file.

No key outside the table below is permitted. An unknown key is a field whose consumer was
never built or has been deleted, and both are worth an error.

## `unknown` and `none`

Every factual field takes one of three kinds of value:

- **a value**, with a source that supports it (see **Sources**);
- **`unknown`**: the fact exists and this registry has not sourced it. The page prints a
  dash and says "not yet sourced";
- **`none`**: the fact does not exist. A gated model has no public release date, a model
  without published pricing has no list price, a text-only model has no image output.
  The page prints "none" or omits the row.

The distinction matters because the two fail differently. `unknown` is a to-do the
registry task can close. `none` is a finding, and it can be wrong, so `none` needs a
source too: the page that shows the model is gated, or the pricing page that does not
list it. **A blank cell is better than a guessed one**, so when in doubt the value is
`unknown`. A seed that fills every field has guessed some of them.

A missing key is not `unknown`. Every field in the table is written out in every file, so
that a field nobody looked at cannot pass for a field somebody checked.

## The fields

Every field has one consumer, meaning one purpose on the page. That rule exists because
the bulletin contract broke it: `description` was both the public standfirst and the
machine-readable memory for the next morning, the machine won, and 73 editions carry an
inventory where a sentence should be. Several surfaces may read the same field for the
same purpose (the index and the detail page both print `released`), but no field serves
two purposes.

| field | sourced | the one thing that reads it |
| --- | --- | --- |
| `name` | yes | the display name: `<h1>`, `<title>`, the index row |
| `aliases` | no | the name resolver, which maps archive spellings to this id |
| `maker` | no | the maker grouping: index groups, the cycle panel's maker rows |
| `line` | no | the cycle panel's per-line drill-down |
| `variant_of` | no | the cycle panel, which does not count a variant as a release |
| `tier` | no | the index's scope toggle |
| `status` | yes | the status badge |
| `announced` | yes | the detail page's timeline |
| `released` | yes | the release date: cycle intervals, index sort, the dateline |
| `open_weights` | yes | the open-weights badge and filter |
| `context` | yes | the context column |
| `max_output` | yes | the spec sheet |
| `modalities` | yes | the spec sheet's input and output rows |
| `tool_use` | yes | the spec sheet |
| `pricing` | yes | the first-party list price |
| `benchmarks` | per entry | the benchmark block |
| `strengths` | per entry | the one-line summary on the index row |
| `sources` | — | the Sources index on the detail page, and the per-field citations |

Fields marked "no" are this site's own taxonomy, decided by this contract, so they need no
outside source. Everything else is a claim about the world.

### `name`

The official spelling, from the maker's own announcement or documentation: `Qwen3.8-Max`
or `Qwen 3.8 Max` is settled by Alibaba's page, not by which spelling the bulletin used
more often. Budget: 40 characters.

### `aliases`

Every other string that means this model: the spellings the archive used (`Astra`,
`Opus 5.5`), the maker's API identifier, and dated snapshots (`DeepSeek V4 Pro 0813`).
The mention timeline and `doctor:models`' unresolved-name warning both go through the
resolver built from this list. They are one consumer, not two.

**An alias belongs to exactly one model.** `Astra` cannot point at both GPT-6 Astra and a
later Astra 6.1. When a short name becomes ambiguous, it stays with the model the archive
meant by it, and the newer model gets only its full name. An edition that later uses the
short name for the newer model then credits the older one. That is the price of keeping
past mentions stable, and the registry task should name such a case in its run summary.

**A dated snapshot is an alias, not a model.** It is the same release served under a
date-stamped name, and it does not start a new interval in the cycle panel. If a snapshot
changes a priced or measured field, the field gets the new value and the new source.
Spec history comes from the committed gateway snapshots, not from extra ids.

**An upgraded checkpoint under the same API id is a dated snapshot too** (decided
2027-01-01). DeepSeek V4.1 Flash 1214 has different weights from the September release, and
DeepSeek calls it "an upgraded release", but it keeps the version number and answers to the
same API id, `deepseek-flash`. It is an alias, as 1017 is. Its benchmark runs therefore count
for the model. A new version number makes a new model, even when it takes over an API id:
Hy4.1 flash answers to `hy4-flash` and has its own file.

**A quantized build is an alias of the model it was made from** (decided 2027-01-01): the same
model stored at lower precision, such as Muse Glimmer 1.5 INT4. Its benchmark runs count for
the base model, whose rank uses the best run.

The extract's `ALIASES` table in `scripts/extract-models.mjs` is the starting list. It
carries a reason on each line, and three of its merges are judgement calls for the seed to
confirm: `Luna` (2026-08-22) into GPT-5.6 Luna, `Mythos (Preview)` into Mythos 5, and
`Astra 6.1` (2026-09-29) kept separate.

### `maker`

An id from the **Makers** table. That table fixes one spelling per maker; the archive has
72 maker strings, eight of them for Z.ai.

### `line`

An id from the **Lines** table, or `none` for a model that belongs to no tracked line. A
line is the sequence a reader waits on as "the next one", which is the unit the release
cycle is measured in. See **Lines**.

### `variant_of`

The id of the model this one is a variant of, or `none`. A variant is a model shipped
alongside or after a base model as a specialisation of it, rather than as a new
generation: `Gemini 3.5 Flash Cyber` (fine-tuned from 3.5 Flash), `GPT-5.6-Cyber` (trained
further from GPT-5.6 Sol). A
variant gets its own file because it can have its own price and status, but it is not a
release event in its line.

**A faster or cheaper way to call the same model is not a variant.** The archive lists
`GPT-5.6 Sol Ultrafast` as if it were a model, but OpenAI's API changelog (2026-08-13)
calls Ultrafast "a new API service tier for GPT-5.6 Sol": same weights, served faster. It
is an alias, like a dated snapshot. Apart from the two cases under `aliases`, the test is
whether the maker describes different weights; a tier, a mode or a hosting partner does not make a model.

### `tier`

`frontier-lab` or `other`, displayed as **Frontier labs** and **The rest** in the
future scope filter. This is an editorial browsing category, not a benchmark claim.

- **`frontier-lab`**: a general-purpose model from an included maker, covering both
  flagship and smaller models. GPT Luna and Gemini Flash qualify. Neither price nor
  benchmark leadership determines membership.
- **`other`**: everything outside that group, including specialised and non-text models
  from included makers. Gemini Flash Cyber, a purpose-trained security variant, belongs
  here even though Google is an included maker.

The included makers are all fifteen in **Makers**: Alibaba, Anthropic, DeepSeek,
Google, Meta, MiniMax, Mistral, Moonshot AI, OpenAI, StepFun, Tencent, Thinking Machines,
xAI, Xiaomi and Z.ai. Thinking Machines was added on 2026-11-24: it trains its own
general-purpose models from scratch (Inkling, 975B parameters, was its first), which is
the same footing as Mistral, StepFun or Xiaomi. This list is editorial and can be revised explicitly; membership is
not a claim that every maker or model leads the same benchmarks. The checker records
the explicit list in `FRONTIER_MAKERS`. Adding a catalogue maker does not automatically
include that maker here; revise this list and the checker representation together.

`open_weights` remains an independent factual field and filter. Closed or unknown
weights do not exclude a general-purpose model from Frontier labs. Status and release
date tell the reader whether a model is old. The current flat index has no scope filter.

Browsing categories do not determine release-date sourcing. See **Release-date source
policy** below.

### `status`

One of `announced`, `preview`, `ga`, `gated`, `deprecated`, describing the model now.

- `announced`: named publicly, not usable by the public.
- `preview`: usable by anyone who signs up or pays, labelled preview, beta or
  experimental by the maker.
- `ga`: generally available.
- `gated`: usable only by approved partners or programmes. Mythos 5 and Gemini 4 Argon are
  the archive's examples.
- `deprecated`: the maker has announced retirement or removed it. This status is for a
  model the registry filed while it was current. A model already deprecated when first
  met gets no file (see **The operator decisions it rests on**).

The source must be dated, because status changes. The page prints the source date beside
the badge.

### `announced` and `released`

`YYYY-MM-DD`. `announced` is the day the maker first named the model publicly.
`released` is the day the public could first use it, meaning `preview` or `ga`.

**`released` follows the strictest available definition of a release:** public
availability, so a closed beta, a waitlist or partner-only access does not count. That is
the rule the Polymarket release markets use (their Gemini Pro market requires public
availability), and adopting it means a gated model has `released: none`, not the date of
its gated launch.

For a model covered by **Release-date source policy**, `released` needs a `primary`
source, because the cycle panel's verdict rests on these dates. Elsewhere a `catalogue`
source is accepted.
models.dev carries a `release_date` for every entry, which makes it the natural prefill
and the wrong final word.

A date known only to the month is written `unknown`, with the month in the source's note.
Rounding to the first of the month invents a fact to satisfy a format.

### Release-date source policy

The following lines require a maker's primary source for `released`: `claude-fable`,
`claude-mythos`, `claude-opus`, `claude-sonnet`, `gemini-pro`, `glm`, `gpt-astra`,
`gpt-sol`, `grok`, `kimi`, `muse-spark` and `qwen-max`. The same requirement applies to
`gemini-4-argon`, whose `line` is `none`.

This explicit list preserves the requirements in force before the 2026-10-04 category
migration. It is maintained as `PRIMARY_RELEASE_LINES` and `requiresPrimaryRelease`
in `scripts/doctor-models.mjs`. A category edit or a partial seed cannot weaken it.
New lines used for release-cycle verdicts must be added deliberately when the cycle
panel is built. Outside this policy catalogue dates remain accepted; a primary release
note is preferred when available, as for the new Flash, Terra and Luna files.

### `open_weights`

`true` or `false`. `true` means weights downloadable by the public under a published
licence; weights released only to partners are `false`. A promise of weights is not
`true`: StepFun's Step 5 Preview is `false` until the weights its makers promised for
October 15 are actually downloadable.

### `context` and `max_output`

Integers, in tokens: `1000000`, not `1M`. The model's own limit as published by the maker,
not one gateway's: the gateway comparison on 2026-10-03 found Qwen3.8-Max at 1M on
OpenRouter and 262k on OpenCode Zen.

### `modalities`

`in:` and `out:`, each a list drawn from `text`, `image`, `audio`, `video`, `pdf`.

### `tool_use`

`true` when the maker documents function or tool calling for the model through its API.

### `pricing`

`in`, `out` and `cached`, in US dollars per million tokens, at the **maker's own list
price** for the standard tier. Each is a number, `unknown` or `none`. Batch discounts,
long-context surcharges and gateway prices are not recorded here: a gateway price is one
reseller's offer, and the comparison block will compute those from the snapshots. A
surcharge above a context threshold goes in the source's note.

### `benchmarks`

A list. Each entry has:

| key | meaning |
| --- | --- |
| `name` | an id from the **Benchmarks** table |
| `score` | the number as published, with its unit (`%`, `minutes`) |
| `harness` | the setup the score was produced under: scaffold, agent, tool access, attempts |
| `reported_by` | `vendor` or `independent` |
| `date` | when the score was published |
| `url` | where it was published |

**`reported_by` is the reason this list exists.** A vendor score is the maker's claim
about its own model. An independent score is a third party's measurement. The page labels
them differently and never sorts the two into one column. `vendor` needs the maker's own
page. `independent` needs the measuring party's own page (a leaderboard, a paper), not a
news story repeating it.

**A score without a harness is not recorded.** The archive shows why: "ARC-AGI-3 62.71%
standard / 99.95% with Provider Adapter" is two different numbers under two harnesses,
and either one alone misleads.

Each entry carries its own `url` rather than pointing into `sources`, because harness and
reporter are properties of that one score.

### `strengths`

A list of at most two entries, each `text` (one line, at most 140 characters), `by` (who
says so) and `url`. The page prints the attribution with the text: "per Artificial
Analysis", "per Anthropic". An unattributed strength is the registry's own opinion, and
the registry has none.

### `sources`

A list. Each entry has `title`, `url`, `publisher`, `kind`, `date` and `supports`, plus an
optional `note`.

- `date` is the source's publication date, or, for a snapshot or a live page read
  without a date, the day it was read. A source date may be `YYYY-MM-DD`, `YYYY-MM` or
  `YYYY`, as in the retired article contract.
- `supports` lists the fields this source backs: `[released, pricing, context]`.
- `kind` is one of the kinds below.

**Every sourced field that holds a value or `none` must appear in the `supports` of at
least one source of a kind that field accepts.** `unknown` needs no source.

## Sources

The kinds follow `docs/source-reliability.md`, which says when an outlet's report is a
lead rather than a fact. A field accepts some kinds and not others.

| kind | what it is | accepted for |
| --- | --- | --- |
| `primary` | the maker's own announcement, model card, documentation or pricing page | every field |
| `independent` | a third party's own measurement or verification | `benchmarks`, `strengths`, `status`, `open_weights` |
| `catalogue` | a committed snapshot of models.dev or OpenRouter, cited by its path in `data/snapshots/` and the snapshot's date | `context`, `max_output`, `modalities`, `tool_use`, `pricing`, and `released` outside the primary-source release policy |
| `press` | a news outlet's report | `announced`, `status` (scoop-tier rules apply) |

**A bulletin edition is never a source.** The bulletin is this site's own machine-written
summary of other people's reporting, and the registry citing it would be the site citing
itself. An edition is a lead: follow its link to the primary page and cite that.

**A catalogue is cited as a snapshot, never as the live site.** A `catalogue` source's
`url` is `data/snapshots/models-dev.json` or `data/snapshots/openrouter.json`, and its
`date` is the `date` field inside that file on the day it was read. There is one file per
catalogue, overwritten by each run, and git history is the archive: the version a citation
means is the committed one whose `date` matches. If a day was snapshotted twice, the last
commit carrying that date is the one meant. That keeps a checkout at one day's
snapshot while every day stays checkable against exactly what was read. models.dev is a community database: a strong lead,
and the only practical source for some specs, which is why it is accepted for specs and
not for the dates the cycle verdict rests on.

## Makers

One id and one display spelling per maker. Adding a maker is an edit to this table, and
to `MAKERS` in `scripts/snapshot-models.mjs`, which fetches that maker's catalogue entries.

| id | display | archive strings it absorbs |
| --- | --- | --- |
| `alibaba` | Alibaba | Alibaba, Alibaba/Qwen, Alibaba (Qwen), Qwen |
| `anthropic` | Anthropic | Anthropic |
| `deepseek` | DeepSeek | DeepSeek |
| `google` | Google | Google, Google DeepMind |
| `meta` | Meta | Meta, Meta Superintelligence Labs |
| `minimax` | MiniMax | MiniMax |
| `mistral` | Mistral | Mistral |
| `moonshot` | Moonshot AI | Moonshot, Moonshot AI |
| `openai` | OpenAI | OpenAI |
| `stepfun` | StepFun | StepFun |
| `tencent` | Tencent | Tencent |
| `thinkingmachines` | Thinking Machines | Thinking Machines, Thinking Machines Lab |
| `xai` | xAI | xAI, SpaceX Super Intelligence, SpaceXSI |
| `xiaomi` | Xiaomi | Xiaomi |
| `zai` | Z.ai | z.ai, Z.ai, Z.AI, Zhipu, Zhipu / z.ai, Z.ai / Zhipu |

Joint strings such as `OpenAI / Broadcom` or `Z.AI / Moonshot` name a partnership or a
story, not a maker. The seed reads the row and picks the maker of the model.

## Lines

A line is the sequence of models a reader waits on as "the next X". The cycle panel
measures release intervals per line and groups lines by maker for its overview.

**A line follows the model family name, not its version or browsing category.** GPT-5.6 Sol, GPT-6 Sol
and GPT-6.1 Sol are one line; GPT-6 Sol and GPT-6 Luna, which the archive first lists on
the same day, are two lines with one release each. At maker level, models a maker released on the same day are
one release event, so "GPT-6.1 Sol Pro + GPT-6.1 Sol" counts once.

**Where a Polymarket market defines a line, its rules decide membership.** The markets
state exact resolution rules ("Next Gemini Flash Model (3.8+)", public availability
required), and those are better line definitions than any this site would write. Showing
the markets' odds is a separate question that waits on a legal check; using their
definitions does not.

These are the lines the extract's last 30 editions call for. Everything is provisional
until the seed checks it against the makers' own naming, and adding, merging or splitting
a line is an edit to this table.

| id | maker | members, as named in the archive |
| --- | --- | --- |
| `gpt-astra` | openai | GPT-6 Astra |
| `gpt-sol` | openai | GPT-5.6 Sol, GPT-6 Sol, GPT-6.1 Sol |
| `gpt-terra` | openai | GPT-5.6 Terra |
| `gpt-luna` | openai | GPT-5.6 Luna, GPT-6 Luna |
| `claude-mythos` | anthropic | Claude Mythos 5, Claude Mythos 5.1 |
| `claude-fable` | anthropic | Claude Fable 5, Claude Fable 5.1 |
| `claude-opus` | anthropic | Claude Opus 4.7, 4.8, 5, 5.5 |
| `claude-sonnet` | anthropic | Claude Sonnet 5, 5.5 |
| `gemini-pro` | google | Gemini 2.5 Pro, Gemini 3.5 Pro |
| `gemini-flash` | google | Gemini 3 Flash, 3.5 Flash, 3.6 Flash, 3.7 Flash, 3.8 Flash |
| `gemini-flash-lite` | google | Gemini 3.1 and 3.5 Flash-Lite (the archive's 3.6, 3.7 and 3.8 Flash-Lite do not exist) |
| `gemma` | google | Gemma 4 26B |
| `grok` | xai | Grok 4.5, 4.6, 4.7 |
| `muse-spark` | meta | Muse Spark 1.1, 1.2, 1.3 |
| `kimi` | moonshot | Kimi K2.6, Kimi K3 |
| `glm` | zai | GLM-5.2, GLM-5.3 |
| `qwen-max` | alibaba | Qwen3.8-Max |
| `deepseek` | deepseek | DeepSeek V4, V4 Pro |
| `deepseek-flash` | deepseek | DeepSeek V4 Flash, V4.1 Flash |
| `minimax` | minimax | MiniMax H3 |
| `step` | stepfun | Step 5 Preview |
| `hy` | tencent | Hy3, Hy4 preview |
| `hy-flash` | tencent | Hy4 Flash, Hy4.1 flash |
| `mimo` | xiaomi | MiMo v2.5, v2.6 |

Two lines wait for a second member (decided 2027-01-01): `gpt-ada` (OpenAI, GPT-Ada) and
`kimi-flash` (Moonshot AI, Kimi K3.2 Flash). Until then those models have `line: none`.

Left open on purpose: whether Gemini 4 Argon starts a line or continues `gemini-pro`, and
where Alibaba's sized Qwen releases (`Qwen 3.8 27B`, `Qwen3.8-2.4T`) belong. Both need the
maker's own description, which the archive does not give. A line with one member has no
interval yet, and the cycle panel says so instead of drawing one.

## Benchmarks

**Research scope agreed 2026-10-04:** collect results already published by benchmark
maintainers, independent evaluators and model makers. Prefer independent measurements;
label maker-reported results as such, including competitors' scores in a maker's table.
We do not run model evaluations, call model APIs to score models, or launch paid
benchmark jobs. Build, lint and unit tests verify the site, not model performance.

Ranking is per benchmark and comparable evaluation setup. Record the exact model or
snapshot, benchmark version, score and unit, source, date, agent software, resource
budget and aggregation method where disclosed. Missing setup details stay explicit.
Different versions, corrected task sets and resource budgets are not silently pooled.
An attributed score can be displayed without a shared rank when comparability is
uncertain. Missing scores remain unranked. The one combined score is defined under
**The combined score** below, from the independent boards only, and a model missing any of
its parts has none. The index sorts by release date by default and by any independent board
on request; those boards are the comparison cohorts **The independent leaderboards**
establishes.

The set the operator chose on 2026-10-03: coding and agent benchmarks first, from the
extract's count of editions that name each one anywhere.

| id | name | editions naming it |
| --- | --- | --- |
| `terminal-bench` | Terminal-Bench | 15 |
| `metr-time-horizon` | METR time horizon | 11 |
| `swe-bench-verified` | SWE-bench Verified | 4 |
| `swe-bench-pro` | SWE-bench Pro | 1 |
| `osworld` | OSWorld | 7 |

The two SWE-bench variants are separate ids because they are separate test sets and their
scores are not comparable; together they appear in 7 editions. ARC-AGI (6 editions) is a
candidate, not a member, because it is a reasoning benchmark rather than a coding or agent
one. A version suffix (Terminal-Bench 2.0) goes into `harness`, so that a change of version
is visible beside the score instead of silently changing what the column means.

OpenRouter's snapshot carries `design_arena` and `artificial_analysis` figures for many
models. They may be cited as `independent` for a benchmark in this table, attributed and
dated, and are not copied in wholesale.

The 2026-10-29 survey changed what two of these are worth. METR's time-horizon page says it
"is no longer actively updated", and its newest entry was added on 2026-05-08, so it has
measured none of the registry's models released since. Until METR resumes,
`metr-time-horizon` holds what makers cite of it. Scale's
SWE-bench Pro leaderboard is likewise behind the registry: its newest rows are Muse Spark
1.1 and GPT-5.4. The ids stay, because existing entries use them and a vendor still
publishes both.

**ARC-AGI-3 stays a candidate, now for a second reason.** ARC Prize's leaderboard is
current and served as plain JSON, but its terms of use forbid automated access and say no
content may be "copied, reproduced, aggregated, republished" without express permission.
A ranking built from it is that. It joins this table, and the snapshot, only with written
permission from ARC Prize.

### The independent leaderboards (agreed 2026-10-29)

**Two publishers, four boards.** Terminal-Bench 4.0, and three of Epoch AI's own measurements:
the Epoch Capabilities Index (ECI), FrontierMath tiers 1–3 and GPQA Diamond. They met all
four conditions the 2026-10-29 survey in
[model-leaderboard-references.md](model-leaderboard-references.md) tested for, and no other
source met all four.

**Terminal-Bench 4.0** measures agentic work in a terminal:

- **Independent.** Community submissions to 4.0 are closed; every row is a maintainer run,
  on one pinned task set, with at least five trials per task and a 95% interval.
- **Current.** It covers 21 of the registry's models, including the newest frontier ones.
- **Licensed.** Its submission files live in `harbor-framework/terminal-bench`, Apache-2.0.
- **Machine-readable.** One JSON file per row, at a commit a citation can pin.

**Epoch AI's boards** come from the ZIP its benchmarking hub publishes for download:

- **Independent.** Epoch runs every row itself, through its own harness, and links each run's
  log. The ZIP also carries other projects' leaderboards as `*_external.csv`; those are
  under their makers' terms, not Epoch's, and are never read.
- **Current.** ECI covers 40 of the registry's models, FrontierMath 37, GPQA Diamond 36.
- **Licensed.** CC BY 4.0, which requires the attribution the `/models/` page prints:
  "Epoch AI, ‘Capabilities & benchmarking’. Published online at epoch.ai."
- **Machine-readable.** One CSV per benchmark, plus a metadata file with each benchmark's
  score column, random baseline and ceiling.

GPQA Diamond is near saturation: at the top, most of the field falls within the leader's
interval, and the page says so rather than hiding the board. ECI's interval is printed as
half the width of the one Epoch publishes, whose confidence level the hub does not state;
the other two boards' margins are 1.96 × Epoch's standard error.

`scripts/snapshot-benchmarks.mjs` writes `data/snapshots/terminal-bench.json` and
`data/snapshots/epoch.json` daily, beside the catalogues. The rankings on `/models/` and the
runs on each spec sheet are **computed from those files and never written into
`benchmarks`**: an independent score authored by hand would be a second copy of a number
a snapshot already holds. `benchmarks` keeps every other score, vendor-reported ones
included.

How each board ranks:

- **One row per model**, ranked by its best run; other runs stay attached, so an effort
  sweep does not put one model in five rows. The run's agent and effort are printed beside it.
- **Competition ranks** (1, 2, 2, 4) on the exact score.
- **Rows within the leader's interval are marked as not distinguishable from first**, and
  the interval is printed on the spec sheet. At the top of Terminal-Bench 4.0 the intervals
  are about three points and the gaps about three; a bare rank would assert an order the
  measurement does not support.
- **Absent is not last.** A model with no run is not in the ranking, and the page says how
  many models have one.

**Terminal-Bench refuses another version.** The submissions directory carries no version per file, so
the script checks the repository's `leaderboard.yaml` title and fails on anything but
"Terminal-Bench 4.0". The 5.0 milestone is announced; when it lands, its scores are a new
cohort and need a decision, not a silent merge. Epoch's side fails the same way when a file
it reads is renamed. Each publisher is fetched on its own, so one failing does not stop the
other; the workflow lets the step fail without stopping the catalogues, and the page prints
the snapshot date, so a stale ranking shows it.

**What the repository does not hold.** The Harbor Hub page lists more rows than the
repository: effort sweeps, and models such as GPT-6 Astra and Grok 4.7 that have no
submission file. Those are not scraped from the Hub. A model missing from the ranking for
that reason can still carry a Hub score in `benchmarks` as an ordinary attributed entry.

### The combined score

**One number of the site's own, defined here so it can be checked.** It is the mean of a
model's best run on each of Terminal-Bench 4.0, FrontierMath tiers 1–3 and GPQA Diamond,
each first rescaled so that the board's random baseline is 0 and its ceiling 100, and
clamped to that range. Terminal-Bench runs 0 to 100%; the other two take their baseline and
ceiling from Epoch's own metadata (GPQA Diamond's baseline is 25%, a four-way guess).

- **Why these three.** One agentic, one mathematical, one scientific, each measured
  independently, with an interval, on a fixed task set. Rescaling stops a test a guesser
  passes a quarter of from outweighing one nobody completes by chance.
- **Why not ECI.** It is itself fitted from FrontierMath, GPQA Diamond and dozens more, so
  including it would count two parts twice. It is printed beside the combined score instead,
  as the outside check on it.
- **All three or none.** A model missing a part has no combined score, rather than one
  computed from what happens to exist. That is what makes 19 models comparable on it today.
- **Best run per part.** The parts may come from different efforts or agents; the spec
  sheet lists each.
- **Its margin** is 100 × √Σ(mᵢ / rangeᵢ)² / 3, where mᵢ is a part's margin and rangeᵢ its
  ceiling minus its baseline: the parts' intervals, combined as if their errors were
  independent. It ranks like any other board, ties marked the same way.

It is computed by `combinedRuns` in `scripts/benchmark-runs.mjs`, which the tests pin to
this definition. Changing a part, a scale or the "all three" rule is a change to this
section first.

## What is computed, not authored

These things would be tempting to write into a model file and must not be, because a
script derives them from data that already exists and a hand-written copy would drift.

- **Mentions.** The editions that mention a model come from resolving every "Models on the
  move" row through `aliases`.
- **Day counts.** "N days since the last release" is computed in the browser from
  `released`, because the static export rebuilds only when something is committed.
- **Release events and intervals.** They come from `released`, `line`, `maker` and
  `variant_of`.
- **The independent rankings and the combined score.** Ranks, intervals, each spec sheet's
  independent runs and the combined score come from `data/snapshots/terminal-bench.json`
  and `data/snapshots/epoch.json`, resolved to ids through `aliases`. See **The independent
  leaderboards** and **The combined score**.
- **Gateway availability and prices.** The `match` item of plan-008 will add explicit
  per-variant OpenRouter and OpenCode Zen ids. Prices come from the committed snapshots,
  never from this file.

## What `doctor:models` checks

Errors are things provably wrong; warnings are editorial. This list is the specification
for the checker, and its tests follow it in order.

**Errors:**

- a key not in the field table, or a field from the table missing;
- an id that is not the lower-cased, hyphenated form described under **The file**;
- a `maker`, `line`, benchmark `name`, source `kind` or `status` outside its table or list;
- a sourced field holding a value or `none` with no source of an accepted kind in whose
  `supports` it appears;
- a `supports` entry naming a field that is not sourced, or that holds `unknown`;
- a `released` covered by the primary-source release policy backed only by a
  `catalogue` source;
- `released` set while `status` is `announced` or `gated`, or `none` while `status` is
  `preview` or `ga`;
- `tier: frontier-lab` whose maker is outside the included-lab list;
- an alias claimed by two models, or equal to another model's `name`;
- `variant_of` naming a missing id, or a model that is itself a variant;
- a benchmark entry without `harness` or `url`;
- a `catalogue` source whose path is not one of the two snapshot files, or whose `date`
  matches no committed version of that file;
- a bulletin edition URL or path cited as a source.

**Warnings:**

- a model named in the newest edition's table that resolves to no id (every edition's with
  `--all`, every one from a date on with `--since=<date>`), when its maker cell names a
  maker in **Makers**;
- a first-party models.dev entry from a maker in **Makers**, released in the 90 days before
  the snapshot, that resolves to no id: the feed that sees a launch no edition's table named;
- a run in a benchmark snapshot that resolves to no id, which the ranking would
  otherwise drop without a word; on Epoch's boards, only for a model released in the 90
  days before the snapshot;
- a `catalogue` value that disagrees with the first-party entry in the newest snapshot,
  which is the registry's daily fact-check feed;
- a `status` source older than 30 days;
- `name` over 40 characters, a `strengths` entry over 140.

**How the checker reads the rules above where they leave room:**

- Beyond the list, it also rejects a value of the wrong shape (`1M` for a context, a month
  for a date, a modality outside the list), a `line` that belongs to another maker, more
  than two `strengths`, and a benchmark or strength missing any of its keys. Each is a
  rule stated elsewhere in this document.
- Primary release-date sourcing uses **Release-date source policy**, independently of
  category or which other models happen to be seeded.
- `pricing` holds `unknown` only when all three prices do; one sourced price needs a source.
- `benchmarks` and `strengths` carry their own `url`, so they need no entry in `supports`,
  though a source may name them.
- The **leaderboard** warning resolves a run by its API model name without the provider
  prefix, then by its display label, then by the name without a dated build suffix
  (`-1017`). It warns once per board and name. Epoch measures hundreds of models released
  since 2023 that the bulletin never named, and re-runs old ones, so its window is on the
  model's release date, not the run's. Like the unresolved-name warning, it runs only on a
  full sweep.
- The **unresolved-name** warning skips the archive entries the extract classed as not a
  model (chips, results, families), and runs only on a full sweep, not with `--only=`. It
  also skips a row whose maker cell matches none of **Makers**' archive strings, since a
  file for that model would fail the `maker` check; a joint string such as
  `OpenAI / Broadcom` matches.
- The **catalogue** warning resolves an entry by its id, then its display name. It skips an
  entry with no text output (image and video models) and a `-latest` id, which points at
  another entry. A host listing another maker's model, as Mistral lists a DeepSeek build,
  still warns: the fix is an alias on that model's file.
- `--session=<id>` checks one registry run instead of the registry: for each model file
  the run wrote or patched, every web URL it added since `HEAD` (or `--base=<ref>`) must
  appear in a tool result of that run's transcript in `.sessions/`, whole or by every
  distinguishing part, as the bulletin doctor's provenance check reads it. A model file the
  run read back and `doctor` output do not count, since both quote the files under check.
  An unevidenced URL is an error. It proves the URL came from a tool, not that the page
  says what the field claims.
- `--markdown` prints only these three gap warnings (catalogue, unresolved name,
  leaderboard), grouped, and always exits 0. `.github/workflows/registry-gaps.yml` runs it
  after each morning's snapshot and on every push that touches `models/` or `bulletins/`,
  and keeps one open issue, "Model registry gaps", in step with it: created when a gap
  appears, edited when the list changes, a comment naming any new model, closed when the
  list is empty. It reports and never writes a model file.
  With `models/` empty the checker reports nothing to check and exits 0.
- The **snapshot disagreement** warning finds the first-party models.dev entry by the
  model's id or any of its aliases, within its maker's provider. It compares only fields a
  `catalogue` source supports. Until the `match` item of plan-008 adds explicit catalogue
  ids, a model whose id and aliases match no entry is simply not compared.
- A `catalogue` date is looked up with git's pickaxe on the line `"date": "<date>"`, so the
  history must be present: a shallow clone reports every catalogue citation as missing.

## What is deliberately not here

- **Rumours.** A rumour is "lead only" under `docs/source-reliability.md`. If the rumour
  ledger is built, it lives in its own directory with its own contract and resolves
  against this one. A model file only ever records what happened.
- **Countdowns.** A date appears only when a maker or a scoop-tier outlet named one, and
  that belongs to the cycle panel's dated promises, not to a field here.
- **Polymarket odds.** Blocked on the legal question recorded in plan-008. Market rules may
  define a line; the odds are not data in this registry.
- **Engagement.** No Hacker News counts, stars or download figures. Sourcing rule 8 of the
  bulletin task ("engagement is for choosing, never for printing") applies to every
  surface of this site.
- **A free-text description.** The bulletin's `description` field shows what a free-text
  field becomes. `strengths` is one attributed line on purpose.
- **Whether a source says what the field claims.** The checker can prove a source is
  listed against a field and of an accepted kind. It cannot read the page at the other
  end. That gap is the same one the retired article contract named for articles, and it is
  closed the same way: a reader checks the flagship dates by hand at seed time.
