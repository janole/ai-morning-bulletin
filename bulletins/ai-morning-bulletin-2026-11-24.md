---
title: "AI Morning Bulletin — 2026-11-24"
headline: Nvidia Reinstates Huang as the Market Surges and the Open-Weights War Reignites
teaser: >-
  Nvidia brought its founder back as CEO under presidential pressure, igniting a market rally
  that left the newly public Anthropic behind. The same day split the frontier's safety camp
  open, as Meta's Yann LeCun said Anthropic's Dario Amodei is using AI-danger warnings to push
  open models off the market, and a Chinese lab shipped a loop-transformer model aimed at the frontier.
description: >-
  Nvidia reinstated Jensen Huang as CEO; LeCun accused Amodei of hyping AI danger; z.ai shipped GLM-5.4, a loop-transformer model.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["nvidia", "open-weights", "anthropic", "safety", "china"]
coverage:
  - id: nvidia-jensen-huang-board-investigation
    line: Nvidia's board unanimously reinstated Jensen Huang as president, CEO and board director on November 23, less than two weeks after his resignation, after receiving US government input that his return posed no national-security risk and amid public pressure from President Trump.
    url: https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director
    status: escalating
  - id: anthropic-ipo-valuation-reset
    line: Anthropic's ANT closed around $87.64 on November 23, down about 1.4 percent, while Nvidia surged roughly 31 percent and the Nasdaq posted its best day since April 2025 on Jensen Huang's reinstatement.
    url: https://qz.com/anthropic-stock-ai-rally-jensen-huang-nvidia-112326
    status: escalating
  - id: lecun-amodei-open-weights-debate
    line: Meta chief AI scientist Yann LeCun accused Anthropic CEO Dario Amodei of hyping AI dangers so open models would be made illegal and he could stay in control, calling the stance a new form of medieval obscurantism.
    url: https://twitter.com/ylecun/status/2124550037912920090
    status: new
  - id: glm-5-4-loop-transformer
    line: z.ai released GLM-5.4, its first model built on a Loop Transformer that reuses a shared block of layers across multiple passes, which z.ai says reaches intelligence comparable to 2-3 trillion-parameter models and frames around generalized coding.
    url: https://z.ai/blog/glm-5.4
    status: new
  - id: anthropic-vp-vnp-formal-math
    line: An Anthropic internal Claude research model produced a proof that VP is not equal to VNP over every field, a major algebraic-complexity separation, with a Lean formalization the paper says is machine-checked but no human mathematician has verified.
    url: https://github.com/anthropics/formal-math/tree/main/vp-vnp
    status: new
  - id: openai-cisco-shirudo
    line: OpenAI and Cisco released Shirudo, an open-source runtime that applies signed eBPF shields to running Linux systems to block exploits while permanent patches are prepared, with a Codex-generated shield blocking a Java4Shell attempt in a controlled test.
    url: https://openai.com/index/introducing-shirudo/
    status: new
  - id: nariq-qwen38-27b-quant
    line: nari-labs released NariQ, 3-bit-and-lower quantizations of Qwen3.8-27B in a 10 GB file that the lab says retain near-BF16 quality on long-horizon agentic, math, multilingual and image tasks.
    url: https://huggingface.co/nari-labs/Qwen3.8-27B-NariQ-GGUF
    status: new
  - id: latent-introspection-injection
    line: An arXiv paper reported that large language models can detect prior concept injections, a finding on latent introspection of their own context.
    url: https://arxiv.org/abs/2602.20031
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
  - id: looped-transformers-explainer
    kind: post
    title: Looped Transformers
    line: A clear technical explainer of looped and recurrent-depth transformers, the architecture behind GLM-5.4 and GPT-6 Astra, covering how reusing layers trades compute for memory bandwidth.
    url: https://drhb.github.io/blog/posts/looped-transformers/
  - id: declare-ui-language
    kind: tool
    title: Declare
    line: A UI language designed for people and AI to share, pitched as a declarative way to describe interfaces that either can write.
    url: https://davidtemkin.github.io/declarelang/
  - id: hermit-crm
    kind: tool
    title: Hermit CRM
    line: An open-source CRM for solopreneurs that stores data in Markdown in git and exposes it through a web app, CLI and MCP server, built for AI agents to read and edit.
    url: https://hermitcrm.io/
  - id: lowering-perplexity-without-scaling
    kind: post
    title: Lowering Perplexity Without Scaling
    line: A technical look at reducing a model's perplexity without adding parameters or compute, landing in a week when OpenAI asked the frontier to cap exactly that number.
    url: https://micjm.com/blog/lowering-perplexity-without-scaling/
