---
title: Update the model registry — file the models it has not caught up with
type: task
launch:
    subject: session
    profile: registry
    model: glm-5.2:cloud
    cwd: .
tags:
  - models
  - registry
---

# Update the model registry

The model registry is `models/`, one YAML file per model, rendered at `/models/`. It is
written by hand, and it falls behind: GPT-6.2 Astra and Sol launched on 2026-11-17 and had
no file days later. `pnpm run doctor:models` lists every such gap. This task closes as
many as it can **with sources**, and records the rest so a human can decide them.

Run it with `pnpm run registry:run`. It runs by hand, after the morning bulletin.

**The contract is `docs/model-registry-contract.md`. Read all of it before writing
anything.** It defines every field, which kinds of source each field accepts, and the
release-date policy. This file only says how to work through the gap list. Where the two
disagree, the contract wins.

## What this run may write

- **New files** `models/<id>.yaml`, with `fs_write`.
- **Aliases on existing files** in `models/`, with `fs_patch`. Change nothing else in an
  existing file.
- **One run log**, `reviews/models/YYYY-MM-DD.md` (today's date), with `fs_write`. If that
  file already exists, an earlier run wrote it today: name yours `YYYY-MM-DD-2.md` (or the
  next free number) and never overwrite it.

Write every path **relative to the repository root**, exactly as above. The approval policy
matches the path literally and refuses an absolute one.

Do not edit anything else: not the contract, not `scripts/`, not `bulletins/`. When a gap
needs one of those changed (a new line in the **Lines** table, an entry in `NOT_A_MODEL`),
say so in the run log. Do not commit. The run ends with uncommitted files, and a human
reads them before they are committed.

## Tools

- `pnpm run doctor:models` and its options, to list the gaps and to check your files.
- `pnpm run catalogue -- --maker=<maker> --id=<models.dev id>` prints the maker's own
  models.dev entry and the snapshot date to cite it by. `--search=<text>` finds entries whose
  id or name contains the text. Use this, not `grep`, on `data/snapshots/models-dev.json`:
  the file lists most models twice, and the second copy is a reseller's.
- `web_search`, to find the maker's own pages: announcement, model page, API changelog,
  pricing page.
- `browser_navigate` then `browser_scrape`, to read one of those pages in full. Use
  `browser_scroll` when a long page is cut off, `browser_snapshot` when the scrape comes back
  empty, and `browser_close` when you are done with the model. Some makers' sites refuse a
  headless browser; fall back to what `web_search` said and note it in the run log.
- `fs_read`, `fs_ls`, `grep`, `cat`, to read the contract, the existing model files and the
  bulletins.

**A field may cite a page only for what you read on it**, in a `browser_scrape` result or a
`web_search` result. A source's `url` is a page you opened or a search returned. **Never
write a URL you built yourself or remember.** A bulletin edition can point you to the right
page, but it is never a source itself (the contract says why), and its link counts only
once you have opened it. Prefer the page to the snippet: a snippet can be stale or cut off
mid-number, so when the two disagree, the page wins.

Two things the browser does that a reader would not expect:

- **It may land on a translated page.** The browser asks for English, but a site can still
  redirect by location (openai.com sent this machine to `/de-DE/` before it asked). Read the
  translation, but cite the URL you navigated to, not the one it redirected to.
- **An announcement often has no date in its text.** OpenAI's GPT-6.2 page says only "from
  today" ("Ab heute"). **"Today" is the page's publication day, never the day you read it.**
  Take the date from a dateline the page shows, or from the maker's API changelog, release
  notes or blog index, which list dates, and cite the page that prints it. A date from a
  search summary or the catalogue is a lead, not a primary source. If no maker page prints
  one, the field is `unknown`. (Kimi K3.1 Pro's post is undated; the catalogue said Oct 23,
  Moonshot's blog index says Oct 24.)

## Procedure

### 1. List the gaps

Run, with the date 30 days before today:

```bash
pnpm run doctor:models -- --markdown --since=YYYY-MM-DD
```

It prints three lists: models in the models.dev catalogue, names in a bulletin's "Models on
the move" table, and runs on a benchmark board, each with no model file. One model often
appears in all three under slightly different spellings. Fold those into one candidate.

### 2. Sort every candidate into exactly one group

- **New model**: a model from one of the 15 makers in the contract's **Makers** table,
  different weights from every existing file. It gets a file.
- **Alias**: another name for a model that already has a file. A dated snapshot
  (`-1017`), a speed or service tier (`Ultrafast`, `Highspeed`, "fast mode"), a reasoning
  mode (`Pro`, when the maker says it is not a separate model), a different spelling, or
  another host's listing of that maker's model. Check `models/` before deciding a candidate
  is new: `grep -ril "<name>" models/`.
- **Not a model**: an API, a product, a chip, a feature, a benchmark result, a family name
  ("GPT-6"), a robotics, video, image, speech or embedding model outside the registry's
  general-purpose scope, a model its maker had already deprecated or retired before it had
  a file here (o3; see the contract's "No deprecated back-catalogue"), or a name the
  bulletin parser split badly. It gets no file. List it
  in the run log as a proposed `NOT_A_MODEL` entry.
- **Unclear**: you cannot tell from the maker's own pages which group it is in. It gets no
  file. List it in the run log with what you found.

**An existing file's note outranks your guess.** If a source note already says a question
is open ("whether it is the same weights is not stated"), do not settle it without a new
page that answers it. Put the name under **Unclear** instead.

When a short name would become ambiguous (the contract's `Astra` example under `aliases`),
follow the contract and name the case in the run log.

### 3. Pick what to file this run

File **at most eight new models**. A file with a few fields well sourced is better than
twelve thin ones, and a human has to read every line you write. Take them in this order:

1. models in both the catalogue list and a bulletin table;
2. then by release date, newest first.

Aliases have no limit: add every one you are sure of.

### 4. Write each new model

For each one:

1. **Copy the shape of an existing file from the same maker,** ideally the same line
   (`models/gpt-6-1-sol.yaml` for the next GPT Sol). Every field is written out, in the
   contract's order.
2. **Read the catalogue entry** with `pnpm run catalogue`. It can back `context`,
   `max_output`, `modalities`, `tool_use`, `pricing`, and `released` for a line outside the
   release-date policy. Cite it as
   `{ title: models.dev, url: data/snapshots/models-dev.json, publisher: models.dev, kind: catalogue, date: <the cite date it printed>, supports: [...] }`.
3. **Find the maker's own pages** with `web_search`. They back `name`, `status`,
   `announced` and `open_weights`, and `released` for a line under the release-date policy
   (`gpt-astra`, `gpt-sol`, `claude-*`, `gemini-pro`, `glm`, `grok`, `kimi`, `muse-spark`,
   `qwen-max`). Where the maker's page and the catalogue disagree on a spec or a price, the
   maker's page wins; say so in the source's `note`.
4. **A number must be the number its source prints.** When the maker writes "1M tokens" and
   the catalogue gives `1048576`, either write `1000000` and cite the maker, or write
   `1048576` and put `context` in the catalogue source's `supports`. Never write one source's
   number under the other's name. (Muse Ember's first file did exactly that.)
5. **Write `unknown` for anything you could not source.** The contract says a blank cell is
   better than a guessed one, and a field nobody sourced must never look like one somebody
   checked. A date known only to the month is `unknown`.
6. **The taxonomy fields need no source, but follow the contract:**
   - `line`: an id from the **Lines** table. If the model's family is not there (a first
     Claude Haiku, a new Gemini 4 tier), write `line: none` and propose the line in the run
     log.
   - `variant_of`: the base model's id when the maker describes this one as trained from
     it, otherwise `none`.
   - `tier`: `frontier-lab` for a general-purpose model from an included maker, `other`
     for a specialised one.
   - `aliases`: the API id, the catalogue id, and every spelling the gap list used for it.
7. **Leave `benchmarks: []` and `strengths: []`.** The independent rankings are computed
   from the snapshots, and a vendor score needs its harness, which is a separate pass.
8. **Check the file:** `pnpm run doctor:models -- --only=<id>`. Fix every error before you
   move on. An error means a field claims something its sources do not back. Fix it by
   adding the missing source or by writing `unknown`, never by removing a source.

### 5. Check the whole registry

Run `pnpm run doctor:models`. It must report **0 errors**, and the models you filed or
aliased must no longer appear among its warnings. Warnings about models you did not file
are expected.

### 6. Write the run log

`reviews/models/YYYY-MM-DD.md`, with these sections, each a short list:

- **Filed**: each new id, its `released` date and the source that backs it, and any field
  left `unknown` with the reason.
- **Aliases added**: the alias, the file it went on, and why it is not a separate model.
- **Proposed `NOT_A_MODEL` entries**: the name, and one of chip, result, family, product,
  out of scope or misreading.
- **Proposed lines**: a line id, its maker and its first member.
- **Unclear**: the name and what you found.
- **Left for the next run**: new models beyond the eight.

Then stop. Your final message is the same lists, shortened, so the human knows what to read.
