# Installable, but not offline

The site is a progressive web app in one sense only: it can be installed. A phone offers
"Add to Home Screen", a desktop browser offers "Install", and the installed app opens
standalone at the front page. That came with Plan 011's reading surface
(`responsive-surface`), whose brief was "PWA install / add-to-home-screen".

## What exists

- `app/manifest.webmanifest/route.ts`: the manifest. It is a route handler at a literal
  filename for the reason `app/og.png/route.tsx` is one. This app has two root layouts and
  no `app/layout.tsx`, and the metadata file conventions either never reach those layouts
  or emit an extensionless file. GitHub Pages serves an extensionless file as
  `application/octet-stream`.
- `app/icon-192.png`, `app/icon-512.png`, `app/icon-maskable.png` and
  `app/apple-touch-icon.png`: the same "N" as the favicon `app/icon.svg`, drawn at build
  time by `app/app-icon.tsx`. iOS reads only the apple-touch-icon link and ignores the
  manifest's icons.
- `sharedMetadata` and `sharedViewport` in `site.config.ts`: the manifest link, both icon
  links and a toolbar tint for each colour scheme. **Setting `icons` there replaces the link
  the `app/icon.svg` convention emits.** That is why the favicon is listed again beside the
  apple icon. Drop it, and every page loses its favicon without an error.

## What is missing on purpose: a service worker

Browsers no longer need a service worker to install a site, so the only thing one would
add is offline reading. It was left out because of what it costs on this site:

- **A service worker outlives the deploy that shipped it.** On a static host with no
  server, a buggy or over-eager cache keeps serving yesterday's edition to an installed
  reader until the worker updates itself. The only way to fix that is to ship another
  worker, so a mistake here is the one kind of change that a revert of `main` does not
  undo for readers who already have it.
- **Every push deploys** (see `AGENTS.md`, Committing), and the morning pipeline pushes
  without a human watching. A cache strategy would have to be right for a page that
  changes once a day, a proofread that changes it again an hour later, and a planned
  intraday wire (`intraday-wire` in Plan 011).

**What would trigger building it:** a reader asking to read the morning edition without a
connection, or the intraday wire landing, which settles how often a page changes. Start
network-first for pages, with a cache fallback, and cache `/_next/static/` (content-hashed,
so it is safe to keep). Also ship a way to unregister the worker from the page itself.
