# The designs under comparison: Old, A and B

The site can be read in three designs while the operator decides which one stays. They cover the
pages that open with a deck of story cards (the front page `/` and each edition since
2026-12-13) and the story pages (`/stories/<id>/`, one page per news story with its history). A
small switch at the bottom right of those pages, "Design: Old, A, B", changes between them. Old
is the default, so a reader who never touches the switch sees the site as it was before the
comparison began on 2026-12-31.

This is a comparison by eye, not a measured experiment. Nobody is assigned a design, and the
site has no analytics to say which one readers prefer.

## What each design is

On the front page and an edition there is only one new design, which both A and B show. The
lead story is a black poster with its drawing in a disc of its topic's colour. Some of the other
cards and the finds are set on a full colour, the rest carry the colour in a drawing at their
foot. A card that is pointed at lifts and tilts as a whole, and one part of its drawing moves. The day's number stands large
beside the date, in the lead story's colour. The archive, the finds and the search page, and
the written edition under a deck, look the same in all three.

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
`app/(site)/stories/[id]/page.tsx`. The switch, `app/(site)/story-look.tsx`, stores the choice in
the browser and sets `data-story-look="a"` or `"b"` on `<html>`. The section "looks A and B" of
`deck.module.css` and of `story.module.css`, and a few rules at the end of `wire.module.css`, do
the rest; `story-look.css` holds the topic colours and the card's transition. A change to the
markup therefore changes all three designs.

The topic is the `kind` of the story's latest card. A story that never had a card has no topic
and gets a neutral lilac; most stories from before the cards are in that group. The drawings
are in `app/(site)/story-art.tsx`: three motifs per topic, varied by the story's id. Each story
has a motif of its own, but `spreadMotifs` gives it another where an earlier card of the same
deck already took it, so two neighbours of one topic never show the same one. A story page shows
the motif its latest card has; on an older edition the same story may stand with another. None
of the drawings shows data.

A topic also has three shades. In a deck the first story of a topic is set in the plain colour,
the second in a pale shade and the third in a deep one (`spreadTones`), and the story page
takes the shade of its latest card. The hue always names the topic. Text on a shade is black or
white, and `story-look.test.ts` holds each pair to a contrast of at least 4.5 to 1.

## Ending the comparison

- **Old stays:** delete `story-look.tsx`, `story-look.css`, `story-look.module.css`,
  `story-art.tsx` and its test, the "looks A and B" rules of the three stylesheets, the day's
  number and the drawings in the deck, and the `newOnly` parts of the story page.
- **A or B stays:** fold its rules into the base rules, delete the other's and the `oldOnly`
  parts, and delete the switch from `story-look.tsx`, keeping the card's transition.

In both cases remove `suppressHydrationWarning` from `app/(site)/layout.tsx`, which is there
only for the attribute, and this file.
