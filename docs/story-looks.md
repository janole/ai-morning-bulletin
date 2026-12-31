# The designs under comparison: Old, A and B

The site can be read in three designs, of which B is the one chosen to stay. They cover the
pages that open with a deck of story cards (the front page `/` and each edition since
2026-12-13), the story pages (`/stories/<id>/`, one page per news story with its history) and the
finds page (`/finds/`, the directory of posts, repos and tools that are not news). A
small switch at the bottom right of those pages, "Design: Old, A, B", changes between them. B is
the default (`DEFAULT_LOOK` in `app/(site)/story-look-default.ts`): the operator chose it on
2026-12-31, the day the comparison began. Old is the site as it was before that day. Old, A and
the switch are still there; **Ending the comparison** below says how to remove them.

This is a comparison by eye, not a measured experiment. Nobody is assigned a design, and the
site has no analytics to say which one readers prefer.

## What each design is

On the front page and an edition there is only one new design, which both A and B show. The
lead story is a black poster with its drawing in a disc of its topic's colour. Some of the other
cards and the finds are set on a full colour, the rest carry the colour in a drawing at their
foot. A card that is pointed at lifts and tilts as a whole, and one part of its drawing moves. The day's number stands large
beside the date, in the lead story's colour. The archive and the search page, and the written
edition under a deck, look the same in all three.

The finds page also has one new design for both A and B: a colour per shelf (Agent tooling,
Local AI, …). The shelf tiles wear it and so are the key to the cards. The newest find is the
black poster, a wide card with a drawing stands at every ninth place, every third card is set on
its colour and the rest carry it in their tag. The header and the search field stay as they are
in Old.

On a story page:

- **Old** is the quiet page: small labels, hairline rules, a thin history strip, and "Where it
  stands" in a black box.
- **A and B share** a block of the topic's colour with a drawing in it at the top, large
  numbers, a black band with the history as tall bars, a boxed first letter, small drawings
  beside the related stories, and a bold title under a thick coloured rule on every section,
  "Sources" and "Also in …" included.
- **A** sets "Where it stands" as large bold type on the page and shortens the timeline to
  dates and lines, without labels, sources or fold-outs.
- **B** puts "Where it stands" into the black band and keeps the old timeline whole.

A history of fewer than five editions has no bars in A and B, where they would be a few huge
blocks.

In A and B a card that is opened grows into the top of its story page. Browsers without view
transitions, and readers who ask for reduced motion, get the plain page change, as Old does.
Going back is always the plain change.

## How it works

All three are one set of markup, in `app/(site)/deck.tsx` and
`app/(site)/stories/[id]/page.tsx`. The root layout puts
`data-story-look="b"` on `<html>`, so B needs no JavaScript. The switch,
`app/(site)/story-look.tsx`, stores a reader's choice in the browser and sets the attribute to it,
or removes it for Old. The section "looks A and B" of
`deck.module.css`, `story.module.css` and `finds/finds.module.css`, and a few rules at the end of `wire.module.css`, do
the rest; `story-look.css` holds the topic colours and the card's transition. A change to the
markup therefore changes all three designs.

The topic is the `kind` of the story's latest card. A story that never had a card has no topic
and gets a neutral lilac; most stories from before the cards are in that group. The drawings
are in `app/(site)/story-art.tsx`: three motifs per topic (Business has four), varied by the story's id. Each story
has a motif of its own, but `spreadMotifs` gives it another where an earlier card of the same
deck already took it, so two neighbours of one topic never show the same one. A story page shows
the motif its latest card has; on an older edition the same story may stand with another. None
of the drawings shows data. The lead card crops its drawing to a disc on a black card, where a
black shape that is cut by the disc's edge eats into its outline; the four motifs in `IN_DISC`
have a second, smaller drawing for that place.

A topic also has three shades. In a deck the first story of a topic is set in the plain colour,
the second in a pale shade and the third in a deep one (`spreadTones`), and the story page
takes the shade of its latest card. The hue always names the topic. Text on a shade is black or
white, and `story-look.test.ts` holds each pair to a contrast of at least 4.5 to 1.

The finds page's shelves are topics of `story-look.css` too: Research and Security are the story
topics of that name, four more share a story topic's colours, and three have their own. Which find
is the poster, a wide card or a coloured one is worked out in `app/(site)/finds/find-look.ts` from
its place in the list, so it follows the filters. Only two of the shades are used there. A shelf
added to `FIND_CATEGORIES` in `scripts/find-facets.mjs` needs a colour and three or four motifs, and a
test fails until it has them.

`/2026/`, "The year in AI", and the front page's link to it are not part of the comparison. They
wear design B's colours and drawings whatever the switch says, through `data-look="new"`, which
the colour rules in `story-look.css` accept beside the switch's attribute. The rest of their
styling is their own, in `app/(site)/2026/year.module.css`.

## Ending the comparison

- **Old stays:** `/2026/` and the social cards (`app/social-card.tsx`) still need `story-art.tsx` and the topic colours of `story-look.css`,
  so keep those two, less the rules only the switch reaches. Delete `story-look.tsx`,
  `story-look.module.css` and `finds/find-look.ts` with their tests, the "looks A and B" rules of the four
  stylesheets, the day's number and the drawings in the deck and on the finds page, and the
  `newOnly` parts of the story page.
- **A or B stays:** fold its rules into the base rules, delete the other's and the `oldOnly`
  parts, and delete the switch from `story-look.tsx`, keeping the card's transition.

In both cases remove `suppressHydrationWarning` from `app/(site)/layout.tsx`, which is there
only for the attribute, and this file.
