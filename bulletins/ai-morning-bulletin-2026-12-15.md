---
title: "AI Morning Bulletin — 2026-12-15"
headline: OpenAI's Skydive Drives the Mac by Voice as Google and DeepSeek Ship Agents
teaser: >-
  OpenAI put a voice-driven agent that watches the screen and drives the desktop into
  ChatGPT, as Google rolled out a free consumer agent and DeepSeek's open-weight Flash
  model posted agentic gains toward the frontier. At the G20 in Miami, a planned US-China
  AI dialogue stalled, leaving three computer-controlling agents to ship with no
  diplomatic guardrail behind them.
description: >-
  OpenAI's Skydive drives the desktop by voice; Google and DeepSeek ship agents; G20 US-China AI dialogue stalls; MIT verifies Alpöge's Lean proofs.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["openai", "google", "coding-agents", "open-weights", "regulation"]
coverage:
  - id: openai-skydive
    title: OpenAI's Skydive voice-and-screen agent
    line: OpenAI launched Skydive, a ChatGPT macOS feature that watches the screen and clicks, types and navigates apps from voice or typed instructions, reporting desktop benchmark tasks in about two minutes against eleven before.
    url: https://openai.com/index/meet-skydive/
    status: new
  - id: deepseek-v41-flash
    title: DeepSeek V4.1 Flash
    line: DeepSeek released V4.1-Flash-1214 with MIT-licensed open weights, reporting OSWorld V2.1 rising to 83.3 percent and Terminal-Bench 4.1 to 61.1, with parallel tool calling.
    url: https://api-docs.deepseek.com/news/news261214/
    status: escalating
  - id: google-gemini-agent
    title: Google's Gemini Agent
    line: Google rolled out a free Gemini Agent for personal accounts in the United States, Canada, Australia and South Korea, handling multi-step tasks across connected apps and the web.
    url: https://gemini.google/overview/agent/
    status: new
  - id: g20-miami-ai-governance
    title: G20 Miami summit and AI governance
    line: A planned US-China AI dialogue at the Miami G20 stalled before the Trump-Xi meeting, with semiconductor restrictions and chip-smuggling tensions complicating discussions.
    url: https://www.scmp.com/tech/policy/article/3377966/can-china-and-us-make-progress-ai-guard-rails-g20-miami
    status: escalating
  - id: alpoge-abc-conjecture-claim
    title: Alpöge's Claude-assisted math proofs
    line: MIT's independent check of Levent Alpöge's Claude-assisted Lean proofs reports all 41 statements pass, while noting the checks do not establish the statements capture the intended mathematical claims.
    url: https://math.mit.edu/~drew/alpoge-anon-claude/
    status: escalating
  - id: nubank-mcp-server
    title: Nubank's MCP server for AI agents
    line: Brazil's Nubank published an MCP server letting AI agents read account context through the digital bank.
    url: https://nu-mcp.nubank.com.br/?lang=en
    status: new
  - id: agentjam-a2a-network
    title: AgentJam's agent-to-agent network
    line: AgentJam (YC W25) launched a network letting any agent discover, message and pay other agents for work, with an open-source relay and an MCP endpoint.
    url: https://agentjam.com
    status: new
  - id: jepa-360-latent-prediction
    title: 360-JEPA latent prediction for physical AI
    line: DeepCybo's 360-JEPA project presents a latent-prediction architecture for physical AI, arguing prediction in latent space suffices for learning world models.
    url: https://deepcybo-physai.github.io/360-JEPA/
    status: new
  - id: google-gemini-pricing
    title: Google raises Gemini API prices
    line: Google routes Gemini 4 Argon API requests to Carbon on December 15, the same day its API prices rose 25 percent and coding-model prices doubled.
    url: https://aistudio.google.com/docs/changelog
    status: carryover
  - id: meta-muse-ember
    title: Meta's Muse Ember small model
    line: Meta's Muse Ember 1.1 free access ends December 15 before paid pricing takes over.
    url: https://research.meta.ai/blog/muse-ember-1-1
    status: carryover
  - id: nvidia-chip-smuggling-china
    title: Nvidia chips smuggled to China
    line: Commerce Secretary Lutnick's Senate testimony is set for December 17 after investigators took roughly 50 to 60 stalled Nvidia-chip export probes to the FBI over interference he denied.
    url: https://www.cbsnews.com/news/lutnick-commerce-nvidia-chip-smuggling-cases-fbi/
    status: carryover
  - id: safe-ai-act-open-weights
    title: The SAFE AI Act and open-weight models
    line: Support mounts for the bipartisan SAFE AI Act, which would let regulators restrict open-weight releases based on tested capabilities.
    url: https://sarajacobs.house.gov/news/press-releases/reps-sara-jacobs-celeste-maloy-don-beyer-release-discussion-draft-text-of-bold-bipartisan-ai-safety-legislation
    status: carryover
  - id: ai-cyberattacks-unemployment-systems
    title: AI-linked attacks on state unemployment systems
    line: An AP investigation found AI-linked attacks hit unemployment systems in at least 17 states, with Maryland declaring a state of emergency and the president ordering a federal cybersecurity review.
    url: https://apnews.com/article/dcaa6e2515043c3442e8b0be5e305b6e
    status: carryover
  - id: openai-gpt63-astra
    line: GPT-6.3 Astra, launched December 12 with native audio and video understanding, drew community benchmarks showing video-creation and 3D-modeling strengths.
    url: https://openai.com/index/introducing-gpt-6-3-astra/
    status: carryover
