🔄 AmkyawDev Bot Documentary — Updated Project Structure

အောက်မှာ v2 (Updated) project structure ကို ပြထားပါတယ်။ GitHub Pages မှာ production-grade ဖြစ်အောင် PWA, SPA fallback, progress tracking, search, copy-code စတဲ့ features တွေ ထပ်ဖြည့်ထားပါတယ်။

---

📁 Updated Tree Structure

```
amkyawdev-bot-documentary/
│
├── .nojekyll                     # ★ GitHub Pages: Jekyll ကို bypass
├── .gitignore                    # ★ venv, .env, node_modules ကို ignore
├── LICENSE                       # ★ MIT License
├── README.md
├── index.html                    # Main SPA shell
├── 404.html                      # ★ SPA fallback (GitHub Pages routing)
├── manifest.json                 # ★ PWA manifest
├── sw.js                         # ★ Service Worker (offline)
├── robots.txt                    # ★ SEO
├── sitemap.xml                   # ★ SEO
│
├── assets/
│   ├── favicon/
│   │   ├── favicon.ico
│   │   ├── favicon-16x16.png
│   │   ├── favicon-32x32.png
│   │   └── apple-touch-icon.png
│   ├── icons/
│   │   ├── Nav-Button.svg        # Pixel hamburger (small size)
│   │   ├── logo.svg
│   │   └── lesson-icons/
│   │       ├── basics.svg
│   │       ├── keyboard.svg
│   │       ├── database.svg
│   │       └── deploy.svg
│   └── screenshots/
│       ├── desktop-preview.png
│       └── mobile-preview.png
│
├── css/
│   ├── style.css                 # Base + layout + components
│   ├── pixel-nav.css             # Pixel Nav-Button
│   ├── responsive.css            # Device breakpoints
│   ├── animations.css            # ★ Keyframes သီးသန့်
│   ├── code-block.css            # ★ Code block + copy button
│   └── search.css                # ★ Search UI
│
├── js/
│   ├── main.js                   # App entry (bootstrap)
│   ├── router.js                 # Hash router
│   ├── theme.js                  # ★ Theme toggle (split out)
│   ├── drawer.js                 # ★ Mobile drawer (split out)
│   ├── progress.js               # ★ localStorage progress tracking
│   ├── search.js                 # ★ Lesson search
│   ├── copy-code.js              # ★ Code copy button injector
│   ├── pwa.js                    # ★ SW register + install prompt
│   ├── pages.js                  # ★ Page renderers (extracted from main)
│   └── data/
│       ├── lessons.js            # 30 lessons content
│       ├── categories.js         # ★ Category definitions
│       └── docs.js               # ★ Docs content
│
└── docs/                         # ★ Extra documentation
    ├── CONTRIBUTING.md
    └── CHANGELOG.md
```

---

🆕 What's New (v1 → v2)

# ပြောင်းလဲမှု ရည်ရွယ်ချက်
1 .nojekyll GitHub Pages မှာ _ စတဲ့ files မပျက်ရန်
2 404.html SPA routing fallback (refresh လုပ်ရင် 404 မဖြစ်ရ)
3 manifest.json + sw.js PWA — Mobile မှာ "Add to Home Screen"
4 js/theme.js, drawer.js main.js ကို သေးသွားအောင် split
5 js/progress.js Lesson ဖတ်ပြီးကြောင်း localStorage မှတ်
6 js/search.js Lesson ရှာဖွေနိုင်ခြင်း
7 js/copy-code.js Code block တိုင်း Copy ခလုတ် auto
8 js/pages.js Renderers ကို data နဲ့ ခွဲထားခြင်း
9 js/data/ folder Data အားလုံး တစ်နေရာတည်း
10 css/animations.css Keyframes သီးသန့်
11 docs/ folder Contributing / Changelog

---

🔑 Key New Files — Complete Code

1. .nojekyll

```text
# (empty file — content မလိုပါ)
# GitHub Pages မှာ Jekyll processing ကို ပိတ်ရန်
```

---

2. 404.html (SPA Fallback)

```html
<!DOCTYPE html>
<html lang="my">
<head>
  <meta charset="UTF-8" />
  <title>Redirecting… | AmkyawDev Bot Documentary</title>
  <script>
    // SPA fallback: hash ကို ထိန်းပြီး index.html သို့ ပြန်ပို့
    const path = location.pathname;
    const base = path.substring(0, path.lastIndexOf('/'));
    location.replace(base + '/index.html' + location.search + location.hash);
  </script>
</head>
<body>
  <p>Redirecting… <a href="/index.html">click here</a></p>
</body>
</html>
```

