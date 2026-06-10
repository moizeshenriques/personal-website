# Handoff: Moizés Almeida — Personal Website

## Overview
A quiet, terminal-flavored developer portfolio for **Moizés Almeida** (CS @ Tufts). Three
routes — **Home**, **About**, **Projects** — plus two signature touches: a hidden **terminal
overlay** (toggle with the `~`/backtick key) and a **Tweaks panel** for live theming. The
aesthetic is "calm dark dev folio": deep midnight-blue paper, mint/coral accents, a sans body
(Geist), and JetBrains Mono for all labels, nav, and metadata.

## About the Design Files
The files in `reference/` are **design references created in HTML/JSX** — a working prototype
showing the intended look and behavior. They run via in-browser Babel (`<script type="text/babel">`)
and a global `window.DATA` object — that's a prototyping shortcut, **not** the production target.

Your job is to **recreate this design in a real, buildable codebase** using its proper patterns
(real module imports, a bundler, typed data). The recommended stack is **Vite + React + TypeScript**
(closest to the prototype), but **Next.js (App Router, static export)** or **Astro** are equally
good for a static personal site — pick whichever you prefer and implement the design faithfully in it.
Do not ship the Babel-in-browser version to production.

## Fidelity
**High-fidelity.** Colors, typography, spacing, routing, and interactions are final. Recreate the UI
pixel-faithfully; the exact tokens are listed below and defined in `reference/index.html`.

## Information Architecture
- Hash-based routing in the prototype (`#/home`, `#/about`, `#/projects`). In a real framework, use
  the router's normal routes (`/`, `/about`, `/projects`).
- Centered top nav: **home · about · projects · ›_ term**. No logo/name link.
- Single content column, `max-width: 780px`, centered, `0 1.5rem` side padding.
- All résumé content is data-driven from a single source object (`reference/data.jsx`). Keep that
  pattern — one typed `data.ts` module feeding every page.

## Screens / Views

### 1. Home (`/`)
- **Purpose:** Landing + at-a-glance facts. Concise, professional.
- **Layout:**
  - Page label `~/home` (mono, `13px`, `--ink-mute`, with a `~/` `--coral` prefix — this is the
    `.h1` style shared by every page).
  - **Hero row** (`.hero`): flex, `gap: 2.25rem`, `align-items: flex-start`.
    - **Left (`.hero-copy`, flex:1):** two paragraphs.
      - `.lead` (17px, `--ink`): *"I'm **Moizés Almeida**, a Computer Science graduate at Tufts. I work on systems-shaped problems — protocols, compilers, virtual machines — and care about the interface between people and the software underneath them."* (Name is `<strong>` `--ink`, weight 500.)
      - `.lead.soft` (`--ink-soft`): *"Originally from Alexandria, in the Brazilian Northeast, I pair Computer Science with Human Factors design and gravitate toward interdisciplinary work — across engineering, design, research, and social impact."*
    - **Right (`.hero-photo`, flex 0 0 220px):** `<figure>` with portrait `assets/portrait.jpg`,
      `border: 1px solid --hairline`, `border-radius: 5px`, default `filter: saturate(0.82) contrast(1.02)`,
      **on hover → `filter: none`** (transition `0.45s`). Caption (mono, 11px, `--ink-mute`,
      centered): `Alexandria, BR → Somerville, MA`.
    - **Responsive:** at `≤620px` the hero becomes `flex-direction: column-reverse` (photo on top,
      centered, width 210px).
  - **Facts list** (`.kv`, `margin-top: 2rem`): two-column grid `140px 1fr`, mono 13px. Rows:
    education, gpa, from, based in, email (mailto link), github (link), linkedin (link), résumé
    (download link). `dt` = `--ink-mute`, `dd` = `--ink`.
  - **`## elsewhere on this site`** (`.sec` header): a `.term` list with two `button.navlink` items:
    "About — experience, education & honors" and "Projects — four things I built from scratch".
  - **Footer.**

### 2. About (`/about`)
- **Purpose:** CS-relevant résumé only (no personal narrative).
- **Sections, in order:** education (+ "relevant coursework" chips), experience — engineering,
  experience — teaching, skills, honors & awards.
- Each entry is a `.block` (top hairline divider) with a `.block-head` (title left, `.block-when`
  date right), a `.block-sub` (mono, `--coral`), and body copy / bullet `ul.term` / `.chips`.
- Pulls from `DATA.education`, `DATA.coursework`, `DATA.engineering`, `DATA.teaching`, `DATA.skills`,
  `DATA.awards`. (Note: `DATA.community` and `DATA.spokenLanguages` exist in the data but are
  intentionally **not** rendered — kept for optional future use.)

### 3. Projects (`/projects`)
- **Purpose:** Four from-scratch systems projects.
- **Layout:** intro `.lead.soft`, then `ul.plist` (each `<li>` a top-hairline card).
- **Each card:**
  - `.block-head`: title row = mono index (`01`–`04`, `--ink-mute`) + project title + **status badge**;
    `.block-when` year on the right.
  - **Status badge** (`.status`): pill, `border: 1px solid currentColor`, `border-radius: 999px`, mono
    11px, with a 6px `currentColor` dot via `::before`. Three variants:
    - `.status.completed` → `--mint`
    - `.status.in-progress` → `--coral`  (label renders `in progress`, hyphen→space)
    - `.status.planned` → `--ink-mute`
  - `.block-sub` kicker (mono, `--coral`), blurb + detail paragraphs.
  - **Optional metric line** (`→ {metric}`, mono, `--mint`) — only rendered when `metric` is non-empty.
  - `.chips` tech stack.
  - **Repo link** (`.repo-link`) — only rendered when `status === "completed"` **and** `repo` is set:
    `→ {repo without protocol}`, opens in new tab. Hover → `--mint`.

