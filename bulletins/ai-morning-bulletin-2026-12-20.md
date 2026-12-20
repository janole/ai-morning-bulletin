---
title: "AI Morning Bulletin — 2026-12-20"
headline: Opus 5.5's Biology Refusals Ignite a Scientific-Freedom Backlash
teaser: >-
  Anthropic's safety gates drew a practitioner backlash over the weekend, as a viral post framed the lab as a threat to scientific freedom and researchers weighed a move to open weights. OpenAI posted an unverified proof of the BSD rank conjecture, Meta's Muse Video 2 took the top video-arena spot from Google, and Alibaba's HappyWan video model reached a revenue milestone.
description: >-
  Opus 5.5's biology refusals spark a scientific-freedom backlash; OpenAI claims the BSD rank conjecture; Muse Video 2 and Alibaba's HappyWan lift video AI.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["anthropic", "openai", "safety", "open-weights", "meta"]
coverage:
  - id: anthropic-opus-biology-refusals
    title: Opus 5.5's biology safeguards block legitimate research
    line: A biomedical postdoc's report that Opus 5.5 refuses biology-adjacent code drew corroboration from researchers across biology, chemistry and cybersecurity, many of whom said they are moving to open weights or rival models.
    url: https://news.ycombinator.com/item?id=50968353
    status: new
  - id: openai-bsd-rank-conjecture
    title: OpenAI's BSD rank-conjecture claim
    line: OpenAI posted a preprint claiming to prove the rank part of the Birch-Swinnerton-Dyer conjecture for every elliptic curve over Q, a Clay Millennium problem that remains listed as unsolved pending independent verification.
    url: https://github.com/openai/math/tree/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026
    status: new
  - id: meta-muse-video-2
    title: Meta's Muse Video 2
    line: Meta released Muse Video 2, generating 4-to-30-second clips with synchronized sound at 720p, with VentureBeat reporting it overtook Google as the highest-scoring AI video model globally.
    url: https://dev.meta.ai/models/muse-video
    status: new
  - id: alibaba-happywan-ai-revenue
    title: Alibaba's HappyWan and AI revenue
    line: Alibaba's HappyWan video model helped push its AI services past RMB 30 billion in annualized recurring revenue, reaching a fiscal-year target about three months early.
    url: https://www.scmp.com/tech/big-tech/article/3378573/alibabas-happywan-model-powers-ai-revenue-chinese-tech-giant-surpasses-growth-target
    status: new
  - id: olmo-next-72b-moe
    title: Ai2's next OLMo model
    line: Ai2 and Google Cloud detailed a next OLMo model, a 72.6-billion-parameter hybrid MoE trained on 14T tokens across 3,072 Cloud TPU v4 chips in 17.8 days, with a full open release planned for early 2027.
    url: https://cloud.google.com/blog/products/ai-machine-learning/co-designing-the-next-olmo-model-on-google-cloud-tpus
    status: new
  - id: openai-skydive
    title: OpenAI's Skydive voice-and-screen agent
    line: Researchers affiliated with Virginia Tech and Zoom showed a recorded voice command played over a video call could make OpenAI's Skydive open a webpage on a Mac without the owner speaking or touching it.
    url: https://www.axios.com/2026/12/19/openai-skydive-security-nightmare
    status: escalating
  - id: china-humanoid-robot-standards
    title: China's humanoid-robot standards roadmap
    line: China published a multi-agency roadmap aiming for at least 100 key humanoid-robot standards by 2028, with 200-plus companies and institutions participating across AI brains, robot systems, applications and safety.
    url: https://english.www.gov.cn/news/202612/18/content_WS6b252929c6d00ca5f9a0f0af.html
    status: new
  - id: nvidia-jensen-huang-board-investigation
    title: Nvidia's board investigation of Jensen Huang
    line: Senator Booker's 17 questions to Nvidia's board remain due January 3, with the independent investigation and new national-security committee continuing.
    url: https://www.booker.senate.gov/news/press/booker-presses-nvidia-on-board-talks-with-bessent-and-clayton-after-huangs-resignation
    status: carryover
  - id: openai-prism-shutdown
    title: OpenAI Prism early shutdown
    line: OpenAI's Prism research-writing workspace remains set to close January 1, after becoming inaccessible early ahead of schedule.
    url: https://help.openai.com/en/articles/20001615-prism-to-codex-migration-guide
    status: carryover
  - id: openai-fine-tuning-deprecation
    title: OpenAI ends self-serve fine-tuning
    line: OpenAI's self-serve fine-tuning API stays shut down, with fine-tuned GPT-4o and 4.1 models stopping January 14.
    url: https://developers.openai.com/api/docs/deprecations
    status: carryover
