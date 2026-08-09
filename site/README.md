# moizeshenriques.com

Personal portfolio — a terminal-flavored, bilingual (EN/PT) site built with
**Next.js (App Router) + TypeScript + Tailwind CSS + Motion**, deployed on
Vercel at [www.moizeshenriques.com](https://www.moizeshenriques.com).

## Features

- **Terminal overlay** — press `~` anywhere for a keyboard-driven shell
  (`help`, `cd`, `cat`, `tree`, `fortune`, …) with command history.
- **Bilingual** — full EN/PT content switching, persisted in `localStorage`.
- **Motion design** — staggered scroll reveals, a typewriter hero, canvas
  "digital rain" background, and a pointer-tracking glow. Everything honors
  `prefers-reduced-motion`.
- **Typography** — Instrument Serif (display) · Geist (body) ·
  JetBrains Mono (terminal).

## Structure

```
src/
├── app/            # App Router routes + metadata
├── components/     # Nav, terminal, motion primitives, canvas backgrounds
│   └── pages/      # Per-route client content
├── context/        # Language provider
├── i18n/           # EN/PT locales
└── data.ts         # Single source of truth for site content
```

## Development

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## History

Originally built as a Vite + React SPA from a high-fidelity design handoff
(hand-rolled CSS, no UI libraries), later migrated to Next.js and redesigned.
The full evolution is in the git history.
