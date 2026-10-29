# Model leaderboard sources and presentation references

Checked 2026-10-04 for the 54-model registry. This is a source assessment and a proposed
presentation direction, not imported benchmark data or an approved redesign. The current
index remains a flat table sorted by release date. The contract is
[model-registry-contract.md](model-registry-contract.md); the visual system is
[theme-contract.md](theme-contract.md).

The operator wants published results collected from the web. No evaluations, model API
scoring calls or paid benchmark jobs are part of this work.

## The benchmark maintainers' own leaderboards (checked 2026-10-29)

The 2026-10-04 survey below looked at aggregators. This one looked at the leaderboards
the benchmarks' own maintainers run, against the 59-model registry, with one question per
source: is every row the maintainer's measurement, does it cover current models, may it be
republished, and can a script read it? The result is in
[model-registry-contract.md](model-registry-contract.md) under **The independent
leaderboards**: Terminal-Bench 4.0, and Epoch AI's ECI, FrontierMath tiers 1–3 and GPQA
Diamond, which a second pass the same day added after the user asked which other sources
allow reuse.

| Leaderboard | Who measures | Registry models covered | Reuse | Machine-readable | Outcome |
| --- | --- | --- | --- | --- | --- |
| Terminal-Bench 4.0 | maintainers only; community submissions closed | 21 in the repository, 23 on the Hub page | Apache-2.0 repository | one JSON per row | **ranked** |
| Epoch AI benchmarking hub | Epoch, its own harness, a log per run | ECI 40, FrontierMath 37, GPQA Diamond 36 | CC BY 4.0, attribution required | ZIP of CSVs | **ranked** (three boards) |
| ARC-AGI-3 (ARC Prize) | ARC Prize, two named harnesses | 17 | terms forbid automated access and aggregation | yes, JSON | parked: needs permission |
| OSWorld-Verified | maintainers, unified setup | a few; newest row 2026-08-01 | no licence on the results | `.xlsx` | not pursued |
| SWE-bench (experiments repository) | submitters, verified by maintainers | some | no licence on the results | yes | not pursued |
| SWE-bench Pro (Scale) | Scale | about one; newest rows Muse Spark 1.1, GPT-5.4 | not checked | no | behind the registry |
| LiveBench | maintainers | some | no licence on the results | yes | not pursued |
| Aider polyglot | maintainer | few current models | — | YAML | stale |
| METR time horizon | METR | none since 2026-05 | not checked | YAML | "no longer actively updated" |
| Text Arena (arena.ai, formerly LMArena) | crowd preference votes | likely many | not checked | behind a Cloudflare bot check | not automatable |

