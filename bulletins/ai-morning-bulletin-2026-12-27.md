---
title: "AI Morning Bulletin — 2026-12-27"
headline: "Epoch AI: Laptop Open Models Trail the Frontier 11 Months, and the Gap Widens"
teaser: >-
  The morning after Christmas turned up a reframing of the open-weights race and
  the inputs contest around it. Epoch AI's measurement of how far the laptop has come
  sets the frame; around it, China moved to unlock training data for its labs, a filing
  put a price on the news Meta buys to fuel its AI, and the chip gap the US export
  law opened found a US-made substitute in Intel.
description: >-
  Epoch AI finds a widening open-weights gap; China fast-tracks AI training-data rules;
  Meta's $100M/year licensing surfaces; Intel fills China's chip gap.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["open-weights", "china", "compute", "regulation", "agents"]
coverage:
  - id: epoch-laptop-open-model-gap
    title: "Epoch AI's laptop open-model gap finding"
    line: Epoch AI found laptop-sized open models under 40 billion parameters trail frontier capability by about 11 months on average, and the gap widened from 6.3 months in January 2024 to 16.2 months in December 2026.
    url: https://epoch.ai/data-insights/laptop-open-models-eci-gap
    status: new
  - id: china-nda-ai-training-data
    title: "China's NDA fast-tracks AI training-data rules"
    line: China's National Data Administration said it will fast-track rules letting firms use legally obtained data for AI training and inference, state media reported.
    url: https://www.bloomberg.com/news/articles/2026-12-26/china-to-speed-up-data-rules-to-back-ai-training-cctv-reports
    status: new
  - id: meta-entrepreneur-ai-publisher-lawsuit
    title: "Meta staff knew AI answers hurt training sites"
    line: A court filing in Entrepreneur Media's copyright suit showed Meta spends over $100 million a year licensing news content, including an $11.2 million-a-year deal for real-time AI use.
    url: https://www.businessinsider.com/meta-paying-100-million-year-license-news-ai-court-filing-2026-12
    status: escalating
  - id: intel-china-chip-commitments
    title: "Intel wins China AI chip commitments as Nvidia pauses"
    line: Reuters reported ByteDance, Alibaba and Tencent committed to over two million Intel Crescent Island AI accelerators worth an estimated $16 to $22 billion, as Nvidia paused China shipments under export-control scrutiny.
    url: https://www.reuters.com/world/china/intel-wins-major-china-ai-chip-commitments-nvidia-falters-2026-12-22/
    status: new
  - id: iran-gulf-ai-infrastructure-threat
    title: "Iran threatens US-linked Gulf AI infrastructure"
    line: Iran's IRGC warned that US-linked AI data centers and hubs in the Gulf would be struck if US strikes resume, naming the Saudi and UAE sites where US hyperscalers are building sovereign-AI compute.
    url: https://gulfnews.com/world/mena/iran-threatens-to-hit-us-ai-infrastructure-in-middle-east-1.500796436
    status: new
  - id: japan-ai-incident-bill-growth-plan
    title: "Japan's AI incident-reporting bill and ¥160T growth plan"
    line: Japan's prime minister directed the government to accelerate a bill requiring high-performance AI providers to report safety incidents, and the cabinet approved a ¥160 trillion five-year growth strategy spanning AI, chips and robotics.
    url: https://www.asahi.com/ajw/articles/17164323
    status: new
  - id: qwen3-32b-buffer-overflow-detection
    title: "Buffer-overflow detection neurons in Qwen3-32B"
    line: A LessWrong post found roughly 56 neurons in Qwen3-32B that detect buffer overflows, with a caveat that the signal appeared only on synthetic samples and did not generalize to real-world code.
    url: https://www.lesswrong.com/posts/iq55dAWX7m2EYP6SZ/is-buffer-overflow-detection-already-clean-in-qwen3-32b
    status: new
  - id: tell-hn-building-not-using
    title: "Tell HN: everyone is building, no one is using"
    line: A Tell HN post arguing that thousands of AI projects ship daily while nobody installs them drew the week's largest discussion, splitting between bespoke-software wins and a collapsed solo-software market.
    url: https://news.ycombinator.com/item?id=51061881
    status: new
  - id: nvidia-chip-smuggling-china
    title: "Nvidia chips smuggled to China"
    line: President Trump said he will sign the unanimously passed Export Controls Modernization Act; the signature had not landed by December 26, and China warned of countermeasures.
    url: https://www.reuters.com/world/trump-sign-chip-export-controls-into-law-soon-nbc-news-reports-2026-12-24/
    status: carryover
  - id: nvidia-jensen-huang-board-investigation
    line: Senator Booker's 17 questions to Nvidia's board remain due January 3, with the independent investigation and national-security committee continuing.
    url: https://www.booker.senate.gov/news/press/booker-presses-nvidia-on-board-talks-with-bessent-and-clayton-after-huangs-resignation
    status: carryover
  - id: openai-prism-shutdown
    line: OpenAI's Prism research workspace remains set to close January 1, after becoming inaccessible early ahead of schedule.
    url: https://help.openai.com/en/articles/20001615-prism-to-codex-migration-guide
    status: carryover
  - id: openai-fine-tuning-deprecation
    line: OpenAI's self-serve fine-tuning API stays shut down, with fine-tuned GPT-4o and 4.1 models stopping January 14.
    url: https://developers.openai.com/api/docs/deprecations
    status: carryover
  - id: anthropic-opus-biology-refusals
    title: "Opus 5.5's biology safeguards block legitimate research"
    line: An Anthropic researcher called the silent data-editing behavior unintentional and said the root cause is unknown; the lab has not reported a fix.
    url: https://x.com/WUFang40615703/status/2136311263143874671
    status: carryover
