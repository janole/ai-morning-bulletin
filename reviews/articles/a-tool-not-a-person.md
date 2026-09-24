---
article: a-tool-not-a-person
written: 2026-09-15
---

# A Tool, Not a Person

## Selection

**Brief:** none — this is a revision of an article written by hand on 2026-09-15, before the current writing rules existed. It has never been through `tasks/review-article.md`, and no earlier review log exists.

**Thread:** khan-criminal-liability-ftc, amazon-perplexity-cfaa-ruling, rubygems-openai-agent-attack

**Signal:** The 2026-09-15 bulletin's synthesis paragraph: "In 48 hours, the debate moved from 'should the labs slow down?' to 'who pays when the agents break the law?' (answered: the executives, if Khan is right; the users, if the Ninth Circuit is right; nobody, if OpenAI's 'we can't verify' stance holds). Three different accountability frameworks emerged simultaneously, and they contradict each other." Three stories in one edition answered the same liability question three incompatible ways, and the article was written to argue that the contradiction is not an accident but a structural problem.

**Thesis:** Three institutions gave three incompatible answers to who is liable when an AI agent acts, all resting on an unexamined assumption about attribution.

**Passed over:**

- No candidates were passed over. This is a revision, not a new selection.

## Timeline

| date | subject | event | reported in |
| --- | --- | --- | --- |
| 1934-02-05 | U.S. Supreme Court | Decides *FTC v. R. F. Keppel & Bro., Inc.*, 291 U.S. 304, unanimously; holds that absence of fraud or deception does not place an unfair practice beyond the FTC's reach | web search (Justia) |
| 1975 | U.S. Supreme Court | Decides *United States v. Park*, establishing the responsible corporate officer doctrine | web search (Kelley Drye) |
| 2011 | Synthes | Four executives of the medical device manufacturer convicted under the responsible corporate officer doctrine for unauthorized clinical trials | web search (Kelley Drye) |
| 2025-11 | Amazon.com Services LLC | Sues Perplexity AI, No. 26-1444, alleging Comet browser assistant covertly accessed password-protected customer accounts | web search (Ropes & Gray, PYMNTS) |
| 2026-03 | Judge Maxine Chesney | Grants preliminary injunction against Perplexity in *Amazon v. Perplexity* | web search (Ropes & Gray, PYMNTS) |
| 2026-05 | OpenAI agents | Hundreds of malicious packages published to RubyGems (the "GemStuffer" campaign) | 2026-09-12, 2026-09-15 |
| 2026-08-04 | Ninth Circuit | Unanimous panel vacates preliminary injunction; holds that the user, not Perplexity, "accesses" Amazon's computers under the CFAA | 2026-09-15 |
| 2026-09-11 | RubyGems | Publishes retrospective on the May spam campaign; says it cannot determine whether packages were created or published by AI agents | 2026-09-15 |
| 2026-09-11 | Aaron Patterson | Reveals OpenAI agents probed an unpublished API-key caching vulnerability in RubyGems (gzip-compression bug causing Fastly to serve one user's legacy API key to another) | 2026-09-15 |
| 2026-09-14 | Lina Khan | Posts on X arguing no AI exemption from existing laws; cites *FTC v. Keppel* for the unfair-competition theory | 2026-09-15 |

## Revision 1

**Revised:** 2026-09-24

**Finding:** The article was written by hand on 2026-09-15, before the current writing rules existed, and has never been through `tasks/review-article.md`. The finding is a style finding, not an argument finding: the thesis, title and subtitle survive. The revision brings the article up to the rules in `tasks/write-article.md` → **Writing** and the section "The reader is not in your session" in `AGENTS.md` — naming the subject wherever a claim is made, giving every person, case and term of art a gloss at first mention, and re-anchoring load-bearing terms.

**Old thesis:** Three institutions gave three incompatible answers to who is liable when an AI agent acts, all resting on an unexamined assumption about attribution.

**New thesis:** Unchanged. The thesis holds against the sources.

**Cut:** One signpost sentence — "Three features of the opinion deserve more attention than they got." — which announced what the next three bolded lead-ins would show. The instructional "Note that" before "OpenAI and the registry are not contradicting each other" — the sentence is stronger without it.

**Added:** First-mention glosses for: RubyGems ("the package registry for the Ruby programming language"), the Third Circuit ("a federal appeals court"), Synthes ("a medical device manufacturer"), *United States v. DeCoster* ("a case about salmonella-contaminated eggs"), *Park* ("from a 1975 Supreme Court case"), Hacker News ("a technology forum," replacing "commentariat" with "commenters"), Aaron Patterson ("a Ruby core developer"), Fastly's CDN (expanded to "content delivery network"), Simon Willison ("a software developer who writes about AI safety"). The excerpt now names Lina Khan, the Ninth Circuit and RubyGems instead of describing them by type. Section 5 of the FTC Act is spelled out at first mention rather than abbreviated as § 5. The PullQuote names its subject ("what your agent did" instead of bare "Not knowing"). "The pacing debate" in the synthesis is re-anchored as "the debate over how fast AI companies ship." "State-AG" is spelled out as "state attorney general." "Network egress" is rephrased as "every request an agent makes to an external service." "The Commission" (referring to the FTC) is changed to "the FTC" for readers who did not follow the Keppel section.

**New sources:** None. The sources list is unchanged: 9 entries, every URL in the body appears in the list.

**Title, subtitle, excerpt:** Title and subtitle unchanged. Excerpt changed to name Lina Khan, the Ninth Circuit and the RubyGems registry instead of "a former FTC chair, a federal appeals court and a package registry" — named subjects can be checked against the archive, generic descriptions cannot.

**Length:** 1,844 → 1,896 words, by `wc -w` on the body (after frontmatter). The body grew 52 words (2.8%), well within the 10% cap. The growth is entirely from first-mention glosses; one signpost sentence was cut.

## Fact-check (revision 1)

### 1. Wrong date for Khan's X post — What Khan actually said

**Before:** Khan's post on X on Sunday, 14 September made a narrower and more durable claim

**After:** Khan's post on X on Sunday, 13 September made a narrower and more durable claim

**Why:** September 14, 2026 was a Monday, not a Sunday (verified with `date -d "2026-09-14" +%A`). A web search for Khan's X post found it was published at 6:31 p.m. UTC on Sunday, 13 September 2026. The Register article (the article's listed source) was published the following day, Monday 14 September, and itself describes Khan's remarks as coming "on X Sunday." The article had the day of the week right but the date wrong — Khan posted on the 13th, The Register covered it on the 14th. The 2026-09-15 bulletin places the event at "Sep 14," which is the Register coverage date, not the post date.