## Interactions & Behavior
- **Routing:** clicking nav / in-text `navlink` buttons changes the route; scroll resets to top on
  every route change.
- **Terminal overlay** (`reference/terminal.jsx`): global keydown on `` ` `` / `~` toggles a full-screen
  CLI (`#0a1018` bg, `#c8ffb8` green text, mono). Commands: `help`, `ls`, `cd <page>`, `whoami`,
  `cat <now|skills|awards|resume.pdf>`, `projects`, `open <github|linkedin|email>`, `tree`, `fortune`,
  `date`, `clear`, `exit`. Up/Down = command history; `Esc` or `~` closes; `Ctrl+L` clears.
  `body.terminal-on` locks page scroll. Blinking caret animation.
- **Tweaks panel** (`reference/tweaks-panel.jsx` + wiring in `app.jsx`): floating panel to switch
  **paper tone** (midnight / ocean / noir / cream) and **accent** (coral / amber / mint / sky / lilac),
  plus an "open terminal" button. It writes CSS custom properties on `:root`. **This is an authoring/demo
  convenience** — for production you may keep it as a fun feature or drop it and ship a single fixed
  theme (midnight + coral). Your call; document whichever you choose.
- **Photo hover:** desaturated → full color (see Home).
- **Link hovers:** body links and nav items transition to `--coral`; footer/repo/terminal-y links go `--mint`.

## State Management
- `page` — current route (prototype: parsed from `location.hash`; real app: router).
- `termOpen` — boolean for the terminal overlay.
- Terminal-local: `history`, `input`, `cmdHistory`, `histIdx`.
- Tweaks: `{ paperTone, accent }`, persisted (prototype uses a host bridge; in production use
  `localStorage` or drop persistence).
- No data fetching — all content is static from the data module.

## Design Tokens
All defined in `reference/index.html` `:root` (default **midnight** theme):
- **Colors**
  - `--paper` `#0c1a2e` · `--paper-2` `#14253e` · `--paper-rgb` `12, 26, 46`
  - `--ink` `#c8ede0` · `--ink-soft` `#8fb9ab` · `--ink-mute` `#5d8275`
  - `--mint` `oklch(82% 0.13 165)` · `--coral` `oklch(76% 0.14 32)` · `--electric` `oklch(82% 0.22 150)`
  - `--hairline` `rgba(200, 237, 224, 0.13)` · `--card-bg` `rgba(200, 237, 224, 0.035)`
- **Alternate paper tones** (from `app.jsx` `PAPER_TONES`): ocean `#0a1f33`, noir `#0a1118`,
  cream `#f3ede1` (cream flips ink to dark `#1a1814`). Full sets in `reference/app.jsx`.
- **Alternate accents** (`ACCENT_OPTIONS`): amber `oklch(82% 0.14 75)`, mint `oklch(82% 0.13 165)`,
  sky `oklch(80% 0.11 230)`, lilac `oklch(78% 0.12 305)`.
- **Typography**
  - Body: **Geist** (300–700), 15px base, line-height 1.55.
  - Mono: **JetBrains Mono** (400/500/700) — nav, labels (`.h1`, `.sec`), `.kv`, `.chip`,
    `.block-when`, `.block-sub`, status badge, footer, terminal.
  - `.lead` 17px / 1.6. `.block-title` 17px / 500. Section labels 13px, letter-spacing `0.06em`.
- **Spacing / shape:** content `max-width: 780px`; page padding `3rem 0`; chip radius `3px`;
  status pill radius `999px`; hairline dividers `1px solid --hairline`.
- **Fonts loaded via Google Fonts** (`Geist`, `JetBrains Mono`) — see `<link>` in `index.html`.

## Assets
- `reference/assets/portrait.jpg` — color headshot (1100×1375, cropped 4:5). Used on Home.
- `reference/assets/portrait-ink.png` — duotone ink-on-cream version of the same photo (alternate /
  optional; not currently used after the design pivot).
- `reference/Resume - Moizes Almeida.pdf` — linked from the Home facts list (`download`).
- Fonts: Geist + JetBrains Mono (Google Fonts). No icon library; the `›_`, `→`, `~/`, `##` marks are
  plain text characters.

## Files (in `reference/`)
- `index.html` — document shell: font links, **all CSS** (`:root` tokens, layout, nav, blocks, chips,
  kv, hero, status badge, repo link, terminal, responsive). Best single source for styling.
- `app.jsx` — app shell: routing, nav (centered, no name), terminal toggle hotkey, theme tokens
  (`PAPER_TONES` / `ACCENT_OPTIONS`), Tweaks panel wiring.
- `pages.jsx` — `HomePage`, `AboutPage`, `ProjectsPage`, `FooterBar`.
- `data.jsx` — **the content**: name, contact, education, engineering/teaching/community experience,
  projects (with `status` + `repo` fields), skills, awards, coursework, languages.
- `terminal.jsx` — the CLI overlay + commands.
- `tweaks-panel.jsx` — the live-theming panel (optional in production).

## Implementation Notes
- Recreate the **data-driven** structure: port `data.jsx` → a typed `data.ts`, then map over it exactly
  as the prototype does. Don't hardcode résumé content into JSX.
- The `metric` field is currently empty for all projects and its line is conditionally hidden — keep
  the guard so empty metrics render nothing.
- `repo` URLs are currently empty; wire the link so it appears automatically once a real URL is added
  to a completed project.
- Keep the `~`-to-open terminal and the centered nav — they're the personality of the site.
- Respect `prefers-reduced-motion` for the blinking caret / any added transitions.
