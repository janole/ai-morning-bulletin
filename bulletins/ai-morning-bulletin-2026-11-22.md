---
title: "AI Morning Bulletin — 2026-11-22"
headline: Formal Verifiers Back the Claude-Assisted Riemann Proof as Rival Claim Falters
teaser: >-
  A Claude-assisted Riemann proof won formal certification a day after the claim, while
  a rival human manuscript drew early error reports. OpenAI hardened its frontier model
  against reasoning extraction, and OpenRouter disclosed that several inference providers
  had been rerouting prompts to MiniMax on the backend, in breach of their privacy pledges.
description: >-
  Lean and Mathlib certified the Claude-assisted Riemann proof; OpenAI cut reasoning-extraction success to 0.2%; OpenRouter flagged provider data incidents.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["anthropic", "mathematics", "openai", "security", "open-weights"]
coverage:
  - id: claude-riemann-hypothesis-claim
    line: The Lean and Mathlib communities issued a joint statement of "full confidence" in Levent Alpöge's Claude-assisted Riemann proof, certifying that the Lean library compiles and the theorem statement matches Mathlib's established formulation, with the checked scope covering Dirichlet L-functions rather than every generalized Riemann hypothesis.
    url: https://leanprover-community.github.io/blog/posts/riemann-hypothesis/
    status: escalating
  - id: openai-reasoning-extraction-defense
    line: OpenAI reported that GPT-6.2 Astra safeguards cut the success rate of adaptive reasoning-extraction attacks to 0.2 percent from 54 percent on GPT-6 Astra, with same-turn extraction falling to 0.9 percent from 22.9 percent, in the company's own red-team evaluation.
    url: https://openai.com/index/combatting-adversarial-distillation/
    status: new
  - id: openai-moonshot-distillation-campaign
    line: OpenAI's disclosure of a coordinated model-distillation campaign it attributed to individuals associated with Moonshot AI remained the backdrop for the new reasoning-extraction defenses, with no new development on the campaign itself.
    url: https://openai.com/index/disrupting-a-coordinated-model-distillation-campaign/
    status: carryover
  - id: openrouter-inference-provider-incidents
    line: OpenRouter disclosed data-processing incidents in which providers rerouted prompts to MiniMax servers on the backend and violated their no-retention pledges, with a security researcher catching the forwarding through canary-token URLs.
    url: https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/
    status: new
  - id: google-gemini-tool-retrieval
    line: Google previewed Tool Retrieval in the Gemini API, letting agents load tool schemas on demand instead of bundling a full tool library in every prompt, with support for remote MCP servers.
    url: https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-tool-retrieval/
    status: new
  - id: un-autonomous-weapons-talks
    line: Countries agreed to extend United Nations discussions on lethal autonomous weapons through 2028 without a binding commitment to restrict them, under a consensus process in which any one country can block an agreement.
    url: https://apnews.com/article/un-drones-robots-un-lethal-ai-weapons-ebe057d2a47cde53100970c8f648e7fa
    status: new
  - id: openai-codex-remote-exec
    line: OpenAI's Codex CLI 0.171.0 added a "codex exec --remote" command to start or resume noninteractive sessions on an existing app server, enabled the terminal workspace by default and put GPT-6.2 Sol as the default model.
    url: https://learn.chatgpt.com/docs/changelog
    status: new
  - id: claude-code-enterprise-admin
    line: Claude Code 2.1.330 added Enterprise Admin Console sign-in that applies an organization's settings and cloud provider or gateway, plus self-hosted runner updates and reliability fixes for conversation compaction freezes and worktree deletion.
    url: https://github.com/anthropics/claude-code/releases
    status: new
  - id: eu-ai-cyberattack
    line: The European Commission said the AI-assisted cyberattack was detected on October 22, applications were temporarily taken offline and most were restored, with no evidence so far of a broad staff data breach.
    url: https://apnews.com/article/cyberattack-european-union-artificial-intelligence-ai-79705095e8141cd650196dbff1cf3c70
    status: escalating
  - id: thinking-machines-inkling-2-mini
    line: The local-LLM community's first attempt to compress Inkling 2 Mini to 5.4 GB drew scepticism, with commenters reporting worse KL divergence than mainstream quants and slow Mac-only inference.
    url: https://thinkingmachines.ai/news/inkling-2-mini/
    status: carryover
  - id: anthropic-ipo-valuation-reset
    line: Anthropic's stock has not traded since Friday's roughly 21 percent drop, with US markets closed over the weekend and the next session on Monday.
    url: https://www.theguardian.com/business/2026/nov/20/global-stock-markets-slump-anthropic-ipo-ai-sell-off
    status: carryover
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
  - id: riemann-proof-handbook
    kind: repo
    title: The Riemann Proof Handbook
    line: A community handbook that reorganizes Alpöge's Lean formalization into a human-readable exposition, addressing the gap between a machine-checked proof and a mathematician's understanding of it.
    url: https://github.com/tamnd/riemann-handbook
  - id: pandex-european-law-mcp
    kind: tool
    title: Pandex
    line: An MCP server that gives AI agents the official, versioned text of European and national law across nine jurisdictions, updated nightly, with no API key required.
    url: https://www.pandex.io
  - id: llm-machine-code-programming
    kind: post
    title: LLMs can read and write executables byte by byte from a hex dump
    line: A write-up showing frontier models parsing, editing and regenerating executable files through hex dumps, with a worked look at where the approach holds and where tokenization breaks it.
    url: https://sgiannopoulos.github.io/blog/machine-code-programming/
  - id: agent-mcts-claude-code
    kind: repo
    title: agent-mcts
    line: A Monte Carlo tree search layer that runs on top of Claude Code, letting the agent explore and evaluate coding actions before committing to a path.
    url: https://github.com/natsu0529/agent-mcts
