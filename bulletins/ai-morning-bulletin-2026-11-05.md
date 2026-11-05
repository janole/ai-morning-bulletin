---
title: "AI Morning Bulletin — 2026-11-05"
headline: AI Found 948 Kernel Flaws as the Labs Bought the Agent Stack
teaser: >-
  An OpenAI cyber model turned its vulnerability pipeline on the Linux kernel in one
  automated run, generating patches for human review. The same day, Meta bought Conductor
  and OpenAI bought a git-infrastructure provider. Moonshot's promised Kimi K3.1 Pro open
  weights landed alongside a new American-made open-weight coding model.
description: >-
  OpenAI's cyber model found 948 Linux kernel flaws in one run; Meta acquired Conductor; OpenAI bought Pierre Computer; Kimi K3.1 Pro weights landed.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["openai", "open-weights", "coding-agents", "security"]
coverage:
  - id: openai-cyber-model-linux-lpe
    line: OpenAI's upcoming cyber model found 948 local privilege-escalation vulnerabilities in the Linux kernel in a single 1.2-million-dollar API run, generating candidate patches for human review across 2.8 million lines of kernel code.
    url: https://openai.com/index/a-thousand-fewer-paths-to-root/
    status: new
  - id: kimi-k31-pro
    line: Moonshot released Kimi K3.1 Pro's open weights on HuggingFace as promised, a 2.8-trillion-parameter MoE model with 104 billion active parameters, a 1 million-token context and a MoonViT-V2 vision encoder.
    url: https://huggingface.co/moonshotai/Kimi-K3.1-Pro
    status: escalating
  - id: ripple-65b-preview
    line: Ricursive Intelligence released Ripple-65B Preview, a 65-billion-parameter dense US open-weight model scoring 80.52 on Terminal-Bench 2.1 under Apache 2.0, derived from a proprietary chip-design model.
    url: https://www.ricursive.com/ripple
    status: new
  - id: conductor-meta-acquisition
    line: Meta acquired Conductor, the coding-orchestration startup founded by Charlie Holtz, with cloud shutdown set for November 20 and the team joining to build a next interface expected early next year.
    url: https://www.conductor.build/announcement
    status: new
  - id: openai-pierre-acquisition
    line: OpenAI acquired Pierre Computer Company, a git-infrastructure provider founded by the original Bootstrap developers whose Code.Storage powers agentic workloads for Lovable, Bolt, Amp and others.
    url: https://openai.com/index/openai-to-acquire-pierre/
    status: new
  - id: anthropic-flashprove-inference
    line: Anthropic published FlashProve, an open-source prototype using zkSNARKs to prove which committed model weights generated a response, at 70 to 95 times the compute cost of ordinary inference on a 400-billion-parameter model.
    url: https://www.anthropic.com/research/provable-inference
    status: new
  - id: openai-images-2-6
    line: OpenAI shipped Images 2.6 with Flare and Sunburst API models, adding animated GIF and SVG output and reporting 50 percent faster generation at the same per-token price.
    url: https://openai.com/index/introducing-images-2-6/
    status: new
  - id: revolut-self-hosted-coding
    line: Revolut cut AI coding inference costs by roughly 90 percent by self-hosting GLM models on 56 Nvidia B200 GPUs for about 2,000 engineers, keeping Claude and Codex for harder tasks, per The Register.
    url: https://reveneau.com/ainews/revolut-self-hosted-glm-5-3-56-b200-coding-costs-90-percent
    status: new
  - id: tencent-hy4
    line: Tencent launched Hy4, a productivity and agent model adding visual understanding and computer use, with the 770-billion-parameter MoE preview architecture documented and weights plus system cards due in the coming days.
    url: https://hy.tencent.ai/research/hy4
    status: new
  - id: ieee-ai-technical-debt
    line: An IEEE Spectrum article argued AI is forcing the payoff of 40 years of technical debt as models find and exploit vulnerabilities in legacy code, drawing the day's largest HN discussion.
    url: https://spectrum.ieee.org/ai-in-cybersecurity-php2shell-vulnerability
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
  - id: claude-code-opus48-fast-mode-deprecation
    line: Claude Code deprecated Opus 4.8 fast mode with removal set for November 30, directing users to migrate to Opus 5.5.
    url: https://github.com/anthropics/claude-code/releases
    status: carryover
  - id: qwen-4-next-week
    line: Alibaba Cloud's CTO reportedly told an Amsterdam event that Qwen 4 is coming next week, with no official launch date announced.
    url: https://emergent.sh/news/alibaba-teases-qwen4-lineup-apsara-due-next
    status: carryover
  - id: postman-auto-installs-agent-plugins
    line: Postman Desktop silently installed its Claude Code and OpenAI Codex plugins during an existing-user upgrade, and Postman's head of product said the company will make opt-in clearer.
    url: https://github.com/postmanlabs/postman-app-support/issues/14370
    status: carryover
