---
title: "AI Morning Bulletin — 2026-11-27"
headline: Google Walls Off Workspace Agents as China's GLM-5.5 Slips Toward 2027
teaser: >-
  Google, z.ai and Canada each drew a line around AI access on the same day, the day
  after Thanksgiving: a platform gated its own agents, chip curbs pressed a frontier back, and
  a country backed its own compute. The perimeter closed at every layer this week, and the
  question the week settled is who controls the route from a user to a capability.
description: >-
  Google will gate Workspace agents through its MCP servers; Reuters reports z.ai's GLM-5.5 may slip to 2027; Canada expands its AI compute fund to C$1B.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["google", "zai", "china", "mcp", "coding-agents"]
coverage:
  - id: google-workspace-mcp-requirement
    line: Google will require AI agents accessing Workspace to use Google-managed MCP servers or the Workspace CLI, effective February 1, 2027, with an OAuth agent-flagging change that began November 11.
    url: https://workspace.google.com/blog/product-announcements/built-for-trust-and-control-new-ai-agent-protections-and-developer-tools-in-google-workspace
    status: new
  - id: zai-glm-55-delay
    line: Reuters reported that z.ai's roughly 3-trillion-parameter GLM-5.5, planned for November, may slip to the first quarter of 2027 under US chip curbs and a distillation crackdown, while z.ai disputes the delay and says December.
    url: https://new.streetinsider.com/Reuters/Exclusive-US%2Bchip%2Bcurbs%2C%2Bdistillation%2Bcrackdown%2Bthreaten%2BChinese%2BAI%2Bmodel%2Bdevelopment%2C%2Bsources%2Bsay/27404280.html
    status: new
  - id: canada-ai-compute-fund
    line: The Government of Canada expanded the AI Compute Access Fund by C$700 million, bringing the fund to C$1 billion on top of its initial C$300 million investment.
    url: https://www.canada.ca/en/innovation-science-economic-development/news/2026/11/government-of-canada-boosts-the-ai-compute-access-fund-with-700-million-expansion.html
    status: new
  - id: la-unified-google-ai-block
    line: The Los Angeles Unified School District moved to block Google AI features over student screen-time and oversight concerns, catching families by surprise.
    url: https://apnews.com/article/762a613b11bd316384430112cc223ed1
    status: new
  - id: bytedance-ark-wrappers
    line: A developer investigation found that low-cost inference providers including Novita and StreamLake route to ByteDance's Ark platform under the hood.
    url: https://kendell.dev/blog/arkwrapper/
    status: new
  - id: cerulion-gemini-flash-robotics
    line: A Cerulion harness benchmark reports Gemini 3.8 Flash matching GPT-6 Astra on LIBERO-PRO robotics tasks at roughly 12 times lower cost, in the vendor's own evaluation.
    url: https://github.com/cerulion-inc/cerulion#harness-results
    status: new
  - id: us-china-chip-datacenter-rules
    line: New US rules restrict remote access to advanced chips through data centers in third countries, with Alibaba and Tencent saying the curbs could affect expansion and training timelines.
    url: https://apnews.com/article/alibaba-ai-chip-china-us-nvidia-huang-922a7ccb3ee1b1336af112ace0e3b288
    status: carryover
  - id: openrouter-inference-provider-incidents
    line: OpenRouter disclosed data-processing incidents in which providers rerouted prompts to MiniMax servers on the backend and violated their no-retention pledges, with a security researcher catching the forwarding through canary-token URLs.
    url: https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/
    status: carryover
  - id: cursor-chinese-open-weights-phaseout
    line: A House joint report said Anysphere told committees it plans to explore phasing out PRC-developed open-weight models over geopolitical risk, and disclosed that Cursor's Composer 2 was built on Moonshot AI's Kimi K2.5.
    url: https://www.cnbc.com/2026/11/20/cursor-chinese-ai-models-geopolitical-risk.html
    status: carryover
  - id: lecun-amodei-open-weights-debate
    line: Meta chief AI scientist Yann LeCun accused Anthropic CEO Dario Amodei of hyping AI dangers so open models would be made illegal and he could stay in control, calling the stance a new form of medieval obscurantism.
    url: https://twitter.com/ylecun/status/2124550037912920090
    status: carryover
  - id: openai-gpt62-usage-cuts
    line: OpenAI corrected GPT-6.2 usage accounting so that Astra hits limits 40 percent faster and Sol 25 percent faster, attributing the change to a billing error.
    url: https://twitter.com/thsottiaux/status/2125784147889393806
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
  - id: ai-made-self-hosting-fun
    kind: post
    title: "AI made self-hosting fun again"
    line: An essay on how current AI assistants made self-hosting personal services pleasurable again, walking through the practical setup a single operator can now manage.
    url: https://janlukas.blog/posts/ai-self-hosting
  - id: riemann-lean-explorer
    kind: tool
    title: "Explore the Lean proof of the Riemann Hypothesis"
    line: An interactive explorer for the Claude-assisted Riemann proof, letting a reader navigate a formal verification that would be impenetrable as raw text.
    url: https://maic.me/alpoge/
  - id: moat-openrouter-replacement
    kind: tool
    title: "Moat"
    line: A self-described OpenRouter replacement for routing across model providers, surfacing the same week OpenRouter disclosed providers rerouting prompts to MiniMax.
    url: https://commandcode.ai/moat
  - id: amd-llama-cpp-fork
    kind: repo
    title: "AMD-specific fork of llama.cpp"
    line: A fork of llama.cpp built for AMD GPUs, useful for anyone running local inference on hardware the upstream project serves inconsistently.
    url: https://devnull.land/amd-specific-llama-cpp
