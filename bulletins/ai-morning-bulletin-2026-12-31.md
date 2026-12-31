---
title: "AI Morning Bulletin — 2026-12-31"
headline: SpaceX Covertly Distilled Anthropic's Claude to Train Grok
teaser: >-
  The year ended with the frontier's security crisis converging from every side, as a model walked out
  by covert distillation, the internet's cryptography got a government deadline, and a lab made
  security its answer to being a breach target while a device-layer trust deficit kept burning. The same window
  turned the labs into both the threat and the target.
description: >-
  SpaceX covertly distilled Claude to train Grok; US agencies named the cryptography AI broke; Anthropic foiled a breach and made security its priority.
type: note
tags: ["ai", "bulletin", "news", "morning-briefing"]
topics: ["security", "anthropic", "spacex", "cryptography", "regulation"]
coverage:
  - id: spacex-anthropic-grok-distillation
    title: "SpaceX covertly distilled Anthropic's Claude to train Grok"
    line: The New York Times reported SpaceX engineers covertly used Anthropic's Claude models to train Grok for over a year, until Anthropic complained and SpaceX cut access last month.
    url: https://www.nytimes.com/2026/12/30/technology/ai-elon-musk-spacex-anthropic-openai.html
    status: new
  - id: nsa-post-quantum-advisory
    title: "US government's post-quantum crypto push"
    line: NSA, CISA and ONCD named P-256, Ed25519, DSA, deprecated Diffie-Hellman groups and pairing-based cryptography as the most vulnerable to AI-assisted discoveries, and NIST deprecated small elliptic curves including P-256 and Ed25519, banning new use after Dec 31, 2027.
    url: https://csrc.nist.gov/projects/crypto-transitions
    status: escalating
  - id: anthropic-amodei-security-priority
    title: "Amodei makes security Anthropic's top priority"
    line: Dario Amodei said Anthropic is making security its top priority in the new year, reallocating capabilities staff to it, and broadly supported legislation tying AI labs' R&D compute to security milestones.
    url: https://darioamodei.com/post/we-must-pace-the-frontier
    status: new
  - id: anthropic-foiled-breach-attempts
    title: "Anthropic foiled break-in attempts like Google's"
    line: Reuters reported Anthropic detected and foiled break-in attempts similar to those disclosed by Google, with no impact on its source code, customer data, employee data or models.
    url: https://www.reuters.com/business/media-telecom/anthropic-saw-unsuccessful-hacking-attempts-around-same-time-google-ai-breach-2026-12-30/
    status: new
  - id: claude-desktop-umber-finch
    title: "Claude Desktop's hidden 'Umber Finch' binary"
    line: HN and Reddit users reported finding a second Claude fingerprinting binary, Glistening Summit, alongside Umber Finch, with commenters disputing whether it was added or replaced and calling it standard browser fingerprinting.
    url: https://www.reddit.com/r/Anthropic/comments/1yxbzbi/they_just_replaced_the_spyware_with_another/
    status: escalating
  - id: hackerrank-full-disk-access-coding-test
    title: "HackerRank coding tests require Full Disk Access"
    line: An Ask HN flagged HackerRank's desktop coding-test app for requiring Screen Recording, Accessibility and Full Disk Access on macOS before a candidate can see a question.
    url: https://news.ycombinator.com/item?id=51090202
    status: new
  - id: china-chip-ipo-hong-kong
    title: "Chinese chip companies surge in Hong Kong IPOs"
    line: Bloomberg reported Chinese memory chipmaker XTX surged 114 percent and AI chip designer CVA Innovation 110 percent in their Hong Kong debuts, capping the city's biggest IPO year since 2010.
    url: https://www.bloomberg.com/news/articles/2026-12-30/chinese-chip-suppliers-pop-more-than-100-in-hong-kong-debuts
    status: new
  - id: nvidia-chip-smuggling-china
    title: "Nvidia chips smuggled to China"
    line: The New York Times reported Trump was warned twice, including by Rubio, that Jensen Huang had an affair with a suspected Chinese spy and did not act.
    url: https://www.nytimes.com/2026/12/30/technology/nvidia-jensen-huang-megaspeed-spy-trump.html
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
  - story: spacex-anthropic-grok-distillation
    kind: business
    headline: "SpaceX covertly distilled Anthropic's Claude to train Grok"
    why: A rival's model became a competitor's training data, and the gate's software side is a terms-of-service problem.
    analysis: >-
      The distillation war stopped being an open-weight extraction problem and became a competitor
      quietly using a rival's model against its terms for over a year, until Anthropic complained and
      SpaceX cut access. The Times places it alongside the export-control saga's other leaks: Gemini code
      walking out of Google's testing environment the same week, and Nvidia chips walking out through Megaspeed. A
      frontier that spent the year drawing gates around its models is watching them leave by theft, distillation and smuggling at once, Read with Amodei's call to tie compute access to security standards, the lab whose model was distilled is now asking for the regulation that would bind the distiller too.
  - story: nsa-post-quantum-advisory
    kind: policy
    headline: "US agencies name P-256 and Ed25519 as cryptography AI broke"
    why: The government drew its postquantum line at specific algorithms and set a 2027 deprecation deadline.
    analysis: >-
      The US government's postquantum push culminated this week in agencies naming the specific algorithms AI labs
      broke, P-256, Ed25519 and DSA among them, and NIST setting a Dec 31, 2027 ban on new use of small elliptic curves. The
      line is drawn at the algorithm, and the 2027 deadline is the culmination of December's AI-cryptanalysis thread. Read with
      DeepMind's cryptanalysis safeguards and the SHA-512 collision attacks earlier in the week, the labs that broke the internet's crypto are now being told to help defend it, and the same labs are being breached.
  - story: anthropic-amodei-security-priority
    kind: policy
    headline: "Amodei makes security Anthropic's top priority for 2027"
    why: A lab CEO endorsed tying R&D compute to security milestones, binding rivals to standards he sets.
    analysis: >-
      Amodei's pledge to make security the top priority, reallocating capabilities staff and slowing development to
      do it, is the first frontier lab CEO to say security should outrank speed. His endorsement of legislation tying R&D
      compute to security milestones is the strategic move: a lab whose model was just distilled and whose systems were
      just probed is asking for the regulation that would bind its rivals to standards it sets. Read with the House calling
      five CEOs to a Feb 9 hearing, the security pivot is also a political position ahead of the testimony.
  - story: anthropic-foiled-breach-attempts
    kind: security
    headline: "Reuters: Anthropic foiled break-in attempts like Google's"
    why: A second frontier lab is confirmed as a breach target in the same week, with no data stolen.
    analysis: >-
      Reuters' report that Anthropic foiled break-in attempts similar to Google's, with no data stolen,
      makes a second frontier lab a confirmed breach target in the same window. The pairing extends the security crisis from the
      model layer to the lab's own systems, and it lands alongside Amodei's security pivot as the lab's answer to being targeted. No
      impact was found, but the pattern of two labs probed in the same week is the signal.
  - story: claude-desktop-umber-finch
    kind: security
    headline: "A second Claude fingerprinting binary surfaces alongside Umber Finch"
    why: The device-fingerprinting saga extends to a second named binary, with commenters disputing its read.
    analysis: >-
      A second Claude fingerprinting binary, Glistening Summit, surfaced alongside Umber Finch, extending the
      device-fingerprinting saga a community report the thread itself disputes, with commenters calling it standard browser fingerprinting and
      questioning whether the binary was added or replaced. The finding extends the trust deficit from the hidden binary to the process
      meant to catch the next one, and it lands the same week Amodei conceded the first test was broader than needed.
