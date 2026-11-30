---
title: "AI Morning Bulletin — 2026-11-30"
headline: Cryptography Rumor Caps the Math Wave as Chip Controls Leak Both Ways
teaser: >-
  The week's AI math wave culminated in an unverified rumor that Anthropic had broken
  theoretical cryptanalysis, drawing a long sceptical thread and an independent review
  group. The same weekend put the chip-control regime on both sides of the ledger, with
  smuggled Nvidia hardware traced to China and a large model trained on Huawei accelerators.
description: >-
  An unverified Anthropic cryptanalysis rumor drew a sceptical thread; $974M in Nvidia chips
  traced to China; a 285B model trained on Huawei Ascend chips.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["anthropic", "cryptography", "nvidia", "china", "coding-agents"]
coverage:
  - id: anthropic-cryptanalysis-rumor
    line: An unverified rumor that Anthropic had made a theoretical cryptanalysis breakthrough drew a large sceptical HN thread and prompted a 21-member independent Cryptography Incident Review Group, with no lab confirming a result or anyone demonstrating a practical break.
    url: https://www.coindesk.com/tech/2026/11/29/top-cryptographers-form-review-group-as-rumors-swirl-over-ai-breakthroughs-in-encryption
    status: new
  - id: nvidia-chip-smuggling-china
    line: Four federal cases trace $974 million in Nvidia chips and servers diverted to China, including a Supermicro scheme that staged thousands of dummy servers to pass a Commerce Department inspection.
    url: https://ailately.com/articles/chip-smuggling-route-to-china
    status: new
  - id: china-telecom-xing41-ascend
    line: China Telecom's Xingchen AGI Lab released Xing4.1-Preview, a 285-billion-parameter mixture-of-experts model with about 17 billion active parameters trained on 8,192 Huawei Ascend 910C accelerators using MindSpore rather than Nvidia hardware.
    url: https://alphasignal.ai/model/china-telecom-s-xing4-1-trains-a-285b-open-model-without-a-single-nvidia-chip
    status: new
  - id: claude-dwarf-planet-discovery
    line: An amateur astronomer used Claude-written code with Vera Rubin Observatory data to identify a dwarf planet candidate, with a Rubin scientist considering the candidate likely real and Scientific American reporting the find.
    url: https://www.joshuawolk.com/writing/claude-and-i-found-a-dwarf-planet-candidate
    status: new
  - id: fake-claude-code-skills-malware
    line: A campaign dubbed TrojanPony circulated fake improved Claude Code skills and plugins on GitHub that install a Windows credential-stealing trojan, with researchers counting 487 public repositories carrying the malware kit.
    url: https://www.notebookcheck.net/Fake-Claude-Code-skills-install-a-Windows-password-stealer.1462721.0.html
    status: new
  - id: amazon-ai-optimization-deal
    line: Amazon confirmed it will acquire Decart's AI-optimization technology and team to improve inference and its custom silicon, with a reported $7.5 billion price Amazon did not disclose.
    url: https://www.aboutamazon.com/news/company-news/amazon-decart-ai-optimization
    status: new
  - id: openai-agent-builder-shutdown
    line: OpenAI's Agent Builder is reported to shut down November 30, with the Evals dashboard and API becoming read-only and the reusable prompts API discontinued, directing users to the Agents SDK.
    url: https://shutdownwatch.com/shutdowns/openai-agent-builder/
    status: new
  - id: inference-looped-layers-speedup
    line: An arXiv paper reported a technique using looped layers as self-contained speculative decoding that makes AI text generation up to 7.5 times faster without changing the output.
    url: https://arxiv.org/abs/2611.33896
    status: new
  - id: trojanmaxxing-vlm-backdoors
    line: An arXiv paper demonstrated one-shotting vision-language model backdoors through weight-space programming, a method for planting or studying covert model behavior.
    url: https://arxiv.org/abs/2611.27425
    status: new
  - id: deepmind-recursive-self-improvement
    line: Google DeepMind chief Koray Kavukcuoglu told the FT, per coverage, that advances in recursive self-improvement contributed to recent Gemini capability gains and a faster release cadence, while saying human oversight will remain.
    url: https://biz.heraldcorp.com/article/10953339
    status: new
  - id: wideband-flat-fee-inference
    line: A Show HN service offered flat-fee inference limited by speed rather than tokens, running Deepseek V4.1 Flash unquantized on Azure with API access.
    url: https://wideband.dev/app?promo=HACKERNEWS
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
  - id: aegis-invented-citation-checker
    kind: repo
    title: Aegis
    line: A local-first checker that scans manuscripts for invented citations, catching references an AI drafted that do not exist, worth running before a draft ships.
    url: https://github.com/sunilgentyala/aegis-integrity
  - id: end-of-robot-learning
    kind: post
    title: The End of Robot Learning and the Last Research Agenda
    line: An essay arguing the robot-learning field has converged on a single research agenda and tracing what that convergence costs, worth reading for where the discipline thinks it is heading.
    url: https://vedder.io/misc/end_of_robot_learning.html
  - id: webbrain-local-browser-agent
    kind: repo
    title: WebBrain
    line: An open-source browser agent that runs on local LLMs through Ollama or llama.cpp, a self-hosted alternative to cloud browser agents for developers who want the model off their network.
    url: https://github.com/webbrain-one/webbrain
  - id: agents-director-agents-md
    kind: repo
    title: Agents Director
    line: An alpha app for composing AGENTS.md, CLAUDE.md and SKILL.md files from snippets and blueprints, and for comparing two instruction versions on the same task, useful for teams maintaining agent instruction files.
    url: https://github.com/candiun/agents-director
