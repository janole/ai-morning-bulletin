# The three story-page designs

A story page (`/stories/<id>/`, one page per news story with its history) can be read in three
designs while the operator decides which one stays. A small switch at the bottom right of every
story page, "Design: Old, A, B", changes between them. Old is the default, so a reader who never
touches the switch sees the page as it was before the comparison began on 2026-12-31.

This is a comparison by eye, not a measured experiment. Nobody is assigned a design, and the
site has no analytics to say which one readers prefer.

## What each design is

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

## How it works

All three are one set of markup in `app/(site)/stories/[id]/page.tsx`. The switch,
`app/(site)/story-look.tsx`, stores the choice in the browser and sets `data-story-look="a"` or
`"b"` on `<html>`; the section "looks A and B" of `app/(site)/story.module.css` does the rest.
A change to the markup therefore changes all three designs.

The topic is the `kind` of the story's latest card. A story that never had a card has no topic
and gets a neutral lilac; most stories from before the cards are in that group. The drawings
are in `app/(site)/story-art.tsx`: three motifs per topic, one picked and varied by the story's
id, so a story keeps its drawing in every build. None of them shows data.

## Ending the comparison

- **Old stays:** delete `story-look.tsx`, `story-art.tsx` and its test, the "looks A and B" and
  "the switch" sections of the stylesheet, and the `newOnly` parts of the page.
- **A or B stays:** fold its rules into the base rules, delete the other's and the `oldOnly`
  parts, and delete `story-look.tsx`.

In both cases remove `suppressHydrationWarning` from `app/(site)/layout.tsx`, which is there
only for the attribute, and this file.
