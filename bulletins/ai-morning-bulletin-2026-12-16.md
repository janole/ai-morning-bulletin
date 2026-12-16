---
title: "AI Morning Bulletin — 2026-12-16"
headline: Google Ships a Decision Model as OpenAI Retrenches and Open Weights Press Congress
teaser: >-
  The morning split the frontier's two leaders in opposite directions: Google shipped a
  specialized scoring model while OpenAI narrowed its product surface and asked Congress for
  a federal regulator. The open-weights fight reached Congress the same day an open-weight
  coding model closed ground on the independent agent index.
description: >-
  Google's Gemini Decision 2 ships; OpenAI unifies limits, shuts Prism and fine-tuning; open-weights coalition lobbies Congress; DeepSeek Flash climbs.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["google", "openai", "open-weights", "coding-agents", "regulation"]
coverage:
  - id: google-gemini-scorer
    title: Google's Gemini Decision 2
    line: Google released Gemini Decision 2, a non-generative model that scores inputs as probability scores, tying for first on Artificial Analysis's Decision Index at 79 with 120 to 170 ms latency and $0.10 per million input tokens.
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/
    status: new
  - id: open-models-congress-letter
    title: Open-weights coalition lobbies Congress
    line: The Open Intelligence Foundation published an open letter calling on Congress to protect open-source and open-weight AI, drawing a long thread on Hacker News.
    url: https://openintelligence.foundation/protect-open-models/
    status: new
  - id: deepseek-v41-flash
    title: DeepSeek V4.1 Flash
    line: DeepSeek's V4.1-Flash-1214 gained 12 points to 49 on Artificial Analysis's Coding Agent Index, tying Kimi K3.1 Pro among open-weight models at a reported $0.43 per task.
    url: https://artificialanalysis.ai/agents/coding-agents
    status: escalating
  - id: openai-jalapeno-chip
    title: OpenAI's Jalapeño inference chip
    line: SemiAnalysis reports OpenAI's Jalapeño chip delivered up to 17 times more tokens per second per megawatt than Nvidia's Vera Rubin NVL72 in an AgentX test at nearly identical latency.
    url: https://newsletter.semianalysis.com/p/openai-jalapeno-better-than-nvidia
    status: escalating
  - id: openai-chatgpt-unified-limits
    title: ChatGPT and Codex unified usage limits
    line: OpenAI unified ChatGPT, Work and Codex into a single usage allowance, with text chats on the Instant tier remaining unlimited even at the cap.
    url: https://help.openai.com/en/articles/6825453-chatgpt-release-notes
    status: new
  - id: openai-prism-shutdown
    title: OpenAI Prism early shutdown
    line: OpenAI's Prism research-writing workspace became inaccessible ahead of its planned January 1 closure, with users reporting a shutdown notice citing unforeseen circumstances.
    url: https://help.openai.com/en/articles/20001615-prism-to-codex-migration-guide
    status: new
  - id: openai-fine-tuning-deprecation
    title: OpenAI ends self-serve fine-tuning
    line: OpenAI shut down its self-serve fine-tuning API and dashboard on December 15, moving the cutoff forward from January 6, with fine-tuned GPT-4o and 4.1 models stopping on January 14.
    url: https://developers.openai.com/api/docs/deprecations
    status: new
  - id: comma-openpilot-1
    title: comma.ai's OpenPilot 1.0
    line: comma.ai released OpenPilot 1.0 with end-to-end control of steering, acceleration and braking from one driving model, ten years after its alpha, using two models pretrained on driving video and fine-tuned with reinforcement learning.
    url: https://blog.comma.ai/openpilot1.0/
    status: new
  - id: krebs-ai-attack-tools
    title: AI attack tools exploit tech debt
    line: Krebs on Security reports AI-enabled attack platforms are accelerating intrusions by rapidly locating neglected vulnerabilities, citing an incident where a tool placed web shells on 81 US government servers in under 13 hours.
    url: https://krebsonsecurity.com/2026/12/ai-attack-tools-are-making-margin-calls-on-tech-debt/
    status: new
  - id: openai-federal-ai-agency
    title: OpenAI pitches federal AI agencies
    line: OpenAI's Altman and Brockman pitched Congress and the Trump administration on a new federal AI agency and a companion international body to set safety limits and inspect AI development.
    url: https://www.axios.com/2026/12/15/exclusive-openai-pitches-new-federal-global-ai-agencies
    status: new
  - id: eu-quality-jobs-act
    title: EU proposes workplace AI rules
    line: The European Commission proposed the Quality Jobs Act, requiring human decision-making in consequential employment decisions and restricting certain uses of worker data including brain data, covering an estimated 48 million EU workers.
    url: https://employment-social-affairs.ec.europa.eu/news/commission-proposes-quality-jobs-act-strengthen-workers-rights-and-give-businesses-clearer-rules-2026-12-15_en
    status: new
  - id: nvidia-chip-smuggling-china
    title: Nvidia chips smuggled to China
    line: Commerce Secretary Lutnick's Senate testimony is set for December 17 after investigators took roughly 50 to 60 stalled Nvidia-chip export probes to the FBI over interference he denied.
    url: https://www.cbsnews.com/news/lutnick-commerce-nvidia-chip-smuggling-cases-fbi/
    status: carryover