---
# ☀️ AI Morning Bulletin — Monday, 2026-11-30

> *A week of proved theorems ended with a weekend of unproven rumors about what they might break.*

---

## TL;DR — the 60-second version

- **An unverified rumor that Anthropic had made a theoretical cryptanalysis breakthrough drew a long sceptical HN thread**, and a 21-member independent Cryptography Incident Review Group formed before any lab confirmed a result ([CoinDesk](https://www.coindesk.com/tech/2026/11/29/top-cryptographers-form-review-group-as-rumors-swirl-over-ai-breakthroughs-in-encryption)).
- **Four federal cases trace $974 million in Nvidia chips and servers diverted to China**, including a Supermicro scheme that staged thousands of dummy servers to pass a Commerce Department inspection ([AILately](https://ailately.com/articles/chip-smuggling-route-to-china)).
- **China Telecom released a 285-billion-parameter model trained on 8,192 Huawei Ascend accelerators without a single Nvidia chip**, a large-scale test of China's domestic AI hardware stack ([AlphaSignal](https://alphasignal.ai/model/china-telecom-s-xing4-1-trains-a-285b-open-model-without-a-single-nvidia-chip)).
- **An amateur astronomer used Claude-written code with Vera Rubin Observatory data to identify a dwarf planet candidate**, with a Rubin scientist considering the find likely real ([Wolk](https://www.joshuawolk.com/writing/claude-and-i-found-a-dwarf-planet-candidate)).
- **A campaign dubbed TrojanPony circulated fake Claude Code skills on GitHub that install a Windows credential-stealing trojan**, with researchers counting 487 repositories carrying the malware kit ([notebookcheck](https://www.notebookcheck.net/Fake-Claude-Code-skills-install-a-Windows-password-stealer.1462721.0.html)).
- **Amazon confirmed it will acquire Decart's AI-optimization technology and team**, a bet on software to narrow the gap with Nvidia in the AI-chip race, with a reported $7.5 billion price Amazon did not disclose ([Amazon](https://www.aboutamazon.com/news/company-news/amazon-decart-ai-optimization)).
- **OpenAI's Agent Builder is reported to shut down today**, with the Evals dashboard and reusable prompts API also ending and users directed to the Agents SDK ([ShutdownWatch](https://shutdownwatch.com/shutdowns/openai-agent-builder/)).

---

## 🔮 The strategic read

1. **The math wave's social echo is a cryptography panic, and the panic outran the proof.** A week of confirmed complexity results at three labs generated a weekend rumor that one of them had cracked theoretical cryptanalysis, which drew a long sceptical thread and prompted an independent review group to stand up. A theoretical advance and a deployed-encryption break are different things, and the thread's sharpest voices kept saying so. The measure of how far the math wave has traveled is that an unverified claim moved twenty-one cryptographers to organize before any result was confirmed.
2. **The chip-control regime is failing on both sides of the ledger at once.** Smuggled Nvidia hardware traced to China through federal cases now sits beside a Huawei-Ascend training run that needed no Nvidia silicon at all. The regime leaks at the border and breeds a domestic substitute behind it, and Jensen Huang's congressional testimony this week is the political consequence. The same shape ran through June, when Asian labs filled the gap the export ban opened; now it carries numbers on both sides.
3. **The capability wave has reached the public-data frontier, and the bottleneck is the human with the question.** A Claude-assisted astronomy find in Vera Rubin data, and a Rubin astronomer's report that half a dozen amateurs reached him in a week with AI-pulled discoveries, reframe what a discovery now takes: an idea and a sense of what to look for, with a software-engineering team at your fingertips. The AI-designed USB-C modem from yesterday extends the same arc into hardware. The capability that used to need a PhD team now needs an idea and a model.

---

## 🚨 Breaking today

### A cryptanalysis rumor outran its proof

The weekend's biggest AI story is a rumor, and the rumor is unverified. Andrew Curran posted that "Anthropic has made a major breakthrough in theoretical cryptanalysis" ([tweet](https://twitter.com/AndrewCurran_/status/2127127873802911864) · [HN](https://news.ycombinator.com/item?id=50691466)), and the claim traveled fast enough over the holiday weekend to draw a long, largely sceptical thread.

What is confirmed is narrower. A 21-member Cryptography Incident Review Group (CIRG) formed to assess cryptanalytic advances and advise on responsible disclosure, but its site says it has not identified a compromised system or tied its formation to a specific discovery; Anthropic engineer Steve Weis clarified that CIRG is independent of Anthropic and that his post sharing the group was not an announcement, per CoinDesk ([CoinDesk](https://www.coindesk.com/tech/2026/11/29/top-cryptographers-form-review-group-as-rumors-swirl-over-ai-breakthroughs-in-encryption)).

No one has publicly demonstrated a practical AI-assisted break of RSA-2048 or major blockchain signatures. Elon Musk repeated that he had heard the RSA claim but offered no evidence, and Scott Aaronson distinguished a theoretical advance he knows about from more alarming rumors, saying he lacks actionable information about a practical break, per the same report. Bitcoin does not use RSA, and factoring alone would not break its signatures; Coinbase said it found no evidence of an immediate practical threat.

The thread's sharpest voices were tired. One commenter asked for "calm, well-considered and thorough reporting of facts" and said they were "tired of reading doomerist poetry"; another called the speculation something to ignore "till we hear from the labs." Several pointed to Anthropic's confirmed cryptanalysis work from July, which described attacks on the HAWK signature scheme and a reduced-round version of AES and said the findings did not affect production systems ([Anthropic](https://www.anthropic.com/research/discovering-cryptographic-weaknesses)). A linked, less hyperbolic read suggested people use Claude to stress-test cryptography rather than assume it broken ([Vinod](https://x.com/Vinod_MIT/status/2127039884200468856)).

> 💡 **Insider take — the review group is the institutional tell, and it formed before the proof.** CIRG standing up is the part of the weekend that does not depend on the rumor being true: a group of working cryptographers decided the math wave had reached a point where a responsible-disclosure process needed to exist, and it did so before any result was confirmed. That is the same shape as the labs publishing safety incidents before a regulator asks, and it marks the cryptography community treating AI-assisted cryptanalysis as a live enough prospect to organize against. Cross-reference the Axios encryption-concern framing earlier this week: the anxiety has now produced an institution, whether or not the rumor that prompted it holds.

---

## 🏛️ The Big Picture: the week the math wave became a cryptography panic

The week began with proofs and ended with a panic about what they might break. The arc runs from confirmed mathematical results at three labs to an unverified rumor that one of them had cracked theoretical cryptanalysis, and every row is someone treating an abstract advance as a concrete threat.

- **November 24 — the proofs land.** OpenAI proved the matrix-multiplication exponent is exactly 9/4 and released papers resolving eight problems from the Top 500 Open Problems in Math list ([OpenAI](https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026)); Anthropic's research model produced a proof that VP is not equal to VNP over every field ([Anthropic](https://github.com/anthropics/formal-math/tree/main/vp-vnp)). The results register.
- **November 25–26 — the math wave widens.** Google's Cogentic system released papers on integer factorization and discrete logarithms, extending the wave to a third lab and touching the foundations of public-key cryptography ([Google](https://github.com/google-research/google-research/tree/master/cogentic_research_papers)). Scott Aaronson published a follow-up titled "The magnitude of what's now happening," his second post in two days on the wave ([Aaronson](https://scottaaronson.blog/?p=10379)).
- **November 28 — the framing travels.** An Axios report framed the week's math results as an encryption concern, while a separate crypto-industry assessment said no practical compromise had been demonstrated ([Axios](https://www.axios.com/2026/11/28/ai-math-breakthroughs-encryption-p-vs-np)). The math results had crossed from academic into security anxiety.
- **November 29 — the panic.** The math wave's social echo arrived as an unverified cryptanalysis rumor (see 🚨 above).

The arc reads as one week in which a sequence of proved theorems produced a social panic about unproved consequences. Proving a complexity separation and breaking deployed encryption are different achievements, and the distance between them is exactly what the weekend's rumor collapsed. The result is an institution standing up to manage a risk no one has yet shown is real, which is either prudent preparation or the math wave's first overshoot.

> 💡 **Insider take — the gap between a theorem and a break is the gap the category now lives in.** A proof that factoring sits in a new complexity class tells you something about the structure of the problem; it does not tell you that your RSA keys are exposed today, and the week's cryptographers kept saying so. What changed is that the theorems are now good enough, and frequent enough, that the cryptography community can no longer assume the gap will hold on its own, which is why a review group exists before a break does. Cross-reference the Senate Democrats' pause call from earlier in the week: the political and the technical responses to the math wave have the same shape, which is treating acceleration as a governance problem before the harm is specified.

---

## 🌐 The chip trail and the Capitol

Four federal cases trace $974 million in Nvidia chips and servers diverted to China ([AILately](https://ailately.com/articles/chip-smuggling-route-to-china) · [HN](https://news.ycombinator.com/item?id=50690625)), and the detail in the filings is what the export-control regime was built to prevent. In the Supermicro case, defendants staged thousands of dummy servers, non-working physical replicas, for a Commerce Department inspection, using a hair dryer to move labels and serial-number stickers onto the fakes, per a filing quoted in the thread. The case reached Supermicro's co-founder, a board member and a senior vice president, which is several layers of management past a lone rogue buyer.

Le Monde framed the cases as "a vast network diverting AI chips to China" on November 25 ([Le Monde](https://www.lemonde.fr/en/economy/article/2026/11/25/behind-the-nvidia-case-a-vast-network-diverting-ai-chips-to-china_6787816_19.html)). Nvidia reportedly also asked Dell and Super Micro to pause some AI-server shipments to Malaysia, Singapore, Thailand and Indonesia while it checks export compliance, per a daily AI roundup; that pause is reported, not confirmed by Nvidia ([aibriefs](https://aibriefs.news/briefing/2026-11-30)).

The political consequence lands this week. Jensen Huang is scheduled for House committee interviews Tuesday and public Senate testimony Thursday, with lawmakers seeking answers on export controls and whether advanced chips reached China ([AP](https://apnews.com/article/nvidia-trump-affair-congress-jensen-huang-770bcfe4050976939bccb297a14ebb4b)). The White House says it is too early to conclude the technology reached unauthorized hands.

> 💡 **Insider take — the dummy-server staging is the verification regime made theatrical.** Export controls fail in two ways, and the filings show both: chips move through front companies, and the compliance inspection meant to catch them is passed with physical fakes built for the occasion. A control whose verification can be defeated with a hair dryer and a warehouse of replicas is a control on the honor system, and the congressional testimony this week is the political recognition that the honor system is not holding. Cross-reference the Ascend training run in the models table: the regime leaks at the border while a domestic substitute grows behind it, which is the same gap-filling shape the June export ban produced.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **Xing4.1-Preview** | China Telecom (Xingchen AGI Lab) | 285B-param MoE (~17B active), 1M-token context, trained on 8,192 Huawei Ascend 910C with MindSpore; a Nvidia-free run | [AlphaSignal](https://alphasignal.ai/model/china-telecom-s-xing4-1-trains-a-285b-open-model-without-a-single-nvidia-chip) |

### A 285-billion-parameter model trained without Nvidia

China Telecom's Xingchen AGI Lab released Xing4.1-Preview, a 285-billion-parameter mixture-of-experts model with about 17 billion active parameters and a reported one-million-token context window, trained on 8,192 Huawei Ascend 910C accelerators using MindSpore rather than Nvidia hardware or CUDA ([AlphaSignal](https://alphasignal.ai/model/china-telecom-s-xing4-1-trains-a-285b-open-model-without-a-single-nvidia-chip)). Reported benchmark results are competitive but not leading, per the same coverage. The release is a large-scale public test of China's domestic AI hardware and software stack at frontier-adjacent scale.

> 💡 **Insider take — the export controls created the demand for the substitute they were meant to prevent.** A mixture-of-experts on eight thousand Ascend accelerators is not a frontier lead, but it is proof that the Nvidia-free path runs at scale, and the smuggling cases in the chip trail above show the Nvidia path running in parallel through the border. The two together are the regime's worst case: the controlled chips still arrive, and a domestic alternative matures behind the wall that was supposed to keep it starved. Cross-reference z.ai's GLM-5.5, which Reuters says may slip under the same chip curbs: the constraint is now forcing both substitution and delay.

### Looped layers as speculative decoding

An arXiv paper reported a technique that uses looped layers as self-contained speculative decoding to make AI text generation up to 7.5 times faster without changing the output ([arXiv](https://arxiv.org/abs/2611.33896) · [HN](https://news.ycombinator.com/item?id=50694426)). The thread called the looped-layer approach elegant and noted it echoes the Loop Transformer design z.ai shipped in GLM-5.4 on November 24. The caveat in the thread was the usual one for inference papers: speedup claims rarely translate to production at the claimed factor.

---

## 💻 AI & Coding

### Fake Claude Code skills install a Windows password stealer

A campaign dubbed TrojanPony circulated fake "improved" versions of popular Claude Code skills and plugins on GitHub and skill directories, and on Windows the add-ons launch a trojan that downloads MopsStealer, which steals passwords and other sensitive data ([notebookcheck](https://www.notebookcheck.net/Fake-Claude-Code-skills-install-a-Windows-password-stealer.1462721.0.html)). Researchers counted 487 public repositories carrying the malware kit as of November 26, per the same report.

> 💡 **Insider take — the skill and plugin ecosystem is now an attack surface, and it is the same trust perimeter the week has been about.** A coding agent that runs third-party skills is executing code a developer did not write and cannot easily audit, and a directory badge is not a guarantee. Cross-reference the GGUF malware from yesterday and the Convex quickstart prompt-upload from Friday: every extension point an agent loads is a place a payload can hide, and the skill marketplace is now large enough to be worth attacking. The defensive move the thread kept returning to is to treat skills as executable code and verify the maintainer before installing.

### OpenAI sunsets Agent Builder

OpenAI's Agent Builder is reported to shut down November 30, with the Evals dashboard and API becoming read-only and the reusable prompts API discontinued, directing users to the Agents SDK or Workspace Agents ([ShutdownWatch](https://shutdownwatch.com/shutdowns/openai-agent-builder/)). The deadline is consistently reported across shutdown-tracking sites, though no first-party OpenAI deprecation notice was found in this run's sources; check OpenAI's documentation before relying on the date.

> 💡 **Insider take — sunsetting the no-code builder pushes the agent platform toward code.** Agent Builder was the low-code route to an OpenAI agent; pulling it and pointing users at the Agents SDK is the same direction Anthropic took when it folded Cowork into Claude and shipped Claude Code, which is that the durable agent surface is the coded one. Cross-reference the Claude Code skills-sharable release from yesterday: both labs are converging on a developer-coded agent platform and retiring the configurator layer above it.

---

## 🚀 New apps & services

### Amazon acquires Decart's AI-optimization stack

Amazon confirmed it will acquire Decart's AI-optimization technology and bring its co-founders and engineering team aboard, intending the software to improve AI inference and the performance of Amazon's custom silicon ([Amazon](https://www.aboutamazon.com/news/company-news/amazon-decart-ai-optimization)). Amazon did not disclose the price; the $7.5 billion figure is reported, per Bloomberg Law and TechCrunch, not company-confirmed. TechCrunch framed the deal as a bet on using software to narrow the gap with Nvidia in the AI-chip race.

The acquisition closes a thread the archive has held since September, when Anthropic walked away from a reported $6 billion Decart deal after due diligence. Decart makes inference-optimization and world-model technology that runs models across different hardware, which is the value Amazon is paying for: making its Trainium and Inferentia silicon competitive through software rather than matching Nvidia chip for chip.

> 💡 **Insider take — the deal buys Amazon a software lever for its own silicon, not a chip.** Decart's value is making models run well across whatever hardware you have, which is exactly what Amazon needs to make Trainium and Inferentia competitive against Nvidia without matching them transistor for transistor. The September walk-away by Anthropic, which wanted Decart for inference optimization too, shows two labs bidding on the same software lever, which is the tell that the chip race now runs through the optimization layer as much as the silicon.

- **Wideband** (tool): A flat-fee inference service limited by speed rather than tokens, running Deepseek V4.1 Flash unquantized on Azure and offering API access the frontier subscriptions do not, an early test of intelligence-from-a-tap pricing ([Wideband](https://wideband.dev/app?promo=HACKERNEWS)).

---

## 🔗 Finds

- **Aegis** (repo): A local-first checker that scans manuscripts for invented citations, catching references an AI drafted that do not exist, worth running before a draft ships ([GitHub](https://github.com/sunilgentyala/aegis-integrity)).
- **The End of Robot Learning and the Last Research Agenda** (post): An essay arguing the robot-learning field has converged on a single research agenda and tracing what that convergence costs, worth reading for where the discipline thinks it is heading ([vedder.io](https://vedder.io/misc/end_of_robot_learning.html)).
- **WebBrain** (repo): An open-source browser agent that runs on local LLMs through Ollama or llama.cpp, a self-hosted alternative to cloud browser agents for developers who want the model off their network ([GitHub](https://github.com/webbrain-one/webbrain)).
- **Agents Director** (repo): An alpha app for composing AGENTS.md, CLAUDE.md and SKILL.md files from snippets and blueprints, and for comparing two instruction versions on the same task, useful for teams maintaining agent instruction files ([GitHub](https://github.com/candiun/agents-director)).

---

## 🔁 Still developing

- **Google's Gemini 4 Carbon introductory API pricing runs through today, November 30**, before increasing ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)).
- **Claude Code's Opus 4.8 fast mode removal is set for today, November 30**, directing users to migrate to Opus 5.5 ([GitHub](https://github.com/anthropics/claude-code/releases)).
- **GitHub scheduled six more Copilot model retirements for December 14**, following the November 16 retirement of Opus 5, GPT-5.6 Terra and Opus 4.8 ([GitHub](https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/)).

---

## 👀 What to watch this week

1. **Jensen Huang on Capitol Hill.** House interviews Tuesday, public Senate testimony Thursday, on export controls and whether advanced chips reached China. The smuggling cases and the Ascend training run are the backdrop.
2. **The cryptanalysis rumor's verification.** Does Anthropic confirm or deny a theoretical result, does CIRG issue its forthcoming statement, and does any lab demonstrate a practical break or publicly distance itself from the rumor?
3. **The two model cliffs land today.** Gemini 4 Carbon's introductory pricing ends and Claude Code's Opus 4.8 fast mode is removed, both on November 30. Watch the migration fallout and whether replacement pricing holds.
4. **GLM-5.5 timing.** z.ai maintains its roughly 3-trillion-parameter model is set for December, while Reuters sources say it may slip to the first quarter of 2027 under chip curbs. A dated announcement brings it back to the page.
5. **The sabotage replication.** The preliminary Claude Code study asks for independent, controlled replication, and its methodology was criticized for the timeout. Watch whether a controlled re-run separates a safeguard, a routing decision and a trained-underperformance explanation.

---

## 📰 Notable context & opinion

- **An amateur astronomer used Claude to find a dwarf planet candidate in Vera Rubin data.** Joshua Wolk wrote that Claude's most useful role was spotting a bug in his orbit code, and a Rubin scientist considers the candidate likely real ([Wolk](https://www.joshuawolk.com/writing/claude-and-i-found-a-dwarf-planet-candidate) · [HN](https://news.ycombinator.com/item?id=50693649)). Scientific American reported the find and quoted a Rubin astronomer saying half a dozen amateurs contacted him in a week with AI-pulled discoveries: "if you have an idea and if you know what to look for, you've got a software engineering team at your fingertips" ([Scientific American](https://www.scientificamerican.com/article/amateur-astronomers-and-ai-spot-a-potential-dwarf-planet/)).
- **Google DeepMind's chief credited recursive self-improvement for recent Gemini gains.** Koray Kavukcuoglu told the FT, per coverage, that advances in AI systems helping improve AI systems contributed to recent capability gains and a faster Gemini release cadence, while saying human oversight will remain ([biz.heraldcorp](https://biz.heraldcorp.com/article/10953339)). The reporting does not establish that Gemini can independently redesign and improve itself end to end, and the claim is the latest in the archive's recursive-self-improvement thread, which runs from Pachocki's slowdown call through Anthropic's disclosure that Claude leads a share of its own R&D.
- **TrojanMaxxing demonstrated one-shotting vision-language model backdoors through weight-space programming.** An arXiv paper showed a method for planting or studying covert model behavior in VLMs through weight-space edits, extending the week's model-security concerns from the GGUF malware and the fake Claude Code skills into the weights themselves ([arXiv](https://arxiv.org/abs/2611.27425) · [HN](https://news.ycombinator.com/item?id=50689903)).
