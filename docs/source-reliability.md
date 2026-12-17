# Sources that need a second source

This is a list of outlets whose reporting is **a lead, not a fact**. Nothing here is
banned. Each entry says what the outlet is good for, what it is not good for, and what a
run has to find before its claim can carry an argument.

## Status: a soft rule on trial, 2026-09-26 to 2026-10-03

One task reads this file: `tasks/update-ai-morning-bulletin.md` (sourcing rule 7). The
article tasks read it too until articles were retired on 2026-12-17. The rule is **soft**. A listed source can still be cited alone, as long as it is named in the
sentence and its interpretation stays out of the commentary blocks. `doctor` does not check
any of this yet.

The rule came from a real defect, which is how `docs/bulletin-task.md` says a rule has to
start. 2026-09-24 and 09-25 put Klippenstein's reading of events into the strategic read,
and 09-25 also put it into the Insider take, as a carryover with no new fact (see his
entry below).

**Around 2026-10-03, judge the trial on the editions from 09-26 onward:**

1. **Did the runs follow it?** Grep those editions for each listed host. For every hit,
   check whether a second source sits beside it. Then check whether the outlet's
   interpretation still reached the strategic read, the Big Picture or an Insider take. The
   run summaries in `.sessions/` and the **Listed sources:** lines in `reviews/articles/`
   (removed with the articles; git holds them) say what each run believed it had found.
2. **Did it cost anything?** Look for stories that were dropped, or hedged so heavily they
   say nothing, because a listed source could not be backed up.
3. **Then decide.** One option is to make it hard: `doctor` would warn when a listed host
   is the only link in a strategic read or take. It can count this because both the host
   list and the section boundaries are machine-readable. The other options are to keep it
   soft, or to drop it. Record the numbers and the decision here, next to the rule, the way
   `docs/bulletin-task.md` asks.

## What an entry is not

It is not a bias rating. A partisan outlet with good documents belongs off this list, and a
neutral-sounding outlet that only repackages other reporting belongs on it. The question
is narrower: **when this outlet is the only one saying something, how much can a
bulletin build on it?**

## The tiers

- **Lead only.** Never the sole source for a factual claim. Find the underlying document
  or an independent outlet, or drop the claim.
- **Documents yes, framing no.** The primary material the outlet publishes or links
  (filings, letters, posts, PDFs) can be cited directly as what it is. The outlet's
  characterization of that material is its opinion: attribute it by name and keep it out
  of strategic reads and Insider takes, unless a second outlet makes the same reading.
- **Scoop tier.** Reliable, but often first and alone on a story. Attribute ("per X,
  citing unnamed sources"), and do not promote it to settled fact until a second outlet
  or the subject confirms it.

## Entries

### Ken Klippenstein — `kenklippenstein.com` (KlipNews, Substack)

**Tier: documents yes, framing no.** Assessed 2026-09-25.

- **Who.** An independent national-security reporter, formerly at The Intercept (resigned
  April 2024), The Nation and The Young Turks. His KlipNews newsletter, co-founded with
  William M. Arkin, is built on FOIA requests and leaked documents.
- **Track record.** No failed professional fact-checks were found. Media Bias/Fact Check
  rates KlipNews *Left, Mostly Factual, Medium Credibility*: factual because the reporting
  is document-based, marked down for "pointed editorializing and provocative language".
  AllSides rates him *Lean Left*, with low confidence. In 2020 the Columbia Journalism
  Review described him as a go-to reporter for sensitive government documents.
- **Why he still needs a second source.**
  1. He publishes what other outlets decline to, by design. That includes the hacked
     Trump-campaign dossier on JD Vance (September 2024, with Vance's address and most of
     his Social Security number unredacted) and the Luigi Mangione manifesto (December
     2024). That is an editorial choice, not an error, but it means "no one else has it"
     is the normal state of his stories rather than a warning sign.
  2. The framing is the product. Headlines and ledes interpret the documents, and that
     interpretation is openly adversarial toward the national-security state.
  3. He is a known prankster on social media, and several public figures have been taken
     in by his joke posts, so a Klippenstein **post** is weaker evidence than a
     Klippenstein **article**.
- **How it went in the archive.** "Feds Target AI Critics As 'Foreign Agents'" (cited
  2026-09-24, carried over on 09-25) holds up on its documents:
  - The DOJ notice is real: a 2026-09-16 release on Foreign Agents Registration Act (FARA)
    liability for public demonstrations, also analysed by the law firm Paul Hastings.
  - Trump's Truth Social posts are linked directly.
  - The committee letters exist. The House Science Committee wrote on 2026-09-10 to
    Indivisible, the Sierra Club, 350.org and Oil Change International. Energy and
    Commerce wrote on 2026-06-04 to the FBI and the President's Council of Advisors on
    Science and Technology (PCAST).

  **The weak joint is the connection between them.** The DOJ notice names no movement, and
  linking it to AI critics is Klippenstein's reading, based on timing. Both editions still
  put the summary "the administration is framing AI critics as foreign agents" into the
  strategic read. On 09-25 it also went into the Insider take, as a carryover with no new
  fact.

## Candidates, not yet assessed

These are hosts cited in `bulletins/`, plus one that turned up while researching the
entry above, that look like they could belong here. None has been checked yet. Each one
needs the same treatment as the entry above before it is listed.

- `provenbrief.com`: a web-search summary described it as AI-produced. Not confirmed.
- `investing.com`, `timesofindia.indiatimes.com`, `m.economictimes.com`: often
  aggregate or rewrite reporting that first appeared elsewhere. Find and cite the
  original instead.
- `en.sedaily.com`: Korean business daily. Its industry scoops need confirming.
- `x.com` / `twitter.com` posts: sourcing rule 3 in the bulletin task already
  covers what a comment proves. A post by a named party is primary for what that party
  said and for nothing else.
- Partisan committee press releases and advocacy reports (for example the Bitcoin Policy
  Institute and American Energy Institute reports on "foreign funding"): primary for what
  the committee or group claims, never for the claim itself.
