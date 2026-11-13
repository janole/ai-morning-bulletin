---
title: "AI Morning Bulletin — 2026-11-13"
headline: Jensen Huang Resigns From Nvidia as Its Indispensability Faces Three Tests
teaser: >-
  A week of board-investigation reporting at Nvidia ended with co-founder
  Jensen Huang out as CEO, a succession crisis at the company powering the AI
  boom. A forensic claim that Chinese labs initialized models on export-controlled
  Blackwell chips and Anthropic's roadshow claim that it can port Claude off
  Nvidia hardware each landed the same day, testing the moat Huang built.
description: >-
  Nvidia's Jensen Huang resigns; a forensic study flags Chinese models on
  Blackwell; Google ships Gemini 4 Hydrogen; Edge0 open-weights a 145B laptop
  model.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["nvidia", "google", "anthropic", "open-weights", "export-controls"]
coverage:
  - id: nvidia-jensen-huang-board-investigation
    line: Jensen Huang resigned as Nvidia's president, CEO and board member effective immediately, with CFO Colette Kress named interim CEO, after reporting of a second relationship with an Nvidia employee and alleged ties to Chinese intelligence.
    url: https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-CEO-Transition/default.aspx
    status: escalating
  - id: nvidia-gpu-fingerprint-forensics
    line: An Unemployment Labs forensic analysis said six Chinese frontier models carry weight-initialization patterns consistent with NVIDIA Blackwell GPUs, a method the author cautions shows initialization hardware rather than proving where training occurred.
    url: https://unemploymentlabs.com/checkpoint-forensics
    status: new
  - id: anthropic-ipo-valuation-reset
    line: Anthropic's IPO roadshow is underway with a 70 to 78 dollar price range and a reported November 19 first trading day, and Anthropic claimed in its roadshow that Mythos ported Claude from NVIDIA to AMD GPUs in three days with minimal human intervention.
    url: https://www.anthropic.com/news/roadshow-launch
    status: escalating
  - id: google-gemini-4-hydrogen
    line: Google launched Gemini 4 Hydrogen, a fast workhorse model at 1.50 dollars per million input and 7.50 dollars per million output with a 1-million-token context, now powering Google Search and paired with an Orchestrator mode that routes between Carbon and Hydrogen in Antigravity.
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/
    status: new
  - id: edge0-145b-open-weights
    line: Edge0 released open weights for Edge0-145B, a 145-billion-parameter sparse mixture-of-experts model with about 10 billion active parameters that runs on a single 16 GB GPU with SSD and RAM streaming, reporting 86.5 on Terminal-Bench 2.1.
    url: https://edge0.ai/blog/introducing-edge0-145b-frontier-ai-capabilities-on-your-own-computer
    status: new
  - id: apple-foundation-models-third-party
    line: Apple's Foundation Models framework now supports third-party models including Claude and Gemini alongside Apple's on-device models, with a common Swift API for tool calling, guided generation and dynamic model profiles.
    url: https://developer.apple.com/foundation-models-framework/
    status: new
  - id: brave-search-x402-agentic-payments
    line: Brave's Search API now accepts agentic payments via the x402 protocol, letting AI agents pay per query without an account or API key.
    url: https://brave.com/blog/search-api-agentic-payments/
    status: new
  - id: agentrun-open-source-managed-agents
    line: GREP.AI open-sourced AgentRun, a managed-agents platform with self-improving agents, web-grounded workflows and sandboxed environments that works with Claude Agents, Codex and OpenCode over the ACP protocol.
    url: https://agentrun.ai/blog/introducing-agentrun-run-smarter-agents-use-fewer-tokens
    status: new
  - id: conductor-meta-acquisition
    line: Charlie Holtz announced Conductor is back in some form after the Meta acquisition, while users report migrating to T3Code and Herdr ahead of the November 20 cloud shutdown.
    url: https://www.conductor.build/announcement
    status: carryover
  - id: github-copilot-opus-gpt56-retirement
    line: GitHub Copilot plans to retire Opus 5 and GPT-5.6 Terra on November 16, per a coding-tools roundup.
    url: https://oday-bakkour.com/blog/series/ai-coding-news
    status: carryover
  - id: claude-code-opus48-fast-mode-deprecation
    line: Claude Code deprecated Opus 4.8 fast mode with removal set for November 30, directing users to migrate to Opus 5.5.
    url: https://github.com/anthropics/claude-code/releases
    status: carryover
  - id: google-gemini-4-carbon
    line: Google's Gemini 4 Carbon introductory API pricing at 2 dollars per million input and 10 dollars per million output runs through November 30, with higher prices afterward.
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/
    status: carryover