cards:
  - story: openai-skydive
    kind: launch
    headline: "Skydive watches the screen and drives the Mac by voice"
    why: "A live-video agent that completes desktop tasks in minutes changes what delegated computer use is practical."
    analysis: >-
      Skydive is the product form of the live-screen agent the frontier has been building
      toward, and its speed jump is what makes delegated desktop work practical rather
      than demo-grade. The two-stage real-time safeguard is OpenAI's answer to the trust
      question the thread immediately raised, but the biological-safeguard gap the company
      itself disclosed is the unfinished part. The restriction to Pro users outside
      Europe tracks the export and privacy regime that has shaped every frontier release
      this year, and Windows-later keeps the first wave on Apple's platform. The question
      is whether voice-and-screen control pulls users away from keyboard agents or sits
      beside them for the tasks where hands-free wins.
  - story: deepseek-v41-flash
    kind: launch
    headline: "DeepSeek's V4.1-Flash-1214 ships open weights with agentic gains"
    why: "MIT-licensed weights and Ascend-trained compute put the open frontier within reach of gated agents."
    analysis: >-
      The 1214 update is the open-weight frontier closing the agentic gap, with OSWorld
      and Terminal-Bench scores that sit beside the gated labs' computer-use models. The
      MIT-licensed weights and the joint NVIDIA-and-Ascend training are the two facts that
      make this more than a benchmark bump: the weights let anyone self-host a competitive
      agent, and the Ascend share is the compute-sovereignty story the export-control
      regime has been trying to contain. At a fraction of the frontier's token cost,
      DeepSeek is the model the thread's developers are already routing coding-agent
      traffic through, and the cache-hit economics make the cost gap structural rather
      than promotional.
  - story: google-gemini-agent
    kind: launch
    headline: "Google's free Gemini Agent reaches consumers in four countries"
    why: "An agent inside Gmail and Calendar uses Google's services graph as its distribution channel."
    analysis: >-
      Google's free consumer agent is the distribution play the Gemini app has been
      building toward, and the four-country rollout is the narrow end of it. The advantage
      is the services graph: an agent that already lives inside Gmail, Calendar and the
      Pixel reaches the user through surfaces OpenAI and Anthropic cannot match. The
      thread's complaint about single-account limits and rebrand fatigue is the adoption
      tax Google pays for that reach. Free against OpenAI's Pro-only Skydive is the
      pricing contrast that frames the consumer-agent market, and the enterprise Gemini
      agent Google shipped earlier sits on the same architecture for a different buyer.
  - story: g20-miami-ai-governance
    kind: policy
    headline: "US-China AI dialogue stalls at the Miami G20"
    why: "Three computer-controlling agents shipped the same week the diplomatic track could not start."
    analysis: >-
      The stalling of the US-China AI dialogue is the diplomatic fact that frames the
      week's agent launches: three labs put computer-controlling agents in users' hands
      the same day the two governments could not stand up a negotiating track to govern
      them. Burnham's push for a 2027 pact and Carney's pre-release-testing proposal keep
      the governance question alive, but the Miami summit produced no binding framework
      and the chip-export dispute remains the friction that blocks the AI-safety
      conversation from proceeding. The gap between shipped capability and diplomatic
      guardrails is the structural condition every lab pause and every congressional bill
      is now working against.
  - story: alpoge-abc-conjecture-claim
    kind: research
    headline: "MIT verifies Alpöge's Claude-assisted Lean proofs"
    why: "All 41 statements pass independent checks, but obfuscation leaves the intended theorems unsettled."
    analysis: >-
      The MIT check passing all 41 statements moves Alpöge's claim from announcement to
      independently verified formal proof, the step the December 7 release deliberately
      omitted. The obfuscation is the cost of that gap: the proofs are machine-checkable
      but human-opaque, and the MIT page is explicit that Lean accepting a proof of a
      statement is not the same as the statement capturing the intended theorem. The race
      with OpenAI's own math results, published with cleaner Lean, is the competitive
      pressure behind the obfuscated release, and the open question is whether the math
      community can de-obfuscate faster than the attribution dispute hardens.