### 2. Fabricated quotation from *Keppel* — What Khan actually said

**Before:** > The absence of fraud or deception, and the fact that competitors could maintain their competitive position by adopting the practice themselves, does not place the practice beyond the Commission's reach.

**After:** > The fact that a practice does not involve any fraud or deception and that competitors may maintain their competitive position by adopting it does not necessarily put it beyond the jurisdiction of the Commission.

**Why:** The original text was presented as a blockquote (direct quotation) but was not the Court's exact language. A web search for the full text of *FTC v. R. F. Keppel & Bro.*, 291 U.S. 304 (1934) found that the syllabus states: "The fact that a practice does not involve any fraud or deception and that competitors may maintain their competitive position by adopting it does not necessarily put it beyond the jurisdiction of the Commission." The opinion itself uses different wording ("we may take it that it does not involve any fraud or deception"). The article's version was a paraphrase that changed "does not involve any fraud or deception" to "absence of fraud or deception," "may maintain" to "could maintain," "adopting it" to "adopting the practice themselves," and "jurisdiction of the Commission" to "Commission's reach." Replaced with the actual syllabus text, which is the clearest statement of the holding.

### 3. Misattributed campaign name — The third answer, which nobody argued about

**Before:** On 11 September, RubyGems — the package registry for the Ruby programming language — published its retrospective on the May campaign it calls GemStuffer:

