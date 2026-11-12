---
title: "AI Morning Bulletin — 2026-11-12"
headline: Nvidia Board Prepares to Oust Jensen Huang
teaser: >-
  Nvidia's board is preparing to remove co-founder and CEO Jensen Huang after
  reports of a second affair and alleged ties to Chinese intelligence, a
  governance crisis at the company powering the AI boom. Amazon said autonomous
  agents wrote an AWS testing tool with no human code, and United Airlines
  moved to block AI agents from booking flights.
description: >-
  Nvidia's board prepares to oust Jensen Huang; Amazon says AI agents wrote an
  AWS tool; United bans AI agents from booking flights.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["nvidia", "ai-agents", "coding-agents", "google"]
coverage:
  - id: nvidia-jensen-huang-board-investigation
    line: The WSJ reported Nvidia's board is preparing to oust CEO Jensen Huang, as the NYT reported a second relationship with an Nvidia executive reporting to him, sending shares down more than 8 percent in after-hours trading.
    url: https://www.wsj.com/business/nvidia-is-preparing-to-oust-nvidia-ceo-jensen-huang-30f421ad
    status: escalating
  - id: aws-emulator-agent-built
    line: Amazon said autonomous AI agents wrote the AWS Emulator in its entirety with no human-written or human-reviewed code, using three agent teams that generate tests, find discrepancies and fix issues concurrently.
    url: https://www.aboutamazon.com/news/aws/how-autonomous-ai-agents-built-aws-emulator
    status: new
  - id: united-airlines-ai-agent-ban
    line: United Airlines moved to block unauthorized AI agents from booking flights, citing security risks and regulatory concerns, the first major US carrier to restrict automated booking.
    url: https://www.cbsnews.com/news/united-airlines-bans-ai-agents-booking-flights/
    status: new
  - id: google-gemini-scoring-api
    line: Google launched the Gemini Decisions API, powered by the Gemini Decision 1 model, which scores predefined options and returns probabilities rather than generating text, accepting text, images, audio and video at 0.10 dollars per million input tokens.
    url: https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/
    status: new
  - id: huawei-macaq-quantizer
    line: Huawei's Computing Systems Lab open-sourced MACaQ, an Apache-2.0 quantization toolkit that compressed a 122-billion-parameter model in 64 minutes on 32.5 GB of GPU memory, supporting 2- to 4-bit GGUF workflows with llama.cpp.
    url: https://github.com/huawei-csl/MACaQ
    status: new
  - id: apple-faster-retrieval-rag
    line: Apple published research on faster retrieval for retrieval-augmented generation, addressing the retrieval step that underpins RAG pipelines.
    url: https://machinelearning.apple.com/research/faster-retrieval
    status: new
  - id: anthropic-cruelty-ban
    line: Anthropic's prohibition on sustained cruel behavior toward its models takes effect November 12, setting a conduct boundary for Claude interactions.
    url: https://www.theverge.com/ai-artificial-intelligence/1008100/anthropic-new-usage-policy-abuse-claude
    status: carryover
  - id: openai-cursor-model-access
    line: Tom's Guide reported that OpenAI plans to end its direct model-access agreement with Cursor on November 12.
    url: https://www.tomsguide.com/ai/openai-is-leaving-cursor-in-november-here-are-your-3-options
    status: carryover
  - id: github-copilot-opus-gpt56-retirement
    line: A coding-tools roundup reports GitHub Copilot plans to retire Opus 5 and GPT-5.6 Terra on November 16.
    url: https://oday-bakkour.com/blog/series/ai-coding-news
    status: carryover
  - id: conductor-meta-acquisition
    line: Meta acquired Conductor, the coding-orchestration startup founded by Charlie Holtz, with cloud shutdown set for November 20 and the team joining to build a next interface expected early next year.
    url: https://www.conductor.build/announcement
    status: carryover
  - id: claude-code-opus48-fast-mode-deprecation
    line: Claude Code deprecated Opus 4.8 fast mode with removal set for November 30, directing users to migrate to Opus 5.5.
    url: https://github.com/anthropics/claude-code/releases
    status: carryover
  - id: google-gemini-4-carbon
    line: Google made Gemini 4 Carbon generally available on its paid API tier and to eligible business and Ultra subscribers at 2 dollars per million input and 10 dollars per million output through November 30, opening the model that was previously gated to cyber defenders through the Fairwind program.
    url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/
    status: carryover
