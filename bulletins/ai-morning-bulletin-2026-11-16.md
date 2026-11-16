---
title: "AI Morning Bulletin — 2026-11-16"
headline: Qwen4-Max Lands as Nvidia Braces for Earnings
teaser: >-
  The day's model launch met the week's governance crisis, as Alibaba's newest flagship
  arrived to a guarded reception while the chip supplier powering the closed labs prepared
  to face investors without the CEO who built it. A cloud outage's real-world cost rounded
  out a morning shaped by turnover at both the model and the infrastructure layers.
description: >-
  Qwen4-Max launches, scoring below GPT-6.1 Sol; Bessent urges an outside Nvidia CEO;
  GitHub Copilot retires Opus 5, GPT-5.6 Terra and Opus 4.8.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["qwen", "nvidia", "open-weights", "coding-agents", "regulation"]
coverage:
  - id: qwen-4-next-week
    line: Alibaba's Qwen4-Max reached wide availability with a 1-million-token context, scoring 43 on the Artificial Analysis intelligence index at an average cost of 3.27 dollars per task.
    url: https://qwen.ai/blog?id=qwen4-max
    status: escalating
  - id: nvidia-jensen-huang-board-investigation
    line: Reuters reported Jensen Huang discussed a possible comeback as Treasury Secretary Bessent called for an outside Nvidia CEO, with the company's first quarterly earnings under interim CEO Colette Kress scheduled for November 17.
    url: https://ca.finance.yahoo.com/news/jensen-huang-discusses-comeback-nvidia-192628314.html
    status: escalating
  - id: github-copilot-opus-gpt56-retirement
    line: GitHub's official changelog confirmed the retirement of Claude Opus 5, GPT-5.6 Terra and Claude Opus 4.8 from Copilot on November 16, naming Opus 5.5, GPT-6.1 Sol and GPT-6.1 Luna as replacements and scheduling six more retirements for December 14.
    url: https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/
    status: escalating
  - id: microsoft-365-outage-ai-dependency
    line: A chlorine dosing system malfunction at Phantasialand in Germany injured 15 guests after the safety alert email failed to arrive during the Microsoft 365 outage.
    url: https://www1.wdr.de/nrw/rheinland/rhein-erft-kreis/technischer-defekt-chlor-phantasialand-100.html
    status: escalating
  - id: vercel-model-half-life
    line: Vercel's AI Gateway Production Index found more than half of October's language-model requests went to models less than 60 days old, estimating a six-week model half-life.
    url: https://vercel.com/blog/ai-gateway-production-index-november-2026
    status: new
  - id: deepseek-api-app-features
    line: DeepSeek's API update brought web search with citations, file and image input, URL reading and standalone speech tools to its deepseek-flash model.
    url: https://api-docs.deepseek.com/updates/?release=deepseek-coder
    status: new
  - id: ama-ai-liability-rules
    line: The American Medical Association called for legislation to clarify liability when clinical AI causes harm, proposing protections for physicians using tools as intended.
    url: https://www.axios.com/2026/11/13/doctors-ai-mistakes-liability-shield
    status: new
  - id: steve-blank-nvidia-essay
    line: Steve Blank argued Nvidia's biggest threat is customers becoming competitors as custom silicon and agent-built abstraction layers make CUDA less relevant.
    url: https://steveblank.com/2026/11/15/whats-next-for-nvidia/
    status: new
  - id: anthropic-ipo-valuation-reset
    line: Axios reported Nvidia committed about 10 billion dollars to Anthropic's IPO placement, putting the lab's November 19 public debut in the shadow of its major supplier's national-security crisis.
    url: https://www.axios.com/2026/11/13/anthropic-ipo-nvidia-jensen-huang
    status: carryover
  - id: conductor-meta-acquisition
    line: Charlie Holtz announced Conductor is back in some form after the Meta acquisition, while users report migrating to T3Code and Herdr ahead of the November 20 cloud shutdown.
    url: https://www.conductor.build/announcement
    status: carryover
  - id: google-gemini-4-carbon
    line: Google's Gemini 4 Carbon introductory API pricing at 2 dollars per million input and 10 dollars per million output runs through November 30, with higher prices afterward.
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/
    status: carryover
  - id: claude-code-opus48-fast-mode-deprecation
    line: Claude Code deprecated Opus 4.8 fast mode with removal set for November 30, directing users to migrate to Opus 5.5.
    url: https://github.com/anthropics/claude-code/releases
    status: carryover
