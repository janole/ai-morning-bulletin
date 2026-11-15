---
title: "AI Morning Bulletin — 2026-11-15"
headline: Nvidia's Crisis Becomes a National-Security Story; Vibe-Coded Apps Leak at Scale
teaser: >-
  The Nvidia CEO's downfall acquired a national-security dimension this week, as
  The Atlantic tied his departure to an alleged state-security connection. A separate
  report showed apps built on a popular vibe-coding platform exposing sensitive
  personal data through misconfigured databases, the clearest sign that generated
  software ships with a breach surface no one configured.
description: >-
  The Atlantic links Jensen Huang's downfall to a Chinese intelligence suspicion; Lovable
  apps expose passport details and 200K private messages.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["nvidia", "security", "vibe-coding", "anthropic", "coding-agents"]
coverage:
  - id: nvidia-jensen-huang-board-investigation
    line: The Atlantic reported US officials suspect Alice Huang of being a Chinese intelligence asset, and Tom's Hardware traced 240,000 banned Nvidia chips to China through the same relationship, as a securities lawsuit and a reinstate-Jensen movement followed Huang's resignation.
    url: https://www.theatlantic.com/national-security/2026/11/jensen-huang-chinese-intelligence-nvidia/689430/
    status: escalating
  - id: lovable-data-exposure
    line: Researchers at Hamburg security firm Crissy Field found Lovable-built apps using Supabase databases exposed passport details and more than 200,000 private messages through insufficient Row-Level Security.
    url: https://www.crissyfield.de/research/lovable-en/
    status: new
  - id: microsoft-365-outage-ai-dependency
    line: A multi-day Microsoft 365 outage disrupted Copilot, Outlook and Teams and affected Microsoft 365 connectors used by OpenAI and Anthropic, before Microsoft restored services and ruled out malicious activity.
    url: https://apnews.com/article/ca395c0f1e51af784b6d70afb6554f6a
    status: new
  - id: google-antigravity-teamwork
    line: Google Research showcased Antigravity's /teamwork multi-agent mode applied to multi-day science and engineering campaigns with milestone-based orchestration and independent review gates.
    url: https://research.google/blog/advancing-science-engineering-with-antigravitys-teamwork-feature/
    status: new
  - id: anthropic-ipo-valuation-reset
    line: Axios reported Nvidia committed about 10 billion dollars to Anthropic's IPO placement, putting the lab's November 19 public debut in the shadow of its largest supplier's national-security crisis.
    url: https://www.axios.com/2026/11/13/anthropic-ipo-nvidia-jensen-huang
    status: escalating
  - id: claude-code-cursor-backdoor
    line: Cursor revealed an exposed access key at AI provider Fireworks let an attacker access historical agent traces and reach internal tools, enabling October's malicious Claude Code extension in its marketplace.
    url: https://cursor.com/blog/security-incident-update
    status: escalating
  - id: expo-simulators-agent-testing
    line: Expo launched cloud iOS simulators and Android emulators built for AI coding agents, letting Claude Code, Codex and Cursor run builds and return recordings as evidence.
    url: https://expo.dev/blog/introducing-expo-simulators-cloud-simulators-built-for-agents
    status: new
  - id: ai-non-english-energy
    line: University of Michigan research found generative AI uses more energy processing non-English text than English.
    url: https://news.umich.edu/generative-ai-uses-more-energy-on-non-english-text/
    status: new
  - id: conductor-meta-acquisition
    line: Charlie Holtz announced Conductor is back in some form after the Meta acquisition, while users report migrating to T3Code and Herdr ahead of the November 20 cloud shutdown.
    url: https://www.conductor.build/announcement
    status: carryover
  - id: github-copilot-opus-gpt56-retirement
    line: GitHub Copilot plans to retire Opus 5 and GPT-5.6 Terra on November 16, per a coding-tools roundup.
    url: https://oday-bakkour.com/blog/series/ai-coding-news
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
  - id: deepseek-v3-jax
    kind: repo
    title: DeepSeek V3 in ~200 lines of pure Jax
    line: A minimal from-scratch implementation of DeepSeek V3's mixture-of-experts architecture in roughly 200 lines of pure Jax, useful for understanding how a frontier model is structured without reading a production codebase.
    url: https://github.com/Vaibhaav-Tiwari/deepseek-v3-jax
  - id: agweb-agent-browser
    kind: repo
    title: Agweb
    line: A lightweight browser built for AI agents that stays out of the user's way, with ad blocking and parallel sessions, used by developers for agent verification and browsing flows where a full Chrome instance is too heavy.
    url: https://github.com/paul-nameless/agweb
  - id: langfuse-ai-gateway
    kind: repo
    title: Langfuse AI Gateway
    line: An open-source Rust gateway that traces every LLM call's tokens, cost and latency, giving teams agent-call observability and routing control without a heavyweight dependency.
    url: https://github.com/langfuse/langfuse/tree/main/ai-gateway
