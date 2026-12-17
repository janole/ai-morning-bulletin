# The external-link icon — parked

**Status: parked, and deliberately not a defect.** The icon is liked. This file exists so
that a later reader — or a later agent tidying up what looks like redundancy — does not
remove it on the strength of the measurement below without seeing the decision that went
with it.

The idea that was raised: suppress Nextra's external-link arrow on bulletin pages, where
it fires on every link and therefore distinguishes nothing.

**Articles were retired on 2026-12-17** (`docs/articles-plan.md`). The article rows and the
"two surfaces disagree" argument below are kept as the evidence they were; today only the
bulletin surface compiles MDX with links, so the disagreement has no second side until a
surface that renders its own `<a>` returns.

## Where this came from

Reviewing the 2026-09-22 edition, a TL;DR bullet was pasted back with the rendered icon
markup in the middle of it, and the question was whether the link could render
differently. The paste turned out to be a clipboard artifact — the real output is one
clean anchor — but it prompted the measurement, and the measurement is real.

## What it is today

Nextra supplies the link component, not `theme/swiss/`. `mdx-components.js` notes as much:
the base mapping comes from `nextra/mdx-components`, and Nextra appends the arrow whenever
an href is external. Our theme never asked for it and cannot see it.

**It reaches every compiled MDX body, bulletin or article.** An earlier version of this
file said "bulletin pages only, because those are the only pages rendered through
`nextra-theme-docs`", and the measurement appeared to confirm it. The measurement was
taken on the only two articles that existed, **and neither had a single link in its body**
— so it could not distinguish "articles are exempt" from "articles had nothing to mark".
The third article settled it. Re-measured on the current export:

| surface | external links | of those, in body | icons |
| --- | --- | --- | --- |
| `/2026-09-22/` | 55 | 55 | 55 |
| `/articles/a-tool-not-a-person/` | 9 | 0 | 0 |
| `/articles/us-frontier-ai-release-controls/` | 41 | 0 | 0 |
| `/articles/pacing-alone-is-legal/` | 43 | 22 | 22 |
| `/` and `/archive/` | 0 | 0 | 0 |

The article row splits exactly: 22 body links all carry the icon, 21 footer sources carry
none. So the boundary is not the theme and not the route group — it is **compiled MDX
versus a hand-written `<a>`**, and `Sources` is hand-written. An article that cites inline
looks like a bulletin; an article that cites in prose looks like neither.

This is worth keeping as a method note as much as a fact. A table of three rows where two
are zero is not evidence of a rule; it is evidence that two of the rows never exercised it.

## The defect found underneath it

**The symptom is real and reproducible.** In a body that mixes links with prose, a line can
end on a link and the next line begin with the punctuation that closed the clause —
`↗, and`. Measured on `/articles/pacing-alone-is-legal/`, across nine viewport widths, 14
links are followed immediately by punctuation and **9 link/width combinations orphan it**.

77 bulletins never surfaced it because they are almost entirely links, so the bad wrap
lands somewhere harmless.

### What was wrongly written here, and is now retracted

An earlier version of this section stated that Nextra emits the arrow "after a literal
space" and that "that space is an ordinary break opportunity". **Both claims are false.**
`nextra/dist/client/mdx-components/anchor.js` emits `"\xA0"` — a *non-breaking* space.
Nextra is already doing the right thing there, and no fix should start by "removing the
space", because there is no breaking space to remove.

The claim came from grepping the built HTML for `<!-- -->\s<svg` in Python, where `\s`
matches `\xa0`. The measurement could not distinguish a literal space from a non-breaking
one, and the conclusion was written as though it could.

### What is actually known

Little, and it is worth being exact about which is which.

| variant | orphans (14 links × 9 widths) |
| --- | --- |
| baseline | 9 |
| `display: ruby` on the anchor | 7 |
| Nextra's `<svg>` hidden entirely — **control** | 1 |
| arrow as a text glyph in `::after` | 0 |
| arrow as a `background-image` on the anchor | 2 |

Two things follow, and the second is easy to miss:

- **The icon causes most of it but not all.** With no icon at all the count is 1, not 0. So
  a residual orphan exists independent of link affordance and cannot be fixed here.
