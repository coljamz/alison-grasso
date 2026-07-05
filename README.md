# Alison Grasso — Work

A standalone "Work" page for video editor Alison Grasso's portfolio: a hoverable, filterable
table of her real editorial projects, styled in her own fonts and colors, laid out with the
dark, cinematic table structure requested by the client (title / client / director / type
columns, row-hover video preview, filterable type column).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Data

All 46 rows in [`data/projects.ts`](data/projects.ts) are real projects sourced directly from
[alisongrasso.com](https://alisongrasso.com) (its Commercial, Films & Podcasts, and Etc
sections), merged into one filterable list with four types: **Commercial**, **Documentary**,
**Short Form**, and **Podcast**. Hovering a row plays a real, muted, looping preview of that
project's actual video (Vimeo or YouTube) directly from its source; a few entries only exist
as external links (Spotify, Persona, personal sites) and show a static fallback instead.

Note: a small number of Vimeo embeds (e.g. "Savage x Fenty") are domain-restricted by their
owner to only play on `alisongrasso.com` and will show Vimeo's own "we couldn't verify the
security of your connection" placeholder here — this is a Vimeo privacy setting on the source
video, not a bug in this app.

## Fonts

Both display fonts are self-hosted in [`public/fonts`](public/fonts) and are freely licensed
for commercial use, matching the real fonts used on alisongrasso.com:

- **VCR OSD Mono** (Riciery Leal) — the all-caps, letter-spaced monospace used for every label,
  header, and table cell.
- **Chaumont Script** (Alexandre Bassi / ANRT, SIL OFL) — the hand-painted script used for the
  "Alison Grasso is an editor." wordmark.

Body copy on the real site uses the paid ABC Dinamo "Diatype" family, which isn't licensed for
reuse here, so this build relies entirely on the two fonts above instead.

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS v4. No backend/CMS — the project list is a
static, typed data file.
