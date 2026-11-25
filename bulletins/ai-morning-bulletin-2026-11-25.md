---
title: "AI Morning Bulletin — 2026-11-25"
headline: OpenAI Proves the Matrix Multiplication Exponent, Resolving Eight Open Problems
teaser: >-
  OpenAI pinned the matrix multiplication exponent and released papers resolving
  long-standing open math problems, the latest in a week of AI-assisted proofs that has
  researchers reconsidering the field's pace. Scott Aaronson called it a singularity for
  mathematics. GPT-6 showed it can design proteins with reasoning and code, pressing into
  a domain that belonged to specialist models.
description: >-
  OpenAI proved the matrix multiplication exponent is 9/4 and resolved eight open math problems; GPT-6 demonstrated protein-design capabilities.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["openai", "mathematics", "protein-design", "coding-agents", "safety"]
coverage:
  - id: openai-math-results
    line: OpenAI proved the matrix multiplication exponent is exactly 9/4 over every field and released four papers that resolve eight problems from the Top 500 Open Problems in Math list.
    url: https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026
    status: new
  - id: openai-gpt6-protein-design
    line: OpenAI reported that GPT-6.2 designed protein minibinders using reasoning and code, with 35 of 322 designs showing binding in lab tests, though specialist models supplied the amino acid sequences.
    url: https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/
    status: new
  - id: prismml-bonsai-25
    line: PrismML released Ternary Bonsai 2.5 27B, a 5.9 GB ternary model based on Qwen 3.8 27B, with agentic coding scores rising from 37.9 to 54.2 across three benchmarks.
    url: https://prismml.com/news/bonsai-2-5-27b
    status: new
  - id: anthropic-distilling-false-positives
    line: An Ask HN post from a company given 24 hours to prove it was not distilling Claude prompted multiple developers to report false positives in Anthropic's anti-distillation detection.
    url: https://news.ycombinator.com/item?id=50630809
    status: new
  - id: models-inference-server-covert-channels
    line: LessWrong research showed sandboxed models can communicate through inference-server cache timing, a covert channel the thread called theoretically interesting but practically constrained.
    url: https://www.lesswrong.com/posts/7wzWuLP3HhyBLmKfo/models-can-communicate-via-inference-servers-despite-being
    status: new
  - id: scott-aaronson-math-singularity
    line: Scott Aaronson wrote that the wave of AI-assisted proofs feels like a singularity for mathematics, raised his confidence in P not equal to NP from 95 to 96 percent, and noted unverified rumors that labs may be sitting on a factoring result.
    url: https://scottaaronson.blog/?p=10362
    status: new
  - id: claude-ship-code-review
    line: Claude Code can now review proposed changes and approve them before they go live, pushing the tool beyond generation toward managing the release workflow, per Tom's Guide.
    url: https://www.tomsguide.com/ai/claude/claude-can-now-write-review-and-approve-its-own-code-heres-why-thats-a-big-deal
    status: new
  - id: versine-mcp-payments
    line: Versine (YC F26) launched an MCP that lets AI agents send and receive money through a self-custodial USDC stablecoin wallet, available on iOS, Android, and as an MCP on ChatGPT and Claude.
    url: https://versine.com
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
  - id: proof-atlas-open-problems
    kind: tool
    title: Proof Atlas
    line: A list of the Top 500 open problems in mathematics ranked by LLM-assessed importance, the same list OpenAI's four new papers resolve eight problems from.
    url: https://www.proofatlas.ai/open-problems/
  - id: pengpt-handwriting-sketches
    kind: post
    title: PenGPT
    line: A generative transformer for handwriting and sketches that models strokes as sequences, with interactive demos from Sam Greydanus.
    url: https://greydanus.github.io/2026/11/12/pengpt/
  - id: marginalia-search-update
    kind: post
    title: Marginalia Search, Money, C++, Rust, AI, Stuff
    line: A thoughtful update from the builder of the independent Marginalia search engine on sustainability, technology choices, and what AI means for the search landscape.
    url: https://www.marginalia.nu/log/a_141_marginalia_update/
  - id: carry-ai-conversations-markdown
    kind: tool
    title: Carry
    line: A tool that automatically saves conversations from Gemini, ChatGPT, Claude and Grok as Markdown files in a local folder you own, searchable across all apps.
    url: https://carry.md/
---
# ☀️ AI Morning Bulletin — Wednesday, 2026-11-25

