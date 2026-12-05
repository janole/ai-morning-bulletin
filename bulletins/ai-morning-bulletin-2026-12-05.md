---
title: "AI Morning Bulletin — 2026-12-05"
headline: OpenAI Claims a Poincaré Disproof as the Cryptography Week Peaks
teaser: >-
  AI's mathematical reach landed on two fronts in a single day. An OpenAI
  math claim of a landmark topological result, and the week's cryptography arc
  ended in a debate over an old weakness the NSA knew a decade ago. The labs behind
  those results hit walls too, from a delayed Nvidia filing to a jailbreak
  report on a newly public Anthropic.
description: >-
  OpenAI claims a Poincaré disproof, the crypto week peaks in an ECC debate, and Nvidia and Anthropic hit governance walls.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["cryptography", "openai", "anthropic", "nvidia", "open-weights"]
coverage:
  - id: openai-math-results
    line: OpenAI's math program released a preprint claiming a disproof of the smooth four-dimensional Poincare conjecture using Khovanov-homology invariants, with a claim tracker listing the result as claimed but not independently verified.
    url: https://github.com/openai/math/tree/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026
    status: escalating
  - id: ecc-p256-rediscovery-speculation
    line: A blog post speculated that AI rediscovered an elliptic-curve weakness the NSA had known about since 2015, drawing the week's largest discussion thread, with Bruce Schneier separately relaying a rumor that P-256 was broken.
    url: https://an.dywa.ng/ecc.html
    status: new
  - id: claude-jailbreak-exploits
    line: IEEE Spectrum reported a security researcher found seven jailbreak techniques with two working on Claude and reproduced a vulnerability Anthropic had marked resolved, framed against Anthropic's newly public status.
    url: https://spectrum.ieee.org/anthropic-ipo-security
    status: new
  - id: deepseek-open-weights-safety-gate
    line: DeepSeek set conditions for withholding its most powerful future models, citing cyberattacks, chemical, biological, manipulation and loss-of-human-control risks, per Reuters and Bloomberg reporting.
    url: https://www.wsj.com/tech/ai/deepseek-could-limit-its-most-powerful-models-citing-cyberattacks-7ba7c756
    status: new
  - id: nvidia-10q-delay-controls
    line: Nvidia told the SEC it could not file its quarterly report on time, disclosing material weaknesses in internal controls tied to a board investigation, while saying prior financial statements were not misstated.
    url: https://www.wsj.com/finance/regulation/nvidia-delays-quarterly-report-due-to-material-weaknesses-in-internal-controls-4543b645
    status: new
  - id: anthropic-pace-frontier
    line: Anthropic's Jared Kaplan proposed measuring frontier pacing with pretraining loss combined with post-training capability measures, monitor-evasion tests and assessments of AI accelerating AI research, alongside embedded independent evaluators.
    url: https://www.anthropic.com/research/measuring-capabilities-pacing-frontier
    status: escalating
  - id: minimax-m4
    line: Independent benchmark analysis for MiniMax-M4 landed on Artificial Analysis, extending the open-weight model's first week after its release on domestic Chinese silicon.
    url: https://artificialanalysis.ai/models/minimax-m4
    status: escalating
  - id: openai-dots-always-on-agents
    line: OpenAI Dots users reported proactive discoveries without being asked, from road closures to obscure archives to tax errors, as Dots expanded to ChatGPT Plus and launched in the UK and EU.
    url: https://openai.com/index/introducing-dots/
    status: escalating
  - id: haru-122b-speech-model
    line: Higurashi released Haru-122B-A10B-Preview, a 122-billion-parameter full-duplex speech-to-speech model, as a preview.
    url: https://www.higurashi.ai/haru122b/
    status: new
  - id: github-copilot-opus-gpt56-retirement
    line: GitHub scheduled six more Copilot model retirements for December 14, following the November 16 retirement of Claude Opus5, GPT-5.6 Terra and Claude Opus4.8.
    url: https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/
    status: carryover
  - id: nvidia-chip-smuggling-china
    line: Commerce Secretary Lutnick is scheduled to testify before the Senate Banking Committee on December17, after Jensen Huang's December3 testimony on Nvidia chip smuggling.
    url: https://apnews.com/article/da122cf25a7d0532bc2c5c2cf8b04634
    status: carryover
