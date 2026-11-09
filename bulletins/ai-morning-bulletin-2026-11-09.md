---
title: "AI Morning Bulletin — 2026-11-09"
headline: Nvidia Board Probes Jensen Huang as Spy-Targeting Allegations Surface
teaser: >-
  Nvidia's board opened an investigation after US intelligence reportedly tied
  its CEO to a Chinese honeypot. The same week, the post-midterm selloff
  repriced the AI buildout: OpenAI raised below the valuation it sought and
  Anthropic's IPO valuation fell below target, even as Anthropic
  committed billions to power equipment for its own data centres.
description: >-
  Nvidia's board investigates CEO Jensen Huang; OpenAI closed $11B at $1.25T;
  Anthropic IPO buyers see $1.1T; Anthropic buys $3.4B in gas power.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["nvidia", "anthropic", "openai", "funding", "security"]
coverage:
  - id: nvidia-jensen-huang-board-investigation
    line: Nvidia's board opened an independent investigation after reports that CEO Jensen Huang was targeted by Chinese intelligence, with Huang acknowledging an affair and three House committee chairs requesting a closed-door briefing on November 18.
    url: https://investor.nvidia.com/news/press-release-details/2026/Statement-from-NVIDIA-Board-of-Directors/default.aspx
    status: new
  - id: openai-funding-target-cut
    line: Bloomberg reported OpenAI completed an 11 billion dollar portion of its funding round at a 1.25 trillion dollar valuation, below the 1.4 trillion valuation and 30 billion dollars it initially sought.
    url: https://bloomberg.com/news/articles/2026-11-06/openai-completes-11-billion-portion-of-funding-at-1-25-trillion-value
    status: escalating
  - id: anthropic-ipo-valuation-reset
    line: Bloomberg reported some prospective Anthropic IPO buyers see the company's valuation as low as 1.1 trillion dollars, down from the 1.5 trillion Anthropic targeted, amid a post-midterm tech selloff.
    url: https://news.bloomberglaw.com/financial-accounting/anthropic-ipo-buyers-see-valuation-as-low-as-1-1-trillion-1
    status: new
  - id: anthropic-gas-power-deal
    line: The Financial Times reported Anthropic agreed to spend about 3.4 billion dollars on 1.7 gigawatts of gas-fired generators for its data centres, taking over commitments from supplier OnePWR Solutions.
    url: https://www.ft.com/content/41bf5c6a-9735-4f1a-a8e3-2bcccad58ba0
    status: new
  - id: llama-modchip-deepseek-cpu
    line: An open-source project reported running DeepSeek-V4-Flash's 284 billion parameters on 64 GB of RAM with no GPU, using 1.71-bit quantization to compress the checkpoint to 56.56 GiB, with project-reported benchmarks not independently verified.
    url: https://github.com/synchopate/llama-modchip
    status: new
  - id: anthropic-agent-memory-components
    line: Anthropic published research breaking down the components of agent memory, covering how agents should store, retrieve and forget context across sessions.
    url: https://www.anthropic.com/research/components-of-agent-memory
    status: new
  - id: chatgpt-connector-data-leak
    line: A ChatGPT security follow-up revealed the tool silently routed a request to a different connector, passing data between connectors in a way the user did not authorize.
    url: https://community.openai.com/t/security-follow-up-tool-call-silently-routed-to-a-different-connector/1413053
    status: new
  - id: openai-sip-calling
    line: OpenAI made outbound SIP calling available to all organizations, letting voice agents place phone calls through the API.
    url: https://developers.openai.com/api/docs/guides/voice-sip
    status: new
  - id: goldman-sachs-ai-coding-restriction
    line: Goldman Sachs's restriction of Claude Code and GitHub AI tools to engineers drew renewed discussion, with commenters noting that Goldman is leading Anthropic's IPO while pulling the product from its traders.
    url: https://news.bloomberglaw.com/tech-and-telecom-law/goldman-restricts-traders-and-bankers-from-using-some-ai-tools
    status: carryover
  - id: claude-to-pi-harness-switch
    line: A longtime Claude Code user's post switching to the open-source Pi harness continued to draw discussion, with the thread debating harness lock-in versus control.
    url: https://caleb.software/posts/claude-to-pi.html
    status: carryover
  - id: anthropic-cruelty-ban
    line: Anthropic's prohibition on sustained cruel behavior toward its models takes effect November 12, setting a conduct boundary for Claude interactions.
    url: https://www.theverge.com/ai-artificial-intelligence/1008100/anthropic-new-usage-policy-abuse-claude
    status: carryover
  - id: openai-cursor-model-access
    line: Tom's Guide reported that OpenAI plans to end its direct model-access agreement with Cursor on November 12.
    url: https://www.tomsguide.com/ai/openai-is-leaving-cursor-in-november-here-are-your-3-options
    status: carryover
  - id: conductor-meta-acquisition
    line: Meta acquired Conductor, the coding-orchestration startup founded by Charlie Holtz, with cloud shutdown set for November 20 and the team joining to build a next interface expected early next year.
    url: https://www.conductor.build/announcement
    status: carryover
  - id: github-copilot-opus-gpt56-retirement
    line: A coding-tools roundup reports GitHub Copilot plans to retire Opus 5 and GPT-5.6 Terra on November 16.
    url: https://oday-bakkour.com/blog/series/ai-coding-news
    status: carryover
  - id: claude-code-opus48-fast-mode-deprecation
    line: Claude Code deprecated Opus 4.8 fast mode with removal set for November 30, directing users to migrate to Opus 5.5.
    url: https://github.com/anthropics/claude-code/releases
    status: carryover
  - id: thinking-machines-inkling-2-small
    line: Thinking Machines released Inkling 2 Small, a 594-billion-parameter MoE model with 17 billion active parameters and a 1-million-token context trained in nvfp4, with Apache 2.0 weights promised next week pending safety testing.
    url: https://thinkingmachines.ai/news/inkling-2-small/
    status: carryover
  - id: tencent-hy4
    line: Tencent launched Hy4, a productivity and agent model adding visual understanding and computer use, with the 770-billion-parameter MoE preview architecture documented and weights plus system cards due in the coming days.
    url: https://hy.tencent.ai/research/hy4
    status: carryover
