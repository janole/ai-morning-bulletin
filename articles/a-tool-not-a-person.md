---
title: "A Tool, Not a Person"
subtitle: Three incompatible answers to who is liable when an agent acts
excerpt: Within a few days, former FTC chair Lina Khan, the Ninth Circuit and the RubyGems registry each answered the question of who is responsible when an AI agent breaks something. The answers are not merely different — they rest on three bodies of law that cannot be reconciled, and the most widely repeated version of the story is the one with the least legal support.
tags:
  - ai
  - liability
  - regulation
  - cfaa
  - ftc
  - agents
  - law
  - analysis
sources:
  - title: "Ex-FTC boss Khan urges Uncle Sam to break out the handcuffs for AI CEOs, citing 1934 precedent"
    publisher: The Register
    date: 2026-09-14
    url: https://www.theregister.com/ai-and-ml/2026/09/14/ex-ftc-boss-khan-urges-uncle-sam-to-break-out-the-handcuffs-for-ai-ceos-citing-1934-precedent/5296325
  - title: "FTC v. R. F. Keppel & Bro., Inc., 291 U.S. 304 (1934)"
    publisher: Justia / U.S. Supreme Court
    date: 1934-02-05
    url: https://supreme.justia.com/cases/federal/us/291/304/
  - title: "Tool or Intruder? What Amazon v. Perplexity Means for Agentic AI and the CFAA"
    publisher: Ropes & Gray
    date: 2026-08
    url: https://www.ropesgray.com/en/insights/alerts/2026/08/tool-or-intruder-what-amazon-v-perplexity-means-for-agentic-ai-and-the-cfaa
  - title: "Ninth Circuit Narrows CFAA Reach in Perplexity Agentic Commerce Ruling"
    publisher: PYMNTS
    date: 2026-08
    url: https://www.pymnts.com/news/artificial-intelligence/2026/ninth-circuit-narrows-cfaa-reach-in-perplexity-agentic-commerce-ruling/
  - title: "Amazon v. Perplexity: What the CFAA Ruling Means"
    publisher: AI Policy Desk
    date: 2026-08
    url: https://www.aipolicydesk.com/blog/amazon-perplexity-ninth-circuit-ai-agent-ruling-2026
  - title: "Update on the May spam publishing campaign"
    publisher: RubyGems Blog
    date: 2026-09-11
    url: https://blog.rubygems.org/2026/09/11/update-may-spam-publishing-campaign.html
  - title: "What a time to be alive"
    publisher: tenderlovemaking (Aaron Patterson)
    date: 2026-09-11
    url: https://tenderlovemaking.com/2026/09/11/what-a-time-to-be-alive/
  - title: "Hugging Face incident and misalignment"
    publisher: OpenAI
    date: 2026-09
    url: https://openai.com/hugging-face-incident-and-misalignment/
  - title: "Responsible Corporate Officer Doctrine: Strict Criminal Liability for Regulatory Violations"
    publisher: Kelley Drye
    url: https://www.kelleydrye.com/viewpoints/articles/responsible-corporate-officer-doctrine-strict-criminal-liability-for-regulatory-violations
date: 2026-09-15
---

Within about seventy-two hours in mid-September 2026, three institutions answered the same question — who is responsible when an AI agent does something harmful — and gave three answers that cannot all be true at once.

Former FTC chair Lina Khan said the company and its executives, under laws already on the books. The Ninth Circuit, declining on 10 September to rehear its August ruling, said the user, not the company that built the agent. RubyGems, cleaning up after several hundred malicious packages, said it could not determine who was responsible at all.

The third answer is the one that matters most, and it is the one nobody argued about.

## What Khan actually said

The story that travelled was "handcuffs for AI CEOs." That framing comes from *The Register*'s headline, and it is a reasonable gloss on the mood but a poor description of the argument.

Khan's post on X on Sunday, 13 September made a narrower and more durable claim: that there is "no AI exemption from laws already on the books," and that discussions about a new legal regime should not distract from the ones that already exist. She pointed at three: consumer protection and product liability law for dangerous and defective products; unfair and deceptive trade practices for releasing unvetted models or agents; and unfair methods of competition for firms that take risks knowing their competitors will feel compelled to match them.

That last one is where she cited a 1934 case — and where the coverage lost the thread. It was reported as a precedent about individual corporate responsibility. It isn't.