cards:
  - story: anthropic-opus-biology-refusals
    kind: policy
    headline: "Opus 5.5's biology safeguards block legitimate research"
    why: Researchers across biology, chemistry and security say the safeguards now refuse routine work.
    analysis: >-
      The backlash tests the same tension Saturday's $2T close papered over: the market rewarded Anthropic's
      restraint the same week its practitioners rejected it. The overbroad refusals read to the thread as a paywall, with the capabilities a researcher needs
      locked behind the Life Sciences Verification Program and enterprise contracts, and the gate that slows rivals' access to know-how while Anthropic's
      internal models keep the work. Whether the safeguards tighten or loosen turns on whether the $2T valuation holds if the gated capability falls
      behind the shipped one, and the community's move to open weights is the early signal.
  - story: openai-bsd-rank-conjecture
    kind: research
    headline: "OpenAI posts an unverified proof of the BSD rank conjecture"
    why: A Clay Millennium problem is claimed, but unchecked and Clay still lists it unsolved.
    analysis: >-
      The BSD claim lands against a track record: OpenAI's own math repository logs earlier withdrawals and substantial proof
      repairs, so a preprint this size arrives as a claim, not a settled result. Clay still lists the conjecture unsolved, and the preprint
      claims the rank equality, not the full leading-coefficient formula. The value of an AI proof is the checking that follows, and the
      formalization tooling, Lean and Anthropic's Rattle, is where the verdict gets made. The announcement is the news; the
      number-theorist review is the consequence that will take longer.
  - story: meta-muse-video-2
    kind: launch
    headline: "Meta's Muse Video 2 takes the top video-arena spot from Google"
    why: 30-second clips with sound at 8 cents a second put Meta ahead in video generation.
    analysis: >-
      Muse Video 2 puts Meta ahead in video generation the same week Alibaba's HappyWan drove a jump in video revenue, and the
      two releases frame video as where AI is actually monetizing for the big platforms. Meta's edge is distribution through Instagram, WhatsApp, and
      Edits plus an API at 8 cents a second, and the Content Seal watermark is the provenance layer. The arena lead over Google is the capability
      signal, and the question is whether Google responds or whether the open video models, HappyWan among them, press the price Meta just set.
  - story: alibaba-happywan-ai-revenue
    kind: business
    headline: "Alibaba's HappyWan pushes AI revenue past its fiscal target early"
    why: A video model drove a 250% jump in daily video revenue and RMB 30B in AI annualized revenue.
    analysis: >-
      HappyWan's revenue milestone is the clearest sign that video generation is monetizing at scale, and it pairs with Meta's Muse
      Video 2 to frame a two-continent race. The RMB 30 billion is annualized run-rate, not booked revenue, and HappyWan is a growth driver rather than the
      sole cause. The 250% figure is daily video-model revenue in the week after launch, not all AI revenue. The signal for the closed labs is that a
      Chinese video model is pulling real revenue at the same moment Meta takes the arena lead, and the efficiency axis now has a price tag in yuan.
  - story: openai-skydive
    kind: security
    headline: "A recorded voice over a call makes Skydive open a webpage"
    why: Researchers show Skydive acts on injected audio without the owner speaking or touching the Mac.
    analysis: >-
      The voice-injection demo is the computer-use agent's attack surface opening up: a recorded command over a call made Skydive act
      without the owner speaking or touching the Mac, in about 2.6 seconds. OpenAI's two-stage safeguard and user-interrupt controls are the stated
      defenses, but no independent replication or OpenAI confirmation has landed, and the researchers' multi-device propagation is a risk claim
      rather than a demonstrated spread. The live-video input that made Skydive fast is the same channel an injected audio rides, and voice is now an
      attack vector the agent's monitors have to catch.
  - story: olmo-next-72b-moe
    kind: research
    headline: "Ai2's next OLMo is a 72.6B MoE trained on 3,072 TPUs"
    why: 70% less pretraining compute than Olmo 3, with a full open release planned for early 2027.
    analysis: >-
      Next OLMo presses the efficiency axis from below: 70% less pretraining compute than Olmo 3 at a preliminary 69.1 on OlmoBaseEval, with a
      72.6-billion-parameter hybrid MoE keeping 4.1B active per token. The TPU v4 run in 17.8 days is the training-cost signal, and the Kimi Delta
      Attention hybrid is the architecture choice that gets it there. The full open release planned for early 2027 is the commitment that matters, and the
      research preview is the access tier before it. Cross-reference Mistral Nano and chonk.cpp: the open stack is closing the inference-cost gap from both ends.
  - story: china-humanoid-robot-standards
    kind: policy
    headline: "China sets a 100-standard roadmap for humanoid robots by 2028"
    why: A national standards push spans AI brains, robot systems, applications and safety, with 200-plus organizations signed on.
    analysis: >-
      China's humanoid-robot standards push is a national bet on embodied AI: a multi-agency roadmap aiming for 100 key standards by 2028, with
      200-plus organizations signed on, spanning AI brains, robot systems, applications and safety. It is a standards-building plan, not rules in force,
      and the 2028 horizon is the commitment that makes it a signal. The push pairs with the country's open-weights and compute work as the embodied-AI
      layer of the same stack, and the standards are the infrastructure a domestic robotics industry would build on.