finds:
  - id: smolmaxxing-local-llms
    kind: repo
    title: smolmaxxing
    line: A guide and toolkit for running capable LLMs on small and old devices, collecting the quantization, offloading and inference tricks that let a frontier-ish model run where the hardware budget is tight.
    url: https://github.com/hyperionaidev/smolmaxxing/
  - id: kittybrowser-terminal
    kind: repo
    title: KittyBrowser
    line: A web browser that renders inside a terminal by driving headless Chrome and drawing each frame as pixels, with a CLI and MCP skill so a coding agent can drive the same page you are watching.
    url: https://github.com/graiz/kittybrowser
  - id: woolly-chatgpt-memory
    kind: repo
    title: Woolly
    line: A local, open-source tool that exports your ChatGPT memory and conversation history so you can take it with you or feed it to another model.
    url: https://github.com/rjcuff/woolly
  - id: realtimevad-speech-detection
    kind: repo
    title: RealtimeVAD
    line: A voice-activity detector that trades more false positives for roughly 110 ms earlier end-of-speech detection than silero, benchmarked over 3,200 assistant turns, useful for low-latency voice-agent pipelines.
    url: https://github.com/KoljaB/RealtimeVAD
---
# ☀️ AI Morning Bulletin — Friday, 2026-11-13

> *The company that powered the AI boom lost the founder who built it, on a day three separate stories asked whether the industry still needs its chips the way it used to.*

---

## TL;DR — the 60-second version

