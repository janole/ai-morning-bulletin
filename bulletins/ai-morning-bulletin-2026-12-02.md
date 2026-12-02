---
title: "AI Morning Bulletin — 2026-12-02"
headline: Amazon's Ergo Opens the Enterprise Frontier as the Coding Harnesses Reshuffle
teaser: >-
  Amazon turned re:Invent into an open-weights enterprise pitch, shipping a frontier-grade
  model at enterprise pricing with a guardrail alongside it. The coding surfaces reshuffled
  the same day, with Cursor becoming Grok Build and Codex Cloud gaining a browser and
  desktop. The safety chorus widened for a third day without a new constraint.
description: >-
  Amazon shipped Ergo at a tenth of frontier pricing; Cursor became Grok Build; Codex
  Cloud gained a browser; Suleyman urged a red line.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["amazon", "open-weights", "coding-agents", "regulation", "google"]
coverage:
  - id: amazon-ergo-open-weights
    line: Amazon released Ergo, an 11-trillion-parameter mixture-of-experts open-weights model with about 55 billion active parameters, at $1 per million input and $3 per million output tokens on Bedrock with zero data retention, alongside the Trainium3SR inference chip.
    url: https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/
    status: new
  - id: aws-greenlight-agent-governance
    line: AWS announced Greenlight, a preview automated-reasoning service that derives policies from documents and agent traces and enforces tool-call rules outside the agent's harness.
    url: https://aws.amazon.com/greenlight/
    status: new
  - id: aws-quick-docs-preview
    line: AWS opened Quick Docs to preview, an AI-native document workspace that keeps drafts, collaborators, agents and revision context together, with access by request and admissions starting in December.
    url: https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-docs-preview/
    status: new
  - id: cursor-grok-build-rebrand
    line: SpaceXSI renamed Cursor's desktop coding app to Grok Build and introduced a Grok Build TUI terminal companion, retaining the agent harness and third-party model support.
    url: https://grok.com/news/cursor-is-now-grok-build
    status: new
  - id: openai-codex-cloud
    line: OpenAI gave Codex Cloud a browser and desktop so tasks can build, test and iterate on web apps inside an OpenAI-managed cloud environment, announced December 1.
    url: https://community.openai.com/t/icymi-codex-cloud-gets-a-browser-and-desktop/1423525
    status: escalating
  - id: nvidia-nemotron-4
    line: Nvidia announced the Nemotron 4 open-model family for long-running coding and knowledge-work agents, with Nemotron 4 Super expected in early 2027 and an 8-billion-parameter Nemotron 3.5 Decision model planned for mid-December.
    url: https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries
    status: new
  - id: nvidia-cerebras-inference-partnership
    line: Nvidia and Cerebras announced a multiyear inference partnership pairing Nvidia GB300 NVL72 racks for prompt processing with Cerebras CS-3 systems for token generation, coordinated by Nvidia's Dynamo software.
    url: https://nvidianews.nvidia.com/news/cerebras-and-nvidia-collaborate-to-accelerate-agentic-inference
    status: new
  - id: nvidia-chip-smuggling-china
    line: Nvidia CEO Jensen Huang gave a transcribed House interview on export compliance and chip diversion on December 1, with public Senate Banking Committee testimony on export controls scheduled for December 3.
    url: https://apnews.com/article/13a10c1e8a985e62f87bcf6a2bfc23ae
    status: escalating
  - id: suleyman-red-line-uncontrollable-models
    line: Microsoft AI chief Mustafa Suleyman called for a red line on building models companies cannot reliably align or control, adding a third executive voice to the week's safety chorus.
    url: https://www.axios.com/2026/12/01/microsoft-ai-ceo-mustafa-suleyman-axios-show
    status: new
  - id: claude-prompt-cache-cost
    line: An analysis found Anthropic's five-minute prompt-cache TTL can make re-caching about 23 percent of a Claude coding bill during paused sessions, with keepalive pings cutting the bill 8 to 9 percent, against OpenAI's 30-minute default cache.
    url: https://www.requesty.ai/blog/claude-5-minute-prompt-cache
    status: new
  - id: google-cellgemma
    line: Google DeepMind released CellGemma, a model that predicts how cells respond to perturbations to help accelerate cancer research.
    url: https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/
    status: new
  - id: mistral-clipstral
    line: Mistral released Mistral Multimodal Embed, codenamed Clipstral, a 1.24-billion-parameter open-weight model under Apache 2.0 that embeds images, video and multilingual text in a shared space.
    url: https://mistral.ai/news/mistral-multimodal-embed/
    status: new
  - id: caveling-2-mini
    line: Caveman released Caveling-2-Mini, a post-trained fine-tune of Inkling-2-Mini that retains 100.5 percent of the base model's accuracy at xhigh reasoning effort while reducing overthinking.
    url: https://caveman.so/news/introducing-caveling-2-mini
    status: new
  - id: apple-agentic-commerce
    line: Job listings indicate Apple is exploring letting customers discover and buy hardware through emerging agentic platforms, an exploratory commerce move rather than a confirmed product launch.
    url: https://www.axios.com/2026/12/01/apple-retail-products-agentic-commerce
    status: new
  - id: github-copilot-opus-gpt56-retirement
    line: GitHub retired Claude Opus 5, GPT-5.6 Terra and Claude Opus 4.8 from Copilot on November 16, with six more model retirements scheduled for December 14.
    url: https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/
    status: carryover
  - id: zai-glm-55-delay
    line: Reuters reported that z.ai's roughly 3-trillion-parameter GLM-5.5, planned for November, may slip to the first quarter of 2027 under US chip curbs and a distillation crackdown, while z.ai disputes the delay and says December.
    url: https://new.streetinsider.com/Reuters/Exclusive-US%2Bchip%2Bcurbs%2C%2Bdistillation%2Bcrackdown%2Bthreaten%2BChinese%2BAI%2Bmodel%2Bdevelopment%2C%2Bsources%2Bsay/27404280.html
    status: carryover
