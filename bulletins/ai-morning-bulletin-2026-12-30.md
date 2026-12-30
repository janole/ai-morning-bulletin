---
title: "AI Morning Bulletin — 2026-12-30"
headline: Google Discloses Gemini 4 Code Theft as the Frontier Becomes a Target
teaser: >-
  Google disclosed that an attacker stole Gemini code from a testing environment over
  Christmas, the first material cybersecurity filing for frontier model code. The same day an
  anonymous AI-assisted Lean drop claimed the Langlands program, and Anthropic's reversal
  of its data-retention pledge extended December's trust crisis from the device
  layer into the enterprise data layer.
description: >-
  Google disclosed a Gemini 4 code theft; an anonymous AI Lean drop claimed the Langlands program; Anthropic flipped Opus 5.6 to 30-day data retention.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["google", "security", "anthropic", "ai-math", "regulation"]
coverage:
  - id: google-gemini-code-exfiltration
    title: "Gemini 4 code stolen from a Google testing environment"
    line: Google disclosed an attacker exploited an employee credential to copy code from Gemini 4 Hydrogen and Carbon from a standalone testing environment, with the FBI investigating and no user data accessed.
    url: https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/
    status: new
  - id: langlands-gln-lean-proof
    title: "Anonymous Lean drop claims Langlands reciprocity and the GRH"
    line: An anonymous GitHub user published about 18 million lines of Lean claiming proofs of Langlands reciprocity for GL_n, the Grand Riemann Hypothesis and related conjectures, with MIT checks passing but the result unverified.
    url: https://github.com/constantterm/gln
    status: new
  - id: anthropic-opus56-data-retention
    title: "Anthropic flips Opus 5.6 to 30-day data retention"
    line: Anthropic classified Opus 5.6 as a Covered Model, defaulting API usage-data retention to 30 days and abandoning the widely offered zero-data-retention standard, The Information reported.
    url: https://www.theinformation.com/newsletters/applied-ai/anthropics-new-data-policy-opus-model-sparks-backlash
    status: new
  - id: israel-idf-robotics-force
    title: "Israel's IDF creates a fourth branch for robotics and AI"
    line: The IDF inaugurated a fourth branch for robotics and autonomous systems, targeting a million drones, 10,000 ground robots and 1,000 autonomous vessels by end-2028, the Times of Israel reported.
    url: https://www.timesofisrael.com/idf-inaugurates-its-4th-branch-focused-on-robotics-and-ai-eyes-autonomous-combat-units/
    status: new
  - id: house-ai-safety-hearing
    title: "House calls five AI CEOs to a Feb. 9 safety hearing"
    line: The House Energy and Commerce Committee said Amodei, Pichai, Zuckerberg, Altman and Musk agreed to testify on AI safety on Feb. 9, the New York Times reported.
    url: https://www.nytimes.com/2026/12/29/technology/musk-altman-zuckerberg-congress-ai-safety.html
    status: new
  - id: italy-eu-ai-gigafactory-bid
    title: "Italy drops its EU AI gigafactory bid"
    line: TIM canceled a board meeting expected to approve Italy's bid for an EU AI gigafactory, and a TIM-Leonardo consortium declined to submit by the Dec. 30 deadline, Bloomberg reported.
    url: https://www.bloomberg.com/news/articles/2026-12-29/italy-drops-planned-eu-ai-data-center-bid-due-to-demand-concerns
    status: new
  - id: ai-artist-spotify-crash
    title: "Spotify's top AI acts lost 68% of listeners in six months"
    line: Spotify's biggest AI acts lost 68 percent of their listeners in six months, soullessmusic reported, a data point on the AI-music cultural backlash.
    url: https://soullessmusic.com/articles/biggest-ai-artists-december-2026
    status: new
  - id: nvidia-chip-smuggling-china
    title: "Nvidia chips smuggled to China"
    line: A New York Times investigation tied Alice Huang's Megaspeed to a conduit for Nvidia chips to China aided by Jensen Huang, after Jensen Huang told the Senate he did not believe Megaspeed was diverting.
    url: https://www.nytimes.com/2026/12/29/technology/nvidia-jensen-huang-megaspeed-china-ai-chips.html
    status: escalating
  - id: huawei-ascend-chip-target
    title: "Huawei targets 2M Ascend AI chips in 2027"
    line: Huawei shipped over one million Ascend AI products in 2026 and expects record revenue above one trillion yuan on AI demand, Bloomberg and SCMP reported.
    url: https://www.bloomberg.com/news/articles/2026-12-30/huawei-touts-sales-record-and-massive-ai-chip-demand
    status: escalating
  - id: claude-desktop-umber-finch
    title: "Claude Desktop's hidden 'Umber Finch' binary"
    line: Anthropic's Addy Osmani said the lab should have been way more transparent about Claude's device fingerprinting, called the code broader than it needed to be, and vowed stronger pre-release reviews.
    url: https://x.com/addyosmani/status/2137782466043654191
    status: escalating
  - id: china-ai-law-npc-draft
    title: "China submits its first comprehensive AI law"
    line: China's NPC Standing Committee holds the Dec. 28-31 first reading of its first comprehensive draft AI Law, proposing a tiered classified system with liability for safety failures.
    url: https://www.reuters.com/world/china/china-submits-draft-ai-bill-top-legislature-first-review-xinhua-reports-2026-12-28/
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
cards:
  - story: google-gemini-code-exfiltration
    kind: security
    headline: "Google says an attacker stole Gemini 4 Carbon and Hydrogen code"
    why: "Frontier model code is confirmed as an exfiltration target, disclosed under SEC cybersecurity rules."
    analysis: >-
      The SEC 8-K Item 1.05 filing is the first material-cybersecurity disclosure for frontier
      model code, turning an incident a lab would once have absorbed quietly into a public
      filing the rules now require. The FBI investigation and a source's assessment that
      recreating either model from the stolen code would be hard frame the code as stealable
      but, without confirmed weights and training data, not yet a ready substitute. The
      thread's reading that Google's Zero Trust posture could not stop an insider-credential
      attack is the wider lesson: a frontier lab's process is now the attack surface, and
      the models a lab deploys to test environments are the models that can walk out.
  - story: langlands-gln-lean-proof
    kind: research
    headline: "An anonymous AI Lean drop claims the Langlands program and GRH"
    why: "An anonymous, reportedly AI-assisted Lean drop claims results thought generations away, with MIT checks passing but unverified."
    analysis: >-
      If it holds, the drop is arguably the most ambitious AI-mathematics result yet, resolving John
      Baez's first post-millennium problem and a swath of ProofAtlas top-100 conjectures at
      once. The bottleneck has moved from proving to verifying that the formalization captures
      the standard conjectures, the part MIT's machine checks cannot settle. Authorship
      speculation pointing to Anthropic's Levent Alpöge and Claude, unconfirmed, would put a
      frontier lab on both sides of the day's news, the victim of a code theft and the producer
      of the field's hardest proof in the same week. The thread's worry that formalization
      turns research into a closed proprietary moat is the consequence to watch.
  - story: anthropic-opus56-data-retention
    kind: business
    headline: "Anthropic flips Opus 5.6 API data retention to 30 days by default"
    why: "A lab that sold enterprises zero data retention defaulted its flagship model to 30-day logging."
    analysis: >-
      The retention flip extends December's trust crisis from the device layer into the
      enterprise-data layer, and it lands the same week the Umber Finch mea culpa confirmed the
      device test ran broader than needed. Enterprises that standardized on Opus 5.6 for
      zero-data-retention compliance now face a contract trap, the exemptions-only ZDR that
      breaks workflows built around the prior default. Read with the UK watchdog's bank-details
      warning and the House calling five CEOs to a February hearing, the trust deficit is
      drawing oversight from consumers, regulators and Congress onto the same labs at once.
  - story: nvidia-chip-smuggling-china
    kind: policy
    headline: "NYT ties Alice Huang's Nvidia-to-China chip conduit to Jensen Huang"
    why: "An investigation ties the smuggling route to Nvidia's CEO after his Senate denial, and to Alibaba's financing."
    analysis: >-
      The New York Times ties the smuggling route Singapore charged on Dec. 28 to a personal
      relationship at Nvidia's top, with Alice Huang's meetings followed by chip transactions
      and Alibaba providing billions in advance payments, after Jensen Huang told the Senate
      Banking Committee he did not believe Megaspeed was diverting chips. Read with Huawei's
      record 2026 revenue and the Gemini code theft the same week, the export gate is leaking
      and the substitution side through domestic chips, and a gate leaking from three sides
      preserves little of the lead it was built to keep.
  - story: israel-idf-robotics-force
    kind: policy
    headline: "Israel's IDF inaugurates a fourth branch for robotics and AI"
    why: "A military creates a dedicated robotics command aiming at a million drones and 10,000 ground robots by 2028."
    analysis: >-
      The IDF's fourth branch is the military face of the same physical-AI buildout China's
      commercial robotics sector and Robbyant's $840 million humanoid round represent, and it
      lands the week China's legged-robot export controls took effect. A dedicated command
      targeting a million drones, 10,000 ground robots and 1,000 autonomous vessels by
      end-2028 makes robotics a military procurement category on both sides of the export gate,
      the physical-AI layer the chip controls do not reach. Cross-reference the Pentagon's Cyber
      Effects as a Service strategy, the offensive-AI layer is now formalizing on the
      military side too.
  - story: claude-desktop-umber-finch
    kind: security
    headline: "Anthropic's Osmani concedes Umber Finch was 'broader than needed'"
    why: "An Anthropic engineer puts the hidden device-fingerprinting test on the record as broader than needed."
    analysis: >-
      Osmani's concession that the Umber Finch code was broader than it needed to be and the vow
      of stronger pre-release reviews is the first Anthropic voice to put the scope on the
      record, and it extends the trust crisis from the hidden binary to the process that was
      meant to catch it. A Patrick Wardle analysis finding the test could collect 37 device
      fields and tie Macs to a Secure Enclave key, while not resembling spyware, fills in what
      the binary actually did. Read with the Opus 5.6 retention flip, the lab is burning trust
      on the device and the data layers in the same week.
  - story: huawei-ascend-chip-target
    kind: business
    headline: "Huawei ships over 1M Ascend chips in 2026 as revenue hits a record"
    why: "A domestic chip substitute the export gate assumes it slows shipped a million units and posted record revenue."
    analysis: >-
      The million Ascend shipments and record 2026 revenue, above one trillion yuan on AI
      demand, are the substitute the two-million-chip 2027 target assumes is arriving, and
      DeepSeek's V4.1 Flash already training on Ascend shows the software stack following the
      hardware. Read with the Intel commitment from last week and the Nvidia smuggling route,
      the curb is pushing China's demand to a US-made Intel substitute and a domestic Huawei
      substitute at once, and a substitute that has already shipped a million units narrows
      the lead the gate was built to preserve.
  - story: italy-eu-ai-gigafactory-bid
    kind: policy
    headline: "Italy drops its bid for an EU AI gigafactory on the deadline"
    why: "A national bid for the EU's sovereign compute plan collapses over demand doubts on the day it was due."
    analysis: >-
      Italy's withdrawal, with TIM and Leonardo declining to submit by the Dec. 30 deadline, is
      the first visible crack in the European Union's 10-billion-euro sovereign-AI compute
      plan, and the stated reason, unresolved customer demand and capital risk, is the
      demand-side question the whole plan turns on. Read with the EFAI research lab launched
      this month and the UK watchdog's bank-details warning, Europe is assembling the
      governance and the capital for sovereign AI but losing the will to build the capacity,
      and a gigafactory plan without a bid is the gap between the two.
