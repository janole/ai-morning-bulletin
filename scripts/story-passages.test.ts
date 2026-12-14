import { describe, expect, it } from "vitest";

import { editionPassages } from "./story-passages.mjs";

const EDITION = `---
title: x
---
# ☀️ AI Morning Bulletin

## TL;DR — the 60-second version

- [Lab ships a model](https://lab.example/model) today.

## 🔮 The strategic read

1. **It matters.** Nothing cited here.

## 🏛️ The Big Picture: a week

- **December 8 — a call.** Someone asked for a law ([Gov](https://gov.example/law)).
- **December 9 — the model.** The lab shipped it ([Lab](https://lab.example/model)).

**The synthesis.** It all fits.

## 🧠 Models on the move

| Model | Source |
|---|---|
| **M** | [Lab](https://lab.example/model) |

### Lab ships a model

The lab shipped a model ([Lab](https://lab.example/model)). It is fast.

> 💡 **Insider take — speed is the story.** Fast models change the price.

## 🚀 New apps & services

### Lab ships a model

The lab shipped a model ([Lab](https://lab.example/model)). Also an app.

## 📰 Notable context & opinion

- **A law is proposed.** Details ([Gov](https://gov.example/law)).

> 💡 **Insider take — the law is late.** It trails the model.

- **Something else.** ([Other](https://other.example/)).

## 🔁 Still developing

- **The law** is still pending ([Gov](https://gov.example/law)).
`;

describe("editionPassages", () =>
{
    it("takes a story's subsection whole, with its insider take, and its Big Picture bullet", () =>
    {
        const passages = editionPassages(EDITION, ["https://lab.example/model"]).get("https://lab.example/model");

        expect(passages?.map((passage) => [passage.section, passage.heading])).toEqual([
            ["The Big Picture: a week", undefined],
            ["Models on the move", "Lab ships a model"],
        ]);
        expect(passages?.[1]?.blocks).toEqual([
            { kind: "text", text: "The lab shipped a model ([Lab](https://lab.example/model)). It is fast." },
            { kind: "take", label: "Insider take — speed is the story", text: "Fast models change the price." },
        ]);
    });

    it("drops the same story told again under another section", () =>
    {
        const passages = editionPassages(EDITION, ["https://lab.example/model"]).get("https://lab.example/model") ?? [];

        expect(passages.some((passage) => passage.section === "New apps & services")).toBe(false);
    });

    it("takes a bullet with the insider take that follows it, and skips the TL;DR and Still developing", () =>
    {
        const passages = editionPassages(EDITION, ["https://gov.example/law"]).get("https://gov.example/law");

        expect(passages?.map((passage) => passage.section)).toEqual(["The Big Picture: a week", "Notable context & opinion"]);
        expect(passages?.[1]?.blocks.map((block) => block.kind)).toEqual(["text", "take"]);
    });

    it("leaves out a link the body never cites", () =>
    {
        expect(editionPassages(EDITION, ["https://nowhere.example/"]).size).toBe(0);
    });
});