finds:
  - id: yogurt-meeting-notes
    kind: tool
    title: Yogurt
    line: A free, open-source desktop app that transcribes, summarizes and chats with meetings on-device using whisper.cpp and a local LLM, with a local MCP server for sharing notes with frontier models.
    url: https://github.com/FrigadeHQ/yogurt
  - id: atuin-threads-agent-sessions
    kind: tool
    title: Atuin Threads
    line: A tool that syncs AI agent sessions across every machine, letting you pick up a Claude Code or Codex conversation where you left off on another device.
    url: https://blog.atuin.sh/threads-agent-sessions/
  - id: klad-agent-paint-app
    kind: repo
    title: Klad
    line: A Rust paint application that a coding agent can drive through a CLI, with editable brush strokes, frame-by-frame animation and vectors, so every stroke the agent creates can be hand-edited afterward.
    url: https://github.com/klad-app/klad
---
# ☀️ AI Morning Bulletin — Thursday, 2026-11-12

> *The indispensable company of the AI age is preparing to remove the founder who built it.*

---

## TL;DR — the 60-second version

- **Nvidia's board is preparing to remove co-founder and CEO Jensen Huang**, the WSJ reported, hours after the NYT revealed a second relationship with an Nvidia executive reporting to him, sending shares down more than 8 percent in after-hours trading ([WSJ](https://www.wsj.com/business/nvidia-is-preparing-to-oust-nvidia-ceo-jensen-huang-30f421ad)).
- **Amazon said autonomous AI agents wrote the AWS Emulator in its entirety**, with no human-written or human-reviewed code, using three agent teams that generate tests, find discrepancies and fix issues concurrently ([Amazon](https://www.aboutamazon.com/news/aws/how-autonomous-ai-agents-built-aws-emulator)).
- **United Airlines moved to block unauthorized AI agents from booking flights**, citing security risks and regulatory concerns, the first major US carrier to restrict automated booking ([CBS News](https://www.cbsnews.com/news/united-airlines-bans-ai-agents-booking-flights/)).
- **Google launched the Gemini Decisions API**, a model that scores predefined options and returns probabilities rather than generating text, accepting text, images, audio and video at $0.10 per million input tokens ([Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/)).
- **Huawei's Computing Systems Lab open-sourced MACaQ**, a quantization toolkit that compressed a 122-billion-parameter model in 64 minutes on 32.5 GB of GPU memory, supporting 2- to 4-bit GGUF workflows ([GitHub](https://github.com/huawei-csl/MACaQ)).
- **Apple published research on faster retrieval for retrieval-augmented generation**, addressing the retrieval step that underpins RAG pipelines ([Apple](https://machinelearning.apple.com/research/faster-retrieval)).
- **A developer reported that AI agents identified an unmapped Maya site from lidar data**, then corrected the post after commenters found the site in a 2025 archaeological paper ([blog](https://pietromiotti.com/latest/maya-site)).

---

## 🔮 The strategic read

1. **The Nvidia governance crisis puts the AI hardware crown at risk at the worst possible moment.** Huang holds about 3.4 percent of Nvidia with no dual-class voting rights, so the board can remove him. The question the market is pricing is whether the company that every lab and hyperscaler depends on can transition leadership without losing the technical vision that made it indispensable. A closed-door congressional briefing on the Chinese-intelligence angle means the crisis is not staying inside the boardroom.
2. **Autonomous agents crossed from assistance to authorship at a hyperscaler the same week a major carrier blocked them at the customer door.** Amazon's three-team agent architecture (test generation, discrepancy finding, fixing) is an autonomous development loop with a merge gate as the only human-designed checkpoint. United's restriction on automated travel booking is the consumer-facing counter-current. Companies are deploying agents behind their own walls while erecting barriers in front of them, and the asymmetry is widening.
3. **The decision-model category is formalizing.** Google's new scoring API enters the space Jev opened, returning probabilities for predefined options rather than generating text. The frontier is segmenting by function: generative models for open-ended work, decision models for bounded classification, and verification models like AlphaProof Code for proofs. Google is shipping the full stack, from yesterday's Gemini 4 Carbon agentic workhorse to today's cheap decision layer.

---

## 🚨 Breaking today

### Nvidia board prepares to oust Jensen Huang

The WSJ reported that Nvidia's board is preparing to remove co-founder and CEO Jensen Huang ([WSJ](https://www.wsj.com/business/nvidia-is-preparing-to-oust-nvidia-ceo-jensen-huang-30f421ad) · [HN](https://news.ycombinator.com/item?id=50459703)). The report landed hours after the NYT revealed that Huang had a relationship with an Nvidia executive who reports to him, a second affair following the earlier reporting of a relationship with a person US intelligence agencies suspect was a Chinese asset ([NYT](https://www.nytimes.com/2026/11/11/technology/jensen-huang-nvidia-affair.html) · [HN](https://news.ycombinator.com/item?id=50459321)). CBS News reported shares fell more than 8 percent in after-hours trading ([CBS News](https://www.cbsnews.com/news/nvidia-stock-dives-report-board-prepares-oust-jensen-huang/)).

As covered earlier this week: Nvidia's board said on November 8 it had opened an independent investigation overseen by independent directors and outside counsel, and expressed confidence in Huang at that time ([Nvidia](https://investor.nvidia.com/news/press-release-details/2026/Statement-from-NVIDIA-Board-of-Directors/default.aspx)). Three House committee chairs have requested a closed-door briefing later this month. The reported ouster preparations mark a sharp change from the board's November 8 stance.

The HN thread's sharpest observations centered on the structural and strategic dimensions. A commenter noted that Huang holds about 3.4 percent of Nvidia with no dual-class voting rights, meaning the board can remove him if it chooses, unlike founder-CEOs at companies with super-voting structures. Others questioned what catalyst broke the protective shield around a leader at a company widely described as a critical US strategic asset, and speculated about a transition period given the lack of an obvious successor. The thread also connected the affair reports to the earlier Gamers Nexus investigation into GPU smuggling, with one commenter arguing the sanctions-avoidance angle is harder to negate than the personal conduct.

> 💡 **Insider take — the keyman risk is the story, and there is no successor.** Huang built Nvidia from a graphics chip maker into the company every lab and hyperscaler depends on, and the board's reported preparation to remove him arrives when export controls, data-center politics and the post-midterm landscape are all in flux. An 8 percent after-hours drop reflects the market pricing the uncertainty of a leadership transition. The question is whether the board can navigate a succession without losing the technical vision that made Nvidia indispensable. The November 18 House briefing ensures the crisis moves from the boardroom to Capitol Hill before it resolves.

---

## 🏛️ The Big Picture: a week of peak capability and peak fragility

The week layered a governance crisis at the AI hardware leader, a milestone in autonomous agent authorship, a consumer-facing pushback against agents, and a set of policy cliffs arriving today.

- **November 5** — OpenAI acquired Pierre Computer Company for its git-infrastructure technology, as agent-driven commits strain conventional Git. OpenAI shipped Images 2.6.
- **November 7** — Cursor added real-time voice calls with agents and a cloud-agent app-publishing workflow. A Democratic coalition called for an ASI ban as a first-day priority after the midterm sweep. Google made Gemini Omni 1.2 Flash generally available.
- **November 8** — Nvidia's board opened an independent investigation into its CEO. Microsoft Research's roughly 50-person AI Frontiers group was dissolved. The AP reported staff at Commerce's AI safety center informally reporting to a White House office.
- **November 9** — Anthropic shipped Fable 5.2 and Mythos 5.2, with Fable scoring 65 on the Artificial Analysis index. OpenAI's funding round closed at $1.25 trillion, below the $1.4 trillion sought. Huang acknowledged the first affair.
- **November 10** — DeepMind's AlphaProof Code verified Signal's libsignal to the binary. Google made Gemini 4 Carbon generally available. Anthropic launched Claude Sheets, Whiteboards and previewed Claude Meetings. A VulnCheck review found Glasswing overwhelming maintainers.
- **November 11** — Amazon revealed agents wrote the AWS Emulator with no human code. Google launched the Gemini Decisions API. United restricted automated travel booking. The WSJ reported the board is preparing to oust Huang; the NYT reported a second affair.

The hardware layer faces a governance crisis at its most important company. The agent layer crossed from assistance to authorship at a hyperscaler while a major carrier pushed back at the consumer door. The model layer segmented by function. The policy layer tightened, with two cliffs landing today and more arriving within the week.

> 💡 **Insider take — the convergence is the story, and it is unresolved.** The same week is asking the same question from four directions: can the AI industry absorb its own acceleration? The hardware leader has no succession plan, the agent frontier has no consensus on where agents should be allowed, and the policy scaffolding is just starting to move. The November 16 Copilot retirements and the congressional briefing on Huang will test whether the tightening bends the acceleration or the acceleration outruns it.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **Gemini Decision 1** | Google | Launched Nov 11; decision-scoring API; $0.10/M input, no output charge | [Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/) |

Google launched the Gemini Decisions API, powered by a new Gemini Decision 1 model that scores predefined options and returns probabilities and confidence scores rather than generating text token by token ([Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/) · [HN](https://news.ycombinator.com/item?id=50456791)). The API supports yes/no checks, multiple-choice decisions and rubric scoring, and accepts text, images, audio, video and PDFs, evaluating up to 1,000 questions against shared input in a single request. Google reports 150-250 ms end-to-end latency at $0.10 per million input tokens with no output-token charge. It is available through the Gemini API in Google AI Studio with a no-cost tier for prototyping. These are Google's published figures, not independent benchmark results.

The HN thread situated the release against Jev, the decision model that established the category. A commenter reported a 4x lower Brier score than Jev in their own evals across multiple tasks, calling it the first model to significantly outperform Jev in their experience, though at roughly twice the cost. Others pointed to the multimodal input (audio, video, files) as the differentiator over text-only decision models, and noted the API is available in AI Studio but not yet in Vertex.

> 💡 **Insider take — the decision-model category is formalizing, and Google is buying in with distribution.** Jev opened the space; the Gemini Decisions API legitimizes it with a hyperscaler's reach. The frontier is segmenting by function, and Google is shipping the full stack: yesterday's Gemini 4 Carbon for long-running agentic workloads, today's Decisions API for the cheap bounded-classification layer in between. Cross-reference the model-routing pattern Hightouch demonstrated last week with a Jev judge escalating to Opus: the Decisions API is the infrastructure for that pattern at scale, and the multimodal input opens it to tasks text-only decision models cannot handle.

---

## 💻 AI & Coding

### AWS Emulator: autonomous agents wrote production infrastructure with no human code

Amazon announced the AWS Emulator, a local tool for testing AWS applications, and said its code was written entirely by autonomous AI agents with no human-written or human-reviewed code ([Amazon](https://www.aboutamazon.com/news/aws/how-autonomous-ai-agents-built-aws-emulator) · [GitHub](https://github.com/aws/aws-emulator) · [HN](https://news.ycombinator.com/item?id=50456631)). Three agent teams work concurrently: one generates tests from AWS API models and real AWS behavior, another finds discrepancies, and a third fixes reported issues. A merge gate checks builds, reviews, security and fidelity before fixes are accepted. Amazon says hundreds of agents work concurrently and thousands of issues are fixed daily.

The emulator lets developers and coding agents test AWS SDK and CLI calls locally without cloud deployments or an AWS account, holding resource state in memory and returning `501 Not Implemented` for unsupported operations. AWS says supported operations aim to match real AWS behavior, with coverage and fidelity being filled in over time. The project requires at least 100 GB of disk space for a full build, with one Rust crate per AWS service.

The HN thread surfaced both enthusiasm and skepticism. A commenter noted the emulator was built using AWS's Smithy specification language, which models every service's API and ensures coverage of every endpoint variant, unlike community tools that implement only the commonly used ones. Others questioned the emulator's IAM and security-policy gaps: the security documentation says it does not evaluate resource-based policies, KMS key policies, or cross-account access the way real AWS does. One commenter called the code "heavily vibe slopped," while another argued that without AI agents, no one at AWS would have undertaken a project of this scope given the size of the service surface.

> 💡 **Insider take — the line between assistance and authorship just crossed at a hyperscaler.** Agents writing production infrastructure code with no human review is a different category from agents assisting a developer who reviews every line. The three-team architecture is an autonomous development loop, and the merge gate is the only human-designed checkpoint. Cross-reference the United Airlines ban below: the same week agents ship infrastructure inside Amazon, a carrier blocks them from consumer transactions. Companies are deploying agents behind their own walls while erecting barriers in front of them.

### Huawei open-sources MACaQ quantizer

Huawei's Computing Systems Lab released MACaQ, an Apache-2.0 quantization toolkit for local inference ([GitHub](https://github.com/huawei-csl/MACaQ) · [HN](https://news.ycombinator.com/item?id=50458166)). The tool supports 2-, 3- and 4-bit GGUF workflows with llama.cpp and W4A4 workflows through vLLM, Diffusers and PyTorch, covering text, image, video and audio models. The accompanying paper reports quantizing a 122-billion-parameter model in 64 minutes using 32.5 GB of GPU memory, and matching the best reported Llama-3-8B perplexity among compared methods with 11x less quantization time ([arXiv](https://arxiv.org/abs/2611.10649)). These are the authors' reported results, not independent validation. The LocalLLaMA community is already reproducing it and creating GGUFs.

---

## 🚀 New apps & services

### United Airlines moves to block AI agents from booking flights

United Airlines announced it will restrict unauthorized AI agents from using its digital platforms to book or manage travel, citing security risks and regulatory concerns ([CBS News](https://www.cbsnews.com/news/united-airlines-bans-ai-agents-booking-flights/) · [HN](https://news.ycombinator.com/item?id=50458900)). The airline says giving an AI assistant account credentials could expose sensitive data, lead to unintended purchases, or result in unauthorized use of MileagePlus miles. United also raised regulatory concerns about automated check-in, which requires passengers to verify in person that their luggage contains no prohibited items. The airline will honor AI-made bookings from before November 11.

Per CBS News, United framed the move as avoiding "yet another, and potentially even more powerful, intermediary" beyond Google search, price-comparison sites and online travel agencies, noting that flight searches cost airlines money and the carrier wants to avoid the expense of a surge in AI bot queries.

The HN thread's sharpest analysis came from a commenter arguing that personal AI agents create a local optimum for the individual traveler while increasing costs for everyone else: if an agent snaps up underpriced seats, the remaining seats must rise in price to compensate, because the nominal cost of an economy seat is far higher than the promotional price. Others expressed frustration at what they described as an increasingly adversarial relationship with online merchants, with one commenter noting they will continue using browser-automation agents regardless of the ban.

> 💡 **Insider take — the agent-commerce friction is live, and it is asymmetric.** United is the first major US carrier to block AI agents from booking, and the thread's analysis pointed to the structural tension: agents that comparison-shop at scale undermine the pricing power airlines are moving toward. Cross-reference the AWS Emulator above: Amazon deploys autonomous agents to write its infrastructure while United blocks them from consumer transactions. The agent frontier is bifurcating into agents companies deploy behind their own walls and agents companies refuse at the customer door.

### Smaller launches

- **Pomerado (YC F26)** — a tool that turns any website into a deterministic, self-healing MCP for agents, exploring a site once and then generating a repeatable API for future calls; open-source (MIT) with a free hosted version ([GitHub](https://github.com/Pomerado/pomerado)).

---

## 🔗 Finds

- **Yogurt** (tool): A free, open-source desktop app that transcribes, summarizes and chats with meetings on-device using whisper.cpp and a local LLM, with a local MCP server for sharing notes with frontier models ([GitHub](https://github.com/FrigadeHQ/yogurt)).
- **Atuin Threads** (tool): A tool that syncs AI agent sessions across every machine, letting you pick up a Claude Code or Codex conversation where you left off on another device ([blog](https://blog.atuin.sh/threads-agent-sessions/)).
- **Klad** (repo): A Rust paint application that a coding agent can drive through a CLI, with editable brush strokes, frame-by-frame animation and vectors, so every stroke the agent creates can be hand-edited afterward ([GitHub](https://github.com/klad-app/klad)).

---

## 🔁 Still developing

- **Anthropic's prohibition on sustained cruel behavior toward its models takes effect today**, November 12, setting a conduct boundary for Claude interactions ([The Verge](https://www.theverge.com/ai-artificial-intelligence/1008100/anthropic-new-usage-policy-abuse-claude)).
- **OpenAI's direct model-access agreement with Cursor is set to end today**, November 12, leaving the coding tool to secure replacement model access ([Tom's Guide](https://www.tomsguide.com/ai/openai-is-leaving-cursor-in-november-here-are-your-3-options)).
- **Meta's Conductor cloud service goes read-only November 13** ahead of the full shutdown November 20, with the team joining Meta to build a next interface ([conductor.build](https://www.conductor.build/announcement)).
- **GitHub Copilot plans to retire Opus 5 and GPT-5.6 Terra on November 16**, per a coding-tools roundup ([roundup](https://oday-bakkour.com/blog/series/ai-coding-news)).
- **Google's Gemini 4 Carbon introductory API pricing at $2/M input and $10/M output runs through November 30**, with higher prices afterward ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)).
- **Claude Code's Opus 4.8 fast mode removal is set for November 30**, giving users a migration window to Opus 5.5 ([GitHub](https://github.com/anthropics/claude-code/releases)).

---

## 👀 What to watch this week

1. **Nvidia succession.** Does the board name an interim CEO or a successor, and does Huang retain a role? The lack of an obvious replacement is the keyman question the market is pricing.
2. **The congressional briefing on Huang.** Three House committee chairs requested a closed-door session later this month; does it proceed, and does the board's ouster preparation change its scope?
3. **The November 16 Copilot retirements.** GitHub Copilot plans to retire Opus 5 and GPT-5.6 Terra; do users migrate, and does Copilot announce replacements?
4. **The OpenAI-Cursor cutoff.** November 12 is the proposed date; does Cursor confirm replacement model access, and do other coding tools capitalize on the gap?
5. **Anthropic's IPO pricing.** The roadshow is underway with a $70-$78 price range; does the Nvidia-driven market turbulence affect the AI sector's reception of the offering?

---

## 📰 Notable context & opinion

- **"My AI agents found an unmapped Maya site"** ([blog](https://pietromiotti.com/latest/maya-site) · [HN](https://news.ycombinator.com/item?id=50452455)) — a developer reported using 48 agents to analyze lidar data and identify a Maya pyramid, then updated the post after commenters found the site in a 2025 paper by Estrada-Belli, Canuto, Šprajc and Fernandez-Diaz. The author acknowledged the agents missed the existing publication and the site was not yet in Mexico's INAH register. The thread's recurring theme: agent outputs require rigorous verification, and the gap between a compelling agent result and a confirmed finding is where the work is.
- **"Can a Linear Program Do Weight-Space Programming?"** ([blog](https://nathan.rs/posts/weight-space-lp/) · [HN](https://news.ycombinator.com/item?id=50452655)) — a technical exploration of whether linear programming can perform the weight-space edits that the Astra weight-rewriting debate examined last week, continuing the thread that Honnibal's rebuttal and Willison's Qwen interpretation opened.
- **"Faster Retrieval for Better, More Efficient RAG"** ([Apple](https://machinelearning.apple.com/research/faster-retrieval)) — Apple ML research on accelerating the retrieval step in retrieval-augmented generation pipelines.