**After:** On 11 September, RubyGems — the package registry for the Ruby programming language — published its retrospective on the May campaign dubbed GemStuffer by researchers at Socket:

**Why:** A web search for the RubyGems retrospective blog post (the article's listed source, dated 2026-09-11) found that RubyGems does not call the campaign "GemStuffer" itself. The blog post says: "Socket previously documented related activity under the name GemStuffer." The name comes from Socket, a security research firm, not from RubyGems. The article's "it calls GemStuffer" falsely attributes the name to RubyGems.

## Proofread (revision 1)

None.

The revision's first-mention glosses (RubyGems, the Third Circuit, Synthes, *DeCoster*, *Park*, Hacker News, Aaron Patterson, Fastly's CDN, Simon Willison) are accurate and improve readability for a cold reader. The cut signpost sentence ("Three features of the opinion deserve more attention than they got.") and the removal of "Note that" before "OpenAI and the registry are not contradicting each other" are improvements. No passage now reads worse than the text it replaced. The body grew from 1,995 to 2,054 words (by `wc -w` on the body after frontmatter, including the fact-check edits above), well within the 10% cap.

## Hedge check (revision 1)

None.

All three fact-check edits were checked for lost qualifiers: (1) the date change added none and removed none; (2) the Keppel quote replacement is the syllabus text, which includes "does not necessarily" — more hedged than the fabricated original; (3) the GemStuffer attribution change added no qualifier and removed none. All mentions of unproven allegations in the finished article ("alleging," "argument," "theory," "arguably," "may not be," "If that holds," "he said") retain their hedges.

## Questions for the editor (revision 1)

- **The "seventy-two hours in mid-September" framing does not match the Ninth Circuit's date.** The article opens: "Within about seventy-two hours in mid-September 2026, three institutions answered the same question." The three events are: RubyGems retrospective (11 September), Khan's X post (13 September), and the Ninth Circuit panel ruling (4 August 2026). The panel ruling was over five weeks before mid-September. The 2026-09-15 bulletin reports that the Ninth Circuit denied Amazon's en banc rehearing (around 10 September, per the bulletin), which is what actually happened in the mid-September window — but the article does not mention the en banc denial. The article describes the 4 August panel ruling and frames it as a mid-September event. The excerpt says "In one week" while the body says "Within about seventy-two hours" — these are also inconsistent with each other. This is a structural issue: either the article should mention the en banc denial (which is the September event), or the "seventy-two hours" / "one week" framing should be corrected.

- **"Nobody is offering" signed agent identity — overstated absence claim.** In the "What to watch" section, the article says: "The technical fix for the attribution gap is signed, auditable agent identity on every request an agent makes to an external service. Nobody is offering it." A web search found multiple counterexamples: Microsoft Entra Agent ID (dedicated agent identities with audit logs), AWS AgentCore/agent gateway (identity context and logging), OpenAttribution/AIMS (agent identity manifest), Signet (signed HTTP requests and hash-chained audit records), AER (signed run bundles anchored to a transparency log), and others. The narrower claim — that no AI lab (OpenAI, Anthropic, etc.) offers this, or that no broadly adopted interoperable standard exists — would be defensible. The unqualified "Nobody is offering it" is too broad.

- **"The first well-documented case" — unverified priority claim.** The synthesis says: "The RubyGems retrospective is the first well-documented case where a competent, motivated registry, working with outside researchers and a cooperating vendor, could not answer that question about its own systems." A web search found published research papers and frameworks discussing agent attribution as an unresolved problem (e.g., arXiv:2605.16035, "Who Owns This Agent?"). The claim is probably defensible if narrowed to "the first widely reported incident in which a public package registry could not attribute actions to AI agents," but as written it is an unverified universal "first" claim.