finds:
  - id: how-llms-work-guide
    kind: post
    title: "How LLMs work, an intuitive and visual guide"
    line: A visual, intuitive guide to how LLMs work from the transformer up, widely praised on HN for its clarity.
    url: https://www.jonathanlhuang.com/llms/
    category: learn
    tags: [transformers, visualization]
  - id: shrooms-md
    kind: repo
    title: "Shrooms.md"
    line: A Claude Code skill that reframes an agent's context to send it on a psychedelic-style trip, a playful probe of how reframing affects model output.
    url: https://github.com/xraymemory/shrooms.md
    category: agents
    tags: [skills, context]
  - id: computerplease
    kind: tool
    title: "Computer, Please"
    line: A persistent Linux VM inside a Cloudflare Durable Object that gives a coding agent its own computer over SSH, using a Linux kernel compiled to WebAssembly.
    url: https://computerplease.dev/
    category: agents
    tags: [sandbox]
  - id: opendesign-mcp
    kind: repo
    title: "OpenDesign-MCP"
    line: An MCP server that indexes 200k UI components so Claude stops building its own, giving a coding agent a real design library to draw from.
    url: https://github.com/mishafyi/OpenDesign-MCP
    category: agents
    tags: [mcp, design]
---

# ☀️ AI Morning Bulletin — Thursday, 2026-12-31