---

3. manifest.json

```json
{
  "name": "AmkyawDev Bot Documentary",
  "short_name": "AmkyawDev",
  "description": "Telegram Bot ကို Python နဲ့ တည်ဆောက်နည်း အဆင့်ဆင့် သင်ခန်းစာများ",
  "start_url": "./index.html",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#0a0f14",
  "theme_color": "#4ade80",
  "lang": "my",
  "icons": [
    {
      "src": "assets/favicon/favicon-32x32.png",
      "sizes": "32x32",
      "type": "image/png"
    },
    {
      "src": "assets/favicon/favicon-16x16.png",
      "sizes": "16x16",
      "type": "image/png"
    },
    {
      "src": "assets/favicon/apple-touch-icon.png",
      "sizes": "180x180",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ]
}
```

---

4. sw.js (Service Worker)

```javascript
/* AmkyawDev Bot Documentary — Offline Service Worker */
const CACHE_VERSION = 'amkyawdev-v2';
const CORE_ASSETS = [
  './',
  './index.html',
  './404.html',
  './manifest.json',
  './css/style.css',
  './css/pixel-nav.css',
  './css/responsive.css',
  './css/animations.css',
  './css/code-block.css',
  './css/search.css',
  './js/main.js',
  './js/router.js',
  './js/theme.js',
  './js/drawer.js',
  './js/progress.js',
  './js/search.js',
  './js/copy-code.js',
  './js/pwa.js',
  './js/pages.js',
  './js/data/lessons.js',
  './js/data/categories.js',
  './js/data/docs.js',
  './assets/icons/Nav-Button.svg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_VERSION)
      .then((c) => c.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((cached) => {
      const fetchPromise = fetch(e.request).then((res) => {
        if (res.ok) {
          const clone = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put(e.request, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
```

---

5. js/progress.js

```javascript
/* ============================================================
   Progress tracking (localStorage)
   ============================================================ */
const Progress = {
  KEY: 'amkyawdev:progress',

  load() {
    try {
      return JSON.parse(localStorage.getItem(this.KEY)) || { completed: [] };
    } catch { return { completed: [] }; }
  },

  save(data) {
    localStorage.setItem(this.KEY, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent('progress:change', { detail: data }));
  },

  isDone(lessonId) {
    return this.load().completed.includes(Number(lessonId));
  },

  markDone(lessonId) {
    const d = this.load();
    if (!d.completed.includes(Number(lessonId))) {
      d.completed.push(Number(lessonId));
      this.save(d);
    }
  },

  toggle(lessonId) {
    const d = this.load();
    const id = Number(lessonId);
    if (d.completed.includes(id)) {
      d.completed = d.completed.filter((x) => x !== id);
    } else {
      d.completed.push(id);
    }
    this.save(d);
  },

  count() { return this.load().completed.length; },

  percent(total) {
    return total ? Math.round((this.count() / total) * 100) : 0;
  },
};
```

---

6. js/search.js

```javascript
/* ============================================================
   Lesson Search
   ============================================================ */
const Search = {
  query: '',

  init() {
    // ⌘K / Ctrl+K shortcut
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        document.getElementById('searchInput')?.focus();
      }
    });
  },

  filter(lessons) {
    const q = this.query.trim().toLowerCase();
    if (!q) return lessons;
    return lessons.filter((l) =>
      l.title.toLowerCase().includes(q) ||
      l.desc.toLowerCase().includes(q) ||
      String(l.id) === q
    );
  },
};
```

---

7. js/theme.js

```javascript
/* ============================================================
   Theme toggle (persist in localStorage)
   ============================================================ */
const Theme = {
  KEY: 'amkyawdev:theme',

  init() {
    const saved = localStorage.getItem(this.KEY) || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    const btn = document.getElementById('themeToggle');
    if (btn) {
      btn.textContent = saved === 'light' ? '☀️' : '🌙';
      btn.addEventListener('click', () => this.toggle());
    }
  },

  toggle() {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(this.KEY, next);
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = next === 'light' ? '☀️' : '🌙';
  },
};
```

---

8. js/drawer.js

