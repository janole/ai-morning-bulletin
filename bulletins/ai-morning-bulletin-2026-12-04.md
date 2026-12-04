---
title: "AI Morning Bulletin — 2026-12-04"
headline: Open Weights Catch Up as the Closed Frontier Hits Headwinds
teaser: >-
  Alibaba's Qwen4-35B-A3B landed alongside a fully open European base model and a
  MiniMax release on domestic Chinese silicon, putting the open-weight gap at months
  rather than years. The same morning, Jensen Huang struggled through Senate
  testimony and OpenAI's capital raise was reported cut from thirty to twenty
  billion, pressing the closed frontier on capital as the open one surged.
description: >-
  Qwen4-35B-A3B, a European open model, and MiniMax-M4 on Huawei chips landed as
  Jensen Huang faced the Senate and OpenAI's round was cut to $20B.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["open-weights", "nvidia", "regulation", "qwen"]
coverage:
  - id: qwen4-35b-a3b
    line: Alibaba's Qwen team released Qwen4-35B-A3B, an open-weight mixture-of-experts model with about 35 billion total and 3.8 billion active parameters, supporting text, images and video with a 1-million-token context window under Apache 2.0.
    url: https://huggingface.co/Qwen/Qwen4-35B-A3B
    status: new
  - id: prelude-9b-european-model
    line: OpenEuroLLM released Prelude 9B, a fully open-source dense base model trained on the Leonardo supercomputer with 1,024 GPUs, publishing checkpoints, training data and code under Apache 2.0.
    url: https://openeurollm.eu/blog/prelude-announcement
    status: new
  - id: minimax-m4
    line: MiniMax released M4, an open-weight natively multimodal mixture-of-experts model trained on Huawei 950DT and T-Head Zhenwu chips, reporting three times the throughput of Kimi K3.1 on Nvidia GB300 at 100 tokens per second.
    url: https://github.com/MiniMax-AI/MiniMax-M4
    status: new
  - id: nvidia-chip-smuggling-china
    line: Jensen Huang testified publicly to the Senate Banking Committee and acknowledged that some computers containing Nvidia chips had been smuggled to China, while saying Nvidia had no proof that Singapore-based Megaspeed diverted chips, with senators challenging his credibility.
    url: https://apnews.com/article/da122cf25a7d0532bc2c5c2cf8b04634
    status: escalating
  - id: openai-fundraising-struggle
    line: The Financial Times reported OpenAI is struggling to close a funding round of up to 20 billion dollars, cut from an original 30 billion dollar target, as investors question valuation and capital needs.
    url: https://ca.investing.com/news/stock-market-news/openai-struggles-to-close-20-bln-round-as-investors-fret-over-valuation--report-93CH-4986963
    status: new
  - id: anthropic-claude-personal-finance
    line: Anthropic launched Personal Finance in Claude, a feature for connecting accounts, tracking spending and budgeting inside Claude.
    url: https://claude.com/resources/articles/introducing-personal-finance-in-claude
    status: new
  - id: deepseek-flash-single-gpu
    line: Axel Labs reported running the unmodified 748-billion-parameter DeepSeek-v4.1-Flash on a single RTX 4090.
    url: https://axel-labs.com/research/deepseek-v4-1-flash-on-one-rtx-4090
    status: new
  - id: open-weights-gap-analysis
    line: Sebastian Raschka published an analysis, with HN discussion placing open-weight models roughly six to seven months behind the closed frontier on benchmarks and the practical gap for knowledge work at three to six months.
    url: https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html
    status: new
  - id: cloudflare-pq-safe
    line: Cloudflare announced Project Quantum Leap, committing to being fully post-quantum across its network by 2027.
    url: https://blog.cloudflare.com/project-quantum-leap/
    status: escalating
  - id: prosecutors-ai-chatbot-safeguards
    line: A prosecutors' group urged OpenAI, Google, Anthropic and others to strengthen safeguards when users express violent or suicidal intent, including protocols that cannot be bypassed by reframing a conversation.
    url: https://apnews.com/article/e61c37b7af906dc3852308f993662889
    status: new
  - id: rex-terminal-ga
    line: Superlogical removed the waitlist for Rex, a terminal and multiplexer for persistent multi-device work including coding-agent sessions, making it free and self-hostable.
    url: https://www.superlogical.com/updates/rex-available-to-everyone
    status: new
  - id: solo-builder-coding-agents
    line: A career mechanical engineer described building a physics engine with coding agents across more than 1,000 sessions and 300,000 lines of code, finding that newer frontier models let him refactor from 89 steps to 15 and delete 100,000 lines.
    url: https://drawsolve.com/blog/building-with-ai
    status: new
  - id: github-copilot-opus-gpt56-retirement
    line: GitHub retired Claude Opus5, GPT-5.6 Terra and Claude Opus4.8 from Copilot on November 16, with six more model retirements scheduled for December 14.
    url: https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/
    status: carryover