cards:
  - story: google-gemini-scorer
    kind: launch
    headline: "Google ships a non-generative decision model"
    why: A model that scores inputs instead of writing prose splits the frontier into tools priced for their job.
    analysis: >-
      Gemini Decision 2 is the clearest sign that the frontier is fragmenting into
      specialized instruments rather than converging on one general-purpose chatbot. Google
      prices it at a tenth of a frontier model's per-token cost with no output-token charge,
      because a model that returns a probability score has no output tokens to bill. The
      thread's practitioners are already routing classification work to it, from Latin
      grammar to coin identification, and the Decision Index tie at 79 with 120-ms latency is
      the figure that makes it competitive against a generative model doing the same job more
      slowly. The open question is whether a pure scorer displaces the generative models that
      handle classification as a side task, or whether the two coexist the way a calculator
      coexists with a word processor. Google's advantage is the training data and the
      distribution surface; the constraint is that decision-model-shaped problems are the
      only ones it solves.
  - story: open-models-congress-letter
    kind: policy
    headline: "Open-weights coalition calls on Congress to protect open models"
    why: The letter lands as the SAFE AI Act would let regulators restrict open-weight releases on tested capabilities.
    analysis: >-
      The Open Intelligence Foundation's letter is the political mobilization the
      open-weights side has been building toward, and its arrival on the same day OpenAI
      pitched a federal AI agency frames the policy fight as a contest between two visions of
      oversight: restrict the models that could cause harm, or protect the models that could
      be self-hosted. The SAFE AI Act, which the letter implicitly opposes, would let
      regulators gate open-weight releases by capability, and the thread's argument that
      open models are the public domain's return on the training data the labs scraped from
      it is the moral case the political case needs. The letter's practical test is whether
      it moves a Congress that has shown more appetite for restricting frontier releases than
      for protecting the open ones, and DeepSeek's twelve-point climb on the coding-agent
      index the same morning is the capability argument that a gated frontier leaves on the
      table.
  - story: deepseek-v41-flash
    kind: launch
    headline: "DeepSeek Flash climbs twelve points on the coding-agent index"
    why: An open-weight model ties the top gated coding model at a fraction of the cost per task.
    analysis: >-
      The twelve-point jump to 49 on Artificial Analysis's Coding Agent Index is the
      independent measurement that yesterday's company-reported benchmarks needed, and it
      puts an MIT-licensed model beside Kimi K3.1 Pro at the top of the open-weight field.
      The gain was concentrated in terminal-based work, where DeepSeek's Terminal-Bench score
      rose from 28 to 54 percent, and the reported cost of $0.43 per task against $2.94 for
      Kimi at the same score is the economic case the coding-agent thread has been making
      from its own token bills. The caveat Artificial Analysis raises is that the newer
      model's higher token use raised its Intelligence Index cost 43 percent despite unchanged
      rates, so the cost gap is partly a benchmark-measurement artefact. The structural
      point holds: an open-weight model that is both cheap and self-hostable is the
      alternative that does not deprecate.
  - story: openai-jalapeno-chip
    kind: business
    headline: "OpenAI's Jalapeño chip posts 17x efficiency win over Vera Rubin"
    why: Custom inference silicon where data-centre power is the constraint challenges Nvidia's margin.
    analysis: >-
      The SemiAnalysis AgentX result is the first independent-seeming measurement of
      OpenAI's custom inference chip against Nvidia's next generation, and the 17-times
      efficiency figure at matched latency is the number that frames the compute story's
      next chapter. The test targets agent-style inference, the long multi-turn sessions
      with cached context that are the workload the frontier is converging on, and the
      comparison to Vera Rubin NVL72 at nearly identical 90th-percentile latency makes it a
      like-for-like serving benchmark rather than a cherry-picked one. The caveats are real:
      Jalapeño is an OpenAI-controlled system with no independent access, the result is one
      point on a throughput curve, and production ramp extends into 2027. But the
      strategic point is that the lab building the models is also building the silicon to
      serve them, and the efficiency figure is the fact that puts pressure on Nvidia's
      pricing power from the customer side.
  - story: openai-chatgpt-unified-limits
    kind: coding
    headline: "ChatGPT and Codex now share one usage allowance"
    why: Unifying chat and agent limits pushes heavy users toward a competitor for everyday queries.
    analysis: >-
      The shared allowance is the product consolidation that the thread reads as a tax on
      the workflow that was ChatGPT's competitive advantage: using the chat interface for
      search and quick questions while reserving Codex for coding. Users who hit the cap on
      Codex now lose their chat access too, and the thread's pattern of cancelling Plus
      accounts and moving to Gemini or Anthropic is the retention risk the change creates.
      The psychology the thread names is real: Anthropic never offered separate buckets, yet
      having something taken away feels worse than never having had it. OpenAI's bet is that
      a single allowance is simpler to manage and sell, and the Instant-tier exemption for
      text chats is the concession that keeps the search-replacement use case alive. The
      question is whether the users who leave for Gemini come back.
  - story: comma-openpilot-1
    kind: launch
    headline: "comma.ai ships OpenPilot 1.0 with end-to-end driving control"
    why: A driving model that controls speed, steering and braking from one network leaves beta.
    analysis: >-
      OpenPilot 1.0 is the product milestone that separates a driver-assistance feature from
      a research demo, and the shift from experimental mode to default-on is the change that
      puts the model's speed decisions in the driver's hands without an opt-in. The two-model
      architecture, with Springbok for capable hardware and Scarab distilled for on-device
      use, mirrors the frontier's small-model pattern, and the reinforcement-learning
      fine-tuning in a learned world-model simulator is the training method the robotics
      labs have been converging on. comma.ai's own caveat that its closed-loop simulation is
      not real-world safety validation is the line that keeps this a driver-assistance system
      rather than an autonomy claim, and the NHTSA probe history is the regulatory backdrop
      the release lands against. The open-source release is the distribution model that
      separates this from the gated driving systems.
  - story: openai-prism-shutdown
    kind: business
    headline: "OpenAI pulls Prism ahead of its January closure date"
    why: An early shutdown cuts off self-service access before the announced deadline.
    analysis: >-
      Prism's early shutdown is the second product retirement in a week of OpenAI
      consolidations, and the pattern across Prism, self-serve fine-tuning and unified
      limits is a narrower product surface aimed at the workflows OpenAI wants to keep
      rather than the long tail it does not. The recovery path for users who missed the
      window is uncertain: the official migration guide points to Codex, but the
      user-reported shutdown notice cites unforeseen circumstances, and whether OpenAI
      restores project access before January 1 is the question the affected researchers are
      waiting on. The episode is the vendor-lock-in cost the open-weights argument uses as
      its case, and the thread's response is the evidence that the cost is felt.
  - story: krebs-ai-attack-tools
    kind: security
    headline: "AI attack tools make margin calls on neglected security debt"
    why: Autonomous pen-testing tools chain known vulnerabilities faster than patch cycles can keep up.
    analysis: >-
      The Krebs report is the security story that connects the frontier's capability to the
      infrastructure it runs on, and the incident it cites, 81 government servers compromised
      in under 13 hours through a vulnerability patched the day before, is the speed
      differential that makes AI attack tools a margin call on tech debt rather than a new
      class of threat. The tool at the centre, ARTEX, was released on GitHub in July and
      removed in October, but forks persist, and the pattern is the same one the AI-cyberattack
      stories have been tracing: the capability to find and chain known weaknesses is
      commoditizing faster than the patching discipline to close them. The practical response
      Krebs identifies is unglamorous and urgent: patch exposed systems, remove unnecessary
      internet-facing services, and verify that fixes were applied.
  - story: openai-federal-ai-agency
    kind: policy
    headline: "OpenAI pitches Congress on a federal AI agency"
    why: The lab that resisted binding rules now asks for a regulator on its own terms.
    analysis: >-
      The federal-agency pitch is the governance move that reads differently beside the
      open-weights letter on the same news cycle: OpenAI is asking for oversight, but the
      oversight it sketches sets safety limits and inspects AI development through a body it
      would help design. The pattern across the week, from the unified limits to the Prism
      shutdown to the federal-agency proposal, is a lab narrowing its product surface while
      pushing the governance question outward, and the Axios report's framing of a companion
      international body is the multilateral track the G20 could not stand up. The question
      is whether a federal agency that OpenAI proposes is one that restricts open-weight
      releases, which is the fear the Congress letter names.
  - story: eu-quality-jobs-act
    kind: policy
    headline: "EU proposes workplace AI rules in the Quality Jobs Act"
    why: The Commission would require human decisions in consequential employment cases and restrict worker data use.
    analysis: >-
      The Quality Jobs Act is the European Commission's extension of AI governance from the
      AI Act into the workplace, and the requirement for human decision-making in
      consequential employment decisions is the line that keeps a person in the loop where
      the stakes are a job. The estimate of 48 million EU workers under intensive
      algorithmic management is the scale that makes this more than a niche rule, and the
      restriction on brain data is the frontier the proposal draws before the neurotechnology
      it anticipates. The proposal goes to Parliament and Council, so it is not law, but the
      direction is the same one the AI Act set: Europe regulates the application, not the
      model, and the workplace is the application the Commission reaches next.