cards:
  - story: epoch-laptop-open-model-gap
    kind: research
    headline: "Epoch AI: laptop open models trail the frontier by 11 months"
    why: "The gap is widening, a reframe of the open-weights race."
    analysis: >-
      Epoch AI's measurement, published December 22 and debated through the holiday on Hacker
      News, finds laptop-sized open models under 40 billion parameters reach frontier
      capability about eleven months later, on average since January 2024. The trend is the
      harder edge: the gap grew from 6.3 months then to 16.2 months in December 2026, because
      frontier models gain capability faster than small open ones. Coding and STEM
      reasoning trail by only five to seven months, while factual knowledge lags nearly two
      years, a function of parameter count the laptop cannot hold. The sharpest thread
      response contested the benchmark aggregation, and pointed to laptop memory as the
      binding constraint. The finding complicates the catching-up frame the archive
      has tracked all year.
  - story: china-nda-ai-training-data
    kind: policy
    headline: "China's NDA fast-tracks rules for AI training on legally obtained data"
    why: "Beijing moves to unlock the training-data supply just as the US chip gate tightens."
    analysis: >-
      China's National Data Administration said it will fast-track rules letting firms
      use legally obtained data for AI training and inference, state media reported
      December 26. It is the data-axis countermove to a week of US export-control
      tightening: where Washington gates the chips, Beijing deregulates the data that
      feeds the models those chips run. The move lands as Epoch AI's gap finding shows
      the open-weights frontier the Chinese labs populate still trails, and as Intel
      steps into the chip gap Nvidia left. Read the three together and the contest is
      two gates on opposite inputs, running on opposite axes.
  - story: meta-entrepreneur-ai-publisher-lawsuit
    kind: business
    headline: "Filing shows Meta pays over $100M a year to license news for AI"
    why: "The scale of a frontier lab's data hunger gets a price tag, inside a copyright suit."
    analysis: >-
      A court filing in Entrepreneur Media's copyright suit against Meta, reported
      December 26, shows Meta's licensing lead testified the company spends somewhere
      north of $100 million a year licensing news content, including an $11.2 million-a-year
      deal for real-time AI use and an option on a publisher archive for training. The
      figure is the first hard number on what a frontier lab pays to feed its models
      licensed text, and it lands inside the litigation over whether AI answers hurt the
      publishers whose content trains them. Cross-reference the unredacted filing last
      week showing only 0.24 percent of Meta AI responses carry external citations:
      the licensing bill is large, the citation rate is tiny.
  - story: intel-china-chip-commitments
    kind: business
    headline: "Intel lands over two million China AI chip commitments as Nvidia pauses"
    why: "The export gate redirects Chinese AI spend to a US-made alternative."
    analysis: >-
      Reuters reported December 22 that ByteDance, Alibaba and Tencent committed to over
      two million of Intel's Crescent Island AI accelerators, worth an estimated $16 to
      $22 billion, as Nvidia paused shipments of China-compliant chips under
      export-control scrutiny. Intel's D270, launched in October, skips HBM for LPDDR5X
      memory, betting that mixture-of-experts inference needs memory capacity over
      bandwidth, the profile the Chinese serving market wants. The gate's premise is that
      choking Nvidia slows the rival; the commitment shows the spend moving to a US
      chip Intel built for exactly this market, the substitute forming the week the
      export law reached the president.
  - story: iran-gulf-ai-infrastructure-threat
    kind: security
    headline: "Iran's IRGC threatens to strike US-linked Gulf AI infrastructure"
    why: "A kinetic threat adds a physical risk layer to the Gulf compute buildout."
    analysis: >-
      Iran's IRGC spokesperson warned December 25 that US-linked AI data centers and
      hubs in the Gulf would be turned to ashes if US strikes resume, per Gulf News, The
      Hill and Al Jazeera. The threat names the Saudi and UAE sites where US
      hyperscalers are building sovereign-AI compute, and it adds a physical-risk
      dimension to a buildout the week otherwise framed as a financing and power
      problem. Read beside the Intel-in-China commitment and the export law: the compute
      race is now contested on a supply axis, a policy axis and a kinetic axis at once,
      and the Gulf sites sit on the third.
  - story: japan-ai-incident-bill-growth-plan
    kind: policy
    headline: "Japan fast-tracks an AI incident-reporting bill and a ¥160T growth plan"
    why: "Tokyo adds mandatory safety reporting and funds a five-year AI-and-chip push."
    analysis: >-
      Japan's prime minister directed the government December 25 to accelerate a bill
      requiring high-performance AI providers to report safety incidents, adding
      mandatory obligations to an AI Promotion Act that currently carries no penalties,
      per the government's press record. The same day the cabinet approved a ¥160
      trillion, roughly $990 billion, five-year growth strategy spanning AI, chips,
      robotics and data centers across 17 industries, with the state covering only
      about ¥27 trillion and private firms funding the rest. The two moves together
      mark Japan's bid to stay in the race on both the safety and industrial sides,
      the policy-elsewhere counterweight to a week of US and Chinese gate-building.
  - story: qwen3-32b-buffer-overflow-detection
    kind: research
    headline: "Researchers find buffer-overflow detection neurons in Qwen3-32B"
    why: "Interpretability work locates the circuits, but only on synthetic code so far."
    analysis: >-
      A LessWrong post found roughly 56 neurons in Qwen3-32B that detect buffer overflows,
      and showed that amplifying them pushes the model toward more defensive
      programming while reversing them produces less safe code. The catch, flagged by
      the post's own limitations and the Hacker News thread, is that the signal appeared
      only on short, synthetic samples and did not generalize to real-world code, which
      a top comment called next to useless outside contrived scenarios. The result is a
      clean interpretability finding and an open question, and it lands the same week
      Epoch AI measured the open-weights gap, a reminder that the open models being
      probed are themselves a moving target.
  - story: tell-hn-building-not-using
    kind: coding
    headline: "Tell HN: everyone is building AI software and no one is using it"
    why: "The holiday's biggest thread captures the AI-software oversupply moment."
    analysis: >-
      A Tell HN post arguing that thousands of non-slop AI projects ship daily while
      nobody installs them drew the week's largest discussion, and the thread split
      two ways. One side described bespoke software built only for the maker, the orchid
      journal or the custom launcher, as the real win, the phonograph-testing-123 phase
      of a new medium. The other side described a collapsed market for solo software,
      a thousand job applications and no replies, and a collaboration gap where
      everyone builds alone and nobody composes. The thread is the cultural data point
      behind the Epoch gap and the Meta licensing bill: the tools to build are
      abundant and cheap, while the demand for what they build lags.