---
# ☀️ AI Morning Bulletin — Tuesday, 2026-11-24

> *A board that said he would not return brought him back under two weeks, and the frontier's safety argument turned into an accusation about who it serves.*

---

## TL;DR — the 60-second version

- **Nvidia's board reinstated Jensen Huang as CEO** under two weeks after his resignation, after President Trump pressed for his return and the board said US officials found no national-security risk ([Nvidia](https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director)).
- **The relief rally left Anthropic behind:** Nvidia surged and the Nasdaq posted its best day since April 2025, while the newly public ANT closed lower ([Motley Fool](https://www.fool.com/investing/2026/11/23/the-nasdaq-just-had-its-best-day-since-april-2025-anthropic-stock-fell-anyway/)).
- **Meta's Yann LeCun accused Anthropic's Dario Amodei** of hyping AI dangers so open models would be made illegal and he could "stay in control," calling it "medieval obscurantism" ([X](https://twitter.com/ylecun/status/2124550037912920090)).
- **z.ai shipped GLM-5.4, its first Loop Transformer**, reusing a shared block of layers across passes to claim intelligence comparable to 2-3 trillion-parameter models ([z.ai](https://z.ai/blog/glm-5.4)).
- **An Anthropic Claude research model produced a VP≠VNP proof** with a Lean formalization, but the paper says no human mathematician has checked it ([GitHub](https://github.com/anthropics/formal-math/tree/main/vp-vnp)).
- **OpenAI and Cisco released Shirudo**, an open-source eBPF runtime that shields unpatched Linux while patches are prepared ([OpenAI](https://openai.com/index/introducing-shirudo/)).
- **nari-labs claimed BF16-level quality from a 3-bit Qwen3.8-27B quant** in a 10 GB file, a first for long-horizon agentic tasks per the lab ([Hugging Face](https://huggingface.co/nari-labs/Qwen3.8-27B-NariQ-GGUF)).

---

## 🔮 The strategic read

1. **The Nvidia board that forced its founder out then reinstated him under presidential pressure, and the HN thread's sharpest read drew the parallel to the 2023 OpenAI board.** A firm's nominal governance structure buckles when the cost of holding the line gets large enough, and the thread named the pattern explicitly: the board members were nominally empowered to fire Huang, did fire him, and were then overruled by forces outside the boardroom. OpenAI's perplexity-limits proposal and Anthropic's board structure ask the same of their own governors, and neither has faced the stress test Nvidia's just did. The safety-pacing mechanisms rest on a board's willingness to hold when holding is expensive, and the Huang reversal is the closest thing to a live demonstration of what that costs.
2. **The open-weights fight moved from policy abstraction to personal accusation, and the capability it fights over keeps climbing.** LeCun named Amodei's motive on the same day z.ai's loop transformer claimed frontier depth for a model the lab promises to open-weight. The two camps are no longer debating thresholds; they are naming what the other wants. The perplexity cap OpenAI proposed last week is the kind of mechanism LeCun's camp reads as control by another name, and GLM-5.4 is the capability that makes the misuse case sharper either way. The Cursor phase-out shows the application layer is already being asked to drop Chinese open weights, so the fight is no longer hypothetical.
3. **Anthropic's math output arrived faster than the verification norms that would settle it.** A Claude model produced a VP≠VNP separation the same week the Lean and Mathlib communities certified its Riemann proof, and the new paper ships with a Lean formalization but an explicit caveat that no human has checked it. Two results, two verification statuses, one lab, one week: the gap between producing a proof and confirming it is the one the field has not closed.

---

## 🚨 Breaking today

### Nvidia brings Jensen Huang back

As covered earlier this month: Huang resigned November 12 after reporting of relationships, including with a person US intelligence agencies suspected was a Chinese asset, alongside export-control questions about whether Nvidia chips reached Chinese firms through legal Southeast Asian channels. CFO Colette Kress was named interim CEO, and the board had opened an independent investigation on November 8.

On November 23 the board unanimously reinstated Huang as president, CEO and board director ([Nvidia](https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director) · [HN](https://news.ycombinator.com/item?id=50611576)). The board said discussions with Huang satisfied it about his candor and leadership, and that it received input from senior US government officials indicating his reinstatement poses no national-security risk. President Trump, who had publicly pressed the board to bring Huang back, said in a statement that the Attorney General had confirmed the government possessed no evidence of unlawful conduct ([Bloomberg Law](https://news.bloomberglaw.com/tech-and-telecom-law/trump-praises-nvidias-decision-to-reinstate-huang-as-ceo)). The board's independent investigation continues, and congressional scrutiny continues as well.

The reversal came days after the board had been adamant on its November 18 earnings call that Huang would not be reinstated ([CBC](https://www.cbc.ca/news/business/nvidia-earnings-jensen-huang-9.7425620). Under Kress, Nvidia had reported record third-quarter revenue the week before, with guidance that assumes no Data Center compute revenue from China.

The market treated the return as relief. Nvidia surged roughly 31 percent, the Nasdaq rose about 6.5 percent and the S&P 500 about 4.7 percent, in the Nasdaq's best day since April 2025 ([Motley Fool](https://www.fool.com/investing/2026/11/23/the-nasdaq-just-had-its-best-day-since-april-2025-anthropic-stock-fell-anyway/) · [Yahoo Finance](https://finance.yahoo.com/markets/stocks/live/nvidia-live-updates-jensen-huang-reinstated-as-ceo-trump-says-he-convinced-board-165423793.html)). Anthropic's newly public ANT did not join the rally, closing around $87.64, down about 1.4 percent ([QZ](https://qz.com/anthropic-stock-ai-rally-jensen-huang-nvidia-112326)).

> 💡 **Insider take — the rally priced the chip supply.** Nvidia's surge is the market saying the AI buildout's bottleneck is back in place, and ANT's decline says the relief stopped at the compute layer. Huang's return matters to anyone buying GPUs, and matters less to anyone pricing a single lab's model lead, which is the gap the perplexity-limits proposal is trying to govern.

### LeCun calls Amodei's safety stance "medieval obscurantism"

Meta chief AI scientist Yann LeCun accused Anthropic CEO Dario Amodei of "hyping the dangers" of AI so that open models would be made illegal and Amodei could "stay in control," calling the position "a new form of medieval obscurantism" comparable to the Ottoman Empire banning the printing press for Arabic ([X](https://twitter.com/ylecun/status/2124550037912920090) · [HN](https://news.ycombinator.com/item?id=50615308) · [NDTV](https://www.ndtv.com/artificial-intelligence/ai-godfather-calls-dario-amodeis-mindset-medieval-questions-openai-exit-12365981)). LeCun, posting on November 22 in response to a resurfaced clip of Amodei's 2023 Senate testimony, added that Amodei left OpenAI "because he wasn't going to have control." In that testimony Amodei argued that closed-model providers can monitor use and revoke access whereas released weights cannot be controlled, while also saying open-source AI has benefits and that risks from then-available open models were limited.

Anthropic says it has not advocated a blanket ban on open-weight models. Amodei's stated position supports mandatory safety testing for sufficiently capable models, open or closed, alongside controls on advanced chips and industrial-scale distillation ([Anthropic](https://www.anthropic.com/news/position-open-weights-models)).

The HN thread split sharply. Some agreed the safety framing serves closed-lab commercial interests; others pressed the open-weights camp for concrete answers on how to stop a capable open model from walking a non-chemist through nerve-gas synthesis or a non-biologist through pathogen design. One commenter noted Geoffrey Hinton left a great deal of money at Google to warn of AI risk, suggesting motive is not the whole of the argument.

> 💡 **Insider take — the debate moved from thresholds to motives, and that is where it gets harder to resolve.** LeCun is naming what he thinks Amodei wants, which is an accusation about motive rather than a rebuttal of the safety case. The substantive divide is unchanged: open weights as a democratizing force versus open weights as an unmonitored misuse surface. What shifted is that the perplexity cap OpenAI proposed last week is the mechanism LeCun's camp reads as the control he is describing, and GLM-5.4's claimed frontier depth is the capability that makes the misuse case sharper. The Cursor phase-out shows the application layer is already being asked to drop Chinese open weights, so the policy fight is no longer hypothetical.

---

## 🏛️ The Big Picture: the Huang reversal

The dominant narrative of the past two weeks is the collapse and restoration of Jensen Huang's position, compressed from board confidence to resignation to reinstatement as personal-conduct reporting converged with an export-control story that was already building.

- **November 7** — The NYT reported that Nvidia chips had reached Chinese firms, the first reporting that put the export-control question alongside the personal story ([NYT](https://www.nytimes.com/2026/11/07/business/economy/nvidia-chips-chinese-firms.html)).
- **November 8–12** — The board opened an independent investigation overseen by independent directors; days later Huang resigned and CFO Colette Kress was named interim CEO, after reporting cited relationships including with a person US intelligence suspected was a Chinese asset ([Nvidia](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-CEO-Transition/default.aspx)).
- **November 18** — Under Kress, Nvidia reported third-quarter results with guidance assuming no China Data Center compute revenue; the board told investors there were no plans to reinstate Huang ([CBC](https://www.cbc.ca/news/business/nvidia-earnings-jensen-huang-9.7425620)).
- **November 23** — The board unanimously reinstated Huang after Trump pressed and officials signaled no security risk; the broad market rallied, while the board's independent investigation continues ([Nvidia](https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director)).

The synthesis: a board can weather a personal-conduct scandal at a company whose product is graphics cards; it is harder at a company that is also the chokepoint of US-China technology competition, where the same reporting touches whether its chips reached a strategic rival. The reversal shows the pressure that bends a board: a presidential statement, a market move, and government input that lifted the security question. The independent investigation continues, which means the GPU-flow question is not settled by the CEO's return.

> 💡 **Insider take — the question the reversal puts to the frontier is whether its safety governance is any more load-bearing than Nvidia's board turned out to be.** OpenAI's perplexity proposal asks labs to cap themselves by a shared number; Anthropic's structure asks its board to act against the company's interest if safety demands it. Both rest on a board's willingness to hold when holding is expensive. Nvidia's board held for eleven days. The safety-governance question is what happens when the cost of holding is a market crash and a presidential statement, not a news cycle.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **GLM-5.4** | z.ai (Zhipu) | New: first Loop Transformer; claims intelligence comparable to 2-3T-parameter models | [z.ai](https://z.ai/blog/glm-5.4) |
| **NariQ** (Qwen3.8-27B) | nari-labs | New: 3-bit quant claiming BF16-level quality, 10 GB file | [Hugging Face](https://huggingface.co/nari-labs/Qwen3.8-27B-NariQ-GGUF) |

### GLM-5.4 — z.ai's first loop transformer

z.ai released GLM-5.4 on November 23, its first flagship built on a Loop Transformer ([z.ai](https://z.ai/blog/glm-5.4) · [HN](https://news.ycombinator.com/item?id=50609685)). Instead of stacking more layers, the model reuses a shared block of layers across multiple passes, which z.ai says gives it reasoning depth comparable to 2-3 trillion-parameter models; VentureBeat reports the design runs 28 layers twice, aiming to match models up to four times its size ([VentureBeat](https://venturebeat.com/technology/z-ais-glm-5-4-aims-to-match-models-up-to-four-times-its-size-by-running-28-layers-twice)). The capability claim is the lab's, not independently benchmarked.

z.ai frames the release around "generalized coding," using code to build things beyond software. The blog's demos include a self-narrated music video, a six-axis robotic arm modeled in FreeCAD, a complete game with physics and combat, and an interactive 3D bird-watching scene with custom GLSL shaders. The model also adds vision capabilities. z.ai says it plans to open-source the weights after safety hardening, and the post closes by saying a significantly larger model is "ready soon," which HN commenters read as a roughly 3-trillion-parameter release in the coming weeks.

The thread flagged the tradeoff: GLM-5.4 can get caught in long "marathon thinking" loops, which commenters said inflates time-to-completion on simple tasks. One commenter noted the model is a pretrained model converted to looped rather than trained looped from scratch, making it a validation of the technique more than a from-scratch result. GLM-5.4 is available through z.ai's Coding Plan, not yet on OpenRouter or the regular API, per Simon Willison in the thread.

> 💡 **Insider take — the loop transformer is the compute-for-memory-bandwidth trade, and it is the right lever for a compute-constrained lab.** Reusing layers trades idle GPU compute for the memory bandwidth that is inference's main bottleneck, which is the same recurrent-depth idea Sebastian Raschka analyzed in GPT-6 Astra in September. For z.ai, the gain is matching frontier depth without frontier parameter counts, and the open-weights promise puts that depth into circulation. The "generalized coding" framing externalizes reasoning into a durable code artifact, which is a workaround for context-window decay as much as a capability claim. Cross-reference the LeCun-Amodei fight: a Chinese open weight claiming frontier depth is exactly the capability one camp defends and the other warns about.

### NariQ — a 3-bit quant that claims to keep BF16 quality

nari-labs released NariQ, 3-bit-and-lower quantizations of Qwen3.8-27B packed into a 10 GB file, with the lab claiming near-BF16 quality across agentic tasks, math, multilingual reasoning and image understanding ([Hugging Face](https://huggingface.co/nari-labs/Qwen3.8-27B-NariQ-GGUF) · [HN](https://news.ycombinator.com/item?id=50611402)). On the lab's benchmarks the 3-bit variant slightly exceeds BF16 on DeepSWE (41.0 versus 39.8), Terminal-Bench 2.1 (63.8 versus 62.6) and AIME 25+26 (98.3 versus 97.7), with quality falling off at 2-bit. Running it currently requires nari-labs' llama.cpp fork. The claim is the lab's; the headline is a smaller quant matching or exceeding full precision on long-horizon agentic work, which nari-labs calls a first for 3-bit-and-lower.

---

## 💻 AI & Coding

### Shirudo — a runtime shield for unpatched Linux

OpenAI and Cisco released Shirudo, an open-source runtime for applying temporary security protections to running Linux systems while teams prepare permanent patches ([OpenAI](https://openai.com/index/introducing-shirudo/) · [Cisco](https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2026/m11/cisco-and-openai-launch-shirudo-a-new-project-to-safeguard-agentic-ai.html) · [HN](https://news.ycombinator.com/item?id=50619630)). A "shield" runs as an eBPF program that observes or blocks activity at selected points in the operating system without restarting the service. Shields are cryptographically signed and checked before loading, the Linux eBPF verifier checks program safety, and TPM-backed evidence records which protections were loaded or removed. OpenAI says a Codex-generated shield blocked a Java4Shell exploit attempt against a running Elasticsearch service in a controlled test, which the company frames as a demonstration rather than proof across arbitrary systems. The project is pre-release: production use requires a compatible kernel with Shirudo's patches, signed-loader support and a TPM 2.0.

> 💡 **Insider take — Shirudo turns the same capability the export controls gate into a defensive runtime.** The model that could generate an exploit now generates the shield against it, and the signed-loader plus TPM design keeps a human in the deployment loop, which is the governance pattern the Huang reversal just showed is harder to hold than it looks. Cross-reference the Mythos export-control saga: the capability is restricted offensively and now open-sourced defensively, and the same lab building the shield is the one whose weights LeCun wants open and Amodei wants tested.

### Coding notes

- **Zed extracted GPUI into its own repository**, separating the UI framework that powers the Zed editor so other projects can adopt it ([GitHub](https://github.com/zed-industries/gpui) · [HN](https://news.ycombinator.com/item?id=50619103)). A tooling move for the coding-surface ecosystem more than an AI story, but relevant to anyone building agent interfaces.

---

## 🔗 Finds

- **Looped Transformers** (post): A clear technical explainer of looped and recurrent-depth transformers, the architecture behind GLM-5.4 and GPT-6 Astra, covering how reusing layers trades compute for memory bandwidth ([drhb.github.io](https://drhb.github.io/blog/posts/looped-transformers/)).
- **Declare** (tool): A UI language designed for people and AI to share, pitched as a declarative way to describe interfaces that either can write ([davidtemkin.github.io](https://davidtemkin.github.io/declarelang/)).
- **Hermit CRM** (tool): An open-source CRM for solopreneurs that stores data in Markdown in git and exposes it through a web app, CLI and MCP server, built for AI agents to read and edit ([hermitcrm.io](https://hermitcrm.io/)).
- **Lowering Perplexity Without Scaling** (post): A technical look at reducing a model's perplexity without adding parameters or compute, landing in a week when OpenAI asked the frontier to cap exactly that number ([micjm.com](https://micjm.com/blog/lowering-perplexity-without-scaling/)).

---

## 🔁 Still developing

- **Google's Gemini 4 Carbon introductory API pricing runs through November 30** before increasing ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)).
- **Claude Code's Opus 4.8 fast mode removal is set for November 30**, giving users a migration window to Opus 5.5 ([GitHub](https://github.com/anthropics/claude-code/releases)).
- **GitHub scheduled six more Copilot model retirements for December 14**, following the November 16 retirement of Opus 5, GPT-5.6 Terra and Opus 4.8 ([GitHub](https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/)).

---

## 👀 What to watch this week

1. **The investigations that outlived the reinstatement.** The board's independent investigation and congressional scrutiny both continue. Does new evidence on the GPU-flow question emerge, or does the CEO's return close the political pressure without closing the probe?
2. **z.ai's larger looped model.** The GLM-5.4 post says a significantly larger model is "ready soon"; HN commenters expect a roughly 3-trillion-parameter release. Watch whether the open-weights claim holds at scale.
3. **Whether Anthropic, Google and xAI sign onto the shared-perplexity proposal.** Microsoft's same-day adoption gave it momentum last week; the proposal's weight depends on whether the other frontier labs join or dismiss it.
4. **ANT's trajectory after Monday's divergence.** Anthropic's shares fell while the market rallied on Huang's return; does the model-lab valuation story decouple from the infrastructure rally, or reconnect?
5. **Gemini 4 Carbon pricing change, November 30.** Introductory API pricing ends; does Google replace it, and does the model-half-life pressure force another cut?

---

## 📰 Notable context & opinion

- **A Claude research model claimed a VP≠VNP separation, with a verification gap the Riemann proof did not have.** The paper, dated November 23, says an internal Claude model found a proof that VP is a proper subset of VNP over every field, a major separation in algebraic complexity theory often described as an analogue of P vs NP (it does not establish P ≠ NP) ([GitHub](https://github.com/anthropics/formal-math/tree/main/vp-vnp) · [HN](https://news.ycombinator.com/item?id=50620102)). It claims superpolynomial lower bounds for the permanent and the Hamiltonian-cycle polynomial, and includes a Lean 4 formalization the paper says is machine-checked. The caveat is the story: the paper explicitly states that no human mathematician has checked the proofs or confirmed that the formalized statements match the intended claims. This is the same lab whose Claude-assisted Riemann proof the Lean and Mathlib communities certified last week, and the contrast is the point. Lean verifies the formalized theorem, not that the formalization captures the intended result.
- **An arXiv paper reported that large language models can detect prior concept injections**, a form of latent introspection in which a model recognizes when its context has been seeded ([arXiv](https://arxiv.org/abs/2602.20031) · [HN](https://news.ycombinator.com/item?id=50620328)). A research signal on the prompt-injection surface the GitLost and Shirudo stories sit on, from the detection rather than the defense side.
- **Foreign Policy called Huang's return "the biggest national security scandal in U.S. history,"** an analysis framing the reinstatement against the export-control stakes and the presidential intervention, which drew a long sceptical thread on HN ([Foreign Policy](https://foreignpolicy.com/2026/11/23/jensen-huang-nvidia-return-ceo-national-security-scandal/) · [HN](https://news.ycombinator.com/item?id=50620822)).
- **The looped-transformer lineage stretches back to the 2019 Universal Transformer**, and HN commenters traced GLM-5.4's architecture to the same recurrent-depth idea analyzed in GPT-6 Astra in September, with the difference that GLM-5.4 is a converted pretrained model rather than one trained looped from scratch.
