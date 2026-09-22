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

**It reaches bulletin pages only,** because those are the only pages rendered through
`nextra-theme-docs`. Measured on the 2026-09-22 export:

| surface | external links | icons |
| --- | --- | --- |
| `/2026-09-22/` | 54 | 54 |
| `/articles/a-tool-not-a-person/` | 9 | 0 |
| `/` and `/archive/` | 0 | 0 |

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