```javascript
/* ============================================================
   Mobile Drawer (open/close + swipe)
   ============================================================ */
const Drawer = {
  els: {},

  init() {
    this.els = {
      drawer:   document.getElementById('drawer'),
      overlay:  document.getElementById('drawerOverlay'),
      openBtn:  document.getElementById('menuToggle'),
      closeBtn: document.getElementById('drawerClose'),
    };
    const { drawer, overlay, openBtn, closeBtn } = this.els;
    if (!drawer) return;

    openBtn?.addEventListener('click', () => this.open());
    closeBtn?.addEventListener('click', () => this.close());
    overlay?.addEventListener('click', () => this.close());

    // Swipe-left to close
    let sx = 0;
    drawer.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    drawer.addEventListener('touchend', (e) => {
      if (e.changedTouches[0].clientX - sx < -60) this.close();
    }, { passive: true });
  },

  open() {
    this.els.drawer?.classList.add('open');
    this.els.overlay?.classList.add('open');
  },

  close() {
    this.els.drawer?.classList.remove('open');
    this.els.overlay?.classList.remove('open');
  },
};
```

---

9. js/copy-code.js

```javascript
/* ============================================================
   Inject "Copy" button on every .code-block
   ============================================================ */
const CopyCode = {
  inject(root = document) {
    root.querySelectorAll('.code-block').forEach((block) => {
      if (block.querySelector('.copy-btn')) return;
      block.style.position = 'relative';
      const btn = document.createElement('button');
      btn.className = 'copy-btn';
      btn.textContent = '📋 Copy';
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(block.textContent.replace('📋 Copy', '').trim());
          btn.textContent = '✅ Copied';
          setTimeout(() => (btn.textContent = '📋 Copy'), 1500);
        } catch {
          btn.textContent = '❌ Failed';
        }
      });
      block.appendChild(btn);
    });
  },
};
```

---

10. js/pwa.js

```javascript
/* ============================================================
   Service Worker registration + install prompt
   ============================================================ */
const PWA = {
  deferredPrompt: null,

  init() {
    // Register SW
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }

    // Capture install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
      this.showInstallButton();
    });
  },

  showInstallButton() {
    if (document.getElementById('pwaInstallBtn')) return;
    const btn = document.createElement('button');
    btn.id = 'pwaInstallBtn';
    btn.className = 'pwa-install';
    btn.textContent = '⬇️ Install App';
    btn.addEventListener('click', () => this.install());
    document.body.appendChild(btn);
  },

  async install() {
    if (!this.deferredPrompt) return;
    this.deferredPrompt.prompt();
    await this.deferredPrompt.userChoice;
    this.deferredPrompt = null;
    document.getElementById('pwaInstallBtn')?.remove();
  },
};
```

---

11. js/data/categories.js

```javascript
/* ============================================================
   Lesson Categories
   ============================================================ */
const CATEGORIES = [
  { id: 'basics',    name: 'Bot အခြေခံ',     icon: '🤖', range: [1, 10]  },
  { id: 'keyboard',  name: 'Keyboard & Menu', icon: '⌨️', range: [11, 15] },
  { id: 'database',  name: 'Database',        icon: '🗄️', range: [16, 20] },
  { id: 'advanced',  name: 'Advanced',        icon: '⚡', range: [21, 25] },
  { id: 'devops',    name: 'Deploy & Security', icon: '🚀', range: [26, 30] },
];

function getCategoryForLesson(id) {
  return CATEGORIES.find((c) => id >= c.range[0] && id <= c.range[1]);
}
```

---

12. css/animations.css

```css
/* ============================================================
   Shared Keyframes
   ============================================================ */
@keyframes pageIn {
  from { opacity: 0; transform: translateY(14px) scale(.985); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes pulse  { 0%,100% { opacity: 1; } 50% { opacity: .4; } }
@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to   { transform: translateY(0);    opacity: 1; }
}
```

---

13. css/code-block.css

```css
/* ============================================================
   Code Block + Copy Button
   ============================================================ */
.code-block {
  position: relative;
  background: #0d1117;
  color: #c9d1d9;
  border-radius: 10px;
  padding: 16px 18px;
  font-family: "JetBrains Mono", ui-monospace, monospace;
  font-size: 13px;
  line-height: 1.6;
  overflow-x: auto;
  border: 1px solid #21262d;
  white-space: pre;
}
.copy-btn {
  position: absolute;
  top: 8px; right: 8px;
  background: rgba(255,255,255,.06);
  color: #c9d1d9;
  border: 1px solid #30363d;
  border-radius: 6px;
  padding: 4px 10px;
  font-size: 11px;
  cursor: pointer;
  transition: all 200ms ease;
}
.copy-btn:hover {
  background: rgba(74,222,128,.15);
  color: #4ade80;
  border-color: #4ade80;
}
```

---

14. css/search.css

