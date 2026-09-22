# The external-link icon — parked

**Status: parked, and deliberately not a defect.** The icon is liked. This file exists so
that a later reader — or a later agent tidying up what looks like redundancy — does not
remove it on the strength of the measurement below without seeing the decision that went
with it.

The idea that was raised: suppress Nextra's external-link arrow on bulletin pages, where
it fires on every link and therefore distinguishes nothing.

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

Nextra emits the arrow **inside** the anchor, after a literal space:

    <a href="…">We Must Pace the Frontier<!-- --> <svg …></a>, and

That space is an ordinary break opportunity, so the icon can wrap to the next line and drag
the following punctuation with it. The rendered result is a line ending on the link text
and the next beginning `↗, and` — a comma that has detached from the clause it closes.

It is a genuine rendering bug rather than a preference, and it is invisible until a body
mixes links with prose, which is why 77 bulletins never surfaced it: they are almost
entirely links, so the wrap lands somewhere harmless.

It was **not fixed**, for the reason the rest of this file is parked. Every route to a fix
is a change to link affordance itself, and each one is the decision this file says should
be made once:

- `white-space: nowrap` on the anchor stops the break and also stops long URLs wrapping.
- CSS cannot reach the offending text node; nothing selects it.
- Suppressing Nextra's `<svg>` and re-adding the arrow as `::after` generated content does
  fix it — generated content is appended with no space and cannot break away — but that is
  the theme taking ownership of the icon, which is precisely the open question below.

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
- The article and bulletin surfaces are reconciled for some other reason and this has to
  be decided as part of it.
- A decision that the theme, not Nextra, should own link affordance across every surface.

## What not to do

Do not remove it as a tidy-up, and do not remove it from bulletins alone — that widens the
gap between the two surfaces rather than closing it.

Whatever is done, it changes the rendering of all 77 bulletin pages, so it needs
`node scripts/compare-layout.mjs <baseline-out> <current-out>` against a baseline build,
and the verdict belongs in the commit message the way `b406f14` reported `656/664`.
