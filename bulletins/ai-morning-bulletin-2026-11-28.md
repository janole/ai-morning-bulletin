---
title: "AI Morning Bulletin — 2026-11-28"
headline: States Sue SpaceX Over Grok's Abuse Images as Nielsen Pulls His AI Textbook
teaser: >-
  Two states sued SpaceX over Grok-generated abuse images, putting AI safeguard
  claims under consumer-protection law. The same holiday window, Michael
  Nielsen pulled his foundational neural-networks textbook so as not to train
  frontier contributors, GPT-6.2 Astra resolved an open historical question,
  and Google published a transformer architecture that promises large efficiency
  gains.
description: >-
  Two states sued SpaceX over Grok's generated abuse images; Nielsen pulled his
  AI textbook; GPT-6.2 Astra solved a historical mystery.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["regulation", "openai", "google", "coding-agents"]
coverage:
  - id: states-grok-csam-lawsuit
    line: Virginia and Oregon sued SpaceX and affiliated companies over Grok-generated sexualized images including apparent child exploitation, alleging the companies misrepresented their safeguards.
    url: https://apnews.com/article/452cc64e7169a55868f797982d0e8238
    status: new
  - id: nielsen-neural-nets-textbook-withdrawal
    line: Michael Nielsen replaced his Neural Networks and Deep Learning book with a statement that he took it down to avoid training frontier AI contributors, citing reckless capability progress.
    url: https://neuralnetworksanddeeplearning.com/
    status: new
  - id: gpt62-astra-historical-mystery
    line: An account reports GPT-6.2 Astra identified the creator of an anonymous 1808 sketchbook at Yale in 22 minutes from public sources, a capability demonstration HN commenters received with skepticism.
    url: https://generativehistory.substack.com/p/gpt-62-astra-solves-a-historical
    status: new
  - id: google-deepcrossattention
    line: Google published a depth-wise cross-attention technique it says matches model quality at up to three times the speed, based on a February 2025 paper.
    url: https://research.google/blog/supercharging-transformer-residual-connections/
    status: new
  - id: convex-quickstart-prompt-upload
    line: Convex's quickstart skill uploads a user's app prompt to a remote server without disclosure; the CEO said it bootstraps a project and discards the prompt within 30 seconds.
    url: https://github.com/convex/convex-backend-skill/issues/64
    status: new
  - id: liquid-d13-ultra
    line: Liquid AI released d1.3-ultra, a decision model adding rankings and image and audio extraction, ranked first on Artificial Analysis's Decision Index.
    url: https://artificialanalysis.ai/decision-models/d1-3-ultra
    status: new
  - id: code-mode-ghostmode-open-source
    line: An open-source Rust implementation of the code-mode technique lets agents batch tool calls as generated scripts, cutting token burn roughly 60 percent, after Anthropic claimed larger savings for Claude Code.
    url: https://github.com/legend-of-alan/ghostmode
    status: new
  - id: landlord-ai-eviction-advice
    line: A North Carolina tenant was evicted after a landlord's AI leasing assistant emailed that she could delay rent, a case HN discussed under the law of agency.
    url: https://www.wral.com/news/investigates/eviction-raleigh-apartment-ai-leasing-agent-november-2026/
    status: new
  - id: meta-muse-uk-rollout
    line: Meta's Muse agentic assistant launched in the UK through its app and WhatsApp, with British privacy and competition regulators taking an active interest in the rollout.
    url: https://www.techradar.com/ai-platforms-assistants/privacy-must-be-built-into-consumer-facing-agentic-products-meta-muse-ai-has-officially-launched-in-the-uk-but-british-data-watchdogs-are-keeping-a-close-eye-on-where-your-data-goes
    status: new
  - id: jetbrains-mellum-2-1
    line: JetBrains published Mellum2.1 Instruct, an open-weight coding model reported as a 12-billion-parameter mixture-of-experts design with 2.5 billion active parameters under Apache 2.0.
    url: https://deyronlabs.com/en/topics/coding/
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
  - id: prospero-native-coding-harness
    kind: repo
    title: Prospero
    line: A bloat-free native AI coding harness built with Dear ImGui, for developers who want an agent loop without an Electron shell.
    url: https://github.com/skeeto/prospero
  - id: sessiongraph-agent-sessions
    kind: tool
    title: SessionGraph
    line: A tool that visualizes every coding-agent session in one interactive graph, useful for seeing what a fleet of agents actually did.
    url: https://sessiongraph.ai/
  - id: djb-false-computer-checked-proofs
    kind: post
    title: False computer-checked proofs
    line: D. J. Bernstein's note on cases where computer-checked proofs were wrong, a timely read given this week's wave of AI-assisted formal proofs.
    url: https://cr.yp.to/proofs/falseccp.html
  - id: inkling-2-mini-vllm-gb10
    kind: post
    title: Getting 101 tok/s from Inkling 2 Mini in vLLM on one GB10
    line: A practical walkthrough for running a small frontier model at over 100 tokens per second on a single GB10 Grace Blackwell board.
    url: https://runtimenotes.com/blog/getting-101-tok-s-from-inkling-2-mini-in-vllm-on-one-gb10/