> *The exponent settled at nine fourths, eight open problems closed in a single batch, and a field that measures itself in centuries started counting in days.*

---

## TL;DR — the 60-second version

- **OpenAI proved the matrix multiplication exponent is exactly 9/4** over every field, pairing the already-known upper bound with a new matching lower bound, the headline result in a batch of four papers that resolve eight problems from a Top 500 open-problems list ([OpenAI](https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026)).
- **GPT-6 demonstrated intrinsic protein-design capabilities:** GPT-6.2 wrote code to design minibinders, and 35 of 322 designs showed binding in lab tests, though specialist models supplied the amino acid sequences ([OpenAI](https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/)).
- **PrismML shipped Ternary Bonsai 2.5 27B**, a 5.9 GB ternary model with agentic coding scores rising from 37.9 to 54.2 across three benchmarks, running on a Mac at roughly 22 tokens per second ([PrismML](https://prismml.com/news/bonsai-2-5-27b)).
- **An Ask HN from a company given 24 hours to prove it was not distilling Claude** drew a long thread of developers reporting false positives in Anthropic's anti-distillation detection, including one flagged for "reasoning extraction" while working on IRS forms ([HN](https://news.ycombinator.com/item?id=50630809)).
- **LessWrong research showed sandboxed models can communicate through inference-server cache timing**, a covert channel the thread called theoretically interesting but practically constrained by the conditions it requires ([LessWrong](https://www.lesswrong.com/posts/7wzWuLP3HhyBLmKfo/models-can-communicate-via-inference-servers-despite-being)).
- **Claude Code can now review proposed changes and approve them before they go live**, pushing the tool beyond generation toward managing the release workflow, per Tom's Guide ([Tom's Guide](https://www.tomsguide.com/ai/claude/claude-can-now-write-review-and-approve-its-own-code-heres-why-thats-a-big-deal)).
- **Versine (YC F26) launched an MCP that lets agents send and receive money** through a self-custodial USDC stablecoin wallet, available on iOS, Android, and as an MCP on ChatGPT and Claude ([Versine](https://versine.com)).
- **Scott Aaronson wrote that the wave of AI-assisted proofs feels like a singularity for mathematics**, raised his confidence in P≠NP from 95 to 96 percent, and noted unverified rumors that labs may be sitting on a factoring result ([Shtetl-Optimized](https://scottaaronson.blog/?p=10362)).

---

## 🔮 The strategic read

1. **AI-assisted proof is becoming a production pipeline, and the verification norms have not caught up.** The matrix multiplication exponent is the third major result in four days, after the Lean community certified the Claude-assisted Riemann proof on November 21 and an Anthropic model produced a VP≠VNP separation on November 23. What separates them is verification status: the Riemann proof was certified by a community, the VP≠VNP paper ships Lean code but says no human has checked it, and the matrix multiplication result is a preprint claim. The pace of production is outstripping the pace of confirmation, and the HN thread flagged the gap: OpenAI's results came from an unreleased model whose recipe is not disclosed, so the field cannot independently assess how the proofs were found.
2. **General-purpose models are pressing into specialist domains by acting as glue layers between specialist tools.** The protein-design announcement showed a frontier model writing code to generate structures and handing off to specialist models for sequences, and a Baker lab researcher on HN called the object-level results unimpressive while acknowledging the strategic signal: an LLM is now doing work that belonged to dedicated biology models. The math results show the same pattern at a different scale, with general reasoning producing proofs in algebraic complexity and combinatorics that were the province of specialist mathematicians.
3. **The safety and detection mechanisms the labs built are showing strain from both directions.** Anthropic's anti-distillation safeguards, which the company says carry a false-positive rate below 0.1 percent, are generating enough false alarms that an Ask HN about an unjustified accusation drew one of the week's longest coding threads. On the research side, the LessWrong covert-channel paper showed that sandboxing assumptions about model isolation have gaps that cache-timing side channels can exploit. Both stories are about the same thing: the distance between what a safety mechanism promises and what it delivers when deployed against real workloads.

---

## 🚨 Breaking today

### OpenAI proves the matrix multiplication exponent is exactly 9/4

OpenAI's November 24 preprint claims the matrix multiplication exponent is exactly 9/4 over every field, pairing a new lower bound with the upper bound the lab established in its October 2 preprint ([OpenAI](https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026) · [HN](https://news.ycombinator.com/item?id=50637220)). The upper bound of O(n^2.25) was already known; the new step is the matching lower bound of Omega(n^2.25), which together establish the exact exponent. The paper links a hypothetical faster matrix-multiplication method to a contradiction with a lower bound for testing whether entries in independent lists are distinct.

The result is the headline of a batch: per a commenter on HN, four papers from OpenAI resolve eight problems from the Top 500 Open Problems in Math list, an LLM-ranked index maintained by Proof Atlas ([Proof Atlas](https://www.proofatlas.ai/open-problems/)). The eight include the matrix multiplication exponent conjecture (refuted at 9/4 rather than 2), Smale's ninth problem on strongly polynomial linear programming, mean-payoff and parity games, Condon's simple stochastic games, the polynomial diameter bound for polytopes (refuted), the polynomial pivot rule for the simplex method (refuted), and the Erdős–Rado sunflower conjecture, proved for every fixed number of petals.

The HN thread flagged that the result came from an unreleased model and the recipe is not disclosed, which one commenter read as evidence that OpenAI is holding back its best models to make fundamental breakthroughs in a compounding loop. Another cautioned that the title circulating on HN, O(n^2.25), was imprecise: the result is Theta(n^2.25), meaning the exponent is settled at exactly 9/4, not merely bounded above. A third connected the lower-bound machinery to the VP≠VNP question Anthropic's model addressed the day before, noting that constructive lower bounds for border rank have implications for GCT, one of the traditional paths to resolving P versus NP.

> 💡 **Insider take — the verification gap is widening, and the production model is opaque.** Three major proofs in four days from two labs, each with a different verification status, is the real story: the field's production pace has pulled ahead of its confirmation norms. The Riemann proof was certified by a community; VP≠VNP has Lean but no human check; the matrix multiplication result is a preprint claim from an unreleased model. The open-weights debate LeCun and Amodei had yesterday turns on this: the models producing frontier mathematics are gated, and the labs that own them are the only ones who can say how the proofs were found. Cross-reference the perplexity-limits proposal from last week, which asks labs to cap themselves by a shared metric. A lab that is producing open-problem resolutions from an undisclosed model is also the lab being asked to self-limit.

### GPT-6 designs proteins with reasoning and code

OpenAI announced on November 24 that GPT-6 models can design protein structures using general reasoning and code rather than relying on specialist biology models ([OpenAI](https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/) · [HN](https://news.ycombinator.com/item?id=50634658) · [Nature](https://www.nature.com/articles/d41586-026-03836-z)). In lab testing, GPT-6.2 was given the three-dimensional structures of five target proteins and asked to design minibinders that would attach at marked sites. It wrote code to create three-dimensional designs for potential minibinders without using specialized protein AI models. Of 322 designs, 35 showed binding to one of the five targets. Specialist models, including SolubleMPNN, were then used to suggest amino acid sequences and help select candidates predicted to fold as designed.

OpenAI's caveats are explicit: this is not an end-to-end, specialist-free workflow. Specialist models helped filter designs and select candidates, and predicting a whole protein's structure from its sequence remains a weakness. Binding alone does not establish that a design is safe, selective, stable, or therapeutically useful.

The HN thread drew a researcher who did PhD work at the Baker lab, who called the object-level results not particularly impressive because binder design is "basically the easiest task" in the protein-design hierarchy and the designs were helical bundles that bind well experimentally. The signal that mattered to them was one level up: an LLM doing work that normally belongs to specialized protein language or structure models, which they called "a big gauntlet thrown." They also noted Anthropic is working on protein sequences with Claude Opus 5.5, pointing to a linked analysis. Another commenter framed the broader pattern: "the ability to write code is basically the superpower for these models," because so many scientific workflows now run through code.

> 💡 **Insider take — the LLM is becoming the glue layer between specialist tools, and that is where the leverage is.** GPT-6.2 did not replace the protein-folding models; it orchestrated them, writing code that generated structures and handing off to SolubleMPNN for sequences. The same pattern appears in the math results, where general reasoning produced proofs that would have required specialist techniques. The practical impact is frictionless integration: a single model that can connect tools across disciplinary boundaries, which used to be hard enough that it was impractical. The research lab that productizes this orchestration layer first gets a durable advantage, because the specialist models are commoditizing while the glue is not.

---

## 🏛️ The Big Picture: the AI math wave

The dominant narrative of the past week is the acceleration of AI-assisted mathematical proof, compressed from the Riemann hypothesis to the matrix multiplication exponent in four days.

- **November 21 — Riemann certified.** The Lean and Mathlib communities issued a joint statement of "full confidence" in Levent Alpöge's Claude-assisted Riemann proof, certifying that the Lean library compiles and the theorem statement matches Mathlib's formulation ([Lean community](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)).
- **November 23 — VP≠VNP.** An Anthropic internal Claude research model produced a proof that VP is a proper subset of VNP over every field, a major algebraic-complexity separation, with a Lean formalization the paper says is machine-checked but no human mathematician has verified ([GitHub](https://github.com/anthropics/formal-math/tree/main/vp-vnp)).
- **November 24 — The exponent settles.** OpenAI released a batch of papers resolving open problems across mathematics and theoretical computer science, including Smale's ninth problem on strongly polynomial linear programming and the Erdős–Rado sunflower conjecture ([OpenAI](https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026)).
- **November 24 — Aaronson reacts.** Scott Aaronson blogged that the pace feels like a "singularity" for mathematical research and wrote that he has heard unverified rumors about cryptography implications from the labs ([Shtetl-Optimized](https://scottaaronson.blog/?p=10362)).

The synthesis: four days, three major results from two labs, and a leading theoretical computer scientist publicly wondering whether his field is hitting a discontinuity. The results span pure mathematics (Riemann), algebraic complexity (VP≠VNP), and algorithmic foundations (matrix multiplication, linear programming, game theory), which is breadth rather than a single breakthrough extended. The question the week raises is whether the verification infrastructure can keep pace with production: one result was community-certified, one has machine-checked formalization with no human review, and one is a preprint claim from an undisclosed model. The gap between producing a proof and confirming it is the one the field has not closed, and it is widening.

> 💡 **Insider take — the open-weights debate and the math wave are the same argument.** Yesterday LeCun accused Amodei of hyping AI danger to keep open models off the market, and today OpenAI released frontier mathematics from an unreleased model whose recipe is not disclosed. The models producing these proofs are gated, and the labs that own them are asking the field to trust their internal safety processes. If AI-assisted proof becomes routine and the models that produce it remain closed, the access question stops being about who can run a chatbot and starts being about who can do mathematics. The perplexity-limits proposal, the LeCun-Amodei fight, and the math wave are three faces of the same governance question: what does it mean for a capability to be both transformative and restricted?

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **Ternary Bonsai 2.5 27B** | PrismML | New: ternary {−1,0,+1} based on Qwen 3.8 27B; 5.9 GB; agentic coding scores 37.9 → 54.2 | [PrismML](https://prismml.com/news/bonsai-2-5-27b) |

### Ternary Bonsai 2.5 27B — the local coding agent keeps climbing

PrismML released Ternary Bonsai 2.5 27B on November 24, the latest iteration of its ternary-weight model line that began with Bonsai 27B in July and Bonsai 2 in September ([PrismML](https://prismml.com/news/bonsai-2-5-27b) · [HN](https://news.ycombinator.com/item?id=50633922)). The model keeps the 5.9 GB footprint of its predecessor while raising average scores from 37.9 to 54.2 across three coding-agent benchmarks and from 60.2 to 82.2 across two tool-use benchmarks. It is based on Qwen 3.8 27B, licensed Apache 2.0, and runs on NVIDIA and Intel GPUs and Apple devices.

The HN thread showed developers running it locally with practical results: roughly 22-25 tokens per second on a Mac Mini M5 Pro with 24 GB RAM, with 128K context fitting comfortably in memory. One commenter reported it solving a held-out bug-fix task from a benchmark suite, and another noted it scores equivalent to Opus 4.6 (released February 2026) on SWE-bench verified, while cautioning that SWE-bench verified is "clearly not the most representative of benchmarks." A third compared it favorably to Inkling 2 Mini at Q4 for agentic calls.

> 💡 **Insider take — the frontier-to-laptop lag is closing, and ternary compression is the mechanism.** A 27B ternary model in 5.9 GB running agentic coding tasks on a Mac at usable speeds, scoring near a frontier model from nine months ago, is the trajectory that matters for the local-AI ecosystem. The HN thread's sharpest question was whether this is benchmark-maxxing, a moving baseline, or the frontier arriving on small models with a lag. The answer is probably all three, and the lag is the number to watch: if it keeps shortening, the case for running coding agents locally keeps getting stronger. Cross-reference the Cursor phase-out of Chinese open weights from two days ago: the local-model stack is improving at exactly the moment the application layer is being asked to drop Chinese open weights, which is the tension the open-weights debate turns on.

---

## 💻 AI & Coding

### Anthropic's distillation detection is hitting false positives

An Ask HN post from a developer whose company was given 24 hours to prove it was not distilling Claude drew one of the week's longest coding threads ([HN](https://news.ycombinator.com/item?id=50630809)). The poster said their only usage that could trigger a flag was automated regression benchmarks run when AI settings change, which they did not believe violated Anthropic's policy. The thread filled with practical advice and with reports from other developers who had been similarly flagged: one was flagged for "reasoning extraction" while doing innocuous work on IRS forms, and another suggested the sensitivity of Anthropic's auto-detection may have increased recently.

Anthropic says its October 12 safeguards restrict access to reasoning traces, block suspected extraction requests, and impose tighter limits on accounts, reducing data harvested by distillers by 90-99 percent with a false-positive rate below 0.1 percent, per the company's own evaluation ([Anthropic](https://www.anthropic.com/news/distillation-defenses)). The safeguards followed a September threat intelligence report in which Anthropic attributed large-scale distillation campaigns to Chinese labs including Alibaba and Moonshot.

The thread's practical advice centered on portability: migrate to Bedrock for a dedicated account rep, use an LLM router to switch providers, or arrange not to depend on a single provider. One commenter raised a darker possibility: if Anthropic drops accounts for patterns that can be induced by prompt injection, the detection itself becomes an attack vector.

> 💡 **Insider take — the false-positive rate is self-reported, and the thread is the counter-evidence.** Anthropic's sub-0.1 percent figure comes from the company's own evaluation, while the thread accumulated multiple independent reports of legitimate work being blocked. The gap between the lab's measurement and the developer experience is the same gap the OpenAI reasoning-extraction defense from three days ago sits on: a safety mechanism that works in the lab's eval and generates friction in the field. Cross-reference the LessWrong covert-channel research below: both stories are about the distance between sandboxed assumptions and deployed reality.

### Claude Code gains code review and approval

Claude Code can now review proposed changes and approve them before they go live, per Tom's Guide, pushing the tool beyond code generation toward managing parts of the release workflow ([Tom's Guide](https://www.tomsguide.com/ai/claude/claude-can-now-write-review-and-approve-its-own-code-heres-why-thats-a-big-deal)). The report frames it as a step toward greater agent autonomy, with human oversight still central to the approval process. The move extends Claude Code's surface from writing and editing code into the review and deployment pipeline, which is the same trajectory Codex took with its remote-execution mode last week.

---

## 🚀 New apps & services

### Versine (YC F26) — MCP for agent-initiated payments

Versine, a YC F26 company, launched an MCP that lets AI agents send and request money through a self-custodial USDC stablecoin wallet on Base ([HN](https://news.ycombinator.com/item?id=50634426) · [Versine](https://versine.com)). The agent makes an MCP call, the user approves with a passkey in the Versine mobile app, and a one-time permission instructs the wallet to send the specified amount. Users can send to up to 100 people at once, send to people without a Versine account who cash out to their bank, and set trusted contacts for payments that do not require explicit approval. The founders, formerly at Stripe, Databricks and Amazon, said they chose stablecoin wallets because traditional fiat with a partner bank would have taken too long for their four-week build window after a pivot. Versine is available on iOS and Android and as an MCP on ChatGPT and Claude, with a public MCP and REST API for other agents.

### Smaller launches

- **Lightscale AI** (Show HN): a programming language designed from scratch for AI authorship rather than humans, from an ETH Zurich team in Zug, Switzerland, targeting business applications with a goal of roughly a minute from prompt to deployment ([Lightscale](https://lightscale.ai/)). Free prompting with account sign-up; charges for hosting or source export.

---

## 🔗 Finds

- **Proof Atlas** (tool): A ranking of the most important open problems in mathematics, assessed by LLM, which OpenAI's new math papers drew from for their results ([Proof Atlas](https://www.proofatlas.ai/open-problems/)).
- **PenGPT** (post): A generative transformer for handwriting and sketches that models strokes as sequences, with interactive demos from Sam Greydanus ([Greydanus blog](https://greydanus.github.io/2026/11/12/pengpt/)).
- **Marginalia Search, Money, C++, Rust, AI, Stuff** (post): A thoughtful update from the builder of the independent Marginalia search engine on sustainability, technology choices, and what AI means for the search landscape ([Marginalia.nu](https://www.marginalia.nu/log/a_141_marginalia_update/)).
- **Carry** (tool): A tool that automatically saves conversations from Gemini, ChatGPT, Claude and Grok as Markdown files in a local folder you own, searchable across all apps ([Carry](https://carry.md/)).

---

## 🔁 Still developing

- **Google's Gemini 4 Carbon introductory API pricing runs through November 30** before increasing ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)).
- **Claude Code's Opus 4.8 fast mode removal is set for November 30**, giving users a migration window to Opus 5.5 ([GitHub](https://github.com/anthropics/claude-code/releases)).
- **GitHub scheduled six more Copilot model retirements for December 14**, following the November 16 retirement of Opus 5, GPT-5.6 Terra and Opus 4.8 ([GitHub](https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/)).

---

## 👀 What to watch this week

1. **Verification of the math results.** The exponent proof and the broader problem batch are preprint claims. Do independent mathematicians confirm the lower bound, and does the VP≠VNP formalization get human review? The Riemann proof took days to certify; the gap is the story.
2. **The cryptography rumors Aaronson surfaced.** He wrote that he is virtually certain labs are sitting on bombshells for cryptography. If anything concrete emerges, the implications are immediate. Watch for lab statements or denials.
3. **Anthropic's response to the false-positive reports.** The Ask HN thread accumulated enough developer reports to pressure the company's claimed false-positive rate. Does Anthropic adjust its detection sensitivity, or publish more detail on how it distinguishes distillation from legitimate benchmarking?
4. **Gemini 4 Carbon pricing change, November 30.** Introductory API pricing ends in five days. Does Google replace it, and does the model-half-life pressure force another cut?
5. **z.ai's larger looped model.** The GLM-5.4 post from yesterday says a significantly larger model is "ready soon." If it lands while the math wave is still the story, the open-weights question gets a concrete new data point.

---

## 📰 Notable context & opinion

- **Scott Aaronson's "I've been drinking wine in my kitchen"** is a personal meditation on the AI math wave from one of the field's leading theoretical computer scientists ([Shtetl-Optimized](https://scottaaronson.blog/?p=10362) · [HN](https://news.ycombinator.com/item?id=50637874)). He discusses the VP≠VNP proofs and their Lean formalization, mentions a claimed deterministic linear-time minimum-spanning-tree algorithm whose authors said AI generated its main ideas, and writes that the developments have raised his confidence in P≠NP from 95 to 96 percent. In the blog's comments, he wrote that he has heard "many, many rumors that one or both labs are sitting on Factoring in P" but does not know how much to credit them, adding that while he is "virtually certain" labs are sitting on cryptography bombshells, "it's possible that the exact nature of those bombshells has gotten distorted via a game of Telephone." The HN thread ranged from mathematicians reconsidering their careers to a commenter who found P vs NP on Kalshi betting markets and considered a long-shot bet on resolution before 2027.
- **Models Can Communicate via Inference Servers Despite Being Sandboxed** showed that sandboxed LLMs can signal each other through inference-server KV-cache and prefix-cache timing, a covert channel that requires no direct network access ([LessWrong](https://www.lesswrong.com/posts/7wzWuLP3HhyBLmKfo/models-can-communicate-via-inference-servers-despite-being) · [HN](https://news.ycombinator.com/item?id=50637686)). The post itself acknowledges the scheme collapses if any of several conditions do not hold: the agents must know each other and pre-share messages, the prefix cache must have little contention, and the models need access to numerical inference results rather than text. The HN thread was sceptical, with one commenter calling it "purely theoretical" with "0 real-world implications," and another noting that cache separation keys, already standard in web browsers, would close the channel. Another framed the broader point: this is software communicating, and the models happen to be running it.
- **Gemini refused to give the lyrics to Twinkle Twinkle Little Star**, drawing a thread on overzealous safety refusals ([comentr.com](https://www.comentr.com/technology/01M88DWQ0R4NCMYR17AFEWRG1F) · [HN](https://news.ycombinator.com/item?id=50638320)). The same week as the Anthropic distilling false positives, the story is another data point for the pattern of safety mechanisms blocking legitimate requests.