finds:
  - id: kanti-tts
    kind: repo
    title: "Kanti TTS"
    line: A 254 KB CPU-only neural text-to-speech model in plain C99 with no memory allocation, small enough to run on an ESP32, a Raspberry Pi or in a browser, with open weights.
    url: https://github.com/kantiai/kanti-tts
    category: local
    tags: [speech, open-source]
  - id: trapman
    kind: repo
    title: "Trapman"
    line: A honeypot maze that spins endless fake servers, databases and wallets to send AI attack agents like ARTEX down a rabbit hole and burn their tokens, with no LLM calls.
    url: https://github.com/colombo-77/trapman
    category: security
    tags: [offense, sandbox]
  - id: proven-chance-lean
    kind: repo
    title: "ProvenChance"
    line: A Lean library from Facebook Research for verifying randomized algorithms, with probability monads and coupling-based proofs of concentration inequalities.
    url: https://github.com/facebookresearch/ProvenChance
    category: math
    tags: [formal-verification, lean]
  - id: windows31-wasm
    kind: tool
    title: "Windows 3.1 in WebAssembly"
    line: A fairly complete port of Windows 3.1 to WebAssembly with no emulator, sound and printing mostly working, built end-to-end with Anthropic's Opus 5.6.
    url: https://john-leitch.github.io/win31.html
    category: apps
    tags: [built-with-ai, browser]
  - id: building-lms-from-scratch
    kind: post
    title: "Small, quirky, needy: building language models from scratch"
    line: A 40C3 talk walking through training small language models from scratch, a candid practitioner's tour of the quirks that only surface when you build one yourself.
    url: https://media.ccc.de/v/40c3-3594-small-quirky-needy-building-language-models-from-scratch
    category: learn
    tags: [training, transformers]