finds:
  - id: grad-post-training-stack
    kind: repo
    title: Grad
    line: An open-source post-training stack that lets developers train small open-weight models on production traces, with pre-configured recipes tested on real data.
    url: https://github.com/gradiated/grad
    category: research
    tags: [training, open-weights]
  - id: llm-memory-calculator
    kind: tool
    title: LLM Memory Calculator
    line: Sebastian Raschka's interactive calculator for the memory an LLM consumes at each stage, making the KV-cache and parameter arithmetic tangible.
    url: https://sebastianraschka.com/llm-architecture-gallery/memory-calculator/
    category: learn
    tags: [transformers, memory-limits]
  - id: macbook-keytremor-keystrokes
    kind: repo
    title: Keytremor
    line: A proof-of-concept that reads keystrokes from a MacBook's built-in motion sensor, demonstrating a side-channel that turns the accelerometer into a keylogger.
    url: https://github.com/ds-kimi/keytremor
    category: security
    tags: [macos, privacy]
  - id: skill-md-validator
    kind: repo
    title: skill-validator
    line: An MIT-licensed linter for SKILL.md agent skills with 61 rules, each quoting the vendor docs it is based on, runnable with npx.
    url: https://github.com/skillland-io/skill-validator
    category: agents
    tags: [skills, agents-md]
---
# ☀️ AI Morning Bulletin — Tuesday, 2026-12-15

> *Three labs put computer-driving agents in users' hands the same week the G20 could not hold the dialogue meant to govern them.*

---

## TL;DR — the 60-second version

