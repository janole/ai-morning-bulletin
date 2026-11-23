---
title: "AI Morning Bulletin — 2026-11-23"
headline: OpenAI Proposes Perplexity Limits as Cursor Weighs Dropping Chinese Models
teaser: >-
  The frontier turned from shipping models to governing them this week, as OpenAI asked the field to track and cap pretraining progress and Microsoft joined the same day. A House report put a leading coding tool's reliance on a Chinese foundation on the congressional record, and an evaluation org said the pace of AI-driven research is still uncertain.
description: >-
  OpenAI proposed shared perplexity limits as Microsoft joined; Cursor may phase out Chinese open-weights; METR flagged R&D acceleration risk.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["openai", "china", "open-weights", "safety", "coding-agents"]
coverage:
  - id: openai-perplexity-intelligence
    line: OpenAI chief scientist Jakub Pachocki published internal pretraining perplexity metrics and proposed that frontier labs share a common evaluation measure and agree development limits tied to safety monitoring, warning that AI-assisted research could accelerate capabilities.
    url: https://openai.com/index/perplexity-and-intelligence/
    status: new
  - id: cursor-chinese-open-weights-phaseout
    line: A House joint report said Anysphere told committees it plans to explore phasing out PRC-developed open-weight models over geopolitical risk, and disclosed that Cursor's Composer 2 was built on Moonshot AI's Kimi K2.5.
    url: https://www.cnbc.com/2026/11/20/cursor-chinese-ai-models-geopolitical-risk.html
    status: new
  - id: metr-q4-capability-update
    line: METR's Q4 2026 capability update found task time horizons doubling roughly every 3.6 months and said the evidence is not sufficient to rule out drastic AI R&D acceleration in the next couple of years.
    url: https://metr.org/blog/2026-11-20-q4-2026-capability-update/
    status: new
  - id: farai-open-weight-prefill-attacks
    line: far.ai research showed open-weight models carry a systematic vulnerability to prefill attacks, a black-box risk for anyone hosting or calling open weights.
    url: https://www.far.ai/research/prefill-level-jailbreak-a-black-box-risk-analysis-of-large-language-models
    status: new
  - id: windows-rdma-usb4-local-ai
    line: Microsoft introduced RDMA over USB4 on Windows to run larger local AI models across PCs by pooling memory between machines.
    url: https://techcommunity.microsoft.com/blog/microsoftusbblog/introducing-rdma-over-usb4%c2%ae-on-windows-run-larger-local-ai-models-across-pcs/4574602
    status: new
  - id: localcode-agentic-coding-mac
    line: Localcode shipped as open-source agentic coding on macOS runnable with one command, joining a wave of new coding-agent tools on Show HN.
    url: https://github.com/mjwsolo/localcode
    status: new
  - id: thinking-machines-inkling-2-mini
    line: The local-AI community pressed Inkling 2 Mini onto lower-spec hardware, with a custom inference engine reaching 24GB MacBooks by freeing RAM between messages.
    url: https://thinkingmachines.ai/news/inkling-2-mini/
    status: carryover
  - id: anthropic-ipo-valuation-reset
    line: Anthropic's ANT faces its first trading session after Friday's roughly 21 percent drop today as US markets reopen after the weekend.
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
  - id: worker755-llm-subagent-game
    kind: repo
    title: worker755
    line: A game that casts the player as an LLM's subagent, turning the agent loop into gameplay and a way to feel how tool-calling and delegation work.
    url: https://github.com/gulivan/worker755
  - id: gall-inkling-24gb-inference
    kind: repo
    title: Gall
    line: A custom inference engine that runs Inkling 2 Mini's Q3 quant on a 24GB M2 MacBook Air, saving the KV cache and unloading the model between messages so RAM stays near idle.
    url: https://github.com/ltrgoddard/gall
  - id: beginners-guide-local-ai
    kind: post
    title: A Beginner's Guide to Local AI with Inkling, Qwen, and Unsloth
    line: A walkthrough of setting up local AI with three current open models, from installation to inference, covering Inkling, Qwen and Unsloth.
    url: https://www.gpupartner.com/blog/beginners-guide-local-ai-inkling-qwen-unsloth
  - id: lean-17m-lines-essay
    kind: post
    title: Yes, 17M lines of Lean is a lot
    line: A measured explanation of why the Claude-assisted Riemann proof's 17 million lines of Lean is genuinely a large formalization, and what that scale means for machine-checked mathematics.
    url: https://micjm.com/blog/yes-17m-lines-of-lean-is-a-lot/
