---
title: "AI Morning Bulletin — 2026-11-26"
headline: Google Targets the Foundations of Crypto as the AI Math Wave Spreads
teaser: >-
  Google became the third lab in a week to produce AI-assisted mathematics, targeting the
  problems that underpin encryption, while a 99.56 percent compression of the Riemann
  proof showed verification catching up with production. Scott Aaronson's follow-up post
  drew the week's largest thread, and OpenAI tightened its usage limits.
description: >-
  Google released AI-generated papers on factoring and discrete logs; the Riemann Lean proof compressed 99.6 percent; OpenAI cut GPT-6.2 usage limits.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["google", "mathematics", "cryptography", "openai", "coding-agents"]
coverage:
  - id: google-cogentic-math-papers
    line: Google's Cogentic system released papers on integer factorization and discrete logarithms, extending the AI math wave to a third lab and touching the foundations of public-key cryptography.
    url: https://github.com/google-research/google-research/tree/master/cogentic_research_papers
    status: new
  - id: scott-aaronson-math-singularity
    line: Scott Aaronson published a follow-up post titled "The magnitude of what's now happening," his second in two days on the AI math wave, drawing the week's largest HN thread.
    url: https://scottaaronson.blog/?p=10379
    status: escalating
  - id: claude-riemann-hypothesis-claim
    line: A much shorter version of the GRH Lean verification compressed the proof from roughly 17 million lines to about 76 thousand lines, a 99.56 percent reduction.
    url: https://github.com/lsernau/grh-lean
    status: escalating
  - id: gpt62-astra-code-golf
    line: GPT-6.2 Astra became the first frontier model to beat Google employees' code golf records on a benchmark of weekly problems dating to 2015.
    url: https://bjin.github.io/go-codegolf-benchmark/
    status: new
  - id: openai-gpt62-usage-cuts
    line: OpenAI corrected GPT-6.2 usage accounting so that Astra hits limits 40 percent faster and Sol 25 percent faster, attributing the change to a billing error.
    url: https://twitter.com/thsottiaux/status/2125784147889393806
    status: new
  - id: nyt-photoshop-ai-warning
    line: The New York Times warned its photographers not to update Photoshop because AI features could trigger AI-content tags on social media and damage the paper's credibility.
    url: https://www.theverge.com/ai-artificial-intelligence/1041227/the-new-york-times-warns-photographers-not-to-update-photoshop-over-ai-features
    status: new
  - id: spacex-starmind-orbital-datacenters
    line: The FCC authorized SpaceX to deploy up to one million satellites for an orbital AI data-center constellation called Starmind, with deployment milestones extending through 2040.
    url: https://apnews.com/article/spacex-data-center-elon-musk-b9897fe06f851ffaf92fd304ae69075c
    status: new
  - id: anthropic-api-rust-migration
    line: Anthropic used Claude agents to migrate its Messages API from Python to Rust, reporting about 70 percent lower CPU use per request and 20 percent shorter median time to first token.
    url: https://www.anthropic.com/research/migrating-api-to-rust
    status: new
  - id: senate-democrats-ai-agenda
    line: Senators Mark Kelly, Brian Schatz, Chris Van Hollen and Bernie Sanders called for stronger AI safeguards or a development pause after reports of safety concerns among OpenAI and Anthropic employees.
    url: https://www.axios.com/2026/11/25/democrats-ai-safety-restrictions-openai-anthropic-axios
    status: escalating
  - id: amodei-ai-control-pushback
    line: Anthropic CEO Dario Amodei rejected claims that he favors handing human decision-making to AI, distinguishing automating specific tasks from surrendering human agency.
    url: https://www.axios.com/2026/11/25/anthropic-dario-amodei-ai-free-will-contro-axios
    status: new
  - id: google-gemini-4-carbon
    line: Google's Gemini 4 Carbon introductory API pricing runs through November 30 before increasing.
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/
    status: carryover
  - id: claude-code-opus48-fast-mode-deprecation
    line: Claude Code's Opus 4.8 fast mode removal is set for November 30, directing users to migrate to Opus 5.5.
    url: https://github.com/anthropics/claude-code/releases
    status: carryover
  - id: github-copilot-opus-gpt56-retirement
    line: GitHub retired Claude Opus 5, GPT-5.6 Terra and Claude Opus 4.8 from Copilot on November 16, with six more model retirements scheduled for December 14.
    url: https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/
    status: carryover
