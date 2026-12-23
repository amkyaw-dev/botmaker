<div align="center">

<img src="assets/icons/logo.svg" alt="AmkyawDev" width="84" height="84" />

# AmkyawDev Bot Documentary

**An offline-ready PWA that teaches Telegram bot development with Python.**

**30 bot how-to tutorials · 30 structured lessons · 5 categories · zero build step**

[![PWA](https://img.shields.io/badge/PWA-offline%20ready-D97757?style=flat-square&logo=pwa&logoColor=white)](https://github.com/amkyaw-dev/botmaker)
[![Vanilla JS](https://img.shields.io/badge/JS-vanilla%20ES2020-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://github.com/amkyaw-dev/botmaker)
[![No build](https://img.shields.io/badge/build-none-2ea44f?style=flat-square)](https://github.com/amkyaw-dev/botmaker)
[![Bots](https://img.shields.io/badge/bot%20tutorials-30-D97757?style=flat-square)](https://github.com/amkyaw-dev/botmaker)
[![Lessons](https://img.shields.io/badge/lessons-30-D97757?style=flat-square)](https://github.com/amkyaw-dev/botmaker)
[![License](https://img.shields.io/badge/license-MIT-3B82F6?style=flat-square)](LICENSE)

<p>
  <a href="https://amkyaw-dev.github.io/botmaker/"><strong>Live Demo</strong></a>
  &nbsp;·&nbsp;
  <a href="#content-catalog"><strong>Content Catalog</strong></a>
  &nbsp;·&nbsp;
  <a href="#getting-started"><strong>Getting Started</strong></a>
  &nbsp;·&nbsp;
  <a href="docs/CHANGELOG.md"><strong>Changelog</strong></a>
</p>

<p>
  <img src="assets/screenshots/desktop-preview.png" alt="Desktop preview" width="760" />
  <img src="assets/screenshots/mobile-preview.png" alt="Mobile preview" width="220" />
</p>

<sub>Day theme (Gray canvas) with the floating drag-and-drop Install FAB · mobile navigation preview via <code>?mobile=1</code></sub>

</div>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Content Catalog](#content-catalog)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [PWA](#pwa)
- [Deployment](#deployment)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Route Reference](#route-reference)
- [Adding Content](#adding-content)
- [Contributing](#contributing)
- [License](#license)
- [Credits](#credits)

---

## Overview

**AmkyawDev Bot Documentary** is a Burmese-language single-page application (SPA) that documents how to build Telegram bots with Python — from the very first `getMe` call to a production deployment on a VPS.

It combines two complementary bodies of content:

- **30 bot how-to tutorials** — practical, copy-paste-ready bots (downloaders, AI chat, weather, reminders, moderation, …).
- **30 lessons in 5 categories** — a step-by-step curriculum covering the Telegram Bot API, `python-telegram-bot`, keyboards, databases, webhooks, deployment and security.

Every page uses a **teacher-style structure**: objectives → prerequisites → flow → code → testing → common errors → summary, followed by Deep Dive, Practice and FAQ sections.

The app is built with **vanilla HTML, CSS and JavaScript** — no framework, no bundler, no runtime dependencies — and ships as an installable, offline-capable PWA.

### At a glance

| | |
|---|---|
| **Bot tutorials** | 30 (ids `1`–`30`) |
| **Lessons** | 30 (ids `1`–`30`) |
| **Lesson categories** | 5 |
| **UI languages** | Burmese (primary), English (code & terms) |
| **Themes** | Day (Gray) · Night (Smooth Black) |
| **Accent** | Terracotta `#D97757` |
| **Runtime dependencies** | 0 |
| **Build step** | None |

---

## Features

### Content

- **30 bot tutorials** covering downloaders, AI, voice, media, utilities and moderation.
- **30 lessons** grouped into 5 categories: *Bot အခြေခံ → Keyboard & Menu → Database → Advanced → Deploy & Security*.
- **Teacher-style layout** — objectives, prerequisites, flow/steps, full code, testing, common errors and summary.
- **Deep Dive / Practice / FAQ** blocks for lessons; **Best Practices / Practice / FAQ** for bots.
- **Copy-code buttons** on every code block.
- **Cross-links** between related lessons and bot tutorials.

### Learning experience

- **Search** with `⌘K` / `Ctrl+K` — filters titles and descriptions instantly.
- **Progress tracking** — mark lessons as done, persisted in `localStorage`.
- **Category chips** with per-category completion counters.
- **Prev / next navigation** between lessons and tutorials.

### Design & UX

- **Warm editorial theme** driven by CSS custom properties:
  - Day: canvas `#E9E9E6`, surface `#F3F3F0`, ink `#171717`
  - Night: canvas `#0E0E0E`, surface `#181818`, ink `#EDEDEB`
- **Inline SVG icon system** — every icon, button and menu glyph is an SVG in `js/icons.js`.
- **Responsive layout** — desktop sidebar, mobile drawer and a floating bottom navigation.
- **Wave-transition mobile nav** — the active item expands into a terracotta pill with a spring pulse.
- **Draggable Install FAB** — a round download button; press to reveal “Install App?”, drag to reposition (position persisted).

### PWA & performance

- **Service worker** (`sw.js`) with network-first strategy and cache fallback.
- **Web App Manifest** with maskable icons and terracotta theme color.
- **Offline support** for all core assets.
- **No external JS dependencies** — pages load fast and work from any static host.
- **SPA fallback** via `404.html` for static-host deep links.

---

## Content Catalog

### Bot tutorials (30)

| # | Tutorial | Focus |
|---:|---|---|
| 1 | YouTube Downloader Bot | `yt-dlp`, media download |
| 2 | TikTok Downloader Bot | short links, watermark-free video |
| 3 | Instagram Downloader Bot | reels, photos, carousels |
| 4 | Facebook Video Downloader Bot | quality limits, `ffmpeg` merge |
| 5 | MP3 / Music Downloader Bot | audio extraction, bitrate control |
| 6 | AI Chat Bot (ChatGPT / Gemini) | chat API, context history |
| 7 | AI Image Generator Bot | prompt → image API, quotas |
| 8 | Translator Bot | translation API, inline language picker |
| 9 | Dictionary / Word Bot | dictionary API, response cache |
| 10 | QR Code Generator Bot | `qrcode` + Pillow, `BytesIO` |
| 11 | URL Shortener Bot | HTTP API, rate limiting |
| 12 | Weather Bot | OpenWeatherMap, units |
| 13 | News Feed Bot | RSS parsing, `JobQueue` polling |
| 14 | Currency / Price Converter Bot | exchange-rate API, regex parsing |
| 15 | Reminder / To-Do Bot | scheduling, timezones |
| 16 | Quiz / Trivia Bot | trivia API, score state |
| 17 | Poll / Survey Bot | inline voting, vote storage |
| 18 | Auto-Reply / Support Bot | keyword FAQ, ticket forwarding |
| 19 | File Converter Bot | Pillow, images → PDF |
| 20 | Cloud Storage / File Saver Bot | `file_id` reuse, storage channel |
| 21 | Voice-to-Text Bot | Whisper API, voice messages |
| 22 | Text-to-Speech Bot | gTTS, `BytesIO` audio |
| 23 | Website Screenshot Bot | screenshot API, SSRF guard |
| 24 | Wikipedia Search Bot | MediaWiki search + summary API |
| 25 | Image Editor Bot | resize, watermark, format conversion |
| 26 | Subtitle / Caption Bot | SRT generation, UTF-8 |
| 27 | Calculator / Math Solver Bot | safe `ast` evaluation (never `eval`) |
| 28 | Password / UUID Generator Bot | `secrets`, `uuid4` |
| 29 | Group Moderation / Anti-Spam Bot | admin checks, regex spam filter |
| 30 | Feedback / Contact Bot | admin forwarding, state handling |

### Lessons (30)

| Category | Lessons | Focus |
|---|---|---|
| **Bot အခြေခံ** | 1–10 | Bot API, BotFather & tokens, Python environment, `python-telegram-bot`, updates, handlers, filters, logging, project structure |
| **Keyboard & Menu** | 11–15 | Reply keyboards, inline keyboards, callback queries, inline mode, pagination |
| **Database** | 16–20 | Database basics, SQLite, ORM (Peewee), conversation handler, validation & migrations |
| **Advanced** | 21–25 | Webhooks vs polling, `JobQueue`, admin tools, media, payments |
| **Deploy & Security** | 26–30 | Hosting, process managers (`systemd`), secrets, rate limiting, monitoring |

### Lesson anatomy

```
Objectives  →  Prerequisites  →  Flow / Steps  →  Code  →  Testing
            →  Common errors  →  Summary  →  Deep Dive  →  Practice  →  FAQ
```

---

## Tech Stack

| Layer | Choice |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 with custom properties (6 stylesheets) |
| Scripting | Vanilla JavaScript (ES2020+), no frameworks |
| Routing | Custom hash router (`js/router.js`) |
| State | `localStorage` |
| Offline | Service Worker + Web App Manifest |
| Icons | Inline SVG icon system (`js/icons.js`) |
| Typography | Inter · Newsreader · JetBrains Mono · Noto Sans Myanmar |
| Theming | CSS custom properties — Day (Gray) / Night (Smooth Black) |
| Build tooling | **None** |

---

## Project Structure

```
.
├── index.html                 # App shell (sidebar, topbar, bottom nav)
├── 404.html                   # SPA fallback for static hosts
├── manifest.json              # PWA manifest
├── sw.js                      # Service worker (network-first + precache)
├── robots.txt · sitemap.xml · .nojekyll
├── css/
│   ├── style.css              # Design tokens, layout, components
│   ├── responsive.css         # Breakpoints, drawer, mobile wave nav
│   ├── search.css             # Search UI + install FAB
│   ├── code-block.css         # Code rendering + copy button
│   ├── pixel-nav.css          # Navigation styles
│   └── animations.css         # Motion primitives
├── js/
│   ├── main.js                # Bootstrap: routes, bindings, icons
│   ├── router.js              # Hash router
│   ├── pages.js               # Page renderers (home, bots, lessons, docs)
│   ├── icons.js               # Inline SVG icon registry
│   ├── theme.js               # Day / Night toggle
│   ├── drawer.js              # Mobile sidebar
│   ├── progress.js            # Lesson completion (localStorage)
│   ├── search.js              # ⌘K search
│   ├── copy-code.js           # Copy code blocks
│   ├── pwa.js                 # SW registration + draggable install FAB
│   └── data/
│       ├── bots.js            # 30 bot tutorials
│       ├── lessons.js         # 30 lessons
│       ├── categories.js      # 5 lesson categories
│       └── docs.js            # In-app docs (about, getting started, changelog)
├── assets/
│   ├── favicon/               # PNG 16–512, apple-touch, favicon.ico
│   ├── fonts/                 # Noto Sans Myanmar (subset, woff2)
│   ├── icons/                 # Logo, nav button, lesson category icons
│   └── screenshots/           # Desktop & mobile preview images
├── docs/
│   ├── CHANGELOG.md
│   └── CONTRIBUTING.md
└── README.md · LICENSE
```

---

## Architecture

```mermaid
flowchart TD
    A["hashchange / initial load"] --> R["router.js — match route"]
    R --> P["pages.js — render view"]
    P --> D["data/ — lessons · bots · categories · docs"]
    P --> I["icons.js — inline SVG"]
    P --> X["progress.js · search.js · copy-code.js"]
    P --> DOM["index.html — #app"]
    M["main.js — bootstrap"] --> R
    M --> T["theme.js · drawer.js"]
    M --> PWA["pwa.js"]
    PWA --> SW["sw.js — cache & offline"]
```

**Key flows**

1. **Routing** — `Router.current()` reads `location.hash`, matches a route pattern and invokes the page renderer. `main.js` wraps every render to re-bind icons, search and navigation state.
2. **Content rendering** — pages build HTML from `blocks` arrays. A block renderer maps each type (`h2`, `p`, `list`, `ol`, `code`, `tip`, `warn`, `objectives`, `prereq`, `summary`) to a styled component.
3. **Progress** — completed lesson ids are stored under `amkyawdev:progress`; counters and percentages derive from that set.
4. **PWA lifecycle** — `pwa.js` registers `sw.js`, captures `beforeinstallprompt`, and shows the draggable install FAB.

### Local storage keys

| Key | Purpose |
|---|---|
| `amkyawdev:theme` | `light` or `dark` |
| `amkyawdev:progress` | JSON array of completed lesson ids |
| `amkyawdev:fab-pos` | Saved `{x, y}` position of the install FAB |

---

## Getting Started

### Prerequisites

- A modern browser (Chrome, Edge, Firefox, Safari)
- Python 3 **or** Node.js — only to serve static files locally (no install step)

### Run locally

```bash
# 1. Clone
git clone https://github.com/amkyaw-dev/botmaker.git
cd botmaker

# 2. Serve the folder with any static server
python3 -m http.server 8000
#    or: npx serve .

# 3. Open
#    http://localhost:8000
```

### Useful URLs

| URL | What it shows |
|---|---|
| `http://localhost:8000/` | Home |
| `http://localhost:8000/?mobile=1` | Desktop preview of the mobile navigation |
| `http://localhost:8000/#/lesson/5` | Lesson 5 — first echo bot |
| `http://localhost:8000/#/bot/30` | Bot tutorial 30 — feedback bot |
| `http://localhost:8000/#/docs/about` | In-app documentation |

### Checks

```bash
# Syntax-check every script
for f in js/*.js js/data/*.js sw.js; do node --check "$f"; done
```

No build, no test runner, no bundler required.

## PWA

| Item | Details |
|---|---|
| Manifest | `manifest.json` — standalone display, `theme_color` `#D97757`, `background_color` `#E9E9E6` |
| Icons | 16, 32, 180 (apple-touch), 192, 512 (maskable) + `favicon.ico` |
| Service worker | `sw.js` — cache prefix `amkyawdev-v3.7`, network-first with cache fallback, precaches core assets |
| Update flow | `skipWaiting()` on install, `clients.claim()` on activate, old caches deleted |
| Install UI | Draggable round download FAB — press to reveal “Install App?”, drag to move, position persisted |

**Notes**

- Static assets changed after a release are cache-busted (`?v=2`) so browsers refetch manifests and icons.
- If an app is already installed, uninstall and reinstall it to refresh the OS-level icon.
- Cache version lives in `sw.js` (`CACHE_VERSION`). Bump it whenever cached assets change.

---

## Deployment

### GitHub Pages

1. Push the project to the `main` branch.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**, then **Save**.
5. The site becomes available at:

   ```
   https://<username>.github.io/<repository>/
   ```

The repository already includes `.nojekyll`, `404.html` (SPA fallback), `robots.txt` and `sitemap.xml`.

### Any static host

Because there is no build step, the project runs as-is on Netlify, Vercel, Cloudflare Pages, Surge or any web server. Configure the host to serve `index.html` for unknown routes (or rely on `404.html`).

---

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `⌘K` / `Ctrl+K` | Focus the search bar |
| `Esc` | Close the search overlay |

---

## Route Reference

| Route | View |
|---|---|
| `#/` | Home — highlights, category chips, lesson progress |
| `#/bots` | Bot tutorials (searchable grid) |
| `#/bot/:id` | Bot tutorial detail |
| `#/lessons` | Lessons (searchable grid) |
| `#/lesson/:id` | Lesson detail |
| `#/category/:id` | Lessons filtered by category |
| `#/docs` | Docs index |
| `#/docs/:slug` | Docs page — `about`, `getting-started`, `changelog` |

---

## Adding Content

### Add a bot tutorial

Edit `js/data/bots.js` and append an object to `BOTS`:

```js
{
  id: 31,
  icon: 'bot',              // key from js/icons.js
  title: 'My New Bot',
  desc: 'One-line summary',
  duration: 20,
  level: 'အလွယ်',
  blocks: [
    { type: 'objectives', items: ['…'] },
    { type: 'prereq', items: ['…'] },
    { type: 'h2', text: '၁။ လုပ်ဆောင်ပုံ (Flow)' },
    { type: 'ol', items: ['…'] },
    { type: 'code', lang: 'python', code: '…' },
    { type: 'tip', text: '…' },
    { type: 'summary', items: ['…'] }
  ]
}
```

### Add a lesson

Edit `js/data/lessons.js` and append to `LESSONS` with the same `blocks` schema:

```js
{ id: 31, title: '…', desc: '…', duration: 15, blocks: [ /* … */ ] }
```

### Block types

| Type | Shape |
|---|---|
| `h2` / `h3` | `{ type, text }` |
| `p` | `{ type, text }` |
| `list` / `ol` | `{ type, items: [] }` |
| `code` | `{ type, lang, code }` |
| `tip` / `warn` | `{ type, text }` |
| `objectives` / `prereq` | `{ type, items: [] }` |
| `summary` | `{ type, items: [] }` |

### Add an icon

Register a new entry in `js/icons.js` (24×24 inline SVG markup). Then reference its key from data (`icon: 'name'`).

> After changing cached assets, bump `CACHE_VERSION` in `sw.js`.

---

## Contributing

Contributions are welcome. Please read [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md) before opening a pull request.

Quick checklist:

- [ ] `node --check` passes on every modified script
- [ ] New content follows the teacher-style block structure
- [ ] `CACHE_VERSION` bumped if cached assets changed
- [ ] Screenshots refreshed if the UI is affected

Release history lives in [`docs/CHANGELOG.md`](docs/CHANGELOG.md).

---

## License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.

---

## Credits

- **Author** — [AmkyawDev](https://github.com/amkyaw-dev)
- **Typography** — [Inter](https://rsms.me/inter/), [Newsreader](https://fonts.google.com/specimen/Newsreader), [JetBrains Mono](https://www.jetbrains.com/lp/mono/), [Noto Sans Myanmar](https://fonts.google.com/noto/specimen/Noto+Sans+Myanmar)
- **Icons** — custom inline SVG set (`js/icons.js`)
- **Platform** — Telegram Bot API · `python-telegram-bot`

<div align="center">
  <sub>Made with care by <strong>AmkyawDev</strong> · MIT License</sub>
</div>