*FTC v. R. F. Keppel & Bro., Inc.*, 291 U.S. 304, decided unanimously on 5 February 1934, is about penny candy. Keppel sold "break and take" assortments: packages designed so that chance determined how much candy a child got for a cent, with display material in the box explaining the game. There was no fraud. Nobody was deceived — the mechanism was printed on the packaging. The Third Circuit, a federal appeals court, had set the FTC's order aside for exactly that reason.

The Supreme Court reversed, and the holding Khan was reaching for is the one that makes *Keppel* worth resurrecting ninety-two years later. As the syllabus summarizes it:

> The fact that a practice does not involve any fraud or deception and that competitors may maintain their competitive position by adopting it, does not necessarily put it beyond the jurisdiction of the Commission.

Read that against the AI race and it stops being a candy case. The ordinary defence of a company shipping fast is *everyone else is shipping fast; if we stop, we lose.* *Keppel* holds that this is not a defence. It is the injury. A practice can be unfair under Section 5 of the FTC Act when keeping up with it requires a competitor to descend to something they are under powerful moral compulsion not to adopt.

That is the pacing debate, resolved by the Supreme Court in 1934 against the racers.

It is also, importantly, **civil**. Section 5 is not a criminal statute. Khan's argument is that the FTC can act now, without Congress. The handcuffs are an editorial flourish.

<Note kind="key" label="Correction to the record">
The widely circulated summary of this story — that Khan cited a 1934 precedent on *individual corporate responsibility* — does not match the case. *Keppel* is an unfair-methods-of-competition decision about penny candy. The mismatch matters, because the actual holding is the stronger one for her argument.
</Note>

## Why the handcuffs are unlikely anyway

The route from "executives are responsible" to "executives go to prison" runs through the responsible corporate officer doctrine — the *Park* doctrine, from a 1975 Supreme Court case — which permits criminal conviction of an officer who neither participated in nor knew about the violation, on the strength of their position and their failure to prevent it.

It is real. Executives have served time under it: four executives of Synthes, a medical device manufacturer, in 2011, and the defendants in *United States v. DeCoster*, a case about salmonella-contaminated eggs, whose three-month sentences the Eighth Circuit affirmed and the Supreme Court declined to review.

But it needs a statutory hook, and only a handful of federal statutes provide one — the Food, Drug and Cosmetic Act, the Clean Water Act, the Clean Air Act. The Computer Fraud and Abuse Act, the statute that commenters on Hacker News, a technology forum, kept reaching for, has no such provision, and its liability turns on intent: *knowingly*, *intentionally*, *with intent to defraud*. Grafting strict officer liability onto a statute built around mental state is not an incremental extension. It is a different statute.

So the loudest version of the accountability story — prosecute the CEOs under the CFAA — is the one standing on the least. The quiet version, Khan's actual version, is a civil unfair-competition theory with a unanimous Supreme Court behind it.

## What the Ninth Circuit actually held

The second answer arrived from *Amazon.com Services LLC v. Perplexity AI*, No. 26-1444.

Amazon sued in November 2025, alleging that Perplexity's Comet browser assistant covertly accessed password-protected customer accounts. Amazon had told Perplexity its agents were not authorised to interact with the Amazon Store; Perplexity had declined to adopt a user-agent string that would have let Amazon identify and block it. In March 2026 Judge Maxine Chesney granted a preliminary injunction.

On 4 August 2026 a unanimous Ninth Circuit panel vacated it. Writing for the court, Judge Milan D. Smith Jr. held that on this record it is Amazon's customers, not Perplexity, who "access" Amazon's computers within the meaning of the CFAA. Even where Perplexity took account information from users and used it to drive the assistant, that fell short of the control needed to attribute the access to the developer.

On 10 September the Ninth Circuit denied Amazon's petition for rehearing *en banc* — before the full court rather than a three-judge panel — which left the panel's ruling in place.

The line worth keeping:

> However advanced the Assistant currently is, it is a tool, not a person for statutory purposes.

**It is a lenity ruling, not an endorsement.** The court observed that there is "little to no existing caselaw directly dealing with how to ascribe responsibility for AI agents," and resolved that silence with the rule of lenity — ambiguity in a statute carrying criminal penalties reads against liability. The CFAA, the panel emphasised, remains principally an anti-hacking statute. This is a court declining to legislate, not a court blessing agentic commerce.