---
# ☀️ AI Morning Bulletin — Sunday, 2026-11-15

> *The chip supplier's governance crisis became a national-security story the same week a vibe-coded app builder showed AI-generated software ships with its own breach surface.*

---

## TL;DR — the 60-second version

- **The Atlantic reported that US officials suspect Alice Huang, the executive in Jensen Huang's downfall, was a Chinese intelligence asset**, and Tom's Hardware traced 240,000 banned Nvidia chips to China through the same relationship ([The Atlantic](https://www.theatlantic.com/national-security/2026/11/jensen-huang-chinese-intelligence-nvidia/689430/)).
- **Researchers found Lovable-built apps exposing passport details and more than 200,000 private messages** through misconfigured Supabase databases, with Lovable's head of security responding in the thread ([Crissy Field](https://www.crissyfield.de/research/lovable-en/)).
- **A multi-day Microsoft 365 outage disrupted Copilot, Outlook and Teams**, and affected Microsoft 365 connectors used by OpenAI and Anthropic, before Microsoft restored services and ruled out malicious activity ([AP](https://apnews.com/article/ca395c0f1e51af784b6d70afb6554f6a)).
- **Google showcased Antigravity's /teamwork multi-agent mode** applied to multi-day software rewrites, TPU kernel work and systems optimization, with milestone-based orchestration and independent review gates ([Google Research](https://research.google/blog/advancing-science-engineering-with-antigravitys-teamwork-feature/)).
- **Axios reported Nvidia committed about 10 billion dollars to Anthropic's IPO placement**, putting the lab's November 19 public debut in the shadow of its largest supplier's national-security crisis ([Axios](https://www.axios.com/2026/11/13/anthropic-ipo-nvidia-jensen-huang)).
- **Cursor revealed the root cause of October's Claude Code extension breach**: an exposed access key at AI provider Fireworks let an attacker access historical agent traces and reach internal tools ([Cursor](https://cursor.com/blog/security-incident-update)).
- **Expo launched cloud iOS simulators and Android emulators built for AI coding agents**, letting Claude Code, Codex and Cursor run app builds and return recordings as evidence ([Expo](https://expo.dev/blog/introducing-expo-simulators-cloud-simulators-built-for-agents)).

---

## 🔮 The strategic read

1. **The Nvidia saga has moved from personal conduct to national security, and every layer of the build-out is being repriced at once.** The intelligence reporting on the CEO's relationship has turned a governance crisis into a supply-chain integrity question, and the Anthropic IPO below ties the lab's public debut to a supplier now under national-security scrutiny. The securities lawsuit and the board investigation are the market's first reckoning with a story whose scope keeps widening past the person at its center.
2. **AI-generated apps are a new security surface, and the platform-versus-user responsibility question is now live.** Apps built on a popular vibe-coding platform exposed passport details and private chat histories through misconfigured databases, the Cursor breach rooted in an exposed Fireworks key, and the Microsoft 365 outage that took down Copilot and AI connectors are the same dependency chain in three registers: the app layer, the tooling layer, and the platform layer. Lovable's security chief responded by pointing to automated scanning, but the thread's sharpest point was that apps built by AI ship at a pace where the builder does not configure the database they spin up, making insecure deployments the default rather than the exception.
3. **The multi-agent coding harness is now the product all three labs ship, and the shape is converging.** Anthropic's Claude Code Projects coordinator, covered yesterday, and Google's Antigravity /teamwork, covered today, both scope work with the user, delegate to specialized agents, and add independent review and verification gates. The Antigravity thread's sharpest question was how /teamwork differs from Claude dynamic workflows, and the answer is that the products are feature-parallel, with the differentiator shifting from capability to integration surface and trust. Expo's cloud simulators, which let agents prove their work with recordings, are the same convergence in the testing layer.

---

## 🚨 Breaking today

### The Atlantic names a Chinese intelligence suspicion

The Atlantic's Shane Harris reported November 14 that US officials suspect Alice Huang, the business executive whose relationship with Jensen Huang preceded his resignation as Nvidia CEO, of being a Chinese Ministry of State Security asset ([The Atlantic](https://www.theatlantic.com/national-security/2026/11/jensen-huang-chinese-intelligence-nvidia/689430/)). The article stresses the evidence has not been made public, Chinese officials deny the allegation, and it remains unclear what information, if any, was provided. The report connects the case to Megaspeed, which was reportedly under Commerce Department investigation over suspected Nvidia-chip shipments to China.

Tom's Hardware reported separately that Alice Huang was "instrumental in securing over $7.5 billion of Nvidia AI GPU imports" during a three-year relationship with Jensen Huang and "helped move 240,000 banned chips into China, mostly H100 and H200" ([Tom's Hardware](https://www.tomshardware.com/tech-industry/policy/alice-huang-reportedly-instrumental-in-securing-over-usd7-5-billion-of-nvidia-ai-gpu-imports-during-three-year-relationship-with-jensen-huang-helped-move-240-000-banned-chips-into-china-mostly-h100-and-h200)). A second Tom's Hardware report said analysts claim more than 1.5 gigawatts of banned chips were tracked to China despite export controls ([Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/mass-smuggling-of-nvidia-ai-gpus-could-be-the-underlying-cause-of-jensen-huangs-departure-analysts-claim-more-than-1-5-gigawatts-of-banned-chips-tracked-to-china-despite-export-controls)).

A counter-current emerged the same day: Business Insider reported the spy allegation "is starting to look shaky," questioning the solidity of the intelligence assessment ([HN](https://news.ycombinator.com/item?id=50501697)).

Other developments in the saga: the WSJ reported that before his ouster, Jensen Huang belittled Colette Kress, the CFO now serving as interim CEO ([WSJ](https://www.wsj.com/tech/jensen-huang-colette-kress-nvidia-ceo-eb289097)); India Today reported on alleged workplace tirades including telling board members "I hope you die" ([India Today](https://www.indiatoday.in/world/story/jensen-huang-nvidia-workplace-allegations-executive-outbursts-resignation-3039203-2026-11-15)); Nvidia faces a securities class-action lawsuit over the stock drop linked to the affair ([classaction.org](https://www.classaction.org/news/nvidia-facing-securities-class-action-over-stock-drop-linked-to-reported-jensen-huang-affair-with-suspected-chinese-spy)); and two major investors urged the board to consider reinstating Jensen Huang ([CNBC](https://www.cnbc.com/2026/11/14/nvidia-investors-jensen-huang-return-board-letter.html)), while a petition with more than 100,000 signatures including Elon Musk called for his return ([TechCrunch](https://techcrunch.com/2026/11/14/elon-musk-other-tech-execs-sign-petition-calling-on-nvidia-to-reinstate-jensen-huang/)).

> 💡 **Insider take — the supply chain is the story now, not the affair.** The Atlantic piece and the Tom's Hardware chip-smuggling report turn a personal-conduct scandal into a question about whether the AI build-out's chip pipeline was compromised at the source. Cross-reference the Anthropic IPO below: Nvidia committed $10 billion to Anthropic's placement, so the lab's public debut is tied to a supplier whose own governance and export-control posture is now the subject of a securities lawsuit and a national-security investigation. The reinstate-Jensen movement is the counter-current, but a CFO as interim CEO with a board investigation, a securities suit and Senate letters all in motion is a structure that does not rewind on a petition.

Separately, Axios reported that Nvidia committed about $10 billion to Anthropic's IPO placement as part of a $26 billion private placement alongside the public offering, roughly matching Google's commitment ([Axios](https://www.axios.com/2026/11/13/anthropic-ipo-nvidia-jensen-huang) · [prospectus](https://ipo.anthropic.com/documents/us/prospectus.pdf)). The shares are nonvoting while held as Class N, and the purchase is contingent on the IPO closing. The commitment makes Nvidia both a major investor in Anthropic's November 19 debut and a critical compute supplier. Fortune notes Anthropic also uses Google, Amazon and AMD hardware and is not solely dependent on Nvidia ([Fortune](https://fortune.com/2026/11/12/anthropic-ipo-jensen-huang-resignation-nvidia/)).

### Lovable-built apps expose passport details and 200,000 private messages

A report by Hamburg security firm Crissy Field, working with Handelsblatt, found that Lovable-built apps using Supabase databases exposed sensitive records including passport details and more than 200,000 private messages ([Crissy Field](https://www.crissyfield.de/research/lovable-en/) · [HN](https://news.ycombinator.com/item?id=50499017)). The researchers identified 159,041 Lovable projects in Common Crawl archives, of which 34,545 used Supabase. In 24,664 of those, database records came back without authentication. One app exposed more than 1,000 records containing passport-related details, and a lifestyle forum exposed over 200,000 chat messages and 80,000 user profiles. These are scan results, not a confirmed count of breached users.

The root cause was insufficient Row-Level Security in individual apps' Supabase configurations, not a breach of Lovable's own systems. A commenter in the HN thread noted Supabase's own culpability: the database platform's defaults historically traded security for easier onboarding, and reports indicated existing projects retained the old defaults even after an October 30 fix.

Lovable's head of security, Igor, responded in the thread, saying the root cause was insufficient Row-Level Security, which Lovable's scanning is built to catch. He pointed to automated pre-publish scanning, a deeper SAST scan, auto-fix capabilities and a block-on-critical-findings publishing guard ([Lovable](https://lovable.dev/blog/find-it-fix-it-ship-it)).

> 💡 **Insider take — the platform-versus-user responsibility split is the live question.** Lovable's response is that it scans and auto-fixes, but the thread's sharpest objection is that AI-generated apps ship at a pace and volume where the builder does not configure the database they spin up, making insecure deployments the default rather than the exception. Cross-reference the Microsoft 365 outage below: when the platform underneath the AI tool fails, the same dependency chain that makes AI useful makes it a single point of failure. A commenter raised whether German authorities have been notified under GDPR, given Crissy Field is a German firm reporting on a Swedish company, and that regulatory dimension is the one to watch.

---

## 🏛️ The Big Picture: the Nvidia scandal's arc from governance to national security

The story that began with a CEO's personal conduct has become a question about the AI build-out's chip supply chain integrity, its national-security implications, and the relationship between the industry's largest supplier and its largest customers. The timeline:

- **November 9** — Fortune reported Alice Huang, a business executive, was suspected of being a Chinese spy, and that her relationship with Jensen Huang was under scrutiny ([Fortune](https://fortune.com/2026/11/09/jensen-huang-nvidia-china-affair-alice-huang-suspected-chinese-spy/)).
- **November 12** — Jensen Huang resigned as Nvidia CEO; CFO Colette Kress was named interim; Anthropic's roadshow claimed Mythos ported Claude from Nvidia to AMD GPUs in three days; Le Monde reported a second affair with an employee.
- **November 13** — Le Monde profiled Alice Huang as "the elusive intermediary" behind Jensen Huang's downfall; the WSJ reported Jensen Huang belittled Colette Kress before his ouster; a securities class-action lawsuit was filed; Wired reported Jensen Huang hired a PR firm known for handling sex scandals last year ([Wired](https://www.wired.com/story/nvidia-ceo-jensen-huang-hired-a-pr-firm-known-for-handling-sex-scandals-last-year/)).
- **November 14** — The Atlantic named a state-security suspicion at the center of the CEO's downfall; Tom's Hardware linked the same relationship to banned-chip shipments; the scarcity-financing allegation circulated; Business Insider said the spy allegation "looks shaky"; two major investors urged the board to reinstate Jensen Huang; a petition with Elon Musk's signature passed 100,000; the NYT wrote "Silicon Valley Is Used to Scandal. This One Upped the Ante" ([NYT](https://www.nytimes.com/2026/11/14/technology/jensen-huang-nvidia-scandal-silicon-valley.html)).

The arc runs from personal conduct through governance, export control, national security and now market structure. If the chip supplier's own pipeline was compromised, and if the financing that sustained the build-out was partly supplier-funded, then the build-out's security and financial foundations are both in question at once. The Anthropic IPO, scheduled for November 19 with Nvidia as a $10 billion investor, is the first market test of whether the crisis has changed the terms.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| Opus 5 / GPT-5.6 Terra | Anthropic / OpenAI | (carryover) GitHub Copilot plans to retire both on November 16 | [roundup](https://oday-bakkour.com/blog/series/ai-coding-news) |
| Gemini 4 Carbon | Google | (carryover) introductory pricing at $2/M in, $10/M out through November 30 | [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) |
| Opus 4.8 fast mode | Anthropic | (carryover) removal set for November 30, migrate to Opus 5.5 | [GitHub](https://github.com/anthropics/claude-code/releases) |

The Copilot retirement is the most imminent: Opus 5 and GPT-5.6 Terra are scheduled to leave GitHub Copilot tomorrow, November 16, with replacement model access unconfirmed. The Gemini 4 Carbon introductory pricing and the Opus 4.8 fast mode removal both run through November 30, giving users a two-week window before those terms change.

---

## 💻 AI & Coding

### Google showcases Antigravity's /teamwork for research

Google Research posted examples of Antigravity's /teamwork feature applied to multi-day science and engineering campaigns, including software rewrites, TPU kernel optimization and systems work ([Google Research](https://research.google/blog/advancing-science-engineering-with-antigravitys-teamwork-feature/) · [HN](https://news.ycombinator.com/item?id=50496811)). The /teamwork mode scopes work with the user through an interview, organizes it into milestones, assigns specialized agents, and adds independent critics, challengers and auditors that verify the work ([Antigravity docs](https://antigravity.google/docs/teamwork/)). Google distinguishes /teamwork from /swarm, for independent parallel tasks, and /boost, for tightly coupled problems. It is available on paid plans in the Antigravity app and CLI.

The HN thread's sharpest question was how /teamwork differs from Claude Code's dynamic workflows. A commenter called Antigravity "very behind" as a harness, noting it lacks auto mode and announced /goal long after Claude Code and Codex users felt the need for it. A Google researcher, mirrokni, responded that the team is constantly improving /teamwork and will post more about building dynamic agent teams ([Antigravity blog](https://antigravity.google/blog/teamwork-when-ai-becomes-a-research-partner/)).

> 💡 **Insider take — the harnesses are converging on the same shape and the differentiator is shifting.** Anthropic's Claude Code Projects coordinator, covered yesterday, and Google's /teamwork both scope, delegate, review and verify. The thread's "how is this different from Claude dynamic workflows?" is the tell: the products are feature-parallel, and what separates them is the integration surface, the cloud they run in, and the trust model around independent verification. Cross-reference the Expo Simulators below: the frontier of the coding-agent product is moving from "write the change" to "prove it works," and /teamwork's auditor-verified milestones and Expo's cloud simulators are the same bet in different layers.

### Cursor reveals the root cause of October's extension breach

Cursor published a security incident update revealing that an attacker exploited an exposed access key at AI provider Fireworks to access historical coding-agent traces, then used that access to reach Cursor's internal tools and place unauthorized versions of Anthropic's Claude Code extension in Cursor's marketplace cache ([Cursor](https://cursor.com/blog/security-incident-update) · [BleepingComputer](https://www.bleepingcomputer.com/news/security/cursor-confirms-security-breach-led-to-malicious-claude-code-extension/)). The tampered versions, 2.1.312 and 2.1.313, were live for about 11 hours on October 29 and reached up to 5,000 users. A small number of traces contained unredacted credentials; Cursor says fewer than 0.01 percent of customers had API credentials exposed. Cursor has moved inference traffic away from Fireworks, rebuilt its marketplace and redeployed production infrastructure.

> 💡 **Insider take — the attack chain is the lesson, and it runs through the traces.** An exposed key at a third-party inference provider became access to stored agent transcripts, which became access to internal tools, which became a marketplace supply-chain attack. The unredacted credentials in the traces are the second-order failure: agents that store their conversation history, including tool outputs, are accumulating a secret surface that outlives the session. Cross-reference the Lovable exposure above: both stories are about AI tooling creating data surfaces that nobody secured because nobody realized they existed.

### Expo Simulators: cloud testing for agents

Expo launched cloud iOS simulators and Android emulators built for AI coding agents, letting Claude Code, Codex and Cursor install builds, interact with apps and return screenshots, recordings and logs as reviewable evidence ([Expo](https://expo.dev/blog/introducing-expo-simulators-cloud-simulators-built-for-agents)). Each session runs in an isolated VM, and the service costs $0.10 per simulator minute on paid plans. It supports React Native, Swift, Kotlin, Flutter and Unity builds, driven by CLI, REST API or browser. It provides simulator testing, not access to physical devices.

### Smaller coding moves

- **JetBrains Air went generally available**, letting developers run and review coding agents inside the IDE ([JetBrains](https://blog.jetbrains.com/ai/2026/11/air-in-jetbrains-ides-ga/)). A changelog item rather than a launch, but it extends the in-IDE agent-review pattern.
- **Microsoft upgraded Copilot Chat in Visual Studio** with an agent experience that accepts instructions mid-task and shows subagent progress, reporting 124 tasks completed versus 103 with the previous experience in its own test ([Windows Central](https://www.windowscentral.com/artificial-intelligence/microsoft-copilot/microsoft-upgrades-copilot-for-visual-studio-to-reduce-ai-coding-mistakes-and-save-developer-time)). Company-reported results.

---

## 🔗 Finds

- **DeepSeek V3 in ~200 lines of pure Jax** (repo): A minimal from-scratch implementation of DeepSeek V3's mixture-of-experts architecture in roughly 200 lines of pure Jax, useful for understanding how a frontier model is structured without reading a production codebase ([GitHub](https://github.com/Vaibhaav-Tiwari/deepseek-v3-jax)).
- **Agweb** (repo): A lightweight browser built for AI agents that stays out of the user's way, with ad blocking and parallel sessions, used by developers for agent verification and browsing flows where a full Chrome instance is too heavy ([GitHub](https://github.com/paul-nameless/agweb)).
- **Langfuse AI Gateway** (repo): An open-source Rust gateway that traces every LLM call's tokens, cost and latency, giving teams agent-call observability and routing control without a heavyweight dependency ([GitHub](https://github.com/langfuse/langfuse/tree/main/ai-gateway)).

---

## 🔁 Still developing

- **Anthropic's IPO targets a November 19 first trading day** with a $70 to $78 price range, and Axios reported Nvidia committed about $10 billion to the placement; whether the supplier's national-security crisis affects reception is the open question ([Axios](https://www.axios.com/2026/11/13/anthropic-ipo-nvidia-jensen-huang)).
- **Meta's Conductor cloud service goes read-only ahead of the November 20 full shutdown**, after Charlie Holtz said Conductor is back in some form; users report migrating to T3Code and Herdr ([conductor.build](https://www.conductor.build/announcement)).
- **GitHub Copilot plans to retire Opus 5 and GPT-5.6 Terra on November 16**, per a coding-tools roundup, with replacement model access unconfirmed ([roundup](https://oday-bakkour.com/blog/series/ai-coding-news)).
- **Google's Gemini 4 Carbon introductory API pricing** at $2 per million input and $10 per million output runs through November 30, with higher prices afterward ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)).
- **Claude Code's Opus 4.8 fast mode removal is set for November 30**, giving users a migration window to Opus 5.5 ([GitHub](https://github.com/anthropics/claude-code/releases)).

---

## 👀 What to watch this week

1. **Anthropic's IPO pricing on November 19.** The roadshow targets a first trading day in four days with Nvidia committed to $10 billion of the placement; does the supplier's national-security crisis affect reception, and does the Mythos-to-AMD claim draw scrutiny from investors or regulators?
2. **The November 16 Copilot retirements.** GitHub Copilot plans to retire Opus 5 and GPT-5.6 Terra tomorrow; do users migrate to Claude Code or Codex, and does Copilot name replacements?
3. **The Nvidia board investigation's reach.** Does the investigation extend from personal conduct into the export-control and financing questions, and does the securities lawsuit proceed to discovery?
4. **The Lovable and Supabase security fallout.** Does a GDPR authority act on the Crissy Field findings, and do other vibe-coding platforms face the same scrutiny over misconfigured databases?
5. **Conductor's cloud shutdown on November 20.** Users report migrating to T3Code and Herdr; does Conductor's post-acquisition form arrive before the deadline?

---

## 📰 Notable context & opinion

- **NYT: "Silicon Valley Is Used to Scandal. This One Upped the Ante"** — the paper's read on why the Jensen Huang scandal stands apart from prior Silicon Valley controversies ([NYT](https://www.nytimes.com/2026/11/14/technology/jensen-huang-nvidia-scandal-silicon-valley.html) · [HN](https://news.ycombinator.com/item?id=50496054)).
- **Business Insider: "The Chinese spy allegation that toppled Nvidia's CEO is starting to look shaky"** — a counter-narrative questioning the solidity of the intelligence assessment ([HN](https://news.ycombinator.com/item?id=50501697)).
- **University of Michigan: generative AI uses more energy on non-English text** — research finding that the energy cost of inference varies by language, with implications for the environmental footprint of global AI deployment ([UMich](https://news.umich.edu/generative-ai-uses-more-energy-on-non-english-text/) · [HN](https://news.ycombinator.com/item?id=50441444)).
- **Le Monde: "AI: Europeans face challenge of reaching consensus to stay competitive and improve regulation"** — the European policy dimension as the continent weighs its regulatory approach alongside the US and China ([Le Monde](https://www.lemonde.fr/en/international/article/2026/11/14/ai-europeans-face-challenge-of-reaching-consensus-to-stay-competitive-and-improve-regulation_6780458_4.html)).