finds:
  - id: weavon-pandoc-rust
    kind: repo
    title: Weavon
    line: A drop-in Pandoc replacement written in 9.3 MB of Rust, 15-50x faster and producing PDF without TeX Live, for anyone who converts documents without a giant toolchain.
    url: https://github.com/weavon/weavon
  - id: gotpqc-tls-checker
    kind: tool
    title: Got PQC?
    line: A site that checks whether a domain's TLS handshake is post-quantum, for anyone navigating the migration the NSA advisory prompted.
    url: https://www.gotpqc.com
  - id: sethmlarson-curve-key-upgrade
    kind: post
    title: How to find and upgrade SSH and PGP keys using P-256, ED25519, and Curve25519
    line: A practical guide to finding and upgrading SSH and PGP keys off P-256 to ED25519 and Curve25519, for anyone acting on the post-quantum warnings.
    url: https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys
  - id: offlane-browser-ai-tools
    kind: tool
    title: Offlane AI
    line: Fifty AI tools for photos, video, audio and PDF that run in the browser via WebGPU with no uploads and work offline once the model downloads, for anyone on slow or capped connections.
    url: https://offlaneai.com/
---
# ☀️ AI Morning Bulletin — Saturday, 2026-12-05

> *The week AI's mathematics forced a cryptography transition ended asking whether it had also rediscovered what the NSA knew a decade ago.*

---

## TL;DR — the 60-second version