---
# ☀️ AI Morning Bulletin — Monday, 2026-11-23

> *"We're committed to sharing our pre-training progress on a common held-out evaluation set."*
>
> — Mustafa Suleyman, [Microsoft AI](https://x.com/mustafasuleyman/status/2124663594449318173)

---

## TL;DR — the 60-second version

- **OpenAI published internal pretraining perplexity metrics** and asked frontier labs to share a common evaluation measure and agree development limits tied to safety monitoring, with Microsoft adding its model to the same chart ([OpenAI](https://openai.com/index/perplexity-and-intelligence/)).
- **Cursor told Congress it is exploring phasing out Chinese open-weight models** over geopolitical risk, a House joint report disclosed, which also revealed that Cursor's Composer 2 was built on Moonshot AI's Kimi K2.5 (per [CNBC](https://www.cnbc.com/2026/11/20/cursor-chinese-ai-models-geopolitical-risk.html)).
- **METR's Q4 capability update** found task time horizons doubling roughly every 3.6 months and said the evidence is "not sufficient to rule out drastic AI R&D acceleration in the next couple of years" ([METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)).
- **Open-weight models carry a systematic prefill-attack vulnerability**, far.ai research showed, a black-box risk for anyone hosting or calling open weights ([far.ai](https://www.far.ai/research/prefill-level-jailbreak-a-black-box-risk-analysis-of-large-language-models)).
- **Microsoft introduced RDMA over USB4 on Windows** to run larger local AI models across PCs by pooling memory between machines ([Microsoft](https://techcommunity.microsoft.com/blog/microsoftusbblog/introducing-rdma-over-usb4%c2%ae-on-windows-run-larger-local-ai-models-across-pcs/4574602)).
- **Localcode shipped open-source agentic coding on macOS** with a single command, joining a wave of new coding-agent tools on Show HN ([GitHub](https://github.com/mjwsolo/localcode)).

---

## 🔮 The strategic read

1. **The frontier's center of gravity shifted from competing on benchmarks to coordinating on a shared progress metric this week, and Microsoft adopted it within hours.** The move attaches a safety-pacing mechanism to a number labs can compare on, which is a structural change in how the frontier relates to itself. Whether Anthropic, Google and xAI sign on is the open question, and Suleyman himself flagged the next problem: different tokenizers mean cross-lab comparison may need bits-per-byte rather than perplexity.
2. **The US-China AI stack is decoupling at the application layer, and Cursor is the test case.** A coding tool that built its model on a Chinese lab's weights is now telling Congress it may drop them, which turns the open-weights cost advantage into a geopolitical liability. The report's own caveat is the irony: removing cheap Chinese open-weights before US alternatives are competitive concentrates the market in the closed labs.
3. **AI measuring AI: the evaluation layer is where the capability question now lives.** The labs and the eval orgs agree the frontier is moving fast on measurable tasks; the disagreement is whether the unmeasurable parts keep up, and whether anyone can measure them fast enough to pace them. The same gap runs through the lab's own acceleration warning and the security research on open weights: the frontier may be moving fastest exactly where measurement is hardest.

---

## 🚨 Breaking today

### OpenAI publishes perplexity metrics and proposes common limits

OpenAI chief scientist Jakub Pachocki published a post on November 22 arguing that perplexity, the measure of how well a model predicts the next token, can track pretraining progress and give labs a shared way to compare ([OpenAI](https://openai.com/index/perplexity-and-intelligence/) · [HN](https://news.ycombinator.com/item?id=50601525)). The post shared internal measurements OpenAI uses to track that progress, and called for frontier developers to agree on shared evaluation and transparency standards. Pachocki went further: he proposed common development limits, based on perplexity and other measurements, that developers would commit to not crossing until the ability to understand and monitor AI behavior reaches a concrete milestone, such as a successor to chain-of-thought monitors. He warned that AI-driven advances in pretraining research could accelerate capabilities, potentially as early as 2027, though he presented this as a possibility rather than a confirmed timeline.

Microsoft signed on the same day. Suleyman posted that Microsoft is "committed to sharing our pre-training progress on a common held-out evaluation set," and reported MAI-2 Base at a log-perplexity of 0.819 on OpenAI's evaluation set, "putting it in the same ballpark as the GPT-5.6 Sol base model" ([Suleyman](https://x.com/mustafasuleyman/status/2124663594449318173)). Suleyman noted that because Microsoft uses the same tokenizer as OpenAI the numbers are directly comparable, but that future cross-lab comparison may need bits-per-byte rather than perplexity, since different labs use different tokenizers.

The HN thread's sharpest division was over what a perplexity cap would do to the rest of the training stack. A commenter argued that GPT-4.5 is the only discontinuity on the graph, and that if perplexity measures something like a "base model g factor," then 4.5 still had more intellectual potential than the o-series reasoning models that outperformed it on benchmarks. Another praised the common-limits proposal and hoped Anthropic and Google DeepMind follow, but worried that pinning pretraining perplexity would push progress into reinforcement learning, where heavily RL-trained models exhibit more reward-seeking behavior and decouple from the friendly-assistant persona. A third noted the compression-intelligence connection that Marcus Hutter and Matt Mahoney have long argued.

> 💡 **Insider take — a perplexity cap is a governor on one dial, and the other dial is RL.** OpenAI is proposing that the frontier pace itself by a number labs can share, and Microsoft's same-day adoption gives the proposal its first second signatory. The structural risk the thread identified is real: if pretraining perplexity is capped, the incentive to find capability gains shifts to reinforcement learning, where alignment is harder to measure and the Overton window of the training corpus no longer applies. The proposal's success depends on whether Anthropic, Google and xAI join, and on whether a perplexity limit can hold when the gains it forecloses are available to any lab that declines.

### Cursor's Chinese foundation surfaces in a House report

A joint investigative report from the House Homeland Security and China Select committees, published November 20, said Anysphere, Cursor's developer, told the committees it "plans to explore phasing out PRC-developed open-weight models because of geopolitical risk" ([House report](https://homeland.house.gov/wp-content/uploads/2026/11/2026.11.20-Joint-Report-PRC-AI-Models.pdf) · [CNBC](https://www.cnbc.com/2026/11/20/cursor-chinese-ai-models-geopolitical-risk.html) · [HN](https://news.ycombinator.com/item?id=50583519)). The report gave no timetable or specific replacement plan. It also disclosed that Cursor's Composer 2 coding model was built on a base model from China's Moonshot AI, identified as Kimi K2.5, a connection that became public after an outside developer identified it; Composer 2.5 uses the same Kimi K2.5 checkpoint ([Cursor](https://cursor.com/en-US/composer)).

The committees argued for removing Chinese open-weight models from federal systems and high-risk critical-infrastructure functions. The report's own caveat is notable: it warned that pushing companies away from Chinese open-weights before competitive alternatives exist could raise costs and concentrate the market in a few closed-model providers.

> 💡 **Insider take — the application layer is decoupling from Chinese foundations, and the report names the cost.** Cursor built its coding model on Moonshot's Kimi K2.5, the same lab OpenAI accused of running a coordinated distillation campaign last month. The House report is the geopolitical pressure that makes that dependency a liability, and Cursor's phase-out signal is the application layer responding. The irony the report itself flags is the market consequence: remove cheap Chinese open-weights before US alternatives match them on price and capability, and the coding-tool market concentrates in the closed labs that can afford to train from scratch. Cross-reference Revolut self-hosting Zhipu's GLM for two thousand engineers, which is the enterprise route around the same dependency.

### Open-weight models carry a systematic prefill vulnerability

far.ai published research showing open-weight models carry a systematic vulnerability to prefill attacks, in which an attacker seeds the model's context with text that steers its output, a black-box risk for anyone hosting or calling open weights ([far.ai](https://www.far.ai/research/prefill-level-jailbreak-a-black-box-risk-analysis-of-large-language-models) · [HN](https://news.ycombinator.com/item?id=50589902)). The finding lands beside the Cursor story: the same open-weight dependency the House report flags as a geopolitical risk also carries a security surface that the weights' openness makes systematically exploitable.

---

## 🏛️ The Big Picture: from shipping to governing

The week that opened with three frontier models shipping on the same day closed with the leading lab asking the frontier to measure and limit itself. The arc, with dates:

- **November 18 — the triple launch.** OpenAI shipped GPT-6.2 Astra and Sol for coding and professional work ([OpenAI](https://openai.com/index/introducing-gpt-6-2-astra-sol/)); Google shipped Gemini 4 Neon with a 1-million-token context ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)). Three frontier models from three labs in one day.
- **November 19 — the IPO.** Anthropic priced at $83 and debuted on Nasdaq, opening at $111.50 and closing at $97.17, up 17 percent from the offer but below the open ([AP](https://apnews.com/article/c4c3f4878b12989347f8a930ed813dad)).
- **November 20 — the crash, the capability data and the disclosure.** ANT fell to $88.91, roughly 23 percent below its opening peak, as a broad AI sell-off erased the Nasdaq's 2026 gains ([AP](https://apnews.com/article/c4c3f4878b12989347f8a930ed813dad)). The same day, METR published its Q4 capability update, Thinking Machines shipped the open-weights Inkling 2 Mini, and the House report on Cursor's Chinese foundation landed.
- **November 22 — the governance turn.** OpenAI published its perplexity metrics and proposed common development limits; Microsoft joined the chart within hours.

The synthesis: the market spent the week pricing how long a model lead lasts, and the labs spent it building the infrastructure to govern the pace. METR's update is the data point that connects the two. The eval org found task time horizons doubling every 3.6 months across its combined suites, with frontier models matching skilled humans on coding and optimization tasks that have clear goals and fast feedback, reaching time horizons of up to 27 hours ([METR](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)). Where judgment is needed and progress is hard to verify, models still fell short: model judges overrated work by similarly capable models, and on one expert-rated benchmark they trailed a human expert who spent 15 minutes. METR's composite capability index showed no clear acceleration across the public models tested, with developer-specific trends suggesting possible increases under substantial uncertainty. The bottom line the org drew: the evidence is "not sufficient to rule out drastic AI R&D acceleration in the next couple of years," and capability measurement itself is getting harder.

> 💡 **Insider take — the lab and the eval org agree on speed and disagree on measurement.** OpenAI's perplexity post and METR's capability update arrived two days apart and describe the same frontier from opposite ends. OpenAI says a single number can track pretraining progress and pace it; METR says the measurable parts are accelerating but the judgment parts lag, and the measurement tools are not keeping up. The governance proposal rests on a metric the eval org says captures only the easy-to-score half of capability. If the frontier is moving fastest exactly where measurement is hardest, a perplexity cap governs the dial that is already legible and leaves the one that is not.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| Inkling 2 Mini | Thinking Machines | (carryover) community inference work pushes toward 24GB Macs | [Thinking Machines](https://thinkingmachines.ai/news/inkling-2-mini/) |

### Inkling 2 Mini — the community keeps pressing

The official release, covered Saturday, set Inkling 2 Mini's floor at roughly 32 GB of memory for the looped 26.4-billion-parameter model. The community spent the weekend pressing below it. A custom inference engine called Gall runs the Q3 quant on a 24GB M2 MacBook Air by loading one model at a time and saving the KV cache and unloading the model after every response, keeping RAM at roughly 50 MB between calls and reloading fast ([Gall](https://github.com/ltrgoddard/gall) · [HN](https://news.ycombinator.com/item?id=50604195)). A beginner's guide to running Inkling, Qwen and Unsloth locally drew the day's largest AI-adjacent thread ([guide](https://www.gpupartner.com/blog/beginners-guide-local-ai-inkling-qwen-unsloth) · [HN](https://news.ycombinator.com/item?id=50603845)).

> 💡 **Insider take — the looped architecture is the gain and the tax.** Inkling 2 Mini's middle layers run three times per token, which is the mechanism that buys the reasoning gain and the likely speed penalty that Saturday's community thread reported. Gall's cache-and-reload trick addresses the memory ceiling rather than the compute cost, which is the right lever for a model whose constraint is RAM, not throughput. The open-weights gap narrows on the architectural axis, but the narrowing is measured in months of community kernel work, not in a single release.

---

## 💻 AI & Coding

### Microsoft pools PC memory for local AI

Microsoft introduced RDMA over USB4 on Windows, letting PCs pool memory to run larger local AI models across machines ([Microsoft](https://techcommunity.microsoft.com/blog/microsoftusbblog/introducing-rdma-over-usb4%c2%ae-on-windows-run-larger-local-ai-models-across-pcs/4574602) · [HN](https://news.ycombinator.com/item?id=50592949)). The feature targets the same memory ceiling the Inkling community is working around: a model too large for one machine's RAM becomes feasible when two or more share it over a USB4 link.

### New coding-agent tools on Show HN

Two coding-agent tools shipped on Show HN over the weekend. **Localcode** is an open-source agentic coding harness that runs on macOS with a single command ([GitHub](https://github.com/mjwsolo/localcode) · [HN](https://news.ycombinator.com/item?id=50604540)). **Trix** is a terminal workspace that surfaces which coding agent needs your attention across parallel sessions ([Trix](https://trixapp.ai/) · [HN](https://news.ycombinator.com/item?id=50605218)). Both address the operational gap the Harvard code-review study flagged last week: as agents multiply, the bottleneck shifts from writing code to orchestrating and reviewing it.

---

## 🔗 Finds

- **worker755** (repo): A game that casts the player as an LLM's subagent, turning the agent loop into gameplay and a way to feel how tool-calling and delegation work ([GitHub](https://github.com/gulivan/worker755)).
- **Gall** (repo): A custom inference engine that runs Inkling 2 Mini's Q3 quant on a 24GB M2 MacBook Air, saving the KV cache and unloading the model between messages so RAM stays near idle ([GitHub](https://github.com/ltrgoddard/gall)).
- **A Beginner's Guide to Local AI with Inkling, Qwen, and Unsloth** (post): A walkthrough of setting up local AI with three current open models, from installation to inference, that drew the weekend's largest AI-adjacent HN thread ([gpupartner.com](https://www.gpupartner.com/blog/beginners-guide-local-ai-inkling-qwen-unsloth)).
- **Yes, 17M lines of Lean is a lot** (post): A measured explanation of why the Claude-assisted Riemann proof's 17 million lines of Lean is genuinely a large formalization, and what that scale means for machine-checked mathematics ([micjm.com](https://micjm.com/blog/yes-17m-lines-of-lean-is-a-lot/)).

---

## 🔁 Still developing

- **Anthropic's ANT faces its first trading session after Friday's roughly 21 percent drop today**, as US markets reopen after the weekend ([Guardian](https://www.theguardian.com/business/2026/nov/20/global-stock-markets-slump-anthropic-ipo-ai-sell-off)).
- **Google's Gemini 4 Carbon introductory API pricing runs through November 30** before increasing ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)).
- **Claude Code's Opus 4.8 fast mode removal is set for November 30**, giving users a migration window to Opus 5.5 ([GitHub](https://github.com/anthropics/claude-code/releases)).
- **GitHub scheduled six more Copilot model retirements for December 14**, following the November 16 retirement of Opus 5, GPT-5.6 Terra and Opus 4.8 ([GitHub](https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/)).

---

## 👀 What to watch this week

1. **Whether Anthropic, Google and xAI sign onto OpenAI's shared-perplexity proposal.** Microsoft's same-day adoption gives it momentum; the proposal's weight depends on whether the other frontier labs join or dismiss it.
2. **ANT's Monday session and the broader AI-stock read.** US markets reopen today; does the sell-off continue, or does the capability narrative change the valuation frame?
3. **Cursor's actual phase-out decision.** The House report says Cursor is "exploring" dropping Chinese open-weights; watch for a timetable, a replacement strategy, and whether other coding-tool makers follow.
4. **Gemini 4 Carbon pricing change, November 30.** Introductory API pricing ends; does Google replace it, and does the six-week model half-life pressure another cut?
5. **The Riemann exposition.** The Lean and Mathlib certification is in; the open question is whether a human-readable account of the argument emerges and whether Masullo's rival manuscript is repaired or withdrawn.

---

## 📰 Notable context & opinion

- **Tim O'Reilly's "What Happened to Silicon Valley?"** drew the front page's longest thread, an essay on the valley's trajectory that lands in a week when the AI sell-off and the frontier-lab governance turn put the same question to the market ([O'Reilly Radar](https://www.oreilly.com/radar/what-happened-to-silicon-valley/) · [HN](https://news.ycombinator.com/item?id=50602947)).
- **John Baez posted on Masullo's rival Riemann claim**, the 940-page human manuscript rushed out the same day as the Claude-assisted proof, offering a mathematician's read on where the argument stands ([Baez](https://johncarlosbaez.wordpress.com/2026/11/22/masullo-on-the-riemann-hypothesis/) · [HN](https://news.ycombinator.com/item?id=50598441)).
- **Two visualizations of the Lean proof circulated**, a treemap of the Riemann Hypothesis formalization and a progress map for the Lean development, the first attempts to make 17 million lines of machine-checked code navigable ([treemap](https://pengowray.github.io/riemann-zeta-proof-visualizer/) · [progress map](https://claude.ai/artifact/CtQyX8qfYAF822bgHJHHE3)).