finds:
  - id: draftmux-agent-text-polish
    kind: tool
    title: Draftmux
    line: A GUI for polishing the prose a coding agent writes, for developers who want to edit agent output directly without rewriting the prompt.
    url: https://draftmux.raine.dev/
  - id: gomodel-ai-gateway
    kind: repo
    title: GoModel
    line: An open-source AI gateway and LiteLLM alternative with a 23 MB image and low overhead, for teams that want to route, meter and rate-limit model traffic themselves.
    url: https://github.com/ENTERPILOT/GoModel/
  - id: cognitive-surrender
    kind: post
    title: Cognitive Surrender
    line: Addy Osmani's essay on what handing thinking over to AI costs the thinker, worth reading for the framing of where deliberate effort still belongs.
    url: https://addyosmani.com/blog/cognitive-surrender/
---
# ☀️ AI Morning Bulletin — Wednesday, 2026-12-02

> *Amazon priced a frontier-grade model at a tenth, wrapped it in a guardrail the agent cannot reach, and the coding surfaces spent the day changing their names.*

---

## TL;DR — the 60-second version

- **Amazon released Ergo, priced at a tenth of frontier output pricing and running on Trainium3, available on Bedrock and for self-hosting** ([AWS](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/)).
- **AWS announced Greenlight, a preview service that derives agent policies from documents and traces and checks tool calls against them**, with enforcement the agent itself cannot reach ([AWS](https://aws.amazon.com/greenlight/)).
- **SpaceXSI renamed Cursor to Grok Build**, keeping the agent harness intact while adding a Grok Build TUI terminal companion ([Grok](https://grok.com/news/cursor-is-now-grok-build)).
- **OpenAI gave Codex Cloud a browser and desktop**, letting coding tasks build and test web apps inside an OpenAI-managed cloud environment ([OpenAI](https://community.openai.com/t/icymi-codex-cloud-gets-a-browser-and-desktop/1423525)).
- **Nvidia CEO Jensen Huang gave a transcribed House interview on export compliance and chip diversion on December 1**, with public Senate Banking testimony on export controls set for December 3 ([AP](https://apnews.com/article/13a10c1e8a985e62f87bcf6a2bfc23ae)).
- **Nvidia announced the Nemotron 4 open-model family for coding and knowledge-work agents**, with Super expected in early 2027 and an 8-billion-parameter Decision model planned for mid-December ([Nvidia](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries)).
- **Microsoft AI chief Mustafa Suleyman called for a red line on building models companies cannot reliably control**, a third executive voice joining the week's safety chorus ([Axios](https://www.axios.com/2026/12/01/microsoft-ai-ceo-mustafa-suleyman-axios-show)).
- **An analysis found Anthropic's five-minute prompt-cache TTL can cost roughly a quarter of a Claude coding bill** during paused sessions, with keepalive pings cutting it 8 to 9 percent ([Requesty](https://www.requesty.ai/blog/claude-5-minute-prompt-cache)).
- **Google DeepMind released CellGemma, a model that predicts how cells respond to perturbations** to help accelerate cancer research ([Google](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/)).

---

## 🔮 The strategic read

1. **AWS shipped the whole enterprise stack in one re:Invent, and the pitch is price-and-privacy.** Ergo lands at a tenth of frontier output pricing, Trainium3SR pushes a turbo mode for speed, Greenlight attaches an agent-governance layer, and Quick Docs puts agents inside a document workspace. Amazon's offer is the cheapest private model with a governance layer attached, which is the bundle a regulated enterprise actually buys. The HN thread's "Toyota Corolla of AI models" framing captures the strategy: good enough, cheap, and private wins the workload that pays the bill, regardless of whose model tops a benchmark.
2. **The coding surface is consolidating around the harness, and the model is becoming the swappable part.** Cursor's rename to Grok Build keeps the harness and its model-agnostic posture intact through a rebrand, and Codex Cloud gaining a browser and desktop says the environment the agent runs in is the product. Pair that with Ergo's open weights landing across whichever harness will run them, and the differentiator is shifting from whose model is best to whose harness, governance and distribution a team can standardize on. Cross-reference the Claude prompt-cache analysis below: the cost is moving into the plumbing between model and session, which is the same layer the harnesses are competing to own.
3. **The safety chorus widened for a third day without producing a new constraint.** Anthropic delayed a training run on November 30, OpenAI proposed capability caps the same day, and Suleyman added his red line on December 1. Three executives calling for limits is a louder chorus, but the only concrete action remains Anthropic's six-week delay. The governance talk is outrunning the governance, and the cryptanalysis result that made it politically necessary produced a review group and an assessment, leaving the rule it points at still unwritten.

---

## 🚨 Breaking today

### Amazon opens Ergo, and re:Invent builds the enterprise stack around it

The dominant story of the window is AWS re:Invent, and at its centre is Ergo, Amazon's first open-weights model ([AWS](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/) · [HN](https://news.ycombinator.com/item?id=50718402)). Ergo is reported as an 11-trillion-parameter mixture-of-experts model with about 55 billion active parameters and a one-million-token context window, built by Amazon FMR and released on Hugging Face ([Hugging Face](https://huggingface.co/Amazon-FMR/Ergo)). The pricing is the headline number: $1 per million input tokens, $0.03 per million cached input tokens, and $3 per million output tokens, at over 400 output tokens per second on AWS Trainium3, with a turbo mode reaching 2,200 tokens per second. Amazon does not store prompts or outputs and never uses them for training, served on the AWS Nitro System with zero operator access, per the announcement as quoted in the thread.

Amazon frames the release around enterprise data protection, with TechCrunch reporting the open-weights move as a way to let customers customize and self-host rather than hand prompts to a hosted frontier ([TechCrunch](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/)). Axios framed the day as an AI price war ([Axios](https://www.axios.com/2026/12/01/amazon-ai-price-wars-ergo-open-weight-model)).

The license is where the "open" label frays. Ergo ships under the "Amazon Ergo Open-Weights License," and its acceptable-use policy prohibits using the model to "intentionally circumvent safety measures or model alignment to enable model functionality disabled by Amazon" ([license](https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md)). One commenter's blunt read: this is not open by any generous definition, because it disallows modifying the weights to disable refusals. The weights are downloadable, but the freedom to alter the model's behaviour stops at the safety rail.

The HN thread was large and largely positive on the economics. Commenters called the architecture "vanilla" (8,192 hidden dimensions, 262k vocabulary, standard mixture-of-experts attention) and credited the results to pre-training and post-training reinforcement learning rather than architectural novelty. One likened it to "the Toyota Corolla of AI models," a title the thread embraced. A hands-on user said Ergo's instruction-following was slightly worse than Sonnet 5.5 but the speed was notably faster on Bedrock. The sceptical counter-current was the license: downloadable weights with a refusal-modification ban is a privacy and trust pitch, leaving the openness pitch behind.

> 💡 **Insider take — Ergo's wedge is the enterprise bundle, and the license names the limit.** A frontier-grade model at a tenth of the price, served on Amazon's own silicon, is the offer no regulated enterprise could easily refuse, and the turbo speed on Trainium3SR is the part that makes agentic workloads viable at that price. The refusal-modification ban in the license is the tell on what "open" means here: Amazon is distributing a model it keeps final control over, which is the same trusted-partner logic the export regime built around Mythos, now extended to a general-purpose model. Cross-reference Cloudflare's Clairic open-weights release on Monday: two infrastructure companies opened weights this week, and both kept a hand on what the weights may be used for.

### Greenlight moves agent governance out of the prompt

Alongside Ergo, AWS announced Greenlight, an automated-reasoning service for constraining AI agents, now in preview ([AWS](https://aws.amazon.com/greenlight/)). Greenlight derives proposed policies from documents and agent traces, flags conflicts, and after human approval checks tool calls against those rules. Enforcement happens outside the agent's harness, so the agent cannot simply override its own constraints, per a GeekWire report on the launch ([GeekWire](https://www.geekwire.com/2026/with-greenlight-aws-is-using-math-to-keep-ai-agents-from-going-rogue/)).

> 💡 **Insider take — external enforcement is the agent-governance frontier, and it is provable.** A constraint the agent can override is no constraint at all, which is the lesson the week's prompt-injection and malware stories keep teaching. Greenlight moves the rule from the prompt to a layer the agent cannot reach, which is the same direction the coding-agent sandbox work has taken: the defensive frontier is the boundary around the model. Cross-reference Amodei's external-evaluator proposal from Monday: both the lab asking for outside oversight and the cloud building outside-the-harness enforcement are reaching for governance that is structurally outside the thing it governs.

### Trainium3SR and Quick Docs round out the stack

Two further re:Invent moves complete the enterprise picture. AWS announced Trainium3SR, an SRAM-based accelerator that pairs with Trainium3 to speed inference, with Ergo Turbo reaching 2,200 output tokens per second on the combined system; it is in limited preview ([Amazon](https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip)). AWS also opened Quick Docs to preview, an AI-native document workspace that keeps drafts, collaborators, agents and revision context together, with access by request and admissions starting in December ([AWS](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-docs-preview/)).

---

## 🏛️ The Big Picture: the open-weights enterprise stack arrives

A week that began with labs proposing to slow the frontier ended with infrastructure companies opening weights and building the governance to deploy them. The arc runs from voluntary restraint to aggressive distribution, and the distributors are the ones with the silicon, the sales channel and the trust relationship an enterprise buys.

- **November 24 to 26 — the math wave and the governance turn.** OpenAI and Anthropic proved results in theoretical computer science, Google's Cogentic system extended the wave to a third lab, and an unverified cryptanalysis rumor drew a review group before any result was confirmed.
- **November 28 — Cloudflare opens Clairic.** Cloudflare released its Clairic System One extraction models as open weights, an infrastructure company distributing capability rather than gating it.
- **November 30 — China Telecom trains on Ascend.** Xing4.1-Preview, a 285-billion-parameter model, was trained on 8,192 Huawei Ascend 910C accelerators using MindSpore, a large model built without a single Nvidia chip.
- **November 30 — the governance turn.** The cryptanalysis rumor resolved into a galactic, non-breaking result, and both frontier labs published pacing essays, with Anthropic delaying a training run by six weeks.
- **December 1 — Amazon opens Ergo.** Amazon opened Ergo at re:Invent, with an external agent-governance layer, shipped from the cloud with the largest distribution channel in the enterprise market.
- **December 1 — Nvidia opens Nemotron 4.** Nvidia announced its own open-model family for agents, even as its CEO testified on Capitol Hill over the chip diversion the export regime is meant to prevent.

The through-line is that the companies opening weights are the labs pacing themselves. Cloudflare, Amazon and Nvidia are distributing capability, and each is attaching the governance layer that makes distribution acceptable: Cloudflare through its own infrastructure, Amazon through Greenlight's external enforcement, and Nvidia through the export controls its CEO was defending in Congress. The labs asking to slow the frontier and the companies accelerating distribution are the two currents of the same week, and the second is winning on the ground.

> 💡 **Insider take — the open-weights stack is the export regime's complement.** The same week a review group told the world to keep migrating off lattice cryptography, three companies opened model weights, and each wrapped the weights in a control the regulator can live with. Amazon's refusal-modification ban, Nvidia's export-controlled silicon and Cloudflare's infrastructure position are three forms of the same bargain: take the weights, keep the guardrail. The labs proposing to pace the frontier are arguing for a different bargain, where the guardrail sits on capability itself. Which bargain the enterprise market takes is the open question, and Ergo's pricing is the offer that makes it live.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **Amazon Ergo** | Amazon FMR | Open weights, 11T MoE / 55B active, 1M context; $1/$3 per M tokens, 400 tok/s (2,200 turbo), zero data retention on Trainium3 | [AWS](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/) |
| **Nemotron 4 Super** | Nvidia | Announced; open model for coding and knowledge-work agents; expected early 2027 | [Nvidia](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries) |
| **Mistral Multimodal Embed (Clipstral)** | Mistral | Open weight, 1.24B params, Apache 2.0; embeds image, video and multilingual text in a shared space | [Mistral](https://mistral.ai/news/mistral-multimodal-embed/) |
| **Caveling-2-Mini** | Caveman | Post-trained fine-tune of Inkling-2-Mini; keeps 100.5% of base accuracy at xhigh effort, less overthinking | [Caveman](https://caveman.so/news/introducing-caveling-2-mini) |
| **CellGemma** | Google DeepMind | Predicts cell responses to perturbations for cancer research | [Google](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/) |

**Nemotron 4 is a roadmap, not a release.** Nvidia announced the family for long-running coding and knowledge-work agents on December 1, but Nemotron 4 Super is expected in early 2027, with Ultra and Lightning to follow ([Nvidia](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries)). The nearer-term item is Nemotron 3.5 Decision, an 8-billion-parameter model for agent decisions planned for mid-December. Nvidia claims up to 5× higher throughput across coding, math and multilingual benchmarks for Super, a vendor-reported figure with no independent scores yet.

**Mistral's Clipstral is an embedding model, not a chat model.** Mistral Multimodal Embed, codenamed Clipstral, is a 1.24-billion-parameter open-weight model under Apache 2.0 that embeds images, video and multilingual text into a shared space for search, classification and deduplication ([Mistral](https://mistral.ai/news/mistral-multimodal-embed/)). Its performance claims rest on Mistral's own comparison across 37 benchmarks, so treat them as vendor-reported. The open-weight release matters more than the scores: a genuinely multimodal embedder under Apache 2.0 fills a gap the open stack had.

> 💡 **Insider take — the open-weights releases this week share a shape, and it is small and focused.** Ergo, Clipstral and Caveling-2-Mini are each a targeted model for a specific workload (coding, multimodal embedding, less overthinking) rather than a general frontier claim, and two of the three are under permissive licenses. The frontier labs are pacing themselves and the infrastructure companies are shipping focused open weights, which is the split the market is settling on: frontier capability stays gated, and the workhorses go open.

**Caveling-2-Mini trades overthinking for accuracy retention.** Caveman released Caveling-2-Mini, a post-trained fine-tune of Inkling-2-Mini that the maker says keeps 100.5 percent of the base model's accuracy at xhigh reasoning effort across nine text and one-million-token long-context benchmarks while reducing the overthinking that bloats reasoning-token budgets ([Caveman](https://caveman.so/news/introducing-caveling-2-mini)). The thread was sceptical: one commenter called it the worst training writeup they had read, another noted it regressed on most benchmarks and did not compare the fine-tune directly against simply lowering the base model's reasoning level. The 100.5 percent figure drew mockery for exceeding 100, though it reflects benchmark variance rather than a gain.

**CellGemma bets on the biology stack.** Google DeepMind released CellGemma, a model that predicts how cells respond to perturbations to help accelerate cancer research ([Google](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/)). The thread noted it is a small model beating a baseline of predicting the average response, and one commenter placed it in the stack above protein folding: proteins, then pathways, then cells. Google is investing in the biological modelling ladder while the frontier labs chase mathematics and coding, which is a divergence in where each lab thinks the next capability lives.

---

## 💻 AI & Coding

### Cursor becomes Grok Build

SpaceXSI announced on November 30 that Cursor's desktop coding app is becoming Grok Build, with a rewritten Agents Window rolling out in open beta and the core IDE experience unchanged ([Grok](https://grok.com/news/cursor-is-now-grok-build)). The Grok Build TUI is the companion terminal product, now using Cursor's agent harness and adding support for model-agnostic operation, agent coordination, workflows and session memory. The rebrand brings the desktop app and the terminal tool under one name while retaining the harness and model-agnostic posture that made Cursor worth acquiring.

> 💡 **Insider take — the brand says the harness won, and the model became the swappable part.** Keeping model-agnostic operation through a rebrand that puts Grok in the name is the tell: SpaceXSI bought the harness and the distribution, leaving the model as the part you pick last. Cross-reference Amazon Ergo's open weights landing across whichever harness will run them: the coding-surface fight is shifting from whose model is inside the harness to whose harness, governance and distribution a team standardizes on.

### Codex Cloud gains a browser and desktop

OpenAI announced on December 1 that Codex Cloud now supports browser and desktop use for coding tasks, letting an agent build and test features or reproduce bugs inside an OpenAI-managed cloud environment ([OpenAI](https://community.openai.com/t/icymi-codex-cloud-gets-a-browser-and-desktop/1423525)). Users start a task on Codex web or desktop and choose a cloud default environment, with live app preview and SSH access, on Plus, Pro and Business plans. This is computer use inside a cloud coding environment, leaving a personal desktop untouched.

> 💡 **Insider take — the environment is the product now, and the coding surface is becoming a managed computer.** Giving Codex a browser and desktop inside a cloud the agent lives in is the same move Cursor made with Grok Build TUI: the harness is absorbing the whole workstation. Cross-reference Claude Code's release-approval feature from last week: the coding tools are climbing the workflow stack from generation to testing to deployment.

### The hidden cost of a five-minute cache

An analysis from Requesty found that Anthropic's five-minute prompt-cache TTL can make re-caching about 23 percent of a Claude coding bill when a session pauses longer than the cache window, against OpenAI's 30-minute default ([Requesty](https://www.requesty.ai/blog/claude-5-minute-prompt-cache) · [HN](https://news.ycombinator.com/item?id=50717029)). The workaround is a keepalive ping: resend the last request with max_tokens set to zero about every 4.5 minutes, which restarts the cache timer and cut a Claude coding bill 8 to 9 percent net in a replay. Anthropic offers a one-hour cache for twice the five-minute cost, and OpenAI a 12-hour cache for 2.5×, which the thread noted makes the longer TTL the default for sessions with long builds or waits.

The thread's sharpest point was that Claude Code on a subscription defaults to a one-hour cache for the main conversation and five minutes for subagents, so the cost trap bites hardest on the API and on subagent-heavy sessions. One commenter built a CLI that shows what each Cursor agent costs as its context grows.

> 💡 **Insider take — the cache TTL is a tax on pauses, and the keepalive is the workaround the vendor leaves to the user.** A five-minute cache that expires during a compile or a test run is a billing structure that assumes uninterrupted streaming, which is how agentic coding works. Cross-reference DoorDash's cached retrieval gateway from Monday: the cost is migrating from the model into the plumbing between model and session, and the prompt cache is the part of that plumbing Anthropic has priced shortest.

- **Claude Artifacts can become desktop apps.** A Claude update lets users turn Artifacts into Mac and Windows applications, with Tom's Guide noting the installation permissions warrant care because the apps may modify or delete local files ([Tom's Guide](https://www.tomsguide.com/ai/claude/claude-just-got-a-major-update-that-lets-you-build-your-own-desktop-apps-no-coding-required)).
- **Nvidia and Cerebras paired on disaggregated inference.** The multiyear partnership uses Nvidia GB300 NVL72 racks for prompt processing and Cerebras CS-3 systems for token generation, coordinated by Nvidia's Dynamo software, with deployments begun in customer data centres ([Nvidia](https://nvidianews.nvidia.com/news/cerebras-and-nvidia-collaborate-to-accelerate-agentic-inference)).

---

## 🚀 New apps & services

### Apple explores selling through AI chat interfaces

Job listings indicate Apple is exploring ways to let customers discover and buy Apple hardware through emerging agentic platforms, per Axios ([Axios](https://www.axios.com/2026/12/01/apple-retail-products-agentic-commerce)). This is exploratory rather than a confirmed product launch: the listings point to work on commerce infrastructure that would connect AI platforms to Apple's retail catalogue. The signal is that Apple is treating agentic shopping as a distribution surface worth building for, which extends the personal-agent race into commerce even as the trade-secret dispute with OpenAI continues in the courts.

> 💡 **Insider take — agentic commerce is the personal-agent race's revenue layer, and Apple is mapping it early.** A hardware maker building the plumbing for AI chatbots to sell its products is the same logic as Meta putting Muse into Instagram: own the surface the agent reaches the customer through. Cross-reference the OpenAI-Apple counterclaims from last week: the two companies are fighting in court over talent and suppliers while one prepares to sell through the other's agent channel, which is the cooperation-and-competition pattern the personal-agent race keeps producing.

- **AWS Quick Docs** (preview): An AI-native document workspace that keeps drafts, collaborators, agents and revision context together, with access by request and admissions starting in December ([AWS](https://aws.amazon.com/about-aws/whats-new/2026/11/aws-quick-docs-preview/)).

---

## 🔗 Finds

- **Draftmux** (tool): A GUI for polishing the prose a coding agent writes, for developers who want to edit agent output directly without rewriting the prompt ([Draftmux](https://draftmux.raine.dev/)).
- **GoModel** (repo): An open-source AI gateway and LiteLLM alternative with a 23 MB image and low overhead, for teams that want to route, meter and rate-limit model traffic themselves ([GitHub](https://github.com/ENTERPILOT/GoModel/)).
- **Cognitive Surrender** (post): Addy Osmani's essay on what handing thinking over to AI costs the thinker, worth reading for the framing of where deliberate effort still belongs ([Addy Osmani](https://addyosmani.com/blog/cognitive-surrender/)).

---

## 🔁 Still developing

- **GitHub scheduled six more Copilot model retirements for December 14**, following the November 16 retirement of Claude Opus 5, GPT-5.6 Terra and Claude Opus 4.8 ([GitHub](https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/)).
- **z.ai maintains GLM-5.5 is set for December**, while Reuters sources say the roughly 3-trillion-parameter model may slip to the first quarter of 2027 under chip curbs and a distillation crackdown ([Reuters](https://new.streetinsider.com/Reuters/Exclusive-US%2Bchip%2Bcurbs%2C%2Bdistillation%2Bcrackdown%2Bthreaten%2BChinese%2BAI%2Bmodel%2Bdevelopment%2C%2Bsources%2Bsay/27404280.html)).

---

## 👀 What to watch this week

1. **Jensen Huang's public Senate Banking testimony, December 3.** The open hearing on US export controls is scheduled for 10 a.m. ET in Dirksen 106, with Huang as the named witness, a day after his closed-door House interview. The smuggling cases and the China Telecom Ascend training run are the backdrop, and Axios reports a GOP rebuke is already forming.
2. **Copilot model retirements, December 14.** Six more models are scheduled to leave GitHub Copilot, the next cliff after the November 16 retirements.
3. **GLM-5.5 timing.** z.ai says December; Reuters sources say the first quarter of 2027. A dated announcement brings it back to the page on its own merit.
4. **Nemotron 3.5 Decision, mid-December.** The 8-billion-parameter agent-decision model is the nearer-term Nvidia release, ahead of Nemotron 4 Super in early 2027.
5. **The lattice result's follow-through.** Does the Lean formalization get human mathematician verification, and do standards bodies respond to the recommendation to diversify post-quantum designs? A new primary fact brings the cryptanalysis story back as escalating.

---

## 📰 Notable context & opinion

- **"Cryptopocalypse" takes the rollout apart.** An argmin.net essay dissected the cryptanalysis-release episode, calling the communications chaos a publicity outcome and questioning how a more consequential result would leak through the same interfaces ([argmin](https://www.argmin.net/p/cryptopocalypse) · [HN](https://news.ycombinator.com/item?id=50716305)). The thread split between readers who found the essay a clear primer on the episode and those who thought it understated the asymptotic risk the result flagged.
- **Mustafa Suleyman drew a red line.** The Microsoft AI chief argued companies should build models they can reliably align or control, per an Axios interview, adding a third executive voice to a safety chorus that began with Amodei's pacing essay and OpenAI's capability-cap proposal over the weekend ([Axios](https://www.axios.com/2026/12/01/microsoft-ai-ceo-mustafa-suleyman-axios-show)).
- **Google faces a schools AI lawsuit.** Parents sued over Google's AI in education products amid school-district restrictions on student use of generative AI, and Google says its classroom tools are designed to support learning and that educators can manage access ([AP](https://apnews.com/article/google-schools-ai-lawsuit-lausd-a3b8f1b853c318cfc2d34a5c29cb77ae)).
- **Adronite chained four Linux flaws with Claude Haiku.** A startup said it used Claude Haiku 4.5 with its analysis tools to connect four Linux vulnerabilities into a potential critical attack path, with Linux developers issuing patches, per Axios ([Axios](https://www.axios.com/2026/12/01/linux-bugs-cyber-threats-adronite)).