- **A score of 0 is *below* the control, which means the winning variant is partly lucky.**
  Anything that changes the icon's advance width reshuffles where every line breaks. A
  variant can beat the no-icon floor only by moving text around, not by removing a break
  opportunity. `display: ruby` behaves the same way — it fixes the passage that prompted
  this and *introduces* a new orphan at 480px.

So none of these is established as a *mechanical* fix. They are rankings on one page, and
a change that reflows text will always score partly on luck.

### Why these numbers deserve suspicion

The investigation that produced them made four measurement errors in a row, each of which
produced a confident and wrong conclusion. They are recorded because the failure mode is
general, not because the details matter:

1. `\s` matching `\xa0`, above.
2. An orphan probe that did `if (!rects.length) continue`, so a change that destroyed every
   link scored a perfect 0.
3. A repaired probe that compared element widths against a reference captured at a single
   viewport, so it reported a collapse for a rule that only set `padding-right`.
4. A selector built as `sel + " svg"` where `sel` already contained a comma. That parses as
   `article a[…]{display:none}`, so several "controls" were measuring a page whose links had
   been hidden.

Every one is the same shape: **a derived metric with a degenerate state that scores well.**
This is the failure a self-comparison guards against (the layout sweep this repository
once ran was checked against a copy of its own export for exactly this reason), and none
of these ad-hoc probes had one. Any future attempt should start by running its
metric against an unmodified export and asserting it reproduces the baseline above.

### What a fix has to satisfy

The requirement is an icon **the theme owns and can restyle**, which rules out the text
glyph however well it scores — a font glyph's weight and shape are the typeface's choice,
not ours. `background-image` on the anchor keeps the real SVG and takes it out of the
inline flow entirely; its costs are that the gap needs tuning, that a data-URI cannot use
`currentColor` so the stroke is hardcoded per colour scheme, and that it scored 2 rather
than the control's 1.

It was **not fixed**, for the reason the rest of this file is parked: every route is a
change to link affordance itself, which is the decision this file says should be made once.

So the defect strengthens the case for the last bullet under **What would trigger picking
this up**, and should be fixed as part of it rather than patched around beforehand.

## The argument for removing it

On a bulletin the icon fires on 100% of links, and there are **zero internal links in the
body**. Its whole job is to warn that a link leaves the site; when that is universally
true it conveys nothing and costs 54 glyphs in a layer of tightly-set prose. Nextra's
target is documentation, where a page genuinely mixes internal cross-references with
outbound ones. A bulletin is a wall of citations and every one goes out.

## Why it is parked

Because the owner likes it, which is a sufficient reason for a piece of visual language
and outranks the density argument above. Two things also weaken the case for removal:

- "Every link here is external" is a fact a reader has to *learn*. The icon states it
  per-link without the reader having to notice a pattern.
- The uniformity is a property of bulletins as they are written now, not a guarantee. The
  format permits internal cross-references ("see the 🔮 thread") and they are currently
  plain text; the day one becomes a link, the affordance starts earning its place.

## The better question, which is not the one that was asked

**The two surfaces already disagree.** A bulletin marks its outbound links and an article
does not, and neither behaviour was chosen — the bulletin inherited Nextra's and the
article got our own plain `<a>` in `Sources` and in compiled MDX. So the real decision is
not "remove it from bulletins" but "which of the two should both surfaces share", and
adding the icon to articles is as valid an answer as removing it from bulletins.

That reframing is the reason this is worth writing down rather than leaving as a
preference: it is a `docs/theme-contract.md` question about what the theme owns, not a
per-page tweak.

## What would trigger picking this up

- A bulletin starts carrying internal links in its body, making the icon load-bearing —
  at which point keep it, and the question resolves the other way.
- A second link-bearing surface returns (articles, or something like them) and the two
  have to be reconciled.
- A decision that the theme, not Nextra, should own link affordance across every surface.

## What not to do

Do not remove it as a tidy-up, and do not remove it from bulletins alone — that widens the
gap between the two surfaces rather than closing it.

Whatever is done, it changes the rendering of every bulletin page, so it needs screenshots
against a baseline build of `origin/main` (see *Checking an extraction* in
`docs/theme-contract.md`), and what they showed belongs in the commit message the way
`b406f14` reported its layout sweep's `656/664`.