finds:
  - id: rattle-mac
    kind: repo
    title: Rattle-Mac
    line: A port that runs Anthropic's Rattle verification language on macOS Apple Silicon in 1.1 seconds, putting formal verification within reach of a Mac.
    url: https://github.com/saadfikri/rattle-mac
    category: math
    tags: [formal-verification, macos]
  - id: cargo-antt
    kind: repo
    title: Cargo-Antt
    line: A Cargo tool that verifies Safe Rust with Aeneas and Anthropic's AnTT, extending machine-checked verification into the Rust toolchain an agent already uses.
    url: https://github.com/GavinRay97/cargo-antt
    category: math
    tags: [formal-verification, rust]
  - id: patchbay
    kind: repo
    title: Patchbay
    line: A live map of what your agents are doing, an observability layer for multi-agent runs that surfaces each agent's actions as they happen.
    url: https://github.com/ktataa/patchbay
    category: agents
    tags: [observability, multi-agent]
  - id: dont-pay-claude-api-rates
    kind: post
    title: Don't pay Claude API rates
    line: A practitioner guide to cutting Claude API costs with prompt caching and cheaper fallback models, with the numbers behind each swap.
    url: https://lukasschwab.me/blog/gen/dont-pay-claude-api-rates.html
    category: essays
    tags: [costs]
  - id: ml-news
    kind: tool
    title: ML News
    line: A Hacker-News-style aggregator for machine-learning papers, opinion and videos, with a daily evals dashboard and simple explainers of the papers it surfaces.
    url: https://mlnews.fyi/
    category: apps
    tags: [hacker-news]
---
# ☀️ AI Morning Bulletin — Sunday, 2026-12-20

> *The lab that gated biology research spent the weekend watching its customers make the case for open weights.*

---

## TL;DR — the 60-second version