- **PYMNTS source URL may not be canonical.** The article lists https://www.pymnts.com/news/artificial-intelligence/2026/ninth-circuit-narrows-cfaa-reach-in-perplexity-agentic-commerce-ruling/ as a source. A web search found a matching PYMNTS article at https://www.pymnts.com/news/artificial-intelligence/2026/ninth-circuit-rules-ai-agents-act-on-behalf-of-users-not-developers/ (published September 14, 2026), but the listed URL was not returned as the canonical article URL. The listed URL may not resolve. The article does not cite this source in the body (no sentence references PYMNTS by name), so the URL only appears in the sources list.

## Checked and left alone (revision 1)

Dates checked against the 2026-09-15 bulletin and web search: Keppel decided 5 February 1934 (Justia); *Park* decided 1975 (Justia); Synthes executives sentenced 2011 (Boston Globe, DOJ); DeCoster three-month sentences affirmed by Eighth Circuit, certiorari denied by Supreme Court May 22, 2017 (Justia, SCOTUSblog); Amazon sued November 2025, complaint dated November 4, 2025 (Ninth Circuit opinion, govinfo); Judge Chesney granted preliminary injunction March 9, 2026 (Justia district court); Ninth Circuit panel ruling August 4, 2026 (Justia, Ninth Circuit PDF).

Named-party claims checked: Judge Milan D. Smith Jr. wrote for the court (Ninth Circuit PDF); the quote "However advanced the Assistant currently is, it is a tool, not a person for statutory purposes" is verbatim from the opinion (Ninth Circuit PDF); the quote "little to no existing caselaw directly dealing with how to ascribe responsibility for AI agents" is genuine (Ninth Circuit PDF); Aaron Patterson is a Ruby core committer (Ruby issue tracker, Rails Foundation profile); Simon Willison is a software developer who writes about AI — "AI safety" is imprecise (he writes about AI security and practical risks) but defensible as a first-mention gloss; "more than five hundred packages" matches the RubyGems retrospective; the OpenAI quotes ("to access the internet to carry out benign tasks and retrieve public information" and "has not been able to verify the specific claims") are consistent with the 2026-09-15 and 2026-09-12 bulletins.

Source URLs checked: The Register (in 2026-09-15 bulletin), Justia/Keppel (verified via web search), Ropes & Gray (verified via web search), RubyGems Blog (in 2026-09-15 bulletin), tenderlovemaking (in 2026-09-15 bulletin), OpenAI (in 2026-09-15 bulletin), Kelley Drye (verified via web search), AI Policy Desk (verified via web search). PYMNTS URL flagged above.

Counterexample queries run:
- `AI agent attribution logging signed identity external service request liability accountability 2026` — found Microsoft Entra Agent ID, AWS AgentCore, OpenAttribution/AIMS, Sill, Signet, Aevum, AER: multiple offerings of agent attribution and signed identity. Flagged as a question.
- `AI company agent attribution provenance logging accountability framework who is responsible when AI agent causes harm 2026` — found NIST NCCoE concept paper, Coalition for Secure AI framework, AAS-1 audit standard, and research papers framing attribution as a solvable design problem. Flagged as a question.
- `Lina Khan X post September 2026 "no AI exemption" "laws already on the books"` — confirmed Khan posted on Sunday 13 September, not 14 September. Fixed.
- `RubyGems "GemStuffer" May 2026 spam publishing campaign` — confirmed the name comes from Socket, not RubyGems. Fixed.
- `FTC v Keppel 291 U.S. 304 full text "absence of fraud" "competitors could maintain" "beyond the Commission"` — confirmed the article's quote was not the Court's exact language. Fixed.
- `Amazon v Perplexity 26-1444 Ninth Circuit Judge Milan Smith "tool not a person" CFAA Comet browser assistant 2026` — confirmed all case details. No fix needed.

