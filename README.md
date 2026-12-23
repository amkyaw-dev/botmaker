# 🤖 AmkyawDev Bot Documentary

Telegram Bot ကို **Python** နဲ့ အဆင့်ဆင့် တည်ဆောက်နည်း — **Bot လုပ်နည်း 30 မျိုး** + **သင်ခန်းစာ 30 ခု** ပါဝင်သော Documentary SPA တစ်ခုဖြစ်ပါတယ်။

## ✨ Features

- 🤖 **Bot လုပ်နည်း 30 မျိုး** — Downloader, AI, Voice/TTS, Screenshot, Wikipedia, Image Editor, Subtitle, Calculator, Moderation, Feedback …
- 📚 **Lesson 30 ခု** — Category 5 ခုဖြင့် (Basics → Deploy & Security)
- 🎓 **Teacher-style Structure** — သင်ယူပြီးရင် ရနိုင်မည့်အချက် → လိုအပ်ချက် → Flow/Steps → Code → စမ်းသပ်ခြင်း → အဖြစ်များသော အမှား → အနှစ်ချုပ်
- 🎨 **Warm Editorial Design** — Day = Gray / Night = Smooth Black, Terracotta accent
- 🧩 **SVG Icons** — icon / button / menu အားလုံး inline SVG
- 🚀 **PWA** — Service Worker + Manifest (offline, install လုပ်နိုင်)
- 🔍 **Search** — ⌘K / Ctrl+K shortcut ဖြင့် သင်ခန်းစာရှာနိုင်
- ✅ **Progress Tracking** — localStorage ဖြင့် lesson မှတ်သားခြင်း
- 📋 **Copy Code** — code block တိုင်းတွင် copy button
- 🌙 **Theme Toggle** — Day (Gray) / Night (Smooth Black)
- 📲 **Responsive** — Mobile drawer + bottom nav
- 🔗 **SPA fallback** — 404.html

## 🗂 Project Structure

```
├── index.html            # SPA shell
├── 404.html              # SPA fallback
├── manifest.json         # PWA manifest
├── sw.js                 # Service Worker
├── css/                  # Styles (base, pixel-nav, responsive, …)
├── js/
│   ├── main.js           # Bootstrap
│   ├── router.js         # Hash router
│   ├── pages.js          # Page renderers
│   ├── icons.js          # SVG icon system
│   ├── theme.js, drawer.js, progress.js, search.js, …
│   └── data/             # bots.js (30), lessons.js (30), categories.js, docs.js
└── assets/               # favicon, icons, screenshots
```

## 🚀 Deploy (GitHub Pages)

```bash
git init
git add .
git commit -m "init: AmkyawDev Bot Documentary"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/amkyawdev-bot-documentary.git
git push -u origin main
```

GitHub → Settings → Pages → Source: `main` / root → Save

## 🖥 Local Development

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## 📝 License

MIT © AmkyawDev