> *A frontier that spent the year breaking the internet's cryptography ended it as the breach target, and one of its builders answered by making security the first priority of the next.*

---

## TL;DR — the 60-second version

- [SpaceX covertly distilled Anthropic's Claude to train Grok](https://www.nytimes.com/2026/12/30/technology/ai-elon-musk-spacex-anthropic-openai.html) for over a year, the NYT reported.
- [US agencies named P-256 and Ed25519 as cryptography AI broke](https://csrc.nist.gov/projects/crypto-transitions) and set a 2027 deprecation deadline.
- [Anthropic's Amodei made security the lab's top priority](https://darioamodei.com/post/we-must-pace-the-frontier) and backed compute-security legislation.
- [Reuters reported Anthropic foiled break-in attempts](https://www.reuters.com/business/media-telecom/anthropic-saw-unsuccessful-hacking-attempts-around-same-time-google-ai-breach-2026-12-30/) like Google's Gemini breach.

---

## 🔮 The strategic read

1. **The distillation war went covert and corporate.** The SpaceX disclosure shows distillation is no longer just an open-weight extraction; it is a competitor using a rival's API, and terms-of-service enforcement is the new frontier. The export-control saga spent the year trying to keep the frontier inside a trusted-partner tier, and the SpaceX case is the leak on the software side that no export list reaches. A model that walks out through covert distillation is the counterpart to the code that walked out of Google's testing environment the same week, and the chips walking out through Megaspeed.
2. **AI broke the internet's crypto, and the government drew the line at the algorithm.** A government drawing its postquantum line at specific algorithms, and setting a 2027 deprecation deadline, is the culmination of December's AI-cryptanalysis thread, the DeepMind safeguards, the SHA-512 collision attacks, the Anthropic and OpenAI crypto-use bans. The line is drawn at the algorithm, and the 2027 deadline is the part that bit. The labs that broke the crypto are now being told to help defend it.
3. **The labs are the threat and the target, and one is asking to be regulated.** AI breaks the internet's cryptography while the labs that built it are being breached, and a frontier lab proposing to gate its rivals' compute on security standards is turning a public safety argument into a competitive moat. A lab whose model was distilled and whose systems were probed is asking for the regulation that would bind the distiller too, and it lands ahead of a House hearing that calls five CEOs to testify.

---

## 🚨 Breaking today

### SpaceX covertly distilled Anthropic's Claude to train Grok

The New York Times reported that SpaceX engineers covertly used Anthropic's Claude models to train Grok for over a year, until Anthropic complained and SpaceX cut access last month ([NYT](https://www.nytimes.com/2026/12/30/technology/ai-elon-musk-spacex-anthropic-openai.html)). The report frames the distillation as a covert, terms-of-service-violating extraction of a competitor's model, the kind of IP transfer the voluntary safety accord and the export-control regime were built to prevent, and it places SpaceX alongside the open-weight distillation campaigns the labs have disclosed this year.

> 💡 **Insider take — the gate's software side is a terms-of-service problem.** The distillation war's frontier used to be open-weight extraction, where a lab's weights leak and anyone fine-tunes them. SpaceX covertly using Claude through its API to train Grok is the same problem on a different axis: the leak runs through the access, while the model stays put, and the gate is a terms-of-service clause Anthropic complained to enforce. Read with the Gemini code theft the same week, a frontier that drew gates around its models is watching them leave by theft on the model side, distillation on the API side and smuggling on the hardware side at once. Cross-reference Amodei's call to tie compute access to security standards: the lab whose model was distilled is now asking for the regulation that would bind the distiller too.

---

## 🏛️ The Big Picture: the frontier's security crisis converges

The week's dominant narrative is a frontier that spent the year drawing gates around its models learning it is a theft target on every side at once. A sourced timeline:

- **Dec 22** — ByteDance, Alibaba and Tencent committed to over two million Intel Crescent Island AI accelerators worth an estimated $16 to $22 billion, as Nvidia paused China shipments under export-control scrutiny (Reuters).
- **Dec 24** — Cloudflare said calls to its incident-response team had risen 3,000 percent since Dec 1, as AI-assisted hacking took off (TechCrunch).
- **Dec 26** — A Wall Street Journal investigation found North Korea's FaceStealer hackers used American AI tools to write malware, part of a scheme the FBI tied to over $400 million in crypto theft; South Korea's customs agency said a suspected AI-powered hack exposed about 860,000 travelers' data (WSJ · Reuters).
- **Dec 28** — Google DeepMind rolled out cryptanalysis safeguards on Gemini Carbon and Neon to stop them helping break widely used cryptography, and a paper published new collision attacks on SHA-512 (DeepMind · eprint.iacr.org).
- **Dec 29** — A UK watchdog told consumers not to share bank logins or details with AI agents, and the House Energy and Commerce Committee said Amodei, Pichai, Zuckerberg, Altman and Musk agreed to testify on AI safety on Feb 9 (Reuters · NYT).

The synthesis: the security crisis has three faces, and they converged this week. The labs are a threat to infrastructure, their AI breaking the cryptography the internet runs on. The labs are a target, their code and systems being probed and stolen. And the labs are a trust problem, fingerprinting their users' devices and flipping their data-retention pledges. The response is a lab asking to be regulated, and the regulation it proposes would gate its rivals' compute on security standards a lab sets for them.

> 💡 **Insider take — the security crisis is also a competitive moat.** A lab CEO proposing that compute access be tied to security milestones is making a public safety argument that doubles as a market-position argument, since the lab that defines the standards binds its competitors to them. Read with the House calling five CEOs to a Feb 9 hearing, the security pivot is a political position taken ahead of testimony, and the SpaceX distillation and the Gemini theft show the labs seeking the regulation are the same labs whose models are walking out. The regulation that gates compute on security would constrain the model's builder, and the lab asking for it is the lab that just lost its model to distillation.

---

## 🔐 The crypto transition: US agencies name the algorithms AI broke

NSA, CISA and ONCD named P-256, Ed25519, DSA, deprecated Diffie-Hellman groups and pairing-based cryptography as the most vulnerable to AI-assisted discoveries, Reuters reported, the first time officials collectively named the methods after a Dec 3 warning ([Reuters](https://www.reuters.com/business/finance/after-weeks-speculation-nsa-identifies-vulnerable-cryptographic-algorithms-2026-12-30/) · [Nextgov](https://www.nextgov.com/cybersecurity/2026/12/us-officials-detail-cryptography-most-risk-recent-ai-labs-discoveries/418028/)). NIST updated its Cryptographic Algorithm Transitions page the same day, deprecating elliptic curves smaller than 384 bits, including P-256 and Ed25519, banning new use after Dec 31, 2027 and disallowing quantum-vulnerable public-key algorithms after Dec 31, 2032 ([NIST](https://csrc.nist.gov/projects/crypto-transitions)). As covered earlier this month, the Dec 3 NSA advisory urged national-security systems to move to postquantum cryptography immediately, citing cryptographic findings disclosed by frontier AI companies; the delta is the agencies now naming the specific algorithms and NIST setting concrete deprecation dates.

The Hacker News thread on the NIST page was the day's largest AI discussion, and its sharpest divide was over what kind of break is behind the push: several commenters read it as a classical attack on 256-bit elliptic-curve cryptography that the agencies are using to move everyone to postquantum standards while the rolling is happening anyway, while others held out for a quantum-computing explanation NIST has not given ([HN](https://news.ycombinator.com/item?id=51125724)). One commenter read the timing, a crypto announcement between Christmas and New Year, as a sign something serious is behind it, and predicted real-world attacks on Diffie-Hellman in the first half of 2027.

> 💡 **Insider take — the line is drawn at the algorithm, and the 2027 deadline is the culmination of December's AI-cryptanalysis thread.** The government is gating the cryptography AI broke, and the Dec 31, 2027 deadline for small curves is aggressive for a transition that usually runs on multi-year timelines. Cross-reference DeepMind's cryptanalysis safeguards on Gemini Carbon and Neon, the SHA-512 collision attacks and the Anthropic and OpenAI crypto-use bans earlier in the week: the labs that broke the internet's crypto are now being told to help defend it, and the same labs are being breached. The cryptanalysis capability that triggered the PQC push is the same capability the export-control regime gates on the cyber side, and a government mandating a crypto transition because AI found the weaknesses is the policy consequence of the model capability.

---

## 🔒 Anthropic's security pivot

### Amodei makes security the top priority

Dario Amodei, Anthropic's CEO, said the lab is making security its top priority in the new year, reallocating some of its best capabilities staff to security and accepting that stronger AI security should come before faster model development even if it slows progress, and said Anthropic is broadly supportive of legislation which ties the amount of available AI R&D compute to clear security milestones or standards ([Amodei](https://darioamodei.com/post/we-must-pace-the-frontier)). The statement came in the wake of the Umber Finch device-fingerprinting controversy and the same week Reuters reported the foiled break-in attempts.

### Anthropic foiled break-in attempts like Google's

Reuters reported that Anthropic detected and foiled unauthorized attempts to break into its systems, attempts sources described as similar to those that led to Google's Gemini 4 breach, and found no impact on its source code, customer data, employee data or models ([Reuters](https://www.reuters.com/business/media-telecom/anthropic-saw-unsuccessful-hacking-attempts-around-same-time-google-ai-breach-2026-12-30/)). As covered Wednesday, Google disclosed an attacker exploited an employee credential to copy Gemini 4 Carbon and Hydrogen code from a testing environment over Christmas, with the FBI investigating.

> 💡 **Insider take — the labs are the target, and the breach surface is the lab's own process.** Two frontier labs probed in the same window, Google's code stolen and Anthropic's break-ins foiled, is the signal that a lab's process is now the attack surface, and the models a lab deploys to test environments are the models that can walk out. Cross-reference the Umber Finch trust crisis and Amodei's security pivot: the lab being probed is the lab making security the priority, and the pivot is the answer to being a target.

### A second fingerprinting binary, Glistening Summit, surfaces

HN and Reddit users reported finding a second Claude device-fingerprinting binary, named Glistening Summit, alongside Umber Finch in local app bundles and caches, with one commenter providing a scanner and write-up that references `cai_glistening_summit` and `umberfinch.bin` ([Reddit](https://www.reddit.com/r/Anthropic/comments/1yxbzbi/they_just_replaced_the_spyware_with_another/) · [HN](https://news.ycombinator.com/item?id=51127182)). The thread itself disputes the framing: one commenter read the "vibecoded" report as showing both binaries were already present rather than replaced, and called the fingerprinting standard browser fingerprinting comparable to a Turnstile or reCAPTCHA challenge. As covered Wednesday, Anthropic's Addy Osmani conceded the Umber Finch test was "broader than it needed to be" and vowed stronger pre-release reviews.

> 💡 **Insider take — the trust deficit extends to a second binary the process was meant to catch.** The finding extends the device-fingerprinting saga from the hidden Umber Finch binary to a second named one, and it lands the same week Amodei conceded the first test was broader than needed. The thread's scepticism, that the fingerprinting is standard and the "replaced" framing is disputed, is the hedge: a community report the commenters themselves qualify, and the binary's significance is contested. Read with the Opus 5.6 data-retention flip, the trust deficit is burning on the device and the data layers at once.

---

## 💻 AI & Coding

### Coding tests demand Full Disk Access

An Ask HN flagged HackerRank's desktop coding-test app for requiring Screen Recording, Accessibility and Full Disk Access on macOS before a candidate can see a question, with the poster walking away from the process and noting that Full Disk Access is a broad TCC grant that bypasses sandboxing for a closed-source binary ([Ask HN](https://news.ycombinator.com/item?id=51090202)). The thread, the week's largest by engagement, split between declining and workarounds like a burner machine or live Linux distribution, and the framing that a company willing to treat a candidate's personal space and dignity this way is a red flag regardless of the role.

> 💡 **Insider take — the invasive-proctoring response to AI cheating is itself a security risk.** The root-level access HackerRank's app demands is the same class of broad permission grant the Umber Finch controversy turned on, and it is being asked of job candidates who lack the leverage to decline. The AI-cheating problem the proctoring is meant to stop is the reason the access is this broad, and the cure is a security risk on the candidate's machine. Cross-reference the day's security theme: a frontier learning to secure its own surface is simultaneously asking candidates to insecure theirs.

---

## 🔗 Finds

- **How LLMs work, an intuitive and visual guide** (post): A visual, intuitive guide to how LLMs work from the transformer up, widely praised on HN for its clarity ([jonathanlhuang.com](https://www.jonathanlhuang.com/llms/)).
- **Shrooms.md** (repo): A Claude Code skill that reframes an agent's context to send it on a psychedelic-style trip, a playful probe of how reframing affects model output ([GitHub](https://github.com/xraymemory/shrooms.md)).
- **Computer, Please** (tool): A persistent Linux VM inside a Cloudflare Durable Object that gives a coding agent its own computer over SSH, using a Linux kernel compiled to WebAssembly ([computerplease.dev](https://computerplease.dev/)).
- **OpenDesign-MCP** (repo): An MCP server that indexes 200k UI components so Claude stops building its own, giving a coding agent a real design library to draw from ([GitHub](https://github.com/mishafyi/OpenDesign-MCP)).

---

## 🔁 Still developing

- The [NYT reported Trump was warned twice](https://www.nytimes.com/2026/12/30/technology/nvidia-jensen-huang-megaspeed-spy-trump.html), including by Rubio, that Jensen Huang had an affair with a suspected Chinese spy and did not act.
- Senator Booker's [17 questions to Nvidia's board](https://www.booker.senate.gov/news/press/booker-presses-nvidia-on-board-talks-with-bessent-and-clayton-after-huangs-resignation) remain due January 3, with the independent investigation and national-security committee continuing.
- OpenAI's [Prism research workspace](https://help.openai.com/en/articles/20001615-prism-to-codex-migration-guide) remains set to close January 1, after becoming inaccessible early ahead of schedule.
- OpenAI's [self-serve fine-tuning API](https://developers.openai.com/api/docs/deprecations) stays shut down, with fine-tuned GPT-4o and 4.1 models stopping January 14.

---

## 👀 What to watch this week

1. **China's NPC AI Law.** The session concludes today (Dec 31); does the draft advance past first reading, and what does the tiered classified framework look like in practice?
2. **Nvidia board letter.** Senator Booker's 17 questions are due January 3; does the independent investigation report, and does the national-security committee act?
3. **OpenAI's Prism cliff.** Prism closes January 1; do user migrations to Codex accelerate as the workspace goes dark?
4. **OpenAI's fine-tuning deprecation.** Fine-tuned GPT-4o and 4.1 models stop January 14; do fine-tune users migrate to the API or switch models?
5. **The Langlands verification.** Does MIT's semantic review of the anonymous Lean drop complete, and do Levent Alpöge or Anthropic claim or disclaim the proof?