finds:
  - id: gavel-guided-code-review
    kind: repo
    title: gavel
    line: An open-source tool for guided code review with coding agents, where the agent builds a threaded tour through a local PR and the developer judges it in conversation, lightening the review burden for agent-written code.
    url: https://github.com/photostructure/gavel
  - id: db-branch-zfs
    kind: repo
    title: db-branch
    line: Database branches in seconds for AI agents and CI, built on ZFS, letting coding agents spin up isolated database states as cheaply as git branches.
    url: https://github.com/db-branch/db-branch
  - id: attest-agent-testing
    kind: tool
    title: Attest
    line: A framework for evaluating AI agent behavior against expected outcomes, testing what agents do once they run.
    url: https://attest-framework.github.io/
  - id: agency-nixos-agents
    kind: repo
    title: Agency
    line: A custom NixOS image for giving coding agents their own repeatable Linux box, installing in about five minutes with a dashboard, for developers running agent multiplexers like T3 Code.
    url: https://github.com/makors/agency
---
# ☀️ AI Morning Bulletin — Monday, 2026-11-16

> *The open-weights frontier shipped a new flagship the same morning the chip supplier underneath the closed labs braced for its first earnings test without the CEO who built it.*

---

## TL;DR — the 60-second version

- **Qwen4-Max reached wide availability** from Alibaba, scoring 43 on the Artificial Analysis intelligence index at an average cost of $3.27 per task, below GPT-6.1 Sol's 46 ([Qwen blog](https://qwen.ai/blog?id=qwen4-max)).
- **Treasury Secretary Scott Bessent called for an outside Nvidia CEO** and a "dramatic" leadership shake-up, while Reuters reported Jensen Huang discussed a possible comeback with confidants, and Nvidia faces its first quarterly earnings without him tomorrow ([Yahoo/Reuters](https://ca.finance.yahoo.com/news/jensen-huang-discusses-comeback-nvidia-192628314.html)).
- **GitHub Copilot retired Opus 5, GPT-5.6 Terra and Opus 4.8 today**, per the official changelog, naming Opus 5.5, GPT-6.1 Sol and GPT-6.1 Luna as replacements and scheduling six more model retirements for December 14 ([GitHub](https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/)).
- **The Microsoft 365 outage contributed to chlorine gas poisoning at a German theme park**, where a pool dosing system malfunctioned and a warning never reached staff, injuring 15 guests ([WDR](https://www1.wdr.de/nrw/rheinland/rhein-erft-kreis/technischer-defekt-chlor-phantasialand-100.html)).
- **Vercel's production index found AI models have a six-week half-life**, with more than half of October's language-model requests going to models less than 60 days old ([Vercel](https://vercel.com/blog/ai-gateway-production-index-november-2026)).
- **DeepSeek opened its app features to developers through its API**, adding web search with citations, file and image input, URL reading and standalone speech tools to `deepseek-flash` ([DeepSeek](https://api-docs.deepseek.com/updates/?release=deepseek-coder)).
- **The American Medical Association called for AI liability legislation**, asking Congress to clarify who bears responsibility when clinical AI causes harm ([Axios](https://www.axios.com/2026/11/13/doctors-ai-mistakes-liability-shield)).
- **Steve Blank's "What's Next for Nvidia?" essay** argued the biggest threat is customers becoming competitors as CUDA loses relevance to custom silicon and agent-built abstraction layers ([Steve Blank](https://steveblank.com/2026/11/15/whats-next-for-nvidia/)).

---

## 🔮 The strategic read

1. **The open-weights frontier and the chip supplier that powers the closed labs are moving in opposite directions this week.** Qwen4-Max arrived from Alibaba the same morning Nvidia prepared to face the market without Jensen Huang, and the contrast is sharper than a model-versus-model comparison: Alibaba keeps shipping on schedule while the infrastructure underneath the closed labs is absorbed by a governance crisis that has drawn the Treasury Secretary into the CEO question. The HN thread's reception placed the new model below the closed-lab frontier, and the early returns suggest the distance is growing. The frontier is stratifying, with Alibaba and its peers competing on cost and sovereignty while the closed labs compete on raw intelligence.

2. **Model churn is now the operating reality, and the tooling is starting to admit it.** GitHub Copilot retired three models today and named six more for December 14, and Vercel's production index quantified the pattern: most production traffic now goes to models released in the last two months, and a typical model loses the bulk of its peak user base within weeks of peaking. Pinning a model in a production workflow is becoming a maintenance burden with an expiration date, and the Copilot changelog's named replacements are themselves likely to be retired within months. The durable asset is the harness around the model, which is why Claude Code, Codex and Antigravity compete on orchestration and verification rather than on which model they default to.

3. **Cloud dependency now has a physical harm surface.** The Microsoft 365 outage that disrupted Copilot this week also contributed to a chlorine gas incident at a German theme park, where a warning failed to arrive. The dependency chain that makes AI useful makes it a single point of failure with consequences beyond downtime, and it rhymes with the Lovable data exposure from yesterday: AI-adjacent systems are creating failure surfaces that nobody secured because nobody expected the dependency to fail.

---

## 🏛️ The Big Picture: Nvidia's crisis heads into earnings week

The Nvidia saga that began with a CEO's personal conduct has become a national-security story with a market test tomorrow. The latest arc:

- **November 9** — Fortune reported Alice Huang, a business executive linked to Jensen Huang, was suspected of being a Chinese spy.
- **November 12** — Jensen Huang resigned as Nvidia CEO; CFO Colette Kress was named interim CEO; Anthropic's roadshow claimed Mythos ported Claude from Nvidia to AMD GPUs in three days.
- **November 14** — The Atlantic named a state-security suspicion at the center of the CEO's downfall; Tom's Hardware linked the same relationship to 240,000 banned chips traced to China; a securities class-action was filed; two major investors urged the board to reinstate Jensen Huang.
- **November 15 (Sunday)** — Reuters, citing the Financial Times, reported Jensen Huang discussed a possible comeback with confidants ([Yahoo/Reuters](https://ca.finance.yahoo.com/news/jensen-huang-discusses-comeback-nvidia-192628314.html)); Treasury Secretary Scott Bessent called for an outside CEO and a "dramatic" leadership shake-up, seeking answers about chip diversion ([The Edge](https://theedgemalaysia.com/node/825868)); senators demanded preservation of government records ([TechCrunch](https://techcrunch.com/2026/11/12/democrats-launch-nvidia-investigation-write-scathing-letter-on-huangs-scheme-with-trump/)).
- **November 17 (tomorrow)** — Nvidia reports quarterly results with interim CEO Colette Kress leading the company ([Nvidia IR](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-CEO-Transition/)), the first market test of the crisis.

The arc has moved from personal conduct through governance, export control, national security and now into market structure. The comeback talk and Bessent's intervention are the weekend's new pressure: a CFO as interim CEO with a board investigation, a securities suit, Senate letters and a Treasury Secretary calling for an outsider is a structure that does not easily rewind. The earnings call tomorrow is the first public forum where the interim leadership faces investors directly.

> 💡 **Insider take — the earnings call is the crisis's first market test.** Nvidia's interim CEO Colette Kress will face investors who have watched the stock absorb a CEO departure, a national-security investigation and a securities lawsuit in one week. The questions will be about the CEO search timeline, whether the investigation extends to export-control compliance, and whether the Anthropic IPO, with Nvidia's $10 billion commitment, proceeds on November 19 with the supplier's governance unresolved. Cross-reference the Anthropic IPO in 🔁 Still developing: the two events are four days apart, and the IPO is the first time the market prices the crisis into a lab's public valuation.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| Qwen4-Max | Alibaba (Qwen) | Launched; 43 on Artificial Analysis, avg $3.27/task | [Qwen](https://qwen.ai/blog?id=qwen4-max) |
| Opus 5 / GPT-5.6 Terra / Opus 4.8 | Anthropic / OpenAI | (carryover) Retired from GitHub Copilot today | [GitHub](https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/) |
| Gemini 4 Carbon | Google | (carryover) Intro pricing $2/M in, $10/M out through Nov 30 | [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) |
| Opus 4.8 fast mode | Anthropic | (carryover) Removal set for Nov 30, migrate to Opus 5.5 | [GitHub](https://github.com/anthropics/claude-code/releases) |

**Qwen4-Max lands below the closed-lab frontier.** Alibaba's Qwen4-Max reached wide availability with a 1-million-token context window and text, image and video input, reportedly priced at $1.50 per million input and $4.50 per million output ([Qwen blog](https://qwen.ai/blog?id=qwen4-max) · [HN](https://news.ycombinator.com/item?id=50513215)). A preview opened on November 11; today brings wider availability. On the Artificial Analysis intelligence index it scored 43, below GPT-6.1 Sol's 46 at medium reasoning and roughly matching Kimi 3.1, at an average cost of $3.27 per task ([Artificial Analysis](https://artificialanalysis.ai/models/qwen4-max)). The model offers four reasoning efforts (none, low, high, xhigh), and Alibaba confirmed smaller Qwen4 models with open weights are coming.

The HN thread's central question was whether the open-weights lag is widening. The sharpest summary was "a slightly weaker, cheaper Kimi." Another commenter noted Qwen 3.8's slowness hurt its standing in agent benchmarks where speed matters. A third pointed out the cost comparison may be unfair if Chinese models are benchmarked only at maximum reasoning while closed-lab models are not. A fourth raised that Artificial Analysis has altered its benchmark multiple times in recent weeks, questioning whether the methodology favors Anthropic's models.

> 💡 **Insider take — the open-weights value proposition has shifted to cost and sovereignty.** Qwen4-Max at 43 on Artificial Analysis does not close the gap with GPT-6.1 Sol at 46, and the thread's "slightly weaker, cheaper Kimi" framing is the honest read. The model ships with a 1-million-token context and costs a fraction of the closed-lab frontier per task, with open weights confirmed for the smaller variants. Cross-reference the Nvidia crisis in 🏛️: the chip supplier underneath the closed labs is in turmoil, and the open-weights camp ships on schedule. The buyer's calculation is shifting from "which model is smartest" to "which model can I run, afford, and trust in my jurisdiction."

---

## 💻 AI & Coding

### GitHub Copilot retires three models today

GitHub's official changelog confirmed the retirement of Claude Opus 5, GPT-5.6 Terra and Claude Opus 4.8 from Copilot experiences on November 16, covering Chat, inline edits, ask and agent modes, and code completions ([GitHub](https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/)). Opus 4.8 carries an exception for individual subscribers on annual plans. The named replacements are Claude Opus 5.5 for Opus 5, and GPT-6.1 Sol or GPT-6.1 Luna for GPT-5.6 Terra, automatically enabled for Business and Enterprise customers under default model settings. GitHub also added Gemini 4 Hydrogen across its coding agent and CLI, and scheduled six more model retirements for December 14.

### Vercel: AI models have a six-week half-life

Vercel's November AI Gateway Production Index found that more than half of language-model requests in October went to models less than 60 days old, with a median of 61 days between new versions in each model family ([Vercel](https://vercel.com/blog/ai-gateway-production-index-november-2026)). A typical model peaks within a month of launch, and four weeks after that peak, three-quarters of the teams that used it at peak have moved on. About half of teams processing at least 10 million tokens monthly changed their most-used model from September to October, with four in five switchers moving to a newer release and six in ten switching labs.

> 💡 **Insider take — the Copilot retirement and the Vercel data are the same story.** GitHub retiring three models today and naming six more for December is the supply side of the six-week half-life Vercel measured on the demand side. Pinning a model in a production workflow now carries an expiration date, and the named replacements are themselves likely to be retired within months. The durable asset is the harness, which is why Claude Code, Codex and Antigravity compete on orchestration and verification rather than on which model they default to.

### DeepSeek opens app features through its API

DeepSeek's November 13 API update brought several consumer-app features to developers using `deepseek-flash` across its Messages, Responses and Chat Completions APIs ([DeepSeek](https://api-docs.deepseek.com/updates/?release=deepseek-coder)). The additions include web search with citations and a deep-thinking search mode, file input for PDFs and Office documents with rich-layout parsing, URL reading from user messages, model safety checks, and standalone Search, Fetch, OCR, ASR and TTS APIs. Search and Fetch are priced at $0.75 per 1,000 successful requests each.

---

## 🔗 Finds

- **gavel** (repo): An open-source tool for guided code review with coding agents, where the agent builds a threaded tour through a local PR and the developer judges it in conversation, lightening the review burden for agent-written code ([GitHub](https://github.com/photostructure/gavel)).
- **db-branch** (repo): Database branches in seconds for AI agents and CI, built on ZFS, letting coding agents spin up isolated database states as cheaply as git branches ([GitHub](https://github.com/db-branch/db-branch)).
- **Attest** (tool): A framework for evaluating AI agent behavior against expected outcomes, testing what agents do once they run ([Attest](https://attest-framework.github.io/)).
- **Agency** (repo): A custom NixOS image for giving coding agents their own repeatable Linux box, installing in about five minutes with a dashboard, for developers running agent multiplexers like T3 Code ([GitHub](https://github.com/makors/agency)).

---

## 🔁 Still developing

- **Anthropic's IPO targets a November 19 first trading day**, with Nvidia committed to about $10 billion of the placement; whether the supplier's national-security crisis affects reception is the open question ([Axios](https://www.axios.com/2026/11/13/anthropic-ipo-nvidia-jensen-huang)).
- **Meta's Conductor cloud service goes read-only ahead of the November 20 full shutdown**, after Charlie Holtz said Conductor is back in some form; users report migrating to T3Code and Herdr ([conductor.build](https://www.conductor.build/announcement)).
- **Google's Gemini 4 Carbon introductory API pricing** at $2 per million input and $10 per million output runs through November 30 ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)).
- **Claude Code's Opus 4.8 fast mode removal is set for November 30**, giving users a migration window to Opus 5.5 ([GitHub](https://github.com/anthropics/claude-code/releases)).

---

## 👀 What to watch this week

1. **Nvidia's earnings call on November 17 (tomorrow).** The first quarterly results under interim CEO Colette Kress; does the board comment on the CEO search, the investigation's scope, or export-control compliance?
2. **Anthropic's IPO pricing on November 19.** The first trading day with Nvidia committed to $10 billion of the placement; does the supplier's crisis affect reception, and does the roadshow's Mythos-to-AMD porting claim draw scrutiny?
3. **Conductor's cloud shutdown on November 20.** Users report migrating to T3Code and Herdr; does Conductor's post-acquisition form arrive before the deadline?
4. **The smaller Qwen4 open-weights models.** Alibaba confirmed open weights for the smaller Qwen4 variants are coming; do they land before the Qwen4-Max preview window closes?
5. **The December 14 Copilot model retirements.** GitHub named six more models for retirement; which ones, and do the replacements hold?

---

## 📰 Notable context & opinion

- **Steve Blank: "What's Next for Nvidia?"** — the Silicon Valley veteran's essay argues Nvidia's biggest threat is customers becoming competitors, as the biggest GPU buyers work with Broadcom on custom silicon and agents let them build their own abstraction layers, making CUDA less relevant ([Steve Blank](https://steveblank.com/2026/11/15/whats-next-for-nvidia/) · [HN](https://news.ycombinator.com/item?id=50512235)). The HN thread's sharpest line: "CUDA is becoming less relevant, and the rate at which that is happening is about to go parabolic."
- **The Microsoft 365 outage's physical-harm consequence** — a chlorine dosing system malfunctioned at Phantasialand in Germany, and the safety alert email never arrived because of the outage, injuring 15 guests with 4 taken to hospital ([WDR](https://www1.wdr.de/nrw/rheinland/rhein-erft-kreis/technischer-defekt-chlor-phantasialand-100.html) · [HN](https://news.ycombinator.com/item?id=50509411)). The HN thread's consensus was that relying on cloud email for safety alerts is a design failure, but the outage was the enabling factor.

> 💡 **Insider take — the outage's harm surface extends beyond downtime.** A pool dosing system and a cloud email alert should never have been a single dependency chain, and the HN thread is right that the design failed before the outage did. But the Microsoft 365 outage was the enabling factor, and it is the same dependency chain that took down Copilot and AI connectors. The lesson for AI-adjacent infrastructure is that cloud dependencies need fail-safe defaults when the consequence of a missed alert is physical harm.

- **The American Medical Association called for AI liability legislation** — Axios reported the AMA is asking Congress to clarify who bears responsibility when clinical AI causes harm, proposing liability protections for physicians using tools as intended and disclosure requirements for AI vendors ([Axios](https://www.axios.com/2026/11/13/doctors-ai-mistakes-liability-shield)). The policy move sits alongside last week's frontier-AI safety lawsuit and Australia's push for an AI safety regulator.