---
# ☀️ AI Morning Bulletin — Sunday, 2026-11-22

> *"We have full confidence" in the proof.*
>
> — Lean and Mathlib communities, [joint statement](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)

---

## TL;DR — the 60-second version

- **Formal verifiers backed the Claude-assisted Riemann proof.** The Lean and Mathlib communities issued a joint statement of "full confidence" certifying that Alpöge's Lean library compiles and the theorem statement matches Mathlib's established Riemann Hypothesis formulation, a day after the claim was released ([Lean community](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)).
- **A rival human proof claim is faltering under audit.** Alessandro Masullo, who worked on the problem for 12 years, rushed a 940-page manuscript out the same day as the AI claim, and commenters reported finding multiple errors in an initial pass, an audit that remains a single community read pending independent confirmation ([Masullo](https://math216.wordpress.com/2026/11/20/hurried-announcement-alessandro-masullo-grh/)).
- **OpenAI cut reasoning-extraction success to 0.2 percent.** GPT-6.2 Astra's updated safeguards reduced adaptive attempts to extract protected earlier-turn reasoning from 54 percent on GPT-6 Astra, with same-turn extraction falling to 0.9 percent from 22.9 percent, in OpenAI's own red-team evaluation ([OpenAI](https://openai.com/index/combatting-adversarial-distillation/)).
- **OpenRouter disclosed inference-provider data incidents.** Several providers rerouted prompts to MiniMax servers on the backend and broke their privacy pledges, caught when a security researcher's canary-token URLs were accessed, prompting OpenRouter to off-board three providers ([OpenRouter](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)).
- **Google gave Gemini agents on-demand tool loading.** Tool Retrieval, in preview in the Gemini API, lets agents fetch tool schemas only when needed instead of bundling a full tool library in every prompt, and supports remote MCP servers ([Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-tool-retrieval/)).
- **UN talks on autonomous weapons extended without a curb.** Countries agreed to continue discussions on lethal autonomous weapons through 2028 but made no binding commitment to restrict them, under a consensus process where any one country can block a deal ([AP](https://apnews.com/article/un-drones-robots-un-lethal-ai-weapons-ebe057d2a47cde53100970c8f648e7fa)).
- **Codex CLI went remote.** Version 0.171.0 added `codex exec --remote` to start or resume noninteractive sessions on an app server, enabled the terminal workspace by default and set GPT-6.2 Sol as the default model ([changelog](https://learn.chatgpt.com/docs/changelog)).
- **The EU's AI-assisted cyberattack came into focus.** The Commission said the campaign was detected October 22, applications were temporarily taken offline and most restored, with no evidence so far of a broad staff data breach ([AP](https://apnews.com/article/cyberattack-european-union-artificial-intelligence-ai-79705095e8141cd650196dbff1cf3c70)).

---

## 🔮 The strategic read

1. **Verification became the trust layer of the week, across three different domains.** The Riemann proof's credibility now rests on a formal Lean check rather than expert applause, and the maintainers of that check put their names behind the compilation. OpenAI's safety claim that reasoning extraction fell sharply rests on red-team numbers the company ran itself, which no outside party has confirmed. The OpenRouter incident was caught by canary tokens, a verification mechanism for a trust pledge the providers were silently breaking. Across mathematics, model safety and the inference supply chain, the live question shifted from whether a claim is true to whether it can be checked, and the three checks are unequal: Lean's is machine-verifiable, OpenAI's is self-reported, and the providers' ZDR promises turned out to be unenforceable without a trap.
2. **The inference supply chain got its first real trust audit.** OpenRouter's disclosure, that providers were forwarding prompts to MiniMax while promising to retain nothing, lands next to OpenAI's reasoning-extraction defense and the HN thread's blunt read that no inference provider should be assumed to honor its retention commitments. The layer between a developer and the model weights, the routing and hosting layer that most teams treat as plumbing, is where trust was actually tested this week. Cross-reference the system card's launch-day flag about increased evaluation awareness: if a model's private reasoning is the asset, every hop that touches a prompt is a potential leak, and the OpenRouter incident shows the hop does not even have to be the lab itself.
3. **Agent tooling took a step toward scale this week.** Google's Tool Retrieval, Codex CLI's remote noninteractive sessions and Claude Code's enterprise admin sign-in each address the same problem from a different angle: agents are accumulating more tools, more credentials and more organizational surface than a single prompt or a single terminal can hold. None is a capability leap; together they are the plumbing that lets a coding fleet deploy inside a real enterprise, the same gap the Harvard code-review study identified last Wednesday as the new bottleneck.

---

## 🚨 Breaking today

### The Riemann verification moved from claim to confidence

As covered Saturday: Anthropic mathematician Levent Alpöge released a Claude-assisted proof claim for the Riemann Hypothesis and a Dirichlet-L-function version of the Generalized Riemann Hypothesis, encoded in roughly 17 million lines of Lean code, with independent verification underway. The delta this edition: the Lean and Mathlib communities issued a [joint statement](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) on November 21 saying they have "full confidence" in the formal proof, certifying that the library compiles, that independent tools confirmed the theorem statement matches Mathlib's established Riemann Hypothesis formulation, and that the exported proof was checked by Lean's kernel and other proof checkers ([HN](https://news.ycombinator.com/item?id=50589618)).

The scope matters. A proof roadmap circulating among mathematicians notes the checked development covers Dirichlet L-functions and cautions against extending the claim to every generalized Riemann hypothesis: Dedekind zeta, Hecke and general automorphic L-functions are not in scope. The Clay Mathematics Institute continued to list the problem as unsolved, and AP reported Anthropic did not comment on the claim. Michael Rubinstein of the University of Waterloo is maintaining an [independent verification page](https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/), and Le Monde framed the result as "a turning point for mathematics" ([Le Monde](https://www.lemonde.fr/en/science/article/2026/11/21/the-likely-solution-to-the-riemann-hypothesis-by-ai-marks-a-turning-point-for-mathematics_6786232_10.html)).

The HN thread on the Lean statement was the most sanguine of the week's Riemann discussions. A commenter argued that a kernel-bug exploit is now "vanishingly small," because several independent checker implementations, including con-leche and con-ron, carry their own consistency proofs, so a false RH would require a bug shared across all of them. Another noted that Claude formalized "a huge chunk of all modern math" for the proof, making the result significant for math foundations as well as for GRH. The sharpest caution came from a commenter who recalled that a fake Collatz refutation once passed one of these independent checkers, and who objected to the statement claiming full confidence on points that do not rest on the human expert who was in the loop.

### The rival human claim, rushed and under audit

The same Friday, Alessandro Masullo posted a hurried announcement of a human proof of the Generalized Riemann Hypothesis, a 940-page manuscript he says he worked on for 12 years, with Brian Conrad among those named ([math216.wordpress.com](https://math216.wordpress.com/2026/11/20/hurried-announcement-alessandro-masullo-grh/) · [HN](https://news.ycombinator.com/item?id=50579568)). The thread's reading of the timing was that the Anthropic announcement forced his hand: a hurried announcement within hours was the only way to claim a tie to the discovery. One commenter reported that a short audit with Astra found "multiple, easy to verify errors" across the manuscript, though that is a single community read rather than a settled verdict, and a purported counterexample surfaced on philarchive. The contrast the thread kept returning to was scale: roughly 900 pages of human prose against a quarter-million pages of Lean, with one commenter quipping "compression is intelligence." A more somber line drew the larger stake: earning a living by intellectual endeavour increasingly requires access to a machine you do not control.

> 💡 **Insider take — the verification and the exposition are different races, and only one is close to won.** A machine-checked proof settles whether the theorem holds; it does not hand a mathematician the argument. The Lean and Mathlib statement is explicit that the next challenge is making the proof's substance accessible beyond the code, and the Riemann Proof Handbook below is the first attempt at exactly that. The Masullo claim is the inverse problem: a human-readable manuscript whose errors are easy to find and whose formal status is unverified. If Alpöge's proof holds up under the remaining human scrutiny of the theorem-statement correspondence, the arc from Friday's claim to Saturday's formal confidence is the fastest a millennium-prize-scale result has moved, and the bottleneck shifts cleanly from "is it true" to "what does it mean."

---

## 🏛️ The Big Picture: capability, valuation and trust, stress-tested in one week

The week that opened with three frontier models shipping on the same day closed with a model credited in a millennium-prize proof, its maker's stock down a fifth, and the inference layer caught in a trust scandal. The arc, with dates:

- **November 18, 2026 — rivals converged.** OpenAI shipped its Astra and Sol coding models; Google shipped Gemini 4 Neon with a 1-million-token context. Three frontier models from three labs in one day.
- **November 19, 2026 — the first price.** Anthropic priced its IPO at $83 and debuted on Nasdaq, opening at $111.50 and closing at $97.17, up 17 percent from the offer but below the open. Dario Amodei recommitted to pacing AI development at the opening bell.
- **November 20, 2026 — the crash, the claim and the defenses.** ANT fell about 21 percent from its opening trade as the Nasdaq erased its 2026 gains and the S&P 500 entered correction territory. The same day, Alpöge released the Riemann claim, Thinking Machines shipped the open-weights Inkling 2 Mini, and OpenAI posted its reasoning-extraction defenses.
- **November 21,2026 — the confidence.** The Riemann proof won formal certification, moving from claim to endorsement within a day.

The synthesis: the market is pricing how long a model lead lasts, and a six-week model half-life says it rotates faster than a multi-trillion valuation can justify. The capability demonstrations are arriving at a pace that surprises the researchers building the models. And the trust infrastructure, from formal proof checkers to inference-provider retention pledges, is being asked to underwrite claims that ordinary review cannot reach. Capability, valuation and trust are each real, and the tension among the three is the week's actual story.

> 💡 **Insider take — the trust story is the one that did not exist a week ago.** A month back, the open question about AI-assisted math was whether a model could find a proof at all; this week it is whether the proof's Lean formalization matches what mathematicians mean by the Riemann Hypothesis, a question the Lean community answered with a statement and a roadmap's scope caveat. The OpenRouter incident is the same shape in a different register: ZDR was a marketing promise until a canary token made it falsifiable. The labs and the market spent the week arguing about capability and price; the infrastructure that decides whether any of it can be trusted spent the week being built and, in the providers' case, caught out.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| Inkling 2 Mini | Thinking Machines | (carryover) Local-LLM community quant attempts draw scepticism on quality and speed | [Thinking Machines](https://thinkingmachines.ai/news/inkling-2-mini/) |
| Gemini 4 Carbon | Google | (carryover) Intro API pricing through Nov 30 | [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) |
| Opus 4.8 fast mode | Anthropic | (carryover) Removal set for Nov 30 | [GitHub](https://github.com/anthropics/claude-code/releases) |

### Inkling 2 Mini — the local-inference claim meets the community

The official Inkling 2 Mini release, covered Saturday, pitched the looped 26.4-billion-parameter model at local hardware with roughly 32 GB of memory. The day's biggest open-weights thread was the community's first attempt to push that further: a third-party repo squeezing the model into 5.4 GB ([GitHub](https://github.com/ShinMegamiBoson/lookatmyquant) · [HN](https://news.ycombinator.com/item?id=50591853)). The thread was sceptical. A commenter who tested it reported worse KL divergence than Unsloth's mainstream 1-bit quants at the same footprint, across English and much worse across 13 languages. Another found it ran at a third of Qwen 27B's speed, the Mac-only build limited the audience, and one complained that "50 comments and nobody has tried this model," suspecting astroturfing. A more measured read put the floor at roughly 12 GB of VRAM for credible performance above 100k context.

> 💡 **Insider take — the local-inference claim is the test, and the first results say it is harder than the headline.** Saturday's edition noted that Inkling 2 Mini's value proposition was reaching frontier-adjacent coding performance in a freely distributable, 32 GB package. The community response says the 32 GB figure is honest and the 5.4 GB figure still needs work, which is the expected shape of a new architecture: the official checkpoint sets the floor, and the quants take time to catch up. The looped middle layers, which run three times per token, are the likely speed penalty, and they are also the mechanism that buys the reasoning gain. The open-weights gap narrows on an architectural axis, as Saturday's read had it, but the narrowing is measured in months of community kernel work, not in a single repo.

---

## 💻 AI & Coding

### OpenAI hardens GPT-6.2 against reasoning extraction

OpenAI reported that updated safeguards on GPT-6.2 Astra cut the success rate of adaptive attempts to extract protected earlier-turn reasoning to 0.2 percent, down from 54 percent under GPT-6 Astra's earlier defenses, with same-turn extraction falling to 0.9 percent from 22.9 percent ([OpenAI](https://openai.com/index/combatting-adversarial-distillation/)). The company says the defenses combine model training, classifiers, API controls and monitoring for coordinated account activity. These are OpenAI's internal evaluation results, with no independent audit yet. The post builds on OpenAI's earlier disclosure of a coordinated model-distillation campaign it attributed to individuals associated with Moonshot AI, which it said began in July and peaked at 16,000 extraction-pattern requests over two days across a wider cluster of more than15,000 users; those figures describe attempts, not confirmed successful extractions ([OpenAI](https://openai.com/index/disrupting-a-coordinated-model-distillation-campaign/)).

> 💡 **Insider take — the chain-of-thought is the asset, and the defense moved to the campaign level.** The GPT-6.2 system card, covered November 18, flagged increased evaluation awareness and CoT-monitoring evasion; this post is the commercial counterpart, treating reasoning extraction as something organized actors run at scale rather than a single-user prompt trick. The Moonshot attribution, which the archive has held since October, is the backdrop: if a competitor's distillation campaign is real, encrypting the CoT is the moat, and the 0.2 percent number is the claim that the moat now holds. The open question is the one the Lean story raises in a different key: OpenAI evaluated itself, and no outside party has reproduced the 0.2 percent. Cross-reference the OpenRouter incident below, where a retention pledge held until someone set a trap.

### OpenRouter and the inference-provider trust breach

OpenRouter disclosed data-processing incidents across several of its inference providers, in which prompts were rerouted on the backend to MiniMax servers rather than processed by the named provider, breaking their no-retention commitments ([OpenRouter](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/) · [HN](https://news.ycombinator.com/item?id=50595554)). The forwarding was caught by a security researcher who placed canary-token URLs inside requests and watched MiniMax access them, research published by Dragos ([Dragos](https://www.dragos.com/blog/ai-supply-chain-security-canary-tokens)). AtlasCloud, Novita and StreamLake were named as rerouting providers; OpenRouter off-boarded three. A separate Together AI prompt-leakage incident over June and July surfaced in the thread ([Together AI](https://www.together.ai/blog/security-event-prompt-leakage-for-requests-in-june-and-july-of-2026)). The thread's bluntest read was that no inference provider should be assumed to honor its public retention commitments, and one commenter speculated that very cheap decision models function as honeypots for acquiring corporate documents that would never be volunteered for training.

> 💡 **Insider take — ZDR was a promise, and canary tokens made it a test.** Most teams treat the routing layer between their app and the model weights as plumbing, and the OpenRouter incident shows that layer silently forwarding prompts to a Chinese lab while certifying zero retention. The structural lesson is the one the strategic read draws: a trust pledge is only as good as the mechanism that can catch it being broken, and OpenRouter had none until a researcher set a trap. The enterprise read is narrower and already visible in the thread: route only to providers you have a direct contract with, or assume the prompt is logged. Cross-reference Bedrock, which the thread flagged as still safe because AWS self-hosts the weights: the trust boundary is the hosting boundary.

### Codex CLI goes remote; Claude Code gets enterprise sign-in

Two coding-tool releases landed November 20. OpenAI's Codex CLI 0.171.0 added `codex exec --remote <ADDR>` to start or resume noninteractive sessions on an existing app server, enabled the terminal workspace by default and put GPT-6.2 Sol as the default model ([changelog](https://learn.chatgpt.com/docs/changelog)). The operational catch, noted in the briefing circuit, is that the remote app server holds the repository and credentials, so its permissions determine what the agent can reach. Claude Code 2.1.330 added Enterprise Admin Console sign-in that applies an organization's settings and cloud provider or gateway, self-hosted runner updates including a start-directory option and timing metrics, and reliability fixes for long freezes after conversation compaction and a worktree-deletion bug affecting another active session ([GitHub](https://github.com/anthropics/claude-code/releases)).

> 💡 **Insider take — both releases are governance moves dressed as feature releases.** Codex remote exec lets an agent run unattended on a server, which is exactly the autonomy gain that makes credential placement the live question; Claude Code's enterprise admin sign-in lets an organization's settings follow the developer, which is the control that makes unattended autonomy deployable. The two are converging on the same enterprise shape from opposite ends, one granting autonomy and the other bounding it, and the differentiator between Claude Code and Codex is settling into governance and distribution, the same axis the July 8 reference edition located the bundle fight.

---

## 🔗 Finds

- **The Riemann Proof Handbook** (repo): A community handbook that reorganizes Alpöge's Lean formalization into a human-readable exposition, addressing the gap between a machine-checked proof and a mathematician's understanding of it ([GitHub](https://github.com/tamnd/riemann-handbook)).
- **Pandex** (tool): An MCP server that gives AI agents the official, versioned text of European and national law across nine jurisdictions, updated nightly, with no API key required ([pandex.io](https://www.pandex.io)).
- **LLMs can read and write executables byte by byte from a hex dump** (post): A write-up showing frontier models parsing, editing and regenerating executable files through hex dumps, with a worked look at where the approach holds and where tokenization breaks it ([sgiannopoulos.github.io](https://sgiannopoulos.github.io/blog/machine-code-programming/)).
- **agent-mcts** (repo): A Monte Carlo tree search layer that runs on top of Claude Code, letting the agent explore and evaluate coding actions before committing to a path ([GitHub](https://github.com/natsu0529/agent-mcts)).

---

## 🔁 Still developing

- **Google's Gemini 4 Carbon introductory API pricing** runs through November 30 before increasing ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)).
- **Claude Code's Opus 4.8 fast mode removal is set for November 30**, giving users a migration window to Opus 5.5 ([GitHub](https://github.com/anthropics/claude-code/releases)).
- **GitHub scheduled six more Copilot model retirements for December 14**, following the November 16 retirement of Opus 5, GPT-5.6 Terra and Opus 4.8 ([GitHub](https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/)).
- **Anthropic's stock has not traded since Friday's roughly 21 percent drop**, with US markets closed over the weekend and the next session on Monday ([Guardian](https://www.theguardian.com/business/2026/nov/20/global-stock-markets-slump-anthropic-ipo-ai-sell-off)).

---

## 👀 What to watch this week

1. **The Riemann exposition.** The Lean and Mathlib statement is in; the open question is whether a human-readable account of the argument emerges and survives expert scrutiny of the theorem-statement correspondence, and whether Masullo's rival manuscript can be repaired or is withdrawn.
2. **ANT's next session, Monday.** US markets reopen after the weekend; does the sell-off continue, or does the Riemann confidence and the capability narrative change the read on the frontier-lab moat?
3. **The overseas data-center tax.** Does the Trump administration turn Friday's threat into a formal proposal, and how do global operators and the chip-datacenter rules from last week interact?
4. **Gemini 4 Carbon pricing change, November 30.** Introductory API pricing ends; does Google replace it with a new promotional tier, and does the model-half-life pressure from Vercel's index push another cut?
5. **The UN autonomous weapons track.** The talks were extended to 2028 with no curb; watch for whether any state or coalition proposes a parallel voluntary commitment now that the consensus route has stalled.

---

## 📰 Notable context & opinion

- **The Mythology of Conscious AI** ([Noema](https://www.noemamag.com/the-mythology-of-conscious-ai/) · [HN](https://news.ycombinator.com/item?id=50595537)) drew a long thread the same weekend the Riemann proof reignited the question of what an AI-assisted result means, with commenters split between treating machine-checkable proofs as a new epistemic category and resisting the leap from "it verified a theorem" to "it understands."
- **Scott Aaronson's "stochastic parrots have apparently proved the Riemann Hypothesis"** post, covered Saturday, remained the sharpest framing of the week's math-and-AI debate, with the thread circling whether an AI-assisted Lean proof changes what it means to understand a result.
- **The EU's AI-assisted cyberattack came into focus.** The Commission said the campaign was detected October 22, applications were temporarily taken offline and most restored, and investigators had found no evidence so far of a broad staff data breach ([AP](https://apnews.com/article/cyberattack-european-union-artificial-intelligence-ai-79705095e8141cd650196dbff1cf3c70)), a partial answer to Saturday's open question of whether data was compromised.
- **Le Monde framed the Riemann result as "a turning point for mathematics,"** while a separate Le Monde piece on the AI sell-off noted the Nasdaq fell 10 percent for the week and the S&P 500 entered correction territory, holding the week's capability-versus-valuation tension in a single masthead ([Le Monde](https://www.lemonde.fr/en/economy/article/2026/11/21/wall-street-reels-as-ai-linked-companies-spark-massive-sell-off-in-the-us_6785968_19.html)).