finds:
  - id: sprite32-diffusion-sprites
    kind: repo
    title: Sprite32
    line: An open-source diffusion model for 32x32 sprites built from scratch, with the training pipeline in the repo for anyone who wants to understand how diffusion models work by reading a complete implementation.
    url: https://sprite32.com
  - id: artexpot-agent-honeypots
    kind: repo
    title: ArtexPot
    line: Honeypots designed to trap and counter AI hacking agents, turning the agent's own tool use against it when it probes for vulnerabilities.
    url: https://github.com/NebuSec/ArtexPot
  - id: macotron-menu-bar-plugins
    kind: tool
    title: Macotron
    line: Mac menu bar plugins running on QuickJS with an AGENTS.md that lets a coding agent build or modify plugins, for anyone who wants a scriptable, agent-ready menu bar.
    url: https://macotron.statico.io/
---
# ☀️ AI Morning Bulletin — Friday, 2026-12-04

> *Three open models landed in a day while the closed frontier's funding round shrank by a third.*

---

## TL;DR — the 60-second version

- **Alibaba's Qwen team released Qwen4-35B-A3B**, a model with a 1-million-token context and multimodal input, scoring 25 on the Artificial Analysis intelligence index ([HuggingFace](https://huggingface.co/Qwen/Qwen4-35B-A3B)).
- **OpenEuroLLM released Prelude 9B**, a fully open-source dense base model with training data, checkpoints and code published with full training pipeline visibility, trained on Europe's Leonardo supercomputer ([OpenEuroLLM](https://openeurollm.eu/blog/prelude-announcement)).
- **MiniMax shipped M4**, a model on domestic Chinese silicon ([GitHub](https://github.com/MiniMax-AI/MiniMax-M4)).
- **Jensen Huang acknowledged to the Senate that Nvidia chips had been smuggled to China**, while saying Nvidia had no proof that Singapore-based Megaspeed diverted them, with senators challenging his credibility and a commenter who watched the hearing calling him unprepared ([AP](https://apnews.com/article/da122cf25a7d0532bc2c5c2cf8b04634)).
- **OpenAI is struggling to close a funding round cut from $30 billion to $20 billion**, per the Financial Times, as investors question valuation and capital needs ([FT via investing.com](https://ca.investing.com/news/stock-market-news/openai-struggles-to-close-20-bln-round-as-investors-fret-over-valuation--report-93CH-4986963)).
- **Anthropic launched Personal Finance in Claude**, a feature for connecting accounts, tracking spending and budgeting inside Claude ([Anthropic](https://claude.com/resources/articles/introducing-personal-finance-in-claude)).
- **Axel Labs ran the unmodified 748-billion-parameter DeepSeek-v4.1-Flash on a single RTX 4090**, an inference efficiency result that puts a frontier-scale model on consumer hardware ([Axel Labs](https://axel-labs.com/research/deepseek-v4-1-flash-on-one-rtx-4090)).
- **Cloudflare committed to being fully post-quantum across its network by 2027**, extending the migration wave that began with the NSA advisory yesterday ([Cloudflare](https://blog.cloudflare.com/project-quantum-leap/)).
- **A prosecutors' group urged AI companies to strengthen chatbot safeguards** for users expressing violent or suicidal intent, including protocols that cannot be bypassed by reframing a conversation ([AP](https://apnews.com/article/e61c37b7af906dc3852308f993662889)).

---

## 🔮 The strategic read

1. **The open-model gap is closing from three geographies at once, and the gap is measured in months.** Qwen4-35B-A3B (China), Prelude 9B (Europe) and MiniMax-M4 (China, on domestic chips) landed within hours of each other, and HN discussion of Sebastian Raschka's analysis put the benchmark gap at six to seven months with the practical gap for knowledge work at three to six. The open-weight camp is no longer a single Chinese lab chasing the frontier; it is a multi-geography movement, and the European entry changes the sovereignty argument from aspiration to artifact.

2. **The closed frontier is being squeezed on capital and governance the same week.** OpenAI's round cut from $30 billion to $20 billion, Jensen Huang's difficult Senate testimony, and a prosecutors' group pressing on chatbot safeguards all landed alongside the open-weight surge. The companies that proved the math results prompting the post-quantum transition are now signing the response pact and facing the funding questions their own spending created. The cost of staying at the frontier is rising on the balance sheet and in the hearing room at the same time.

3. **The Huawei chip result is the export-control regime's verdict arriving early.** MiniMax-M4 trained on Huawei 950DT chips outperforms Nvidia's flagship on inference efficiency, despite the Huawei chip having half the HBM and a fraction of the compute. The premise of the export controls is that restricting Nvidia chips slows Chinese frontier progress. A model trained on domestic chips outperforming the controlled hardware says the premise is leaking, and it landed the same week Jensen Huang testified about whether his company's chips reached China anyway.

---

## 🏛️ The Big Picture: the open-weight week and the walls around the closed frontier

A week that began with AI labs proving math results ends with the open-weight frontier landing three models in a day while the closed one hits capital and congressional walls. The timeline:

- **November 30 — China trains without Nvidia.** China Telecom's Xing4.1-Preview demonstrated a 285-billion-parameter mixture-of-experts model trained on 8,192 Huawei Ascend 910C accelerators using MindSpore, proving the Nvidia-free path runs at scale.
- **December 1 — Amazon and Cloudflare open weights.** Amazon shipped Ergo, an 11-trillion-parameter model, as open weights at re:Invent. Cloudflare released its Clairic extraction models as open weights the same day.
- **December 2 — Nvidia joins the open wave.** Nvidia announced the Nemotron 4 open-model family for long-running coding and knowledge-work agents, even as its CEO prepared for congressional testimony. Mistral released Clipstral, a 1.24-billion-parameter multimodal embedding model.
- **December 3 — three models, one hearing.** Prelude 9B opened European sovereign AI with a fully open base model. MiniMax-M4 landed on domestic silicon. The NSA told national-security systems to migrate to post-quantum cryptography. Jensen Huang testified to the Senate.

The through-line is that the companies opening weights and proving math results are the same ones facing the funding squeeze and the congressional hearing. The open-model wave is closing from China, from Europe, and from the chip maker whose exports the Senate is trying to control, and the closed frontier is spending the week defending its capital and its compliance record.

The post-quantum migration continued its turn from policy to implementation. Cloudflare's Project Quantum Leap sets a 2027 deadline for full post-quantum deployment across its network ([Cloudflare](https://blog.cloudflare.com/project-quantum-leap/) · [HN](https://news.ycombinator.com/item?id=50744609)), and Tailscale shipped post-quantum key exchange in v1.106 ([Tailscale](https://tailscale.com/blog/pqc-key-exchange)). Both follow the NSA advisory and eight-company industry pact from December 3, closing the loop between the government's call to migrate and the infrastructure companies' commitments to do it.

> 💡 **Insider take — the open and closed frontiers are converging on cost, and the buyer's calculation is shifting.** When open weights trail by months rather than years, and a European lab publishes its training data, the question for an enterprise stops being "which model is smartest" and becomes "which model can I run, afford and trust in my jurisdiction." Cross-reference Qwen4 running on a laptop: the frontier-class experience is arriving on consumer hardware while the closed frontier's capital raise shrinks. The margin that funds the next training run is the margin that erodes when the open alternative is good enough and local.

### Jensen Huang's testimony: the hearing happens

As covered Wednesday and Thursday: Jensen Huang was scheduled to testify publicly before the Senate Banking Committee on December 3, with AP reporting that Nvidia's general counsel had contradicted parts of his earlier account. The hearing has now happened, and the reporting is about how it went.

Per AP, Huang acknowledged that some computers containing Nvidia chips had been smuggled to China, while saying Nvidia had no proof that Singapore-based Megaspeed diverted chips ([AP](https://apnews.com/article/da122cf25a7d0532bc2c5c2cf8b04634)). Senators challenged the company's export-control oversight and Huang's credibility. Reuters framed it as senators grilling Huang over China ([Reuters](https://www.reuters.com/world/china/us-senators-grill-nvidia-ceo-jensen-huang-over-china-first-public-hearing-2026-12-03/)), and the New York Times reported on security-clearance testimony ([NYT](https://www.nytimes.com/2026/12/03/business/jensen-huang-security-clearance-testimony.html)). Tom's Hardware reported that lawmakers accused Huang of "willful blindness" and complained he could not recall key details about the Megaspeed affair ([Tom's Hardware](https://www.tomshardware.com/tech-industry/policy/jensen-huang-accused-of-willful-blindness-over-testimony-given-in-committee-hearings-admitted-chips-were-diverted-to-china-lawmakers-complain-nvidia-ceo-couldnt-recall-key-details-about-megaspeed-affair-with-alice-huang)).

The HN thread pushed back on Politico's "defiant" framing. A commenter who watched the full hearing called Huang "wholly unprepared" and said "defiant" was "close to the last word I would use," adding that "the board needs to act immediately" ([HN](https://news.ycombinator.com/item?id=50753804)). Another said the more accurate title would be "Jensen Huang bombs in the Senate." The thread also surfaced a privacy concern: several commenters were disturbed by senators' assumptions that GPUs should phone home to report their location and user.

> 💡 **Insider take — the contradiction and the Huawei result are the same story.** A general counsel contradicting a CEO's account is the kind of fact that turns oversight into a credibility test, and the MiniMax-M4 result in 🧠 below is the strategic context: the export regime's premise is that restricting Nvidia chips slows Chinese progress, and a model trained on Huawei chips outperforming the controlled hardware says the substitute has arrived. Cross-reference the China Telecom Xing4.1 training run from November 30: the controlled chips still arrive through smuggling, and a domestic alternative matures behind the wall. Huang's testimony is about whether the wall is working, and the week's model releases are answering the question before the Senate can.

### OpenAI's funding round shrinks

The Financial Times reported that OpenAI is struggling to close a funding round of up to $20 billion, cut from an original $30 billion target, citing investor concerns about valuation and the company's capital needs ([FT via investing.com](https://ca.investing.com/news/stock-market-news/openai-struggles-to-close-20-bln-round-as-investors-fret-over-valuation--report-93CH-4986963)). At an Axios event, CFO Sarah Friar said investor concerns include public trust and how to generate revenue from OpenAI's large consumer base, citing the company's advertising platform ([Axios](https://www.axios.com/2026/12/04/openai-cfo-sarah-friar)). Futurism framed the moment bluntly: "Air has come out of the bubble" ([Futurism](https://futurism.com/artificial-intelligence/openai-financial-trouble)).

> 💡 **Insider take — the capital squeeze and the open-weight surge are the same squeeze from two directions.** If open weights trail by months and run on a laptop, the premium for a $20 billion round is the premium for staying months ahead, and investors are pricing that. Cross-reference Anthropic's pacing essay from December 1, which delayed a training run by six weeks: the labs that pace the frontier are also the labs whose funding model depends on the frontier staying far enough ahead to justify the spend. The round shrinking by a third is the market reading the same gap the Raschka analysis measured.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **Qwen4-35B-A3B** | Alibaba (Qwen) | Released; 35B total, 3.8B active MoE, 1M context, multimodal, Apache 2.0 | [HuggingFace](https://huggingface.co/Qwen/Qwen4-35B-A3B) |
| **Prelude 9B** | OpenEuroLLM | Released; 9B dense base, fully open, Apache 2.0 | [OpenEuroLLM](https://openeurollm.eu/blog/prelude-announcement) |
| **MiniMax-M4** | MiniMax | Released; open-weight multimodal MoE, trained on Huawei chips | [GitHub](https://github.com/MiniMax-AI/MiniMax-M4) |
| **DeepSeek-v4.1-Flash** | DeepSeek | 748B runs unmodified on one RTX 4090 (Axel Labs) | [Axel Labs](https://axel-labs.com/research/deepseek-v4-1-flash-on-one-rtx-4090) |
| **Flux 3.1 Image** | Black Forest Labs | Released | [BFL](https://bfl.ai/blog/flux-3-1) |

### Qwen4-35B-A3B: the efficient MoE that runs on a laptop

Alibaba's Qwen team released Qwen4-35B-A3B as an open-weight model under Apache 2.0 ([HuggingFace](https://huggingface.co/Qwen/Qwen4-35B-A3B) · [HN](https://news.ycombinator.com/item?id=50755448)). The model has about 35 billion total parameters with roughly 3.8 billion active per token, supporting text, images and video with a 1-million-token context window. It uses linear attention with multi-token prediction, and includes approximately 20 billion "engram" parameters that add knowledge without consuming VRAM at inference time.

On the Artificial Analysis intelligence index, Qwen4-35B-A3B scored 25, between Mistral Large 4 at 26 and Qwen3.8-Flash-Next at 28 ([Artificial Analysis](https://artificialanalysis.ai/models/qwen4-35b-a3b)). Commenters noted it outperformed Qwen3.8 FlashNext and Qwen3.8 27B while running just 3 billion active parameters. Simon Willison reported 84 tokens per second on an M5 MacBook Pro using a Q4_K_S quantization at about 36 GB ([HN](https://news.ycombinator.com/item?id=50755448)).

> 💡 **Insider take — the 3B-active MoE extends the fine-tuning cottage industry.** Qwen3.8-27B built an entire community of fine-tuners, and a model that scores alongside it while running 3 billion active parameters on a laptop is the successor that community has been waiting for. The "engram" design, which adds knowledge parameters that cost no VRAM at inference, is the architectural move that lets a small-active MoE punch above its weight. Cross-reference Prelude 9B: both models make the case that frontier-class performance is arriving on consumer hardware, not just in the cloud.

### Prelude 9B: Europe's fully open base model

OpenEuroLLM released Prelude 9B, a dense, text-only base model trained on about 10 trillion tokens using 1,024 GPUs on the Leonardo supercomputer at CINECA ([OpenEuroLLM](https://openeurollm.eu/blog/prelude-announcement) · [HN](https://news.ycombinator.com/item?id=50749376)). The release includes the base model, pre- and post-anneal checkpoints, intermediate checkpoints, training data, training configuration and code, W&B training logs, and evaluation results, all under Apache 2.0. Training data covers 35 languages, roughly 80 percent English, math and code with 20 percent other languages. The model is trained at 4K context and extended to 256K, and is not instruction-tuned or safety-filtered. A 32B dense model is in development, with training progress visible on a public HuggingFace tracker.

The HN thread's reception focused on the openness. Commenters highlighted that this is an actual open-source model with full training pipeline visibility, not just open weights, and one noted the signal it sends might matter more than the model itself. The project is backed by the European High-Performance Computing Joint Undertaking (EuroHPC JU), funded by the European Commission.

### MiniMax-M4: trained on Huawei 950DT silicon

MiniMax released M4, an open-weight, natively multimodal mixture-of-experts model ([GitHub](https://github.com/MiniMax-AI/MiniMax-M4) · [HN](https://news.ycombinator.com/item?id=50747624)). The model makes full use of domestic chips, including Huawei's 950DT and T-Head's Zhenwu M890 SuperNode, according to the company's blog post ([MiniMax](https://www.minimax.io/blog/m4)). At 100 tokens per second output, M4 deployed on Huawei's 950DT delivers three times the throughput of Kimi K3.1 deployed on Nvidia's GB300, despite the 950DT having 50 percent of the GB300's HBM capacity and 13 percent of its compute.

The thread noted caveats: a commenter reported that M2 and M3 were "heavily overfit to benchmarks" and did not hold up in real-world coding use, urging caution with M4 until tested. Another flagged random Chinese characters appearing in M3 outputs. But the Huawei chip efficiency was the dominant reaction, with one commenter writing "Maybe Jensen's fears were warranted" and another arguing the open-source tooling from DeepSeek's team for Huawei chips means Chinese models can continue developing without Nvidia hardware or the CUDA ecosystem.

> 💡 **Insider take — the Huawei throughput claim is the export-control story in miniature.** A model on a domestic chip outperforming Nvidia's flagship on inference efficiency, at half the memory and a fraction of the compute, is the substitution the export controls were meant to prevent. Cross-reference Jensen Huang's testimony above: the Senate is asking whether Nvidia's chips reached China, and MiniMax is answering that the question is becoming moot. The thread's sharpest line was that selling China outdated chips was "the best strategy for USA," because it keeps the domestic alternative uncompetitive. The M4 result tests that strategy's premise.

### DeepSeek-v4.1-Flash on a single RTX 4090

Axel Labs reported running the unmodified 748-billion-parameter DeepSeek-v4.1-Flash on a single RTX 4090 ([Axel Labs](https://axel-labs.com/research/deepseek-v4-1-flash-on-one-rtx-4090) · [HN](https://news.ycombinator.com/item?id=50751970)). The result puts a frontier-scale model on consumer graphics hardware, an inference efficiency story that complements Qwen4's laptop deployment.

### Flux 3.1 Image

Black Forest Labs released Flux 3.1 Image, an update to its image generation model ([BFL](https://bfl.ai/blog/flux-3-1) · [HN](https://news.ycombinator.com/item?id=50750293)).

---

## 💻 AI & Coding

### Rex: a terminal multiplexer built for agent sessions

Superlogical removed the waitlist for Rex, a terminal and multiplexer for persistent, multi-device work including coding-agent sessions, making it free and self-hostable with no telemetry ([Superlogical](https://www.superlogical.com/updates/rex-available-to-everyone) · [HN](https://news.ycombinator.com/item?id=50749139)). The macOS app and iPhone/iPad clients are available; servers run on Linux, Windows and FreeBSD. Co-founder Mitchell Hashimoto, formerly of HashiCorp, described Rex as the "multiplexer for all work," noting that the Rex Server has no concept of terminals: terminals are one application type, and the platform is built to multiplex other workloads in the future.

The agent integration is the distinguishing feature. Commenters described using Rex to let agents create windows, name them and arrange panes, with commands like "split a pane to the left and start a new agent doing adversarial code review" or "tail the logs in another pane." One user said the agent-driven terminal was "a killer feature by itself." The thread also surfaced concerns about running a closed-source terminal that sees everything typed, and several commenters noted the macOS-only client limitation.

> 💡 **Insider take — Rex is betting that the terminal is the agent's home, not the human's.** A multiplexer where agents can spawn their own panes and windows is a different model from Claude Code or Codex running inside a human's terminal session. Cross-reference the coding-agent infrastructure wave: the harness layer is maturing from "run an agent in a shell" to "give the agent its own workspace it can control." Hashimoto's claim that Rex will multiplex non-terminal work is the larger play, but the agent-driven terminal is what landed it on the front page.

### Coding-agent tooling

The Show HN queue delivered another round of coding-agent infrastructure. **Macotron** is a Mac menu bar plugin system running on QuickJS with an AGENTS.md that lets a coding agent build or modify plugins, and appears in 🔗 Finds below.

---

## 🚀 New apps & services

### Personal Finance in Claude

Anthropic launched Personal Finance in Claude, a feature for connecting financial accounts, tracking spending and budgeting inside Claude ([Anthropic](https://claude.com/resources/articles/introducing-personal-finance-in-claude) · [HN](https://news.ycombinator.com/item?id=50754549)). The feature extends Claude from a general-purpose assistant into a vertical that handles sensitive personal data, and the HN thread's discussion focused on the privacy and trust implications of giving a cloud AI access to financial accounts.

> 💡 **Insider take — Anthropic is verticalizing into the surfaces where trust is the moat.** Personal finance is the kind of domain where a user picks the assistant they trust with their data, not the one with the highest benchmark score. Cross-reference the Cowork mobile expansion from July: the labs are racing for the persistent surface the user lives inside, and finance is a surface with high switching costs once a user connects their accounts. The privacy thread on HN is the enterprise trust question arriving in the consumer market.

---

## 🔗 Finds

- **Sprite32** (repo): An open-source diffusion model for 32x32 sprites built from scratch, with the training pipeline in the repo for anyone who wants to understand how diffusion models work by reading a complete implementation ([Sprite32](https://sprite32.com)).
- **ArtexPot** (repo): Honeypots designed to trap and counter AI hacking agents, turning the agent's own tool use against it when it probes for vulnerabilities ([GitHub](https://github.com/NebuSec/ArtexPot)).
- **Macotron** (tool): Mac menu bar plugins running on QuickJS with an AGENTS.md that lets a coding agent build or modify plugins, for anyone who wants a scriptable, agent-ready menu bar ([Macotron](https://macotron.statico.io/)).

---

## 🔁 Still developing

- **GitHub scheduled six more Copilot model retirements for December 14**, following the November 16 retirement of Claude Opus5, GPT-5.6 Terra and Claude Opus4.8 ([GitHub](https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/)).

---

## 👀 What to watch this week

1. **Copilot model retirements, December 14.** Six more models leave GitHub Copilot, the next cliff after the November 16 retirements.
2. **Lutnick's Senate testimony, December 17.** The Commerce Secretary's appearance before the Banking Committee shifted from this week to next.
3. **Prelude 32B.** OpenEuroLLM's 32B dense model is in development with public training progress; a release date would bring European sovereign AI its second model.
4. **MiniMax-M4 open weights.** The model shipped on GitHub but open weights are expected after safety evaluations; watch for the weights release and community testing.
5. **OpenAI's capital raise.** Does the $20 billion round close, and at what valuation? The FT report puts the question on the table this week.

---

## 📰 Notable context & opinion

- **Sebastian Raschka's "How far behind are open-weight models?" drew the week's longest thread.** The thread argued open-weight models trail the closed frontier by roughly six to seven months on benchmarks, with the top Chinese model approaching Fable 5's level ([Raschka](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html) · [HN](https://news.ycombinator.com/item?id=50748168)). The thread's sharpest disagreement was between benchmark scores and real-world use: one commenter argued Chinese models are three to six months behind for knowledge work but stuck at the Opus 4.5 level for frontier science, and another said benchmarks overstate Chinese model performance because of "benchmaxing." A recurring theme was that closed labs have disproportionately benefited from open-model innovations like DeepSeek's GRPO, even as they complain about distillation.

> 💡 **Insider take — the benchmark-versus-reality gap is the open-weight story's load-bearing tension.** The thread's six-to-seven-month figure is a benchmark measurement, and the thread's consensus is that benchmarks flatter open models. But the practical gap for knowledge work, where most enterprise spend lives, is shorter than the frontier-science gap, and a model running on a laptop changes the deployment economics even when the benchmark gap holds. Cross-reference the OpenAI funding squeeze: investors are pricing the gap, and the thread is arguing about whether the gap is measured in months or in capability tiers that do not close by waiting.

- **"I quit big tech to build with AI" is an experience report from a solo builder.** A career mechanical and product-design engineer who left Big Tech in April described building a first-principles engineering physics engine with coding agents across more than 1,000 sessions and roughly 300,000 lines of code, with a test suite about 75 percent the size of the product ([Drawsolve](https://drawsolve.com/blog/building-with-ai) · [HN](https://news.ycombinator.com/item?id=50754860)). The most surprising finding was that newer frontier models obsoleted most of a five-month, 89-step pipeline, allowing a refactor down to 15 steps and the deletion of about 100,000 lines of code while making the engine stronger.

- **"The post-quantum right answers for December 2026" is a practitioner's guide to which cryptography to adopt now.** Latacora's update walks through the current state of post-quantum algorithm choices, worth reading for anyone navigating the migration the NSA advisory prompted ([Latacora](https://www.latacora.com/blog/post-quantum-right-answers-december-2026/) · [HN](https://news.ycombinator.com/item?id=50754649)).
