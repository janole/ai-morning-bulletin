# wire/

The intraday wire: one `<date>.yaml` per day that had one, each at most two short updates
appended after that day's edition was published. Written by `tasks/update-ai-wire.md`, checked
by `pnpm run doctor:wire`, and committed and pushed by `pnpm run wire:pipeline`. An update with
a card is also checked by a second agent (`tasks/check-wire-cards.md`), whose records are in
`reviews/wire/`. The format is in `scripts/wire.mjs`; why it is a file of its own is in
`docs/bulletin-task.md` (**The wire**). Nobody edits these by hand.
