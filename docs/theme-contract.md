# Theme contract

A *theme* is the visual language of the site: its colour, type, rhythm and the small set
of shapes every page is built from. A *surface* is one kind of page — an article, a
bulletin, the archive index, a documentation page.

This document draws the line between them. It exists so that "extract the reusable part"
has an answer that does not depend on who is doing the extracting, and so that the theme
can be copied into another site without dragging this site's content model with it.

## Status: provisional by design

**These rules are expected to change.** They were written from one design across three
surfaces, which is not enough evidence to be confident about a fourth. When you hit a case
the contract cannot express, the contract is the bug — not the case. Change it, and record
what broke, so the next revision argues with evidence rather than taste.

The section [Revising this document](#revising-this-document) says how, and
[Calls I am least sure about](#calls-i-am-least-sure-about) lists where to look first.

## The four layers

A theme owns four layers. They are separated because they differ in how far they travel,
not for tidiness.

### 1. Tokens — `theme/<name>/tokens.css`

Colour, type scale, rhythm, rule weights, grid measurements, the typeface pairing. Plain
CSS custom properties under a `[data-theme="<name>"]` selector, never a CSS module.

Every colour is a `light-dark()` pair, so a scheme override is one property rather than a
duplicated token block. Dark is a second palette, not an inversion: a grey that passes
contrast on white will usually fail on near-black, so both sides are checked
independently.

This layer travels **everywhere**, including to surfaces that share nothing else.

### 2. Primitives — `theme/<name>/primitives.module.css`

The shapes any surface may use, whatever its content:

`body` · `page` · `grid` · `label` · `paren` · `micro` · `rule` · `ruleStrong` · `title` ·
`titleLong` · `subtitle`

A primitive makes no assumption about what is on the page. `grid` is the named-line grid;
`label` is a small functional caps label; `rule` is a hairline. A documentation page and a
bulletin can both use all of them.

`prose` is **not** here. It looks like a primitive — a container class any surface applies —
but it is inseparable from the element rules that give it meaning, and those are layer 4.
Splitting the two produced a theme that could style a page but not a paragraph.

This layer travels **everywhere**.

### 3. Editorial bands — `theme/<name>/bands.module.css`

The horizontal bands a *published piece* is made of:

`masthead` · `mastheadLinks` · `wordmark` · `meta` · `metaRight` · `kicker` · `headerRule` ·
`dek` · `excerpt` · `standfirst` · `footer` · `colophon`

These are shared by the article, the bulletin and the landing page, but they are **not**
primitives: they assume a page that has a nameplate, a headline, a dateline and a
colophon. A documentation page has none of those and must not import this file.

This layer travels to **editorial surfaces only**.

> This layer is the decision this document exists to make. A three-layer model forced a bad
> choice — either every documentation page imports a masthead it will never render, or the
> article, bulletin and landing pages each grow their own copy of one and drift apart.
> Neither is acceptable, so bands are their own layer.

### 4. Prose and blocks — `theme/<name>/prose.module.css`, `prose.tsx`, `blocks.tsx`

`prose` and **every rule under it** — `prose > h2`, `prose li`, `prose blockquote`,
`prose code`, `prose table` — style the elements MDX produces. The container and its
element rules are one unit and move together. This is the layer that matters most on a
port: it is the only one that styles content the theme did not author, and it is what lets
a site render MDX without a documentation theme underneath it.

`prose.tsx` exports `Prose`, the container those rules hang off. It is a component rather
than two class names a surface pastes together because `grid` and `prose` are useless
apart — every rule under `prose` places its element on a named line that `grid` defines —
and because the container is what an MDX seam has to hand a renderer.

`blocks.tsx` exports the authored set — `PullQuote`, `Figure`, `Note` — and the Markdown
`BlockQuote` renderer. Article MDX calls the authored three by name, so a theme must export
all three or its articles will not compile. Both quote kinds share a ruled block with a
geometric quotation mark in the rail; a pull quote differs in type size, not structure.
Swiss surfaces opt into `swissComponents` explicitly; the global MDX mapping supplies only
the authored defaults, so element styles cannot leak into competing designs.

Their CSS lives in `prose.module.css` too, not in a stylesheet of its own. The blocks are
placed by `.prose > .pullQuote`, `.prose > .figure`, `.prose > .note`, and a selector
cannot span two CSS modules — each hashes its own classes, so the compiled rule would
name a pairing no element carries. One file is what the selectors require.

This layer travels **everywhere MDX is rendered** — including, in practice, inside a shell
some other theme owns. So it restates its own family and colour rather than inheriting them
from the `body` primitive, and its rules assume nothing about what wraps them.

> Keeping the container in layer 2 and the element rules in the surface is the specific
> mistake to avoid: the theme then styles a page but not a paragraph, and the next surface
> duplicates twenty-seven rules to get its headings back.

## What a surface keeps

Everything shaped by *this site's content*. Today that is:

- `source` · `sourceList` · `sourceTitle` · `sourcePublisher` · `sourceDate` · `sources` —
  these render a `sources:` frontmatter block. Most sites do not have one.
- `tag` · `tagList` · `tags`
- `indexSection` · `indexList` · `indexRow` · `indexHeadline` · `indexDek` · `indexSummary`
  — the listing, plus one class per list that arranges those parts: `archiveList`
  (the bulletin listing, on `/archive/` and the front page) and `articleList`.

A surface class **earns promotion into the theme when a second surface needs it, and not
before.** One caller is not evidence of reuse; it is evidence of one caller. Promote on the
second, because that is the first moment the shared shape is observable rather than
predicted.

## The rule for surfaces

A surface consumes tokens, primitives and (if editorial) bands. It may add classes of its
own for its own content. It may not:

- write a raw colour — use a token
- write a raw font size — use a token or a primitive
- write a bare `grid-template-columns` — use `grid` and its named lines
- write a raw pixel value other than `0` — hairlines come from `--hairline`
- branch on which theme is active
- **name a theme class in one of its selectors** — `.header .ruleStrong` cannot match,
  because the two classes are hashed by different modules. To position a primitive, put
  a surface class on the same element (`${primitives.ruleStrong} ${styles.headerRule}`)
  and style that. This fails silently: the rule ships and matches nothing.

That last one is the tripwire. **A surface containing `if (theme === ...)` means the
contract is wrong**, not that the surface is special. Fix the layer boundary instead.

Dependencies run one way: surfaces import the theme; the theme never imports a surface.

### How a surface consumes a theme

Import each layer directly and keep the names apart:

```tsx
import bands from "../../theme/swiss/bands.module.css";
import primitives from "../../theme/swiss/primitives.module.css";
import styles from "./bulletin.module.css";
```

`primitives.grid` and `styles.sourceList` then say at every call site which of the two owns
the class. That readability is the whole return on drawing these layers.

**Do not re-export a theme class through the surface module.** CSS Modules `composes`
makes it possible for a surface to republish `title` as its own, which reads well and is
wrong twice over: the call site can no longer tell a theme class from a local one, and each
new surface must republish the same list, so the boundary has to be re-stated once per
surface and drifts the first time someone forgets.

`composes` remains fine *inside* a layer — one theme class building on another.

It is also *required* where a band overrides a primitive on the same element. `.headerRule`
shares its `<hr>` with `primitives.ruleStrong` and wins the `margin` tie only by source order —
and the sorted imports above put `bands.module.css` *before* `primitives.module.css` in the
bundle, so written as a plain rule it loses (`margin: 0` outlives the `margin-top`; the same
tie cost `.kicker` its accent against `.label`). `composes: ruleStrong from
"./primitives.module.css"` makes the primitive a dependency of the band, which the bundler
must emit first, and lets the call site carry `bands.headerRule` alone. `compare-css` cannot
see this class of regression — the declarations are identical either way; `compare-layout` can.

## The content contract

A theme renders content it did not author, so it must state what it needs.

**Required:** `title`, `body`.

**Optional, every one of them:** `kicker`, `subtitle`, `excerpt`, `date`, `tags`,
`sources`, and anything added later.

When an optional field is absent, **the whole band is removed — not just its content.**
Every band is a rail label beside content, so rendering the label with nothing next to it
produces a grid that looks broken rather than a page that looks shorter. This is the single
most likely way a port to another site fails, because the second site is exactly where
fields start going missing.

A theme that renders an optional field unconditionally is not a theme. It is one site's
markup.

## Themes and variants are different things

The repository also carries *design variants* under `app/(design-*)/` — competing
candidate designs, compared side by side. Variants deliberately **duplicate** everything
visual, so that one design's choices never constrain the next.

That rule still holds, and it is not in conflict with this one. It applies **before** a
design is chosen. This document applies **after**: once a design is promoted to the
shipping theme, sharing is the entire point, and duplication becomes drift.

A candidate variant follows the variant rule. The promoted theme follows this document.

## File layout

```
theme/
  swiss/
    tokens.css              layer 1 — [data-theme="swiss"]
    primitives.module.css   layer 2
    bands.module.css        layer 3 — editorial surfaces only
    prose.module.css        layer 4 — prose, its element rules, AND the block classes
    prose.tsx               layer 4 — Prose, the container those rules hang off
    blocks.tsx              layer 4 — PullQuote, Figure, Note
    fonts.ts                the typeface pairing
```

The theme lives at the repository root rather than inside `app/`, because the unit that
travels to another site is a directory someone copies. Nesting it among the routes makes
that copy a judgement call.

## Scratch is not part of the theme

The heading-scale panel (`type*` classes, and the `--title-scale`, `--title-weight`,
`--title-tracking`, `--dek-scale`, `--dek-weight` knobs) is a tool for choosing values, not
a feature. On promotion the chosen numbers are written into `tokens.css` as fixed values
and the panel is deleted.

`--title-floor` and `--dek-floor` look like the same kind of token and are not. They are
the minimum sizes the display type may reach on a narrow screen, and they exist because
scaling a `clamp()` scales its minimum too — which once shrank a phone headline below the
body copy. **They stay.**

## Checking an extraction

Moving a class into a layer is supposed to change nothing about the rendered page, so
the previous build is the standard the new one is graded against. Build both, then run
**both** checks:

```bash
git stash && rm -rf out .next && pnpm run build && cp -R out /tmp/out-baseline
git stash pop && rm -rf out .next && pnpm run build

node scripts/compare-layout.mjs /tmp/out-baseline out   # then open the URL it prints
node scripts/compare-css.mjs /tmp/out-baseline out
```

`compare-layout.mjs` is the one that decides. It serves both exports from one origin,
lays every route out in a pair of same-origin iframes, and compares each element's box
and computed style. Two builds of the same source should differ in nothing; the page
title reads `PASS` or `FAIL`.

It sweeps one width in each band the site's breakpoints cut (390, 900, 1180 and 1280
against 44rem, 64rem and 80rem), plus 1920, and both colour schemes (`--widths=`,
`--schemes=` to override). One desktop-width pass in light mode cannot see a grid that
fails to collapse or a token that only exists in one palette — and those are half of what
this theme's tokens do. A new breakpoint needs a width on its narrow side here, or the
band it opens is never laid out: 80rem went unswept that way until 1180 was added.

Each frame gets its own empty localStorage and sessionStorage, injected into the page's
`<head>`, because both sides share one origin and the deck keeps its reading state there.
Every case therefore renders a first visit. On a phone the deck's row marks its front card
seen after 1.2 s, so the sweep waits for that mark before measuring, and the seen tick,
meter and dots are compared in their marked state. A frame that kept the shared storage
is reported as `VOID`, like a scheme that did not apply.

A surface that declares no `color-scheme` is compared once and labelled; a scheme that
was *requested* but did not take effect is reported as `VOID` rather than passing. That
distinction is load-bearing: the first version of the sweep applied the scheme during
hydration, where it did not stick, and reported a confident pass on twenty-seven
duplicate light renders.

`compare-css.mjs` compares the declarations shipped. It is the faster check and it
localises a fault well — it will name the rule you dropped — but it is **not
sufficient**, for the reason below.

`pnpm run ok` cannot do either job. A build that lost half a stylesheet still
typechecks, still lints, and emits near-identical HTML.

### Why the CSS check alone is not enough

A declaration can still be in the bundle and match nothing. `.header .ruleStrong`
compiles to two hashed class names; move `ruleStrong` into the theme and the element
carries one hash from the theme's module and one from the surface's, so the selector
matches no element in the document. The rule is shipped, counted, and dead.

Any selector combining a surface class with a theme class has this failure mode, and it
is invisible to declaration counting — which is why the layout check exists. When a
surface needs to position a theme primitive, it adds **its own class alongside** the
primitive rather than naming the primitive in a descendant selector.

Two further cautions when reading `compare-css.mjs` output:

- It strips CSS-module hashes so classes compare across builds, which means two modules
  that both define `.body` collapse into one key. Expect noise when a module moves.
- A shared stylesheet makes the bundler merge chunks, so a route can start linking
  another surface's CSS. Those declarations are class-scoped and inert, but they show up
  as a large `+` block.

Real movement is expected and correct: lifting the page background out of `body` and
into `[data-theme="swiss"]` is a genuine difference. Read the differences rather than
counting them, and let the layout check settle whether anything actually changed.

### One expected report that is not a regression

Bulletin pages carry Nextra's git-derived "Last updated on …" line, which a baseline
built from a `git worktree` checkout renders empty — so every bulletin route reports a
difference at the foot of the page. Build the baseline from the same checkout instead
(stash, build, unstash), which is cheaper and avoids the artifact entirely.

### The sweep drives two switches, because the site has two

`data-scheme` is the Swiss token layer's; a `light`/`dark` class on the root is the one
next-themes writes for the shell the bulletins still sit in, and the class wins where both
are in play. The sweep sets both. Setting only the first reported `VOID` on seventy of
eighty-two routes — honest, but blind on most of the site.

## Calls I am least sure about

Listed because the next person to hit one should know it was a judgement, not a finding.

1. **Bands as their own layer.** Drawn from three editorial surfaces that happen to share a
   masthead. A fourth surface that wants two of the twelve band classes and none of the
   rest would be the first real counter-evidence.
2. **Tags staying with the surface.** Tags are common enough that the second site may well
   want them, which would promote them on the first port. Sources are genuinely local; tags
   are a coin-flip.
3. **Promotion on the second caller.** A deliberate loosening of the usual "wait for the
   third". Chosen because a theme has few surfaces in total, so waiting for a third can mean
   waiting forever — but it does risk promoting a coincidence.
4. **The ban on re-exporting theme classes.** Argued from readability and from the cost
   repeating per surface, not from anything that has actually broken yet. A surface with a
   genuinely good reason to republish one class would be worth hearing out.

## Revising this document

Change it when one of these happens:

- a surface cannot be built without breaking a rule here
- a layer boundary forces duplication between two surfaces
- a port to another site needs an edit *inside* the theme
- a rule is violated twice for the same reason

When you change it, say what broke in one line. A rule with no recorded failure behind it
is a guess; a rule with one is a finding, and the difference matters to whoever revises it
next.

Do not work around this document silently. A surface that quietly writes a raw hex to dodge
a missing token costs more than the token would have, and the cost lands on someone else.

### Revisions

**Element mappings must be chosen by the surface.** A quotation mark in the rail needs
markup, not only a CSS rule. Adding `BlockQuote` to the global MDX map would also place its
Swiss classes inside every competing article design and defeat their plain-blockquote
selectors. The global map now carries authored defaults only; Swiss surfaces pass the
full `swissComponents` set. Bulletin datelines and headline selection remain surface-owned
and use frontmatter at render time, never edits to generated content.

**`prose` belongs to layer 4 entirely.** The first extraction read `prose` off the layer-2
list, moved the container class into the primitives, and left all twenty-seven element rules
behind in the surface. The result styled a page but not a paragraph: the theme had no
headings, lists, links or blockquotes, and the next surface would have duplicated them to get
them back. The contract had listed `prose` in two layers at once; it now appears in one.

**How a surface consumes a theme is now stated.** The same extraction republished twelve
theme classes through the surface module with `composes`, which the document permitted by
saying nothing. It reads well at one surface and costs a repeated, drift-prone list at every
surface after it.

**Blocks share `prose.module.css`; the separate `blocks.module.css` was impossible.** The
file layout specified one, but the blocks are positioned by `.prose > .pullQuote` and a
selector cannot span two CSS modules — the same hashing rule that broke `.header
.ruleStrong`. Extracting layer 4 would have reproduced that bug on the first day, so the
layout now names one stylesheet. A second consumer that wants the blocks without the
prose rules would be the evidence for splitting them again, with the `.prose >` scoping
dropped.

**A surface may not name a theme class in a selector.** The first extraction left
`.header .ruleStrong { margin-top: … }` in the surface after `ruleStrong` moved into the
primitives. CSS Modules hash the two classes separately, so the compiled selector asked
for a combination no element carries, and the strong rule under every Swiss headline lost
44px of space above it. The declaration was still in the shipped CSS, so the
declaration-level check reported no loss. The rule is now in *The rule for surfaces*, and
the layout check in *Checking an extraction* exists to catch the next one.

**Layer 4 needs a component, not only a stylesheet.** Swapping the MDX seam to Swiss
needed something to hand the renderer, and `grid` + `prose` pasted together at each call
site is a two-name convention nobody can check. `prose.tsx` is now part of the layer, and
its being a component is what let the second consumer arrive for free.

**A theme layer must state its own type and colour.** `prose` inherited its family and ink
from the `body` primitive, which is true on a Swiss page and false the moment the layer is
dropped inside a shell another theme owns — the docs shell sets `text-slate-700` on the
article container, and the prose took it. Restating two properties is the cost of the layer
travelling to a host.

**A host's float silently shrinks the whole grid.** The docs shell floats a "Copy page"
button into the top of its article. A grid establishes a block formatting context and a BFC
may not overlap a float, so the reading grid came out 137px narrower — at every viewport,
reading as a headline that wraps early rather than as a bug. The docs theme's own paragraph
components never showed it, because a plain block just flows around a float. Anything
dropped into a host shell needs `clear`, and the `clear` belongs to the surface: it exists
only because that host does.

**`:not([class])` was load-bearing and quietly unmet.** `.prose blockquote:not([class])`
was written to keep `PullQuote`'s blockquote out. The docs theme's `blockquote` component
also carried a class, so on the Swiss article surface the guard excluded the very element
it was written for: every plain markdown quote fell back to the browser's `margin: 0 40px`
and the designed treatment had never once rendered. The seam swap fixed it by removing the
component, not the selector — but a guard phrased as "no class at all" is one host
component away from matching nothing, and this is the second dead-selector finding in this
file.

**The typeface pairing belongs to the theme.** `fonts.ts` was left in the surface while
`tokens.css` referenced `--font-display` and `--font-text` by name — so the theme directory
was copyable but incomplete, and would have failed silently into the system sans fallback
rather than erroring. The file layout above always showed it inside the theme; the first
extraction simply did not move it.
