# The article contract

An article is a file in `articles/`. Unlike a bulletin it is **authored in this
repository and rendered from where it sits** — there is no compile step, no second copy
in `content/`, and nothing imports it from anywhere else. `app/(article)/article-source.ts`
reads the directory at build time and that is the whole pipeline.

This file is the agreement between an article and the surfaces that render it. It is
enforced by `pnpm run doctor:articles`, which is the reason it can be specific.

## Why it is not the bulletin contract

A bulletin is a **log**: dated, continuous, and worth little on its own — the ledger in
its frontmatter is written for tomorrow's run to read. An article is a **claim**. Nothing
downstream consumes it, no later piece reads its frontmatter, and its whole value is that
the argument holds. So the two contracts pull in opposite directions: the bulletin's
guards continuity between editions, this one guards that a single piece is honest about
what it is asserting and where it got it.

That is why there is no `coverage` here, no carryover, no restatement check across
summary layers, and why `sources` is required when the bulletin has no such field at all.

## The fields

Every field has exactly one consumer. That rule is here because the bulletin contract
broke it: `description` was both the public standfirst and the machine-readable memory the
next morning read, the machine won, and 73 editions carry an inventory the front page
prints as prose. A field with two readers gets optimised for one of them.

| field | required | the one thing that reads it |
| --- | --- | --- |
| `title` | yes | the hed — `<h1>`, `<title>`, the OG title, the index row |
| `subtitle` | yes | the dek — the "Argument" band, and the index row's summary line |
| `excerpt` | yes | the standfirst — the `description` meta tag, the OG description, the front-page hero |
| `date` | yes | the dateline, and the sort order of every listing |
| `tags` | yes | the tag row in the article footer |
| `sources` | yes | the Sources index in the article footer |

**The filename is the slug.** `articles/a-tool-not-a-person.md` is `/articles/a-tool-not-a-person/`.
A `slug:` key would be the same fact written twice, so there isn't one.

No other key is permitted. That is a hard check rather than a soft one because the two
founding articles arrived from a document vault carrying its taxonomy — `type: note`,
`related: [[doc:...]]`, a duplicate `slug:` — none of which anything here reads. An
unknown key is either a field whose consumer was never built or a field whose consumer
was deleted, and both are worth an error.

### `title`

The hed. Display-sized, so it is set in a large face and breaks badly when long.

### `subtitle`

The dek: **one line saying what the piece argues**, not what it is about. "Three
incompatible answers to who is liable when an agent acts" is a dek. "AI liability" is a
topic. The surface labels this band `Argument`, which is the standard to meet.

### `excerpt`

The standfirst: a paragraph a reader meets before the piece, and the only one a search
result or a social card ever sees. It has to work detached from the article.

It must not merely restate `title` or `subtitle` — the three are read in a row, one after
another, and a reader who learns nothing new from the second and third has read the same
sentence three times.

### `date`

`YYYY-MM-DD`. The day the piece was researched, not the day it was committed. Articles
sort by it, so a wrong one silently reorders `/articles/` and the front page.

### `tags`

Lower-case kebab. These are this site's taxonomy, not a vault's: `blog`, `note`,
`botbandit-ng` and a bare year mean nothing to any reader here.

### `sources`

A list, each entry `title`, `url`, and `publisher`; `date` when the source is dated.

A source date may be `YYYY-MM-DD`, `YYYY-MM` or `YYYY`, because a source is sometimes
datable only to a month — an analyst note, a law-firm alert — and rounding it up to the
first of the month invents a fact to satisfy a format. The article's own `date` stays
strict, since every listing sorts on it.

The footer renders the list as the piece's citation apparatus.

**Sources live here and nowhere else.** An article does not carry a `## References` or
`## Sources` heading in its body — the footer already prints that list, and a body copy
is the same fact in two places, drifting from the moment one of them is edited.

**Every URL in the body must also be in `sources`.** A piece may not cite something it
does not list. This is the article's version of the check `doctor` runs against a
bulletin's run transcript: not proof that a claim is true, but proof that the piece is
not quietly resting on something the reader cannot follow.

## Budgets

Measured against the rendered string, with YAML's folding undone — the same method
`doctor` uses on a bulletin, and for the same reason: a folded scalar carries newlines
the site never shows.

| | error above | warn above | measured today |
| --- | --- | --- | --- |
| `title` | 80 | 70 | 20, 66 |
| `subtitle` | 110 | 90 | 62, 65 |
| `excerpt` | 500 | 420 | 353, 441 |

The ceilings are set from the two articles that exist, with headroom. They are typographic
limits, not editorial ones: above them the hed wraps to three lines and the standfirst
stops being a standfirst. They are not a target, and nothing checks a floor — a short hed
is a good hed.

## The body

Markdown, compiled as MDX and **not entity-escaped**, which is the one way an article
differs from a bulletin in how it is processed. That is deliberate: an article may use
`<PullQuote>` and `<Note>`, and escaping would turn a component into text.

