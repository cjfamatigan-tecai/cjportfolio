# CJ Famatigan Portfolio — Documentation

Single-file portfolio site (`index.html`) for Christian Jay Famatigan, Threat Intelligence & Technical Support Specialist. Tailwind CDN + hand-written CSS in a `<style>` block, no build step.

## Table of Contents
1. [Stack & File Layout](#stack--file-layout)
2. [Theming System](#theming-system)
3. [Sections](#sections)
   - [Navbar](#navbar)
   - [Hero](#hero)
   - [About](#about)
   - [Services](#services)
   - [Projects](#projects)
   - [Tools](#tools)
   - [Skills](#skills)
   - [Experience](#experience)
   - [Education](#education)
   - [Mini Game](#mini-game)
   - [Contact](#contact)
   - [Email Modal](#email-modal)
   - [Local Date & Time](#local-date--time)
   - [Footer](#footer)
4. [Interactive Behaviors (JS)](#interactive-behaviors-js)
5. [Known Limitations](#known-limitations)

## Stack & File Layout
- `index.html` — everything (markup, CSS, JS) in one file.
- `brand_assets/UpdatedCJ.png` — hero portrait, referenced via relative path.
- `serve.mjs` — zero-dependency Node static file server for local preview (`node serve.mjs`, defaults to port 3000; override with `PORT=xxxx`).
- Fonts: Google Fonts "Plus Jakarta Sans" (all weights used).
- Styling: Tailwind CSS via CDN for layout/utility classes, combined with custom CSS classes (defined in the `<style>` block) for anything bespoke — cards, buttons, nav, badges, the dashboard mockup, etc.

## Theming System
The page supports light/dark mode via `data-theme="dark"` (default, set on `<html>`) and `data-theme="light"` (toggled by the moon/sun button in the navbar). All colors are defined as CSS custom properties in `:root` (dark values) and re-declared under `[data-theme="light"]` (light values) — e.g. `--hero-bg`, `--svc-card-bg`, `--dk-text`, `--lt-muted`, etc. Do not hardcode section colors; add to both blocks when introducing a new themed color.

Two accent colors drive every gradient/glow across the site:
- `--accent-1: #7C4DFF` (purple)
- `--accent-2: #E4449C` (pink)
- `--accent-grad`: 135deg gradient between them, used for CTAs, the hero name highlight, icons, chart bars, etc.
- `--accent-glow-1` / `--accent-glow-2`: translucent versions used for ambient section glows and card shadows.

The theme preference is toggled client-side (see [Interactive Behaviors](#interactive-behaviors-js)); there's no `prefers-color-scheme` fallback — it always boots in dark mode.

## Sections

### Navbar
Sticky, floating glass pill (`.nav-capsule`) with: monogram/name, nav links (Home, Services, Projects, Experience, Skills, Play, Contact), a live San Pedro, Laguna clock, a Google Translate language switcher, a light/dark theme toggle, and a "Work with Me" CTA. Collapses to a hamburger + slide-down panel below `md`.

The desktop nav capsule wrapper is `max-w-6xl` (not `max-w-5xl`) — it was widened when the "Projects" link was added because the extra link pushed the row past its old width, causing "CJ Famatigan" and "Play ✦" to wrap onto two lines. `.monogram` and `.nav-link` also carry `white-space: nowrap` for the same reason. Don't shrink this container or remove those rules without re-checking the nav fits at `md`/`lg` widths.

### Hero
`id="hero"`. Full-bleed dark section with an animated shooting-stars `<canvas>` background (hidden in light mode) and two ambient radial-gradient glows. Headline "Building the **Future**." (gradient-highlighted last word), a bold role eyebrow line ("Threat Intelligence & Technical Support Specialist"), a **two-paragraph first-person intro** (paragraph 1 = what he does / who he protects, paragraph 2 = a "building something new almost every day" beat), three CTAs (WhatsApp, LinkedIn, Email), and a circular rotating-ring photo (`brand_assets/UpdatedCJ.png`) with a "3+ yrs of experience" badge. Below the fold: a 4-cell stats bar (Years Exp / Companies / Core Skills / Tools Used).

### About
`id="about"`. Light section — bio paragraph plus a checklist grid (`.check-item`) of quick facts/traits.

### Services
`id="services"`. Dark, glow section. A 3-column bento grid of `.svc-card` tiles (one `featured` double-width card, six standard) describing the seven service offerings (Threat Intelligence & Research, Malware & Reverse-Engineering Analysis, Fraud & Social-Engineering Defense, Account & Network Security Support, Customer & Technical Support, Incident Documentation & Reporting, Software Engineering).

### Projects
`id="projects"`. Dark, glow section between Services and Tools (also linked in the navbar, desktop + mobile), matching Services' background/typography tokens. Header: a "Projects" eyebrow, an "Things I've built" heading, and a "GHL & Web App Projects" category chip. Presented as a **one-at-a-time carousel**, not a vertical stack (full-height cards made the section too much scrolling).

**Data-driven — one reusable card, no per-project HTML.** Unlike the rest of the site, this section renders a *single* `.proj-card` shell and swaps its contents on the fly from a JS `projects` array (defined near the bottom of `index.html`, just above the carousel IIFE). The array is the source of truth; there is no duplicated markup per project. Each real entry is a plain object:

```js
{
  title:    'Flux Workspace',
  desc:     'An all-in-one workspace platform I designed and built myself, deployed live on Render. ...',
  stat1n:   'Secure', stat1l: 'Workspace Access',   // two stat chips: number/label pairs
  stat2n:   'Live',   stat2l: 'Deployed on Render',
  img:      'brand_assets/FluxWorkspace.png',        // card media image
  url:      'https://flux-rhwx.onrender.com/',       // CTA target
  linkText: 'Visit live workspace',                  // CTA label
}
```

The final entry is the permanent closing slide and uses `comingSoon: true` (with just `title`, `desc`, `url: '#contact'`, `linkText`) instead of stats/img — see below.

**Current entries, in order:**
1. **Aurora Retail Store Dashboard** — secure account & order portal, live on Vercel. Image `brand_assets/AuroraShopLogo.png`, CTA "Visit live dashboard" → `https://cjfamatigan-dashboard.vercel.app`. Stats: `Secure · Account & Order Access`, `Live · Deployed on Vercel`.
2. **NEØNGRID Arcade** — browser cyber-arcade packing **9** neon games, live on Vercel. Image `brand_assets/NeongridArcade.png`, CTA "Play the arcade" → `https://cjfamatigan-minigame.vercel.app/`. Stats: `9 · Neon Games`, `Live · Deployed on Vercel`.
3. **Flux Workspace** — all-in-one workspace (tasks, calendar, analytics, documents in one secure workspace), live on Render. Image `brand_assets/FluxWorkspace.png` (a screenshot of the live sign-in page), CTA "Visit live workspace" → `https://flux-rhwx.onrender.com/`. Stats: `Secure · Workspace Access`, `Live · Deployed on Render`.
4. **More Projects Coming Soon** — `comingSoon: true`, always kept last; CTA "Have a project in mind? Let's talk" → `#contact`.

**To add a project:** append one object to the `projects` array **before** the `comingSoon` entry — nothing else to touch. Store its card image in `brand_assets/`. The dots, counter, peek labels, and wraparound all derive from `projects.length` automatically, so there's no HTML to duplicate and no JS to edit. Keep the `comingSoon` entry last.

**Markup (the shared shell), inside `#projects`:**
- `.proj-stage` (`max-width:740px`) holds two side `.proj-peek` buttons (`#proj-peek-prev` / `#proj-peek-next`) whose labels (`#proj-peek-prev-label` / `#proj-peek-next-label`) show the *adjacent* project titles, plus the `.proj-card` itself.
- `.proj-card` splits into a left `.proj-card-info` — `#proj-title`, `#proj-desc`, a `#proj-link` CTA wrapping `#proj-link-label`, and a `.proj-stats` block of two `.proj-stat` cells (`#proj-stat1-num`/`#proj-stat1-lbl`, `#proj-stat2-num`/`#proj-stat2-lbl`) — and a right `.proj-card-media` (`#proj-img`, plus a `.proj-coming-soon` overlay: a chevron orb and three animated dots, revealed only for the coming-soon slide).
- Below the stage, `.proj-controls` holds a prev arrow (`#proj-prev`), the generated `#proj-dots`, a `#proj-counter` (e.g. "3 / 4"), and a next arrow (`#proj-next`).

**Carousel JS** (bottom inline `<script>`, its own IIFE after the theme-toggle IIFE):
- On load it builds one `.proj-dot` button per entry from `projects.map(...)` into `#proj-dots`, then calls `fill(index)`.
- `fill(i)` writes every field of `projects[i]` into the shared DOM nodes: title/desc, the two stat cells, the image (`img.src = p.img`), and the CTA (`#proj-link` href + `#proj-link-label`). For a `comingSoon` entry it hides `.proj-stats`, adds `is-coming-soon` to the media (showing the orb overlay), and animates the description's trailing dots. External `http(s)` URLs get `target="_blank"` + `rel="noopener"`; in-page `#…` links don't. It also sets the two peek labels to the prev/next titles, marks the active dot, and sets the counter to `(i + 1) + ' / ' + projects.length`.
- `goTo(i)` wraps with `(i + projects.length) % projects.length` (next past the last wraps to the first, and vice-versa), adds a short `proj-fade` to the stage + image, then after 180ms swaps `index`, re-fills, and removes the fade. It's bound to both arrows, both peek buttons, and dot clicks (read via each dot's `data-index`).
- **Everything scales with `projects.length`** — add or remove an entry and the dots, counter, peeks, and wraparound all adjust with no further changes.

### Tools
`id="tools"`. Light section with two infinite auto-scrolling marquee carousels (opposite directions) of `.tool-pill` chips listing software/platforms used daily.

### Skills
`id="skills"`. Light section, bordered top. Grid of capability copy plus `.skill-tag` pills.

### Experience
`id="experience"`. Dark, glow section. Timeline (`.exp-timeline`) of `.exp-card` entries per role, each with an avatar, title/company/dates, and bullet points.

### Education
`id="education"`. Light section, bordered top. Single `.edu-card` — BS in Information Technology, San Pedro College of Business Administration.

### Mini Game
`id="game"`. Light section, bordered top. Canvas-based endless-runner mini game ("Take a Break") with a persisted high score.

### Contact
`id="contact"`. Always-dark, glow section. Heading, a `.contact-hero-card` with three `.contact-tile` links (Email, WhatsApp, LinkedIn) plus location/local-time/status meta row. The meta row's **Local Date & Time** field is a live realtime readout — see [Local Date & Time](#local-date--time). The Email tile (and every other `mailto:` link on the site) opens the [Email Modal](#email-modal) rather than firing `mailto:` directly.

### Email Modal
A single site-wide dialog (`#emailModal`, `.email-modal-overlay` / `.email-modal`) rendered just before `</body>`, styled to match the site (glass card, Plus Jakarta Sans, `--accent-grad`). It opens when **any** `mailto:` link is clicked (hero "Email Me", Contact tile, footer icon) and offers three explicit choices so the email flow works predictably on every device: **Compose in Gmail** (gradient primary → Gmail web compose in a new tab), **Open Mail App** (`mailto:` → native client, so phones still get the "open Gmail app" prompt), and **Copy Address** (clipboard, with a "Copied!" confirmation). Closes on the X, backdrop click, or Escape; locks body scroll while open; the `mailto:` hrefs remain in the HTML as the no-JS fallback. Replaced an earlier "device-adaptive redirect" script that rewrote desktop `mailto:` links to Gmail — the modal supersedes it. To change the prefilled subject, edit `SUBJECT` in the modal IIFE.

### Local Date & Time
The Contact card's meta-row field labelled **Local Date & Time** (`#dateStrip`) is a live realtime readout, built on the **same `timeZone: 'Asia/Manila'`** basis as the navbar clock so the two never disagree. It reads "Weekday, Month D, YYYY · h:mm:ss AM/PM" (e.g. "Friday, August 14, 2026 · 5:54:20 AM"), rebuilt every second from `Intl.DateTimeFormat(...).formatToParts`, with inline `font-variant-numeric: tabular-nums` so the ticking seconds don't shift the meta row's width. Populated by an IIFE right after the live-clock script. Note it does **not** carry the `.live-clock` class — that class is now navbar-only (time-only); this field is fed separately so it can show the full date + time. (This started as a standalone month-grid calendar, then a pill "date strip"; both were replaced per preference by folding the full date + time into this meta field.)

### Footer
Site-wide footer with brand column, nav shortcuts, and social icon buttons (`.footer-icon-btn`).

## Interactive Behaviors (JS)
All inline `<script>` tags at the bottom of the file:
- Theme toggle (dark/light), persisted and applied via `data-theme` on `<html>`.
- Live clock for San Pedro, Laguna, updated every second — the `.live-clock` class (now navbar-only) shows time. The Contact card's **Local Date & Time** field shows the full date + time via a separate IIFE (see [Local Date & Time](#local-date--time)).
- Scroll progress bar (`#scrollProgress`) tied to page scroll position.
- Mobile hamburger menu open/close.
- Google Translate widget wired to the custom `.translate-btn` / `.translate-panel` language picker (bypasses Google's default UI chrome via CSS).
- Shooting-stars canvas animation in the hero (dark mode only).
- Projects carousel (`projects` array + `fill`/`goTo`) — see [Projects](#projects).
- Mini-game canvas logic (jump mechanic, obstacle spawning, collision, high-score persistence).
- **Email modal** — every `mailto:` link opens the [Email Modal](#email-modal) (Compose in Gmail / Open Mail App / Copy Address) instead of firing `mailto:` directly. Open/close, focus return, body-scroll lock, and clipboard-copy live in an IIFE just before `</body>`.
- **Local Date & Time** — the [Local Date & Time](#local-date--time) IIFE (right after the clock) writes a per-second Asia/Manila date + time line into the Contact card's `#dateStrip` field.

## Writing Style Note
Per feedback, Projects copy (the `desc` fields in the `projects` array) avoids em dashes, colons, and semicolons — use periods, commas, or restructured sentences instead (e.g. "matters. Is this workflow working right now?" instead of "matters — is this workflow working right now?"). Mid-dot separators (`·`, e.g. "Secure · Workspace Access") are fine — they weren't part of that feedback and are used as a distinct visual separator throughout the whole site. Keep this in mind when writing any new project `desc` — don't reintroduce dashes/colons/semicolons.

## Fixed Issues Worth Remembering
> **Note:** The three fixes below date from the earlier static-mockup version of the Projects section (hand-built `.proj-copy` / `.pd-*` / `.art-*` / `.lp-*` / `.ldg-*` card markup for fictional concept products — FlowPilot, The Sideline, Nova, a Game Collection, a Ledger tool). That whole approach has since been replaced by the data-driven `projects`-array carousel documented above, so those classes no longer exist in the file. The fixes are kept here as historical record and for the general lessons (theme-aware tokens, don't reuse `--svc-desc` for long copy).

- **Projects paragraph contrast:** the old `.proj-copy` cards used `color:var(--svc-desc)` for long paragraphs, copied from the Services section's short one-line blurbs. `--svc-desc` resolves to `#4A4A44` in dark mode — a very low-contrast dark gray meant for de-emphasized micro-text — making paragraphs nearly unreadable. Fixed by switching to `color:var(--dk-muted)`, the readable muted-gray token used for body copy elsewhere (e.g. the hero intro). **Lesson:** don't use `--svc-desc` for any long-form paragraph text; use `--dk-muted`.
- **Projects copy padding:** the old `.proj-copy` had asymmetric horizontal padding (`padding: 36px 44px 36px 8px`) that assumed copy always sat on the right of a mockup; cards with copy on the *left* ended up with text flush against the outer card edge. Fixed to symmetric `padding: 36px 40px` (desktop) / `8px 28px 32px` (mobile). **Lesson:** for a per-card asymmetric gutter, use a per-card override, not the shared rule.
- **Projects skill-tag contrast:** `.skill-tag` (`--skill-bord`/`--skill-text`) was designed only for the Skills section, which always renders on a light background, so its dark text was never made theme-aware. Reusing it inside dark-background Projects cards made the text nearly invisible. Fixed with a scoped override, `.proj-copy .skill-tag { border-color: var(--avail-bord); color: var(--dk-muted); }`. **Lesson:** watch for tokens that were only ever designed against one background when reusing a component in a themed section.

## Known Limitations
| Item | Status |
|---|---|
| Project card images | Live from `brand_assets/` (logos + a screenshot). If a `projects` entry's `img` path is missing from disk, the card shows a broken image — add the file before shipping the entry. |
| Mini game high score | Persisted client-side only (not synced across devices). |
| Google Translate | Third-party widget; translation quality/behavior outside this codebase's control. |

---
Last updated: 2026-08-14 (latest) — Two small Contact/footer tweaks. (1) **Footer bottom-bar text** changed from "Designed and built in the Philippines 🇵🇭" to "Working with direction, exceeding your expectation". (2) **Merged the two realtime displays:** removed the standalone date-strip pill and folded its full date + time into the Contact card's meta row, relabelled **Local Date & Time** (`#dateStrip`). The navbar keeps its own time-only `.live-clock`; the meta field is now driven by the date IIFE (not `.live-clock`) and uses `tabular-nums` so the ticking seconds don't jitter the row. Removed the unused `.date-strip*` CSS. Renamed the doc section Live Date Strip → [Local Date & Time](#local-date--time) and updated the ToC, Contact section, and Interactive Behaviors. Verified headlessly (meta shows the real Manila date + ticking time; navbar clock still time-only; footer text updated).

Last updated: 2026-08-14 (later) — Per preference, **replaced the live month calendar with a compact live date strip** (`.date-strip`). Removed all `.cal-*` CSS/markup/JS and added a centered glass pill with a pulsing accent dot and a per-second Asia/Manila line ("Friday, August 14, 2026 · 5:43:03 AM", tabular-nums). Same timezone basis as the clock. Verified headlessly (date part matches the actual Manila date; time ticks). Updated the [Live Date Strip](#live-date-strip) section, ToC, and Interactive Behaviors accordingly.

Last updated: 2026-08-14 — Two Contact-area features. (1) **Email modal:** every `mailto:` link (hero "Email Me", Contact tile, footer icon) now opens a site-styled dialog offering **Compose in Gmail** / **Open Mail App** / **Copy Address**, replacing the previous device-adaptive redirect script — this makes the email flow predictable on desktop (no more Google account-chooser dead-end) while phones still reach the Gmail app via the Mail-App option. Documented as a new [Email Modal](#email-modal) section. (2) **Live calendar:** a realtime mini month calendar (`.cal-card`) below the Contact card, on the same Asia/Manila basis as the clock, with today highlighted and a per-second date line — new [Live Calendar](#live-calendar) section. Both verified headlessly (modal open/copy/Escape; calendar grid cross-checked against the actual Manila date — leading blanks, day count, and today highlight all correct). Added both to the ToC and Interactive Behaviors.

Last updated: 2026-08-13 (later) — Made the **email buttons device-adaptive** to fix a confusing desktop experience. Plain `mailto:` on desktop Chrome was handing off to a misconfigured mail handler (landing users on the Google account chooser, then google.com, instead of composing). Added an IIFE before `</body>` that keeps `mailto:` on touch devices (phones still get the native "open Gmail app" prompt) but, on desktop (`matchMedia('(hover: hover) and (pointer: fine)')`), rewrites all three email links (hero "Email Me", Contact tile, footer icon) to a Gmail compose URL opened in a new tab. Documented under Interactive Behaviors. No visual/layout change.

Last updated: 2026-08-13 — Rewrote the **Hero** intro copy from a single formal paragraph ("Vigilant and detail-driven, I specialize in...") into a warmer, two-paragraph first-person voice: paragraph 1 covers what CJ does (hunting malware/fraud/social-engineering threats, turning it into defenses and plain-English answers), paragraph 2 leans into the "building something new almost every day, from security tooling to full web apps" energy. The bold "Threat Intelligence & Technical Support Specialist" eyebrow line above it is unchanged; the first paragraph now uses `mb-4` (was the single paragraph's `mb-10`) with the second paragraph keeping `mb-10`. No layout/structure change beyond splitting one `<p>` into two.

Last updated: 2026-08-12 (later) — Rewrote the **Projects** section of this doc to match the live code: it is a data-driven `projects`-array carousel (Aurora Retail Store Dashboard, NEØNGRID Arcade, Flux Workspace, then the Coming Soon slide), not the old static per-project mockups. Documented the array schema, the shared `.proj-card` markup and its IDs, the `fill`/`goTo` carousel JS, and the "append before the `comingSoon` entry" workflow. Updated Known Limitations (removed the stale "4 of 5 fictional mockups" and Sports-Article-SVG rows; the projects are now real, live, linked builds) and prefaced Fixed Issues Worth Remembering as historical (its `.proj-copy`/`.pd-*` classes no longer exist).

Last updated: 2026-08-12 — Added the **Flux Workspace** project card (live at `https://flux-rhwx.onrender.com/`, stats `Secure · Workspace Access` and `Live · Deployed on Render`, image `brand_assets/FluxWorkspace.png` — a screenshot of the live sign-in page) by appending to the JS `projects` array before the Coming Soon entry; changed the NEØNGRID Arcade stat from 8 to 9 Neon Games (and "eight" → "nine" in its description).

Last updated: 2026-08-03 — Fixed asymmetric `.proj-copy` padding that left text flush against the outer card edge on the two cards with copy on the left (Sports Article Page, Ledger Practice Tool); rewrote all Projects section copy to remove every em dash, colon, and semicolon (titles, paragraphs, and mockup labels across all five cards), per feedback; removed the floating Resume/CV CTA entirely per feedback: the HTML (buttons + both modals), CSS, JS, and the `resume.pdf`/`cv.pdf` files themselves are all gone. (It briefly existed as a warning-prompt → toolbar-less PDF viewer, then a passcode-gated version with a blurred fake-document preview, before being removed outright — `serve.mjs` still has the `.pdf` MIME type added along the way, which is harmless to leave since it's a generically correct entry for any future static file of that type.) Added the Ledger Practice Tool (accounting-students concept project) as a fifth Projects card, with an entirely new spreadsheet-style mockup treatment distinct from the other four; added the Game Collection (real 2019 solo games: Whack-a-Rat, Puzzle, Racing) as a fourth Projects card, badged and written as real personal work rather than an invented concept; added Nova (science learning platform concept project) as a third card; added The Sideline (sports article page concept project) as a second card; fixed a navbar wrap bug; added the Projects section (FlowPilot AI Automation Dashboard concept project) and synced `index.html` with the live Netlify deployment.