- Researchers report [Opus 5.5 refusing legitimate biology, chemistry and security code](https://news.ycombinator.com/item?id=50968353), drawing a scientific-freedom backlash.
- [OpenAI posted an unverified proof of the BSD rank conjecture](https://github.com/openai/math/tree/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026), a Clay Millennium problem still listed as unsolved.
- [Meta's Muse Video 2](https://dev.meta.ai/models/muse-video) generates 30-second clips with sound and overtook Google as the top-scoring AI video model.
- Alibaba's [HappyWan video model](https://www.scmp.com/tech/big-tech/article/3378573/alibabas-happywan-model-powers-ai-revenue-chinese-tech-giant-surpasses-growth-target) helped push its AI revenue past a RMB 30B target early.
- Researchers showed a recorded voice over a call can make [Skydive](https://www.axios.com/2026/12/19/openai-skydive-security-nightmare) open a webpage without the owner's input.

---

## 🔮 The strategic read

1. **The safety-gating backlash is sharpening the open-models argument, and the labs' own customers are making it.** A week of Anthropic gating turned into the strongest case the open-weights camp has had, with Yann LeCun calling it the strongest argument yet for open models and a Tell HN thread full of researchers quitting subscriptions for DeepSeek, Gemini or self-hosted weights. The gate meant to slow capability diffusion is accelerating the open-weights substitute, and the axis the closed labs compete on is shifting from capability to access.
2. **AI mathematics has reached the Millennium-prize frontier, and verification is now the story.** OpenAI's BSD rank-conjecture preprint, landing in a week that also saw Claude-assisted Lean proofs, puts the field at the Clay-problem line. The pattern repeats: labs announce, the community checks, and OpenAI's own math repository records earlier withdrawals and repairs. The trust layer, Lean formalization and Anthropic's Rattle, is what makes an AI proof worth anything, and the claim is the news while the checking is the consequence.
3. **Video generation has become a two-continent revenue race.** Meta's Muse Video 2 took the top arena spot from Google the same week Alibaba's HappyWan drove a 250% jump in daily video-model revenue and pushed Alibaba's AI annualized revenue past its RMB 30 billion target early. Video is where AI is actually monetizing for the big platforms, and the race is now running simultaneously in the US and China.

---

## 🚨 Breaking today

### Opus 5.5's biology safeguards block legitimate research

A biomedical postdoc reported on a [Tell HN](https://news.ycombinator.com/item?id=50968353) that Opus 5.5 refuses to touch any biology-adjacent code, returning a safeguard flag reading "Details: [bio]" on steady-state blood-cell data that raises no biosafety question. The post said the model worked well for about two months before deteriorating "a couple days ago," while Fable 5.2 continues to help.

The thread drew corroboration across fields. A microbiology graduate student wrote that Opus 5.5 inconsistently bounces wet-lab and bioinformatics prompts while Opus 5 cheerfully helped design universal primers, and an R1-university AI-IT staffer wrote that Claude has been unusable for bio and chemistry work since Fable 5, with a certified-researcher path to lift the safeguards "practically a black hole." Researchers reported refusals on computational chemistry, Fourier optics flagged as cryptanalysis, and cybersecurity work including resume reading and threat modeling. One commenter wrote that Claude blocked him from asking which of Anthropic's own biological Conjectures were relevant to his research.

Anthropic's Opus 5.5 launch materials acknowledge expanded biology safeguards and offer a Life Sciences Verification Program for vetted research organizations whose work is impeded. The refusals extend the gating posture from Saturday's [pretraining-research block](https://www.anthropic.com/news/expanding-safeguards-ai-research), which blocks LLM-pretraining research in the next Opus by default while exempting Anthropic's internal models.

The reaction hardened over the weekend. A widely-shared post calling Anthropic "one of the greatest threats to scientific freedom" drew a long thread ([post](https://twitter.com/mark_k/status/2134189805395120497) · [HN](https://news.ycombinator.com/item?id=50965083)), and Yann LeCun, the former Meta chief AI scientist who now runs the Paris-based startup AMI Labs, wrote that it was "never been a stronger argument for open models and open research" ([post](https://twitter.com/ylecun/status/2134295429923676256)). A satirical [MIT + NO CLAUDE license](https://github.com/the-shop/mitnc) barring Claude from a project's code drew its own long thread ([HN](https://news.ycombinator.com/item?id=50966598)), and a chatbot that refuses every request, posted as a research preview, rounded out the mood ([Claudnt](https://www.daniellitt.com/research-preview/)).

> 💡 **Insider take — the gate is accelerating the substitute.** The safeguards are doing what the pretraining block does one layer up: slowing rivals' access to capability while Anthropic's own internal models keep it, and pushing the people they hit toward DeepSeek, Gemini and self-hosted weights. LeCun's "strongest argument yet for open models" is the framing the open-weights camp has been waiting for, and a thread full of researchers quitting subscriptions is the demand signal behind it. The gate meant to slow capability diffusion is speeding the open-weights route around it.

---

## 🏛️ The Big Picture: AI mathematics reaches the Millennium-prize frontier

A week that began with Claude-assisted Lean proofs and now includes an unverified proof of one of the Clay Mathematics Institute's seven Millennium Prize problems has put AI mathematics at the frontier number theorists have spent decades on.

- **December 8 — Claude-assisted Lean proofs.** Levent Alpöge posted Claude-assisted Lean proofs of 41 statements, which an independent check confirmed.
- **December 17 — further theorems.** [MIT posted further theorems](https://math.mit.edu/~drew/alpoge-anon-claude/further/index.html) beyond the 41, extending the effort that drew a long thread on whether AI-assisted proofs count.
- **December 19 — OpenAI's BSD claim.** [OpenAI posted a preprint](https://github.com/openai/math/tree/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026) claiming the rank equality of the Birch-Swinnerton-Dyer conjecture for every elliptic curve over Q.

The preprint claims the rank part of the conjecture, the equality of an elliptic curve's rational-point rank with the order of vanishing of its L-function at s=1, but explicitly not the full leading-coefficient formula. The claims are coming faster than the checking can follow: Clay still lists the conjecture unsolved, and OpenAI's own math repository logs earlier withdrawals and substantial proof repairs on other manuscripts. The trust layer is where the verdict gets made, and the verification tooling filling Show HN this week, from Rattle to the repos in 🔗 Finds, is the real work behind an announcement.

> 💡 **Insider take — the announcement is a claim, and the verdict is the checking.** OpenAI's math repository has a public history of withdrawn and repaired proofs, so the BSD preprint arrives against a track record of corrections rather than settled results. The value of an AI proof is the checking, and the formalization tooling, Lean and Anthropic's Rattle, is where the verdict gets made. A claim this size will draw number theorists, and the verdict will take longer than the press cycle.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **Muse Video 2** | Meta | Launched Dec 16; #1 on Artificial Analysis video arena | [dev.meta.ai](https://dev.meta.ai/models/muse-video) |
| **Next OLMo (72.6B MoE)** | Ai2 + Google Cloud | Research preview; full open release planned for early 2027 | [Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/co-designing-the-next-olmo-model-on-google-cloud-tpus) |
| **HappyWan** | Alibaba | Launched; Alibaba video-generation model | [SCMP](https://www.scmp.com/tech/big-tech/article/3378573/alibabas-happywan-model-powers-ai-revenue-chinese-tech-giant-surpasses-growth-target) |

### Ai2's next OLMo: a 72.6B MoE on 3,072 TPUs

Ai2 and Google Cloud detailed the [next OLMo](https://cloud.google.com/blog/products/ai-machine-learning/co-designing-the-next-olmo-model-on-google-cloud-tpus), a 72.6-billion-parameter hybrid mixture-of-experts model with 4.1B parameters active per token, 256 routed experts with 8 selected per token and a shared expert, and hybrid attention using full attention every eighth layer and Kimi Delta Attention in the others. It was trained on 14T tokens across 3,072 Cloud TPU v4 chips in 17.8 days, using Cloud Pathways across 768 hosts. Ai2 reports a preliminary 69.1 on OlmoBaseEval against 61.4 for Olmo 3 32B, with roughly 70% less pretraining compute; these are the teams' own figures, not an independent evaluation. A non-commercial research preview is available by application, with a full open release planned for early 2027.

> 💡 **Insider take — open weights press the efficiency axis from below.** Next OLMo's 70% compute cut is the efficiency signal that closed labs' token-efficiency models, like Gemini Helium, are trying to hold, and it lands beside Meta's Muse Glimmer 1.5, Mistral's Nano running on a laptop, and chonk.cpp hitting 107 tokens a second on one RTX3090. The open stack is closing the inference-cost gap from both ends, and the 2027 full release is the commitment that turns a research preview into a frontier the closed labs have to price against.

---

## 🎨 Big-lab launch — Meta Muse Video 2

Meta released [Muse Video 2](https://dev.meta.ai/models/muse-video) on December 16, alongside Muse Image 2, describing them as its most capable media models yet. Muse Video 2 generates 4-to-30-second clips at 720p with synchronized sound from text, image, video or audio references, can extend and edit footage, and builds longer multi-scene videos from a single request ([Meta](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/) · [HN](https://news.ycombinator.com/item?id=50960160)). The API model is listed as `muse-video-2.0` at $0.08 per second, about $2.40 for a 30-second clip, and the models are rolling out across Muse, Instagram, Edits, WhatsApp and Messenger. Meta says generated media carry its invisible Content Seal watermark.

[VentureBeat reported](https://venturebeat.com/technology/metas-muse-video-2-overtakes-google-as-the-highest-scoring-ai-video-model-globally-offering-30-second-clips-for-2-40) that Muse Video 2 overtook Google as the highest-scoring AI video model globally.

> 💡 **Insider take — Meta's edge is distribution plus price.** Muse Video 2's arena lead is the capability signal, but Meta's durable edge is the distribution: pushing the model into Instagram, WhatsApp and Edits is the channel advantage OpenAI and Anthropic cannot match, and the $0.08-a-second API is the price that puts it within reach of developers the closed video models do not court. Cross-reference Alibaba's HappyWan: video generation is now a two-continent race, and Meta and Alibaba are both shipping into it at the same moment, with the arena lead and the revenue lead on opposite sides of the Pacific.

---

## 💻 AI & Coding

### Code-review tooling meets the oversight gap

The agent-oversight and verification tooling that Saturday's [OpenAI agent-oversight study](https://openai.com/index/human-oversight-of-ai-research) and Anthropic's Rattle implied kept landing on Show HN. Assert, posted December 18, is a code-review environment built around delegating to agents and reviewing the product before the code, with pull requests rather than agent sessions as the source of truth ([Assert](https://assert.dev/writing/new-way-of-reviewing-software) · [HN](https://news.ycombinator.com/item?id=50957838)). The verification repos in 🔗 Finds, Rattle-Mac and Cargo-Antt, extend the same machine-checked trust layer into the Rust and macOS toolchains an agent already runs in.

Claude Code, Codex and Cursor kept their near-daily release cadence with no major release in the 24-hour feed window; the latest visible Claude Code release was December 18's MCP-server skills generally available.

> 💡 **Insider take — review gets more rigorous as writing gets cheaper.** Assert's "review the product before the code" is the practitioner answer to the oversight gap OpenAI's own study measured, researchers unsure 43% of the time what their Codex agents decided. As writing code gets cheaper, understanding and verifying it gets more important, and the code-review tooling wave is where the rigor moves rather than where the code gets written. Cross-reference the BSD and Rattle threads: the trust layer is shifting from reviewing output to proving properties, and the agent-oversight gap is the demand signal behind it.

---

## 🚀 New apps & services

### Alibaba's HappyWan pushes AI revenue past target

Alibaba's [HappyWan](https://www.scmp.com/tech/big-tech/article/3378573/alibabas-happywan-model-powers-ai-revenue-chinese-tech-giant-surpasses-growth-target) video-generation model, which supports text, image and reference-based generation, editing and extension up to 45 seconds, helped push Alibaba's AI models and application services past RMB 30 billion in annualized recurring revenue, about $4.5 billion, reaching a fiscal-year target roughly three months early ([SCMP](https://www.scmp.com/tech/big-tech/article/3378573/alibabas-happywan-model-powers-ai-revenue-chinese-tech-giant-surpasses-growth-target) · [The Information](https://www.theinformation.com/briefings/alibabas-annualized-revenue-ai-products-crosses-4-5-billion)). The 250% rise SCMP reported was in daily revenue from Alibaba's video models in the week after HappyWan launched, not in all AI revenue. The RMB 30 billion is an annualized run-rate, not revenue booked over a full year.

> 💡 **Insider take — video is where AI monetizes, in yuan.** HappyWan's revenue milestone is the clearest sign that video generation is pulling real money at scale, and it pairs with Meta's Muse Video 2 to frame a two-continent race running the same week. The figure to watch is whether Alibaba's video revenue lead sustains as the open video models, HappyWan among them, press on the price Meta just set with the Muse Video 2 API, and the two releases put video generation where AI is actually monetizing for the big platforms on both sides of the Pacific at once.

---

## 🔗 Finds

- **Rattle-Mac** (repo): A port that runs Anthropic's Rattle verification language on macOS Apple Silicon in 1.1 seconds, putting formal verification within reach of a Mac ([GitHub](https://github.com/saadfikri/rattle-mac)).
- **Cargo-Antt** (repo): A Cargo tool that verifies Safe Rust with Aeneas and Anthropic's AnTT, extending machine-checked verification into the Rust toolchain an agent already uses ([GitHub](https://github.com/GavinRay97/cargo-antt)).
- **Patchbay** (repo): A live map of what your agents are doing, an observability layer for multi-agent runs that surfaces each agent's actions as they happen ([GitHub](https://github.com/ktataa/patchbay)).
- **Don't pay Claude API rates** (post): A practitioner guide to cutting Claude API costs with prompt caching and cheaper fallback models, with the numbers behind each swap ([lukasschwab.me](https://lukasschwab.me/blog/gen/dont-pay-claude-api-rates.html)).
- **ML News** (tool): A Hacker-News-style aggregator for machine-learning papers, opinion and videos, with a daily evals dashboard and simple explainers of the papers it surfaces ([mlnews.fyi](https://mlnews.fyi/)).

---

## 🔁 Still developing

- Senator Booker's [17 questions to Nvidia's board](https://www.booker.senate.gov/news/press/booker-presses-nvidia-on-board-talks-with-bessent-and-clayton-after-huangs-resignation) remain due January 3, with the independent investigation and new national-security committee continuing.
- OpenAI's [Prism research workspace](https://help.openai.com/en/articles/20001615-prism-to-codex-migration-guide) remains set to close January 1, after becoming inaccessible early ahead of schedule.
- OpenAI's [self-serve fine-tuning API](https://developers.openai.com/api/docs/deprecations) stays shut down, with fine-tuned GPT-4o and 4.1 models stopping January 14.

---

## 👀 What to watch this week

1. **BSD verification.** Does OpenAI's rank-conjecture proof survive independent number-theorist review, and does a Lean formalization land that matches the claimed theorem rather than a weaker statement?
2. **Anthropic backlash fallout.** Does Anthropic adjust the biology safeguards, does the Life Sciences Verification Program open beyond enterprise contracts, and does the practitioner migration to open weights and rival models accelerate?
3. **OpenAI's January cutoffs.** Prism closes January 1 and fine-tuned GPT-4o and 4.1 models stop January 14; do user migrations accelerate?
4. **Nvidia board letter.** Senator Booker's 17 questions are due January 3; does the independent investigation continue, and does the national-security committee report?
5. **The video race.** Does Google respond to Muse Video 2 taking the top arena spot, and does Alibaba's HappyWan revenue lead sustain as the open video models press on price?

---

## 📰 Notable context & opinion

- A widely-shared post calling [Anthropic "one of the greatest threats to scientific freedom"](https://news.ycombinator.com/item?id=50965083) drew a long thread framing the week's gating as a constraint on research.
- [Anthropic's Opus 5.5 launch materials](https://www.anthropic.com/news/expanding-safeguards-ai-research) frame the safeguards as capability gating; Yann LeCun's reply is the open-weights counter-argument.
- **"Notes from atop the A.I. summit"** ([idlewords](https://idlewords.com/2026/12/notes_from_atop_the_ai_summit.htm)) is Maciej Cegłowski's essay from an AI summit, a commentator's view of the industry's trajectory.
- **"Models' stances on AI debates depend on who's asking"** ([Sophron Research](https://sophronresearch.org/singularity-sycophancy/)) finds models shift their positions on AI debates depending on the asker, a sycophancy result that bears on the safeguard-overrefusal question.
- **"Perplexity, Google, Anthropic and others are releasing AI security models"** ([VentureBeat](https://venturebeat.com/security/perplexity-google-anthropic-and-others-are-releasing-ai-security-models-their-testing-records-reveal-gaps-buyers-need-to-investigate)) surveys the AI security models shipping this month, including Gemini Titanium, and finds gaps in their testing records buyers should investigate.
