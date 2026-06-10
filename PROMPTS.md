# Prompts for Claude Code

Paste these into Claude Code **in order**, from inside an empty project folder that also
contains this `design_handoff_personal_website/` directory (so Claude can read the reference
files). Wait for each step to finish before sending the next. Adjust anything in **[brackets]**.

---

## Prompt 0 — Orientation (always send first)

```
Read design_handoff_personal_website/README.md and every file in
design_handoff_personal_website/reference/. These are a HIGH-FIDELITY design reference for my
personal website, written as an in-browser-Babel React prototype. Do NOT copy them verbatim or
ship Babel-in-browser. Summarize back to me: the three routes, the design tokens, the data
model, and the two signature features (the ~ terminal overlay and the tweaks panel). Then wait —
don't write code yet.
```

---

## Prompt 1 — Scaffold the real project

```
Scaffold a production setup with Vite + React + TypeScript. Add:
- A single typed data module src/data.ts ported from reference/data.jsx (keep every field,
  including projects' status and repo).
- A global stylesheet that ports ALL the CSS and :root design tokens from reference/index.html
  (Geist + JetBrains Mono via Google Fonts, the midnight theme as default).
- React Router with routes "/", "/about", "/projects" (replace the prototype's hash routing).
- Reset scroll-to-top on route change.
Set up the folder structure and the centered top nav (home · about · projects · ›_ term, no
name link). Don't build the page bodies yet — just the shell, nav, routing, and tokens.
```

---

## Prompt 2 — Home page

```
Build the Home page to match reference/pages.jsx HomePage exactly:
- The ~/home label, the two-paragraph hero (.lead + .lead.soft) on the left and the portrait
  figure on the right (assets/portrait.jpg, desaturated by default, full color on hover,
  "Alexandria, BR → Somerville, MA" caption).
- Responsive: hero stacks (photo on top) under 620px.
- The .kv facts grid (education, gpa, from, based in, email, github, linkedin, résumé).
- The "## elsewhere on this site" links to About and Projects.
Copy the portrait and résumé PDF from design_handoff_personal_website/reference/assets and
reference/ into the app's public/assets folder. Pull all text from src/data.ts.
```

---

## Prompt 3 — About + Projects pages

```
Build the About and Projects pages from reference/pages.jsx:
- About: education (+ relevant-coursework chips), experience — engineering, experience —
  teaching, skills, honors & awards. Render from src/data.ts. Do NOT render community or
  spoken-languages (keep them in the data, just unused).
- Projects: the .plist cards with the index number, title, status badge
  (completed=mint, in-progress=coral, planned=ink-mute), year, kicker, blurb, detail,
  the conditional → metric line (hidden when empty), tech-stack chips, and the repo link that
  only appears when status is "completed" AND a repo URL exists.
Match the .block / .block-head / .block-sub / .chips styling from reference/index.html.
```

---

## Prompt 4 — Terminal overlay

```
Recreate the terminal overlay from reference/terminal.jsx as a React component. Pressing ` or ~
anywhere toggles a full-screen CLI (#0a1018 bg, #c8ffb8 text, JetBrains Mono, blinking caret,
body scroll locked while open). Implement all commands: help, ls, cd <page>, whoami,
cat <now|skills|awards|resume.pdf>, projects, open <github|linkedin|email>, tree, fortune, date,
clear, exit. Up/Down = command history, Esc/~ closes, Ctrl+L clears. Make cd navigate via the
router. Respect prefers-reduced-motion for the caret.
```

---

## Prompt 5 — Theme / tweaks (pick ONE)

**Option A — keep the live theme switcher:**
```
Port the tweaks panel from reference/tweaks-panel.jsx + app.jsx: a small floating panel that
switches paper tone (midnight/ocean/noir/cream) and accent (coral/amber/mint/sky/lilac) by
setting CSS custom properties on :root, persisted to localStorage. Default = midnight + coral.
```

**Option B — ship one fixed theme (simpler):**
```
Skip the tweaks panel. Ship the single midnight + coral theme only. Remove the PAPER_TONES /
ACCENT_OPTIONS switching machinery but keep all tokens as plain CSS variables.
```

---

## Prompt 6 — Polish & ship

```
Final pass: verify all three routes, the terminal, and (if kept) the theme switcher work.
Check responsive behavior at 375px, 768px, and 1280px. Add sensible <title> and meta tags
(description, Open Graph) for "Moizés Almeida — Computer Scientist". Ensure Lighthouse
accessibility is clean (alt text, focus states, color contrast). Then give me the deploy
steps for [Vercel / Netlify / GitHub Pages].
```

---

## Tips
- If Claude drifts from the design, say: *"Re-read reference/index.html and match the exact
  tokens and class styles."*
- To fill in real data later: *"In src/data.ts set filecopy's repo to https://github.com/...
  and mark RPC Framework as in-progress."*
- Keep the data-driven pattern — edit `src/data.ts`, never hardcode résumé text into components.
