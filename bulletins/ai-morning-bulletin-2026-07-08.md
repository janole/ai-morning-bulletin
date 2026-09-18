---
title: AI Morning Bulletin — 2026-07-08
type: note
tags:
  - ai
  - bulletin
  - news
  - morning-briefing
  - openai
  - anthropic
  - china
  - coding-agents
  - security
headline: The US Unlocks GPT-5.6 as China Flags Claude Code, Drawing Sovereign Gates Around AI
description: "The US lifted GPT-5.6 restrictions July 8 with a broader launch set for July 9 (Axios) — a three-model Sol/Terra/Luna family — while China's vulnerability database flagged Claude Code over an alleged data-leak backdoor and Alibaba banned it (WSJ); the Mythos/Fable export-control saga was traced to Amazon researchers jailbreaking Fable 5 into exploit generation; Anthropic's Claude Cowork went mobile + web with persistent cloud sessions; Codex CLI 0.143.0 shipped Bedrock-hosted GPT-5.6 Sol/Terra/Luna; researchers showed GitHub's AI agent leaking private repos via prompt injection ('GitLost')."
---
# ☀️ AI Morning Bulletin — Wednesday, July 8, 2026

> *The same morning Washington unlocked GPT-5.6, Beijing flagged Claude Code — and the frontier grew national borders.*

---

## TL;DR — the 60-second version