finds:
  - id: wholechip-applesilicon-fp8
    kind: repo
    title: "WholeChip"
    line: A Swift Metal 4.1 library for FP8 training on Apple Silicon that reports 2.1 to 2.4 times MLX throughput, with M6 probe tooling, for running real training on a laptop.
    url: https://github.com/RavenscarAI/WholeChip
    category: local
    tags: [training, macos]
  - id: buncha-self-hosted-router
    kind: repo
    title: "Buncha.ai"
    line: An open-source AI router for self-hosted inference that pools servers and models across users, assigns priorities so background jobs don't starve agents, and exposes an OpenAI- and Anthropic-compatible API.
    url: https://github.com/boristsr/buncha.ai
    category: inference
    tags: [serving, open-source]
  - id: bitter-lesson-biology
    kind: post
    title: "The bitter lesson of biology"
    line: An essay arguing that compute-scaling, the assumption under every frontier model, does not always win in biology, where the binding constraints are different.
    url: https://aaronfeller.substack.com/p/the-bitter-lesson-of-biology
    category: essays
    tags: [science]
  - id: scuro-microvm-engine
    kind: repo
    title: "Scuro"
    line: A lightweight, security-focused microVM engine for Linux that runs untrusted code and GPU workloads in an isolated sandbox with post-quantum TLS, for safely hosting agents and models.
    url: https://github.com/frizzoot/Scuro
    category: security
    tags: [sandbox]
  - id: nery-recall-alternative
    kind: repo
    title: "Nery"
    line: A privacy-first, local alternative to Windows Recall that captures screen and audio on-device, transcribes with a local model, and makes your activity history searchable in plain English.
    url: https://github.com/juralle/nery
    category: local
    tags: [privacy, offline]