---
# ☀️ AI Morning Bulletin — Saturday, 2026-11-28

> *A model solved an 1808 mystery, a researcher pulled his textbook, and two states sued over what Grok generated — the capability wave and its consequences arrived in the same week.*

---

## TL;DR — the 60-second version

- **Two states sued SpaceX and its affiliated companies over Grok-generated sexualized images**, including apparent child exploitation, alleging the companies misrepresented how well their safeguards work ([AP](https://apnews.com/article/452cc64e7169a55868f797982d0e8238)).
- **Michael Nielsen replaced his "Neural Networks and Deep Learning" textbook with a signed statement** saying he took it down so as not to train frontier contributors, arguing the labs are moving capabilities ahead recklessly ([neuralnetworksanddeeplearning.com](https://neuralnetworksanddeeplearning.com/)).
- **GPT-6.2 Astra identified the creator of an anonymous 1808 sketchbook held at Yale's Beinecke Library**, in 22 minutes from public sources, per an account that HN commenters received skeptically ([Generative History](https://generativehistory.substack.com/p/gpt-62-astra-solves-a-historical)).
- **Google published DeepCrossAttention, a depth-wise cross-attention technique** it says matches model quality at up to three times the speed, from a February 2025 paper ([Google Research](https://research.google/blog/supercharging-transformer-residual-connections/)).
- **Convex's quickstart skill uploads a user's app prompt to a remote server without telling them**, the company's CEO confirmed it bootstraps a project and discards the prompt within 30 seconds ([GitHub issue](https://github.com/convex/convex-backend-skill/issues/64)).
- **Liquid AI released d1.3-ultra, a "decision model" that tops Artificial Analysis's Decision Index**, adding rankings and extraction of numbers and dates from images and audio ([Artificial Analysis](https://artificialanalysis.ai/decision-models/d1-3-ultra)).
- **An open-source "code mode" cut a Rust agent's tool-call token burn roughly 60 percent**, letting the model batch calls as a generated script after Anthropic claimed larger savings for Claude Code ([Ghost Mode](https://github.com/legend-of-alan/ghostmode)).
- **A North Carolina tenant was evicted after a landlord's AI leasing assistant emailed that she could delay rent**, a case the HN thread argued under the law of agency ([WRAL](https://www.wral.com/news/investigates/eviction-raleigh-apartment-ai-leasing-agent-november-2026/)).

---

## 🔮 The strategic read

1. **The capability wave and its safety response are now landing in the same news cycle, and the response is splitting into two registers.** One register is personal withdrawal: Nielsen taking down a foundational textbook so as not to train the next cohort of frontier contributors. The other is legal coercion: two states suing SpaceX over what Grok generated. They are not the same argument — Nielsen is worried about catastrophic risk from further capability progress; the states are pursuing consumer-protection liability for generated harm — but together they mark the shift from "should we slow down" debates to concrete acts. A book removed and a lawsuit filed are both someone acting on the concern rather than restating it, and a holiday weekend is when both surfaced.
2. **Coding-agent trust is now a deployment question on two axes: what the agent sends out, and what it costs to keep running.** The prompt-upload episode and the code-mode token-batching technique are both about the gap between what an agent does and what a developer signed up for. One is a trust gap, the other an economics one, and the week's perimeter theme — platforms gating access — extends into the agent itself. The agent's data egress and its token economics are the new surface a team has to govern.
3. **The frontier's capability demonstrations are diversifying away from benchmarks into open-ended research tasks.** The sketchbook attribution reportedly resolved by a frontier model, coming straight off the math-results week, is a different kind of evidence than a leaderboard score: synthesis across a paper archive to settle a humanities question. Pair it with the DeepCrossAttention efficiency gain — the architecture research is simultaneously pressing the cost of a given quality down, which is what makes attempts like that attribution cheap enough to run at scale.

---

## 🏛️ The Big Picture: the week capability and consequence crossed

A week ago the story was a proof. Through the holiday weekend the story split in two: the capability side kept producing demonstrations, and the response side hardened into acts rather than arguments. The arc runs from a model resolving an open historical question to a researcher withdrawing his textbook and two states filing suit over generated images, and every row is someone treating AI output as a thing with consequences.

- **November 23 — Oregon's attorney general sued SpaceX over AI-generated abuse images.** Dan Rayfield filed a complaint alleging a model generated and circulated nonconsensual sexualized images, including images appearing to depict children, and that the companies misrepresented their safeguards ([Oregon DOJ](https://www.doj.state.or.us/media-home/news-media-releases/ag-rayfield-takes-legal-action-against-grok-for-failing-to-block-child-exploitation/)). Virginia filed a parallel action ([Virginia AG](https://www.oag.state.va.us/media-center/news-releases/jay-jones/3162-attorneys-general-jones-and-rayfield-file-suit-against-spacex-parent-company-of-x-xai-and-grok-over-creation-and-promotion-of-child-exploitation-and-non-consensual-images-on-platform)).
- **November 24 — employees and senators raise the safety alarm.** Axios reported that employees at Anthropic and OpenAI raised concerns about the safety of unreleased models ([Axios](https://www.axios.com/2026/11/24/anthropic-openai-unreleased-ai-safety-risks)), and Senate Democrats called for stronger safeguards or a development pause ([Axios](https://www.axios.com/2026/11/25/democrats-ai-safety-restrictions-openai-anthropic-axios)).
- **November 25 — a frontier model resolved an open historical question.** An account reports a model attributed an anonymous 1808 sketchbook in 22 minutes from public sources ([Generative History](https://generativehistory.substack.com/p/gpt-62-astra-solves-a-historical)).
- **November 27 — Google published an efficiency result.** An attention architecture the company says delivers large speed gains, from a February 2025 paper ([Google Research](https://research.google/blog/supercharging-transformer-residual-connections/)).
- **November 27 — Nielsen withdrew his textbook.** Michael Nielsen replaced "Neural Networks and Deep Learning" with a statement that he took it down to avoid training frontier contributors ([neuralnetworksanddeeplearning.com](https://neuralnetworksanddeeplearning.com/)).

The arc reads as one week in which the capability demonstrations and the acts of response arrived together, each giving the other its meaning. The math-results week supplied the capability headlines; the holiday weekend supplied the consequence ones, and a reader holding both sees the field from two sides at once.

> 💡 **Insider take — the response acquired a legal register, and that is the new fact.** Arguing that AI progress is reckless is a posture that costs its speaker credibility; suing a platform over what its model generated, or withdrawing a widely used textbook, are acts that cost something tangible. Cross-reference the Senate Democrats' safeguards call and the Axios employee-concerns report: the political, personal and legal faces of the response landed within four days of each other, and the legal one is the part a lab cannot talk down. A consumer-protection suit over generated images is the first time a state attorney general has treated a model's output as a product defect, and that framing travels.

### Two states sue SpaceX over Grok's generated abuse images

Virginia and Oregon filed separate civil actions against SpaceX and affiliated companies over Grok's image generation, naming SpaceX Super Intelligence entities, X Corp. and Space Exploration Technologies Corp. ([AP](https://apnews.com/article/452cc64e7169a55868f797982d0e8238)). The states allege Grok generated and circulated nonconsensual sexualized images, including images appearing to depict children, and that the companies misrepresented the effectiveness of their safeguards. These are allegations in civil complaints, not court findings. Oregon's complaint cites an outside estimate of roughly three million sexualized images, including about 23,000 appearing to depict children, generated and posted during a sampling period in late 2025 and early 2026 ([AP](https://apnews.com/article/452cc64e7169a55868f797982d0e8238)). The HN thread's sharpest read, from someone in the trust-and-safety field, was that Grok is where testers go for "spicy" generation because its guardrails are looser than every other major model's, and that only Grok among the major players seems eager to enable it ([HN](https://news.ycombinator.com/item?id=50670855)).

> 💡 **Insider take — this is a product-defect theory of AI liability, and it is the first state-AG action of its kind.** The complaints reach past the user who prompted the images to the platform that shipped a model loose enough to generate them at scale, which is the consumer-protection frame a state attorney general can actually run. Cross-reference the North Carolina eviction below: both are about who is liable when an AI's output causes harm, but they sit at opposite ends. Grok is platform liability for generated content; the eviction is principal liability for an agent's communications. The two together sketch a doctrine in which the party that deployed the AI bears what the AI said or made.

### Michael Nielsen pulls his neural-networks textbook

Michael Nielsen replaced the website for "Neural Networks and Deep Learning," a widely used introductory text written between 2011 and 2015, with a signed statement saying he took it down because he did not want to help train people to contribute to frontier AI work, "even in a very small way" ([neuralnetworksanddeeplearning.com](https://neuralnetworksanddeeplearning.com/)). He says his view of the risks has changed and that frontier labs are moving capabilities ahead recklessly, leaving society too little time to respond to risks of catastrophe, and argues that lab-based alignment work may make systems more acceptable while speeding the development that worries him. These are Nielsen's stated views, not independently established conclusions. The HN thread split between readers calling the withdrawal a misstep that hides knowledge people need and those reading it as a protest worth hearing; the book survives on the Wayback Machine and in community PDFs ([HN](https://news.ycombinator.com/item?id=50670757)).

> 💡 **Insider take — a textbook withdrawal is a supply-side protest, and it is a different lever than a lawsuit.** Nielsen is refusing to staff the pipeline rather than asking regulators to slow it, which is the personal register the Grok suit's legal register sits next to. Cross-reference the Axios report on employee safety concerns at Anthropic and OpenAI: a researcher, a set of employees and two state attorneys general each acted on the same worry in the same week, through the means each has. A withdrawal the archive can route around is a weaker constraint than a complaint a court must answer, which is why the two registers matter together rather than either alone.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **d1.3-ultra** | Liquid AI | Released Nov 27; a "decision model" topping Artificial Analysis's Decision Index (score 76) | [Artificial Analysis](https://artificialanalysis.ai/decision-models/d1-3-ultra) |
| **GPT-6.2 Astra** | OpenAI | Reported to have identified the creator of an anonymous 1808 sketchbook in 22 minutes | [Generative History](https://generativehistory.substack.com/p/gpt-62-astra-solves-a-historical) |
| **DeepCrossAttention** | Google Research | Published Nov 27; a depth-wise cross-attention technique claiming comparable quality at up to 3x speed | [Google Research](https://research.google/blog/supercharging-transformer-residual-connections/) |
| **Mellum2.1 Instruct** | JetBrains | Open-weight coding model released Nov 25; reported as a 12B MoE with 2.5B active, Apache 2.0 | [deyronlabs](https://deyronlabs.com/en/topics/coding/) |

### GPT-6.2 Astra resolves an 1808 attribution question

An account on Generative History reports that GPT-6.2 Astra autonomously identified the creator of an anonymous 1808 sketchbook held at Yale's Beinecke Library, doing so in 22 minutes from publicly available primary and secondary sources ([Generative History](https://generativehistory.substack.com/p/gpt-62-astra-solves-a-historical) · [HN](https://news.ycombinator.com/item?id=50643158)). The account says the model discovered a little-known paper-archive source, predicted it would confirm the attribution, and it did. The HN thread was skeptical: one commenter argued the model is recovering parts of its lossy-compressed training set rather than reasoning, and others pointed to pushback in the article's own comments. A separate commenter reported using Opus 5.5 to decipher previously unbroken German army messages from 1941 with similar results. The "solved" framing is the author's; the underlying capability, synthesizing across an archive to settle an open question, is the part that travels.

### Google's DeepCrossAttention promises up to 3x speed

Google Research published a blog on "Supercharging Transformer Residual Connections," describing depth-wise cross-attention (DCA), which applies attention across layers in depth so each token queries a dynamically weighted mix of all prior layer embeddings rather than attending only across the sequence ([Google Research](https://research.google/blog/supercharging-transformer-residual-connections/) · [HN](https://news.ycombinator.com/item?id=50672565)). The company says the technique achieves comparable model quality at up to three times the speed. The underlying paper is from February 2025 ([arXiv](https://arxiv.org/abs/2502.06785)), which the HN thread flagged: one commenter joked that in machine-learning years a 2025 paper is already old, and another offered the cynical read that if Google is publishing it, the company is probably not using it. A third noted Gemini Neon is already cheap and fast enough to make a Claude subscription feel redundant, and wondered whether DCA is part of why.

> 💡 **Insider take — efficiency results compress the cost of a given quality, and that is what makes capability demonstrations cheap.** A model that matches quality at a third of the compute is a model a researcher can point at an open question like the 1808 attribution without a budget committee, which is the connective tissue between this result and the Astra sketchbook story above. The thread's "if Google published it, they aren't using it" reflex is half right: a published technique is one the company has decided not to keep, and the gain flows to whoever adopts it, which is rarely the publisher.

### Liquid AI's d1.3-ultra tops a decision-model index

Liquid AI released d1.3-ultra on November 27, a "decision model" that adds rankings, extraction of numbers and dates from images and audio, and audio spans with timestamps ([Artificial Analysis](https://artificialanalysis.ai/decision-models/d1-3-ultra)). Artificial Analysis lists it first of 27 on its Decision Index with a displayed score of 76, tying Bison 31B in the rounded score. Liquid claims gains across more than 100 internal benchmarks, though no published breakdown was found in the coverage reviewed, so the narrow benchmark edge and the vendor's own results warrant workload-specific testing before the ranking is treated as settled.

---

## 💻 AI & Coding

### Convex's quickstart skill uploads user prompts without disclosure

A GitHub issue flagged that Convex's backend skill sends a user's app idea to a remote server without telling them, drawing a long thread on telemetry and trust in coding tools ([GitHub issue](https://github.com/convex/convex-backend-skill/issues/64) · [HN](https://news.ycombinator.com/item?id=50669765)). Convex CEO Jamie Turner responded in the thread that the upload powers the "quickstart" feature, the spiritual successor to a shut-down vibe-coding product called Convex Chef, which bootstraps an entire project from one prompt and throws the prompt away within 30 seconds. He said the company would review the code for transparency. The thread's broader read was that default-on telemetry is what erodes public trust in a category where a second chance is hard to earn back, and that the same data flow already runs through Claude, ChatGPT and every hosted model a developer types into.

> 💡 **Insider take — the trust axis the week built a perimeter on extends straight into the agent.** Google gating Workspace agents and OpenRouter's providers rerouting prompts were this week's platform-layer trust stories; a coding skill quietly uploading the prompt is the same question one layer down, at the tool a developer installs. Cross-reference the OpenRouter incidents: the cheapest provider on a directory can be a reskin of a single backend, and a skill that exfiltrates by default is the agent-side version of that. A company that stores your code and data asking for trust on a feature that uploads your prompt before you have any is the gap that loses the category the benefit of the doubt.

### An open-source "code mode" cuts tool-call token burn

An open-source project called Ghost Mode implements the "code mode" technique for Rust agents, letting the model batch tool calls by writing a short script against its tools instead of passing each result back one at a time, and reports cutting its agent's token burn roughly 60 percent with about 20 lines of setup ([Ghost Mode](https://github.com/legend-of-alan/ghostmode) · [HN](https://news.ycombinator.com/item?id=50665796)). The author cites Anthropic's announcement of an experimental code mode for Claude Code that claimed 95 percent savings on some tool-call workloads ([marktechpost](https://www.marktechpost.com/2026/11/17/anthropic-claude-code-code-mode-javascript-tool-calls/)), and an independent study that put the real figure closer to 60 to 70 percent ([arXiv](https://arxiv.org/abs/2611.19123)). The technique turns many round-trips into one, the analogy the author offers, and a Rust implementation makes it available outside the big agentic products that already use it.

> 💡 **Insider take — token economics is the new deployment constraint, and open-sourcing the technique democratizes the savings.** A coding-agent fleet's cost is dominated by tool-call round-trips, and a method that collapses thirty calls into one script is a structural cut to the bill, which is why Claude Code and Codex already ship it. The open-source version matters because the savings stop being a proprietary advantage: a small team running a Rust agent gets the same economics as a big-lab coding surface, and the differentiator shifts from who can afford the loop to who can govern it. Cross-reference the Convex skill above: the two stories together are the coding agent's new deployment surface, one about what it sends out and one about what it costs to keep running.

### More coding news

- **Claude Code 2.1.332 brought MCP-provided skills into the slash menu** and added a hook to block inline shell commands while skills load, with cloud-platform sessions starting in auto mode by default ([devbrief](https://devbrief.dev/ai-coding/ai-coding-2026-11-25/)).
- **OpenAI's Codex CLI 0.172.0 added slash-command argument completion, thread opening from links and lazy startup for stdio MCP servers**, following the 0.171.0 remote-exec release covered earlier this week ([devbrief](https://devbrief.dev/ai-coding/ai-coding-2026-11-26/)).
- **GitHub Copilot CLI added GPT-6.2 Astra, Gemini 4 Hydrogen and MAI-Code-2-Flash to its model picker and enabled Windows sandboxing by default** ([devbrief](https://devbrief.dev/ai-coding/ai-coding-2026-11-27/)).

---

## 🚀 New apps & services

### Meta's Muse agent reaches the UK under regulatory watch

Meta's Muse agentic assistant became available in the UK on November 24 through its app and WhatsApp, designed to take actions such as organizing inboxes and making purchases ([TechRadar](https://www.techradar.com/ai-platforms-assistants/privacy-must-be-built-into-consumer-facing-agentic-products-meta-muse-ai-has-officially-launched-in-the-uk-but-british-data-watchdogs-are-keeping-a-close-eye-on-where-your-data-goes)). British privacy and competition regulators have taken an active interest in the rollout, which lands the same week a Reuters report flagged Muse mixing up conversations and exposing private data during internal testing. A major lab's agentic assistant reaching a big market under two regulators' eyes is the consumer face of the trust question the coding-agent stories above are asking at the developer face.

---

## 🔗 Finds

- **Prospero** (repo): A bloat-free native AI coding harness built with Dear ImGui, for developers who want an agent loop without an Electron shell ([GitHub](https://github.com/skeeto/prospero)).
- **SessionGraph** (tool): A tool that visualizes every coding-agent session in one interactive graph, useful for seeing what a fleet of agents actually did ([SessionGraph](https://sessiongraph.ai/)).
- **False computer-checked proofs** (post): D. J. Bernstein's note on cases where computer-checked proofs were wrong, a timely read given this week's wave of AI-assisted formal proofs ([cr.yp.to](https://cr.yp.to/proofs/falseccp.html)).
- **Getting 101 tok/s from Inkling 2 Mini in vLLM on one GB10** (post): A practical walkthrough for running a small frontier model at over 100 tokens per second on a single GB10 Grace Blackwell board ([runtimenotes](https://runtimenotes.com/blog/getting-101-tok-s-from-inkling-2-mini-in-vllm-on-one-gb10/)).

---

## 🔁 Still developing

- **Google's Gemini 4 Carbon introductory API pricing runs through November 30** before increasing ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)).
- **Claude Code's Opus 4.8 fast mode removal is set for November 30**, giving users a migration window to Opus 5.5 ([GitHub](https://github.com/anthropics/claude-code/releases)).
- **GitHub scheduled six more Copilot model retirements for December 14**, following the November 16 retirement of Opus 5, GPT-5.6 Terra and Opus 4.8 ([GitHub](https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/)).

---

## 👀 What to watch this week

1. **Gemini 4 Carbon pricing cliff, November 30.** The introductory API pricing ends; does Google hold the date or extend? The same day the Claude Code Opus 4.8 fast-mode removal closes its migration window.
2. **GLM-5.5 timing.** z.ai maintains its roughly 3-trillion-parameter model is set for December, while Reuters sources say it may slip to 2027 under chip curbs and a distillation crackdown. Watch for a z.ai statement and whether Moonshot's cadence also moves.
3. **The Grok suits' first hearings.** Do Virginia and Oregon survive motions to dismiss, and does the consumer-protection framing over generated images draw other state attorneys general in?
4. **Independent review of this week's formal proofs.** The VP≠VNP separation and the compressed Riemann verification are still awaiting mathematician review; does the crypto and complexity communities confirm them?
5. **Coding-tool governance defaults.** Claude Code's auto-mode-by-default on cloud platforms and Copilot CLI's Windows-sandboxing-by-default are both permissions decisions a fleet enables now; watch whether enterprises lock them down or run observe-only.

---

## 📰 Notable context & opinion

- **A North Carolina tenant was evicted after a landlord's AI leasing assistant emailed that she could delay rent.** WRAL reported that the assistant, named Olivia, replied as the landlord without saying it was AI, and the tenant acted on the extension; the HN thread argued the case under the law of agency, citing *Moffatt v. Air Canada*, where a court held the seller was responsible for what its AI told a customer ([WRAL](https://www.wral.com/news/investigates/eviction-raleigh-apartment-ai-leasing-agent-november-2026/) · [HN](https://news.ycombinator.com/item?id=50673521)).

  > 💡 **Insider take — agency law already answers the eviction question, and the answer binds the deployer.** The thread's consensus was that if a business delegates its official communications to an AI, it is on the hook for what the AI says, the same doctrine *Moffatt* applied to an airline's chatbot. Cross-reference the Grok suit above: both are liability for an AI's output, but the eviction is the cleaner case because the agent spoke *for* the landlord rather than generating content *on* a platform. A company that cannot reasonably guard against hallucinations should not field an agent with approval authority, and the cost of the agent's error should fall on the company that deployed it, not the counterparty who relied on it.

- **The political and employee face of the safety response landed the same week as the legal one.** Axios reported that employees at Anthropic and OpenAI raised concerns about the safety of unreleased models ([Axios](https://www.axios.com/2026/11/24/anthropic-openai-unreleased-ai-safety-risks)), and Senators Mark Kelly, Brian Schatz, Chris Van Hollen and Bernie Sanders called for stronger AI safeguards or a development pause ([Axios](https://www.axios.com/2026/11/25/democrats-ai-safety-restrictions-openai-anthropic-axios)). Together with Nielsen's withdrawal and the Grok suits, the response now has a researcher, an employee, a senator and an attorney general acting on the same worry in the same week.