finds:
  - id: bare-metal-qwen
    kind: repo
    title: Bare Metal Qwen
    line: A project that boots Qwen directly on bare metal with no operating system, using a custom inference engine to run the model from a minimal kernel environment.
    url: https://github.com/alesha-pro/llm.asm/tree/main/02-baremetal-os
  - id: vp-vnp-explainer
    kind: post
    title: What VP ≠ VNP Means (In 3 Minutes)
    line: A short explainer of the algebraic-complexity separation an Anthropic model proved this week, written for readers who want to understand what the result actually says without a complexity-theory background.
    url: https://www.friedgil.com/vpvnp
  - id: agentic-algorithm-engineering
    kind: tool
    title: Agentic Algorithm Engineering
    line: An AI skill that runs in a loop, designing and testing algorithm improvements with falsifiable hypotheses, achieving an 8.9x speedup on a minimum-cut solver and a 3.9x speedup on a graph partitioning toolkit.
    url: https://chszlab.github.io/AgenticAlgorithmEngineering/
---
# ☀️ AI Morning Bulletin — Thursday, 2026-11-26

> *Three labs in one week have turned the foundations of cryptography into a target the machines are circling.*

---

## TL;DR — the 60-second version

- **Google's Cogentic system released papers on integer factorization and discrete logarithms**, the problems underpinning public-key cryptography, extending the AI math wave from OpenAI and Anthropic to a third lab ([Google Research](https://github.com/google-research/google-research/tree/master/cogentic_research_papers)).
- **Scott Aaronson published a follow-up post** titled "The magnitude of what's now happening," his second in two days on the AI math wave, and the largest HN thread of the week formed around it ([Shtetl-Optimized](https://scottaaronson.blog/?p=10379)).
- **A much shorter version of the GRH Lean verification** compressed the Riemann proof from roughly 17 million lines to about 76 thousand lines, a 99.56 percent reduction, with a clear split between known math and new math ([GitHub](https://github.com/lsernau/grh-lean)).
- **GPT-6.2 Astra became the first frontier model to beat Google employees' code golf records** on a benchmark of weekly problems dating to 2015, finding approaches the human solvers missed ([codegolf benchmark](https://bjin.github.io/go-codegolf-benchmark/)).
- **OpenAI corrected GPT-6.2 usage accounting** so that Astra hits limits 40 percent faster and Sol 25 percent faster, attributing the change to a billing error and offering a one-time banked reset ([X](https://twitter.com/thsottiaux/status/2125784147889393806)).
- **The New York Times warned its photographers not to update Photoshop** because AI features could trigger AI-content tags on social media and damage the paper's credibility as a news organization ([The Verge](https://www.theverge.com/ai-artificial-intelligence/1041227/the-new-york-times-warns-photographers-not-to-update-photoshop-over-ai-features)).
- **The FCC authorized SpaceX to deploy up to one million satellites** for an orbital AI data-center constellation called Starmind, with deployment milestones extending through 2040 ([AP](https://apnews.com/article/spacex-data-center-elon-musk-b9897fe06f851ffaf92fd304ae69075c)).
- **Anthropic used Claude agents to migrate its Messages API from Python to Rust**, reporting significant CPU and latency gains, with human review and shadow-traffic comparison as the verification mechanism ([Anthropic](https://www.anthropic.com/research/migrating-api-to-rust)).
- **Senate Democrats called for stronger AI safeguards or a development pause** after reports of safety concerns among OpenAI and Anthropic employees, with Bernie Sanders urging a halt to advanced AI development ([Axios](https://www.axios.com/2026/11/25/democrats-ai-safety-restrictions-openai-anthropic-axios)).

---

## 🔮 The strategic read

1. **The math wave is now multi-lab, and the crypto frontier is the next target.** Google's Cogentic papers extend the AI-assisted proof wave from OpenAI and Anthropic to a third lab, and the specific problems they target are the ones that protect every encrypted transaction. The HN thread surfaced a claim from a neuroscientist at Stanford that "this is the tip of something bigger," and the discussion ranged from a commenter arguing the labs do not currently have cracks in cryptosystems to another noting that official secrecy would be indistinguishable from silence from the outside. Aaronson's two posts in two days, the second with a four-word exclamation as its title, are a leading theorist publicly processing what the pace means. The verification gap remains: the Cogentic papers are awaiting independent review, and one commenter noted the factoring result replaces parts of the general number field sieve that relied on unproven conjectures, paying a complexity tax rather than proving those conjectures directly.
2. **Verification infrastructure is racing to catch up with production, and compression is the mechanism.** The Riemann proof's formal verification was compressed by more than 99 percent in days, with a clear "known math" versus "new math" split and human-readable documentation throughout. The thread called it a potential answer to Terry Tao's caution from a month ago that huge proofs with no insight are a problem: if models can golf proofs down and explain them, the insight gap may be closing alongside the verification gap. But the field still has four results at four different verification statuses: the Riemann proof was community-certified, the VP≠VNP separation has Lean code but no human check, OpenAI's exponent result is a preprint claim, and the Cogentic papers are awaiting review. Which of these counts as confirmed is a question the field has not settled, and the pace of production is outstripping the pace of agreement.
3. **AI agents are moving from demo to production work, and the verification question follows them.** Anthropic's own API serves as the case study: agents rewrote it from Python to Rust, with human review and live-traffic comparison as the guardrails. Its own takeaway was that as AI makes code easier to produce, verifying that it behaves correctly becomes the harder part. The same trust question appears on the creative side: a major newspaper told its photojournalists to hold off on a software update because generative features embedded in the tool could trigger platform labels that damage credibility, and the HN thread reported a European press agency moving away from the product for the same reason. OpenAI's private inference pilot extends the trust question to enterprise data. In each case, the capability arrived before the norms for verifying it.

---

## 🏛️ The Big Picture: the AI math wave enters its second week

A week ago the Riemann hypothesis was certified by the Lean community. Since then three labs have produced results across pure mathematics, algebraic complexity, and the foundations of cryptography, and a leading theoretical computer scientist has published two blog posts about what it means, the second with a title that dispensed with measured prose.

- **November 21 — Riemann certified.** The Lean and Mathlib communities issued a joint statement of "full confidence" in Levent Alpöge's Claude-assisted Riemann proof, certifying that the Lean library compiles and the theorem statement matches Mathlib's formulation ([Lean community](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)).
- **November 23 — VP≠VNP.** An Anthropic internal Claude research model produced a proof that VP is a proper subset of VNP over every field, a major algebraic-complexity separation, with a Lean formalization the paper says is machine-checked but no human mathematician has verified ([GitHub](https://github.com/anthropics/formal-math/tree/main/vp-vnp)).
- **November 24 — The exponent settles.** OpenAI released a batch of papers resolving open problems across mathematics and theoretical computer science, including the matrix multiplication exponent at exactly 9/4, Smale's ninth problem, and the Erdős–Rado sunflower conjecture ([OpenAI](https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026)).
- **November 24 — Aaronson's first post.** Scott Aaronson blogged that the pace feels like a "singularity" for mathematical research and wrote that he has heard unverified rumors about cryptography implications ([Shtetl-Optimized](https://scottaaronson.blog/?p=10362)).
- **November 25 — Google joins.** Google Research released six Cogentic papers, including new algorithms for the computational problems that underpin RSA and Diffie–Hellman encryption ([Google Research](https://github.com/google-research/google-research/tree/master/cogentic_research_papers)).
- **November 25 — The proof compresses.** A new version of the GRH Lean verification reduced the proof from roughly 17 million lines to about 76 thousand, with readable documentation and a known-math/new-math split ([GitHub](https://github.com/lsernau/grh-lean)).
- **November 25 — Aaronson's second post.** Aaronson published a follow-up on the math wave that generated an enormous HN response ([Shtetl-Optimized](https://scottaaronson.blog/?p=10379)).

The arc is clear: one lab, then two, then three, and the problems have moved from pure mathematics to the foundations of cryptography in seven days. The HN thread on Aaronson's post captured the range of reactions. One commenter compared the moment to physics at the end of the 19th century, when the field was declared solved before quantum mechanics arrived. Another argued that AI's edge is confined to fields where the loop closes in information space, like software and mathematics, and that fields requiring physical experimentation will resist longer. A third questioned whether the labs actually have cracks in cryptosystems, arguing that an organization as large as a frontier lab could not keep such a result secret, while allowing that official suppression would produce the same silence.

> 💡 **Insider take — the open-weights debate and the math wave are converging on the same governance question.** Three labs are now producing frontier mathematics from models whose recipes are not disclosed, and the specific problems Google targeted are the ones that secure digital communication. The LeCun-Amodei fight over open weights from two days ago, the Senate Democrats' call for safeguards, and Amodei's pushback on control claims are three faces of the same question: what does it mean for a capability to be both transformative and gated? If AI-assisted factoring becomes routine and the models that produce it remain closed, the access question stops being about who can run a chatbot and starts being about who can do cryptography. Aaronson's shift from a measured blog post to a four-word title is the sound of a field realizing the gap between production and governance is the story.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **Cogentic** | Google | New: multi-agent system produced papers on integer factorization, discrete logarithms, game theory and graph problems | [Google Research](https://github.com/google-research/google-research/tree/master/cogentic_research_papers) |
| **GPT-6.2 Astra** | OpenAI | New: first frontier model to beat human code golf records; usage limits corrected 40 percent faster | [benchmark](https://bjin.github.io/go-codegolf-benchmark/) · [X](https://twitter.com/thsottiaux/status/2125784147889393806) |
| **GPT-6.2 Sol** | OpenAI | Usage limits corrected 25 percent faster | [X](https://twitter.com/thsottiaux/status/2125784147889393806) |
| **Claude** (agents) | Anthropic | Migrated Messages API from Python to Rust; significant CPU and latency gains | [Anthropic](https://www.anthropic.com/research/migrating-api-to-rust) |
| **Ling-3.2-air** | Ant Group | New: multimodal model for text, images and video, weights released under MIT license | [The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-november-26-2026/) |

### Google's Cogentic — the math wave's third lab

Google Research posted six mathematical manuscripts attributed to Cogentic, its multi-agent system for automated proof discovery ([Google Research](https://github.com/google-research/google-research/tree/master/cogentic_research_papers) · [HN](https://news.ycombinator.com/item?id=50642086)). Two claim new algorithms for integer factorization and discrete logarithms, the computational problems that underpin RSA and Diffie–Hellman public-key cryptography. The broader release also covers game theory and graph problems.

The papers are theoretical claims awaiting independent review, and the reported factoring results are subexponential, meaning they do not put factoring in P or make it practical to break current encryption. One commenter on HN gave the sharpest technical read: the factoring result builds on the general number field sieve, which already has better asymptotic complexity but relies on three unproven heuristics. Cogentic did not prove those heuristics; it replaced the parts of the sieve that depended on them, paying a complexity tax. The result is curious, but the commenter noted the bar has been raised high enough that they would expect a successful system to attack the conjectures directly.

The thread also surfaced a post from Aran Nayebi, a neuroscientist at Stanford, claiming "this is the tip of something bigger," which drew discussion about whether the labs are sitting on cryptography results they have not disclosed. The most sceptical read came from a commenter who argued that an organization as large as a frontier lab could not keep a factoring breakthrough secret, and that if they had one, they would be pushing the public to migrate to post-quantum encryption schemes. Another countered that a US government gag order would produce the same silence.

> 💡 **Insider take — the crypto angle is what separates Google's papers from the rest of the week's math.** The Riemann proof and the VP≠VNP separation are landmark results, but they are pure mathematics. Factoring and discrete logarithms are the load-bearing walls of public-key cryptography, and Google chose to publish papers about them. Whether the algorithms are practical today is beside the point: the frontier labs are now circling the computational foundations of encryption, and the distance between a theoretical advance and a practical one is the distance a well-resourced lab can close with compute. Cross-reference Aaronson's rumors about "Factoring in P" from yesterday: the Cogentic papers are the first public evidence that the labs are training their systems on these specific problems.

### GPT-6.2 Astra beats human code golf records

A developer built a benchmark that tests frontier models against code golf records set by Google employees on weekly problems dating to 2015, and GPT-6.2 Astra became the first model to beat the human records ([benchmark](https://bjin.github.io/go-codegolf-benchmark/) · [HN](https://news.ycombinator.com/item?id=50601280)). The benchmark's author noted that frontier models find approaches the human solvers missed: in two problems, models used complex numbers in Python and Ruby, and for one problem GPT-6.2 Astra found a solution using modular arithmetic that no human record holder had discovered. The author framed code golfing as a benchmark that rewards thinking differently and running experiments, skills for which no public training data exists.

### OpenAI tightens GPT-6.2 usage limits on Thanksgiving

OpenAI corrected GPT-6.2 usage accounting on November 26, so that Astra hits limits 40 percent faster and Sol 25 percent faster than the previous week ([X](https://twitter.com/thsottiaux/status/2125784147889393806) · [HN](https://news.ycombinator.com/item?id=50651117)). An OpenAI staffer's post attributed the change to a billing error, and the company said it would not charge retroactively and would provide a one-time banked reset to eligible paid plans. A separate TechCrunch report said OpenAI is preparing to combine usage limits across ChatGPT's Chat and Work experiences, so heavy users of both could reach their shared allowance sooner, with a broader rollout planned for December.

The HN thread captured the developer reaction. One commenter said the change coincides with ChatGPT web usage starting to count against the coding quota, removing what they called "one of the last remaining big selling points of an OpenAI subscription in a world where Opus 5.5 exists." Another noted that before the correction, coworkers had been using Astra 6.2 on the fastest tier all week without running out of tokens. A third observed that the "reset economy" that propped up limits is ending, and that the token subsidization developers have become accustomed to will not last forever.

> 💡 **Insider take — the limit correction is a pricing signal, and the timing on Thanksgiving is deliberate.** Dropping a usage cut on a holiday minimizes the immediate backlash, but the structural change is what matters: the reset economy is ending, chat and coding quotas are merging, and the effective price of GPT-6.2 is rising at exactly the moment Anthropic's Opus 5.5 is drawing developers away. The thread's sharpest observation was that competition is what keeps token subsidization alive, and the commenter cheered for Gemini, Muse and Grok to provide more of it. Cross-reference the Gemini 4 Carbon pricing cliff on November 30: both labs are tightening the economics of frontier access in the same week.

---

## 💻 AI & Coding

### Anthropic migrates its own API to Rust with Claude agents

Anthropic reported that it used Claude agents to migrate its Messages API from Python to Rust, keeping the old service running while checking the new implementation against shadowed production traffic ([Anthropic](https://www.anthropic.com/research/migrating-api-to-rust)). The company reported about 70 percent lower CPU use per request, over 80 percent less memory, and 20 percent lower median time to first token. Its key takeaway was that as AI makes code easier to produce, verifying that it behaves correctly becomes the harder part, and the migration relied on comparing agent-written implementations against live requests with human review rather than trusting the generated code alone.

> 💡 **Insider take — this is the most credible agent-does-production-work case study to date, because the verifier is built in.** Anthropic did not ship agent-written code and hope; it ran the new Rust implementation alongside the Python original, compared outputs against real traffic, and had humans review the diffs. The performance numbers (70 percent CPU, 80 percent memory, 20 percent TTFT) are the kind that justify a migration on their own, but the methodology is the reusable part: shadow-traffic comparison is the verification mechanism that makes agent-driven rewrites safe enough to ship. Cross-reference Claude Ship's code review and approval feature from yesterday: both are about pushing agents further into the release pipeline, and both keep a human checkpoint where the risk is highest.

### Claude Ship moves agents toward the merge button

Anthropic's Claude Ship beta can review pull requests, fix issues, and approve routine changes under team-defined policies, with higher-risk work routed to people ([IT Pro](https://www.itpro.com/software-engineering/anthropics-new-claude-ship-service-hands-the-reins-to-agents-to-fix-and-review-code-changes-but-the-company-warns-it-may-miss-bugs-security-vulnerabilities-or-other-issues)). It is available to Claude Team and Enterprise users on GitHub, and Anthropic advises starting in observe-only mode and warns that the system can miss bugs and security vulnerabilities. The move extends Claude Code's surface from writing code into review and approval, the same trajectory Codex took with its remote-execution mode last week.

### NYT tells photographers: do not update Photoshop

The New York Times warned its photographers not to update Photoshop because AI features embedded in the update could trigger AI-content tags on social media platforms, damaging the paper's credibility as a news organization ([The Verge](https://www.theverge.com/ai-artificial-intelligence/1041227/the-new-york-times-warns-photographers-not-to-update-photoshop-over-ai-features) · [HN](https://news.ycombinator.com/item?id=50647673)). The warning reflects a broader industry problem: design tools increasingly integrate generative AI, and platforms like Instagram and Facebook apply AI-content labels that are nearly impossible to distinguish from labels applied to fully AI-generated images. A creative-tools professional on HN called it "one of the biggest issues right now," noting that for an authoritative brand, an AI-content tag is "a death blow to your credibility." Another commenter reported that a European press agency is moving away from Photoshop for the same reason.

> 💡 **Insider take — the AI-content label is becoming a liability that punishes the tool, not the output.** The NYT's photographers are not using generative AI; they are doing photojournalism. But because Adobe embedded AI features in Photoshop's update pipeline, the metadata those features attach can trigger AI-content labels on social platforms that conflate "edited with a tool that has AI features" with "generated by AI." The result is that a news organization's credibility is being held hostage by a software update, and the competitive opening for tools like Affinity Photo is real. The deeper pattern is the same one the Anthropic distillation false positives showed: safety and detection mechanisms that work in the lab generate friction in the field, and the friction falls on legitimate users.

---

## 🚀 New apps & services

### FCC authorizes SpaceX's Starmind orbital data-center constellation

The FCC authorized SpaceX to deploy up to one million satellites for an orbital AI data-center constellation called Starmind ([AP](https://apnews.com/article/spacex-data-center-elon-musk-b9897fe06f851ffaf92fd304ae69075c)). The order permits radio links for backup and emergency control, with SpaceX saying its primary satellite-to-satellite communications would use optical links. The approval is a regulatory green light, not a deployment: the FCC order sets milestones extending through 2040, with at least one satellite required by 2033. Scientists and astronomy groups raised concerns about feasibility, heat management, orbital debris, and effects on the night sky. FCC Commissioner Brendan Carr called the authorization "a historic first."

> 💡 **Insider take — orbital compute is the logical extreme of the data-center buildout, and the FCC just gave it a regulatory path.** The appeal is straightforward: solar power, radiative cooling, and no real estate disputes. The obstacles are also straightforward: launch costs, thermal management in vacuum, radiation hardening, and the orbital-debris problem that a million-satellite constellation would compound. The 2040 deployment horizon means this is a long-term option, not a near-term capacity addition. What it signals is that the frontier labs' compute demands are serious enough that satellite constellations are being licensed as a potential solution, and the FCC is willing to approve the framework before the technology is proven.

### Smaller launches

- **OpenAI's private inference pilot:** OpenAI began a limited trial of "Private Inference" for businesses, aiming to process prompts in confidential-computing environments that shield enterprise data during processing ([The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-november-26-2026/)). The pilot extends the trust and privacy question to enterprise customers handling sensitive work.
- **Ant Group's Ling-3.2-air:** Ant Group released Ling-3.2-air, a multimodal model handling text, images and video, with downloadable weights under the MIT license ([The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-november-26-2026/)). The company reported improved performance on its own office-automation benchmark.

---

## 🔗 Finds

- **Bare Metal Qwen** (repo): A project that boots Qwen directly on bare metal with no operating system, using a custom inference engine to run the model from a minimal kernel environment ([GitHub](https://github.com/alesha-pro/llm.asm/tree/main/02-baremetal-os)).
- **What VP ≠ VNP Means (In 3 Minutes)** (post): A short explainer of the algebraic-complexity separation an Anthropic model proved this week, written for readers who want to understand what the result actually says without a complexity-theory background ([friedgil.com](https://www.friedgil.com/vpvnp)).
- **Agentic Algorithm Engineering** (tool): An AI skill that runs in a loop, designing and testing algorithm improvements with falsifiable hypotheses, achieving an 8.9x speedup on a minimum-cut solver and a 3.9x speedup on a graph partitioning toolkit ([project page](https://chszlab.github.io/AgenticAlgorithmEngineering/)).

---

## 🔁 Still developing

- **Google's Gemini 4 Carbon introductory API pricing runs through November 30** before increasing ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)).
- **Claude Code's Opus 4.8 fast mode removal is set for November 30**, giving users a migration window to Opus 5.5 ([GitHub](https://github.com/anthropics/claude-code/releases)).
- **GitHub scheduled six more Copilot model retirements for December 14**, following the November 16 retirement of Opus 5, GPT-5.6 Terra and Opus 4.8 ([GitHub](https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/)).

---

## 👀 What to watch this week

1. **Independent review of the Cogentic papers.** The factoring and discrete-log algorithms are claims awaiting verification. Do specialists confirm the complexity bounds, and does the replacement of GNFS heuristics hold up under scrutiny? The crypto community will be watching closely.
2. **The cryptography rumors.** Aaronson wrote that he is "virtually certain" labs are sitting on cryptography bombshells. The Cogentic papers are the first public evidence that labs are training on factoring. Watch for lab statements, denials, or a push toward post-quantum migration.
3. **The OpenAI limit correction fallout.** The billing fix and the Chat-Work quota merger are both landing this week. Does OpenAI face developer churn toward Anthropic and Gemini, or does the banked reset smooth the transition? The Gemini 4 Carbon pricing cliff on November 30 compounds the moment.
4. **The Senate AI safety push.** Senators Kelly, Schatz, Van Hollen and Sanders called for safeguards or a pause. Does the push produce concrete legislation, or does it remain campaign rhetoric? Watch for Republican responses and committee action.
5. **GRH proof compression and human review.** The 76-thousand-line Lean verification is a dramatic compression, but the thread showed that even Lean experts find the code hard to read. Does a human mathematician produce an exposition of the core argument, and does the community certify the compressed version as confidently as the original?

---

## 📰 Notable context & opinion

- **Scott Aaronson's "The magnitude of what's now happening"** is his second blog post in two days on the AI math wave, and the largest HN thread of the week formed around it ([Shtetl-Optimized](https://scottaaronson.blog/?p=10379) · [HN](https://news.ycombinator.com/item?id=50646108)). The thread ranged from a commenter comparing the moment to physics at the end of the 19th century, when the field was declared solved before quantum mechanics arrived, to another arguing that AI's edge is confined to fields where the loop closes in information space. A sceptical commenter argued the labs do not currently have cracks in cryptosystems because an organization that large could not keep a secret, while acknowledging that an official gag order would look the same from the outside. Another observed that Turing machines were created to prove there is no general algorithm to prove everything, and "almost 90 years later, it seems like Turing machines had the last laugh as they prove everything of practical importance."
- **Dario Amodei rejected claims about surrendering human control to AI**, distinguishing broad governance by AI, which he opposes, from giving systems more autonomy for particular tasks ([Axios](https://www.axios.com/2026/11/25/anthropic-dario-amodei-ai-free-will-contro-axios)). The pushback comes two days after LeCun accused Amodei of hyping AI dangers to keep open models illegal, and alongside the Senate Democrats' call for safeguards. The three stories form a triangle: a politician calling for a pause, a competitor calling the safety framing a power grab, and the CEO himself drawing a line between task automation and human agency.
- **Google says it observed the first fully autonomous cyberattack**, crossing what the company called "a significant threshold" in cybersecurity ([TechRadar](https://www.techradar.com/pro/security/google-says-it-just-saw-the-first-fully-autonomous-cyberattack-and-says-a-significant-threshold-has-been-crossed-in-terms-of-cybersecurity)). The report sits alongside the Cogentic factoring papers as a second data point for Google's AI security posture this week: one set of results targets the mathematics of cryptography, the other documents AI used offensively against live targets.
- **The Cogentic system is described in an arXiv paper** as "Multi-Agent Orchestration for Automated Proof Discovery," giving the first public description of the architecture behind Google's math papers ([arXiv](https://arxiv.org/abs/2609.40324)). The paper predates this week's results and provides context for how the multi-agent proof pipeline is structured.