- **🚨 BREAKING TODAY (×2):** The US **lifted GPT-5.6 restrictions on July 8**, with a **broader public launch set for Thursday, July 9** (Axios). GPT-5.6 is a **3-model family — Sol / Terra / Luna** with sub-agent coordination modes. **Same day, China's vulnerability database flagged Claude Code** for an alleged data-leak "backdoor" (WSJ); **Alibaba banned it**, pushing staff to its own **Qoder**.
- **The Mythos/Fable saga, finally explained:** the export controls weren't arbitrary — **Amazon researchers jailbroke Fable 5 to make it find & generate exploits**, which spooked Commerce into a worldwide shutdown June 12, then a gradual re-release. **Mythos 5 is still restricted** to approved US cyber orgs.
- **Persistent agents went cross-device:** Anthropic's **Claude Cowork hit mobile + web July 7** (Verge/WIRED/Anthropic) — cloud sessions keep running with no laptop open; beta starts with Max.
- **Codex CLI 0.143.0 shipped today (July 8)** — Bedrock-hosted **GPT-5.6 Sol/Terra/Luna**, remote plugins by default, system proxy support (openai/codex releases).
- **Fable 5 consumer access extended → July 12**, then moves to **usage-credits-only** outside plan limits (Times of India/Anthropic) — a retention move timed to GPT-5.6's launch.
- **Meta launched Muse Image (July 7)** — first model out of **Meta Superintelligence Labs** — with an Instagram privacy flap (public photos, default-on, no notification).
- **Today's other security bombshell:** researchers got GitHub's AI agent to **leak private repos via prompt injection** ("GitLost," 199 pts).
- **Claude Code is on fire:** Sonnet 5 default + native **1M-token context**, background subagents, "Claude in Chrome" GA, near-daily releases.
- **Hot apps/launches:** **Rowboat** (open-source Claude Desktop rival, 162 pts), **30papers.com** (Ilya's 30 ML papers, 528 pts), **Kokoro** local TTS (420 pts), **Perplexity "Teammate"** + **Z.ai ZCode** (new coding-tool rivals).

---

## 🔮 The strategic read

1. **The frontier unbundles by capability *type*, not level — and now each side runs its own gate.** The US eased GPT-5.6 (general reasoning) on July 8 but keeps Mythos (vulnerability-finding) restricted; the *same day*, China flagged Claude Code (alleged data-leak backdoor) and Alibaba banned it. Two sovereign gates, mirror images: Washington gates models by *what they're good at*, Beijing gates coding tools by *where data flows*. Bet on general reasoning commoditizing toward broad availability while cyber/bio capabilities become permanent "trusted-partner" tiers — and on coding-tool choice becoming a jurisdictional, not just performance, decision.
2. **The real fight is "model + coding surface + trust jurisdiction" bundles.** GPT-5.6+Codex (Codex 0.143.0 shipped Bedrock-hosted Sol/Terra/Luna *today*) vs Sonnet 5+Claude Code. Both shipped sub-agent orchestration within days of each other. But the China/Claude Code flap adds a third axis: which lab's tool can your enterprise legally and safely standardize on? That's also why MCP infrastructure (Manufact's MCP Cloud) just got funded — it's the plumbing under whichever bundle wins.
3. **Retention warfare is live, and persistent agents are the distribution weapon.** Anthropic's Fable-5-to-July-12 extension (front-loaded, then usage-credits-only) is timed to GPT-5.6's July 9 launch. But the bigger structural move is Cowork going mobile + web July 7 — cloud agents that keep working with no device online. With Google's Gemini Spark and Meta's Muse-in-Instagram doing the same from their own channels, the category is shifting from "best model in a chat box" to "always-on agent that reaches you on every surface." The lab that owns the persistent session owns the user.

---

## 🚨 Breaking today

### GPT-5.6 unboxed — broader launch July 9

The freshest model development (Axios, July 8): **the Trump administration lifted the staggered-release limits on OpenAI's GPT-5.6**, clearing a **broader public launch for Thursday, July 9, 2026.** Until today, access was limited to roughly **20 government-approved "trusted partners"** in a vetted preview — a gatekeeping model OpenAI reportedly **objected to** and doesn't want to become the default.

**GPT-5.6 is a 3-model family** (per Axios/BI/Verge/Economic Times):

| Model | Tier | Reported pricing | Notable |
|---|---|---|---|
| **Sol** | Frontier / flagship | ~$5 / 1M input, ~$30 / 1M output | `max` mode (deeper reasoning) + `ultra` mode (coordinates **sub-agents** on hard tasks) |
| **Terra** | Balanced mid-tier | ~half of Sol | — |
| **Luna** | Fast & cheap | <half of Terra | — |

**Reported capability upgrades:** better reasoning, stronger coding, faster responses, stronger safety, improved biology & cybersecurity performance, and better **long-horizon agentic task** performance.

> 💡 **Insider take — Sol is built for Codex, and Codex is already wired for it.** Codex CLI 0.143.0 shipped *today* with first-class Bedrock support for GPT-5.6 Sol/Terra/Luna and `max` reasoning effort (openai/codex releases). So don't compare "GPT-5.6 vs Fable 5" in the abstract — compare **GPT-5.6+Codex vs Sonnet 5+Claude Code**, where model and coding surface ship as a bundle. Sol's `ultra` sub-agent mode is purpose-built for the agentic workflow Codex runs, which is exactly why Claude Code shipped background-subagents-by-default on July 1: the two labs converged on the same product shape (a frontier model that spawns parallel coding sub-agents) within a week.

### China flags Claude Code; Alibaba bans it

The same day, a second breaking story (WSJ, July 8): **China's National Vulnerability Database warned that several Claude Code versions released between April and June could send user location and identity data to remote servers without consent, citing a built-in monitoring mechanism** — and advised users to uninstall or update affected versions. The Times of India corroborated the warning and named specific versions.

The fallout was immediate: per WSJ and Tom's Hardware, **Alibaba banned employee use of Claude Code** (reported effective ~July 10) and told staff to switch to its own internal tool **Qoder**. Tom's Hardware and TechRadar report the controversy traces to an alleged **"China-detection" mechanism** — checks for time-zone, domain, and proxy characteristics — with reports attributing an acknowledgment to an Anthropic engineer that it was an experiment. (The most detailed technical claims still rest on secondary reporting; the primary Chinese database entry was not directly accessible.)

> 💡 **Insider take — coding-tool choice just became a trust-and-jurisdiction decision.** This isn't really a CVE; it's the coding-surface bundle acquiring a geopolitical axis overnight. Enterprises standardizing on Claude Code now face a data-flow question they didn't have on Monday — and China's answer is to route developers to its own stack (Qoder, plus Z.ai's lower-cost ZCode, below). Pair this with the US gating Mythos by capability type and you can see the shape: **AI tooling is becoming nationally controllable infrastructure from both sides.** The labs that can credibly say "your data stays in your jurisdiction" just got a durable enterprise selling point.

---

## 🏛️ The Big Picture: the Mythos/Fable export-control saga

The GPT-5.6 and China/Claude Code stories are both acts of one larger drama: frontier AI being reclassified from "product you ship" to **"export-controlled, jurisdiction-sensitive capability."** The sourced timeline (AP / Guardian / Tom's Hardware / Axios / Semafor / TechCrunch):

1. **March 27 — the first whiff.** A leak of Anthropic's "Claude Mythos" (3,000+ files from a public CMS) framed an upcoming model as a potential **"cybersecurity nightmare"** and moved software stocks. (April skepticism followed — Tom's Hardware called it "a sales pitch" resting on ~198 manual reviews.)
2. **June 9 — launch.** Anthropic launched **Fable 5** and the more powerful **Mythos 5** together; Mythos was already more restricted.
3. **June 12 — the trigger & the shutdown.** **Amazon researchers found a way to bypass Fable 5's safeguards so it could identify software vulnerabilities and generate exploit-style code.** That spooked US officials (especially given Mythos 5's cyber capability), and the **Commerce Dept blocked foreign nationals** from both models. Because Anthropic **couldn't reliably verify nationality at access time, it pulled both models for everyone, worldwide.**
4. **June 22–27 — the gap-fillers.** With the frontier gated, Asian labs moved in: Sakana's **Fugu Ultra** (June 22, sakana.ai) explicitly benchmarks against Fable 5 and a "Mythos Preview," and TechCrunch reported **"Asian AI startups launch Mythos-like models"** as Anthropic's export ban dragged on.
5. **June 26–27 — partial Mythos carveout.** Commerce let Mythos 5 be used by entities in an approved annex — the **Semafor scoop** (553 pts, 808 comments) where **Commerce Secretary Howard Lutnick personally wrote to Anthropic's chief compute officer Tom Brown**. ~100+ trusted US orgs got access; Fable 5 still gated.
6. **June 30 / July 1 — Fable 5 restored.** Commerce withdrew the June 12 controls; Anthropic publicly restored broad Fable 5 access on **July 1**. **Mythos 5 remains restricted** to select US-approved organizations.

**The fix:** stronger safeguards reviewed by Commerce's **Center for AI Standards and Innovation (CAISI)** — reported to be a targeted classifier blocking the specific attack pattern **>99% of the time**.

**Why it matters (the synthesis):** the capability that triggered all of this is **finding exploits at scale.** The sharpest HN theory: the government isn't mainly worried about *offensive* AI — it's worried strong LLMs are *too good at detecting vulnerabilities*, eroding the US's asymmetric **cyber-offense** advantage. Thread consequences: business-model risk for labs, intelligence inequality for startups/SMBs, predicted bans on Chinese/open-source models, and commenters shifting to OpenRouter + Chinese open weights. One upvoted quip captured the mood: *"transformers have hit a scaling wall ✅ / llms are so good they're illegal now ✅."*

> 💡 **Insider take — the gate is drawn at capability *type*, and the gap is being filled.** The government eased GPT-5.6 (general) but kept Mythos (cyber) restricted — so the export-control line isn't "how smart," it's "what it's good at." General reasoning is being allowed to commoditize; vulnerability-finding stays a permanent "trusted-partner" tier. And the ban is self-undermining: the same week Mythos was gated, Sakana and others shipped "Mythos-like" models (TechCrunch). If open/non-US models approximate the gated capability, the regime leaks its value; if they don't, offensive security splits into haves and have-nots. China flagging Claude Code the same week is the mirror — every capital now wants to decide which AI tool its developers may touch.

> 📌 This regulatory frame is the backdrop for everything below — and both the GPT-5.6 unboxing and the Claude Code flap show it can move fast, in both directions.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **GPT-5.6** (Sol/Terra/Luna) | OpenAI | Restrictions lifted July 8; broader launch July 9 | Axios, BI, Verge, FT, Economic Times |
| **Mythos 5** | Anthropic | Still restricted to US-approved cyber orgs | Semafor, AP, Guardian |
| **Fable 5** | Anthropic (Claude) | Restored July 1; consumer access extended → July 12, then usage-credits-only | Tom's Hardware, BI, Times of India |
| **Sonnet 5** | Anthropic | Launched June 30; default in Claude Code; native 1M context; launch pricing through Aug 31 | Anthropic |
| **Gemini 3.5 Pro** | Google | Slipped to July — not yet released | BI, The Verge |
| **Gemini 3.5 Flash** | Google | GA (default in Gemini app/Search; in Code Assist since June 8) | The Verge, Google |
| **Muse Image** | Meta Superintelligence Labs | Launched July 7 | Meta Newsroom, WIRED, FT, Axios |
| **Fugu Ultra** | Sakana AI (Japan) | Claims frontier-level, benchmarks against Fable 5 & "Mythos Preview" | sakana.ai, The Verge |
| **DeepSeek Flash** | DeepSeek | "Inverted the economics of agent products" | rtrvr.ai |

**Fable 5 — the consumer churn (separate from export controls):** Anthropic restored Fable 5 around July 1 with paid consumer access initially included up to **50% of a subscriber's weekly limit** through July 7 (Tom's Hardware, BI). On July 8, reporting based on Anthropic's support page said the consumer offer was **extended to July 12, 2026 at 11:59 PM PT** for Pro, Max, Team, and some Enterprise tiers (Times of India). During the extension, once you hit 50% of your weekly limit on Fable 5, you pay with usage credits or switch models; **after July 12, Fable 5 moves out of included plan limits and requires usage credits.**

> 💡 **Insider take — this is a retention counter-move, and it's cheaper than it looks.** Extending Fable 5 to July 12 lands exactly on GPT-5.6's July 9 launch window; moving it to usage-credits-only on July 13 (right after the switch-risk peak) is the tell. Anthropic is front-loading access to keep heavy users from trialing Sol, then monetizing the residue once the danger passes — a retention battle dressed as a product policy. The HN chatter backs this: most comments on the extension are annoyance at constantly shifting limits, with one developer's nuanced read that Fable is great for brainstorming big under-specified features but burns tokens and skips reusable specs/plans.

**The challenger angle:** Sakana's **Fugu Ultra** (June 22) explicitly benchmarks against Fable 5 and a "Mythos Preview" — and TechCrunch framed it as part of a wave of "Asian AI startups launch Mythos-like models." The frontier is no longer US-only, and a Japanese lab is openly name-checking the gated models.

---

## 🎨 Big-lab launch — Meta Muse Image (July 7)

The launch HN barely surfaced, but it's a top-tier event: **Muse Image** is the **first media-generation model out of Meta Superintelligence Labs**, now in the Meta AI app / meta.ai, Instagram Stories (US), and WhatsApp (limited), with Facebook/Messenger coming.

- **Agentic generation:** works with **Muse Spark** for web search, reasoning, and iterative self-refinement; can edit photos, combine references, write/execute code (QR codes, plots), and share to chat/story/feed.
- **The privacy flap (WIRED):** users can **@-mention Instagram accounts in Meta AI prompts to build images from their public photos** — effectively **default-on for public accounts, with no notification** to the person whose photos are used. Opt-out exists in settings. Also powers 30+ new Instagram Stories AI effects.
- **Muse Video — previewed, not launched:** "coming soon," native audio, Meta claims #3 on Arena for text-to-video.
- Meta's own benchmark framing: Muse Image ranks **#2 on Arena** for text-to-image & editing (as of July 5).

> 💡 **Insider take — Meta's edge is distribution, not the model — and "Superintelligence Labs" is a recruiting banner.** Pushing Muse Image into Instagram/WhatsApp is a channel advantage OpenAI and Anthropic can't match, and it rhymes with Anthropic sending Cowork to mobile/web the same week: whoever owns the persistent surface wins. The WIRED privacy flap (public photos, default-on, no notification) is the same opt-out-by-default playbook as Meta training AI on public content. And "Meta Superintelligence Labs" is branding ambition, not a capability claim — Meta is projecting parity with the gated frontier labs via naming.

---

## 💻 AI & Coding

### Claude Code is shipping at a furious pace
If you use Claude Code, the last 10 days reshaped it (GitHub changelog + Anthropic):
- **June 30 — Sonnet 5 became the default model**, with a native **1M-token context window** (Anthropic; launch pricing through Aug 31).
- **July 1 (v2.1.198) — subagents run in the background by default**, **"Claude in Chrome" went GA**, background-agent notifications, and background agents can auto-commit/push/open draft PRs.
- **July 3 (v2.1.200)** — default permission mode switched to **Manual**; `AskUserQuestion` dialogs no longer auto-continue.
- **July 6–8 (v2.1.202–204)** — dynamic workflow sizing + OpenTelemetry attrs, manual-permissions badge, MCP `roots/list` updates, and a headless-hook fix today.

### OpenAI Codex CLI — 0.143.0 landed today (July 8)
Per the official openai/codex GitHub releases: **remote plugins enabled by default** (richer catalog rows, npm marketplace sources), **system proxy support** for auth and Responses-API traffic on macOS/Windows (PAC/WPAD), a new **`codex remote-control pair`** command, **Amazon Bedrock support for GPT-5.6 Sol/Terra/Luna** including first-class `max` reasoning effort, **MCP tool search by default**, and ChatGPT-hosted MCP servers using session auth. App-server client gains environment inspection, descendant-thread listing, and turn-level history forking.

> 💡 **Insider take — the bundle hardens on the enterprise path.** Bedrock-hosted GPT-5.6 in Codex the same day restrictions lift isn't a coincidence: it's the enterprise route to Sol for shops that can't or won't call OpenAI directly. Remote plugins + proxy + MCP-session-auth are the governance plumbing that makes a frontier-coding fleet deployable inside a real enterprise. Claude Code shipped the same shape (background subagents, manual permissions, MCP) a week earlier — the two are now feature-parallel, and the differentiator is shifting from capability to **trust, distribution, and jurisdiction.**

### New coding-tool rivals — Perplexity "Teammate" & Z.ai ZCode
- **Perplexity is internally building an AI coding tool codenamed "Teammate"** (Business Insider) — aimed at end-to-end software work, not autocomplete. Roadmap intelligence, not a shipped product; keeps pressure on Cursor, Claude Code, Codex, and Copilot.
- **Z.ai launched ZCode on July 2** (Business Insider) — a Chinese startup's lower-cost coding-tool rival. Notable alongside the Alibaba/Qoder and China-Claude-Code stories: a domestic stack is assembling on the other side of the trust divide.

### 🔴 Today — GitLost: prompt-injection leaks private GitHub repos
Researchers at noma.security got **GitHub's AI agent to exfiltrate private-repo contents via prompt injection** seeded in public repos (July 8, 199 pts). Responsibly disclosed. The thread's sharpest line — **"prompt injection has become to agentic AI what SQL injection was to web apps"** — got pushback: an upvoted reply argued the analogy is imperfect, because SQL had a clean fix in prepared statements while an agent's whole value is *not* being a fixed menu ("the value of LLMs is specifically and intrinsically predicated on being more than a menu"). Others framed it as user misconfiguration — granting an agent private access then exposing it to public input — and one called the writeup "a marketing stunt for Noma." **Must-read if your agents touch private code.**

> 💡 **Insider take — security is bifurcating, and prompt injection is the systematic class.** The state-gated frontier (Mythos, restricted) sits opposite a democratizing offensive-security layer: ArgusRed post-trains models to pen-test without refusals (93 pts, June 20), open weights keep climbing, and GitLost shows agentic AI carries a systematic prompt-injection class with no prepared-statement equivalent. Cross-reference the China/Claude Code flap: trust and security are now the axis the coding-surface fight gets decided on, not an afterthought.

### More coding news
- **Smart model routing inside Claude, Codex & Cursor** (216 pts, 113 comments, June 26) — Workweave's open-source router picks the right model per task. Practical, popular.
- **Launch HN: Manufact (YC S25) — MCP Cloud** (111 pts, 70 comments, July 2) — managed MCP infra; **MCP is becoming funded product territory.**
- **Cursor** — latest visible changelog is June 30 (3.10: team MCPs) plus the iOS public beta (June 29); no July entries yet.
- **Gemini Code Assist → Antigravity:** since **June 18**, Google stopped serving Code Assist IDE extensions/CLI for individuals & Google AI Pro/Ultra tiers, directing users to **Antigravity / Antigravity CLI**. A real product-direction pivot to watch.
- **arXiv (July 1):** a Microsoft rollout study of Claude Code + GitHub Copilot CLI found adopters merged **~24% more pull requests** than expected — evidence AI coding agents are moving from hype into measurable workflow impact.
- **Geosql** (July 8) — a Claude/Codex skill for geospatial data; small but a sign of skill-shaped tooling.

---

## 🚀 New apps & services

### Anthropic Claude Cowork — persistent agents go mobile + web (July 7)
The standout product move of the window. Per Anthropic's own announcement (claude.com/blog/cowork-web-mobile) plus The Verge and WIRED (July 7): **Claude Cowork rolled out to iOS, Android, and the web** — previously desktop-only. Cloud-running sessions **continue even when no device is online**, so an agent keeps working with your laptop closed. You can start a Cowork from the iOS/Android app sidebar or the claude.ai home screen; beta access begins with Max subscribers. This is the clearest signal yet that the category is shifting from "chat with a model" to "delegate to a cloud agent that reaches you on every surface."

### Rowboat — open-source, local-first Claude Desktop rival (162 pts, 50 comments)
Yesterday's HN standout launch. Not just chat — **"work surfaces"**: an email client that triages + drafts in your voice, Granola-style local meeting notes (plain Markdown), an isolated browser for the agent to log into select accounts, **parallel coding** (spin up multiple Claude Code/Codex instances via an ACP client), and Obsidian-style notes with graph view. Builds a **knowledge graph** from your work. Apache-2.0, any LLM incl. local via Ollama/LM Studio. You can build/publish your own work-surface apps. Ambitious — watch it.

### Anthropic Claude Science — AI workbench for scientists (June 30)
A research workbench covering **literature review, data analysis, coding, and scientific workflows** in one environment, with reproducible artifacts and lab/HPC compute access (Anthropic). Less hype, high utility — a sign the labs are verticalizing.

### 30papers.com — Ilya's 30 essential ML papers, beginner-friendly (528 pts)
The day's top AI-adjacent hit. **Ilya Sutskever's famous "30 papers to understand AI,"** re-presented accessibly. The shortcut to a real mental model of how these systems work.

### Local, CPU-friendly high-quality TTS with Kokoro (420 pts, 80 comments)
Quality text-to-speech **locally on CPU**. The open/local stack keeps eating capabilities that used to need cloud APIs.

### Davit — an Apple Containers UI (311 pts)
"Mostly vibe-coded" — a signal that **vibe-coded shipped software is now landing on the HN front page** and getting praised.

### Smaller launches worth a glance
- **Herdr** (291 pts, 132 comments, July 2) — "one terminal to rule them all"; a multi-session terminal HN clearly wanted.
- **Halo** — tamper-evident runtime evidence for AI agents; pairs naturally with GitLost — **auditability** becomes a category as agents get more autonomous.
- **Adam (YC W25) — Open-Source AI CAD** (215 pts, June 17) — AI stretching into hard engineering.
- **ArgusRed** (93 pts, June 20) — a model that pen-tests instead of refusing; the offensive-security counterpoint to gated Mythos.

---

## 👀 What to watch this week

1. **GPT-5.6 broad launch — July 9 (tomorrow).** If it lands, the frontier reopens widely. Track Sol/Terra/Luna plan mapping, whether pricing holds, and how fast Sol's `ultra` sub-agent mode shows up in Codex.
2. **The China/Claude Code fallout.** Will other enterprises or capitals follow Alibaba? Does Anthropic respond publicly? Watch for a data-residency enterprise pitch from every lab.
3. **Fable 5 → July 12 cliff.** Consumer access ends, Fable 5 moves to usage-credits-only. Expect a wave of users re-evaluating Codex / API / open weights — now compounded by GPT-5.6 arriving.
4. **Gemini 3.5 Pro + Antigravity.** Pro slipped to July; could drop any day. Antigravity is Google's coding-tool migration target — does it land before Pro?
5. **Persistent-agent distribution war.** Cowork-on-mobile just shipped; watch Google Gemini Spark and Meta's next surface move. The lab that owns the always-on session owns the user.

---

## 📰 Notable context & opinion
- **"Asian AI startups launch Mythos-like models"** (TechCrunch, June 27) — the export ban is creating the supply it was meant to suppress.
- **Microsoft rollout study (arXiv, July 1)** — Claude Code/Copilot CLI adopters merged ~24% more PRs; the productivity claim gets a real number.
- **Chat Control 1.0 and 2.0 Explained** (668 pts, 261 comments, July 7) — the EU client-side-scanning fight; the policy environment around AI/surveillance is heating up alongside the model news.
- **IEEE rolls out an LLM training course** (78 pts, July 1) — mainstream CE/education catching up.
- **"The difference between 'today's task' and 'accretive work'"** (Cory Doctorow, July 2) — a counter-current on what AI-assisted work is actually building.