finds:
  - id: gauge-docs-cli
    kind: tool
    title: "Gauge"
    line: An open-source CLI that recursively improves your documentation for coding agents, running a hillclimbing loop of agent tasks, transcript analysis and doc-variant testing so Claude Code and Codex find less friction in your product's docs.
    url: https://github.com/gauge-sh/gauge-cli
  - id: phonon-webgpu-tts
    kind: repo
    title: "Phonon"
    line: A 44 MB text-to-speech model running on WebGPU at 115 times real time, with live word timings read from an attention head, proving human-quality speech from a file smaller than a song.
    url: https://github.com/blixt/phonon
  - id: codemap-go-repo
    kind: repo
    title: "Codemap"
    line: A one-page interactive map of any Go repository, rendering its package structure and call graph in a single navigable view for quick orientation in an unfamiliar codebase.
    url: https://github.com/peterretief/codemap
---
# ☀️ AI Morning Bulletin — Thursday, 2026-11-05

> *AI found 948 paths into the Linux kernel in one morning, and two labs bought the infrastructure their agents depend on.*

---

## TL;DR — the 60-second version

- **An OpenAI cyber model found 948 local privilege-escalation vulnerabilities in the Linux kernel** in a single $1.2 million API run, generating candidate patches for human review across 2.8 million lines of code ([openai.com](https://openai.com/index/a-thousand-fewer-paths-to-root/)).
- **Moonshot released Kimi K3.1 Pro's open weights as promised**, a 2.8-trillion-parameter MoE model scoring near Opus 5.5 on Terminal-Bench 4.0 and topping the comparison table on SWE Marathon and HLE-Full ([HuggingFace](https://huggingface.co/moonshotai/Kimi-K3.1-Pro)).
- **Ricursive Intelligence released Ripple-65B Preview**, a 65-billion-parameter dense open-weight model scoring 80.52 on Terminal-Bench 2.1 under Apache 2.0 ([ricursive.com](https://www.ricursive.com/ripple)).
- **Meta acquired Conductor**, the coding-orchestration startup founded by Charlie Holtz, with cloud shutdown set for November 20 and the team joining to build a next interface ([conductor.build](https://www.conductor.build/announcement)).
- **OpenAI acquired Pierre Computer Company**, a git-infrastructure provider whose Code.Storage powers agentic workloads for Lovable, Bolt, Amp and others, founded by the original Bootstrap developers ([openai.com](https://openai.com/index/openai-to-acquire-pierre/)).
- **Anthropic published FlashProve**, a cryptographic scheme for proving which model weights generated a response, at 70 to 95 times the compute cost of ordinary inference ([anthropic.com](https://www.anthropic.com/research/provable-inference)).
- **OpenAI shipped Images 2.6**, adding animated GIF and SVG output with Flare and Sunburst API models and reporting 50 percent faster generation ([openai.com](https://openai.com/index/introducing-images-2-6/)).
- **Revolut cut AI coding costs by roughly 90 percent** by self-hosting GLM models on 56 Nvidia B200 GPUs for about 2,000 engineers, keeping Claude and Codex for harder tasks, per The Register ([Reveneau](https://reveneau.com/ainews/revolut-self-hosted-glm-5-3-56-b200-coding-costs-90-percent)).
- **Tencent launched Hy4**, a productivity and agent model adding visual understanding and computer use, with weights and system cards due in the coming days ([hy.tencent.ai](https://hy.tencent.ai/research/hy4)).

---

## 🔮 The strategic read

1. **The open-weights coding frontier now has a jurisdictional axis, and it was not drawn on performance.** Three open-weight models landed in one morning: Kimi K3.1 Pro (Moonshot, China), Ripple-65B (Ricursive, US) and Tencent Hy4 (China). The HN thread on Ripple was explicit about why a dense model made in America matters: commenters in regulated industries said they are "explicitly prohibited from using models from companies not under the jurisdiction of the United States." The SOTA claim is narrowed to "US open-weight" because Qwen 3.8 Flash Next scores higher on the same benchmark, and the thread called the omission of Qwen from the comparison table a tell. The consequence is that open-weights choice is now a procurement decision with a jurisdiction attached, and Revolut's 90 percent cost cut by running GLM on its own 56-B200 cluster is the enterprise pull that makes the category real.

2. **AI security flipped from a threat narrative to an infrastructure narrative this week.** An autonomous pipeline turned the Linux kernel's privilege-escalation surface into reviewable patches; IEEE Spectrum argued AI is forcing 40 years of technical debt to be paid; and Anthropic's FlashProve tries to prove which model served a given response. The throughline is that AI is now both the tool finding vulnerabilities in old code and the tool proving trust in new code, and the bottleneck is the human reviewer who must verify what AI found. Yesterday's edition named verification as the scarce resource; today it multiplied across security, open-weights delivery and model identity.

3. **The agent infrastructure layer is consolidating through acquisition.** Meta bought Conductor (coding orchestration) and OpenAI bought Pierre Computer Company (git at scale) on the same day, and the Conductor thread's response was users reverse-engineering the product within hours. The labs are vertically integrating the agent stack: models, coding surfaces, orchestration, and now the version-control infrastructure that stores what agents produce. The independent tooling layer that competed with the labs' own products is being absorbed, and the thread's migration conversation (T3, Orca, Herdr, Stencil's Tern) is the market's answer to a supply that just contracted.

---

## 🏛️ The Big Picture: the week AI became the maintenance layer

The week began with AI operating on AI and ended with AI operating on the world's infrastructure. The timeline:

- **November 1 to 2 — mathematics reckons with AI.** Terence Tao posted that mathematics has changed, then followed with an argument for "egoless mathematics" in the AI era ([Tao](https://terrytao.wordpress.com/2026/11/02/egoless-mathematics-in-the-ai-era/)).
- **November 3 — the claim and the rebuttal.** MIT CSAIL's weight-space-programming post said GPT-6 Astra read and rewrote Qwen weights; Matthew Honnibal called it an established steering-vector fix; Simon Willison reproduced weight interpretation on a laptop ([honnibal.dev](https://honnibal.dev/blog/astra-read-write-misleading)).
- **November 3 — the consent breach.** Postman Desktop silently installed its Claude Code and Codex plugins during an upgrade ([GitHub issue](https://github.com/postmanlabs/postman-app-support/issues/14370)).
- **November 4 — the open-weights frontier delivered.** Moonshot's Kimi K3.1 Pro weights landed as promised; Ripple-65B claimed the domestic coding-model crown; Tencent Hy4 launched with computer use.
- **November 4 — AI as the maintenance layer.** An OpenAI cyber model found 948 Linux kernel LPEs in one run; IEEE Spectrum framed the broader arc of AI forcing decades of technical debt to surface ([IEEE Spectrum](https://spectrum.ieee.org/ai-in-cybersecurity-php2shell-vulnerability)).
- **November 4 — the labs bought the plumbing.** Meta bought the orchestration startup Conductor and OpenAI bought the git-infrastructure company Pierre Computer, absorbing the orchestration and version-control layers their agents depend on.

### The 948 LPEs — what the pipeline did

OpenAI's cybersecurity team published an account of an autonomous vulnerability-discovery, exploitation and patching pipeline run in mid-October with an upcoming cyber model ([openai.com](https://openai.com/index/a-thousand-fewer-paths-to-root/) · [HN](https://news.ycombinator.com/item?id=50372929)). The pipeline narrowed its audit to 5,034 targets, about 2.8 million lines or 7 percent of the Linux kernel. Agents produced 2,308 candidate findings; in isolated virtual machines the system reproduced 1,724, then generated 1,169 working local privilege-escalation exploits and 291 information-leak proofs of concept. After variant analysis, OpenAI counted 948 distinct LPEs and generated candidate patches for each. The run cost $1,213,430 in API credits, about $1,279 per distinct LPE, over a 10-day scan and analysis period.

The count needs qualifiers. These are local privilege escalations: an attacker needs some local foothold first, and they are not 948 remote, unauthenticated takeovers. The 948 is the number of distinct LPEs for which the system developed exploits and candidate patches, not a claim that 948 fixes have been merged. OpenAI says hundreds of critical reports and patches have been sent to maintainers through its Patch the Planet partners, and it observed 61 LPEs patched upstream, 43 with staging patches and 299 being publicly discussed during the scan, figures that include work by the wider community. The post also reports 10 exploitation techniques it believed were novel in a sample of 166 exploits, but withheld their technical details. A July comparison run with GPT-5.6 Sol produced 166 unique LPEs at a reported API cost of $513,690.

The HN thread's sharpest line came from the post itself: "having access to a low-privileged account on an operating system, that isn't up-to-date on its latest available patches should be considered functionally equivalent to root access for a well-resourced threat actor." Commenters split between alarm at the volume and scepticism that the count represents distinct techniques rather than variants of a smaller set. One commenter drew an analogy to SQL injection, where thousands of ways to ruin a database are all one vulnerability.

### The IEEE arc

IEEE Spectrum's piece, which drew the day's largest HN thread, frames the same force from the defense side ([IEEE Spectrum](https://spectrum.ieee.org/ai-in-cybersecurity-php2shell-vulnerability) · [HN](https://news.ycombinator.com/item?id=50364336)). The article takes PHP2Shell as the worst offender of the present wave of AI-exposed vulnerabilities, and a commenter in the thread argued the related HTTP2Shell and Brotli2Shell cases were worse, with the flaw sitting in the code for eight years and fix-in-git for eight months while multiple independent researchers pointed it out. The thread's division was between those who see AI forcing a long-overdue cleanup and those who see an endless treadmill of feature-neutral fix-work, where each non-trivial change carries the risk of new issues.

> 💡 **Insider take — the maintenance layer is the new frontier, and it is unfunded.** OpenAI spent $1.2 million in API credits to find 948 kernel flaws; the Linux kernel's maintainers verify those patches for free. The asymmetry is the story. AI has made vulnerability discovery cheap enough to industrialize, but vulnerability verification is still a human job done by a small group of maintainers who are, as PostgreSQL core developer Robert Haas wrote last week, "completely overwhelmed." The same pattern runs through the open-weights releases: three models landed in one morning, and the community is donating the third-party benchmarks that will say whether the vendor-reported scores hold. The labs can industrialize discovery; they cannot industrialize the review that makes discovery useful.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **Kimi K3.1 Pro** | Moonshot | Open weights released; 2.8T MoE, 104B active; near Opus 5.5 on Terminal-Bench | [HuggingFace](https://huggingface.co/moonshotai/Kimi-K3.1-Pro) |
| **Ripple-65B Preview** | Ricursive | US open-weight dense 65B; Terminal-Bench 2.1 = 80.52; Apache 2.0 | [ricursive.com](https://www.ricursive.com/ripple) |
| **Tencent Hy4** | Tencent | Launched with visual understanding and computer use; weights due in coming days | [hy.tencent.ai](https://hy.tencent.ai/research/hy4) |
| **Images 2.6** (Flare/Sunburst) | OpenAI | 50 percent faster; GIF + SVG output; same per-token price | [openai.com](https://openai.com/index/introducing-images-2-6/) |
| **OpenAI cyber model** (upcoming) | OpenAI | Found 948 Linux kernel LPEs in one $1.2M run | [openai.com](https://openai.com/index/a-thousand-fewer-paths-to-root/) |
| **FlashProve** | Anthropic | zkSNARK proof of which weights served a response; 70 to 95x compute overhead | [anthropic.com](https://www.anthropic.com/research/provable-inference) |

### Kimi K3.1 Pro — the promised weights land

As covered Wednesday: Moonshot promised Kimi K3.1 Pro's open weights by November 4, with cyber-related training data stripped before release. The weights are now on HuggingFace ([HuggingFace](https://huggingface.co/moonshotai/Kimi-K3.1-Pro) · [HN](https://news.ycombinator.com/item?id=50366999)). The model is a mixture-of-experts architecture with 2.8 trillion total parameters and 104 billion activated per token, 93 layers, 896 experts selecting 16 per token, and a 1,048,576-token context. It takes text and image input through a 401-million-parameter MoonViT-V2 vision encoder. The weights ship in MXFP4 with MXFP8 activations, and the model card recommends vLLM, SGLang or TokenSpeed for serving. Its license is Moonshot's Kimi K3.1 Pro License, so "open-weight" does not mean unrestricted use, as a commenter in the thread was quick to note.

The benchmarks are vendor-published and mixed. Kimi K3.1 Pro scores 65.7 on Terminal-Bench 4.0, close to Opus 5.5 at 66.4 and ahead of GPT-6 Astra at 58.2. It tops the comparison table on SWE Marathon v1.1 at 51.7, HLE-Full with tools at 70.0, and OfficeQA Pro v2 at 64.4. It trails on GPQA-Diamond at 94.2 versus GPT-6 Astra's 96.1, and on BenchCAD with tools at 92.7 versus Opus 5.5's 96.2. The card also reports cybersecurity results: 74.7 on ExploitBench and 20.7 on ExploitGym. Moonshot notes that results generally use maximum reasoning effort and that some comparison scores use different evaluation sources or harnesses.

The thread's reception was divided. One commenter reported strong results in their own testing, pushing back on the "benchmaxxed" framing that circulated in the thread. Another pointed to third-party inference providers already hosting the model on OpenRouter, with Together appearing to achieve double the throughput of Moonshot's own endpoint at the same price point. A commenter flagged the Register article about Revolut self-hosting GLM as the real audience for these releases: companies, not individuals, who need frontier-class inference on their own hardware.

### Ripple-65B Preview — US open-weight coding

Ricursive Intelligence released Ripple-65B Preview, a 65-billion-parameter dense Transformer pretrained from scratch on 12 trillion tokens ([ricursive.com](https://www.ricursive.com/ripple) · [HN](https://news.ycombinator.com/item?id=50369925)). The architecture is "thin and deep": 80 layers and a 5,120-wide model dimension, designed with NVIDIA hardware in mind. The Apache 2.0 release includes BF16 instruction-tuned and base checkpoints plus an NVFP4 instruction-tuned version. Ricursive describes itself as a full-stack AI lab focused on AI-assisted chip design, and says Ripple is a general-purpose release derived from a proprietary model used in its chip-design platform.

The headline score is 80.52 on Terminal-Bench 2.1, which Ricursive compares with 80.1 for Reflection Beam, 76.4 for Muse Spark Open, 63.8 for Inkling and 56.4 for Nemotron 3 Ultra. The model card also lists 79.1 on SWE-bench Pro v2.0 Hard, 76.5 on SWE-bench Verified, and 44.3 on DeepSWE 1.1. The qualification is significant: Ripple does not lead the company's own table on several other coding and agentic measures. Reflection Beam scores higher on SWE-bench Verified, SWE-bench Pro v1.0 and DeepSWE; Muse Spark Open scores higher on SWE-bench Pro v2.0 Hard. Ricursive reached the Terminal-Bench result with 1.4 million RL rollouts and estimates total R&D cost at $32 million, both company-reported figures.

The thread was blunt about the SOTA claim. A commenter catalogued the narrowing: state of the art for a subset of benchmarks, for models of a certain size, for open models, for models made in the US specifically. Another noted that Qwen 3.8 Flash Next scores 84.3 on the same Terminal-Bench 2.1, making Ripple's 80.52 not the global open-weight leader. A commenter in a regulated industry offered the counter: "there are several situations where some of us are explicitly prohibited from using models from companies not under the jurisdiction of the United States," which makes the US-made distinction a real procurement category even when the model is not the global best.

> 💡 **Insider take — the SOTA claim is a procurement argument, and the thread proved it.** Ricursive narrowed the claim to "US open-weight" because Qwen scores higher, and the thread's regulated-industry commenters explained why that narrowing is the product, not the defect. A company that cannot use Qwen or Kimi needs a US-made open-weight coding model, and Ripple is the first dense model at this size that fits the bill. The deeper signal is Ricursive's origin: a chip-design lab releasing a general coding model derived from its proprietary EDA tool. The same hardware-design-to-general-coding pipeline that OpenAI and Synopsys have been building from the top down is being built from the bottom up by a startup, and the open weights are the byproduct.

### Tencent Hy4 — productivity and computer use

Tencent launched Hy4, the latest model in its Hunyuan line, aimed at productivity and agent tasks including coding, office work, research and operating software through a computer interface ([hy.tencent.ai](https://hy.tencent.ai/research/hy4) · [HN](https://news.ycombinator.com/item?id=50365780)). The release adds visual understanding and computer use, covering both CLI and GUI. The preview architecture, documented on GitHub, is a 770-billion-parameter MoE with 49 billion active per token, 78 layers, 256 routed experts and Gated DeepSeek Sparse Attention with a 1 million-token context. Tencent says model weights and system cards are due in the coming days. In Tencent's internal blind evaluation of 203 engineering tasks rated by 163 experts, the Hy4 preview averaged 2.99 out of 4 versus 2.92 for GLM-5.3 and 2.94 for Kimi K3, a company-run comparison.

### Images 2.6 — faster, with caveats

OpenAI shipped Images 2.6 on November 4, with two API models: Flare, optimized for speed, and Sunburst, aimed at detailed work and consistency across edits ([openai.com](https://openai.com/index/introducing-images-2-6/) · [HN](https://news.ycombinator.com/item?id=50372945)). OpenAI reports generation is 50 percent faster, with Flare producing an image in as little as six seconds at low quality, an OpenAI-reported figure. The release adds animated GIF generation from prompts or images, and SVG output through the Image API.

The thread was unimpressed. A commenter argued image generation has plateaued while coding models improved massively, and another was surprised by the upvote count for what they called "literally the same as what we've had the past 1.5 years." A commenter dug into the pricing: per-token prices are unchanged between 2.5 and 2.6, but the image-pricing calculator shows a quadrupling of token usage at low and medium quality settings, so the effective cost per image rises even as the per-token rate holds.

### Anthropic FlashProve — proving which model ran

Anthropic published FlashProve, an open-source research prototype that uses zkSNARKs to prove a particular committed set of weights generated a given response, without revealing those weights ([anthropic.com](https://www.anthropic.com/research/provable-inference) · [HN](https://news.ycombinator.com/item?id=50368626)). The provider publishes a cryptographic commitment binding it to one exact set of weights; for a prompt and response, it generates a zkSNARK proving the committed model produced those tokens; a user or auditor checks the proof without possessing the weights. On 4-bit Llama 4 Maverick, a 400-billion-parameter MoE model, Anthropic reports about 110 tokens per second for proof generation on one H100, with proofs of roughly 19 MB per 1,024-token request and verification taking 17 seconds on a 24-thread CPU. Proving uses about 70 to 95 times the GPU time of ordinary vLLM inference.

The thread's consensus was sceptical of the utility. A commenter argued the property it attests is table stakes: it tells you the provider did not swap in a cheaper model or get man-in-the-middled, but it does not tell you your data was not exfiltrated or that the answer is useful. Another noted that if you do not trust the provider, "it's game over really," because you are already giving them private data. A MARS fellow commented that the work is built on VerInf, their prior research, with what they described as "very little attribution," a provenance claim from one researcher rather than an established dispute. Anthropic released the code, documentation and Lean proofs under Apache 2.0.

> 💡 **Insider take — the use case is regulatory compliance.** FlashProve's 70 to 95x compute overhead means no provider will run it for every request. The use case that justifies the cost is an audit: a regulator or enterprise auditor demands proof that the model it approved is the one that served a critical response, and the provider generates a proof for that one request. The thread's readers are right that a consumer does not need this, but a regulator does, and Anthropic's own framing leans into the regulatory angle. The limitation the thread flagged is real: the proof covers an integer-arithmetic model with greedy decoding, so ordinary floating-point or sampled inference may not match, and a provider could run quantized weights for the unsigned requests and true weights only when a proof is demanded.

---

## 💻 AI & Coding

### Meta acquires Conductor

Meta acquired Conductor, the AI coding-orchestration startup founded by Charlie Holtz, who said the team is joining to work on a "next interface" with something expected early next year ([conductor.build](https://www.conductor.build/announcement) · [HN](https://news.ycombinator.com/item?id=50369503)). TechCrunch and Axios confirmed the acquisition; price and terms were not disclosed. The shutdown schedule is immediate: new sign-ups and downloads stopped on November 4, Conductor Cloud goes read-only on November 13 and shuts down on November 20 with cloud user data deletion beginning the same day. The local app continues for now, with new models and critical bug fixes expected until it begins winding down in early 2027.

The thread's response was a rapid migration conversation. Heavy users who had just committed to Conductor's cloud setup reported moving to T3, Orca and Herdr. A commenter noted their team had already forked and reverse-engineered the project, including the Passport feature, within hours of the announcement, attributing the speed to LLM-assisted development. Another observed that the number of alternatives promoted by their founders in the thread showed there is no moat in coding-orchestration tools. The thread drew a parallel to Cloudflare's acquisition of Deno, which also hid the shutdown at the bottom of the announcement.

### OpenAI acquires Pierre Computer Company

OpenAI acquired Pierre Computer Company, a provider of git infrastructure at scale ([openai.com](https://openai.com/index/openai-to-acquire-pierre/) · [HN](https://news.ycombinator.com/item?id=50366863)). Pierre was founded by Jacob Thornton and Mark Otto, the original Bootstrap developers, and its Code.Storage product powers what the announcement calls the largest agentic workloads in the industry, storing code and machine-generated artifacts for Lovable, Poke, Anything, Bolt, Amp, Parahelp and others. The acquisition connects to OpenAI's Pando engineering account, its Git-compatible monorepo backend built with Codex, which was covered in Wednesday's edition. A commenter linked a teardown showing Codex was already using Pierre's libraries, making the acquisition a formalization of an existing dependency. Mitchell Hashimoto, founder of HashiCorp, has been a public fan of Pierre and reportedly an investor.

> 💡 **Insider take — the labs are buying the agent stack's storage layer, and the pattern is consolidation.** Two acquisitions in one day, each absorbing a different layer: Conductor is the orchestration that coordinates multiple coding agents, and Pierre is the version control that stores what they produce. OpenAI already built Pando for its own monorepo; buying Pierre gives it the same infrastructure as a product for the coding-agent companies that depend on it. The signal for the independent ecosystem is that the plumbing layer is being absorbed by the model providers, and a startup whose customers are other coding-agent startups now belongs to the lab whose model those agents run on.

### Revolut self-hosts GLM and cuts coding costs 90 percent

The Register reported that British fintech Revolut cut AI-coding inference costs by roughly 90 percent after making a self-hosted open model its default for about 2,000 engineers (per The Register, via [Reveneau](https://reveneau.com/ainews/revolut-self-hosted-glm-5-3-56-b200-coding-costs-90-percent)). Revolut reportedly runs GLM models on 56 Nvidia B200 GPUs, with Claude Code and Codex remaining available for harder tasks. The cost and productivity figures come from Revolut's own reporting, not an independent audit.

The story surfaced from the Kimi K3.1 Pro HN thread, where a commenter linked the Register article as evidence that large open-weight releases are aimed at companies, not individuals. A frontier-class model served on 56 B200s is within reach of a well-capitalized enterprise, and the cost arithmetic favours self-hosting for high-volume coding work even when the hosted frontier model is more capable per call.

> 💡 **Insider take — the self-hosting economics arrive for coding, and GLM is the tell.** Revolut chose GLM, a Chinese model, for a British fintech subject to UK and EU regulation. The jurisdictional thread from the strategic read runs both ways: US-procurement-compliant shops need Ripple, but a London bank chose the model that cut its bill the most, regardless of origin. The 56 B200s are the entry ticket, and at roughly $2 million per node, the capital cost pays back in months for a 2,000-engineer organization spending Claude Code rates. The frontier labs' margin on coding inference is where this bites, and it is the same margin compression the routing layer has been driving from below.

---

## 🚀 New apps & services

### Kino AI — code-first collaborative video editing

Kino (YC S23) launched an AI media manager and video editor built on Remotion, where all editing, motion graphics, timeline dragging and teammate comments are expressed as code ([kino.ai](https://kino.ai) · [HN](https://news.ycombinator.com/item?id=50368804)). The product is code-first and collaborative: colleagues and coding agents such as Codex and Claude Code can work on the same timeline, with review notes and footage in one place. The founder described having five agents editing a timeline concurrently while a collaborator's swarm worked further down, with one agent rotoscoping for visual effects and an LLM color-grading media through LUT support. Custom decoders handle professional codecs including ProRes, BRAW and R3D, so a 250 GB ProRes clip can be dragged directly into a timeline. The full editor is free; Pro is $25 per editor per month and adds unlimited MCP tool calls, share links and more storage.

---

## 🔗 Finds

- **Gauge** (tool): An open-source CLI that recursively improves your documentation for coding agents, running a hillclimbing loop of agent tasks, transcript analysis and doc-variant testing so Claude Code and Codex find less friction in your product's docs ([GitHub](https://github.com/gauge-sh/gauge-cli)).
- **Phonon** (repo): A 44 MB text-to-speech model running on WebGPU at 115 times real time, with live word timings read from an attention head, proving human-quality speech from a file smaller than a song ([GitHub](https://github.com/blixt/phonon)).
- **Codemap** (repo): A one-page interactive map of any Go repository, rendering its package structure and call graph in a single navigable view for quick orientation in an unfamiliar codebase ([GitHub](https://github.com/peterretief/codemap)).

---

## 🔁 Still developing

- **The November 12 double cliff:** Anthropic's prohibition on sustained cruel behavior toward its models takes effect, and OpenAI's direct model-access agreement with Cursor ends the same day ([The Verge](https://www.theverge.com/ai-artificial-intelligence/1008100/anthropic-new-usage-policy-abuse-claude), [Tom's Guide](https://www.tomsguide.com/ai/openai-is-leaving-cursor-in-november-here-are-your-3-options)).
- **GitHub Copilot retires Opus 5 and GPT-5.6 Terra on November 16**, per a coding-tools roundup; watch whether it lands and what replaces the two models ([roundup](https://oday-bakkour.com/blog/series/ai-coding-news)).
- **Opus 4.8 fast mode removal is set for November 30**, giving Claude Code users a four-week migration window to Opus 5.5 ([GitHub](https://github.com/anthropics/claude-code/releases)).
- **Qwen 4 is reportedly coming next week**, per Alibaba Cloud's CTO at an Amsterdam event, with no official launch date announced ([Emergent](https://emergent.sh/news/alibaba-teases-qwen4-lineup-apsara-due-next)).
- **Postman said it will make its agent-plugin opt-in clearer** after silently installing Claude Code and Codex plugins during an upgrade; watch for a clearer opt-in shipping and whether more enterprises decertify it ([GitHub issue](https://github.com/postmanlabs/postman-app-support/issues/14370)).

---

## 👀 What to watch this week

1. **The November 12 double cliff.** Anthropic's cruelty ban and OpenAI's Cursor cutoff land together; does the Opus safeguard backlash move users far enough to show in numbers, and does Cursor secure replacement access?
2. **Qwen 4 reportedly next week.** Does Alibaba confirm a date, and does the model land before the November 12 cliff takes the week's attention?
3. **GitHub Copilot retires Opus 5 and GPT-5.6 Terra on November 16.** Does it land, and what replaces the two models in Copilot's lineup?
4. **The 948 Linux kernel LPEs.** How many patches are merged, and does the volume of AI-found vulnerabilities shift how maintainers triage and verify?
5. **Tencent Hy4 weights and system cards.** Promised in the coming days; watch whether the final architecture matches the preview's 770-billion-parameter MoE and whether independent benchmarks land.

---

## 📰 Notable context & opinion

- **"AI is forcing us to pay off 40 years of technical debt"** (IEEE Spectrum) frames the defense side of the same force OpenAI's 948-LPE run shows on offense, and the thread divided between those who see a long-overdue cleanup and those who see an endless treadmill of fix-work ([IEEE Spectrum](https://spectrum.ieee.org/ai-in-cybersecurity-php2shell-vulnerability) · [HN](https://news.ycombinator.com/item?id=50364336)).
- **Ask HN: What's your current AI agentic setup?** drew a long thread of practitioners sharing which subscriptions, APIs, harnesses and agent platforms they use day to day, a snapshot of the tooling landscape that the day's acquisition news is reshaping from above ([HN](https://news.ycombinator.com/item?id=50366117)).
- **"Basically no one is using AI agents for their DoorDash orders"** (Ars Technica) reports that outside AI agents have led to only hundreds of DoorDash orders so far, a counter-narrative to the agent-adoption hype the week's model and coding news runs on ([Ars Technica](https://arstechnica.com/ai/2026/10/doordash-says-outside-ai-agents-have-only-led-to-hundreds-of-orders-so-far/) · [HN](https://news.ycombinator.com/item?id=50338474)).