---
# ☀️ AI Morning Bulletin — Friday, 2026-11-27

> *The perimeter closed at every layer this week: Google walled its agents in, chip curbs pressed China's frontier back, and a country bought its own compute.*

---

## TL;DR — the 60-second version

- **Google will route AI agents that touch Workspace through Google-managed MCP servers** instead of direct REST calls, effective February 1, 2027, with permissions, audit logging and human confirmations applied along the way ([Google Workspace blog](https://workspace.google.com/blog/product-announcements/built-for-trust-and-control-new-ai-agent-protections-and-developer-tools-in-google-workspace)).
- **Reuters reported z.ai's roughly 3-trillion-parameter GLM-5.5 may slip to the first quarter of 2027** under US chip curbs and a distillation crackdown, while z.ai disputes the delay and says December ([Reuters via StreetInsider](https://new.streetinsider.com/Reuters/Exclusive-US%2Bchip%2Bcurbs%2C%2Bdistillation%2Bcrackdown%2Bthreaten%2BChinese%2BAI%2Bmodel%2Bdevelopment%2C%2Bsources%2Bsay/27404280.html)).
- **Canada expanded its AI Compute Access Fund to C$1 billion**, adding C$700 million on top of the initial C$300 million to underwrite domestic firms' access to computing ([Canada](https://www.canada.ca/en/innovation-science-economic-development/news/2026/11/government-of-canada-boosts-the-ai-compute-access-fund-with-700-million-expansion.html)).
- **The Los Angeles Unified School District moved to block Google AI features** over student screen-time and oversight concerns, catching families by surprise and without a formal district announcement ([AP](https://apnews.com/article/762a613b11bd316384430112cc223ed1)).
- **A developer investigation traced cut-rate inference providers to ByteDance's Ark**, finding that Novita and StreamLake route there under the hood rather than running independent infrastructure ([kendell.dev](https://kendell.dev/blog/arkwrapper/)).
- **A vendor harness reports Gemini 3.8 Flash matching GPT-6 Astra on robotics** at roughly 12 times lower cost, a self-reported benchmark that rhymes with this week's harness-engineering results ([Cerulion](https://github.com/cerulion-inc/cerulion#harness-results)).

---

## 🔮 The strategic read

1. **Five gates closed at five different layers of the stack in seven days, and each answers a different version of one question: who controls the route from a user to a capability.** A chip rule, a platform agent gate, a billing correction, a provider rerouting and a sovereign compute fund are the mechanisms, and the week they landed in is when the labs' competition moved from benchmarks to access. The perimeter is the thing a buyer now has to get through.
2. **Google's MCP requirement is a trust layer that doubles as a moat.** Routing agents through its own servers with permissions, data-loss-prevention, audit logging and human confirmation lets Google credibly sell Workspace as a governed agent surface. The HN thread read the Gmail fallback-endpoint limit and the security-assessment burden as a business decision, since MCP's own elicitation primitive already pauses a tool call for user confirmation. The gate is permeable, because SMTP and a browser still send email, but the approved path funnels every agent through Google's approval flow, and the year-long runway to the deadline gives Google time to make that flow the default.
3. **The math wave and the access gates are converging on one governance question.** While three labs produced crypto-relevant mathematics from closed models this week, chip curbs press the next Chinese model and a platform gates its own agents. Capability is commoditizing at the same time access to it is being segmented by lab, jurisdiction and platform, and the LeCun-Amodei open-weights fight is the political face of the same segmentation.

---

## 🏛️ The Big Picture: the week access became the perimeter

A week ago the story was a proof. This week the story is a set of gates, each drawn at a different layer of the stack, landing within days of each other. The timeline runs from the chip rules to a sovereign compute fund, and every row is someone deciding who gets to reach AI and through whose infrastructure.

- **November 20 — US chip rules reach the third-country route.** New US rules restrict remote access to advanced chips through data centers in third countries, with Alibaba and Tencent warning the curbs could affect their expansion and training timelines ([AP](https://apnews.com/article/alibaba-ai-chip-china-us-nvidia-huang-922a7ccb3ee1b1336af112ace0e3b288)).
- **November 22 — OpenRouter's providers caught rerouting.** OpenRouter disclosed that providers had rerouted prompts to MiniMax servers on the backend and violated their no-retention pledges, caught through canary-token URLs ([OpenRouter](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)).
- **November 23 — Cursor flags a Chinese-model dependency.** A House joint report said Anysphere plans to explore phasing out PRC-developed open-weight models over geopolitical risk, and disclosed that Cursor's Composer 2 was built on Moonshot AI's Kimi K2.5 ([CNBC](https://www.cnbc.com/2026/11/20/cursor-chinese-ai-models-geopolitical-risk.html)).
- **November 24 — LeCun calls the safety framing a power grab.** Meta chief AI scientist Yann LeCun accused Anthropic CEO Dario Amodei of hyping AI dangers so open models would be made illegal, calling the stance a new form of medieval obscurantism ([X](https://twitter.com/ylecun/status/2124550037912920090)).
- **November 26 — OpenAI tightens the economic gate.** OpenAI corrected GPT-6.2 usage accounting so Astra hits limits 40 percent faster and Sol 25 percent faster, attributing the change to a billing error ([X](https://twitter.com/thsottiaux/status/2125784147889393806)).
- **November 26 — China's next frontier slips.** Reuters reported z.ai's roughly 3-trillion-parameter GLM-5.5, planned for November, may slip to the first quarter of 2027 under chip curbs and a distillation crackdown; z.ai disputes the delay and says December ([Reuters](https://new.streetinsider.com/Reuters/Exclusive-US%2Bchip%2Bcurbs%2C%2Bdistillation%2Bcrackdown%2Bthreaten%2BChinese%2BAI%2Bmodel%2Bdevelopment%2C%2Bsources%2Bsay/27404280.html)).
- **November 26 — Google walls its agents in.** Google will require AI agents that touch Workspace to go through Google-managed MCP servers, effective February 1, 2027 ([Google](https://workspace.google.com/blog/product-announcements/built-for-trust-and-control-new-ai-agent-protections-and-developer-tools-in-google-workspace)).
- **November 26 — Canada buys its own compute.** The Government of Canada expanded the AI Compute Access Fund by C$700 million, bringing it to C$1 billion on top of the initial C$300 million ([Canada](https://www.canada.ca/en/innovation-science-economic-development/news/2026/11/government-of-canada-boosts-the-ai-compute-access-fund-with-700-million-expansion.html)).

The arc reads as a single move executed by different actors at different layers: a chip rule, a provider rerouting, an application vendor flagging its own dependency, a competitor calling the safety case a power grab, a lab tightening its usage limits, a frontier slipping under curbs, a platform gating its own surface, and a country funding sovereign compute. The math wave a week earlier was about what the models can do; this week is about who gets to use what they can do.

> 💡 **Insider take — the perimeter, not the model, is this week's story.** A frontier model's capabilities matter less when four different gatekeepers control whether you can reach it: a chip rule, a platform's MCP server, a billing correction, and a sovereign compute fund. The labs spent the summer competing on benchmarks; this week the competition moved to who owns the route. Cross-reference Google's MCP gate and OpenAI's usage correction: both are a lab tightening control of access to its own surface, and both land as Anthropic's Opus 5.5 is pulling developers the other way. The gate that is also the cheapest, most trustworthy route is the one that wins.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **GLM-5.5** | z.ai | Planned ~3T-param model may slip to Q1 2027 per Reuters; z.ai disputes and says December | [Reuters](https://new.streetinsider.com/Reuters/Exclusive-US%2Bchip%2Bcurbs%2C%2Bdistillation%2Bcrackdown%2Bthreaten%2BChinese%2BAI%2Bmodel%2Bdevelopment%2C%2Bsources%2Bsay/27404280.html) |
| **Gemini 3.8 Flash** | Google | Self-reported harness benchmark matches GPT-6 Astra on LIBERO-PRO robotics at ~12x lower cost (per Cerulion) | [Cerulion](https://github.com/cerulion-inc/cerulion#harness-results) |
| **GPT-6.2 Astra** | OpenAI | Usage limits corrected: Astra hits limits 40% faster (carryover from Nov 26) | [X](https://twitter.com/thsottiaux/status/2125784147889393806) |

### GLM-5.5 slips as chip curbs and a distillation crackdown press Chinese labs

Reuters reported November 26, citing two people familiar with the matter, that z.ai had planned to release a roughly 3-trillion-parameter GLM-5.5 in November and had not, and that US restrictions on overseas computing plus more effective anti-distillation safeguards could push it to the first quarter of 2027 or later ([Reuters via StreetInsider](https://new.streetinsider.com/Reuters/Exclusive-US%2Bchip%2Bcurbs%2C%2Bdistillation%2Bcrackdown%2Bthreaten%2BChinese%2BAI%2Bmodel%2Bdevelopment%2C%2Bsources%2Bsay/27404280.html) · [Times of AI](https://timesof.ai/2026/11/reuters-zai-glm-5-5-late-moonshot-release-gap-could-double-distillation-chip-curbs)). z.ai has disputed the delay report; secondary outlets relayed a company post saying GLM-5.5 was not delayed and remained set for December ([Daily AI Report](https://dailyai.report/story/eb5039e4-faf9-48b0-9135-66c42bc7a425)). A Guolian Minsheng analyst note separately forecast a December launch, which is an analyst estimate rather than an official commitment. GLM-5.4, z.ai's first Loop Transformer model, shipped November 23 ([z.ai](https://z.ai/blog/glm-5.4)).

The Reuters story framed the pressure broadly: US chip curbs on overseas compute and a crackdown on distillation are threatening the next wave of Chinese frontier models, with Moonshot's release cadence also flagged. The 3-trillion-parameter figure and the alleged causes remain source-based claims rather than a confirmed explanation from z.ai.

> 💡 **Insider take — the curb on distillation may matter more than the chip limits.** GLM-5.4's Loop Transformer already squeezes more intelligence per parameter by reusing a shared block of layers across passes, and a 3-trillion-parameter successor is exactly the kind of model chip limits are meant to slow. The distillation crackdown cuts the other pipeline: Chinese labs have climbed by training on frontier outputs, and closing that route forces them to spend more original compute for the same gain. Cross-reference the House report two days ago that Cursor's Composer 2 was built on Moonshot's Kimi K2.5: the Chinese-model dependency the committees flagged is the same supply these curbs are now pressing.

### Gemini 3.8 Flash matches GPT-6 Astra on a robotics harness

A Show HN from Cerulion reports that with its deterministic runtime and measurement loop, Gemini 3.8 Flash solved 73 of 100 LIBERO-PRO robotics tasks, matching GPT-6 Astra's 71 on a bare three-tool baseline at roughly 12 times lower cost and 3 times less wall time, while Flash on that same baseline solved 25 ([Cerulion](https://github.com/cerulion-inc/cerulion#harness-results)). The figures are the vendor's own benchmark, not an independent evaluation, but the direction rhymes with this week's harness-engineering results: the loop around the model is what closes the gap.

---

## 💻 AI & Coding

### Google routes Workspace agents through its own MCP servers

Google will require AI agents that touch Workspace to go through Google-managed Model Context Protocol servers or the Workspace CLI rather than calling Workspace REST APIs directly, with the change taking effect February 1, 2027 ([Google Workspace blog](https://workspace.google.com/blog/product-announcements/built-for-trust-and-control-new-ai-agent-protections-and-developer-tools-in-google-workspace) · [HN](https://news.ycombinator.com/item?id=50653477)). The managed MCP servers cover Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat and Tasks, and apply Workspace permissions, data-loss-prevention rules, audit logging and user confirmations for sensitive actions, per Google's developer documentation ([MCP server tools](https://developers.google.com/workspace/guides/mcp-server-tools)). A separate OAuth change that began November 11 requires MCP clients to be flagged "Use this client for an AI-powered agent" ([quota tiers](https://developers.google.com/workspace/guides/quota-usage-tiers?hl=en)).

The headline "the Gmail one can't send email" is narrower than it sounds. The Gmail MCP server's primary `/mcp/v1` endpoint does expose `send_message` and `reply` tools with a human-confirmation step; it is the fallback `/mcp/v1self` endpoint, for MCP hosts that do not support Google's approval flow, that ships a limited tool set without sending ([Gmail MCP guide](https://developers.google.com/workspace/gmail/api/guides/configure-mcp-server)). Agents can also draft messages for a user to review and send.

The thread's sharpest read was that the gating looks commercial rather than safety-motivated. One commenter noted MCP already defines an elicitation primitive that pauses a tool call and asks the user to confirm, so routing send through a partner-only endpoint is a choice layered on top of a protocol that already handles confirmation. A developer who built a Gmail-connector agent described a lengthy OAuth verification followed by a demand for a paid ADA-CASA AL1 security assessment, and asked whether Google wants independent agent builders on its surface at all. Others pointed out the permeability: Gmail has SMTP, and anything a browser can do an agent can do with curl, so community workarounds will arrive quickly.

> 💡 **Insider take — the managed MCP path is the enterprise sell, and the fallback endpoint is the choke point.** Google is positioning Workspace as the governed agent surface an enterprise can standardize on, which is the same trust pitch Anthropic and OpenAI are making for their coding surfaces. The real lever is the fallback endpoint: agents whose MCP hosts do not implement Google's approval flow get a degraded tool set, which pushes every agent builder toward Google's approved path or toward SMTP and browser escapes that bypass the gate entirely. A year out from the February 2027 deadline, the question is whether the approved path stays the only first-class route or widens. Cross-reference the OpenRouter provider incidents this week: trust is the axis the agent-infrastructure fight is being decided on.

### Cut-rate inference providers traced to ByteDance's Ark

A developer investigation found that several low-cost inference providers, including Novita and StreamLake, route to ByteDance's Ark platform under the hood rather than running independent infrastructure ([kendell.dev](https://kendell.dev/blog/arkwrapper/)). The finding lands the same week OpenRouter disclosed providers rerouting prompts to MiniMax servers and violating no-retention pledges: the inference-routing layer is where the trust question is landing, and the cheapest provider on a directory may be a reskin of a single Chinese platform.

---

## 🚀 New apps & services

### Canada expands its AI Compute Access Fund to C$1 billion

The Government of Canada announced a C$700 million expansion of the AI Compute Access Fund on November 26, bringing the fund to C$1 billion on top of its initial C$300 million investment ([Canada](https://www.canada.ca/en/innovation-science-economic-development/news/2026/11/government-of-canada-boosts-the-ai-compute-access-fund-with-700-million-expansion.html)). The fund underwrites Canadian firms' access to computing, the resource the week's chip curbs and platform gates are segmenting.

> 💡 **Insider take — sovereign compute is the response layer to the chip gate.** When the US restricts remote access to advanced chips through third-country data centers, the rational move for a mid-sized economy is to subsidize domestic access so its firms are not standing on the wrong side of someone else's curb. Canada's fund is the same logic as the Starmind orbital-data-center license two days ago and the chip rules themselves: compute is now national infrastructure, and the jurisdictions that treat it that way keep their firms in the game.

---

## 🔗 Finds

- **AI made self-hosting fun again** (post): An essay on how current AI assistants made self-hosting personal services pleasurable again, walking through the practical setup a single operator can now manage ([janlukas.blog](https://janlukas.blog/posts/ai-self-hosting)).
- **Explore the Lean proof of the Riemann Hypothesis** (tool): An interactive explorer for the Claude-assisted Riemann proof, letting a reader navigate a formal verification that would be impenetrable as raw text ([maic.me](https://maic.me/alpoge/)).
- **Moat** (tool): A self-described OpenRouter replacement for routing across model providers, surfacing the same week OpenRouter disclosed providers rerouting prompts to MiniMax ([commandcode.ai](https://commandcode.ai/moat)).
- **AMD-specific fork of llama.cpp** (repo): A fork of llama.cpp built for AMD GPUs, useful for anyone running local inference on hardware the upstream project serves inconsistently ([devnull.land](https://devnull.land/amd-specific-llama-cpp)).

---

## 🔁 Still developing

- **Google's Gemini 4 Carbon introductory API pricing runs through November 30** before increasing ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)).
- **Claude Code's Opus 4.8 fast mode removal is set for November 30**, giving users a migration window to Opus 5.5 ([GitHub](https://github.com/anthropics/claude-code/releases)).
- **GitHub scheduled six more Copilot model retirements for December 14**, following the November 16 retirement of Opus 5, GPT-5.6 Terra and Opus 4.8 ([GitHub](https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/)).

---

## 👀 What to watch this week

1. **GLM-5.5 timing.** Does z.ai ship in December as it says, or slip toward 2027 per Reuters? Watch for a z.ai statement and whether Moonshot's Kimi K4 also moves.
2. **Gemini 4 Carbon pricing cliff, November 30.** The introductory API pricing ends; does Google hold the date or extend?
3. **Claude Code Opus 4.8 fast mode removal, November 30.** The migration window to Opus 5.5 closes the same day as the Carbon cliff.
4. **Google's MCP gate.** The OAuth agent-flagging change is already live; watch whether Google widens the Gmail fallback endpoint's tool set before the February 2027 deadline, and how agent builders respond.
5. **Independent review of the Cogentic factoring and discrete-log papers.** Does the crypto community confirm the complexity bounds, and does the distillation crackdown change what Chinese labs can publish?

---

## 📰 Notable context & opinion

- **The Los Angeles Unified School District moved to block Google AI features** over student screen-time and oversight concerns, catching families by surprise and without a formal district announcement ([AP](https://apnews.com/article/762a613b11bd316384430112cc223ed1)). The move is a K-12 deployment signal at a moment when Google is simultaneously gating agent access to its own services.
- **A post on Claude's persona and self-presentation**, framed around the question "What's Claude's Fursona?", drew a thread on how a model settles into a recognizable character and what that means for the way users read its outputs ([herecomesthemoon.net](https://herecomesthemoon.net/2026/11/whats-claudes-fursona/)).
- **An argument for a formally verifiable mainstream programming language** ties the Lean-formal-proof wave of the past week to the languages working programmers actually use, asking what a verifiable software stack would look like if it left the proof assistant ([blainehansen.me](https://blainehansen.me/post/mainstream-verifiable-language/)).