```css
/* ============================================================
   Search Bar
   ============================================================ */
.search-box {
  position: relative;
  margin-bottom: 18px;
}
.search-box input {
  width: 100%;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text);
  padding: 12px 16px 12px 42px;
  border-radius: 10px;
  font-size: 14px;
  font-family: inherit;
  outline: none;
  transition: border-color 200ms ease, box-shadow 200ms ease;
}
.search-box input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent);
}
.search-box::before {
  content: "🔍";
  position: absolute;
  left: 14px; top: 50%;
  transform: translateY(-50%);
  font-size: 15px;
  pointer-events: none;
}
.pwa-install {
  position: fixed;
  bottom: 80px; right: 16px;
  background: var(--accent);
  color: #0a0f14;
  border: none;
  border-radius: 10px;
  padding: 10px 16px;
  font-weight: 700;
  cursor: pointer;
  z-index: 150;
  box-shadow: 0 8px 24px rgba(74,222,128,.35);
  transition: transform 200ms ease;
}
.pwa-install:hover { transform: translateY(-2px); }
```

---

15. Updated index.html (script order)

```html
<!-- ... (အပေါ်ပိုင်း အတူတူ) ... -->

<link rel="manifest" href="manifest.json" />
<link rel="apple-touch-icon" href="assets/favicon/apple-touch-icon.png" />
<meta name="theme-color" content="#4ade80" />

<!-- ... CSS files အားလုံး ... -->
<link rel="stylesheet" href="css/style.css" />
<link rel="stylesheet" href="css/pixel-nav.css" />
<link rel="stylesheet" href="css/responsive.css" />
<link rel="stylesheet" href="css/animations.css" />
<link rel="stylesheet" href="css/code-block.css" />
<link rel="stylesheet" href="css/search.css" />

<!-- ... body content (sidebar, main, drawer, bottom nav) အတူတူ ... -->

<!-- Script load order (အရေးကြီး!) -->
<script src="js/data/lessons.js"></script>
<script src="js/data/categories.js"></script>
<script src="js/data/docs.js"></script>
<script src="js/router.js"></script>
<script src="js/progress.js"></script>
<script src="js/search.js"></script>
<script src="js/copy-code.js"></script>
<script src="js/theme.js"></script>
<script src="js/drawer.js"></script>
<script src="js/pages.js"></script>
<script src="js/pwa.js"></script>
<script src="js/main.js"></script>
```

---

16. Updated js/main.js (bootstrap only)

```javascript
/* ============================================================
   AmkyawDev Bot Documentary — Bootstrap
   ============================================================ */
window.addEventListener('DOMContentLoaded', () => {
  Theme.init();
  Drawer.init();
  Search.init();
  PWA.init();
  Router.init();

  // Re-inject copy buttons after every route render
  const origRender = Router._render.bind(Router);
  Router._render = (name, param) => {
    origRender(name, param);
    setTimeout(() => CopyCode.inject(), 80);
  };

  // Nav clicks
  document.querySelectorAll('.nav-item, .mb-item').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      if (el.dataset.route) Router.go(el.dataset.route);
      Drawer.close();
    });
  });
});
```

---

📊 Final Structure Summary

```
Total files: ~40
├─ HTML shell       : 2  (index, 404)
├─ Config/SEO       : 4  (.nojekyll, manifest, robots, sitemap)
├─ PWA              : 1  (sw.js)
├─ CSS              : 6  (style, pixel-nav, responsive, animations, code-block, search)
├─ JS core          : 8  (main, router, theme, drawer, progress, search, copy-code, pwa)
├─ JS pages/data    : 4  (pages, lessons, categories, docs)
├─ Assets           : 10+ (favicon, icons, screenshots)
└─ Docs             : 3  (README, CONTRIBUTING, CHANGELOG)
```

---

🚀 Deploy Commands

```bash
# 1. Folder တည်ဆောက်
mkdir -p amkyawdev-bot-documentary/{css,js,assets/{favicon,icons/lesson-icons,screenshots},docs}
cd amkyawdev-bot-documentary

# 2. Files ဖန်တီး (အထက်ပါ code များထည့်)

# 3. Git push
git init
git add .
git commit -m "init: AmkyawDev Bot Documentary v2"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/amkyawdev-bot-documentary.git
git push -u origin main

# 4. GitHub → Settings → Pages → Source: main / root → Save
# → https://YOUR_USERNAME.github.io/amkyawdev-bot-documentary/
```

---

ဒီ v2 structure က v1 ထက် production-ready ဖြစ်ပြီး — offline PWA, progress tracking, search, copy-code, SPA fallback အားလုံး ပါဝင်ပါတယ်။ နောက်ထပ် feature ထပ်ဖြည့်ချင်ရင် js/data/lessons.js မှာ lesson အသစ်ထည့်ရုံနဲ့ auto ပေါ်လာမှာပါ။