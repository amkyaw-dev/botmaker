# 🫶 Contributing

AmkyawDev Bot Documentary ကို တိုးတက်အောင် ပံ့ပိုးကူညီလိုသူများအတွက် လမ်းညွှန်။

## Lesson အသစ်ထည့်ခြင်း

1. `js/data/lessons.js` ကို ဖွင့်ပါ
2. `LESSONS` array ထဲ object အသစ် append လုပ်ပါ
3. `id`, `title`, `desc`, `duration`, `blocks` များ ပြည့်စုံရမည်
4. `blocks` ထဲ content type များ — `h2`, `p`, `list`, `code`, `tip`, `warn`

```
{ id: 31, icon: "🧪", title: "…", desc: "…", duration: 15,
  blocks: [ { type: "p", text: "…" } ] }
```

## Code Style

- JS — 2-space indent, single quotes
- CSS — custom properties (variables) သုံးပါ
- Burmese + English text ရောသုံးနိုင်ပါသည်

## Run checks

```bash
# JS syntax
node --check js/data/lessons.js
node --check js/main.js
```