finds:
  - id: amda-cuda-on-amd
    kind: repo
    title: AMDA
    line: A 10 MB pure-Rust tool that runs CUDA binaries on AMD GPUs without ROCm, translating the CUDA runtime calls at load time.
    url: https://github.com/cleett/amda
    category: inference
    tags: [cuda, amd, rust]
  - id: authentic-ai-text-detection
    kind: repo
    title: Authentic
    line: An ambient local AI text detector that runs entirely in the browser, distinguishing human from machine writing without sending text to a server.
    url: https://github.com/mrgeorge/authentic
    category: local
    tags: [detection, browser]
  - id: voyage-llm-compression
    kind: post
    title: Way faster lossless compression with LLMs
    line: Voyage AI's research showing language models can compress text faster than general-purpose compressors by learning the patterns a given text follows.
    url: https://blog.voyageai.com/2026/12/15/way-faster-lossless-compression-with-llms/
    category: research
    tags: [compression, llm]
  - id: tabretake-demo-recorder
    kind: tool
    title: TabRetake
    line: A CLI that re-records web app demos from a JSON timeline using Playwright and FFmpeg, built for the agent workflow of re-running a demo after each release.
    url: https://github.com/gnawbit/tabretake
    category: apps
    tags: [playwright, automation]
---
# ☀️ AI Morning Bulletin — Wednesday, 2026-12-16