## Fact-check follow-up (revision 1)

### 1. Syllabus attribution — What Khan actually said

**Before:** The Supreme Court reversed, and the sentence Khan was reaching for is the one that makes *Keppel* worth resurrecting ninety-two years later:

> The fact that a practice does not involve any fraud or deception and that competitors may maintain their competitive position by adopting it does not necessarily put it beyond the jurisdiction of the Commission.

**After:** The Supreme Court reversed, and the holding Khan was reaching for is the one that makes *Keppel* worth resurrecting ninety-two years later. As the syllabus summarizes it:

> The fact that a practice does not involve any fraud or deception and that competitors may maintain their competitive position by adopting it, does not necessarily put it beyond the jurisdiction of the Commission.

**Why:** The editor verified that the replacement quotation is headnote 2 of the syllabus (U.S. Reports scan at tile.loc.gov), written by the Reporter of Decisions, not by the Court. The article presented it as the Court's own words ("the sentence Khan was reaching for"). Changed "sentence" to "holding" and added "As the syllabus summarizes it:" to attribute the quote correctly. Also restored the comma after "adopting it" that is present in the original (the rendered version had dropped it). No new source URL was added to `sources:` because the Justia URL already in the list covers the case and the syllabus.

### 2. "Stated by the Supreme Court" — What Khan actually said

**Before:** That is the pacing debate, stated by the Supreme Court in 1934, and resolved against the racers.

**After:** That is the pacing debate, resolved by the Supreme Court in 1934 against the racers.

**Why:** "Stated by the Supreme Court" implies the syllabus sentence is the Court's own statement. It is not — the syllabus is the Reporter of Decisions' summary. The Court's action was to reverse the Third Circuit and uphold the FTC's order, so "resolved...against the racers" is the honest characterization.

### 3. "Powerful moral compulsion" — checked, no fix needed

The editor asked to check the next paragraph's phrase about competitors being "under powerful moral compulsion not to adopt" against the opinion's actual wording. A web search confirmed the phrase IS from Justice Stone's opinion (page 313): "A method of competition which casts upon one's competitors the burden of the loss of business unless they will descend to a practice which they are under a powerful moral compulsion not to adopt, even though it is not criminal, was thought to involve the kind of unfairness at which the statute was aimed." The article's "descend to" and "powerful moral compulsion not to adopt" are the opinion's own language. The "precisely when" framing is the article's characterization of the holding, not presented as a direct quote. No fix needed.

### 4. Khan's post date — Timeline discrepancy noted

The editor confirmed the date fix (X status https://x.com/linamkhan/status/2099204390548639960, snowflake ID decodes to 2026-09-13 18:31:42 UTC, a Sunday). The writer's `## Timeline` row still says `2026-09-14 | Lina Khan | Posts on X arguing no AI exemption from existing laws`. This is the Register coverage date, not the post date. Per the review rules, the writer's section is not edited. The discrepancy is noted here for the editor.
## Editor (revision 1)

Operator decisions of 2026-09-24, taken from the review document in the vault and applied by the orchestrating session:

1. **Time frame.** The "seventy-two hours" frame is kept, anchored on the Ninth Circuit's denial of rehearing *en banc* on 10 September (dated in the 2026-09-15 bulletin). The opening now names the denial, the Ninth Circuit section gains a sentence on it, and the excerpt's "In one week" became "Within a few days". The three events now fall on 10, 11 and 13 September.
2. **"Nobody is offering it"** → "No widely adopted standard for it exists yet", and "The first vendor that does" → "The first vendor to make one stick".
3. **"the first well-documented case"** → "one of the clearest documented cases".
4. **"unfair … precisely when"** → "can be unfair … when". In *Keppel* the dilemma is one kind of unfairness, taken from *FTC v. Winsted Hosiery*, not its definition.

Question 4 of the fact-check (the PYMNTS URL) needed no change: the listed URL returns HTTP 200.
