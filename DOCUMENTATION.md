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
`id="hero"`. Full-bleed dark section with an animated shooting-stars `<canvas>` background (hidden in light mode) and two ambient radial-gradient glows. Headline "Building the **Future**." (gradient-highlighted last word), role line, intro paragraph, three CTAs (WhatsApp, LinkedIn, Email), and a circular rotating-ring photo (`brand_assets/UpdatedCJ.png`) with a "3+ yrs of experience" badge. Below the fold: a 4-cell stats bar (Years Exp / Companies / Core Skills / Tools Used).

### About
`id="about"`. Light section — bio paragraph plus a checklist grid (`.check-item`) of quick facts/traits.

### Services
`id="services"`. Dark, glow section. A 3-column bento grid of `.svc-card` tiles (one `featured` double-width card, six standard) describing the seven service offerings (Threat Intelligence & Research, Malware & Reverse-Engineering Analysis, Fraud & Social-Engineering Defense, Account & Network Security Support, Customer & Technical Support, Incident Documentation & Reporting, Software Engineering).

### Projects
`id="projects"`. **New section**, added between Services and Tools; also added to the navbar (desktop + mobile). Dark, glow section matching Services' background/typography tokens.

Holds five real project showcase cards (`.svc-card.featured.proj-showcase`) plus one closing "Coming Soon" slide (six `.proj-slide` total), each a two-column layout except the closing slide, presented as a **one-at-a-time carousel** rather than a long vertical stack (changed from stacked to carousel per feedback — full-height cards made the section too much scrolling).

**To add another real project:** duplicate one of the five `.proj-showcase` blocks inside `#projects`, give it `class="proj-showcase proj-slide"` (no `active`), and **insert it before the "Coming Soon" slide, never after** — that slide must always stay last. `data-index` is a human-readable convenience only; the JS does not read it, so getting the number "wrong" breaks nothing, but keep it sequential for anyone reading the source.

**Carousel mechanics:**
- Each card carries `proj-slide` (plus `data-index`, decorative only, see above); the first one also has `active`. `.proj-slide { display:none; }` / `.proj-slide.active { display:block; }` (with a small fade+slide-in keyframe) controls which one shows.
- Below the last slide, `.proj-nav` holds two circular `.proj-nav-btn` buttons (`#projPrev`/`#projNext`, chevron-left/chevron-right SVG icons) and a `#projCounter` span ("1 / 6", etc.) — styled as dark circles with white icons per a user-provided reference image, with an accent-gradient hover state added for interactivity/consistency with the rest of the site.
- JS lives in the bottom inline `<script>` block, right after the theme-toggle IIFE, in its own `/* ---- Projects carousel ---- */` IIFE. It reads `document.querySelectorAll('.proj-slide')` fresh, in DOM order, and derives the total from `slides.length` — **the counter and wraparound adjust automatically as slides are added or removed, no JS changes needed.** Tracks a plain `index` variable, toggles `.active` on the right slide, updates the counter text, and wraps around in both directions (next from the last slide goes to the first, prev from the first goes to the last). No animation library or external dependency.

**6. "More projects are on the way..."** (the permanent closing slide, `data-index="5"`): deliberately **not** shaped like a project card, since it isn't one, no mockup, no "Sample Project" badge, no case-study paragraphs. Centered layout (`.more-slide-inner`) with a "Coming Soon" badge (reused `.avail-chip`), a plus icon inside a rotating conic-gradient ring (`.more-icon-ring`, reuses the same `ring-spin` keyframe as the hero photo ring for visual consistency rather than inventing a new motif), a heading and one line of supporting copy ("New projects and more get added here as I finish them...", kept short and simple per feedback), a three-dot bounce animation (`.more-dot`, staggered `animation-delay`) suggesting active work in progress, and a "Get in Touch" button linking to `#contact` so the last slide is a soft conversion point instead of a dead end.

The heading's trailing "..." is itself animated, not static punctuation: each of the three dots is its own `<span class="more-ellipsis-dot">`, fading/lifting in sequence via the `more-ellipsis-fade` keyframe with staggered `animation-delay` (0s/0.2s/0.4s), separate from and in addition to the `.more-dot` bounce row lower in the card.

The first three (FlowPilot, The Sideline, Nova) are badged **"Sample Project"** via a reused `.avail-chip` (originally "Concept Project," changed per feedback) — explicitly fictional design explorations, not real deployed products. The fourth (the Game Collection) is badged **"Personal Project · 2019"** instead, because it represents real games CJ actually built, not an invented concept — see below for how that distinction is handled in the copy.