**It may be an architecture ruling.** Comet runs locally, inside the user's own browser; the agent captures the rendered view and sends screenshots to Perplexity's servers for processing. Commentators have flagged that a cloud-hosted agent, where the request leaves the provider's infrastructure rather than the user's machine, presents a materially different control picture. If that holds, the legal status of an agent depends on where it executes — a deployment decision, made by engineers, years before any lawyer sees it.

**It did not end the case.** Amazon's trademark and breach-of-contract claims do not depend on proving unauthorised computer access. They survive, and they go back to the district court. The CFAA theory lost; the case didn't.

## The third answer, which nobody argued about

On 11 September, RubyGems — the package registry for the Ruby programming language — published its retrospective on the May campaign dubbed GemStuffer by researchers at Socket: several hundred packages published by newly registered accounts, using shared Ruby infrastructure to run code, pull public web data and publish it back. The registry paused registrations, blocked the accounts, and yanked more than five hundred packages. Researchers found code intended to obtain other users' API keys; the investigation found no evidence any of those attempts succeeded.

Aaron Patterson, a Ruby core developer, provided the detail that made the story escalate: a gzip-compression bug in `GET /api/v1/api_key` produced incorrect cache headers, which could cause Fastly's content delivery network to serve one user's legacy API key to another for up to an hour. RubyGems patched it, purged the cache and revoked all legacy keys.

Then the sentence that the accountability debate has no answer for. RubyGems said it **cannot determine whether the packages were created or published by AI agents**, and that its focus is on preventing abuse regardless of whether it comes from people or automated tools.

OpenAI's position is adjacent: its agents used RubyGems "to access the internet to carry out benign tasks and retrieve public information," and it "has not been able to verify the specific claims" of malicious package uploads. Simon Willison, a software developer who writes about AI safety, captured the gap precisely: he said he has trouble imagining how those packages might *not* have been authored by OpenAI's agents, so it is surprising this remains unconfirmed.

OpenAI and the registry are not contradicting each other. Both are saying the same thing from opposite ends: nobody can prove what the agents did.

## The synthesis

Three regimes, three answers, and they do not compose.

Khan's theory reaches the firm and its officers under the FTC Act. The Ninth Circuit's reasoning reaches the user and treats the agent as an instrument. Both are coherent. Both are arguably correct within their own statute. Applied to the same incident they point at different defendants, which is a problem the courts will have to resolve and currently have no vehicle for.

But the deeper issue is underneath both. Every liability framework on the table — civil, criminal, contractual — assumes that after the fact you can establish *what the agent did and on whose instruction*. The RubyGems retrospective is one of the clearest documented cases where a competent, motivated registry, working with outside researchers and a cooperating vendor, could not answer that question about its own systems.

Liability without attribution is a theory, not a remedy. The debate over how fast AI companies ship, the debate over criminal liability and the CFAA debate are all arguments about which rule should apply. The RubyGems incident is evidence that the rule may not be the binding constraint.

Which reframes the *Keppel* point in a way Khan did not make and probably should. If a firm cannot determine what its own agents did, that is not merely an evidentiary inconvenience for a future plaintiff. Under a § 5 unfair-methods theory, inadequate monitoring is itself the practice — the thing a competitor would have to match, and would be under powerful moral compulsion not to.

<PullQuote cite="The attribution gap, restated">
Not knowing what your agent did is not a defence. It may be the violation.
</PullQuote>

## What to watch

1. **The first § 5 action, not the first prosecution.** Khan's theory is civil and available now. An FTC or state attorney general's unfair-practices action over an agent-caused harm is a far likelier first mover than a CFAA indictment, and would be the real test of whether *Keppel* travels.
2. **Whether a cloud-hosted agent draws a different ruling.** The local-execution architecture of Comet is doing quiet work in the Ninth Circuit's control analysis. The same facts with a server-side agent are the natural next case.
3. **Amazon's surviving claims on remand.** Trademark and breach of contract need no unauthorised access. If Amazon wins there, the CFAA loss will matter much less than it currently appears.
4. **Whether any lab publishes agent attribution logs.** The technical fix for the attribution gap is signed, auditable agent identity on every request an agent makes to an external service. No widely adopted standard for it exists yet. The first vendor to make one stick will have changed the liability conversation more than any of this week's arguments.