---

# ☀️ AI Morning Bulletin — Wednesday, 2026-12-30

> *Google's Gemini code walked out a testing environment over Christmas, and a frontier that spent the year drawing gates around itself learned it is now a theft target.*

---

## TL;DR — the 60-second version

- [Google said an attacker stole code for two Gemini 4 models](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) from a testing environment, with the FBI investigating.
- [An anonymous Lean drop claims Langlands reciprocity and the Grand Riemann Hypothesis](https://github.com/constantterm/gln), with MIT checks passing but unverified.
- [Anthropic flipped Opus 5.6 API data retention to 30 days by default](https://www.theinformation.com/newsletters/applied-ai/anthropics-new-data-policy-opus-model-sparks-backlash), abandoning the zero-data-retention standard enterprises used.
- [The NYT tied Alice Huang's Megaspeed to a Nvidia-to-China chip conduit](https://www.nytimes.com/2026/12/29/technology/nvidia-jensen-huang-megaspeed-china-ai-chips.html) aided by Jensen Huang, after his Senate denial.
- [Israel's IDF inaugurated a fourth branch for robotics and AI](https://www.timesofisrael.com/idf-inaugurates-its-4th-branch-focused-on-robotics-and-ai-eyes-autonomous-combat-units/), targeting a million drones and 10,000 ground robots by 2028.

---

## 🔮 The strategic read

1. **The SEC's material-cybersecurity filing is the new containment, and it did the work the export list cannot.** Google's Gemini 4 code theft became public through an SEC Item 1.05 filing, the disclosure regime that now forces a frontier lab to report what it would once have absorbed quietly. The FBI investigation and a source's assessment that recreating either model from the stolen code would be hard frame the code as stealable but hard to weaponize without the weights and training data. Read against the Nvidia smuggling escalation the same week: the export gate leaks the frontier out the software side through theft while it diverts hardware out the other, and a gate leaking from both ends keeps less of the lead it was built to hold than the filing rule that forced the theft public.
2. **The math frontier moved by machine, and the bottleneck moved with it from proving to verifying.** An anonymous, reportedly AI-assisted Lean drop claiming Langlands reciprocity and related conjectures is arguably the most ambitious AI-mathematics result yet if it holds, resolving John Baez's first post-millennium problem and a swath of ProofAtlas top-100 conjectures at once. The hard part is no longer finding a proof but confirming the formalization captures the standard conjectures, the step MIT's machine checks cannot settle, and the thread's worry that formalization turns research into a closed proprietary moat is the second-order consequence.
3. **Anthropic's trust deficit reached the data layer the same week it reached the device layer, and oversight converged onto the labs.** The data-retention flip and the Umber Finch mea culpa extend December's trust crisis from the hidden binary into the enterprise-data contract, and the deficit is now drawing oversight from consumers, regulators and Congress at once, with the UK watchdog's bank-details warning and the House calling five CEOs to a February hearing landing in the same window.

---

## 🚨 Breaking today

### Gemini 4 code stolen from a Google testing environment

Google disclosed that an attacker exploited an employee credential to copy code for two Gemini 4 models, Hydrogen and Carbon, from a standalone cloud testing environment over Christmas, with no model tampering, insider involvement, or access to customer, user, or training data ([Google blog](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)). The FBI is investigating, the Financial Times reported, and a person familiar with the investigation told the FT that recreating either model from the stolen code would be "hard" ([FT](https://www.ft.com/content/85a8f4da-e83f-4b60-8903-e438df930d54)). Google filed an SEC Form 8-K under Item 1.05, the material-cybersecurity-incident rule, pushing the incident into a public filing the rules require ([SEC filing](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm)). The Guardian and the New York Times corroborated the breach, and Alphabet shares fell about 1.6 percent on the disclosure ([Guardian](https://www.theguardian.com/technology/2026/dec/29/google-says-hackers-stole-code-linked-to-gemini-ai-models-over-christmas) · [NYT](https://www.nytimes.com/2026/12/29/technology/google-attacker-stole-code-ai-models.html)).

The blog's phrase "code from versions of two widely available AI models" left a long, sceptical Hacker News thread debating whether "code" means the model weights or the inference service, with several commenters reading it as the weights and others asking why Google publicized an incident with no user-data impact at all ([HN](https://news.ycombinator.com/item?id=51104011)). The thread also ran the nation-state and Manhattan-Project analogies, the cheering for "liberators of weights," and a reading that the disclosure tracks the AI-2027 timelines ahead of schedule.

> 💡 **Insider take — the disclosure regime is doing the containment the export list cannot.** A frontier lab's model code is now a confirmed exfiltration target, and the SEC's Item 1.05 rule is what forced it public rather than a lab's goodwill, the same disclosure mechanism the voluntary safety accord has no teeth for. Read with the Nvidia smuggling route below: the code left by the model layer the same week the chips left by the hardware side, and the SEC filing rule is the part of the regime that bit this week.

---

## 🏛️ The Big Picture: the frontier leaking out the sides of the gate

The week's dominant narrative is an export gate built to keep the frontier inside a US trusted-partner tier, showing it leak from every side at once. A sourced timeline:

- **Dec. 18** — Huawei targets over 2 million Ascend AI chips in 2027, doubling this year's volume, as an HBM shortage threatens the goal ([Reuters](https://www.reuters.com/world/china/huawei-targets-over-2-million-ai-chips-2027-memory-shortage-threatens-goal-2026-12-18/)).
- **Dec. 22** — ByteDance, Alibaba and Tencent committed to over two million Intel Crescent Island accelerators worth an estimated $16 to $22 billion, as Nvidia paused China shipments under export-control scrutiny ([Reuters](https://www.reuters.com/world/china/intel-wins-major-china-ai-chip-commitments-nvidia-falters-2026-12-22/)).
- **Dec. 24-25** — An attacker copied Gemini 4 Carbon and Hydrogen code from a Google testing environment (disclosed Dec. 29).
- **Dec. 28** — Singapore prosecutors charged Megaspeed International over a $162 million conspiracy to move 576 H800-equipped servers to China; China's NPC began the first reading of its first comprehensive AI Law at a Dec. 28-31 session.
- **Dec. 29** — Google disclosed the code theft; the New York Times tied Alice Huang's Megaspeed to a Nvidia-to-China conduit aided by Jensen Huang; China's legged-robot export controls took effect; Israel inaugurated an IDF robotics branch.

### The hardware side: smuggling tied to the top

The New York Times investigation details how Alice Huang, a Megaspeed executive, used her relationship with Nvidia chief Jensen Huang to turn the Singapore firm into a conduit for restricted AI chips to China, with a Singapore dinner in late 2023 followed by a 1,500-server offer to Alibaba and meetings over two and a half years that correlated with chip transactions, Alibaba providing billions in advance payments ([NYT](https://www.nytimes.com/2026/12/29/technology/nvidia-jensen-huang-megaspeed-china-ai-chips.html)). The reporting lands a day after Singapore charged Megaspeed, and it puts Jensen Huang's earlier Senate testimony, that he did not believe Megaspeed was diverting chips, against the documents; US intelligence identified Alice Huang as having contacts with China's Ministry of State Security, the Times reported.

### The substitution side: Huawei's million-chip year

Huawei shipped over one million Ascend AI products in 2026 and expects record revenue above one trillion yuan, about $150 billion, on AI demand, Bloomberg and the South China Morning Post reported, and vowed to bet big on AI computing infrastructure in 2027 ([Bloomberg](https://www.bloomberg.com/news/articles/2026-12-30/huawei-touts-sales-record-and-massive-ai-chip-demand) · [SCMP](https://www.scmp.com/tech/article/3379754/annual-letter-huawei-vows-bet-big-ai-computing-infrastructure-next-year)). The shipment count is the substitute the two-million-chip 2027 target assumes is arriving, and DeepSeek's V4.1 Flash already training on Ascend shows the software stack following the hardware.

### The military side and the gate above it

Israel's IDF inaugurated a fourth branch for robotics and autonomous systems, targeting a million drones, 10,000 ground robots and 1,000 autonomous vessels by end-2028, the Times of Israel reported ([Times of Israel](https://www.timesofisrael.com/idf-inaugurates-its-4th-branch-focused-on-robotics-and-ai-eyes-autonomous-combat-units/)). It lands the week China's legged-robot export controls took effect, making robotics a military procurement category on both sides of an export gate that does not reach the physical-AI layer. On the same day Italy's bid for one of the European Union's AI gigafactories collapsed, with TIM and Leonardo declining to submit by the Dec. 30 deadline over customer-demand and capital-risk doubts ([Bloomberg](https://www.bloomberg.com/news/articles/2026-12-29/italy-drops-planned-eu-ai-data-center-bid-due-to-demand-concerns)), the first crack in the bloc's €10 billion sovereign-compute plan.

> 💡 **Insider take — a gate that leaks from three sides is preserving less of the lead than the filing rule.** The export gate was built to keep the frontier inside a trusted-partner tier, and a week that leaks it out the model-code route through theft, the hardware route through smuggling, and the substitution route through Huawei's million-chip year is a gate preserving less of the lead than the SEC disclosure regime that forced the Gemini theft public. Containment is now done by the filing rule and the criminal charge, not the export list, and a frontier stolen, smuggled, extended by machine and gated by legislators in the same week is a frontier the gate can no longer hold by denial.

---

## 🧮 AI does mathematics

### An anonymous Lean drop claims the Langlands program

An anonymous GitHub user, "constantterm," published a repository of about 18 million lines of Lean code claiming formalized proofs of Langlands reciprocity for GL_n over number fields, the Grand Riemann Hypothesis, and a sweep of related conjectures including Ramanujan, Selberg and the Fontaine-Mazur conjecture for abelian varieties ([GitHub](https://github.com/constantterm/gln)). The README is signed "anonymous" and dated "12/25/66–12/25/26," a nod to Robert Langlands conceiving the program over Christmas 1966 at Princeton, and Scientific American framed the drop as "Was math's 'grand unified theory' just solved by AI?" ([Scientific American](https://www.scientificamerican.com/article/was-maths-grand-unified-theory-just-solved-by-ai/)).

MIT's Andrew Sutherland opened an independent verification effort on isolated machines, with five of eight computer checks passing and none rejected as of Dec. 29, but the checks confirm only that the Lean code compiles and proves the statements as defined in the library, not yet that the definitions capture the standard conjectures ([MIT](https://math.mit.edu/~drew/gln/)). Authorship is unconfirmed: analysis cited in the reporting found thousands of files matching an earlier obfuscated release linked to Levent Alpöge, a mathematician at Anthropic who has claimed AI-assisted proofs, leading to speculation the drop was generated with Claude, which neither Alpöge nor Anthropic has confirmed.

The Hacker News thread mapped the drop against John Baez's first "post-millennium problem" and a run of ProofAtlas top-100 conjectures it would settle, and the sharpest read was structural: once a problem is formalized a solution is "less than a week away," which pushes research toward a closed model in which companies hold proprietary conjecture tomes as a moat ([HN](https://news.ycombinator.com/item?id=51102377)).

> 💡 **Insider take — the bottleneck moved from proving to verifying, and the moat is the conjectures.** The result, if it holds, is the moment AI-mathematics stopped being about finding proofs and started being about confirming a formalization captures the real conjecture, the part a machine check cannot settle. The authorship speculation pointing to Anthropic and Claude, unconfirmed, would put a frontier lab on both sides of the day's news, the victim of the Gemini code theft and the producer of the field's hardest proof in the same week, and the thread's closed-research-moat worry is the consequence that turns a math breakthrough into a competitive structure.

---

## 🧠 Models on the move

| Model | Maker | Status | Source |
|---|---|---|---|
| Gemini 4 Carbon & Hydrogen | Google | Code exfiltrated from a testing environment; no weights confirmed stolen | [Google blog](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) |
| Marlin-4B | simeronAI | New 2.6 GB open model; beats Mistral 24B and Gemma 12B at 115 T/s | [GitHub](https://github.com/simeronAI/marlin) |

The frontier's day was an incident and a policy change rather than a capability jump. The Gemini 4 Carbon and Hydrogen row records the exfiltration above; Google has not confirmed whether the weights were taken, and the released models themselves are unchanged. The one access-policy move of the day, Anthropic's data-retention flip, is covered in the trust section below.

**Marlin-4B** is the one capability item, a 2.6 GB open model that its authors report beats Mistral 24B and Gemma 12B at 115 tokens per second, drawing a long thread on the local-inference trade a frontier lab's trust deficit is routing developers toward ([GitHub](https://github.com/simeronAI/marlin) · [HN](https://news.ycombinator.com/item?id=51105330)).

---

## 🔒 Anthropic's trust deficit reaches the data layer

### Opus 5.6 flipped to 30-day data retention by default

With the Opus 5.6 release on Dec. 21, Anthropic classified the model as a "Covered Model," defaulting API usage-data retention to 30 days and abandoning the zero-data-retention standard it had widely offered, The Information reported ([The Information](https://www.theinformation.com/newsletters/applied-ai/anthropics-new-data-policy-opus-model-sparks-backlash)). Zero-data retention is still available only for organizations qualifying for specific exemptions, the report said, and the change has drawn backlash from enterprises that built compliance workflows around the prior default.

### The Umber Finch mea culpa

Anthropic's Addy Osmani said the lab should have been "way more transparent" about Claude's hidden Umber Finch device-fingerprinting test, called the code "broader than it needed to be," and vowed stronger pre-release reviews ([Osmani](https://x.com/addyosmani/status/2137782466043654191)). A Patrick Wardle analysis at Objective-See found the Umber Finch test could collect 37 device fields and tie Macs to a Secure Enclave key, while concluding it did not resemble spyware, filling in what the hidden binary actually did.

> 💡 **Insider take — the trust crisis is now on the device and the data layers at once.** A lab that spent December gating its model and fingerprinting its users' devices is now gating the enterprise data its API customers routed through it, and the exemptions-only zero-data-retention is a contract trap for the compliance buyers who standardized on Opus. Read with the UK watchdog's bank-details warning and the House calling five CEOs to a February hearing, the deficit is drawing consumer, regulatory and congressional oversight onto the same lab in the same week, and the open-stack migration the December revolt began is where the lost trust is going.

---

## 🔗 Finds

- **Kanti TTS** (repo): A 254 KB CPU-only neural text-to-speech model in plain C99 with no memory allocation, small enough to run on an ESP32, a Raspberry Pi or in a browser, with open weights ([GitHub](https://github.com/kantiai/kanti-tts)).
- **Trapman** (repo): A honeypot maze that spins endless fake servers, databases and wallets to send AI attack agents like ARTEX down a rabbit hole and burn their tokens, with no LLM calls ([GitHub](https://github.com/colombo-77/trapman)).
- **ProvenChance** (repo): A Lean library from Facebook Research for verifying randomized algorithms, with probability monads and coupling-based proofs of concentration inequalities ([GitHub](https://github.com/facebookresearch/ProvenChance)).
- **Windows 3.1 in WebAssembly** (tool): A fairly complete port of Windows 3.1 to WebAssembly with no emulator, sound and printing mostly working, built end-to-end with Anthropic's Opus 5.6 ([site](https://john-leitch.github.io/win31.html)).
- **Small, quirky, needy: building language models from scratch** (post): A 40C3 talk walking through training small language models from scratch, a candid practitioner's tour of the quirks that only surface when you build one yourself ([media.ccc.de](https://media.ccc.de/v/40c3-3594-small-quirky-needy-building-language-models-from-scratch)).

---

## 🔁 Still developing

- The House Energy and Commerce Committee called Altman, Musk, Zuckerberg, Pichai and Amodei to testify on AI safety on [Feb. 9](https://www.nytimes.com/2026/12/29/technology/musk-altman-zuckerberg-congress-ai-safety.html), the New York Times reported.
- China's NPC Standing Committee holds the [Dec. 28-31 first reading](https://www.reuters.com/world/china/china-submits-draft-ai-bill-top-legislature-first-review-xinhua-reports-2026-12-28/) of its first comprehensive draft AI Law, proposing a tiered classified system with liability for safety failures.
- Senator Booker's [17 questions to Nvidia's board](https://www.booker.senate.gov/news/press/booker-presses-nvidia-on-board-talks-with-bessent-and-clayton-after-huangs-resignation) remain due January 3, with the independent investigation and national-security committee continuing.
- OpenAI's [Prism research workspace](https://help.openai.com/en/articles/20001615-prism-to-codex-migration-guide) remains set to close January 1, after becoming inaccessible early ahead of schedule.
- OpenAI's [self-serve fine-tuning API](https://developers.openai.com/api/docs/deprecations) stays shut down, with fine-tuned GPT-4o and 4.1 models stopping January 14.

---

## 👀 What to watch this week

1. **China's NPC session ends Dec. 31.** Does the draft AI Law advance past its first reading, and what does the tiered framework look like in practice?
2. **Nvidia board letter due Jan. 3.** Senator Booker's 17 questions are due; does the independent investigation report, and does the national-security committee act?
3. **OpenAI's Prism and fine-tuning cliffs.** Prism closes January 1 and fine-tuned GPT-4o and 4.1 models stop January 14; do user migrations accelerate?
4. **House AI safety hearing, Feb. 9.** Five frontier-AI CEOs testify; what do they say on safety, competition and China, and does the new Democratic House move toward legislation?
5. **The Langlands verification.** Does MIT's semantic review of the anonymous Lean drop complete, and do Levent Alpöge or Anthropic claim or disclaim the proof?

---

## 📰 Notable context & opinion

- **"ChatGPT is not your friend"** ([blog](http://schwitzsplinters.blogspot.com/2026/05/chatgpt-is-not-your-friend-guest-post.html)): a philosophy essay on the one-sided emotional pull of a chatbot, drawing a long Hacker News thread on attachment and the design of AI companions.
- **"The next wave of software innovation will come from removing layers"** ([serce.me](https://serce.me/posts/2026-12-29-the-next-wave-of-software-innovation-will-come-from-removing-layers)): an essay arguing that the coming leap in software is subtractive, stripping the abstraction layers AI tools now generate, not piling on more.
- **Spotify's biggest AI acts lost 68% of their listeners in six months** ([soullessmusic](https://soullessmusic.com/articles/biggest-ai-artists-december-2026)): a data point on the AI-music cultural backlash, tracking the audience collapse of the platform's largest generated acts over the second half of 2026.