- **Jensen Huang resigned as Nvidia's president, CEO and board member, effective immediately**, with CFO Colette Kress named interim CEO, capping a week that began with a board investigation and ended with the founder's departure ([Nvidia](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-CEO-Transition/default.aspx)).
- **Anthropic's IPO roadshow is underway** with a $70–$78 price range, a reported November 19 first trading day, and a roadshow claim that Anthropic's own Mythos model ported Claude from NVIDIA to AMD GPUs in three days with minimal human intervention ([Anthropic](https://www.anthropic.com/news/roadshow-launch)).
- **Google launched Gemini 4 Hydrogen**, a fast workhorse model at $1.50 per million input and $7.50 per million output with a 1-million-token context, now powering Google Search and paired with an Orchestrator mode that routes between Carbon and Hydrogen ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/)).
- **Edge0 open-sourced Edge0-145B**, a 145-billion-parameter sparse mixture-of-experts model with about 10 billion active parameters that runs on a single 16 GB GPU using SSD and RAM streaming, reporting 86.5 on Terminal-Bench 2.1 ([Edge0](https://edge0.ai/blog/introducing-edge0-145b-frontier-ai-capabilities-on-your-own-computer)).
- **A forensic analysis said six Chinese frontier models carry weight-initialization patterns consistent with NVIDIA Blackwell GPUs**, a preliminary method the author cautions shows initialization hardware rather than proving where training occurred ([Unemployment Labs](https://unemploymentlabs.com/checkpoint-forensics)).
- **Apple's Foundation Models framework opened to third-party LLMs**, letting developers route between Apple's on-device models and Claude or Gemini through a common Swift API with tool calling and guided generation ([Apple](https://developer.apple.com/foundation-models-framework/)).
- **Brave's Search API now accepts agentic payments via the x402 protocol**, letting an AI agent pay per query with no account or API key ([Brave](https://brave.com/blog/search-api-agentic-payments/)).
- **GREP.AI open-sourced AgentRun**, a managed-agents platform with self-improving agents and sandboxed environments that works with Claude Agents, Codex and OpenCode over the ACP protocol ([AgentRun](https://agentrun.ai/blog/introducing-agentrun-run-smarter-agents-use-fewer-tokens)).

---

## 🔮 The strategic read

1. **Nvidia's indispensability is being tested from three directions in a single day, and the founder who personified it is gone.** A governance crisis removed the CEO every lab and hyperscaler bought from; a forensic analysis alleged the export-control fence is leaky enough that Beijing's frontier models show Blackwell hardware traces; and Anthropic told its own IPO investors that its model can port Claude to AMD in three days. None of the three is conclusive on its own, but together they ask the same question the market is now pricing: whether the company at the center of the AI build-out keeps the pricing power and strategic gravity it had under Huang, or whether the moat was always thinner than the margins suggested.
2. **The fast-and-cheap tier is becoming the default surface, and the premium reasoning tier is something it calls.** Gemini 4 Hydrogen is positioned as the workhorse that powers Search and the first model free users touch, while Carbon and Argon stay the long-horizon reasoning tier. Google's Orchestrator makes that routing automatic inside Antigravity. Edge0-145B pushes the same shape to the edge: a large coding model that runs on a laptop for the everyday work, with frontier APIs reserved for the hard parts. The frontier is stratifying into a cheap, always-on layer and an expensive, on-demand layer, and the platform owners are building the switch between them.
3. **The platform owners are becoming the model-routing layer, which compresses the labs' direct relationship with the user.** Apple's on-device AI framework now routes between its own models and Claude or Gemini from a single Swift API. Google's Orchestrator does the same inside Antigravity. Anthropic's advisor mode and the multi-model pipelines commenters described do the same from the lab side. The user asks, the platform decides which model answers, and the lab that wins the routing slot wins the token without ever owning the session. That is a structural shift in who the customer actually is.

---

## 🚨 Breaking today

### Jensen Huang resigns from Nvidia

Nvidia announced that Jensen Huang resigned as president, CEO and board member, effective immediately, with CFO Colette Kress appointed interim CEO while the board searches for a permanent successor ([Nvidia](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-CEO-Transition/default.aspx) · [HN](https://news.ycombinator.com/item?id=50467087)). The company said its board is beginning an independent investigation following reports that Huang may have been targeted by a foreign intelligence effort. Kress has been Nvidia's CFO since 2013 ([AP News](https://apnews.com/article/39ea208c040539166e10d8c6f473bc57)).

The resignation landed hours after Reuters reported a relationship with a second Nvidia employee ([Reuters](https://www.reuters.com/technology/former-nvidia-ceo-huang-had-relationship-with-second-employee-sources-say-2026-11-12/)), following the earlier reporting of a relationship with a person US intelligence agencies suspect was a Chinese asset. Forbes reported a third affair with another Nvidia employee ([Forbes](https://www.forbes.com/sites/alisondurkee/2026/11/12/jensen-huang-had-a-third-affair-with-another-nvidia-employee-report-says/)). The allegations remain reports, not established findings; Nvidia's investigation is ongoing.

As covered Thursday: the board opened an independent investigation on November 8 and expressed confidence in Huang at that time, then the WSJ reported the board was preparing to oust him after the NYT revealed the second relationship. Wired reported that Nvidia employees circulated a petition to bring Huang back ([Wired](https://www.wired.com/story/nvidia-employees-petition-for-jensen-huangs-return/) · [HN](https://news.ycombinator.com/item?id=50477231)).

The HN thread's sharpest current ran well past the personal conduct. Multiple commenters argued the real pressure is the export-control question: whether Nvidia sold GPUs that reached China despite the ban, and whether the affair reports were the catalyst that forced a board already weighing that exposure to act. One commenter linked an NYT report that Nvidia chips had reached Chinese firms through legal Southeast Asian channels, and an Atlantic Council note that Chinese firms renting Nvidia chips in Singapore or Malaysia does not violate current US rules. Another flagged a theory that Huang had been pushing Nvidia toward building its own frontier open models, putting him at odds with labs that design competing chips. These are community readings, not confirmed facts.

> 💡 **Insider take — the keyman question has no answer yet, and the market knows it.** Huang was the only CEO Nvidia has had in 33 years and the person who turned a graphics company into the chokepoint of the AI economy, and the board has named a CFO as interim rather than a technical successor. The export-control angle is what makes this more than a governance story: if the investigation reaches the GPU-flow question, Nvidia faces regulatory exposure that outlives any CEO. Cross-reference the Blackwell-fingerprint analysis below and Anthropic's AMD-porting claim, and the throughline is that every layer is suddenly asking how durable Nvidia's centrality actually is.

### Chinese frontier models carry a Blackwell fingerprint

A forensic analysis published by Unemployment Labs says six Chinese frontier models carry weight-initialization patterns consistent with NVIDIA Blackwell GPUs: DeepSeek-V4-Flash, DeepSeek-V4-Pro, Kimi K3, Kimi K3.1-Pro, MiniMax-M3 and Ling-3.1-flash, with the author calling the evidence strongest for DeepSeek-V4-Flash ([Unemployment Labs](https://unemploymentlabs.com/checkpoint-forensics) · [HN](https://news.ycombinator.com/item?id=50474883)).

The method's limits are the story's limits. The analysis examines numerical patterns in released weights that may reflect how GPU hardware generated initial values, so a match can indicate the hardware used for initialization; it does not by itself prove the model was trained on those GPUs, establish where the hardware was located, or identify who controlled it. No code was released alongside the analysis, and the results are not independently validated. A commenter noted the author is a former OpenAI engineer turned China-policy commentator, and that the piece is framed as forensics despite lacking an academic paper or reproducible artefact.

The thread raised the structural counterpoint that matters for the export-control debate: Chinese firms can legally rent Nvidia GPUs hosted outside China. A commenter cited reporting that Megaspeed rents Nvidia chips to Chinese tech giants including Alibaba from facilities across Southeast Asia, an arrangement that does not violate current US export-control rules. Others questioned whether the fingerprint could come from distillation from Blackwell-trained models rather than direct training, or from initialization on one configuration followed by training on another.

> 💡 **Insider take — the export-control fence is being tested for porosity, and the legal rental channel is the gap.** If initialization fingerprints hold up under scrutiny, they add a forensic signal to a debate that has relied on shipment tracing and intelligence claims. But the thread's strongest point is that the regime's biggest leak may be legal: GPUs physically outside China, rented by Chinese firms, are not controlled at all. Cross-reference the Nvidia governance crisis, where the same export-control question is now inside the boardroom, and the gap is the same from both ends.

---

## 🏛️ The Big Picture: the week Nvidia lost its founder

The dominant narrative of the week is the rapid collapse of Jensen Huang's position, compressed from board confidence to resignation in four days as the personal-conduct reporting converged with an export-control story that was already building.

- **November 7** — The NYT reported that Nvidia chips had reached Chinese firms, the first reporting that put the export-control question alongside the personal story ([NYT](https://www.nytimes.com/2026/11/07/business/economy/nvidia-chips-chinese-firms.html)).
- **November 8** — Nvidia's board opened an independent investigation overseen by independent directors and outside counsel, and expressed confidence in Huang at that time.
- **November 9** — Huang acknowledged the first affair, as the earlier reporting of a relationship with a person US intelligence agencies suspect was a Chinese asset came into focus.
- **November 11** — The NYT reported a second relationship with an Nvidia executive reporting to Huang; the WSJ reported the board was preparing to oust him; shares fell more than 8 percent in after-hours trading.
- **November 12** — Huang resigned; Kress was named interim CEO; Reuters reported the second-employee relationship; Forbes reported a third; employees circulated a petition for his return.

The personal-conduct reporting supplied the catalyst. The export-control question supplies the stakes. A board can weather an affair scandal at a company whose only product is graphics cards; it cannot as easily weather one at a company that is also a chokepoint of US-China technology competition, where the same reporting touches whether the company's chips reached a strategic rival. The congressional briefing requested earlier this month ensures the story moves from the boardroom to Capitol Hill before it resolves.

> 💡 **Insider take — the two stories are now one story, and that is what makes succession hard.** A clean leadership transition at Nvidia would be hard enough without context: there is no heir apparent, and Huang's technical vision is widely credited as the thing competitors have not replicated. But the transition is happening under an investigation that may reach GPU flows, with a new Congress arriving in January and a Democratic coalition already calling for tighter AI controls. The board's choice of permanent CEO is now inseparable from how it plans to handle the export-control exposure, and an interim CFO is a signal that neither question is close to settled.

---

## Anthropic's IPO roadshow goes public

Anthropic launched its IPO roadshow on November 10 with a public prospectus filed with the SEC, a reported $70–$78 per share price range for 825 million shares, and a reported November 19 first trading day under the ticker ANT on Nasdaq ([Anthropic](https://www.anthropic.com/news/roadshow-launch) · [TechCrunch](https://techcrunch.com/2026/11/10/anthropic-sets-ipo-price-range-of-70-to-78-per-share-to-reach-an-implied-valuation-of-1-404-trillion/) · [HN](https://news.ycombinator.com/item?id=50465829)). TechCrunch reported the range implies a valuation of up to about $1.4 trillion. The trading date is reported, not confirmed as final in the sources reviewed.

The financials disclosed in the filing show fast growth and heavy spend. A commenter reading the prospectus cited roughly $17 billion in Q3 2026 revenue, a run-rate near $81 billion as of October, and about $900 billion in compute commitments through 2045. Axios separately reported first-half 2026 revenue above $16 billion. These are figures from the filing and the thread's reading of it, not independent analysis.

The detail that connects this story to the Nvidia saga is a claim Anthropic made in its own roadshow presentation. A commenter pointed to a section of the roadshow video in which Anthropic said it used Mythos to port Claude from running on NVIDIA GPUs to running on AMD GPUs in three days, with minimal human intervention ([roadshow video](https://youtu.be/eynv5VR9qos?t=1230)). That is Anthropic's own claim, made to investors, and it lands on the day Nvidia lost its founder.

The thread's skepticism ran toward the structural. A commenter argued that if Anthropic's models were good enough for recursive self-improvement, its investors would have delayed the IPO until market dominance was clear rather than diluting at ~$1 trillion today. Others said local models are already good enough for most users and will keep improving, which puts a timer on the closed-lab margins the IPO is pricing.

> 💡 **Insider take — the Mythos-to-AMD claim is an IPO pitch and a negotiating lever at once.** Telling investors you can move your workload off Nvidia in three days is a way to argue your compute costs are not hostage to one supplier, which is exactly what an IPO buyer worried about margins wants to hear. It is also a claim that, if true, bears directly on the moat question the Nvidia crisis just opened. Whether a three-day port holds up outside a demo is the part no source confirms, but the strategic signal, that the largest labs are actively building the option to leave Nvidia, is the thing to watch.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **Gemini 4 Hydrogen** | Google | Launched Nov 12; $1.50/M in, $7.50/M out; 1M context; powers Search | [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) |
| **Edge0-145B** | Edge0 | Open weights Nov 12; 145B sparse MoE, ~10B active; runs on 16 GB+ VRAM | [Edge0](https://edge0.ai/blog/introducing-edge0-145b-frontier-ai-capabilities-on-your-own-computer) |
| **Gemini 4 Carbon** | Google | GA; intro pricing $2/M in, $10/M out through Nov 30 (carryover) | [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) |

### Gemini 4 Hydrogen: the workhorse that powers Search

Google launched Gemini 4 Hydrogen as a fast, efficient model for everyday coding and agentic workflows, rolling it out across the Gemini API, AI Studio, the Gemini app, enterprise products and Google Search ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) · [HN](https://news.ycombinator.com/item?id=50471431)). Developer pricing is $1.50 per million input tokens and $7.50 per million output tokens with a 1-million-token context window. Google reports Hydrogen scored 51 on the Artificial Analysis Intelligence Index at its default high thinking level and 57 percent on Terminal-Bench 4.1, against 18.2 percent for Gemini 3.8 Flash. These are Google's published figures, not independent benchmark results.

The bigger product move is Orchestrator, shipped alongside Hydrogen in Antigravity ([Antigravity](https://antigravity.google/blog/gemini-4-hydrogen-in-google-antigravity/) · [HN](https://news.ycombinator.com/item?id=50472260)). Google describes Orchestrator as a bidirectional router between Carbon and Hydrogen within a single task trajectory: Carbon can start in a read-only phase to explore dependencies and build a plan, Hydrogen takes over to write edits and run tests, and if Hydrogen hits friction it hands back to Carbon. Google reports Orchestrator reached near-Carbon task success on Terminal-Bench 4.1 while consuming 24 percent less quota and completing 19 percent faster.

The thread's sharpest friction was naming and price. Commenters called the element-based naming scheme (Hydrogen, Argon, Carbon) harder to navigate than Haiku-Sonnet-Opus or numbered tiers, since nothing in the name tells you which is faster or more capable. One commenter noted Hydrogen is priced at the non-discounted 3.8 Flash rate, which is higher than what enterprise customers pay today for the fast tier, and asked whether Google is abandoning the cheap-and-fast segment. Another reported strong image-to-HTML results, placing Hydrogen between Sonnet and Opus for that task.

> 💡 **Insider take — Orchestrator is the routing pattern shipped as a product, and it is the real release.** A model that routes between a cheap workhorse and an expensive reasoner inside one task is the structure every multi-model pipeline has been building by hand; Google is now shipping it as the default inside Antigravity. The risk is the pricing: if the fast tier stops being cheap, the workflows that are price-inelastic move elsewhere, and the commenters worried about exactly that. The same routing shape is arriving from the device side, where platform owners decide which model answers.

### Edge0-145B: frontier coding on a laptop

Edge0 released open weights for Edge0-145B, a sparse latent mixture-of-experts model with roughly 10.12 billion parameters active per token, built on Qwen3.8-Flash-Next and trained natively at 4-bit precision ([Edge0](https://edge0.ai/blog/introducing-edge0-145b-frontier-ai-capabilities-on-your-own-computer) · [HN](https://news.ycombinator.com/item?id=50475713)). The pitch is running a large coding and agent model locally using SSD and system-RAM streaming rather than holding all weights in GPU memory: the model targets a single NVIDIA GPU with at least 16 GiB VRAM plus system RAM, with peak memory around 29 GB. Edge0 reports 86.5 on Terminal-Bench 2.1, 64.6 on DeepSWE 1.1 and 90.4 on GPQA-Diamond, vendor-reported results that are not yet independently validated ([isitsota](https://isitsota.com/m/edge0-145b)).

The thread surfaced the practical caveats. A commenter noted the model ships in NVFP4, which is NVIDIA Blackwell only, and that the weight files are spread across a directory rather than offered as standard GGUF downloads, so other inference engines have not yet picked it up. Others debated whether the model is a quantized rebrand of Qwen 3.8 Flash Next or a genuinely new training, and whether a 145B parameter model at this size can really hold frontier coding quality. The license also limits reselling and commercial model services, so open weights here does not mean unrestricted commercial use ([HuggingFace](https://huggingface.co/Edge0/Edge0-145B-q3k)).

> 💡 **Insider take — the open-weights frontier is converging on the API tier for coding, and the battleground is the harness, not the model.** A model this size running on a laptop with Terminal-Bench scores in the range commenters compare to frontier API models is the kind of release that makes the local-versus-cloud calculus shift for coding agents. The catch is that the value now sits in the harness around the model, the context pruning, tool-call healing and routing that a commenter said lifted a Qwen 27B from 73 to 85 on Terminal-Bench 2.1. Cross-reference Gemini 4 Hydrogen: both releases are about making a capable-enough model cheap to run everywhere, and leaving the hard reasoning to something more expensive.

---

## 💻 AI & Coding

### AgentRun: open-source managed agents

GREP.AI (YC F26) open-sourced AgentRun, a managed-agents platform built around self-improving agents, web-grounded workflows, sandboxed computer environments and thousands of tool integrations, with analytics on how agents behave ([GitHub](https://github.com/Parcha-ai/agentrun) · [HN](https://news.ycombinator.com/item?id=50471650)). AgentRun is harness-agnostic: it works with Claude Agents, Codex, OpenCode and any harness that supports the ACP protocol, and it can be self-hosted with an OpenRouter key or run hosted. The pitch is running smarter agents with fewer tokens, which is the same cost-pressure theme the Gemini Orchestrator and the Edge0 local release are answering from different directions.

---

## 🚀 New apps & services

### Apple's Foundation Models framework opens to third-party LLMs

Apple's developer framework for on-device AI now supports third-party models including Claude and Gemini alongside Apple's own models, accessible through a common Swift API with image understanding, tool calling, guided generation and dynamic profiles for switching model configurations during a session ([Apple](https://developer.apple.com/foundation-models-framework/) · [HN](https://news.ycombinator.com/item?id=50474361)). Developers can use on-device inference through Private Cloud Compute for suitable tasks and route to server models when they need greater reasoning or context. The framework positions Apple as a model-routing layer on the device, the same structural role Google's Orchestrator plays inside Antigravity, and it gives Claude and Gemini a path onto Apple hardware that bypasses their own apps.

### Smaller launches

- **Brave Search API agentic payments (x402)** — Brave's Search API now accepts agentic payments via the x402 protocol, letting an AI agent pay per query with no account or API key, extending the machine-payments stack that Cloudflare's wallets built out earlier this year ([Brave](https://brave.com/blog/search-api-agentic-payments/) · [HN](https://news.ycombinator.com/item?id=50477649)).
- **Kapso (Leeroo)** — an open-sourced engine that runs experiments on enterprise data, deploys the best solution and learns from every run, using a git-backed bank of lessons that compounds across investigations; the team reports first place on RelBench and MLE-bench at submission ([GitHub](https://github.com/Leeroo-AI/kapso) · [HN](https://news.ycombinator.com/item?id=50471281)).

---

## 🔗 Finds

- **smolmaxxing** (repo): A guide and toolkit for running capable LLMs on small and old devices, collecting the quantization, offloading and inference tricks that let a frontier-ish model run where the hardware budget is tight ([GitHub](https://github.com/hyperionaidev/smolmaxxing/)).
- **KittyBrowser** (repo): A web browser that renders inside a terminal by driving headless Chrome and drawing each frame as pixels, with a CLI and MCP skill so a coding agent can drive the same page you are watching ([GitHub](https://github.com/graiz/kittybrowser)).
- **Woolly** (repo): A local, open-source tool that exports your ChatGPT memory and conversation history so you can take it with you or feed it to another model ([GitHub](https://github.com/rjcuff/woolly)).
- **RealtimeVAD** (repo): A voice-activity detector that trades more false positives for roughly 110 ms earlier end-of-speech detection than silero, benchmarked over 3,200 assistant turns, useful for low-latency voice-agent pipelines ([GitHub](https://github.com/KoljaB/RealtimeVAD)).

---

## 🔁 Still developing

- **Meta's Conductor cloud service goes read-only today**, November 13, ahead of the full shutdown November 20, after Charlie Holtz announced Conductor is back in some form; users report migrating to T3Code and Herdr ([conductor.build](https://www.conductor.build/announcement)).
- **GitHub Copilot plans to retire Opus 5 and GPT-5.6 Terra on November 16**, per a coding-tools roundup ([roundup](https://oday-bakkour.com/blog/series/ai-coding-news)).
- **Google's Gemini 4 Carbon introductory API pricing** at $2 per million input and $10 per million output runs through November 30, with higher prices afterward ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)).
- **Claude Code's Opus 4.8 fast mode removal is set for November 30**, giving users a migration window to Opus 5.5 ([GitHub](https://github.com/anthropics/claude-code/releases)).

---

## 👀 What to watch this week

1. **Nvidia's permanent CEO search.** Kress is interim; does the board name a successor with a technical background, and does Huang retain any role? The lack of an obvious replacement is the question the market is pricing.
2. **The congressional briefing on Huang.** Three House committee chairs requested a closed-door session this month; does it proceed, and does the export-control angle expand its scope now that Huang has resigned?
3. **Anthropic's IPO pricing.** The roadshow targets a November 19 first trading day; does the Nvidia-driven market turbulence affect reception, and does the Mythos-to-AMD claim draw scrutiny?
4. **The November 16 Copilot retirements.** GitHub Copilot plans to retire Opus 5 and GPT-5.6 Terra; do users migrate, and does Copilot announce replacements?
5. **The OpenAI-Cursor cutoff's status.** OpenAI described November 12 as a proposed shutoff date for direct model access to Cursor; the date has passed without confirmed resolution, and Cursor's replacement model access is unconfirmed.

---

## 📰 Notable context & opinion

- **"Jensen Huang's Icarus Complex"** ([The Atlantic](https://www.theatlantic.com/technology/2026/11/jensen-huangs-icarus-complex/689393/)) — an analysis of Huang's rise and the governance crisis, framing the resignation against the strategic centrality he built.
- **"AI is turning Apple's app review process into a nightmare for synth developers"** ([Synth Anatomy](https://synthanatomy.com/2026/11/ai-is-turning-apples-app-review-process-into-a-nightmare-for-developers.html) · [HN](https://news.ycombinator.com/item?id=50474311)) — on AI-generated apps flooding Apple's review queue, a downstream effect of cheap generation that the model launches this week are accelerating.
- **The Anthropic IPO thread's structural skeptics** ([HN](https://news.ycombinator.com/item?id=50465829)) — commenters argued local models already cover most user needs and will keep improving, putting a timer on the closed-lab margins the IPO prices, and that raising ~$1 trillion now rather than waiting for dominance suggests the labs see the same timer.