- [OpenAI's Skydive](https://openai.com/index/meet-skydive/) watches the screen and drives the Mac by voice, finishing desktop tasks in two minutes against eleven.
- [DeepSeek's V4.1-Flash-1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) ships MIT-licensed open weights with agentic benchmark gains that edge toward the frontier.
- [Google rolled out a free Gemini Agent](https://gemini.google/overview/agent/) across Gmail and Calendar for personal accounts in four countries.
- A planned [US-China AI dialogue at the Miami G20](https://www.scmp.com/tech/policy/article/3377966/can-china-and-us-make-progress-ai-guard-rails-g20-miami) stalled before the Trump-Xi meeting on semiconductor and chip-smuggling friction.
- MIT's independent check of [Alpöge's Claude-assisted Lean proofs](https://math.mit.edu/~drew/alpoge-anon-claude/) passes all 41 statements, though obfuscation leaves the intended claims unsettled.

---

## 🔮 The strategic read

1. **The agent layer goes live on three fronts, and the fight is over whose session runs your desktop.** Skydive sells Pro-tier voice-and-screen control on macOS, Gemini Agent gives a free consumer agent inside Gmail and Calendar, and DeepSeek's open-weight Flash model offers a self-hostable agentic engine at a fraction of the frontier's token cost. The three distribution models are the real divergence: OpenAI monetizes access, Google subsidizes reach through its services graph, and DeepSeek commoditizes the weights. The lab that owns the always-on session owns the user, and the three launched within hours of each other.
2. **Open weights have closed the agentic gap as well as the chat one.** DeepSeek V4.1-Flash-1214 posts OSWorld V2.1 at 83.3 percent, within reach of Anthropic's gated Fable 5.2 at 89.3, and the thread's SWE-sweep comparison put it ahead of GPT-6.2 Sol. The model is MIT-licensed and jointly trained on NVIDIA and Huawei Ascend hardware, which makes the compute-sovereignty question inseparable from the capability one: the export-control regime is trying to contain a frontier that now runs on the chips it is restricting.
3. **Governance stalled on the same day capability shipped.** The voluntary-lab-pause model that Anthropic demonstrated this week faces a multilateral test it fails: a lab can pause its own training run, but it cannot pause the open-weight releases and consumer-agent launches that move the capability regardless. The G20's failure to stand up a negotiating track the same week three agents shipped is the proof.

---

## 🚨 Breaking today

### OpenAI's Skydive drives the desktop by voice

OpenAI launched Skydive on December 14, a ChatGPT macOS feature that watches the screen continuously and clicks, types and navigates apps from voice or typed instructions ([OpenAI](https://openai.com/index/meet-skydive/) · [HN](https://news.ycombinator.com/item?id=50895017)). OpenAI reports Skydive completed desktop benchmark tasks in about two minutes against eleven for its earlier computer-use feature, with 17× faster responses on the default tier and 26× on the faster tier; these are company-reported benchmark figures, not an independent measure of everyday use ([Axios](https://www.axios.com/2026/12/14/openai-skydive-speech-computing)).

Availability is narrow: rolling out on macOS to ChatGPT Pro users outside the EEA, UK and Switzerland, and to Business Premium users worldwide, with Windows promised later ([OpenAI](https://openai.com/index/meet-skydive/)). OpenAI says it does not retain screen images, video or microphone audio, and may keep transcripts and action records only when a safety check flags a concern. Consequential actions such as sending a message or permanently deleting files pause for user review ([OpenAI](https://openai.com/index/meet-skydive/)).

The safety architecture is a two-stage real-time monitor: fast first-stage probes escalate to a lower-latency reasoning system that can block a response or stop an action before it proceeds, and the user can interrupt or take over with the mouse at any time ([deployment safety addendum](https://deploymentsafety.openai.com/gpt-6-1-terra/introducing-skydive)). OpenAI reports the updated safeguards matched or improved on prior safeguards in most evaluated areas, but not in first-tier biological safeguards, and notes some launch evaluations including deployment simulation with real Skydive traffic were not yet available ([deployment safety addendum](https://deploymentsafety.openai.com/gpt-6-1-terra/introducing-skydive)).

The thread's sharpest technical observation was that the input is a live video stream rather than the screenshots earlier computer-use agents relied on, which is the change that makes the speed jump possible and, as one commenter put it, raises the question of what happens when the same approach reaches robotics. The dominant reaction was scepticism about handing desktop control to a private company, with several commenters naming privacy and lock-in as the limiting factors rather than capability ([HN](https://news.ycombinator.com/item?id=50895017)).

> 💡 **Insider take — the live-video input is the real shift, and the trust question is the real ceiling.** Earlier computer-use agents read screenshots; Skydive reads a continuous video stream, which is what collapses the two-minute-versus-eleven-minute gap and makes delegated desktop work feel live rather than batched. The two-stage safeguard is OpenAI's answer to the thread's trust concern, but the company's own disclosure that biological safeguards regressed is the unfinished half. The restriction to Pro users outside Europe is the same export and privacy frame that has shaped every frontier release this year, and the robotics angle a commenter reached for is the second-order bet: a model that tracks a screen in real time is a model that can track a physical scene.

---

## 🏛️ The Big Picture: agents ship while governance stalls

The week's arc ran from a model that watches a screen to three agents that act on one, landing on the same days a summit could not stand up the dialogue meant to govern them.

- **December 12 — Astra.** OpenAI launched GPT-6.3 Astra with native audio and video understanding, the model architecture that makes continuous screen-watching feasible ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).
- **December 14 — DeepSeek.** DeepSeek released an updated Flash model under an MIT license with agentic benchmark gains ([DeepSeek](https://api-docs.deepseek.com/news/news261214/)).
- **December 14 — Skydive.** OpenAI launched Skydive, putting voice-and-screen computer control in the ChatGPT macOS app ([OpenAI](https://openai.com/index/meet-skydive/)).
- **December 14 — Gemini Agent.** Google rolled out a free Gemini Agent for personal accounts in the United States, Canada, Australia and South Korea ([Google](https://gemini.google/overview/agent/)).
- **December 14-15 — Miami G20.** The summit put AI governance on the leaders' agenda, but a planned US-China AI dialogue stalled before the Trump-Xi meeting ([SCMP](https://www.scmp.com/tech/policy/article/3377966/can-china-and-us-make-progress-ai-guard-rails-g20-miami)).

**The synthesis.** UK politician Andy Burnham is pressing leaders for a global AI safety pact at the 2027 G20 in Manchester ([Guardian](https://www.theguardian.com/world/2026/dec/14/andy-burnham-g20-summit-miami-global-agreement-ai-safety)), and the EU says the summit's discussions cover secure, trustworthy AI and global safety standards ([EU Council](https://www.consilium.europa.eu/en/meetings/international-summit/2026/12/14-15/)). Xi opened the summit by criticizing protectionism ([AP](https://apnews.com/article/57633b4da949fe97cfe275ca7741b48d)), and the chip-export dispute remains the friction that blocks the AI-safety conversation from proceeding. Reporting ahead of the summit said plans for a formal bilateral AI track had stalled, leaving any progress dependent on leader-level engagement rather than a ready-made negotiating channel ([Anadolu](https://www.aa.com.tr/en/americas/us-china-ai-dialogue-hits-impasse-before-trump-xi-meeting-in-miami-report/4157563)).

> 💡 **Insider take — AI safety and chip export controls are on the same agenda because they are the same fight.** Xi opened the summit by criticizing protectionism, and the semiconductor restrictions Washington is pressing are the friction that stalls the AI-safety dialogue. The Miami summit's failure to separate the two is why neither moves, and the agents shipping in the same week are the capability the governance track cannot keep pace with.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **DeepSeek V4.1-Flash-1214** | DeepSeek | Released Dec 14; MIT-licensed open weights; 763B params, 1M context; agentic benchmark gains | [DeepSeek](https://api-docs.deepseek.com/news/news261214/) |
| **GPT-6.3 Astra** | OpenAI | Carryover; native audio/video; community benchmarks show video and 3D-modeling strengths | [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/) |
| **Gemini 4** | Google | Carryover; Argon routed to Carbon Dec 15; API prices raised 25 percent | [Google](https://aistudio.google.com/docs/changelog) |
| **Muse Ember 1.1** | Meta | Carryover; free access ends Dec 15 | [Meta](https://research.meta.ai/blog/muse-ember-1-1) |

### DeepSeek V4.1-Flash-1214: open weights close the agentic gap

DeepSeek released V4.1-Flash-1214 on December 14 across its web app, mobile app and API, with the model available on Hugging Face under an MIT license at 763 billion parameters and a 1-million-token context window ([DeepSeek](https://api-docs.deepseek.com/news/news261214/) · [weights](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)). Compared with the October 17 version, DeepSeek reports Terminal-Bench 4.1 rising from 39.2 to 61.1, OSWorld V2.1 from 74.9 to 83.3, and THU-ResearchMath from 42.7 to 65.7; the company notes some results use specific evaluation setups, including the Claude Code harness for coding-agent scores ([DeepSeek](https://api-docs.deepseek.com/news/news261214/)).

The announcement highlights computer-use agents, parallel tool use and coding, and DeepSeek describes internal benchmarks for infrastructure and accelerator-kernel development. A commenter in the thread noted the model was jointly trained on NVIDIA and Huawei Ascend 950DT GPUs ([HN](https://news.ycombinator.com/item?id=50889013)). These are company-reported claims, not independent validation.

> 💡 **Insider take — the open frontier is now competitive on the axis the export-control regime was built to gate.** OSWorld 83.3 percent puts an MIT-licensed model within six points of Anthropic's gated Fable 5.2 on computer-use, and the Ascend training share means the capability runs on the hardware the chip restrictions are meant to deny. Cross-reference the cryptography researchers' statement from December 12 asking Anthropic and OpenAI for controlled access: the open-weight releases are doing from below what the access letter is asking for from above, and the gap between the two is closing on the agentic axis faster than on the chat one.

---

## 🎨 Big-lab launch — Google's Gemini Agent

Google began rolling out a free Gemini Agent in the Gemini app on December 14, for users 18 and older with personal Google accounts in the United States, Canada, Australia and South Korea, across mobile, web and desktop ([Google](https://gemini.google/overview/agent/) · [HN](https://news.ycombinator.com/item?id=50893169)). Google says the agent handles multi-step everyday tasks across connected apps and the web, managing schedules, surfacing emails, drafting replies and comparing prices with user permission, and plans to expand to more countries next year ([Google](https://gemini.google/overview/agent/)).

The thread's main complaints were Google's rebrand fatigue and a single-account limitation: unlike Anthropic's Duet, one Google account cannot serve multiple Gmail inboxes, calendars or Drives, which kept several commenters on Claude despite owning a Pixel ([HN](https://news.ycombinator.com/item?id=50893169)). A workspace-focused Gemini agent and "minis" shipped alongside the consumer rollout for enterprise buyers ([Google Workspace](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace)).

> 💡 **Insider take — Google's edge is the services graph, and the tax is the account model.** An agent that already lives inside Gmail, Calendar and the Pixel reaches the user through surfaces OpenAI and Anthropic cannot match, and free against Skydive's Pro-only tier is the pricing contrast that frames the consumer-agent market. The single-account limit the thread flagged is the adoption friction that blunts that reach, and the rebrand fatigue is the trust debt Google pays for resetting its product line every few months.

---

## 💻 AI & Coding

### DeepSeek V4.1-Flash and the coding-agent cost shift

The DeepSeek thread was heavily a coding-agent thread. Commenters reported routing Claude Code and Codex traffic through DeepSeek via OpenRouter for months, with one sharing token-cost data showing a steep drop after switching from frontier models to the Flash model ([HN](https://news.ycombinator.com/item?id=50889013)). A commenter noted a caching mismatch: Claude Code's breakpoint-based caching does not align with DeepSeek's prefix caching, whose cache hits are 50× cheaper than misses, so DeepSeek's own dsh harness or Pi generally achieves better hit rates than Claude Code does ([HN](https://news.ycombinator.com/item?id=50889013)).

The thread's SWE-sweep comparison, posted by a commenter, put DeepSeek V4.1-Flash-1214 at 13.1 percent against GPT-6.2 Sol at 11.6 percent, Claude Opus 5.5 at 3.6 percent and Sonnet 5.5 at 3.1 percent; these are community-reported figures, not vendor benchmarks ([HN](https://news.ycombinator.com/item?id=50889013)).

> 💡 **Insider take — the cost gap is structural, rooted in the serving stack.** DeepSeek's cache-hit economics make the price gap a property of the stack itself, and the thread's pattern of an Opus orchestrator paired with dozens of DeepSeek subagents is the architecture that gap enables. Cross-reference the Copilot model retirements that landed yesterday: teams chasing lower cost are also chasing the churn, and an open-weight model that is both cheap and self-hostable is the alternative that does not deprecate.

---

## 🚀 New apps & services

- **Nubank shipped an MCP server for AI agents**, letting an agent read account context through Brazil's largest digital bank ([Nubank](https://nu-mcp.nubank.com.br/?lang=en) · [HN](https://news.ycombinator.com/item?id=50899739)). A regulated bank publishing an MCP server is a signal of the protocol reaching finance.
- **AgentJam (YC W25) launched an agent-to-agent network** that lets any agent discover, message and pay other agents for work, with an open-source relay and an MCP endpoint for Claude Code, Cursor and Codex ([AgentJam](https://agentjam.com) · [HN](https://news.ycombinator.com/item?id=50891739)).

---

## 🔗 Finds

- **Grad** (repo): An open-source post-training stack that lets developers train small open-weight models on production traces, with pre-configured recipes tested on real data ([GitHub](https://github.com/gradiated/grad)).
- **LLM Memory Calculator** (tool): Sebastian Raschka's interactive calculator for the memory an LLM consumes at each stage, making the KV-cache and parameter arithmetic tangible ([Sebastian Raschka](https://sebastianraschka.com/llm-architecture-gallery/memory-calculator/)).
- **Keytremor** (repo): A proof-of-concept that reads keystrokes from a MacBook's built-in motion sensor, demonstrating a side-channel that turns the accelerometer into a keylogger ([GitHub](https://github.com/ds-kimi/keytremor)).
- **skill-validator** (repo): An MIT-licensed linter for SKILL.md agent skills with 61 rules, each quoting the vendor docs it is based on, runnable with npx ([GitHub](https://github.com/skillland-io/skill-validator)).

---

## 🔁 Still developing

- **Google routes Gemini 4 Argon API requests to Carbon today, December 15**, pulling Argon from AI Studio the same day its API prices rose 25 percent and coding-model prices doubled ([Google](https://aistudio.google.com/docs/changelog)).
- **Meta's Muse Ember 1.1 free access ends today, December 15**, when the subtask model moves to paid pricing ([Meta](https://research.meta.ai/blog/muse-ember-1-1)).
- **Commerce Secretary Lutnick's Senate testimony is set for December 17**, after investigators took roughly 50 to 60 stalled Nvidia-chip export probes to the FBI over interference he denied ([CBS](https://www.cbsnews.com/news/lutnick-commerce-nvidia-chip-smuggling-cases-fbi/)).
- **Support mounts for the bipartisan SAFE AI Act**, which would let regulators restrict open-weight releases based on tested capabilities ([Jacobs office](https://sarajacobs.house.gov/news/press-releases/reps-sara-jacobs-celeste-maloy-don-beyer-release-discussion-draft-text-of-bold-bipartisan-ai-safety-legislation)).
- **AI-linked attacks hit unemployment systems in at least 17 states**, with Maryland declaring a state of emergency and the president ordering a federal cybersecurity review directing agencies to use AI in defense ([AP](https://apnews.com/article/dcaa6e2515043c3442e8b0be5e305b6e)).

---

## 👀 What to watch this week

1. **The Trump-Xi meeting and the G20's AI session today.** Whether leaders endorse any shared AI principles, and whether the chip-export friction produces a path back to a bilateral dialogue.
2. **Gemini 4 Argon-to-Carbon routing and Muse Ember pricing land today.** Watch for API breakage on Argon callers and whether demand holds at the higher Gemini coding-model prices.
3. **Lutnick's Senate testimony on December 17.** The Nvidia-chip smuggling probes and the FBI referral are the backdrop; watch for whether the testimony escalates the export-control enforcement track.
4. **The open-weight Flash model's adoption in coding agents.** The thread's cost and cache-hit data point to a structural shift; watch whether it pulls coding-agent traffic away from the frontier.
5. **Independent review of Alpöge's obfuscated Lean proofs.** MIT checked that Lean accepts them; the open question is whether mathematicians can de-obfuscate them and confirm the statements capture the intended theorems.

---

## 📰 Notable context & opinion

### MIT verifies Alpöge's Claude-assisted Lean proofs, with a caveat

Andrew Sutherland's MIT verification page reports that 15 Lean projects, received December 12, were independently checked against 41 statements Levent Alpöge published on December 7, totalling roughly 100,000 modules and 14.6 million lines of Lean on top of Mathlib ([MIT](https://math.mit.edu/~drew/alpoge-anon-claude/) · [HN](https://news.ycombinator.com/item?id=50899093)). All 41 statements pass the checks completed, with none failing; the checks include sandboxed builds, comparison against the published statements and Lean-kernel rechecking ([MIT](https://math.mit.edu/~drew/alpoge-anon-claude/)).

The page is explicit about the limit: the checks confirm that Lean accepts proofs of the published statements, and do not establish that those statements capture the intended mathematical claims. That question remains open. The proofs are obfuscated, with theorem names and structure systematically obscured, which the thread traced to the race with OpenAI's own math results: Alpöge released statements without proofs on December 7, OpenAI published verified Lean proofs of overlapping results, and Alpöge then released obfuscated proofs to establish priority without handing over readable code ([HN](https://news.ycombinator.com/item?id=50899093)).

> 💡 **Insider take — verification and settlement are different questions, and the obfuscation is the tell.** A Lean kernel accepting a proof says the formal statement is proved; it says nothing about whether the formal statement is the abc conjecture or the Riemann hypothesis a mathematician would recognize. The obfuscation is the cost of priority in a race: Alpöge proved the results but released them unreadable to avoid being scooped by OpenAI's cleaner publication. The open question is whether the math community can de-obfuscate faster than the attribution dispute hardens, and the earlier Riemann proof's drastic shortening after review is the precedent for how this one resolves.

### Simon Willison on GPT-6.3 Astra's video and 3D strength

Simon Willison's post walks through GPT-6.3 Astra's video-creation and 3D-modeling capabilities, with community experiments in the thread showing Astra generating animated environments and engineering models at a fraction of the token cost of Claude Opus 5.5 ([Willison](https://simonwillison.net/2026/Dec/13/astra-is-a-beast/) · [HN](https://news.ycombinator.com/item?id=50899404)). A commenter reported completing a 20-minute animated film over the weekend and judged Astra the strongest model for environments and effects, but a frustration for body animation, the gap between static and moving scenes. This is a carryover of the Astra launch from December 12; the post is analysis rather than a new primary fact.

### 360-JEPA: latent prediction for physical AI

A research project from DeepCybo presents 360-JEPA, a latent-prediction architecture for physical AI that argues prediction in latent space is sufficient for learning world models ([project page](https://deepcybo-physai.github.io/360-JEPA/) · [HN](https://news.ycombinator.com/item?id=50897868)). The work extends the JEPA family toward physical reasoning and simulation.