- **OpenAI's math program claimed a disproof of the smooth four-dimensional Poincaré conjecture** by constructing an exotic smooth 4-sphere with Khovanov-homology invariants, though a claim tracker lists the result as claimed but not independently verified ([paper](https://github.com/openai/math/tree/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026)).
- **A blog post speculating that AI rediscovered an elliptic-curve weakness the NSA knew about since 2015** drew the week's largest thread, with cryptographers split on the evidence and Bruce Schneier relaying a rumor that P-256 was broken ([blog](https://an.dywa.ng/ecc.html)).
- **A security researcher reported seven jailbreak techniques, two working on Claude**, and reproduced a vulnerability Anthropic had marked resolved, in reporting framed against Anthropic's newly public status ([IEEE Spectrum](https://spectrum.ieee.org/anthropic-ipo-security)).
- **DeepSeek set conditions for withholding its most powerful future models**, citing cyberattacks and other risks, a safety gate that may close the frontier's leading open-weight lab ([WSJ](https://www.wsj.com/tech/ai/deepseek-could-limit-its-most-powerful-models-citing-cyberattacks-7ba7c756)).
- **Nvidia told the SEC it could not file its quarterly report on time**, disclosing material weaknesses in internal controls tied to a board investigation, while saying prior statements were not misstated ([WSJ](https://www.wsj.com/finance/regulation/nvidia-delays-quarterly-report-due-to-material-weaknesses-in-internal-controls-4543b645)).
- **Anthropic's Jared Kaplan proposed measuring frontier pacing with pretraining loss plus post-training and monitor-evasion tests**, alongside embedded independent evaluators ([Anthropic](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)).
- **Independent benchmarks for MiniMax-M4 landed on Artificial Analysis**, extending the Huawei-chip model's first week ([Artificial Analysis](https://artificialanalysis.ai/models/minimax-m4)).
- **OpenAI Dots users reported proactive discoveries without being asked**, from road closures to tax errors, in a viral thread as Dots expanded to ChatGPT Plus and launched in the UK and EU ([echo.ls](https://echo.ls/dots-cwc/)).

---

## 🔮 The strategic read

1. **AI's mathematical output has crossed from benchmarks into cryptography policy and into open mathematics itself.** A week that began with the NSA telling national-security systems to migrate to post-quantum cryptography, citing AI cryptanalysis findings, peaked Saturday in the day's biggest discussion debating whether AI had found an old weakness the NSA had known about for a decade. The same day, an OpenAI math effort put forward a landmark topological result. The through-line is that the labs' math results are no longer curiosities: they are now load-bearing for the cryptography the internet runs on and for the open problems mathematics has held for a century. The verification gap on that claim is the tell that this is moving faster than the checking can follow.

2. **The labs proving the math are the labs under scrutiny, and the two arrived together.** Nvidia's delayed financial filing and Jensen Huang's credibility crisis, the jailbreak report landing on a newly public Anthropic, and OpenAI's shrinking funding round are all governance and capital walls hitting the same companies whose mathematical output forced the cryptography transition. Standing and scrutiny are coupled: the week that made the labs look formidable in mathematics is the week that made them look fragile at the institutional level.

3. **DeepSeek's safety gate inverts the open-weight story the archive has been telling.** The lab that built the open-weight frontier, and that the Raschka analysis placed months behind the closed one, set conditions this week for holding back its frontier models, even as Amazon, Nvidia and a European consortium opened theirs. Open weights are no longer a simple open-versus-closed split. The leading open lab is holding back, and the question for the open-weight movement is whether its standard-bearer closing the top tier changes what "open" means.

---

## 🚨 Breaking today

### OpenAI claims a disproof of the smooth 4D Poincaré conjecture

OpenAI's math program released a preprint titled "Exotic four-spheres detected by Khovanov homology," dated December 4, claiming a disproof of the smooth four-dimensional Poincaré conjecture ([paper](https://github.com/openai/math/tree/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026) · [HN](https://news.ycombinator.com/item?id=50769342)). The paper says it constructs a smooth homotopy 4-sphere that is not diffeomorphic to the standard S⁴, a counterexample that would resolve the smooth 4D question, which asks whether every smooth closed 4-manifold homotopy-equivalent to S⁴ is diffeomorphic to it. The argument uses the rational skein lasagna module, a Khovanov-related invariant.

The conjecture is distinct from the classical Poincaré conjecture Grigori Perelman proved in 2003, which concerned the topological category; the smooth variant has stood as one of the hardest open problems in low-dimensional topology. A claim-status tracker lists the new result as "claimed," with a Lean proof by the claimant, while independent reproduction and author confirmation remain unchecked ([isitsolved](https://isitsolved.com/claims/3576)). The careful wording is "OpenAI claims a disproof," not "the conjecture is disproved."

The same math program's matrix-multiplication work surfaced a separate consequence the same day. New Scientist reported that the paper that settled the matrix-multiplication exponent at 9/4 also implies a superlinear lower bound on Boolean circuits for the element-distinctness problem, a longstanding challenge in complexity theory ([New Scientist](https://www.newscientist.com/article/2602472-openai-solved-a-huge-problem-in-computer-science-and-didnt-even-notice/) · [HN](https://news.ycombinator.com/item?id=50767519)). The implication was spotted by the researcher Or Zamir after the paper appeared; the AI-produced paper did not announce it. It is not a solution to P versus NP, and the result still needs careful independent scrutiny.

> 💡 **Insider take — the verification gap is the story, not the claim.** OpenAI's math program has been dropping manuscripts since October, and the pattern is now familiar: a lab asserts a major result with a Lean formalization, the independent mathematical community takes weeks to check it, and the claim sits in a "claimed but unverified" status in the meantime. The Poincaré disproof is the most consequential instance yet, because a counterexample to the smooth conjecture would be a landmark result in topology. Cross-reference the matrix-multiplication circuit bound: both landed the same day, and both are consequences of an internal model whose outputs are outpacing the community's ability to vouch for them. The reputational risk for the labs is that "claimed" hardens into "disproved" in the public memory before the checking finishes.

---

## 🏛️ The Big Picture: the cryptography week

A week that began with AI cryptanalysis findings prompting an NSA migration advisory ended with the field re-examining whether AI had found an old weakness. The timeline:

- **December 1 — Anthropic paces and rumors.** Dario Amodei's "We Must Pace the Frontier, Part 2" essay announced Anthropic delayed pretraining of an upcoming model by at least six weeks and proposed independent evaluators with the power to block risky models. The same day, the Cryptography Industry Research Group assessed Anthropic's quantum algorithm for structured lattice problems as theoretically significant but "impractical," no threat to current post-quantum standards.
- **December 2 — the open-weight wave.** Amazon shipped Ergo as open weights alongside its Trainium3SR inference chip. Nvidia announced the Nemotron 4 open-model family. Mustafa Suleyman called for a red line on uncontrollable models.
- **December 3 — the migration call.** The NSA advised national-security systems to migrate to post-quantum cryptography immediately. Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle signed a joint statement supporting NIST post-quantum standards. DeepSeek signaled it may hold back its frontier models. Jensen Huang testified to the Senate Banking Committee.
- **December 4 — the crest.** Cloudflare committed to being fully post-quantum by 2027. OpenAI's Poincaré preprint appeared. The ECC-rediscovery speculation drew the day's biggest discussion. Nvidia delayed its quarterly filing. The Claude jailbreak report landed.

The synthesis is that the companies proving the math results that prompted the cryptography transition are the same companies facing the governance, capital and security walls. The NSA advisory did not name a broken algorithm; it cited AI cryptanalysis findings as the reason to move now, and the field filled the gap with the ECC-rediscovery debate. That debate is where the week's strain shows: the largest thread was a speculation, and the cryptographers in it were as often pushing back as weighing in.

### the ECC-rediscovery speculation

The week's largest thread followed a blog post speculating that AI rediscovered an elliptic-curve attack the NSA had known about since 2015 ([blog](https://an.dywa.ng/ecc.html) · [HN](https://news.ycombinator.com/item?id=50762585)). The post connects two things: a 2015 paper by Neal Koblitz and Alfred Menezes that wondered whether the NSA had an algorithm for elliptic-curve discrete logs with effort roughly proportional to the cube root of 2^N, which would explain why the NSA dropped P-256 from its Suite B revision while keeping P-384; and the recent AI cryptography findings, which the author argues could fit that old hypothesis.

The thread's sharpest technical comment came from the elliptic-curve expert Alfred Menezes himself, who offered a plausible hypothesis that the NSA may have found an algorithm proportional to the cube root of 2^N that makes 256-bit curves breakable by rich states while 384-bit curves stay safe ([HN](https://news.ycombinator.com/item?id=50762585)). Bruce Schneier separately relayed a rumor from a reliable source that "P-256 was broken," in a post on the NSA's post-quantum transition call ([Schneier](https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html)). The pushback in the thread was strong: several commenters noted the only linked source for the "NSA knew since 2015" claim was a LinkedIn post saying "I wouldn't be surprised," and that the NSA's 2015 move to drop P-256 alongside AES-128 and SHA-256 looked like a routine tier consolidation rather than evidence of a secret attack.

This is speculation, not an established finding. The 2015 paper raised the possibility; it did not show the NSA had such an algorithm, that P-256 is broken, or that AI has now reproduced one. What is verified is the broader context: Anthropic's October research traced the NIST curve seeds to a pseudorandom generator, finding deliberate subversion less plausible, not a break; and the cryptography week's migration call was a precautionary response to AI cryptanalysis, not a confirmation that a specific algorithm fell.

> 💡 **Insider take — the migration is real even if the rediscovery is not.** The honest reading of the week is that AI's cryptanalysis output spooked the NSA into an early migration call without anyone showing a broken algorithm, and the field then debated whether an old weakness had been rediscovered. The ECC post is a lead, not a finding: it flags a theme (AI reaching into cryptography) before it becomes its own story, and the thread's job was to pressure-test it. Cross-reference the Anthropic lattice result the CIRG assessed as "impractical": the verified cryptanalysis is significant but impractical, and the speculation is the unverified significant-and-practical version. The risk for a reader is conflating "the NSA is worried" with "P-256 is broken," and the thread's pushback is the correction.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| **MiniMax-M4** | MiniMax | Escalating; independent benchmarks land on Artificial Analysis after the Dec4 release on Huawei silicon | [Artificial Analysis](https://artificialanalysis.ai/models/minimax-m4) |
| **Haru-122B-A10B** | Higurashi | Released (preview); 122B full-duplex speech-to-speech | [Higurashi](https://www.higurashi.ai/haru122b/) |

### MiniMax-M4's first independent benchmarks

The Artificial Analysis page for MiniMax-M4 went up, giving the open-weight model its first independent benchmark readout after its December 4 release on domestic Chinese silicon ([Artificial Analysis](https://artificialanalysis.ai/models/minimax-m4) · [HN](https://news.ycombinator.com/item?id=50766453)). The thread's reception stayed on the efficiency claim from Wednesday: a model on a Huawei 950DT chip outpacing Nvidia's GB300 on inference throughput. The benchmark readout is the next checkpoint for whether the Huawei-chip result holds up under independent scoring.

### DeepSeek's open-weights safety gate

DeepSeek set conditions for withholding its most powerful future models from public release, citing cyberattacks, chemical, biological, manipulation and loss-of-human-control risks, per Reuters and Bloomberg reporting December 3 ([WSJ](https://www.wsj.com/tech/ai/deepseek-could-limit-its-most-powerful-models-citing-cyberattacks-7ba7c756) · [SCMP](https://www.scmp.com/tech/tech-trends/article/3376814/deepseek-may-keep-its-most-powerful-ai-models-closed-source-safety)). The policy says that if a model reaches or exceeds leading systems in any of the four high-risk areas, DeepSeek may not release the weights unless an internal assessment documents an adequate safety margin, and may add safeguards, delay release, offer a different version, or remove hazardous capabilities. The safety assessment and its margin stay internal, not independently verified.

> 💡 **Insider take — the standard-bearer closing the tier changes what "open" means.** DeepSeek is the lab that built the open-weight frontier the archive has tracked, and the Raschka analysis placed the open camp months behind the closed one. The same lab setting a safety gate that may close its most powerful future models is the inversion of the open-weight surge from earlier in the week, when Amazon, Nvidia and a European consortium opened theirs. Cross-reference the Wednesday edition's Huawei-chip result: the open-weight movement's momentum is now coming from a lab that is holding back on whether to release its next frontier at all. The question for the open-weight community is whether the standard-bearer closing the top tier shifts the movement from "catching up" to "splitting along a safety line."

### Anthropic's pacing-measurement research

Anthropic's chief science officer Jared Kaplan published "Measuring model capabilities for pacing the frontier," sharing the lab's pretraining-loss trend for the first time ([Anthropic](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier) · [HN](https://news.ycombinator.com/item?id=50765700)). Kaplan argues pretraining loss is useful but should not be the sole pacing measure: it can forecast a model's capabilities before reinforcement learning, yet it misses capability gains from RL, can be made to look worse without making the final model weaker, and could incentivize labs to shift effort toward RL. Anthropic proposes combining loss with post-training capability measures, tests of monitor evasion, and assessments of how much AI is accelerating AI research and whether humans remain in the loop, alongside embedded independent evaluators and a delay before using frontier-advancing internal models for AI-capability R&D.

> 💡 **Insider take — the speedometer is arriving after the speed limit.** Dario Amodei's December 1 essay proposed independent evaluators with the power to block models, and Kaplan's post is the measurement methodology that would tell those evaluators when to act. Cross-reference the Poincaré and matrix-multiplication claims the same day: the pacing framework's hardest case is a lab asserting a major mathematical result whose verification lags behind its announcement. The Kaplan post's candor about loss missing RL gains is the tell that the pacing debate has moved from "should we slow down" to "what would we even measure."

---

## 💻 AI & Coding

### AI-written GPU kernels race under stress

A finding worth noting for anyone running AI-generated code in production: across 31 AI-written GPU kernels that pass their tests, 14 race under the PTX execution model, meaning the test suite can green-light a kernel that breaks under real concurrency ([GitHub](https://github.com/ShreshthRajan/syncsan/blob/main/docs/findings/ai-kernels.md) · [HN](https://news.ycombinator.com/item?id=50768396)). The writeup is a cautionary data point for the agentic-coding wave: a passing test is not a correctness proof, and GPU kernels are the kind of generated code where the gap between test-pass and correct-in-the-real-world shows up as a silent race.

### Coding-agent tooling

- **Serra** is an open-source harness for running coding agents from Slack, Telegram, Discord or ClickUp, so a team can dispatch and watch agent runs from the chat surface they already live in ([GitHub](https://github.com/isacssw/serra)). A small Show HN, but the shape is the growth of the harness layer: the agent's home is shifting from the terminal toward the chat surface where the human already is.

---

## 🚀 New apps & services

### OpenAI Dots' proactive discoveries go viral

OpenAI's Dots, the always-on personal agents the archive has tracked since September, drew the week's second-largest thread after a user reported their Dot made a discovery without being asked ([echo.ls](https://echo.ls/dots-cwc/) · [HN](https://news.ycombinator.com/item?id=50768834)). The post's author connected their Dots to Gmail, and the Dot linked an email thread about changing the wording on a forthcoming book cover to a German preorder listing that still used the old wording, a catch the author and their publisher had both missed. The thread filled with readers reporting their own proactive catches: road closures on a route to an event, an obscure UK National Archives livestream on a topic the Dot had inferred the user cared about, a tax error that saved one reader roughly 750 pounds, a fire-extinguisher collection reminder with the city's hazard-item drop-off hours attached.

OpenAI describes Dots' background access as read-only proactive research, and says consequential work should be reviewed ([OpenAI](https://openai.com/index/introducing-dots/)). TechRadar reported Dots expanded to ChatGPT Plus and launched in the UK and EU on December 2 ([TechRadar](https://www.techradar.com/ai-platforms-assistants/chatgpt/chatgpts-new-dots-feature-launches-in-the-uk-and-eu-today-giving-you-an-ai-personal-assistant-that-works-for-you-24-7-and-mine-has-already-spotted-something-id-completely-missed)).

> 💡 **Insider take — the proactive agent crossed from novelty to a habit for its first users.** The thread's recurring pattern is a user skeptical for weeks, then a Dot surfacing something they would not have found themselves, and the user rethinking their stance. Cross-reference Anthropic's Cowork going mobile in July and the persistent-agent theme the archive has tracked: the category's shift from "chat with a model" to "delegate to a cloud agent that reaches you" is arriving in user experience, not just in product launches. The privacy counter-current in the thread, a user disabling Gmail access after a Dot went too far, is the trust boundary the proactive agent has not yet drawn.

---

## 🔗 Finds

- **Weavon** (repo): A drop-in Pandoc replacement written in 9.3 MB of Rust, 15-50x faster and producing PDF without TeX Live, for anyone who converts documents without a giant toolchain ([GitHub](https://github.com/weavon/weavon)).
- **Got PQC?** (tool): A site that checks whether a domain's TLS handshake is post-quantum, for anyone navigating the migration the NSA advisory prompted ([Got PQC](https://www.gotpqc.com)).
- **How to find and upgrade SSH and PGP keys using P-256, ED25519, and Curve25519** (post): A practical guide to finding and upgrading SSH and PGP keys off P-256 to ED25519 and Curve25519, for anyone acting on the post-quantum warnings ([Seth M. Larson](https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys)).
- **Offlane AI** (tool): Fifty AI tools for photos, video, audio and PDF that run in the browser via WebGPU with no uploads and work offline once the model downloads, for anyone on slow or capped connections ([Offlane AI](https://offlaneai.com/)).

---

## 🔁 Still developing

- **GitHub scheduled six more Copilot model retirements for December 14**, following the November 16 retirement of Claude Opus5, GPT-5.6 Terra and Claude Opus4.8 ([GitHub](https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/)).
- **Commerce Secretary Lutnick is scheduled to testify before the Senate Banking Committee on December 17**, after Jensen Huang's December 3 testimony on Nvidia chip smuggling ([AP](https://apnews.com/article/da122cf25a7d0532bc2c5c2cf8b04634)).

---

## 👀 What to watch this week

1. **The Poincaré claim's verification.** Does the Lean formalization hold up under independent mathematical scrutiny, and does the claim harden from "claimed" to "disproved" or soften to "error"?
2. **The ECC-rediscovery debate.** Does a specific AI cryptanalysis result surface that backs the speculation, or does the pushback settle it as a closed lead?
3. **Nvidia's 10-Q.** When does the delayed quarterly report land, and what does the board investigation conclude?
4. **Copilot model retirements, December 14.** Six more models leave GitHub Copilot, the next cliff after the November 16 retirements.
5. **Lutnick's Senate testimony, December 17.** The Commerce Secretary's appearance before the Banking Committee is the next act of the Nvidia-chip-smuggling thread.

---

## 📰 Notable context & opinion

- **"Intellectual Debt After Generative AI" drew the day's biggest essay discussion.** The Noema piece argues generative AI is piling up a new kind of intellectual debt, where the systems that work are understood less than the ones they replaced ([Noema](https://www.noemamag.com/intellectual-debt-after-generative-ai/) · [HN](https://news.ycombinator.com/item?id=50757517)).
- **"The spectrum between coding and vibe coding" is a practitioner's map of the current coding-agent landscape.** Dmitry Frank's essay walks the spectrum from hand-written code through agentic coding, for anyone calibrating where on the spectrum their own work now sits ([Dmitry Frank](https://dmitryfrank.com/articles/ai_for_coding_in_2026) · [HN](https://news.ycombinator.com/item?id=50763084)).
- **"Make Me a Million-Bench" is a benchmark where AIs build companies in the real world.** Andon Labs, the team behind the Pion autonomous-company agent, released an eval in which agents start and run real businesses, an outer bound on the agentic-coding wave's ambitions ([Andon Labs](https://andonlabs.com/evals/mmm-bench) · [HN](https://news.ycombinator.com/item?id=50769052)).
