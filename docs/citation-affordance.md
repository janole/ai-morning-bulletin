# How an article cites — parked, with a recommendation

**Status: parked. Nothing here is built.** The three published articles disagree with each
other, and the disagreement was never decided — it happened. This records what each does,
what a reader actually needs, and which way the evidence points, so the decision is made
once rather than re-argued per article.

## Where this came from

Reviewing `pacing-alone-is-legal`, two sentences drew the same complaint from opposite
directions:

> Astra launched on 3 September. Greg Brockman said it qualified as AGI.

The reader wanted three different things here, and only one of them is a citation:

1. **Where did he say this?** — a citation.
2. **Who is Greg Brockman?** — an identity gloss.
3. **What is Astra?** — context, already supplied in the sentence before.

Collapsing all three into "add a link" is how the apparatus turns to soup. They are
separate needs and want separate answers.

## What the three articles do today

| article | body links | footer sources | icons rendered |
| --- | --- | --- | --- |
| `a-tool-not-a-person` | none; sources named in prose | 9 | 0 |
| `us-frontier-ai-release-controls` | none | 41 | 0 |
| `pacing-alone-is-legal` | 22, inline | 21 | 22 |

The third is the odd one, and it was not a decision. It was written by someone who had
spent the morning reading bulletins, where inline citation is the house style, and the
habit carried over. Its 22 external-link icons are Nextra's, appended inside each anchor
after a literal space — which is what produced a line break in front of a comma and made
the divergence visible in the first place. See `docs/external-link-icon.md`, which also
records why the footer's 21 sources carry no icon: they are a hand-written `<a>`, not
compiled MDX.

## What the footer already is

`app/(article)/` renders `sources` as an **ordered list** — `<ol>`, numbered, in the order
the frontmatter declares them. That is worth stating plainly because it changes the
options: the numbering a footnote system would have to invent **already exists**.

## The options

**A — inline links, as now.** Immediate. But it interrupts the sentence, it drags Nextra's
icon in, and it cannot answer "who is this person" — a link is not a gloss.

**B — GFM footnotes.** `[^1]` markers with a generated footnote section. Verified to
compile in this setup with no configuration. But it builds a **second numbered apparatus**
underneath the `<ol>` that already exists, so a reader gets two lists and has to learn
which is which.

**C — numbered references into the existing footer.** A marker in the body pointing at the
footer entry that is already numbered. One apparatus, no duplication, no icon in the prose.
Nothing renders this today; it is the only option that needs building.

**D — sources in prose, footer for the rest.** What the two founding articles do. Clean
prose, and the discipline of naming a source out loud is itself a check on vagueness.

## The recommendation

**Split by need, not by preference.**

- **Identity glosses go in prose, always, and are never a link.** "Greg Brockman, OpenAI's
  co-founder and president, said it qualified as AGI." A link here makes the reader leave
  the page to learn a fact worth six words. This is the traditional newsroom answer and it
  is better than anything the web invented.
- **Citations go to the numbered footer (C), not inline and not to a second footnote list.**
- **Sources still get named in prose where the name carries weight.** "Reuters reported"
  tells a reader something that a superscript cannot.

## Why this is an accuracy question and not only a design one

The Astra date error in `pacing-alone-is-legal` survived a full `doctor:articles` pass and
a self-review. It was caught by a reader who happened to remember the launch date.

The reason it could hide is that **no claim in that article was individually traceable to a
source.** The standfirst said "its most capable model" with no name and no reference, and
21 sources sat in a footer attached to nothing in particular. A per-claim reference is not
a courtesy to the reader; it is the thing that makes a wrong claim visible, to the writer
as much as to anyone else.

That also means the choice interacts with whatever ends up fact-checking these. A checker
that can see *which* source backs *which* sentence can do work that no checker reading a
bare list can. See `docs/newsroom-pipeline.md`.

## A related gap: the archive assumes you know the cast

The bulletins never say who Greg Brockman is. They do not have to — they are read daily by
someone following the story. An article is read once, by someone arriving cold, possibly
months later.

So an article cannot inherit the bulletin's assumed reader, and an article generator built
by summarising bulletins will inherit it anyway unless told not to. Candidate rule: **first
mention of a person carries their role.**

## What would trigger picking this up

- A decision to build option C, which is the only one requiring work.
- Any change to link affordance across surfaces, which is the same decision seen from the
  theme's side — `docs/external-link-icon.md` parks that half.
- An automated fact-checking pass, which would want per-claim references to check against.

## What not to do

Do not "fix" `pacing-alone-is-legal` by stripping its inline links to match the other two
before the decision is made. Its inline links are the only per-claim traceability any
article currently has, and removing them to gain consistency would trade the useful half of
the divergence for the tidy half.