**No `<Figure>`, for now.** The theme still has one, but the only figure an article ever
carried — a diagram in `a-tool-not-a-person` — was not up to the standard of the prose
around it, and it was removed along with its SVG. Until figures are made to a standard,
articles are text. Two things enforce it: `tasks/write-article.md` forbids the component,
and `/articles/<slug>/article.md`, the plain-markdown form of each article, fails the build
on any component it cannot render as markdown, `<Figure>` included. Lifting the rule means
teaching `app/markdown-source.ts` a figure, with an absolute image URL — a root-relative
one loses `basePath` outside the page.

The cost is that a bare `<` or `{` in prose is a JSX opener and fails `pnpm run build`
with an error that names no source file. `doctor:articles` catches those first, with the
line, because the build's own message is close to unreadable. Inside code spans and fences
they are safe, and the check knows it.

No opening `# Heading`: the surface renders the title from frontmatter, so one in the body
prints the hed twice and puts a second `<h1>` in the document outline.

## The prose rules, and why these five are checked

Five habits earned a check by being caught on a real article rather than imagined in
advance. They are **warnings, not errors** — every one of them is a matter of degree, and a
piece that breaks one on purpose is having an argument the checker cannot referee. But a
rule that lives here **binds whoever writes next**, which is the point: the generator may
be a different model in a month, with its own mannerisms and no memory of these.

**A dated claim names its subject.** `checkDatedClaims`. The article that prompted this
shipped an opening with three errors in one sentence, survived a full `doctor:articles`
pass and a self-review, and was caught by a reader who happened to remember a launch date.
It could hide because the sentence said "its most capable model" and never said *Astra*. A
named subject can be checked against `bulletins/`; a pronoun cannot. So vagueness here is
not a style problem — **it is where a wrong date lives**.

**Bold is capped at four.** `checkEmphasis`, `EMPHASIS_CAP`. Emphasis is a budget: four
marked conclusions tell a reader which four matter, ten tell them the writer found
everything interesting. Only emphasised *sentences inside a paragraph* count — a bolded
term is a definition and a bolded lead-in is a label.

**The withheld noun is capped at two.** `checkReveals`, `REVEAL_CAP`. "X is the tell", "is
the only difference" — the sentence points at a noun instead of saying it and the reader
supplies the missing word. Once it lands; ten times it is a tic, and it is the first thing
a non-native reader trips on. Set the constant to `0` to ban it.

**"Not X, but Y" is capped at one, and at none in a headline.** `checkAntitheses`, shared
with `doctor` and capped by `ANTITHESIS_CAPS`. Style guides call it negative parallelism:
deny a reading nobody offered, then assert the real one. The operator asked on 2026-09-29
for less of it, and the count agreed. The articles then ran 0 to 4 in the body, and two of
the first three titles were built on it ("A Tool, Not a Person", `a-contract-not-a-law`).
The detector needs the second half ("but", "it is") to fire, so a plain scope hedge
("remarks, not a rule") passes the body check. It is still counted in the title, subtitle,
headings and pull quotes, because a reader meets those before the paragraph that earns the
denial.

**The three layers say three different things.** `checkLayers`. `title`, `subtitle` and
`excerpt` render in sequence, so a reader who learns nothing from the second and third has
read one sentence three times.

### What is deliberately not checked

**First mention carries a gloss** — a person gets their role, a case gets what it is, a term
of art gets a plain sentence. This is the highest-value rule on the page and it resists
mechanisation: a checker cannot tell a glossed name from a bare one without knowing which
words are names. It is written down in `AGENTS.md` under **The reader is not in your
session**, and enforced by a reader.

**Whether a source says what the sentence claims.** `checkSources` proves every body link
appears in the footer, and `doctor`'s provenance check proves a bulletin's URLs came from a
tool result. Neither reads the page at the other end. That gap is real, does not close with
more checks, and is the strongest argument for the fact-checking pass in
`docs/newsroom-pipeline.md`.

**How an article cites.** Undecided on purpose; the three published articles disagree. See
`docs/citation-affordance.md` before making one match another.

**The standfirst, by any of the prose rules.** `checkDatedClaims`, `checkEmphasis`,
`checkReveals` and the body half of `checkAntitheses` all read the body. `excerpt` is frontmatter, so none of them sees it — and
`excerpt` is **exactly where the failure that motivated the first rule occurred.** The
original standfirst said "its most capable model", the body inherited the vagueness, and
three errors rode out a clean run underneath it.

This is not hard to fix and is deliberately left alone for now: the three checks take a
body string, and widening them to a body-plus-standfirst string would change every call
site and every test to close a gap that one attentive reader closes for free. Worth doing
the next time any of them is touched for another reason. Until then, **read the standfirst
against the same rules by hand** — it is one paragraph, and for most readers it will be the
only paragraph they ever see.
