# NEØNGRID Arcade

A single-file, neon cyber-arcade website. Eight fully-playable browser games, no build step, no dependencies to run.

## Games

| Game | Type | Controls |
|------|------|----------|
| Neon Snake | Arcade | WASD / Arrows / swipe |
| 2048 | Puzzle | Arrows / swipe |
| Brick Blaster | Arcade | Mouse / drag / ← → |
| Jet Flap | Arcade | Space / click / tap |
| Memory Grid | Puzzle | Click |
| Grid Duel (Tic-Tac-Toe vs unbeatable AI) | Strategy | Click |
| Neon Pong (vs CPU) | Arcade | Mouse / drag / ↑ ↓ |
| Mole Rush | Arcade | Click / tap |

High scores are saved per-device in `localStorage`. A dark (default) and light theme are both included, toggled from the navbar and persisted.

## Structure

```
index.html   Entire site — HTML + inline CSS + inline JS. Google Fonts (Orbitron, Space Grotesk) via CDN.
serve.mjs    Zero-dependency Node static dev server.
```

No frameworks, no trackers. Every game is hand-written vanilla JavaScript (canvas + DOM).

## Running locally

Open `index.html` directly in a browser, or run a local server:

```bash
node serve.mjs      # http://localhost:3000
```

## Deploying

Any static host works (Netlify, GitHub Pages, Vercel, etc.) — point it at the repo root; no build command needed.

---

_The previous portfolio site is preserved as `index.portfolio.bak-20260807.html`._