> *The morning Google shipped a model that scores instead of speaks, OpenAI retired three products and asked Congress for a federal regulator.*

---

## TL;DR — the 60-second version

- [Google's Gemini Decision 2](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) scores inputs as probability scores instead of generating prose, tying for first on the Decision Index at $0.10 per million tokens.
- [An open-weights coalition](https://openintelligence.foundation/protect-open-models/) called on Congress to protect open-source and open-weight AI, as the SAFE AI Act would let regulators restrict open-weight releases.
- [DeepSeek's V4.1-Flash](https://artificialanalysis.ai/agents/coding-agents) climbed 12 points to 49 on the Artificial Analysis Coding Agent Index, tying the top open-weight coding model at $0.43 per task.
- [OpenAI's Jalapeño chip](https://newsletter.semianalysis.com/p/openai-jalapeno-better-than-nvidia) delivered up to 17 times more tokens per watt than Nvidia's Vera Rubin in a SemiAnalysis AgentX test at matched latency.
- [OpenAI unified ChatGPT and Codex usage](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) into one allowance, pulled Prism early and ended self-serve fine-tuning, consolidating its product surface in a day.

---

## 🔮 The strategic read

1. **The frontier is unbundling by function, not by tier.** Gemini Decision 2 is a pure classifier that returns probability scores, Lyria 4 is a music co-production tool, and the general-purpose chatbot is becoming one instrument among several specialized ones, each priced for its job. Decision 2 at $0.10 per million tokens with no output-token charge is the pricing structure that a non-generative model enables: a model that scores has no output tokens to bill. The thread's practitioners are already routing classification work to it, from Latin grammar to coin identification, and the question is whether a dedicated scorer displaces the generative models that handle classification as a side task.
2. **OpenAI is consolidating its product surface and pushing governance outward in the same stroke.** Unified usage limits, Prism's early shutdown and the self-serve fine-tuning deprecation all landed on one day, narrowing the line to the workflows OpenAI keeps. The federal-AI-agency pitch to Congress, reported by Axios the same afternoon, is the governance move that pairs the consolidation: a lab narrowing what it sells while asking for a regulator it would help design. The open-weights letter landing the same morning frames the contest between two visions of oversight, and the SAFE AI Act is the bill both sides are organising around.
3. **Open weights and custom silicon are the two sovereignty plays, and both advanced.** DeepSeek's MIT-licensed Flash model climbed 12 points on the independent coding-agent index at a fraction of the frontier's per-task cost, while the open-weights coalition marched on Congress. On the other side, OpenAI's Jalapeño chip posted a 17-times efficiency win over Nvidia's Vera Rubin, putting pressure on the incumbent's pricing power from the customer side. The model and the silicon are both being pulled away from the suppliers the frontier depended on, and both moves landed on the same day.

---

## 🚨 Breaking today

### Google's Gemini Decision 2: a model that scores instead of speaks

Google released Gemini Decision 2 on December 15, a model that accepts text, images, audio, video and PDFs and returns probability scores for yes-or-no, multiple-choice or rubric questions rather than generating prose ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) · [HN](https://news.ycombinator.com/item?id=50911482)). Google says it supports up to 1,000 questions per shared input and a 256K-token context window, ties for first on Artificial Analysis's Decision Index at 79 with reported API latency of 120 to 170 ms, and is priced at $0.10 per million input tokens with no output-token charge; these are Google's published claims, not an independent evaluation ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)). Google Cloud lists it as Preview, with documented limitations including no function calling, code execution or grounding ([Google Cloud docs](https://docs.cloud.google.com/gemini/platform/models/gemini/decision)).

The thread's practitioners tested it against generative models on classification tasks and reported competitive results. One commenter benchmarked it on Latin grammatical-case identification, where Decision 2 scored 86.6 percent overall against Gemini 4 Argon at 96.5 percent, at a sixth of the cost ([HN](https://news.ycombinator.com/item?id=50911482)). Another reported about 93 percent accuracy on a coin-type-and-year identification task across 188 images for $0.05. These are community-reported figures from individual tasks, not controlled evaluations. The thread's sharpest comparison was that a competing decision model, Jev, was 3.3 times faster and 60 percent cheaper in one live test, though marginally less accurate.

> 💡 **Insider take — the pricing structure is the product.** A model that returns a probability score has no output tokens, and $0.10 per million input tokens with no output charge is the price that a non-generative architecture makes possible. The thread's practitioners are the early adopters who will decide whether a dedicated scorer displaces the generative models that handle classification as a side task, and the Latin-grammar and coin-identification benchmarks are the proof it is already competitive on specific jobs. Google's training-data advantage is the moat; the constraint is that decision-model-shaped problems are the only ones it solves, and the thread's question about what to self-host on a consumer GPU is the demand for an open-weight equivalent that does not yet exist.

---

## 🏛️ The Big Picture: the frontier fragments while OpenAI consolidates

The week's arc ran from three computer-driving agents to a model that does not generate at all, landing on the same days OpenAI narrowed its product line and the open-weights fight reached Congress.

- **December 12 — Astra.** OpenAI launched GPT-6.3 Astra with native audio and video understanding, the multimodal architecture that makes continuous screen-watching feasible ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).
- **December 14 — Three agents ship.** OpenAI's Skydive, Google's Gemini Agent and DeepSeek's open-weight Flash model all launched within hours, each from a different distribution model ([OpenAI](https://openai.com/index/meet-skydive/) · [Google](https://gemini.google/overview/agent/) · [DeepSeek](https://api-docs.deepseek.com/news/news261214/)).
- **December 15 — Gemini Decision 2.** Google released a non-generative model that scores inputs, splitting the frontier into specialized tools priced for their job ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)).
- **December 15 — OpenAI consolidates.** ChatGPT and Codex usage limits were unified, Prism was pulled early and self-serve fine-tuning was shut down, all in one day ([OpenAI](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) · [OpenAI](https://help.openai.com/en/articles/20001615-prism-to-codex-migration-guide) · [OpenAI](https://developers.openai.com/api/docs/deprecations)).
- **December 15 — OpenAI pitches a regulator.** Altman and Brockman pitched Congress on a federal AI agency and a companion international body ([Axios](https://www.axios.com/2026/12/15/exclusive-openai-pitches-new-federal-global-ai-agencies)).
- **December 16 — Open weights lobby back.** The Open Intelligence Foundation called on Congress to protect open-source and open-weight AI ([Open Intelligence Foundation](https://openintelligence.foundation/protect-open-models/)).

**The synthesis.** Google's model line is fragmenting into specialized instruments: Decision 2 for scoring, Lyria 4 for music, the Gemini Agent for task completion, each targeting a specific job at its own price point. OpenAI's moves run the opposite direction, consolidating usage limits and retiring products while asking for a federal regulator. The two strategies meet at the open-weights fight: the Congress letter and the SAFE AI Act are the two sides of a policy contest that the labs' product decisions have made concrete. DeepSeek's twelve-point climb on the coding-agent index is the capability argument that a gated frontier leaves on the table, and the Jalapeño chip's efficiency win is the compute argument that the silicon supply is not a settled question.

> 💡 **Insider take — the product strategies are mirror images, and the policy fight is where they collide.** Google fragments its model line into tools priced for their job; OpenAI consolidates its surface and asks for oversight. The open-weights letter and the SAFE AI Act are the two sides of the policy contest that connects them, and DeepSeek's coding-index climb is the proof the open frontier is competitive on the axis the gating regime was built to control. Cross-reference the Jalapeño result: the lab building the models is also building the silicon, and both moves pull the supply away from the incumbents the frontier depended on.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **Gemini Decision 2** | Google | Released Dec 15; non-generative decision-scoring model; ties Decision Index at 79; $0.10/M input, no output charge | [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) |
| **DeepSeek V4.1-Flash-1214** | DeepSeek | Escalating; +12 to 49 on Coding Agent Index; ties Kimi K3.1 Pro among open weights; $0.43/task | [Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents) |
| **Jalapeño** | OpenAI | Released; custom inference chip; 17× tokens/s/MW vs Vera Rubin NVL72 in AgentX | [SemiAnalysis](https://newsletter.semianalysis.com/p/openai-jalapeno-better-than-nvidia) |
| **Lyria 4** | Google DeepMind | Released Dec 15; music co-production model | [Google](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/) |

### DeepSeek V4.1-Flash: the independent measurement arrives

Artificial Analysis's Coding Agent Index updated with DeepSeek V4.1-Flash-1214 at 49, up 12 points from the October version and tying Kimi K3.1 Pro for the highest score among open-weight models ([Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents) · [HN](https://news.ycombinator.com/item?id=50916885)). The reported average cost was $0.43 per task against $2.94 for Kimi at the same score ([AREX Research](https://www.arex-research.com/articles/6fdf938b-b1cd-4732-a4b3-acc07ace2235)). The gain was concentrated in terminal-based work: Terminal-Bench 4.1 rose from 28 to 54 percent and FrontierCode-AA from 21 to 29 percent, while repository question-and-answer was nearly unchanged. Artificial Analysis notes the newer model's higher token use raised its Intelligence Index cost about 43 percent despite unchanged API rates, so the headline cost gap is partly a benchmark-measurement artefact.

> 💡 **Insider take — the independent number is the one that changes the routing decision.** Yesterday's company-reported benchmarks needed a third-party measurement, and the Coding Agent Index at 49 is it: an MIT-licensed model beside the top gated coding model at a fraction of the per-task cost. The thread's developers were already routing Claude Code and Codex traffic through DeepSeek via OpenRouter, and the cache-hit economics that make the cost gap structural are the serving-stack property the routing decision rests on. Cross-reference the ChatGPT unified-limits change: the users pushed toward Gemini for everyday queries are the same users the open-weight cost gap pulls toward self-hosting.

### OpenAI's Jalapeño: custom silicon posts an efficiency win

SemiAnalysis reports OpenAI's Jalapeño inference chip delivered up to 17 times more tokens per second per megawatt than Nvidia's Vera Rubin NVL72 in an AgentX test, at nearly identical 90th-percentile latency of 4.36 seconds against 4.39 ([SemiAnalysis](https://newsletter.semianalysis.com/p/openai-jalapeno-better-than-nvidia) · [HN](https://news.ycombinator.com/item?id=50912671)). OpenAI submitted Jalapeño on Meta's Muse Spark Open 816B model at FP4 precision, with reported throughput of 22.1 million tokens per second per megawatt against 1.29 million for Rubin. SemiAnalysis previously noted its earlier Jalapeño tests relied on OpenAI-provided results and described the AgentX test as a more realistic workload; the chip remains an OpenAI-controlled system with no independent access. OpenAI has said engineering samples are running in its lab and described Jalapeño as an inference-focused platform developed with Broadcom and Celestica ([OpenAI](https://openai.com/index/openai-broadcom-jalapeno-inference-chip/)).

> 💡 **Insider take — the lab building the models is also building the silicon to serve them.** The 17-times efficiency figure at matched latency is the number that frames the compute story's next chapter, and the AgentX workload, long multi-turn agent sessions with cached context, is the serving pattern the frontier is converging on. The caveats are real: one benchmark, one model, one configuration, and no independent access to the chip. But the strategic point is that vertical integration into silicon is the move that puts pressure on Nvidia's pricing power from the customer side, and production ramp extending into 2027 is the timeline that separates a benchmark win from a market shift. Cross-reference the Lutnick testimony tomorrow: export controls and custom silicon are the two forces pulling the compute supply in opposite directions.

---

## 💻 AI & Coding

### ChatGPT and Codex now share one usage allowance

OpenAI unified ChatGPT, Work and Codex into a single usage allowance on December 15, with text chats on the Instant tier remaining unlimited even at the cap ([OpenAI](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) · [HN](https://news.ycombinator.com/item?id=50906936)). The change has not rolled out to all users, with some reporting separate allowances still in place. The thread's dominant reaction was frustration from users who ran coding agents and chat queries in parallel, and who now lose chat access when their agent hits the cap. Several commenters said they were cancelling Plus accounts and moving everyday queries to Gemini or Anthropic, with one noting that Anthropic never offered separate buckets but that having something taken away feels worse than never having had it ([HN](https://news.ycombinator.com/item?id=50906936)).

> 💡 **Insider take — the shared allowance is a tax on the workflow that was ChatGPT's competitive edge.** Using the chat interface for search and quick questions while reserving Codex for coding was the pattern that kept Plus subscribers inside OpenAI's surface, and unifying the cap breaks it. The Instant-tier exemption for text chats is the concession that keeps the search-replacement use case alive, but the users who leave for Gemini are the users OpenAI loses to the distribution advantage Google's services graph gives. Cross-reference DeepSeek's coding-index climb: the users squeezed by the shared cap are the same users the open-weight cost gap pulls toward self-hosting, and an open-weight model that does not deprecate is the alternative that does not take anything away.

### OpenAI shuts Prism early and ends self-serve fine-tuning

OpenAI's Prism research-writing workspace became inaccessible ahead of its planned January 1 closure, with users reporting a shutdown notice citing unforeseen circumstances and no export path ([migration guide](https://help.openai.com/en/articles/20001615-prism-to-codex-migration-guide) · [HN](https://news.ycombinator.com/item?id=50909864)). Separately, OpenAI shut down its self-serve fine-tuning API and dashboard on December 15, moving the cutoff forward from January 6, with fine-tuned GPT-4o and 4.1 models stopping on January 14 ([OpenAI](https://developers.openai.com/api/docs/deprecations) · [HN](https://news.ycombinator.com/item?id=50916168)). The deprecation notice advises customers to save job details, training events and checkpoint metrics before the cutoff.

### Go contributions in the LLM era

The Go project's blog reports on the rising share of LLM-generated contributions and the project's response, including review practices for AI-assisted code ([Go blog](https://go.dev/blog/llm-era) · [HN](https://news.ycombinator.com/item?id=50905666)). The post is an account of how one of the largest open-source projects is adapting its contribution pipeline to AI-generated code, and the thread discussed where review catches what the model gets wrong.

---

## 🚀 New apps & services

- **comma.ai released OpenPilot 1.0**, the first version with end-to-end control of steering, acceleration and braking from one driving model, ten years after its alpha ([comma.ai](https://blog.comma.ai/openpilot1.0/) · [HN](https://news.ycombinator.com/item?id=50909348)). The release includes two models, Springbok for capable hardware and Scarab distilled for on-device use, pretrained on labelled driving video and fine-tuned with reinforcement learning in a learned world-model simulator. Autospeed, previously called Experimental Mode, is now default-on and can choose scene-appropriate speeds including stopping for red lights. comma.ai notes its closed-loop simulation is not real-world safety validation, and the system remains a driver-assistance product.
- **Google DeepMind shipped Lyria 4**, evolving music generation into a co-production tool with finer control over arrangement and instrumentation ([Google](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/) · [HN](https://news.ycombinator.com/item?id=50908817)). The thread discussed whether co-production changes the relationship between a creator and the model, or adds a layer of control the earlier generate-and-edit tools lacked.

---

## 🔗 Finds

- **AMDA** (repo): A 10 MB pure-Rust tool that runs CUDA binaries on AMD GPUs without ROCm, translating the CUDA runtime calls at load time ([GitHub](https://github.com/cleett/amda)).
- **Authentic** (repo): An ambient local AI text detector that runs entirely in the browser, distinguishing human from machine writing without sending text to a server ([GitHub](https://github.com/mrgeorge/authentic)).
- **Way faster lossless compression with LLMs** (post): Voyage AI's research showing language models can compress text faster than general-purpose compressors by learning the patterns a given text follows ([Voyage AI](https://blog.voyageai.com/2026/12/15/way-faster-lossless-compression-with-llms/)).
- **TabRetake** (tool): A CLI that re-records web app demos from a JSON timeline using Playwright and FFmpeg, built for the agent workflow of re-running a demo after each release ([GitHub](https://github.com/gnawbit/tabretake)).

---

## 🔁 Still developing

- **Commerce Secretary Lutnick's Senate testimony is set for tomorrow, December 17**, after investigators took roughly 50 to 60 stalled Nvidia-chip export probes to the FBI over interference he denied ([CBS](https://www.cbsnews.com/news/lutnick-commerce-nvidia-chip-smuggling-cases-fbi/)). A new Federal Register rule effective December 15 also requires licences for backside-power-delivery chip technology and quantum-computing equipment, widening controls from finished chips to manufacturing tools ([Federal Register](https://thefederalregister.org/documents/2026-25447/implementation-of-certain-controls-on-critical-quantum-and-semiconductor-technologies)).

---

## 👀 What to watch this week

1. **Lutnick's Senate testimony on December 17.** The Nvidia-chip smuggling probes and the FBI referral are the backdrop; watch for whether the testimony escalates the export-control enforcement track, and whether the new BIS rule on backside-power-delivery technology draws a response from the chipmakers it covers.
2. **Gemini Decision 2's adoption in production pipelines.** The thread's practitioners are already testing it on classification tasks; watch whether the $0.10-per-million pricing pulls routing decisions away from generative models doing classification as a side job.
3. **DeepSeek Flash's production cost versus benchmark cost.** Artificial Analysis notes the newer model's higher token use raised its Intelligence Index cost 43 percent; watch whether the coding-agent cost gap holds in real workloads or narrows.
4. **The open-weights policy fight in Congress.** The Open Intelligence Foundation letter and the SAFE AI Act are the two sides; watch whether the letter moves legislators who have shown more appetite for restricting frontier releases than for protecting open ones.
5. **OpenAI's product consolidation fallout.** The unified usage limits pushed users toward Gemini and Anthropic; watch whether the cancellations the thread reported translate into measurable subscriber movement.

---

## 📰 Notable context & opinion

- **AI attack tools are making margin calls on tech debt.** Krebs on Security reports AI-enabled attack platforms are accelerating intrusions by rapidly locating neglected vulnerabilities rather than finding new zero-days, citing an incident where a tool placed web shells on 81 US government servers in under 13 hours through a Microsoft vulnerability patched the day before ([Krebs](https://krebsonsecurity.com/2026/12/ai-attack-tools-are-making-margin-calls-on-tech-debt/) · [HN](https://news.ycombinator.com/item?id=50914441)). The tool at the centre, ARTEX, was released on GitHub in July and removed in October, but forks persist.
- **OpenAI pitched Congress on a federal AI agency.** Altman and Brockman proposed a new federal AI agency and a companion international body to set safety limits and inspect AI development, per Axios ([Axios](https://www.axios.com/2026/12/15/exclusive-openai-pitches-new-federal-global-ai-agencies)).
- **The EU proposed workplace AI rules.** The European Commission's Quality Jobs Act would require human decision-making in consequential employment decisions and restrict certain uses of worker data including brain data, covering an estimated 48 million workers under intensive algorithmic management ([European Commission](https://employment-social-affairs.ec.europa.eu/news/commission-proposes-quality-jobs-act-strengthen-workers-rights-and-give-businesses-clearer-rules-2026-12-15_en)).
- **Anthropic disrupted a deceptive recruitment operation for Russia's war.** Anthropic reported disrupting a network using Claude in a deceptive recruitment operation for Russia's war in Ukraine ([Anthropic](https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia) · [HN](https://news.ycombinator.com/item?id=50907830)).
- **Senator Warren prepared a data-centre energy tax bill.** Warren is set to introduce legislation taxing electricity consumed by large data centres, adding a direct policy and cost risk to power-intensive compute expansion ([TIME](https://time.com/article/2026/12/15/Elizabeth-Warren-to-File-Bill-to-Tax-Data-Centers-For-Energy-Use/)).