**Terminal-Bench 4.0.** The leaderboard renders on the
[Harbor Hub](https://hub.harborframework.com/datasets/terminal-bench/terminal-bench/latest?tab=leaderboard&leaderboard=4-0-0),
but its rows are files in
[`harbor-framework/terminal-bench/leaderboard/submissions`](https://github.com/harbor-framework/terminal-bench/tree/main/leaderboard/submissions),
an Apache-2.0 repository. `leaderboard/SUBMIT.md` says "Community submissions are
currently closed for Terminal-Bench 4.0. Only submissions run by the maintainers will be
added", which is what makes each row independent. Each file carries the agent and its
version, the reasoning effort, accuracy with a 95% half-width, trial count, tokens and
cost. The Hub's own terms make results its customers' content and grant no reuse right,
which is why the snapshot reads the repository and not the page. The Hub shows 35 rows
against the repository's 21 files: effort sweeps, and GPT-6 Astra and Grok 4.7, which have
no file. Terminal-Bench 5.0 ("new tasks") is a milestone, not a release.

**Epoch AI.** The [benchmarking hub](https://epoch.ai/benchmarks) offers its data as one
download, `https://epoch.ai/data/benchmark_data.zip`, under CC BY 4.0, with the citation
"Epoch AI, ‘Capabilities & benchmarking’. Published online at epoch.ai. Retrieved from
‘https://epoch.ai/benchmarks’". The ZIP holds one CSV per benchmark Epoch runs itself, a
`benchmark_metadata.csv` naming each one's score column, random baseline and ceiling, and
the Epoch Capabilities Index in `epoch_capabilities_index/eci_scores.csv`. It also holds
`*_external.csv` files, which are other projects' leaderboards collected by Epoch. Those
are those projects' data under their own terms, so the snapshot never opens them. Three
boards were taken:

- **ECI**, Epoch's index fitted from scores on over 50 benchmarks, so a model with patchy
  coverage still gets a place. Its published interval has no stated confidence level, which
  is why the registry calls it a margin and not a 95% interval.
- **FrontierMath tiers 1–3** (the `_v2` file), research mathematics; the hardest board at
  the top that is not yet saturated.
- **GPQA Diamond**, graduate-level science multiple choice. Close to saturation: Epoch's
  ceiling is 97% and the leader is within a point of it. It is kept because it is the one
  science board and because the combined score rescales it from its 25% guessing floor.

FrontierMath tier 4, SWE-bench Verified, OTIS mock AIME, SimpleQA Verified and the puzzle
boards are in the same ZIP and could be added the same way. They were left out to keep the
table readable, and SWE-bench Verified because Terminal-Bench already covers agentic coding.
Model versions carry the effort as a suffix (`gpt-6.1-sol_max`), which the snapshot splits
off; a dated build (`deepseek-v4.1-flash-1017`) is matched by dropping the date.

**ARC-AGI-3.** Among those that are not licensed for reuse, the best-maintained and the easiest to read: the
[leaderboard](https://arcprize.org/leaderboard) loads `media/data/leaderboard/v3.json`. The
[terms of use](https://arcprize.org/terms) are the obstacle. §3 forbids accessing the
services "through automated or non-human means"; §2 says no content may be "copied,
reproduced, aggregated, republished" without express permission; §4 forbids systematically
retrieving data "to create or compile" a collection. A daily snapshot is the first, a
ranking the second. One copy of the JSON was fetched by script during this survey, before
the terms were read; nothing was kept. **What would unblock it:** written permission from
ARC Prize for an attributed, non-commercial ranking. Until then an individual score can be
cited in `benchmarks` by hand, as the bulletin already does.

**The claim that started this.** On 2026-10-28 the operator saw it said on X that a new
"version 5" benchmark puts Claude Opus 5.5 first. No benchmark at version 5 with a
leaderboard turned up. Terminal-Bench 4.0 does put Opus 5.5 first, at 64.8% ± 3.1, with
Claude Sonnet 5.5's 61.8% ± 2.9 inside that interval; BenchLM's composite "BenchAlign
v5.8" also puts it first, and composites are excluded below. The registry prints the
interval beside the rank for this reason: a first place inside an error bar is a tie.

## Which sites can contribute

### Artificial Analysis: original independent measurements, access conditions matter

The [leaderboard](https://artificialanalysis.ai/leaderboards/models) exposes model
configurations such as reasoning effort and fallback, alongside capability, cost and
runtime measures. Preserve those configurations when matching a result to our model id;
they are evaluation settings, not automatically separate model files.

Its [API documentation](https://artificialanalysis.ai/api-reference) describes a free,
key-authenticated data API with evaluation fields and an attribution requirement. The
documentation's example includes a coding index, LiveCodeBench and SciCode. That example
does not establish current coverage for our models or availability of every test.

The linked [Data Platform Terms](https://artificialanalysiscdn.com/legal/ProDataPlatformTerms.pdf),
version 1.1 dated August 19, 2026, apply to the free API too. Sections 2.3–2.4 distinguish
charts and brief attributed citations from structured data reproduction and customer-facing
data products. Do not assume a free key authorizes populating our public comparison table.
The [website terms](https://artificialanalysis.ai/terms-of-use) also restrict automated
scraping. Preferred next step: settle the intended display rights before integrating its
feed, or use independently licensed original benchmark results instead.

An actionable research lead is its
[Terminal-Bench 4.0 page](https://artificialanalysis.ai/evaluations/terminalbench-4-0): it
describes independent mini-swe-agent runs, pass@1 averaged over three repeats, and links
the benchmark and methodology. It is a separate comparison cohort from our recorded 2.0,
2.1 and 3.0 results. Full result export and reuse have not been verified.

### WhatLLM: useful interface reference, not another independent evaluator

[WhatLLM](https://whatllm.org/) offers task-oriented exploration and priorities such as
value, speed and capability. Its
[methodology](https://whatllm.org/methodology) identifies Artificial Analysis as its
benchmark source and distinguishes provider fetch time, fallback snapshot time and
benchmark measurement time. Its
[terms](https://whatllm.org/terms) permit attributed citation but limit substantial reuse,
derivative works and commercial scraping.

Use it for discovery and interaction ideas. Follow its evaluation provenance upstream;
do not count the same measurement appearing on WhatLLM and Artificial Analysis as two
independent confirmations.

### BenchLM: structured discovery and provenance, with estimates kept separate

[BenchLM's data page](https://benchlm.ai/data) links website JSON downloads for models,
benchmarks, rankings, pricing and runtime data. It describes a separate key-based API/MCP
service. The website exports are CC BY-NC 4.0; commercial dataset use/display requires
additional arrangements. Individual attributed quotations are treated separately. The
page links publisher provenance, whose own permissions still apply.

Its [methodology](https://benchlm.ai/methodology) distinguishes raw benchmark results from
composite ranks. Estimated positions can use lineage and peer priors; these are not
measured benchmark scores. Follow raw rows to the evaluator or maker and preserve that
reporter identity. BenchLM hosting a maker's number does not make it independently measured.

Use its catalogue as a research map and its evidence labels as an interface reference.
Do not import its composite ranking as our own score. Export schemas and row-level
coverage remain unverified: a direct request to the data page returned HTTP 403 in this
session, although the research browser could read its documentation.

### Vellum: compact task views and comparison, individual sourcing needs follow-up

[Vellum's leaderboard](https://www.vellum.ai/llm-leaderboard) groups results by task,
offers two-model comparison, and includes a benchmark glossary. It says its results mix
provider reports with independent evaluations. The inspected tables do not expose enough
per-result provenance and setup detail to classify every score. The broad SWE Bench label
also needs its exact test variant established before mapping to our contract.

Use it to locate missing model/benchmark pairs, then find their original reports. Its
task sections and comparison flow are good structural references; its broad Best Overall
label is not a reason to treat one benchmark as universal capability. Bulk access and reuse
were not established.

## Proposed presentation for this site

Keep the Swiss masthead, typography, grid, rules and scheme tokens. Borrow interaction
patterns rather than a site's visual skin. These recommendations come from inspected
page content and controls; a full visual review of all four references is still pending.

The index's main job is to let a reader choose what to compare without losing the model
identity, provenance or price units. Keep one model row by default, with evaluation
configurations expanded deliberately rather than duplicating every effort setting in
the initial table.

Suggested sequence:

1. Keep the existing release/specification view. Add a benchmark view once research
   identifies comparable cohorts. A benchmark selector names the test version and
   evaluator, for example Terminal-Bench 4.0 — Artificial Analysis, if access permits.
2. Put search, maker, Frontier labs / The rest, open weights and status filters in one
   compact control band. Keep category and open weights independent.
3. Add an explicitly named score column only for the selected cohort. Show the evaluation
   setting beside the score and a source link. Display absent results as Not measured in
   this cohort, without assigning them a rank. State how many visible models have results.
4. Allow selecting two models for a comparison of the same benchmark, settings and units,
   followed by sourced specs and separate input/output prices. Incompatible evaluations
   remain visible with an explanation, without declaring a winner.
5. On a model detail page, retain the existing maker/independent separation and add
   configuration, methodology/version and evaluation date where sourced. Keep retrieval
   date separate. Do not imply that a freshly fetched number was freshly measured.

Later, if comparable benchmark costs are available, a score-versus-cost-per-task plot
can expose tradeoffs. API list price per million tokens is a different quantity and must
not be substituted for measured task cost. Runtime speed belongs to a named serving
endpoint and measurement setup, rather than an immutable model specification.

No composite score, estimated missing values or global best-model badge is proposed.
Sorting should mean ordering within the selected comparable evidence, with the cohort
and data source stated. Visible changes still require local review before pushing main.

## Research next

Record upstream source identity, exact model snapshot, reasoning setting, agent software,
benchmark version/task set, budget and aggregation alongside each result. Preserve native
units. Determine actual coverage before choosing the first sortable benchmark; Terminal-
Bench and SWE-bench remain the initial research priorities. An aggregator is a lead until
the underlying evaluation is identified, and access permission is separate from accuracy.

This assessment does not close benchmark collection for all 54 models. No accounts were
created, no subscriptions purchased, and no benchmark scores were added to model files.