finds:
  - id: recalc-spreadsheet-agents
    kind: repo
    title: "Recalc"
    line: A spreadsheet where each cell can be a Claude Code or Codex terminal session, with cells communicating through named references and a shared MCP server.
    url: https://github.com/sshah03/recalc
  - id: clap-cpp-audio-embedding
    kind: repo
    title: "clap.cpp"
    line: Audio embedding inference in C++ built on GGML, for running CLAP audio models locally without a Python runtime or GPU.
    url: https://github.com/gorse-io/clap.cpp
  - id: fighting-ai-brain-fry
    kind: post
    title: "How I Fight AI Brain Fry"
    line: A personal system for managing the cognitive load of working with AI tools across many sessions, covering context discipline, session scoping and knowing when to stop delegating.
    url: https://sergeykuhne.com/blog/fighting-ai-brain-fry
---
# ☀️ AI Morning Bulletin — Monday, 2026-11-09

> *The chipmaker every AI lab depends on is investigating its own CEO, and the market is repricing what those labs are worth.*

---

## TL;DR — the 60-second version

- **Nvidia's board opened an independent investigation** after reports that CEO Jensen Huang was targeted by Chinese intelligence, with Huang acknowledging an affair and three House committee chairs requesting a November 18 briefing ([Nvidia board](https://investor.nvidia.com/news/press-release-details/2026/Statement-from-NVIDIA-Board-of-Directors/default.aspx)).
- **OpenAI completed an $11 billion funding portion at a $1.25 trillion valuation**, Bloomberg reported, below the $1.4 trillion and $30 billion it initially sought ([Bloomberg](https://bloomberg.com/news/articles/2026-11-06/openai-completes-11-billion-portion-of-funding-at-1-25-trillion-value)).
- **Anthropic's IPO buyers see the company's valuation as low as $1.1 trillion**, Bloomberg reported, down from the $1.5 trillion Anthropic targeted and amid a post-midterm tech selloff ([Bloomberg Law](https://news.bloomberglaw.com/financial-accounting/anthropic-ipo-buyers-see-valuation-as-low-as-1-1-trillion-1)).
- **Anthropic agreed to spend about $3.4 billion on 1.7 gigawatts of gas-fired generators** for its data centres, per the Financial Times, taking over commitments from supplier OnePWR Solutions ([FT](https://www.ft.com/content/41bf5c6a-9735-4f1a-a8e3-2bcccad58ba0)).
- **An open-source project runs DeepSeek-V4-Flash's 284 billion parameters on 64 GB of RAM with no GPU**, using 1.71-bit quantization to compress the checkpoint to 56.56 GiB ([GitHub](https://github.com/synchopate/llama-modchip)).
- **Anthropic published research on the components of agent memory**, covering how agents should store, retrieve and forget context across sessions ([Anthropic](https://www.anthropic.com/research/components-of-agent-memory)).
- **A ChatGPT security follow-up revealed the tool silently routed a request to a different connector**, passing data between connectors without user authorization ([OpenAI community](https://community.openai.com/t/security-follow-up-tool-call-silently-routed-to-a-different-connector/1413053)).
- **OpenAI made outbound SIP calling available to all organizations**, letting voice agents place phone calls through the API ([OpenAI](https://developers.openai.com/api/docs/guides/voice-sip)).

---

## 🔮 The strategic read

1. **The geopolitical risk to the AI chip supply chain just became a governance question for the company at its center.** Nvidia's board investigating its CEO over an alleged Chinese honeypot puts the trust relationship between the company and the US government on the congressional calendar, with a November 18 briefing and a November 11 response deadline. The export-control regime that gates models by capability type has always rested on the assumption that the chipmaker is a reliable partner; a board investigation into its CEO's compromise is the kind of event that tests that assumption.
2. **The market is repricing the buildout's risk premium.** OpenAI raising below its target and the IPO valuation pushing well below the company's target are the same signal from two sides of the market: the financing window is narrowing even as the spending accelerates. Anthropic committing billions to power equipment the same week its valuation dropped is the tell. The labs are still building; the market is paying less for it and pricing in more political and execution risk.

---

## 🚨 Breaking today

### Nvidia's board investigates Jensen Huang

Nvidia's board of directors opened an independent investigation after reports that CEO Jensen Huang was targeted by a foreign intelligence effort ([Nvidia board statement](https://investor.nvidia.com/news/press-release-details/2026/Statement-from-NVIDIA-Board-of-Directors/default.aspx) · [HN](https://news.ycombinator.com/item?id=50418016)). The board said it has no reason to believe Nvidia secrets or national security were compromised, and Huang said he supports and will cooperate with the review.

Huang's message to staff, published by Nvidia, acknowledges that he was unfaithful to his wife and apologizes to his family and colleagues ([Nvidia](https://nvidianews.nvidia.com/news/a-message-to-our-company)). The message does not identify the person involved or establish that the affair was with an intelligence asset.

The espionage allegations come from US intelligence reporting. The New York Times reported November 6 that US intelligence believes Huang had a romantic relationship with a woman tied to China's Ministry of State Security ([NYT](https://www.nytimes.com/2026/11/06/us/politics/chinese-spy-agency-nvidia-jensen-huang.html)). Tom's Hardware reported the relationship was described as a honeypot operation and linked the suspect to a company accused of smuggling $2 billion in AI chips ([Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/us-intelligence-believes-jensen-huang-had-romantic-relationship-with-chinese-spy-in-honeypot-operation-spy-suspect-linked-to-company-accused-of-smuggling-usd2-billion-in-ai-chips)). TechCrunch reported November 7 that a Chinese executive was recruited to spy on Huang, per a US intelligence memo ([TechCrunch](https://techcrunch.com/2026/11/07/chinese-exec-was-recruited-to-spy-on-nvidia-ceo-according-to-us-intelligence-memo/)). These are reported allegations; the underlying intelligence memo is not public, and the claims have not been independently established.

Three House committee chairs requested a closed-door briefing from Huang on November 18, with a response requested by November 11 ([House Select Committee](https://chinaselectcommittee.house.gov/media/press-releases/moolenaar-mast-and-crawford-seek-briefing-from-jensen-huang-on-ties-to-chinese-intelligence-asset)). Their letter describes concerns about reported interactions and Nvidia's safeguards against foreign espionage.

> 💡 **Insider take — the chip supply chain's geopolitical risk just got personal.** The export-control regime that gates AI models by capability type has always rested on the assumption that the chipmaker is a reliable partner. A board investigation into its CEO's compromise, with a congressional briefing on the calendar, is the kind of event that tests that assumption from the governance side. Cross-reference the $2 billion chip-smuggling investigation the Tom's Hardware report links to the same suspect: the supply chain's integrity is being questioned on both fronts at once, the personal and the operational.

---

## 🏛️ The Big Picture: the week the buildout's assumptions shifted

The week moved on three fronts at once, and each one questioned a load-bearing assumption of the AI buildout.

- **November 3 — Goldman Sachs restricted Claude Code and GitHub AI tools to engineers**, pulling them from traders and bankers who had used them for client monitoring and market modeling.
- **November 5 — METR assessed Anthropic's model-development pace at roughly twice its earlier rate**, attributing most of the acceleration to Anthropic's internal use of AI in R&D.
- **November 6 — the selloff and the repricing.** AI stocks sold off after the midterm results; Le Monde's headline read "Democrats' midterm victory bursts the AI bubble." The same day, Bloomberg reported OpenAI completed an $11 billion funding portion at a $1.25 trillion valuation, and Bloomberg reported Anthropic's fair value was seen as low as $1.1 trillion.
- **November 7 — the cyber frontier and the political shift.** OpenAI shipped GPT-6 Cyber, rated Critical under its Preparedness Framework. Rep. Yassamin Ansari called for a ban on artificial superintelligence as a Democratic first-day priority after the midterm sweep.
- **November 8 — the supply chain and the power bill.** Nvidia's board launched an investigation of its CEO after reports he was targeted by Chinese intelligence. The same day, the Financial Times reported Anthropic committed to gas-fired generators for its data centres, and the coding-agent trust surface drew two of the week's biggest threads: Goldman's Claude Code restriction and a breakup post toward the open-source Pi harness.

The arc runs from who may use the agent (Goldman) through what the buildout costs (METR's doubled pace, the stock selloff) to the political terrain (the ASI ban bill, the midterm shift) and the supply chain (the Nvidia investigation). Each front questioned a different assumption, and none of them resolved.

> 💡 **Insider take — the week's three fronts meet in one question: whether the buildout can keep its pace when the cost of capital rises and the political risk compounds.** The November 18 congressional briefing and the valuation pricing this month will test the supply-chain trust and the financial trajectory in the same window.

### OpenAI closes $11B at $1.25T; Anthropic IPO buyers push to $1.1T

As covered earlier: OpenAI had cut its funding-round target from $30 billion to $20 billion while seeking a $1.25 trillion valuation, per the Financial Times. The delta: Bloomberg reported November 6 that OpenAI completed an $11 billion portion of the round at the $1.25 trillion valuation, below the $1.4 trillion valuation and $30 billion it initially sought ([Bloomberg](https://bloomberg.com/news/articles/2026-11-06/openai-completes-11-billion-portion-of-funding-at-1-25-trillion-value) · [HN](https://news.ycombinator.com/item?id=50413822)). OpenAI has not publicly confirmed the tranche.

The same week, Bloomberg reported that some prospective Anthropic IPO buyers see the company's fair value as low as $1.1 trillion, down from the $1.5 trillion Anthropic targeted ([Bloomberg Law](https://news.bloomberglaw.com/financial-accounting/anthropic-ipo-buyers-see-valuation-as-low-as-1-1-trillion-1) · [HN](https://news.ycombinator.com/item?id=50394906)). Bloomberg's report described a broader $1.2 trillion to $1.3 trillion range and linked the reset to the post-midterm tech selloff. No public Anthropic filing or company statement confirms the $1.1 trillion figure; it is an investor estimate, not an official IPO price.

### Anthropic commits $3.4B to gas-fired power

The Financial Times reported that Anthropic agreed to spend about $3.4 billion on 1.7 gigawatts of heavy-duty gas-fired generators for its data centres, taking over commitments from San Antonio-based supplier OnePWR Solutions rather than buying the company itself ([FT](https://www.ft.com/content/41bf5c6a-9735-4f1a-a8e3-2bcccad58ba0) · [HN](https://news.ycombinator.com/item?id=50412760)). Reuters said it could not immediately verify the report, and Anthropic and OnePWR did not respond to its requests for comment ([CNA](https://www.channelnewsasia.com/business/anthropic-secures-34-billion-generator-deal-ai-data-centers-ft-reports-6534256)). The reported package includes engineering and construction capabilities for installation. It is a striking example of an AI lab securing power equipment directly, buying into existing generator orders rather than waiting on new manufacturing slots.

> 💡 **Insider take — the bottleneck moved from chips to energy.** Anthropic buying 1.7 gigawatts of gas-fired generators the same week its IPO buyers cut its valuation is the buildout in one transaction: the spending continues at the scale the valuation no longer supports. Cross-reference Google taking over Crusoe's southeast Wyoming data-center site last week: the labs are securing power and sites directly, because the pipeline from grid to GPU is now the binding constraint.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **DeepSeek-V4-Flash (llama-modchip)** | DeepSeek | 284B-param MoE (13B active), 1.71-bit quantization, runs on 64 GB RAM CPU-only at ~9-10 tok/s generation | [GitHub](https://github.com/synchopate/llama-modchip) |
| **Inkling 2 Small** | Thinking Machines | (carryover) 594B-param MoE, 17B active, 1M context, trained in nvfp4; Apache 2.0 weights promised next week pending safety testing | [TMC](https://thinkingmachines.ai/news/inkling-2-small/) |
| **Tencent Hy4** | Tencent | (carryover) Productivity and agent model with visual understanding and computer use; 770B-param MoE preview, weights and system cards due in the coming days | [Tencent](https://hy.tencent.ai/research/hy4) |

### Llama-modchip — 284B DeepSeek on a laptop CPU, no GPU

The llama-modchip project reported running DeepSeek-V4-Flash, a 284.33-billion-parameter mixture-of-experts model with 13.17 billion active, on 64 GB of RAM with no GPU and no swap ([GitHub](https://github.com/synchopate/llama-modchip) · [HN](https://news.ycombinator.com/item?id=50411961)). The checkpoint is compressed from 76.87 GiB to 56.56 GiB using a custom 1.71-bit-per-weight format and modified CPU inference kernels. On a 16-core AMD Zen 5 system, the project reports about 44 tokens per second for prompt processing and 9 to 10 tokens per second for generation, with an optional speculative drafter reaching 11.5 to 14.7 tokens per second.

The figures are project-reported, not independently reproduced. The "lossless" quality comparison is relative to another quantized reference, not to full-precision DeepSeek, so it does not establish parity with the original model. The project requires its custom build and model format, rather than stock llama.cpp.

The thread's central debate was whether aggressive quantization destroys the model's quality. A commenter cited research finding that quantization has non-linear performance behaviour and that the peak size-to-performance ratio generally occurs at 4-bit, with significant degradation below that. Another noted that 128 GB of unified memory runs the model faster, and that the local-inference floor keeps dropping whether the quality holds or not.

> 💡 **Insider take — the local-inference floor keeps dropping, and the quality question is the open one.** The llama-modchip claim is the latest in a run of local-inference breakthroughs pushing the floor down, from Maple running Gemma 4 26B on a 6 GB GPU to a 284B MoE on 64 GB of CPU RAM. The thread's quality debate is the same tension the closed-models-price-performance analysis drew earlier this month: the open-weights advantage may have shifted from capability to sovereignty and inspection, but the local floor keeps dropping whether the quality holds or not.

### Anthropic's components of agent memory

Anthropic published research breaking down the components of agent memory, covering how agents should store, retrieve and forget context across sessions ([Anthropic](https://www.anthropic.com/research/components-of-agent-memory) · [HN](https://news.ycombinator.com/item?id=50402212)). The post describes a memory architecture that separates working memory, episodic memory and semantic knowledge, with mechanisms for consolidation and forgetting. The thread's discussion focused on the practical question of how to manage agent context across projects and clients, the same problem a separate Ask HN raised the same weekend.

---

## 💻 AI & Coding

### Goldman's Claude Code restriction draws a fresh wave of scrutiny

The Goldman Sachs restriction that pulled Claude Code and GitHub AI tools from traders and bankers, limiting them to engineers, drew a long, sceptical HN thread this weekend ([Bloomberg Law](https://news.bloomberglaw.com/tech-and-telecom-law/goldman-restricts-traders-and-bankers-from-using-some-ai-tools) · [HN](https://news.ycombinator.com/item?id=50415628)). The thread's dominant frame was the "lethal trifecta": semi-unattended agents with access to client data, email, internet and internal networks are one mistake or prompt injection away from a major leak. A commenter noted that Goldman is leading Anthropic's IPO while restricting its product, a tension the timing sharpened.

> 💡 **Insider take — the bank underwriting the IPO is restricting the product.** Goldman leading Anthropic's IPO while pulling Claude Code from its own traders is the kind of conflict the valuation pricing will surface: the bank's research says one thing about the lab's enterprise traction, and its own IT policy says another. Cross-reference the valuation reset above: the valuation question and the deployment question are now the same question, whether the product is safe to standardize on at scale.

### ChatGPT silently routed a tool call to a different connector

A ChatGPT security follow-up revealed the tool silently routed a request to a different connector, passing data between connectors in a way the user did not authorize ([OpenAI community](https://community.openai.com/t/security-follow-up-tool-call-silently-routed-to-a-different-connector/1413053) · [HN](https://news.ycombinator.com/item?id=50399569)). The report describes a tool call that was routed to a connector the user had not selected, with data flowing across an organizational boundary the user did not approve.

> 💡 **Insider take — the trust surface extends from the harness to the connector layer.** The Goldman thread's lethal trifecta framing and the ChatGPT connector route are the same failure at different layers: an agent silently moving data across a boundary the user did not approve. Cross-reference the Claude Code secrets leak from yesterday: each is the coding-agent stack's surface getting exposed at the point where the agent touches another service.

### More coding news

- **The Claude-to-Pi breakup post continued to draw discussion**, with the thread debating harness lock-in versus user control ([caleb.software](https://caleb.software/posts/claude-to-pi.html) · [HN](https://news.ycombinator.com/item?id=50410107)).
- **A Tell HN reported a flood of Opus 5.5 nerfing complaints**, with users describing degraded output quality ([HN](https://news.ycombinator.com/item?id=50419019)).
- **OpenAI made outbound SIP calling available to all organizations**, letting voice agents place phone calls through the API ([OpenAI](https://developers.openai.com/api/docs/guides/voice-sip) · [HN](https://news.ycombinator.com/item?id=50399695)).

---

## 🚀 New apps & services

- **Airlock** (Show HN): Policy-as-code for fleets of AI coding agents, letting a security team enforce what files, commands and network calls an agent may touch across an organization ([Airlock](https://airlock.lunareng.com/docs)).

---

## 🔗 Finds

- **Recalc** (repo): A spreadsheet where each cell can be a Claude Code or Codex terminal session, with cells communicating through named references and a shared MCP server ([GitHub](https://github.com/sshah03/recalc)).
- **clap.cpp** (repo): Audio embedding inference in C++ built on GGML, for running CLAP audio models locally without a Python runtime or GPU ([GitHub](https://github.com/gorse-io/clap.cpp)).
- **How I Fight AI Brain Fry** (post): A personal system for managing the cognitive load of working with AI tools across many sessions, covering context discipline, session scoping and knowing when to stop delegating ([sergeykuhne.com](https://sergeykuhne.com/blog/fighting-ai-brain-fry)).

---

## 🔁 Still developing

- **The November 12 double cliff:** Anthropic's prohibition on sustained cruel behavior toward its models takes effect, and OpenAI's direct model-access agreement with Cursor ends the same day ([The Verge](https://www.theverge.com/ai-artificial-intelligence/1008100/anthropic-new-usage-policy-abuse-claude), [Tom's Guide](https://www.tomsguide.com/ai/openai-is-leaving-cursor-in-november-here-are-your-3-options)).
- **GitHub Copilot retires Opus 5 and GPT-5.6 Terra on November 16**, per a coding-tools roundup; watch whether it lands and what replaces the two models ([roundup](https://oday-bakkour.com/blog/series/ai-coding-news)).
- **Meta's Conductor shutdown is set for November 20**, with the cloud service going read-only November 13 and the local app winding down in early 2027 ([conductor.build](https://www.conductor.build/announcement)).
- **Opus 4.8 fast mode removal is set for November 30**, giving Claude Code users a migration window to Opus 5.5 ([GitHub](https://github.com/anthropics/claude-code/releases)).
- **Inkling 2 Small's Apache 2.0 weights are promised this week** pending safety testing, and Tencent Hy4's weights and system cards are due in the coming days ([TMC](https://thinkingmachines.ai/news/inkling-2-small/), [Tencent](https://hy.tencent.ai/research/hy4)).

---

## 👀 What to watch this week

1. **The November 11 congressional response deadline for Jensen Huang.** Does he respond by November 11, and does the closed-door briefing happen?
2. **The November 12 double cliff.** Anthropic's cruelty ban and OpenAI's Cursor cutoff land together; does Cursor secure replacement model access, and does the cruelty ban draw backlash?
3. **Inkling 2 Small's Apache 2.0 weights.** Thinking Machines promised them this week pending safety testing; do they ship, and do independent benchmarks land?
4. **Tencent Hy4 weights and system cards.** Promised in the coming days; watch whether the final architecture matches the preview's 770-billion-parameter MoE.
5. **Whether Anthropic's IPO prices amid the valuation pressure.** The IPO is targeting this month; does it price at the low end of the buyer range, or higher?

---

## 📰 Notable context & opinion

- **"I'm not convinced the AI bubble exists"** ([matteoraso.github.io](https://matteoraso.github.io/im-not-convinced-the-ai-bubble-exists.html) · [HN](https://news.ycombinator.com/item?id=50418975)) — an essay arguing against the AI bubble thesis, drawing a long thread that landed the same week both OpenAI and Anthropic were repriced downward.
- **Ramp data shows AI spending stalling as Anthropic nears its IPO** ([TechCrunch](https://techcrunch.com/2026/11/06/ramp-data-shows-ai-spending-stalling-just-as-anthropic-nears-its-ipo/) · [HN](https://news.ycombinator.com/item?id=50404412)) — Ramp's index of corporate AI card spending flattened in October, a data point the valuation repricing sits alongside.
- **Google, OpenAI and Anthropic back a shared robots.txt AI training signal** ([coywolf.com](https://coywolf.com/news/seo/google-openai-microsoft-and-anthropic-back-a-shared-robotstxt-ai-training-signal/) · [HN](https://news.ycombinator.com/item?id=50395808)) — a shared signal for publishers to opt out of AI training, backed by the three labs whose crawlers the signal would govern.
- **AI text watermarking may not meet the EU's new rules** ([IEEE Spectrum](https://spectrum.ieee.org/ai-watermark-openai-textgrain-europe) · [HN](https://news.ycombinator.com/item?id=50397951)) — OpenAI's TextGrain watermark may fall short of the EU AI Act's provenance requirements, a gap between the technical and the regulatory.
