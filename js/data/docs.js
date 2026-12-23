/* ============================================================
   Docs content — AmkyawDev Bot Documentary
   ============================================================ */
const DOCS = [
  {
    "slug": "about",
    "icon": "📘",
    "title": "Project အကြောင်း",
    "desc": "AmkyawDev Bot Documentary ဆိုတာ ဘာလဲ",
    "blocks": [
      {
        "type": "h2",
        "text": "နိဒါန်း"
      },
      {
        "type": "p",
        "text": "AmkyawDev Bot Documentary ဟာ Telegram Bot ကို Python နဲ့ အဆင့်ဆင့် တည်ဆောက်နည်းကို မှတ်တမ်းတင်ထားတဲ့ သင်ခန်းစာစုံ စာအုပ်လေးတစ်အုပ် ဖြစ်ပါတယ်။ အခြေခံကနေ deploy အထိ — lesson 30 ခုကို category (5) ခုဖြင့် စီစဉ်ထားပါတယ်။"
      },
      {
        "type": "h2",
        "text": "သင်ခန်းစာ အမျိုးအစားများ"
      },
      {
        "type": "list",
        "items": [
          "🤖 Bot အခြေခံ (Lesson 1-10) — Telegram Bot API, python-telegram-bot အခြေခံ",
          "⌨️ Keyboard & Menu (11-15) — Reply/Inline keyboard, callback",
          "🗄️ Database (16-20) — SQLite, ORM, conversation",
          "⚡ Advanced (21-25) — Webhooks, JobQueue, Payments",
          "🚀 Deploy & Security (26-30) — Hosting, systemd, secrets, monitoring"
        ]
      },
      {
        "type": "tip",
        "text": "Lesson တစ်ခုခုကို ဖတ်ပြီးတိုင်း 'Done' မှတ်သားနိုင်ပြီး progress bar မှာ ရာခိုင်နှုန်း အလိုအလျောက် တွက်ပေးပါတယ်။"
      },
      {
        "type": "h2",
        "text": "အသုံးပြုနိုင်တဲ့ အရာများ"
      },
      {
        "type": "list",
        "items": [
          "⌘K / Ctrl+K — သင်ခန်းစာ အမြန်ရှာရန်",
          "🌙 Theme toggle — light/dark",
          "📋 Code block တိုင်းမှာ copy button",
          "🔍 Search — title / description အလိုက်",
          "📴 PWA — install လုပ်ပြီး offline ဖတ်နိုင်"
        ]
      }
    ]
  },
  {
    "slug": "getting-started",
    "icon": "🚀",
    "title": "စတင်နည်း",
    "desc": "သင်ခန်းစာတွေကို ဘယ်လို စဖတ်မလဲ",
    "blocks": [
      {
        "type": "h2",
        "text": "အကြံပြုလမ်းကြောင်း"
      },
      {
        "type": "p",
        "text": "Lesson တွေကို sequence အတိုင်း 1 → 30 ဖတ်သွားတာ အကောင်းဆုံးပါ။ နည်းပညာနောက်ခံ မလိုအပ်ခင်အဆင့်ကနေ စပြီး ရှင်းရှင်းလင်းလင်း လိုက်လျှောက်နိုင်ပါတယ်။"
      },
      {
        "type": "list",
        "items": [
          "Lesson 1-5 — Bot ဆိုတာဘာလဲ, Token ရယူခြင်း, echo bot",
          "Lesson 6-10 — Command / Message handler, error handling",
          "Lesson 11-15 — Keyboard & interaction",
          "Lesson 16-20 — Data သိမ်းခြင်း",
          "Lesson 21-25 — Advanced topics",
          "Lesson 26-30 — Deploy & security"
        ]
      },
      {
        "type": "h2",
        "text": "Practice အကြံပြုချက်"
      },
      {
        "type": "list",
        "items": [
          "Lesson တစ်ခုကို ဖတ်ပြီး code ကို ကိုယ်တိုင်ပြန်ရိုက်သင့်ပါတယ်",
          "Copy-paste ထက် keyboard နဲ့ ရိုက်ခြင်းက ပိုမှတ်မိပါတယ်",
          "BotFather ကနေ test bot အသစ်ဖန်တီးပြီး လေ့ကျင့်ပါ",
          "Python virtual environment သုံးပြီး dependencies သီးသန့်ထားပါ"
        ]
      },
      {
        "type": "warn",
        "text": "Real token တွေကို code example ထဲ မထည့်ပါနဲ့ — YOUR_TOKEN placeholder နဲ့ အစားထိုးပါ။"
      },
      {
        "type": "tip",
        "text": "Progress ကို localStorage မှာ သိမ်းပါတယ် — browser တစ်ခုတည်းမှာတော့ မှတ်မိနေမှာပါ။ Clear data လုပ်ရင် reset ဖြစ်သွားပါမယ်။"
      }
    ]
  },
  {
    "slug": "changelog",
    "icon": "🗃️",
    "title": "Changelog",
    "desc": "အသစ်ပြောင်းလဲမှုများ",
    "blocks": [
      {
        "type": "h2",
        "text": "v2.0.0 — 2024"
      },
      {
        "type": "list",
        "items": [
          "✨ Progress tracking (localStorage) — lesson တွေမှာ Done mark ပြုလုပ်နိုင်",
          "✨ Search — title/description အလိုက် ရှာနိုင် (⌘K)",
          "✨ Copy-code button — code block တိုင်းမှာ",
          "✨ PWA — manifest + service worker (offline)",
          "✨ SPA fallback — 404.html",
          "✨ Theme toggle — light / dark",
          "✨ 30 lessons + 5 categories အပြည့်",
          "✨ Docs page များ"
        ]
      },
      {
        "type": "h2",
        "text": "v1.0.0 — (ကနဦး)"
      },
      {
        "type": "p",
        "text": "SPA shell + lesson list + hash router အခြေခံကို စတင်တည်ဆောက်ခဲ့ပါတယ်။"
      }
    ]
  }
];