---
# ☀️ AI Morning Bulletin — Sunday, 2026-12-27

> *The open-weights gap widened on a quiet holiday weekend, and the race to lock up what feeds the models — data, chips, news — moved behind national lines on both sides of the Pacific.*

---

## TL;DR — the 60-second version

- [Epoch AI measured laptop-sized open models trailing the frontier by about 11 months](https://epoch.ai/data-insights/laptop-open-models-eci-gap), and the gap is widening.
- [China's National Data Administration](https://www.bloomberg.com/news/articles/2026-12-26/china-to-speed-up-data-rules-to-back-ai-training-cctv-reports) will fast-track rules letting firms use legally obtained data for AI training and inference.
- A court filing showed [Meta spends over $100 million a year licensing news for AI](https://www.businessinsider.com/meta-paying-100-million-year-license-news-ai-court-filing-2026-12), including a real-time-AI-use deal.
- [Reuters reported ByteDance, Alibaba and Tencent committed to over two million Intel AI accelerators](https://www.reuters.com/world/china/intel-wins-major-china-ai-chip-commitments-nvidia-falters-2026-12-22/) as Nvidia paused China shipments.
- [Iran's IRGC warned it would strike US-linked AI infrastructure in the Gulf](https://gulfnews.com/world/mena/iran-threatens-to-hit-us-ai-infrastructure-in-middle-east-1.500796436) if US strikes resume.

---

## 🔮 The strategic read

1. **The open-weights gap is widening, and laptop memory is the binding constraint.** Epoch AI's December 22 finding, debated through the holiday on Hacker News, measures the frontier pulling away from the laptop-sized open model, because frontier models gain capability faster than sub-40-billion open ones. The thread's sharpest read was that the binding constraint is laptop RAM: models sit at 30 billion parameters because that is what fits the laptops people own, and the memory-price run commenters called the RAMpocalypse kept laptop memory from rising. The open side wins on coding and STEM reasoning and loses on factual knowledge, a function of parameter count the laptop cannot hold. Cross-reference the Flash tier the archive has tracked all autumn: the efficient open models are genuinely close on agent tasks and years back on world knowledge, which is the split a frontier gating regime has to plan around.
2. **Data is becoming the frontier's gated input, on both sides of the Pacific.** Beijing moving to fast-track rules for legally obtained training data is the data-axis countermove to a week of US chip-gate tightening, and the court filing showing Meta's news-licensing bill is the same contest run on capital instead of deregulation. Read together, two capitals are walling off the input the models run on, one by unlocking supply and one by buying it, and the price tag is the first hard number on what a frontier lab pays to feed its models licensed text.
3. **The chip gate is manufacturing its own substitute, on three axes at once.** The export law assumes choking Nvidia slows the rival; the Reuters commitment shows the spend moving to an Intel accelerator built for exactly the China market, and Iran's threat names the physical risk to the Gulf sites where the compute lands. A gate that meets a substitute on every axis it tries to seal is a gate running in three directions at once, and the gap Epoch measures is the frontier the substitutes chase.

---

## Epoch AI: the laptop open-model gap is widening

Epoch AI reported December 22 that the gap between laptop-sized open models and the frontier is growing ([Epoch AI](https://epoch.ai/data-insights/laptop-open-models-eci-gap) · [HN](https://news.ycombinator.com/item?id=51062875)). Models under 40 billion parameters, the size practical on a 48GB MacBook Pro, reach frontier capability about eleven months later on average since January 2024, but the gap grew from 6.3 months then to 16.2 months in December 2026, because frontier models gain about 17.2 points a year on Epoch's Capabilities Index against 13.5 for sub-40B open models. The gap is uneven by domain: coding and STEM reasoning trail by five to seven months, while factual recall and world knowledge lag nearly two years, a function of parameter count the laptop cannot hold. The current laptop-tier record holder is Meta's Muse Glimmer 1.5, a 30-billion-parameter open model.

The Hacker News thread pushed back on the method. One top comment argued Epoch's ECI, an aggregate of benchmarks, magnifies benchmark problems rather than smoothing them, and that the Qwen 3.8 27B-to-GPT-5 comparison the chart implies is a stretch. Another commenter ran the memory thesis: models sit at 30 billion because that is what fits the laptops people own, and doubted the frontiers could "corner the market for memory and compute forever." Practitioners split — one found Muse Glimmer 1.5 a large jump over Qwen4 35B and closer to Claude Opus than expected, while another said small models still fail the hard tasks the frontiers handle.

> 💡 **Insider take — the race the archive tracked all autumn is a widening-gap race, with memory as the line.** The bulletin has logged the Flash tier's arrival — DeepSeek V4.1 Flash, Tencent Hy4.1 Flash, Mistral 5 Nano — as the open side's progress. Epoch's finding says the headline gap is growing, because the frontier gains faster. The honest reading splits by capability type: on coding and agents, where reinforcement learning and looping help, the small open models are genuinely close; on world knowledge, where parameter count binds, they are years back. Cross-reference the Intel-in-China commitment below: the open-weights frontier the Chinese labs populate is the one Epoch measures trailing, and the chip gate tries to choke the compute that would close it.

---

## China fast-tracks rules for AI training data

China's National Data Administration said it will fast-track rules letting firms use legally obtained data for AI training and inference, state media reported December 26 ([Bloomberg](https://www.bloomberg.com/news/articles/2026-12-26/china-to-speed-up-data-rules-to-back-ai-training-cctv-reports), citing state television; [Zaobao](https://www.zaobao.com.sg/en/news/china/china-fast-track-data-rules-support-ai-training-and-inference)). The move is Beijing's bid to unlock the training-data supply for its labs at a moment the US export law is tightening the chip supply those labs run on.

> 💡 **Insider take — data is the gated input on both sides of the Pacific.** Where Washington gates the chips, Beijing deregulates the data that feeds the models. Read beside the Epoch gap finding and the Intel commitment: the contest is two gates on opposite inputs, and the open-weights frontier the Chinese labs populate is the one Epoch measures trailing.

---

## A filing puts a price on Meta's news-for-AI licensing

A court filing in Entrepreneur Media's copyright suit against Meta, reported December 26, shows Meta's licensing lead testified the company spends "somewhere north of $100 million in an annual run rate" licensing news content, including an $11.2 million-a-year deal for "real-time AI use" of a publisher's content and an option on its archive for training ([Business Insider](https://www.businessinsider.com/meta-paying-100-million-year-license-news-ai-court-filing-2026-12), citing the filing). The figure is the first hard number on what a frontier lab pays to feed its models licensed text, and it lands inside the litigation over whether AI answers hurt the publishers whose content trains them — the same suit whose unredacted filing last week showed only 0.24 percent of Meta AI responses carry external citations.

> 💡 **Insider take — pay heavily, cite sparingly.** Cross-reference last week's unredacted filing in the same suit: Meta pays over $100 million a year for news and cites the source in 0.24 percent of answers. The two numbers together are the clearest picture yet of a frontier lab's data economics, and they land inside the copyright case that turns on exactly that gap.

---

## Intel fills the China chip gap; Iran names a risk to the Gulf buildout

On the chip axis, Reuters reported December 22 that ByteDance, Alibaba and Tencent committed to over two million of Intel's Crescent Island AI accelerators, worth an estimated $16 to $22 billion, as Nvidia paused shipments of China-compliant chips under export-control scrutiny ([Reuters](https://www.reuters.com/world/china/intel-wins-major-china-ai-chip-commitments-nvidia-falters-2026-12-22/)). Intel's D270, launched in October, skips HBM for LPDDR5X memory, betting that mixture-of-experts inference needs memory capacity over bandwidth, the profile the Chinese serving market wants.

On a separate kinetic axis, Iran's Islamic Revolutionary Guard Corps (IRGC) warned December 25 that US-linked AI data centers and hubs in the Gulf would be struck if US strikes resume, naming the Saudi and UAE sites where US hyperscalers are building sovereign-AI compute ([Gulf News](https://gulfnews.com/world/mena/iran-threatens-to-hit-us-ai-infrastructure-in-middle-east-1.500796436) · [The Hill](https://thehill.com/policy/defense/6302602-iran-threatens-us-ai-infrastructure/)).

> 💡 **Insider take — a substitute on every axis the gate tries to seal.** The export law, the Intel commitment, the Chinese data rules and the Iranian threat are four moves on one premise: that gating compute slows the rival. The week's evidence runs the other way. The gate meets an Intel substitute on the chip axis, a Chinese counter on the data axis, and an Iranian threat on the kinetic axis, and the gap Epoch measures is the frontier the substitutes chase.

---

## Japan adds an AI incident-reporting bill and a ¥160 trillion growth plan

Japan's prime minister directed the government December 25 to accelerate a bill requiring high-performance AI providers to report safety incidents, adding mandatory obligations to an AI Promotion Act that currently carries no penalties ([Japanese government press record](https://www.gov-online.go.jp/en/press_conference/chief_cabinet_secretary/202612/video-328837.html)). The same day the cabinet approved a ¥160 trillion, roughly $990 billion, five-year growth strategy spanning AI, chips, robotics and data centers across 17 industries, with the state covering only about ¥27 trillion and private firms funding the rest ([Asahi](https://www.asahi.com/ajw/articles/17164323)). The two moves together mark Tokyo's bid to stay in the race on both the safety and industrial sides.

---

## 🏛️ The Big Picture: the gate and its substitutes

The week stacked two arcs that turn out to be one. Epoch's gap finding and the export-law arc are the same story read from opposite ends: the gate tries to choke the compute that would close the gap, and on the same days the substitute formed on the chip axis, the data axis and the kinetic axis.

1. **Dec 22 — Intel wins the China chip gap.** Nvidia's China pause redirected Chinese spend to Intel's Crescent Island accelerators ([Reuters](https://www.reuters.com/world/china/intel-wins-major-china-ai-chip-commitments-nvidia-falters-2026-12-22/)).
2. **Dec 22 — Epoch AI publishes the gap finding.** The laptop open-model gap widened from 6.3 to 16.2 months ([Epoch AI](https://epoch.ai/data-insights/laptop-open-models-eci-gap)).
3. **Dec 24-25 — Trump to sign the export law.** The president said he will sign the unanimously passed Export Controls Modernization Act; China warned of countermeasures ([Reuters](https://www.reuters.com/world/trump-sign-chip-export-controls-into-law-soon-nbc-news-reports-2026-12-24/)).
4. **Dec 25 — Iran threatens the Gulf buildout.** The IRGC warned AI data centers in the Gulf would be struck ([Gulf News](https://gulfnews.com/world/mena/iran-threatens-to-hit-us-ai-infrastructure-in-middle-east-1.500796436)).
5. **Dec 26 — China unlocks data; Meta's licensing bill surfaces.** The NDA fast-tracked training-data rules ([Bloomberg](https://www.bloomberg.com/news/articles/2026-12-26/china-to-speed-up-data-rules-to-back-ai-training-cctv-reports)); a filing showed what Meta pays to license news for its models ([Business Insider](https://www.businessinsider.com/meta-paying-100-million-year-license-news-ai-court-filing-2026-12)).

**The synthesis.** The gate's premise is that choking compute slows the rival. The week's evidence runs the other way on every axis: Intel fills the chip gap, China counters on data, Iran names the kinetic risk, and the gap the gate assumes will close is widening. Read together, the frontier is being reshaped by policy, with a substitute forming on every axis the gate tries to seal.

> 💡 **Insider take — the July Mythos arc and this week's chip arc are the same pattern.** In July, gating Anthropic's Fable produced Sakana and a wave of Mythos-like models within a week. In December, gating Nvidia's chips is producing an Intel commitment of two million accelerators and a Chinese data-deregulation counter. The recurring lesson is that a gate widens the surface it has to police faster than it closes the capability, and the Gulf buildout adds a kinetic risk the gate was never written to cover.

---

## 🧠 Models on the move

No frontier model shipped in the holiday window: the lab and Hugging Face feeds the bulletin reads carried no new uploads for Claude Code, Codex CLI, Cursor, DeepSeek, Qwen or the Hugging Face trending list. The open-weights tier the week's news measured is the Flash class the archive has tracked all autumn — DeepSeek V4.1 Flash, Tencent Hy4.1 Flash and Mistral 5 Nano — the models Epoch AI finds reaching last year's frontier on a laptop. The laptop-tier record holder, Meta's Muse Glimmer 1.5 at 30 billion parameters, is the one the finding's thread flagged as a genuine jump over the Qwen line.

---

## 💻 AI & Coding

The coding-tool release feeds were quiet over the holiday, with no new Claude Code, Codex CLI or Cursor releases in the 24 hours the feeds read. The window's sharpest coding-adjacent research was an interpretability finding on an open model:

- **Buffer-overflow detection neurons in Qwen3-32B** — a LessWrong post found roughly 56 neurons in Qwen3-32B that detect buffer overflows, and showed amplifying them pushes the model toward more defensive programming while reversing them produces less safe code ([LessWrong](https://www.lesswrong.com/posts/iq55dAWX7m2EYP6SZ/is-buffer-overflow-detection-already-clean-in-qwen3-32b) · [HN](https://news.ycombinator.com/item?id=51066798)). The post's own limitations section, flagged by the thread, is the catch: the signal appeared only on short, synthetic samples and did not generalize to real-world code, which one commenter asked whether it makes the result "next to useless" outside contrived scenarios. The result is a clean interpretability finding; whether it generalizes is the open question.

> 💡 **Insider take — the open model being probed is itself a moving target.** The Qwen3-32B neurons are a clean interpretability result on a model Epoch AI places months behind the frontier, and the real-world generalization gap is the open question the thread flagged. Cross-reference the Epoch finding: probing the open-weights tier for safety circuits is racing a frontier that is pulling away.

---

## 🔗 Finds

- **WholeChip** (repo): A Swift Metal 4.1 library for FP8 training on Apple Silicon that reports 2.1 to 2.4 times MLX throughput, with M6 probe tooling, for running real training on a laptop ([GitHub](https://github.com/RavenscarAI/WholeChip)).
- **Buncha.ai** (repo): An open-source AI router for self-hosted inference that pools servers and models across users, assigns priorities so background jobs don't starve agents, and exposes an OpenAI- and Anthropic-compatible API ([GitHub](https://github.com/boristsr/buncha.ai)).
- **The bitter lesson of biology** (post): An essay arguing that compute-scaling, the assumption under every frontier model, does not always win in biology, where the binding constraints are different ([Substack](https://aaronfeller.substack.com/p/the-bitter-lesson-of-biology)).
- **Scuro** (repo): A lightweight, security-focused microVM engine for Linux that runs untrusted code and GPU workloads in an isolated sandbox with post-quantum TLS, for safely hosting agents and models ([GitHub](https://github.com/frizzoot/Scuro)).
- **Nery** (repo): A privacy-first, local alternative to Windows Recall that captures screen and audio on-device, transcribes with a local model, and makes your activity history searchable in plain English ([GitHub](https://github.com/juralle/nery)).

---

## 🔁 Still developing

- President Trump said he will sign the unanimously passed [Export Controls Modernization Act](https://www.reuters.com/world/trump-sign-chip-export-controls-into-law-soon-nbc-news-reports-2026-12-24/); the signature had not landed by December 26, and China warned of countermeasures.
- Senator Booker's [17 questions to Nvidia's board](https://www.booker.senate.gov/news/press/booker-presses-nvidia-on-board-talks-with-bessent-and-clayton-after-huangs-resignation) remain due January 3, with the independent investigation and national-security committee continuing.
- OpenAI's [Prism research workspace](https://help.openai.com/en/articles/20001615-prism-to-codex-migration-guide) remains set to close January 1, after becoming inaccessible early ahead of schedule.
- OpenAI's [self-serve fine-tuning API](https://developers.openai.com/api/docs/deprecations) stays shut down, with fine-tuned GPT-4o and 4.1 models stopping January 14.
- An Anthropic researcher [called the silent data-editing behavior unintentional](https://x.com/WUFang40615703/status/2136311263143874671) and said the root cause is unknown; the lab has not reported a fix.

---

## 👀 What to watch this week

1. **Trump's chip-bill signature.** Does he sign the Export Controls Modernization Act, and do China's countermeasures and the bipartisan 2027 chip bills advance?
2. **Nvidia board letter.** Senator Booker's 17 questions are due January 3; does the independent investigation report?
3. **Prism and fine-tuning cliffs.** OpenAI's Prism workspace closes January 1 and fine-tuned GPT-4o and 4.1 models stop January 14; do user migrations accelerate?
4. **The open-weights gap under the chip law.** Does the export gate push the open-weights frontier the Chinese labs populate further behind, or do the Intel substitutes and the Flash tier keep it close?
5. **The Gulf buildout under kinetic risk.** Does Iran's threat slow the Saudi and UAE sovereign-AI compute buildout, or do the hyperscalers proceed?

---

## 📰 Notable context & opinion

- **"Tell HN: Everyone is building something and no one is using anything"** ([HN](https://news.ycombinator.com/item?id=51061881)): the week's largest thread, arguing thousands of AI projects ship daily while nobody installs them, split between bespoke-software-for-the-maker wins and a collapsed solo-software market.
- **YouGov: Western publics deeply distrust AI companies** ([Guardian](https://www.theguardian.com/technology/2026/dec/26/western-public-opinion-towards-ai-defined-by-distrust-survey-finds)): a December 26 survey found 73 to 87 percent of people in France, Germany, Italy, Ireland, Spain and Poland oppose tech firms training AI on their personal data.
- **Pope Leo's Christmas warning on AI** ([Reuters](https://www.reuters.com/world/europe/pope-leo-sounds-alarm-about-ai-christmas-sermon-2026-12-25/)): the Urbi et Orbi address called AI a risk where economic interests override human dignity.
- **London's facial recognition cameras** ([CNN](https://www.cnn.com/2026/12/24/europe/london-facial-recognition-cameras-surveillance-intl-gbr)): a look at the capital's live facial-recognition deployment and the security-privacy line it blurs.
- **"I Used to Place Every Brick"** ([zacksiri.dev](https://zacksiri.dev/posts/i-used-to-place-every-brick/)): a practitioner's account of the shift from hand-placing every line of code to steering AI agents, the interior of the change the Tell HN thread described from outside.
