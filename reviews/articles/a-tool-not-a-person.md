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