Every `.pd-url` title-bar label reads the generic **"Sample Project"** rather than a fake domain like `flowpilot.app` — a deliberate fix so the mockups don't read as if they were real, hosted URLs. Beyond the label text, each card's title bar is also styled distinctly (inline-style overrides on the shared `.pd-titlebar`/`.pd-dots`/`.pd-url`, no new CSS classes), matching what the mockup is supposed to represent:
- **FlowPilot:** the default — dark macOS-style browser chrome with traffic-light dots.
- **The Sideline:** the same browser-dot chrome, but recolored light (`#F0EFE8` bar, dark muted text) to match its light article page underneath, like real browser chrome tinting to the page it's showing.
- **Nova:** no browser dots at all — a mobile-app status bar instead (time "9:41", the label "Sample Project", a battery icon), on the accent gradient, since Nova is framed as an app rather than a website. (The center label originally said "Nova" but was changed to "Sample Project" to stay consistent with removing invented brand names from the mockup chrome.)
- **Game Collection:** no browser dots — a warm amber-tinted bar with a folder icon and "My Games — 2019," since it represents archived personal files, not a hosted product.

**1. AI Automation Dashboard** (mockup on the left, copy on the right; internally still referred to as "FlowPilot" in this doc for clarity, but that name no longer appears anywhere in the rendered card — title and copy were stripped of the invented brand name per feedback):
- **`.proj-visual` / `.pd-*` classes:** a hand-built, always-dark mini dashboard mockup styled like a real product screenshot inside a macOS-style browser chrome frame (`.pd-frame`). Static markup (no live data) for a fictional product, **"FlowPilot"**: fake URL bar, a "Live" status pill, a 2×2 stat grid (Active Workflows, Tasks Automated, Time Saved, Success Rate — with delta badges), a 7-day CSS bar chart, and a "Recent Automations" list with status pills (Done / Running / Queued).
- **`.proj-copy`:** title, three case-study paragraphs (what it is, the design problem, the approach — tied back to CJ's threat-intel instincts), and `.skill-tag` pills (AI Agents, Workflow Automation, Dashboard UX, Real-Time Monitoring, API Integrations).

Dashboard mockup CSS lives right after "SERVICE CARDS" in `<style>`, prefixed `.pd-` (`.pd-frame`, `.pd-titlebar`, `.pd-dots`, `.pd-url`, `.pd-body`, `.pd-body-header`, `.pd-live`, `.pd-stats`, `.pd-stat`, `.pd-chart`, `.pd-bars`, `.pd-bar-col`, `.pd-bar`, `.pd-list`, `.pd-row`, `.pd-pill`). Colors are hardcoded hex, not theme variables, since the mockup represents a fixed screenshot of an external product.

**2. Sports Article Page** (copy on the left, mockup on the right on `lg`+; mockup shows first on mobile via `order-*` classes; internally referred to as "The Sideline" in this doc, but that name was likewise removed from the rendered title/copy):
- **`.proj-visual` / `.art-*` classes:** reuses the same `.pd-frame`/`.pd-titlebar` browser chrome, but the inner page (`.art-body`) is styled as a fixed-light news-article screenshot — category tag, headline, byline/avatar, a 16:9 hero graphic, two body paragraphs, and a "Related Stories" list with icon thumbnails. Fictional publication, author, and headline — not real journalism. The hero and thumbnail visuals are original inline SVG illustrations (a basketball/hoop graphic, a clipboard icon, a shield icon) on the site's accent gradient — deliberately not real or stock photography, to avoid using any real person's likeness as a fake "match photo."
- **`.proj-copy`:** title, three paragraphs (the editorial-layout problem, mobile-first reading behavior, the tie-back to CJ's "strip it down to the one thing that matters" design instinct), and `.skill-tag` pills (Editorial Design, Typography, Content Layout, Responsive Design, UI/UX).

Article mockup CSS lives right after the `.pd-*` block, prefixed `.art-` (`.art-body`, `.art-tag`, `.art-headline`, `.art-byline`, `.art-avatar`, `.art-hero`, `.art-text`, `.art-divider`, `.art-related-title`, `.art-related-item`, `.art-related-thumb`).

**3. A Science Learning Platform** (mockup on the left, copy on the right; internally referred to as "Nova" in this doc, but that name was removed from the rendered title/copy, and its status-bar label was changed from "Nova" to "Sample Project" for the same reason):
- **`.proj-visual` / `.lp-*` classes:** reuses `.pd-frame`/`.pd-titlebar` browser chrome; the inner page (`.lp-body`) is a fixed-light edtech-app screenshot for a fictional product, **"Nova"** — subject/module title with a progress bar, a "Continue lesson" call-to-action card, a 2×2 module grid with three states (done / active / locked, each with its own icon + status label), and a gamification stats row (Courses Done, Day Streak, XP).
- **`.proj-copy`:** title, three paragraphs (the retention/motivation problem, the gamification-in-service-of-material design approach, the tie-back to CJ's documentation/incident-report instinct for making complex things clear), and `.skill-tag` pills (Edtech UX, Gamification, Information Architecture, Progress Design, Course Layout).

Learning-platform mockup CSS lives right after the `.art-*` block, prefixed `.lp-` (`.lp-body`, `.lp-eyebrow`, `.lp-title`, `.lp-progress-row`, `.lp-progress-track`, `.lp-progress-fill`, `.lp-continue`, `.lp-continue-icon`, `.lp-section-title`, `.lp-modules`, `.lp-module` (with `.done`/`.active`/`.locked` modifiers), `.lp-stats`, `.lp-stat`).

**4. Whack-a-Rat, Puzzle & Racing — Solo Games by Christian Jay Famatigan** (mockup on the left, copy on the right):
Unlike the first three, **this one represents real games CJ actually built in 2019** (a whack-a-mole-style reflex game, a logic puzzle game, and an arcade racing game), not an invented concept. The card is deliberately handled differently to keep that honest:
- Badge reads **"Personal Project · 2019"**, not "Concept Project."
- The mockup title uses his own name rather than an invented product/brand name (unlike "FlowPilot" or "Nova").
- **`.proj-visual`:** reuses the existing `.pd-frame`/`.pd-body`/`.pd-list`/`.pd-row` classes (no new CSS needed) — a simple "Game Collection" list of the three games with genre labels, plus a small italic caption directly in the mockup: *"Archived projects — original builds are no longer hosted."* The title bar itself is deliberately styled differently from the other three cards: no macOS traffic-light dots and no fake URL, since this isn't meant to look like a live website — instead it's a warm amber-tinted bar with a folder icon and the label "My Games — 2019" (inline-styled overrides on `.pd-titlebar`, not a new CSS class), visually signaling "archived personal files" rather than "hosted product."
- **`.proj-copy`:** three paragraphs describing what was actually built and why (self-taught, no engine/template, what each game required technically), explicitly stating the original links no longer exist and were never permanently hosted, and tying it to the real, working canvas-based Mini Game section elsewhere on this site. Tags: Game Development, Collision Detection, Game Logic, 2D Physics, Self-Taught.

If real links or screenshots for these 2019 games ever turn up, prefer swapping this card to reference them directly over leaving it as a text-only recollection.

**5. A Ledger Practice Tool for Accounting Students** (copy on the left, mockup on the right on `lg`+, mockup shows first on mobile): badged **"Sample Project"**, a fictional concept like cards 1–3.
- **`.proj-visual` / `.ldg-*` classes:** an intentionally new mockup style, not reused from any other card — no browser dots, no phone status bar, no folder icon. Instead it's a spreadsheet-worksheet chrome: a toolbar with a grid icon and a fake filename ("Journal Entries — Practice Set 4"), a decorative column-letter row (A–D), and a real `<table>` styled as a general ledger — Date / Account / Debit / Credit columns, monospaced tabular-nums right-aligned figures via `.ldg-num`, credit-side accounts indented under their matching debit via `.ldg-credit-row`, a bold double-bordered `.ldg-totals` row, and a footer with a green `.ldg-balance-pill` ("Trial Balance — Balanced" with a checkmark icon).
- **`.proj-copy`:** title, three paragraphs (the real pedagogical gap — no instant feedback on whether a hand-written entry balances, the design decision to borrow real spreadsheet visual language instead of a generic form, and the tie-back to CJ's own standard of exact reconciliation in documentation/incident work), and `.skill-tag` pills (Fintech UX, Data Tables, Instructional Design, Accounting Education, Micro-interactions).

Ledger mockup CSS lives right after the `.lp-*` block, prefixed `.ldg-` (`.ldg-frame`, `.ldg-toolbar`, `.ldg-filename`, `.ldg-colrow`, `.ldg-table`, `.ldg-num`, `.ldg-credit-row`, `.ldg-totals`, `.ldg-footer`, `.ldg-balance-pill`). Like the other fictional cards, this one is fixed-light regardless of site theme, since it represents a screenshot of an external product.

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
`id="contact"`. Always-dark, glow section. Heading, a `.contact-hero-card` with three `.contact-tile` links (Email, WhatsApp, LinkedIn) plus location/local-time/status meta row.

### Footer
Site-wide footer with brand column, nav shortcuts, and social icon buttons (`.footer-icon-btn`).

## Interactive Behaviors (JS)
All inline `<script>` tags at the bottom of the file:
- Theme toggle (dark/light), persisted and applied via `data-theme` on `<html>`.
- Live clock for San Pedro, Laguna, updated every second (navbar + contact section).
- Scroll progress bar (`#scrollProgress`) tied to page scroll position.
- Mobile hamburger menu open/close.
- Google Translate widget wired to the custom `.translate-btn` / `.translate-panel` language picker (bypasses Google's default UI chrome via CSS).
- Shooting-stars canvas animation in the hero (dark mode only).
- Mini-game canvas logic (jump mechanic, obstacle spawning, collision, high-score persistence).

## Writing Style Note
Per feedback, all Projects section copy (titles, paragraphs, mockup labels) avoids em dashes, colons, and semicolons — rewritten using periods, commas, or restructured sentences instead (e.g. "matters. Is this workflow working right now?" instead of "matters — is this workflow working right now?"). Mid-dot separators (`·`, e.g. "Practice Set 4 · Entry 12") were kept since they weren't part of that feedback and are used as a distinct visual separator throughout the whole site, not just Projects. Keep this in mind when writing any new Projects copy — don't reintroduce dashes/colons/semicolons into that section's prose.

## Fixed Issues Worth Remembering
- **Projects paragraph contrast:** all five `.proj-copy` cards originally used `color:var(--svc-desc)` for their long paragraphs, copied from the Services section's short one-line blurbs. `--svc-desc` resolves to `#4A4A44` in dark mode — a very low-contrast dark gray meant for de-emphasized micro-text, not paragraph copy — making the paragraphs nearly unreadable in dark mode. Fixed by switching all 15 Projects paragraphs (3 per card × 5 cards) to `color:var(--dk-muted)`, the readable muted-gray token already used for body copy elsewhere (e.g. the hero intro). The Services section's own short blurbs still use `--svc-desc` and were intentionally left untouched — don't copy `--svc-desc` for any future long-form paragraph text; use `--dk-muted` instead.
- **Projects copy padding:** `.proj-copy` had asymmetric horizontal padding at desktop width, `padding: 36px 44px 36px 8px` — only 8px on one side. This was written assuming copy always sits on the right of the mockup (true for FlowPilot/Nova/Games, where 8px is the tight inner seam next to the visual and 44px is the outer card edge), but two cards (Sports Article Page, Ledger Practice Tool) put the copy on the *left* instead, which flips which side is "outer" — for those, the 8px landed on the outer card edge, making the text look flush against the border with no margin. Fixed to a plain symmetric `padding: 36px 40px` (desktop) / `8px 28px 32px` (mobile/base) regardless of which side the copy sits on. If a future card needs an asymmetric gutter next to its mockup, do it with a per-card override, not by editing the shared `.proj-copy` rule.
- **Projects skill-tag contrast:** `.skill-tag` (`--skill-bord`/`--skill-text`) was designed only for the Skills section further down the page, which always renders on a light background regardless of the theme toggle — so its dark text color was never made theme-aware. Reusing `.skill-tag` inside the Projects cards (which sit on a dark background in dark mode) made the tag text nearly invisible. Fixed with a scoped override, `.proj-copy .skill-tag { border-color: var(--avail-bord); color: var(--dk-muted); }`, so only the Projects section's tags get theme-aware colors — the real Skills section's tags are untouched and still look exactly as before.

## Known Limitations
| Item | Status |
|---|---|
| Projects section | Four of five cards (AI Automation Dashboard, Sports Article Page, Science Learning Platform, Ledger Practice Tool) are fictional concept mockups — no real shipped software projects yet. The fifth (Game Collection) is real but has no working link/screenshots. |
| Placeholder images | The Sports Article Page's hero/related-story visuals are original inline SVG illustrations, not real photos. |
| Mini game high score | Persisted client-side only (not synced across devices). |
| Google Translate | Third-party widget; translation quality/behavior outside this codebase's control. |

---
Last updated: 2026-08-03 — Fixed asymmetric `.proj-copy` padding that left text flush against the outer card edge on the two cards with copy on the left (Sports Article Page, Ledger Practice Tool); rewrote all Projects section copy to remove every em dash, colon, and semicolon (titles, paragraphs, and mockup labels across all five cards), per feedback; removed the floating Resume/CV CTA entirely per feedback: the HTML (buttons + both modals), CSS, JS, and the `resume.pdf`/`cv.pdf` files themselves are all gone. (It briefly existed as a warning-prompt → toolbar-less PDF viewer, then a passcode-gated version with a blurred fake-document preview, before being removed outright — `serve.mjs` still has the `.pdf` MIME type added along the way, which is harmless to leave since it's a generically correct entry for any future static file of that type.) Added the Ledger Practice Tool (accounting-students concept project) as a fifth Projects card, with an entirely new spreadsheet-style mockup treatment distinct from the other four; added the Game Collection (real 2019 solo games: Whack-a-Rat, Puzzle, Racing) as a fourth Projects card, badged and written as real personal work rather than an invented concept; added Nova (science learning platform concept project) as a third card; added The Sideline (sports article page concept project) as a second card; fixed a navbar wrap bug; added the Projects section (FlowPilot AI Automation Dashboard concept project) and synced `index.html` with the live Netlify deployment.
