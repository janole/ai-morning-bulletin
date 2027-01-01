# The design of the story pages: topic colours and drawings

The design of the pages that open with a deck of story cards (the front page `/` and each edition
since 2026-12-13), of the story pages (`/stories/<id>/`, one page per news story with its history),
of the finds page (`/finds/`, the directory of posts, repos and tools that are not news) and of
`/2026/`, "The year in AI". The operator chose it on 2026-12-31 over two others, which were
removed the next day.

## What it is

**On the front page and an edition,** the lead story is a black poster with its drawing in a disc
of its topic's colour. Some of the other cards and the finds are set on a full colour, the rest
carry the colour in a drawing at their foot. A card that is pointed at lifts and tilts as a whole,
and one part of its drawing moves. The day's number stands large beside the date, in the lead
story's colour. The archive, the search page and the written edition under a deck stay plain.

**The finds page** has a colour per shelf (Agent tooling, Local AI, …). The shelf tiles wear it and
so are the key to the cards. The newest find is the black poster, a wide card with a drawing
stands at every ninth place, every third card is set on its colour and the rest carry it in their
tag.

**A story page** opens on a block of the topic's colour with a drawing in it. Large numbers follow,
then a black band with the history as tall bars and "Where it stands" under them. Every section
has a bold title under a thick rule in the topic's colour, and the related stories have small
drawings. A history of fewer than five editions has no bars, because they would be a few huge
blocks.

**A card that is opened** grows into the top of its story page (`app/(site)/story-opening.tsx`).
Browsers without view transitions, and readers who ask for reduced motion, get the plain page
change. Going back is always the plain change.

## How it works

`app/(site)/topics.css` holds the topic colours and the card's transition. `data-topic` on a block
gives it a topic's colours, and `data-tone` picks the shade. Everything else is in the stylesheet
of its own page: `deck.module.css`, `story.module.css`, `finds/finds.module.css`,
`wire.module.css` and `2026/year.module.css`, all in `app/(site)/`.

The topic is the `kind` of the story's latest card. A story that never had a card has no topic
and gets a neutral lilac; most stories from before the cards are in that group. The drawings
are in `app/(site)/story-art.tsx`: three motifs per topic (Business has four), varied by the story's id.
Each story has a motif of its own, but `spreadMotifs` gives it another where an earlier card of the same
deck already took it, so two neighbours of one topic never show the same one. A story page shows
the motif its latest card has; on an older edition the same story may stand with another. None
of the drawings shows data. The lead card crops its drawing to a disc on a black card, where a
black shape that is cut by the disc's edge eats into its outline; the five motifs in `IN_DISC`
have a second, smaller drawing for that place.

A topic also has three shades. In a deck the first story of a topic is set in the plain colour,
the second in a pale shade and the third in a deep one (`spreadTones`), and the story page
takes the shade of its latest card. The hue always names the topic. Text on a shade is black or
white, and `topics.test.ts` holds each pair to a contrast of at least 4.5 to 1.

The finds page's shelves are topics of `topics.css` too: Research and Security are the story
topics of that name, four more share a story topic's colours, and three have their own. Which find
is the poster, a wide card or a coloured one is worked out in `app/(site)/finds/find-look.ts` from
its place in the list, so it follows the filters. Only two of the shades are used there. A shelf
added to `FIND_CATEGORIES` in `scripts/find-facets.mjs` needs a colour and three or four motifs, and a
test fails until it has them.
