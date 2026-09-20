---
title: AI Morning Bulletin — 2026-08-03
type: note
tags:
  - ai
  - bulletin
  - news
  - morning-briefing
  - open-weights
  - openai
  - math
  - coding-agents
  - financing
headline: "Qwen Takes Open Weights to the Frontier's Flagship Tier"
description: "Alibaba's Qwen3.8-Max launched and will release the first Max-class open weights next week (Qwen blog), escalating the open-weights civil war to the flagship tier; FT reported Amazon completed its full $50B OpenAI investment for roughly a 5% stake with AWS-exclusive frontier distribution and 2 GW of Trainium; an internal OpenAI reasoning model's weekend math claims drew academic pushback even as Fields Medalist Jacob Tsimerman joined OpenAI for AI safety (The Atlantic, WSJ); and FT reported DeepMind disbanded its AlphaFold team to pivot resources toward Gemini."
---
# ☀️ AI Morning Bulletin — Monday, August 3, 2026

> *"…the first time we will open-source the weights of a Qwen-Max-class model."*
>
> — Qwen, [launch post](https://qwen.ai/blog?id=qwen3.8)

---

## TL;DR — the 60-second version

- **Qwen officially released Qwen3.8-Max** — its most capable model to date — and will publish the **first open weights for a Max-class model next week**, escalating the open-weights civil war from the cheap tier to the frontier's flagship tier ([Qwen](https://qwen.ai/blog?id=qwen3.8)).
- **Amazon completed its full $50B investment in OpenAI**, ending with roughly a 5% stake; the deal locks OpenAI's frontier distribution to AWS and 2 GW of Trainium compute (per [FT](https://www.ft.com/content/8ae9e6e4-a53c-44da-8e7d-c9d81f0df4b9)).
- **An OpenAI math-claims cluster dominated the weekend's HN conversation** — a tweet that an internal model (reporting has labeled it "Astra") solved open problems, Gary Marcus's "vastly oversold" verdict, and academic pushback — even as Fields Medalist Jacob Tsimerman joined OpenAI for AI safety ([The Atlantic](https://www.theatlantic.com/technology/2026/07/jacob-tsimerman-math-fields-medal-openai/688120/)).
- **DeepMind disbanded its standalone AlphaFold team**, reassigning researchers to Gemini or Isomorphic Labs as Google consolidates science behind its flagship (per [FT](https://www.ft.com/content/61b2953d-ee0d-45de-af6e-a9c1cf524b33)).
- **Karpathy's "Pelican" drew the day's biggest HN thread** — the animation/SVG spatial-reasoning benchmark — and the sharpest read was that it has *saturated*, so the frontier needs a harder test ([HN](https://news.ycombinator.com/item?id=49140998)).
- **Gemini Spark integrated with Chrome and went global** — Google's persistent-agent rival to Claude Cowork can now run "web errands" on logged-in accounts, escalating the always-on-agent war ([Google](https://blog.google/innovation-and-ai/products/gemini-app/gemini-spark-updates-july-2026/)).
- **Weave raised $13.5M to "kill tokenmaxxing"** — measuring whether AI-coding token burn is actually producing better software, the measurement gap the coding-surface fight has been missing (per [Business Insider](https://www.businessinsider.com/weave-funding-tokenmaxxing-startup-y-combinator-ai-coding-spend-developers-2026-7)).
- **The Ohio State Fair will ban AI from its 2027 poster contest** after an AI-generated entry won and drew public backlash — the cultural pushback arriving as an explicit rule ([Ohio State Fair](https://www.ohiostatefair.com/p/get-involved/arts/poster-contest)).
- **On the coding surface, MCP's stable spec landed (July 28) and Codex CLI hit 0.146.0** (named sessions, agent plugins), while Claude Opus 5 became the default Opus in both Claude Code and GitHub Copilot ([Codex releases](https://github.com/openai/codex/releases/latest)).

---

## 🔮 The strategic read

1. **The open-weights frontier is climbing the capability ladder — from the cheap tier to the flagship, and across modalities.** All month these bulletins tracked the open-weights civil war as a workhorse-tier text story (DeepSeek, Kimi, Qwen3.6-27B pressing the floor; Anthropic the lone restrict-side holdout). This weekend the same frontier reached two new rungs at once: in text/coding, Qwen3.8-Max — the first *Max-class* (flagship-tier) Chinese model to go open-weight, weights promised "next week" — and in video, MiniMax's H3 open weights (carried since Friday) are still not on Hugging Face. The tell is the same as July: the closed frontier sets the quality bar, and an open Chinese release arrives to commoditize it within days — but the open side is no longer just the cheap seat; it's the flagship. Cross-reference yesterday's Seedance/MiniMax video moment: the open floor is rising on every axis at once.

2. **AI's research-level outputs are outrunning the field's ability to verify them — and the labs are hiring their own auditors.** The weekend's biggest HN meta-conversation was the OpenAI math cluster: a tweet that an internal model solved open problems, Gary Marcus's "vastly oversold" verdict, a counter-paper the thread itself flagged as a crank's, and broad skepticism about "AI firms overstating capabilities." The verified facts are narrower — OpenAI's May unit-distance disproof (externally vetted) and Fields Medalist Jacob Tsimerman joining OpenAI for safety — but the pattern is the story: when a model produces a research-level proof, *verification* becomes the bottleneck, not generation. And the labs' answer is to absorb the verifiers: Tsimerman is moving inside OpenAI. Cross-reference yesterday's EU AI Act transparency going live and the carried "eval is a release surface" thesis — "show your work" is migrating from an analyst's demand into both the rulebooks and the hiring pipeline.

3. **Capital and capability are consolidating at the top into flagships, even as the open floor rises beneath them.** Amazon's $50B OpenAI investment closing (AWS-exclusive frontier distribution, 2 GW of Trainium) and DeepMind disbanding the AlphaFold team to pivot behind Gemini are the same bet from two giants: pour capital and talent into one general-purpose flagship plus its cloud/distribution rail, and dissolve the specialized skunkworks. That is the *opposite* bet from the open-weights frontier's unbundling — and the squeeze is on the middle: dedicated science teams and mid-tier labs get absorbed into the flagship push or commoditized by the open floor. Cross-reference the Qwen open-weights lead: the top consolidates into a few capital-heavy flagships on proprietary rails, while a Chinese-open flagship erodes the floor from below. The middle is where the casualties are.

---

## 🚨 Breaking today

### Qwen3.8-Max — Qwen opens a Max-class model

The day's freshest model drop is also the sharpest escalation of the month's open-weights war. Alibaba's Qwen officially released **Qwen3.8-Max** — billed as "the most capable model in the Qwen family to date" — on August 3, and its launch post says this "marks the first time we will open-source the weights of a Qwen-Max-class model," with **the open weights due "next week"** ([Qwen](https://qwen.ai/blog?id=qwen3.8) · [HN](https://news.ycombinator.com/item?id=49150470)). A "Max-Preview" had been available on Alibaba's Token Plan, Qoder, and QoderWork since July 19; today's post drops the "Preview."

The model is positioned for **"coding and cowork"** with a `reasoning_effort` knob (xhigh default / medium / low) to trade reasoning depth against cost. The thread's practical signal: **Qwen3.6-27B is widely treated as the best local model** — one commenter said it was what made him cancel his Claude subscription in April — and the thread expects a Qwen3.8-27B open-weight next week too (community-sourced; not yet on Qwen's official page). Simon Willison had already used the preview to draw his "pelican" and written about being "afraid of Chinese models" on July 20.

> 💡 **Insider take — the open frontier just reached the flagship tier, and it lands in a coding surface.** Until now the open-weights civil war was a cheap-seat story: DeepSeek, Kimi, and Qwen3.6-27B pressured the *floor*, while the flagship stayed closed. A Max-class Qwen going open-weight changes the frame — the open side now has a frontier coding/cowork model you can run yourself, which is exactly the capability Anthropic and OpenAI bundle into Claude Code and Codex. Cross-reference yesterday's MiniMax H3 (open video, still pending): the open frontier is climbing on every modality. And the deeper read is geopolitical: adopting a Chinese open-weight model for coding inside a Western enterprise is the same trust-and-jurisdiction question the July 8 China/Claude-Code flap raised in reverse — the open floor rises, but the data-flow question doesn't disappear.

---

## 🏛️ The Big Picture: the frontier consolidates faster than it can be verified

Two things happened this weekend that, together, frame where the frontier is: its outputs are now research-level (and loudly contested), and its capital and talent are being poured into a shrinking set of flagships on proprietary rails.

**The math moment, and its verification problem.** The weekend's densest HN cluster sat at the intersection of AI and pure mathematics:

1. **The verified result.** OpenAI's documented math breakthrough is a **May 20 post** saying an internal general-purpose reasoning model **disproved a longstanding conjecture in discrete geometry (the planar unit-distance problem)**, with the proof checked by external mathematicians including Tim Gowers, Noga Alon, and Tsimerman ([OpenAI](https://openai.com/index/model-disproves-discrete-geometry-conjecture/)).
2. **The hype and the walkback pattern.** A tweet that "an internal OpenAI Astra model solved 10 major open math and CS problems" ([tweet](https://twitter.com/polynoamial/status/2083467194663571701) · [HN](https://news.ycombinator.com/item?id=49143688)) and Gary Marcus's "OpenAI's amazing — but vastly oversold — new model Astra" ([Gary Marcus](https://garymarcus.substack.com/p/openais-amazing-but-vastly-oversold)) framed the weekend. A philarchive paper claiming "OpenAI's claimed disproof of Connes' Rigidity Conjecture is invalid" ([pdf](https://philarchive.org/archive/NIEWTCv17)) was itself flagged by the thread as a crank's work — its author has also "published a proof of the Riemann Hypothesis" — and an OpenAI-affiliated mathematician publicly refuted it (per the thread). The honest status: **"Astra" is not an official OpenAI model name** (OpenAI calls it "an internal model"; "Astra" is a reporting/community label, and risks confusion with Google DeepMind's Project Astra), and no primary OpenAI source confirms a Connes disproof — math references still treat the conjecture as open.
3. **The recruiting move.** The most sourced strand is human, not model: Fields Medalist **Jacob Tsimerman** (awarded July 23) is joining OpenAI to work on **AI safety**, telling The Atlantic math is entering a "turbulent period" and that being inside a lab would let him understand "the whole picture" of how systems are trained ([The Atlantic](https://www.theatlantic.com/technology/2026/07/jacob-tsimerman-math-fields-medal-openai/688120/) · [WSJ](https://www.wsj.com/tech/ai/openai-jacob-tsimerman-fields-medal-ai-safety-391d0f79)).

The thread's sharpest sentiment wasn't the claims but the demand underneath them: release the logs and prompts — "show your work is trivial if you use AI to solve a problem" — and the unease that "result dumps cheapen mathematics." When the capability to *generate* a research-level proof outruns the field's capacity to *verify* it, verification becomes the bottleneck.

> 💡 **Insider take — the labs are hiring their own auditors, and "show your work" is becoming infrastructure.** Tsimerman moving inside OpenAI is the tell: when AI produces results only a handful of people can check, the verifier becomes scarce, and the natural move is to absorb the verifier into the lab. That rhymes with the policy arc carried all week — the EU AI Act's transparency obligations went live yesterday, and the "Pacing the Frontier" petition's ask was governance tools, not a pause. The demand converging from mathematicians, regulators, and skeptics is the same: not "is it smart," but "can we see the work." Verification, not generation, is the new frontier constraint — and it's where both the hires and the rulebooks are landing.

### The other axis: capital and the flagship pivot

The same window, two consolidation moves:

- **Amazon closed its $50B OpenAI investment.** FT reported (~August 1) that Amazon has completed the full **$50bn** commitment for roughly a **5% stake**, going ahead with the second $35bn tranche that was originally tied to milestones or an IPO ([FT](https://www.ft.com/content/8ae9e6e4-a53c-44da-8e7d-c9d81f0df4b9)). Per the February 27 deal terms, that buys AWS status as the **exclusive third-party cloud distribution provider for OpenAI Frontier**, **2 gigawatts** of Trainium capacity through AWS, and a co-developed "Stateful Runtime Environment" for Bedrock ([OpenAI](https://openai.com/index/amazon-partnership/)).

- **DeepMind disbanded the AlphaFold team.** FT reported (~July 29) that Google DeepMind broke up the standalone AlphaFold team, reassigning most researchers to **Gemini** or **Isomorphic Labs**, with roughly a quarter leaving and high-profile departures including **John Jumper** and **Jonas Adler** ([FT](https://www.ft.com/content/61b2953d-ee0d-45de-af6e-a9c1cf524b33) · [unusualwhales](https://unusualwhales.com/news/deepmind-disbands-alphafold-team-gemini-pivot)). The honest read is reorganization, not retreat: AlphaFold's breakthrough became a platform capability, the biology/therapeutics path increasingly lives at **Isomorphic Labs**, and DeepMind is emphasizing general-purpose Gemini as the engine for "AI for science."

> 💡 **Insider take — two giants, one bet: pour everything into a flagship on a proprietary rail.** Amazon's close and DeepMind's pivot are the same wager from different directions — concentrate capital and talent behind a single general-purpose flagship plus the cloud/distribution rail it runs on, and dissolve the dedicated skunkworks. It is the *opposite* bet from the open-weights unbundling in the Qwen lead above, and it puts the squeeze on the middle: specialized science teams and mid-tier players either get absorbed into a flagship push or commoditized by the open floor. Cross-reference Disney's Copilot→Codex move from yesterday — distribution economics, not model access, is increasingly where the lock-in lives, and Amazon just bought the biggest distribution rail of all.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **Qwen3.8-Max** | Alibaba (Qwen) | Released Aug 3; first Max-class open weights "next week" | [Qwen](https://qwen.ai/blog?id=qwen3.8) |
| **Qwen3.6-27B** | Alibaba (Qwen) | Open-weight (Apr 22); widely cited as best local model | [Hugging Face](https://huggingface.co/Qwen/Qwen3.6-27B) |
| **"Astra" (internal)** | OpenAI | Math-claims cluster; not an official name; unverified | [OpenAI](https://openai.com/index/model-disproves-discrete-geometry-conjecture/) |
| **Opus 5** | Anthropic | Default Opus in Claude Code (Jul 24) + GitHub Copilot | [Claude Code](https://code.claude.com/docs/en/changelog) |
| **Gemini 3.6 Flash** | Google | Carryover (Jul 21); broader availability in July Gemini Drop | [Google](https://blog.google/products-and-platforms/products/gemini/gemini-drop-july-2026/) |
| **Gemini 2.5 Pro / 3 Flash** | Google | Deprecated (Jul 31) | [GitHub changelog](https://github.blog/changelog/2026-07-31-gemini-2-5-pro-and-gemini-3-flash-deprecated/) |
| **MiniMax H3** | MiniMax | Carryover — open weights still not on Hugging Face as of Aug 3 | [MiniMax](https://www.minimax.io/blog/minimax-h3) |
| **GPT-5.6 Luna / Terra** | OpenAI | Carryover — price cut 80%/20% (Jul 30) | [OpenAI](https://openai.com/index/gpt-5-6-frontier-intelligence-efficiency/) |

The model layer's freshest move is Qwen3.8-Max (above); otherwise the window is consolidation and lifecycle, not new flagship drops. DeepMind's AlphaFold→Gemini pivot is the strategic move; Google also deprecated the older Gemini 2.5 Pro and Gemini 3 Flash (Jul 31) as the 3.6 generation takes over. The "Astra" row is hedged on purpose — see the Big Picture. On the cyber-capability axis the carried Mythos gating always raises, **DepthFirst shipped Dfs-Large1**, a new cybersecurity-focused model (Jul 31, [DepthFirst](https://depthfirst.com/research/dfs-large-new-model-release)), and **AntGroup released Ling 3.0 Flash**, a new MoE model (Jul 29, [Ant Ling](https://twitter.com/AntLingAGI/status/2080351022028095681)).

---

## 💻 AI & Coding

### The protocol and the surface both moved

The freshest coding-infrastructure moves are protocol-level, not model-level. **MCP's stable spec landed July 28** — the stateless-core revision with a changed handshake/session model — and ecosystem tools were already racing to support it ([MCP releases](https://github.com/modelcontextprotocol/modelcontextprotocol/releases) · [RC explainer](https://blog.modelcontextprotocol.io/posts/2026-07-28-release-candidate/)). **OpenAI Codex CLI hit 0.146.0 on July 29**, adding named/pinned sessions, side-conversation switching, agent-plugin manifests, a WebSocket connection to remote Code Mode hosts, and standalone web search ([Codex releases](https://github.com/openai/codex/releases/latest)). And on the model-in-the-surface side, **Claude Opus 5 became the default Opus in Claude Code on July 24** and landed in GitHub Copilot the same day ([Claude Code changelog](https://code.claude.com/docs/en/changelog)) — the same Opus 5 the weekend's "pelican" and frog benchmark threads kept naming as the model that "frogmaxxed" and first one-shot a playable pinball game.

### Weave and the "tokenmaxxing" measurement gap

YC-backed **Weave** raised a **$13.5M Series A** (Standard Capital + YC) to measure whether AI-coding token spend is actually producing better software — "tokenmaxxing" being the practice of treating token burn as a proxy for productivity (per [Business Insider](https://www.businessinsider.com/weave-funding-tokenmaxxing-startup-y-combinator-ai-coding-spend-developers-2026-7)). BI reports ~20,000 engineers across 500+ companies (including Robinhood and PostHog) on the platform at $50/engineer/month.

> 💡 **Insider take — the coding-surface fight just got its measurement layer, and it arrives as the bill comes due.** "Tokenmaxxing" names the exact gap yesterday's bulletin flagged in the Disney/Copilot move: GitHub's June 1 switch to usage-based billing made token spend legible and painful, and the question shifted from "which model" to "what did we get per dollar." Weave is the analytics for that question — and it's arriving as Cursor ($4B ARR) and the natives win budget on preference. Cross-reference the carried router thesis: as the model commoditizes and the orchestrator accrues, the next thing to measure is whether the orchestration is worth the tokens. The tooling to answer that is now funded product territory.

### More coding

- **MicroCodex** — a reimplementation of OpenAI/codex in C++ shipping as a sub-1 MB binary ([GitHub](https://github.com/paoloanzn/microcodex)); the "build the agent in a tiny binary" niche keeps filling.
- **Boris Cherny on getting Claude Code to rewrite the Claude app** — an Anthropic-internal anecdote from the Claude Code lead that doubles as a stress-test of the tool on its own product ([Daring Fireball](https://daringfireball.net/linked/2026/08/02/cherny-claude-swift)).

---

## 🚀 New apps & services

### Gemini Spark goes into Chrome — the persistent-agent war escalates to the browser

The standout product move of the window is Google pushing **Gemini Spark** — its 24/7 persistent-agent rival to Claude Cowork — directly into **Chrome**, where it can run "web errands" using your logged-in accounts and saved passwords with permission, rolling out in the US, with Spark access expanding to Google AI Pro users in 160+ countries ([Google](https://blog.google/innovation-and-ai/products/gemini-app/gemini-spark-updates-july-2026/)). The July Gemini Drop also took Spark global and added app connectors ([Google](https://blog.google/products-and-platforms/products/gemini/gemini-drop-july-2026/)).

> 💡 **Insider take — the always-on-agent fight is now fought inside the browser, and Google has the home court.** Anthropic's Cowork went mobile/web; Meta's wedge is the messaging graph; Google's is the browser the world already logs into. Putting Spark inside Chrome — with access to your saved passwords — is the most aggressive surface grab yet, because it turns the agent's "web errands" into something that rides your existing sessions rather than starting fresh. Cross-reference the carried persistent-agent thread: the lab that owns the surface the user already lives in owns the user, and Google just claimed the one surface with the widest reach.

### Smaller launches

- **Mu — Tools for Agents** ([GitHub](https://github.com/micro/mu)) — Micro's agent tooling; the "tools for agents" category keeps getting open-source entries.
- **Trail — signed OpenTelemetry spans for AI agents** ([GitHub](https://github.com/varmax2511/trail)) — tamper-evident observability for agents; pairs with the auditability theme the carried Halo/GitLost items opened.
- **OpenTalking — a privately deployable real-time AI avatar** ([GitHub](https://github.com/datascale-ai/opentalking)); the on-device realtime-avatar niche keeps filling.

---

## 🔁 Still developing

- **Open-weights civil war** (carryover) — escalated this run to the flagship tier by Qwen3.8-Max (above); Anthropic remains the lone major-lab restrict-side holdout; no formal US restriction published.
- **MiniMax H3 open weights** (carryover) — still not landed on Hugging Face as of Aug 3; yesterday's "within 24 hours" thread expectation has not materialized.
- **OpenAI/Hugging Face + Anthropic cyber-eval saga** (carryover) — no new primary fact; new *framing* only, via Ars Technica ("will Anthropic be held to account?") and Wired ("a messy new legal frontier") — commentary, not new incidents.
- **EU AI Act enforcement** (carryover) — Article 50 transparency and full GPAI enforcement went live August 2; watch for the first action.
- **White House review-framework deadline** (carryover) — the ~August 1 voluntary-framework deadline for "covered frontier models" arrived; watch for a public framework.
- **"Pacing the Frontier" petition / AI Kill Switch Act / Open Secure AI Alliance** (carryover) — no movement; the EU/US rulebooks activating are the closest thing to the petition's ask, as transparency/review not a pause.
- **DeepSeek fundraise / Gemini 3.5 Pro slip / Anthropic-ban ruling (Judge Lin) / Kimi K3** (carryover) — no new primary facts this cycle.

---

## 👀 What to watch this week

1. **Qwen3.8-Max open weights.** Officially "next week." When they drop, watch the local-run benchmarks against Qwen3.6-27B and whether a frontier open coding model shifts enterprise "which surface" decisions.
2. **MiniMax H3 open weights.** Still pending; the longer the gap between "in the coming days" and an actual Hugging Face repo, the more the open-video moment slips. Watch the consumer-GPU claims when it lands.
3. **EU AI Act first enforcement signal.** Transparency and GPAI enforcement are live; watch for any action against a non-signatory and whether an open-weight release (Qwen or MiniMax) is treated as having a "provider" to enforce against.
4. **OpenAI's math claims vs verification.** Whether OpenAI publishes the logs/prompts the thread demanded ("show your work") for the internal model's math results — and whether the Connes/"Astra" claims get a primary source or fade as community framing.
5. **The persistent-agent surface war.** Gemini Spark is now in Chrome; watch whether Anthropic opens Cowork further and whether Meta's personal-agent pitch gets a shipping product. The browser, the messaging graph, and the cloud session are the three rails.

---

## 📰 Notable context & opinion

- **Karpathy's "Pelican" and the "frog with a Habsburg jaw"** — the weekend's two highest-signal benchmark conversations were both about SVG/animation spatial reasoning, and both concluded the *frontier saturated the old benchmark*. The pelican thread's sharpest read: "a good pelican indicated an unusually capable model. Now it's saturated and uninteresting" — and a new benchmark should "have awful performance to start and a lot of headroom." The frog thread ranked the field by feel — Opus 5 > Kimi K3 > Grok 4.5, with Fable 5 and Gemini 3.6 Flash in the mix ([Karpathy tweet](https://twitter.com/karpathy/status/2083749667410727319) · [HN](https://news.ycombinator.com/item?id=49140998); [frog benchmark](https://frogs.vaguespac.es/) · [HN](https://news.ycombinator.com/item?id=49147622)). The takeaway: when a benchmark saturates, it stops measuring capability and starts measuring training-to-the-benchmark — the pelican's own warning.
- **"Developers are attached to tools because tools encode trust"** (Stack Overflow Blog) — a sharp essay on why tool stickiness is a trust phenomenon, not a feature checklist; directly undergirds the coding-surface fight (Disney/Copilot, Cursor's rise) these bulletins have tracked ([Stack Overflow Blog](https://stackoverflow.blog/2026/07/29/developers-are-attached-to-tools-because-tools-encode-trust/)).
- **"Distilling DeepSeek into GPT-OSS doesn't transfer censorship"** — research showing distillation doesn't carry the source model's refusals, with an open try-it page; relevant to the open-weights civil war's "what gets inherited" question ([CTGT](https://www.ctgt.ai/research/distillation-censorship-transfer) · [HN](https://news.ycombinator.com/item?id=49113599)).
- **"OpenAI Lost Its AI Crown — and the Fight to Win It Back"** (WSJ) — the strategic-position frame on OpenAI's competitive standing, landing alongside the Amazon close and the math cluster ([WSJ](https://www.wsj.com/tech/ai/how-openai-lost-its-ai-crownand-the-fight-to-win-it-back-7d069695)).
- **OpenAI's super PAC reportedly funding an AI-generated news site** attacking industry critics — a small but pointed item on AI-and-politics, as the labs' lobbying posture hardens ([Model Republic](https://www.modelrepublic.org/articles/the-reporters-at-this-news-site-are-ai-bots.-openai%E2%80%99s-super-pac-appears-to-be-using-it-to-advance-its-political-agenda)).