/* ============================================================
   30 Bot လုပ်နည်းများ — AmkyawDev Bot Documentary (teacher edition)
   ============================================================ */
const BOTS = [
  {
    "id": 1,
    "icon": "youtube",
    "title": "YouTube Downloader Bot",
    "desc": "YouTube video / Shorts ကို link ပို့ပြီး download လုပ်ပေးတဲ့ bot",
    "duration": 25,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "သုံးသူက YouTube link ပို့လိုက်လျှင် video သို့ audio ကို ဒေါင်းလုဒ်လုပ်ပြီး ပြန်ပို့ပေးသော bot ဖြစ်သည်။ နောက်ကွယ်တွင် yt-dlp ကို အသုံးပြုသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Link ကို Regex ဖြင့် ရှာဖွေနိုင်မယ်",
          "yt-dlp ဖြင့် video ဒေါင်းလုဒ်လုပ်နိုင်မယ်",
          "ဒေါင်းလုဒ်ထားသော file ကို reply_video ဖြင့် ပို့နိုင်မယ်",
          "temp file ကို ရှင်းလင်းနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 5, 8 — MessageHandler / filters",
          "သင်ခန်းစာ 28 — token ကို .env တွင် သိမ်းခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "သုံးသူပို့သော message ထဲတွင် YouTube link ပါမပါ Regex ဖြင့် စစ်သည်",
          "yt-dlp ဖြင့် video ကို /tmp သို့ ဒေါင်းလုဒ်လုပ်သည်",
          "ဒေါင်းလုဒ်ပြီးလျှင် reply_video ဖြင့် သုံးသူထံ ပို့သည်",
          "ပို့ပြီးလျှင် temp file ကို ဖျက်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ လိုအပ်သည့် Package"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-telegram-bot yt-dlp\n# ffmpeg ကို system တွင် install လုပ်ပါ (audio ဖြတ်ရန်)"
      },
      {
        "type": "h2",
        "text": "၃။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import re, os, asyncio\nimport yt_dlp\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nURL_RE = re.compile(r\"https?://(www\\.)?(youtube\\.com|youtu\\.be)\\S+\")\n\nasync def handle(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    m = URL_RE.search(update.message.text or \"\")\n    if not m:\n        await update.message.reply_text(\"YouTube link ပို့ပေးပါ\")\n        return\n\n    await update.message.reply_text(\"ဒေါင်းလုဒ် လုပ်နေသည်...\")\n    out = f\"/tmp/{update.effective_user.id}.mp4\"\n    opts = {\"outtmpl\": out, \"format\": \"bv*[height<=480]+ba/b\",\n            \"quiet\": True, \"noplaylist\": True}\n    try:\n        await asyncio.to_thread(lambda: yt_dlp.YoutubeDL(opts).download([m.group(0)]))\n        if os.path.exists(out):\n            with open(out, \"rb\") as f:\n                await update.message.reply_video(f, caption=\"AmkyawDev Bot\")\n            os.remove(out)\n        else:\n            await update.message.reply_text(\"ဒေါင်းလုဒ် မအောင်မြင်ပါ\")\n    except Exception:\n        await update.message.reply_text(\"Link မမှန်ကန်ပါ သို့မဟုတ် ဒေါင်းလုဒ် မရနိုင်ပါ\")\n\napp = ApplicationBuilder().token(TOKEN).build()\napp.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle))\napp.run_polling()"
      },
      {
        "type": "h2",
        "text": "၄။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "python bot.py run",
          "YouTube link တစ်ခု ပို့ပါ",
          "bot က video ပြန်ပို့ကြောင်း စစ်ပါ",
          "/tmp ထဲတွင် file မကျန်ကြောင်း စစ်ပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "ffmpeg မတပ်ဆင်ထားလျှင် format merge မအောင်မြင်",
          "yt-dlp အဟောင်းဖြစ်လျှင် YouTube ပြောင်းလဲမှုကြောင့် မရနိုင် → pip install -U yt-dlp",
          "asyncio.to_thread မသုံးလျှင် event loop ပိတ်ဆို့နိုင်",
          "download size ကြီးလျှင် Telegram limit (50MB) ကျော်နိုင်"
        ]
      },
      {
        "type": "tip",
        "text": "size ကြီးလျှင် audio-only (mp3) ကို ရွေးပေးခြင်းဖြင့် limit ကျော်ခြင်းကို ရှောင်နိုင်သည်။"
      },
      {
        "type": "warn",
        "text": "အများသုံး bot တွင် copyright ကို လေးစားပါ။ ကိုယ်ပိုင်အသုံးအတွက်သာ ကန့်သတ်ထားခြင်းက ပိုလုံခြုံသည်။"
      },
      {
        "type": "summary",
        "items": [
          "Regex ဖြင့် link ကို ရှာသည်",
          "yt-dlp ကို asyncio.to_thread ဖြင့် run သည်",
          "reply_video ဖြင့် ပြန်ပို့ပြီး temp file ဖျက်သည်",
          "yt-dlp ကို မကြာခဏ update လုပ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "yt-dlp ကို ပုံမှန် update လုပ်ပါ (pip install -U yt-dlp)",
          "asyncio.to_thread ဖြင့် blocking download ကို event loop မပိတ်ဆို့စေရ",
          "size limit စစ်ပြီး quality / audio-only ကန့်သတ်ပါ",
          "Temp file ကို အမြဲ ဖျက်ပါ (try/finally)"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "Link တစ်ခုမှာ quality ရွေးနိုင်အောင် inline button ထည့်ပါ",
          "သုံးသူတစ်ဦးချင်း cooldown 5 စက္ကန့် ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Video က 50MB ကျော်လျှင်? → A: audio (mp3) သို့ 360p ရွေးပေးပါ",
          "Q: Playlist link ပို့ရင်? → A: noplaylist=True ထားပါ; playlist ကို handle လုပ်လိုလျှင် extract_info(download=False) သုံးပါ"
        ]
      }
    ]
  },
  {
    "id": 2,
    "icon": "tiktok",
    "title": "TikTok Downloader Bot",
    "desc": "TikTok video ကို watermark မပါဘဲ download လုပ်ပေးတဲ့ bot",
    "duration": 25,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "TikTok link ကို လက်ခံပြီး watermark မပါသော video ကို ဒေါင်းလုဒ်လုပ်ကာ ပြန်ပို့ပေးသော bot ဖြစ်သည်။ yt-dlp သည် TikTok ကို တိုက်ရိုက် ထောက်ပံ့သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "TikTok link (tiktok.com / vm.tiktok.com) ကို ဖမ်းနိုင်မယ်",
          "yt-dlp ဖြင့် watermark မပါသော video ရယူနိုင်မယ်",
          "Video ကို reply_video ဖြင့် ပို့နိုင်မယ်",
          "link မမှန်လျှင် သုံးသူကို အသိပေးနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 5, 8 — MessageHandler / filters"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "TikTok link ကို Regex ဖြင့် ရှာသည်",
          "yt-dlp ဖြင့် best format ကို ဒေါင်းလုဒ်လုပ်သည်",
          "file ကို reply_video ဖြင့် ပို့သည်",
          "temp file ကို ဖျက်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import re, os, asyncio\nimport yt_dlp\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nTIKTOK_RE = re.compile(r\"https?://(www\\.|vm\\.)?tiktok\\.com/\\S+\")\n\nasync def handle(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    m = TIKTOK_RE.search(update.message.text or \"\")\n    if not m:\n        await update.message.reply_text(\"TikTok link ပို့ပါ\")\n        return\n\n    out = f\"/tmp/tt_{update.effective_user.id}.mp4\"\n    opts = {\"outtmpl\": out, \"format\": \"best\", \"quiet\": True}\n    try:\n        await asyncio.to_thread(lambda: yt_dlp.YoutubeDL(opts).download([m.group(0)]))\n        if os.path.exists(out):\n            await update.message.reply_video(open(out, \"rb\"))\n            os.remove(out)\n        else:\n            await update.message.reply_text(\"video မရနိုင်ပါ\")\n    except Exception:\n        await update.message.reply_text(\"Link မမှန်ကန်ပါ\")"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "TikTok link ပို့ပါ",
          "watermark မပါသော video ပြန်ရမည်",
          "link မမှန်လျှင် error message ရမည်"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "yt-dlp အဟောင်းဖြစ်လျှင် TikTok extractor မလုပ်နိုင် → pip install -U yt-dlp",
          "short link (vm.tiktok.com) ကို regex မကိုက်လျှင် pattern ကို ချဲ့ပါ",
          "download size ကြီးလျှင် Telegram limit ကျော်နိုင်"
        ]
      },
      {
        "type": "tip",
        "text": "TikTok link အမြန်ပြောင်းလဲနေသောကြောင့် yt-dlp ကို မကြာခဏ update လုပ်ပါ။"
      },
      {
        "type": "warn",
        "text": "အများသုံး bot တွင် cooldown (rate limit) ထားပါ — server disk နှင့် bandwidth ပြည့်နိုင်သည်။"
      },
      {
        "type": "summary",
        "items": [
          "TikTok link ကို Regex ဖြင့် ဖမ်းသည်",
          "yt-dlp best format ဖြင့် ဒေါင်းလုဒ်လုပ်သည်",
          "reply_video ဖြင့် ပို့သည်",
          "yt-dlp ကို အမြဲ update လုပ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "yt-dlp ကို update ထားပါ (TikTok extractor အမြန်ပြောင်းသည်)",
          "short link (vm.tiktok.com) ပါ Regex ကိုက်စေရမည်",
          "Cooldown ထားပြီး disk / bandwidth ကို ကာကွယ်ပါ",
          "Watermark မပါသော format ကို သေချာရွေးပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "/tt <link> command ဖြင့် ခေါ်နိုင်အောင် လုပ်ပါ",
          "ဒေါင်းလုဒ် စတင်/ပြီးဆုံး progress message ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Link ကို Regex မကိုက်ရင်? → A: pattern ကို ချဲ့ပါ (www., vm., vt. စသည်)",
          "Q: Video မရနိုင်ရင်? → A: private / region-block content ဖြစ်နိုင်သည် — သုံးသူကို ပြောပါ"
        ]
      }
    ]
  },
  {
    "id": 3,
    "icon": "instagram",
    "title": "Instagram Downloader Bot",
    "desc": "Instagram Reel / Photo / Post download လုပ်ပေးတဲ့ bot",
    "duration": 22,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "Instagram post / Reel link ပို့လိုက်လျှင် media ကို ဒေါင်းလုဒ်လုပ်ပြီး ပြန်ပို့ပေးသော bot ဖြစ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Instagram link ကို စစ်ဆေးနိုင်မယ်",
          "yt-dlp ဖြင့် media ရယူနိုင်မယ်",
          "photo / video အလိုက် မှန်ကန်စွာ reply လုပ်နိုင်မယ်",
          "login လိုသော post အတွက် error ပြနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 5, 8 — MessageHandler / filters"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "link ကို Regex ဖြင့် စစ်သည်",
          "yt-dlp ဖြင့် media ကို /tmp သို့ ဒေါင်းလုဒ်လုပ်သည်",
          "extension အလိုက် reply_video / reply_photo ရွေးသည်",
          "temp file ဖျက်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import re, os, asyncio\nimport yt_dlp\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nIG_RE = re.compile(r\"https?://(www\\.)?instagram\\.com/\\S+\")\n\nasync def handle(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    m = IG_RE.search(update.message.text or \"\")\n    if not m:\n        await update.message.reply_text(\"Instagram link ပို့ပါ\")\n        return\n\n    uid = update.effective_user.id\n    opts = {\"outtmpl\": f\"/tmp/ig_{uid}.%(ext)s\", \"quiet\": True}\n    await asyncio.to_thread(lambda: yt_dlp.YoutubeDL(opts).download([m.group(0)]))\n\n    for name in os.listdir(\"/tmp\"):\n        if name.startswith(f\"ig_{uid}.\"):\n            path = os.path.join(\"/tmp\", name)\n            if name.endswith((\".mp4\", \".mov\")):\n                await update.message.reply_video(open(path, \"rb\"))\n            else:\n                await update.message.reply_photo(open(path, \"rb\"))\n            os.remove(path)"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "Reel link ပို့ → video ပြန်ရမည်",
          "Photo post link ပို့ → ပုံ ပြန်ရမည်",
          "private link ပို့ → error message ရမည်"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "private account / login-required post ကို မရနိုင်ပါ",
          "extension (.jpg/.webp) အလိုက် reply အမျိုးအစား ရွေးရမည်",
          "yt-dlp အဟောင်းဖြစ်လျှင် extractor error ဖြစ်နိုင်သည်"
        ]
      },
      {
        "type": "tip",
        "text": "အများသုံး post များသာ ရရှိနိုင်သည် — private / login-required content ကို လက်မခံပါနှင့်။"
      },
      {
        "type": "warn",
        "text": "Instagram ၏ Terms of Service ကို လေးစားပါ။ ကိုယ်ပိုင်အသုံးအတွက်သာ ကန့်သတ်ထားခြင်းက ပိုလုံခြုံသည်။"
      },
      {
        "type": "summary",
        "items": [
          "Instagram link ကို Regex ဖြင့် စစ်သည်",
          "yt-dlp ဖြင့် media ဒေါင်းလုဒ်လုပ်သည်",
          "extension အလိုက် photo / video ရွေးပို့သည်",
          "private content ကို မရနိုင်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "Private / login-required post ကို လက်မခံပါနှင့်",
          "Extension (.jpg/.webp) အလိုက် reply_photo / reply_video ရွေးပါ",
          "Temp file ကို user id prefix ဖြင့် ခွဲပြီး ရှင်းပါ",
          "yt-dlp ကို update ထားပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "Carousel (ပုံများစွာ) ကို send_media_group ဖြင့် ပို့ပါ",
          "Story link ကို စမ်းပြီး လိုအပ်သော error message ပြပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Private account post ရရင်? → A: မရနိုင်ပါ — login cookie လိုသည်; မလုပ်သင့်ပါ",
          "Q: Story download လုပ်လိုရင်? → A: login cookie လိုနိုင်သည် — ToS ကို လေးစားပါ"
        ]
      }
    ]
  },
  {
    "id": 4,
    "icon": "facebook",
    "title": "Facebook Video Downloader Bot",
    "desc": "Facebook video / Reel download လုပ်ပေးတဲ့ bot",
    "duration": 20,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "Facebook video link ကို လက်ခံပြီး ဒေါင်းလုဒ်လုပ်ပေးသော bot ဖြစ်သည်။ yt-dlp ဖြင့် အလွယ်တကူ ဆောင်ရွက်နိုင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Facebook video link ကို ဖမ်းနိုင်မယ်",
          "yt-dlp ဖြင့် video ဒေါင်းလုဒ်လုပ်နိုင်မယ်",
          "quality ကို သင့်တင့်စွာ ရွေးနိုင်မယ်",
          "video ကို reply_video ဖြင့် ပို့နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 5, 8 — MessageHandler / filters"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "fb watch / reel link ကို Regex ဖြင့် ရှာသည်",
          "yt-dlp ဖြင့် 480p အောက် video ကို ဒေါင်းလုဒ်လုပ်သည်",
          "video ကို reply_video ဖြင့် ပို့သည်",
          "temp file ကို ဖျက်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import re, os, asyncio\nimport yt_dlp\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nFB_RE = re.compile(r\"https?://(www\\.|m\\.|web\\.)?facebook\\.com/\\S+\")\n\nasync def handle(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    m = FB_RE.search(update.message.text or \"\")\n    if not m:\n        await update.message.reply_text(\"Facebook video link ပို့ပါ\")\n        return\n\n    out = f\"/tmp/fb_{update.effective_user.id}.mp4\"\n    opts = {\"outtmpl\": out, \"format\": \"best[height<=480]/best\", \"quiet\": True}\n    try:\n        await asyncio.to_thread(lambda: yt_dlp.YoutubeDL(opts).download([m.group(0)]))\n        if os.path.exists(out):\n            await update.message.reply_video(open(out, \"rb\"))\n            os.remove(out)\n        else:\n            await update.message.reply_text(\"video မရနိုင်ပါ\")\n    except Exception:\n        await update.message.reply_text(\"Link မမှန်ကန်ပါ\")"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "Facebook video link ပို့ပါ",
          "video ပြန်ရမည်",
          "link မမှန်လျှင် error message ရမည်"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "Facebook က platform ကို အမြန်ပြောင်းလဲနိုင် → yt-dlp update လုပ်ထားပါ",
          "private / group video ကို မရနိုင်ပါ",
          "format မမှန်လျှင် download error ဖြစ်နိုင်သည်"
        ]
      },
      {
        "type": "tip",
        "text": "quality ကို height<=480 ဖြင့် ကန့်သတ်ထားခြင်းက file size ကို ထိန်းချုပ်ပေးသည်။"
      },
      {
        "type": "warn",
        "text": "Facebook ၏ Terms of Service ကို လေးစားပါ — ကိုယ်ပိုင်အသုံးအတွက်သာ ကန့်သတ်ထားပါ။"
      },
      {
        "type": "summary",
        "items": [
          "Facebook link ကို Regex ဖြင့် ဖမ်းသည်",
          "yt-dlp ဖြင့် 480p video ဒေါင်းလုဒ်လုပ်သည်",
          "reply_video ဖြင့် ပို့သည်",
          "yt-dlp ကို update လုပ်ထားပါ"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "height<=480 ကန့်သတ်ခြင်းဖြင့် size ထိန်းချုပ်ပါ",
          "yt-dlp ကို update ထားပါ (Facebook ပြောင်းလဲမှု များသည်)",
          "Private / group video ကို လက်မခံပါနှင့်",
          "Cooldown ထားပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "Quality ရွေးနိုင်သည့် inline button ထည့်ပါ",
          "watch / reel link နှစ်မျိုး စမ်းပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Video မရနိုင်ရင်? → A: Private / login wall ဖြစ်နိုင်သည်",
          "Q: အသံ မပါရင်? → A: format merge လိုသည် — ffmpeg တပ်ဆင်ထားပါ"
        ]
      }
    ]
  },
  {
    "id": 5,
    "icon": "music",
    "title": "MP3 / Music Downloader Bot",
    "desc": "YouTube ကနေ MP3 (audio only) ဖြတ်ပေးတဲ့ bot",
    "duration": 22,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "YouTube link ကို audio-only (MP3) အဖြစ် ပြောင်းပြီး ပို့ပေးသော bot ဖြစ်သည်။ ffmpeg လိုအပ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "format = bestaudio ဖြင့် audio ရယူနိုင်မယ်",
          "FFmpegExtractAudio ဖြင့် MP3 ပြောင်းနိုင်မယ်",
          "reply_audio ဖြင့် ပို့နိုင်မယ်",
          "temp file ကို ရှင်းလင်းနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 8 — MessageHandler",
          "ffmpeg တပ်ဆင်ထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "YouTube link ကို ရှာသည်",
          "bestaudio ဖြင့် ဒေါင်းလုဒ်လုပ်ပြီး FFmpeg ဖြင့် MP3 ပြောင်းသည်",
          "MP3 file ကို reply_audio ဖြင့် ပို့သည်",
          "temp file ဖျက်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ လိုအပ်သည့် Package"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-telegram-bot yt-dlp\n# ffmpeg (system) install လုပ်ပါ"
      },
      {
        "type": "h2",
        "text": "၃။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import os, asyncio\nimport yt_dlp\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nasync def to_mp3(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    url = (update.message.text or \"\").strip()\n    if not url.startswith(\"http\"):\n        await update.message.reply_text(\"YouTube link ပို့ပါ\")\n        return\n\n    uid = update.effective_user.id\n    opts = {\n        \"outtmpl\": f\"/tmp/{uid}.%(ext)s\",\n        \"format\": \"bestaudio/best\",\n        \"postprocessors\": [{\n            \"key\": \"FFmpegExtractAudio\",\n            \"preferredcodec\": \"mp3\",\n            \"preferredquality\": \"192\",\n        }],\n        \"quiet\": True,\n    }\n    await asyncio.to_thread(lambda: yt_dlp.YoutubeDL(opts).download([url]))\n\n    mp3 = f\"/tmp/{uid}.mp3\"\n    if os.path.exists(mp3):\n        await update.message.reply_audio(open(mp3, \"rb\"), title=\"AmkyawDev\")\n        os.remove(mp3)\n    else:\n        await update.message.reply_text(\"MP3 မရနိုင်ပါ\")"
      },
      {
        "type": "h2",
        "text": "၄။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "YouTube link ပို့ပါ",
          "audio player ဖြင့် MP3 ပြန်ရမည်",
          "bitrate 192k ဖြစ်ကြောင်း စစ်ပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "ffmpeg မရှိလျှင် postprocessor error ဖြစ်သည်",
          "preferredcodec မှားလျှင် extension မမှန်",
          "audio size ကြီးလျှင် Telegram limit ကျော်နိုင်သည်"
        ]
      },
      {
        "type": "tip",
        "text": "preferredquality = 192 သတ်မှတ်ခြင်းက အရည်အသွေးနှင့် file size ကို သင့်တင့်စွာ ထိန်းချုပ်ပေးသည်။"
      },
      {
        "type": "summary",
        "items": [
          "format = bestaudio ဖြင့် audio ရယူသည်",
          "FFmpegExtractAudio ဖြင့် MP3 ပြောင်းသည်",
          "reply_audio ဖြင့် ပို့သည်",
          "ffmpeg မဖြစ်မနေ လိုသည်"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "ffmpeg ကို system တွင် တပ်ဆင်ထားရမည်",
          "preferredquality=192 ဖြင့် အရည်အသွေး / size ချိန်ညှိပါ",
          "Size limit စစ်ပြီး ရှည်သော video ကို ကန့်သတ်ပါ",
          "Temp file ကို အမြဲ ဖျက်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "MP3 ထဲတွင် title / artist metadata ထည့်ပါ",
          "Audio-only playlist ကို ကန့်သတ်ပြီး စမ်းပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: ffmpeg error ဖြစ်ရင်? → A: ffmpeg မတပ်ဆင်ထားလို့ — sudo apt install ffmpeg",
          "Q: File ကြီးလွန်လျှင်? → A: bitrate လျှော့ပါ သို့မဟုတ် အပိုင်းခွဲပါ"
        ]
      }
    ]
  },
  {
    "id": 6,
    "icon": "sparkles",
    "title": "AI Chat Bot (ChatGPT / Gemini)",
    "desc": "AI API ချိတ်ဆက်ပြီး ပြန်ဖြေတဲ့ chat bot",
    "duration": 25,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "Telegram bot ကို LLM API (OpenAI / Gemini) နှင့် ချိတ်ဆက်ပြီး သုံးသူ၏ မေးခွန်းကို AI ဖြင့် ပြန်ဖြေသော bot ဖြစ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "AI API key ကို .env တွင် သိမ်းနိုင်မယ်",
          "async API call လုပ်နိုင်မယ်",
          "AI ပြန်ဖြေချက်ကို reply လုပ်နိုင်မယ်",
          "error / timeout ကို ကိုင်တွယ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 5, 9 — handler နှင့် error handling",
          "OpenAI (သို့) Gemini API key"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "သုံးသူ message ကို ရယူသည်",
          "AI API ကို ခေါ်သည်",
          "ပြန်လာသော answer ကို reply လုပ်သည်",
          "error / timeout ကို သုံးသူအား အသိပေးသည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ လိုအပ်သည့် Package"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-telegram-bot openai python-dotenv"
      },
      {
        "type": "h2",
        "text": "၃။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import os\nfrom openai import AsyncOpenAI\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nclient = AsyncOpenAI(api_key=os.getenv(\"OPENAI_API_KEY\"))\n\nasync def ai_reply(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    prompt = (update.message.text or \"\").strip()\n    if not prompt:\n        return\n    try:\n        res = await client.chat.completions.create(\n            model=\"gpt-4o-mini\",\n            messages=[{\"role\": \"user\", \"content\": prompt}],\n        )\n        answer = res.choices[0].message.content or \"ပြန်ဖြေမရပါ\"\n        await update.message.reply_text(answer[:4000])\n    except Exception:\n        await update.message.reply_text(\"AI ချိတ်ဆက်မရပါ။ နောက်မှ ပြန်စမ်းပါ\")"
      },
      {
        "type": "h2",
        "text": "၄။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "OPENAI_API_KEY ကို .env တွင် ထည့်ပါ",
          "bot ကို run ပါ",
          "မေးခွန်းတစ်ခု ပို့ပါ",
          "AI ပြန်ဖြေကြောင်း စစ်ပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "API key မရှိလျှင် AuthenticationError",
          "answer ရှည်လွန်လျှင် Telegram 4096 limit ကျော်နိုင် → slice [ :4000]",
          "quota ကုန်လျှင် 429 error ဖြစ်နိုင်",
          "await မသုံးလျှင် coroutine warning"
        ]
      },
      {
        "type": "warn",
        "text": "API key ကို .env ထဲထည့်ပြီး ဘယ်တော့မှ commit မလုပ်ပါနှင့်။ cost limit ကိုလည်း သတ်မှတ်ထားပါ။"
      },
      {
        "type": "tip",
        "text": "context (မှတ်ဉာဏ်) လိုချင်လျှင် per-user history ကို dict / database တွင် သိမ်းထားပါ။"
      },
      {
        "type": "summary",
        "items": [
          "AsyncOpenAI client ဖြင့် AI API ခေါ်သည်",
          "answer ကို 4000 စာလုံးအောက် ဖြတ် reply လုပ်သည်",
          "try/except ဖြင့် error ကို ကိုင်တွယ်သည်",
          "API key ကို .env တွင် လုံခြုံစွာ ထားပါ"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "API key ကို .env တွင် ထားပြီး cost limit သတ်မှတ်ပါ",
          "Answer ကို 4000 စာလုံးအောက် ဖြတ်ပါ (Telegram 4096 limit)",
          "Per-user cooldown ထားပြီး abuse ကာကွယ်ပါ",
          "Async client + try/except ဖြင့် error ကိုင်တွယ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "Per-user context history ကို user_data / DB တွင် သိမ်းပါ",
          "/reset command ဖြင့် မှတ်ဉာဏ်ကို ရှင်းနိုင်အောင် လုပ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Answer ရှည်လွန်းရင်? → A: slice [ :4000] ပြီး လိုအပ်လျှင် အပိုင်းခွဲ ပို့ပါ",
          "Q: API key မရှိရင်? → A: AuthenticationError ဖြစ်မည် — .env ကို စစ်ပါ"
        ]
      }
    ]
  },
  {
    "id": 7,
    "icon": "image",
    "title": "AI Image Generator Bot",
    "desc": "prompt ပေးရင် AI ပုံ ဖန်တီးပေးတဲ့ bot",
    "duration": 25,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "သုံးသူ၏ prompt ကို AI image API (OpenAI Images / Stability) သို့ ပို့ပြီး ရလာသော ပုံကို ပြန်ပို့ပေးသော bot ဖြစ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "prompt ကို စနစ်တကျ လက်ခံနိုင်မယ်",
          "image API ခေါ်နိုင်မယ်",
          "ရလာသော ပုံကို reply_photo ဖြင့် ပို့နိုင်မယ်",
          "cost / abuse ကို ကန့်သတ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 6 — async API call",
          "OpenAI API key"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "prompt ကို ရယူပြီး အရှည် ကန့်သတ်သည်",
          "image API ကို ခေါ်သည်",
          "ရလာသော URL / bytes ကို reply_photo ဖြင့် ပို့သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import os\nfrom openai import AsyncOpenAI\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nclient = AsyncOpenAI(api_key=os.getenv(\"OPENAI_API_KEY\"))\n\nasync def gen_image(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    prompt = (update.message.text or \"\").strip()[:1000]\n    if not prompt:\n        return\n    await update.message.reply_text(\"ပုံ ဖန်တီးနေသည်...\")\n    try:\n        res = await client.images.generate(\n            model=\"gpt-image-1\", prompt=prompt, size=\"1024x1024\")\n        await update.message.reply_photo(res.data[0].url)\n    except Exception:\n        await update.message.reply_text(\"ပုံ ဖန်တီးမရပါ\")"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "prompt တစ်ခု ပို့ပါ",
          "ပုံ ပြန်ရမည်",
          "prompt ရှည်လွန်လျှင် 1000 စာလုံးတွင် ဖြတ်ကြောင်း စစ်ပါ"
        ]
      },
      {
        "type": "warn",
        "text": "ပုံဖန်တီးခြင်းသည် ငွေကုန်ကျနိုင်သည် — user တစ်ဦးချင်း limit ထားပါ။"
      },
      {
        "type": "tip",
        "text": "prompt ကို 1000 စာလုံးအောက် ကန့်သတ်ထားခြင်းက abuse နှင့် cost ကို ကာကွယ်ပေးသည်။"
      },
      {
        "type": "summary",
        "items": [
          "prompt ကို ကန့်သတ်ပြီး image API ခေါ်သည်",
          "reply_photo ဖြင့် ပုံ ပို့သည်",
          "try/except ဖြင့် error ကိုင်တွယ်သည်",
          "cost limit ထားပါ"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "Prompt အရှည်ကို ကန့်သတ်ပါ (ဥပမာ 1000 စာလုံး)",
          "User တစ်ဦးချင်း image generation limit ထားပါ (cost ကာကွယ်)",
          "\"ဖန်တီးနေသည်...\" status message ပြပါ",
          "Error / content policy rejection ကို ယဉ်ကျေးစွာ ပြောပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "Prompt history / last prompt ကို သိမ်းထားပါ",
          "Size (1024x1024 / 512x512) ရွေးနိုင်အောင် inline button ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: ပုံ မဖန်တီးနိုင်ရင်? → A: content policy / quota / API error ဖြစ်နိုင်သည် — သုံးသူကို ရှင်းပြပါ",
          "Q: ငွေကုန်သက်သာအောင်? → A: prompt limit + per-user daily limit ထားပါ"
        ]
      }
    ]
  },
  {
    "id": 8,
    "icon": "translate",
    "title": "Translator Bot",
    "desc": "စာကို ဘာသာပြန်ပေးတဲ့ bot",
    "duration": 18,
    "level": "အလွယ်",
    "blocks": [
      {
        "type": "p",
        "text": "သုံးသူပို့သော စာကို အခြားဘာသာစကားသို့ ပြန်ပေးသော bot ဖြစ်သည်။ deep-translator ကို အသုံးပြုသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "ဘာသာစကား ရွေးချယ်မှု လုပ်နိုင်မယ်",
          "deep-translator ဖြင့် ဘာသာပြန်နိုင်မယ်",
          "ရလဒ်ကို reply လုပ်နိုင်မယ်",
          "error ကို ကိုင်တွယ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 12–13 — inline keyboard (ဘာသာစကား ရွေးရန်)"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "သုံးသူက ဘာသာစကားကို ရွေးသည် (inline button)",
          "စာကို GoogleTranslator ဖြင့် ဘာသာပြန်သည်",
          "ရလဒ်ကို reply လုပ်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ လိုအပ်သည့် Package"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-telegram-bot deep-translator"
      },
      {
        "type": "h2",
        "text": "၃။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from deep_translator import GoogleTranslator\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nasync def translate(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    text = (update.message.text or \"\").strip()\n    if not text:\n        return\n    try:\n        out = GoogleTranslator(source=\"auto\", target=\"en\").translate(text)\n        await update.message.reply_text(out or \"ဘာသာပြန်မရပါ\")\n    except Exception:\n        await update.message.reply_text(\"ဘာသာပြန်ခြင်း မအောင်မြင်ပါ\")"
      },
      {
        "type": "h2",
        "text": "၄။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "မြန်မာစာ ပို့ပါ",
          "English ဘာသာပြန် ပြန်ရမည်",
          "target ကို 'my' ပြောင်းပြီး စမ်းပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "internet မရှိလျှင် translate error",
          "text ရှည်လွန်လျှင် API limit ကျော်နိုင်သည်",
          "target language code မမှန် (en, my, th, ja ...)"
        ]
      },
      {
        "type": "tip",
        "text": "ဘာသာစကား ရွေးချယ်မှုကို InlineKeyboardButton ဖြင့် လုပ်ပါ — user experience ပိုကောင်းသည်။"
      },
      {
        "type": "summary",
        "items": [
          "GoogleTranslator(source='auto', target='en') ဖြင့် ဘာသာပြန်သည်",
          "target language ကို ရွေးချယ်နိုင်သည်",
          "try/except ဖြင့် error ကိုင်တွယ်သည်",
          "ရှည်သော စာကို အပိုင်းခွဲ ဘာသာပြန်နိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "Target language code များကို list ဖြင့် ကန့်သတ်ပါ (en, my, th, ja ...)",
          "ရှည်သော စာကို အပိုင်းခွဲ ဘာသာပြန်ပါ",
          "Try/except ဖြင့် network error ကိုင်တွယ်ပါ",
          "ဘာသာစကား ရွေးချယ်မှုကို inline keyboard ဖြင့် လုပ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "Inline button ဖြင့် ဘာသာစကား ရွေးနိုင်အောင် လုပ်ပါ",
          "မြန်မာ → English နှင့် English → မြန်မာ နှစ်လမ်းလုံး စမ်းပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: ဘာသာပြန် မရဘာကြောင့်လဲ? → A: internet / API limit / language code မမှန် ဖြစ်နိုင်သည်",
          "Q: Offline သုံးလိုရင်? → A: deep-translator သည် internet လိုသည်; offline အတွက် local model စဉ်းစားပါ"
        ]
      }
    ]
  },
  {
    "id": 9,
    "icon": "book",
    "title": "Dictionary / Word Bot",
    "desc": "စကားလုံးရဲ့ အဓိပ္ပာယ် ရှာပေးတဲ့ bot",
    "duration": 15,
    "level": "အလွယ်",
    "blocks": [
      {
        "type": "p",
        "text": "စကားလုံး ပို့လိုက်လျှင် အဓိပ္ပာယ်၊ အသံထွက်၊ ဥပမာ ဝါကျများကို ပြပေးသော bot ဖြစ်သည်။ dictionaryapi.dev (အခမဲ့) ကို အသုံးပြုသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "HTTP API ကို ခေါ်နိုင်မယ်",
          "JSON response ကို ဖတ်နိုင်မယ်",
          "အဓိပ္ပာယ်နှင့် ဥပမာကို ပြသနိုင်မယ်",
          "မတွေ့လျှင် error message ပြနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 5–6 — handler နှင့် message"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "စကားလုံးကို API မှာ query လုပ်သည်",
          "phonetic / meaning / example ကို ထုတ်ပြသည်",
          "မတွေ့လျှင် အသိပေးသည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ လိုအပ်သည့် Package"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-telegram-bot httpx"
      },
      {
        "type": "h2",
        "text": "၃။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import httpx\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nasync def define(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    word = (update.message.text or \"\").strip().lower()\n    if not word.isalpha():\n        await update.message.reply_text(\"စကားလုံး တစ်လုံးသာ ပို့ပါ\")\n        return\n\n    async with httpx.AsyncClient() as client:\n        r = await client.get(\n            f\"https://api.dictionaryapi.dev/api/v2/entries/en/{word}\")\n    if r.status_code != 200:\n        await update.message.reply_text(\"စကားလုံး မတွေ့ပါ\")\n        return\n\n    data = r.json()[0]\n    meaning = data[\"meanings\"][0]\n    await update.message.reply_text(\n        f\"{word}\\n{meaning['definition']}\\n\\n{meaning.get('example', '')}\")"
      },
      {
        "type": "h2",
        "text": "၄။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "စကားလုံးတစ်လုံး (ဥပမာ serendipity) ပို့ပါ",
          "အဓိပ္ပာယ် ပြန်ရမည်",
          "မရှိသော စကားလုံး ပို့ပါ → မတွေ့ပါ ဟု ရမည်"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "API limit (429) ဖြစ်နိုင် → cache လုပ်ပါ",
          "word ထဲတွင် space ပါလျှင် isalpha() false",
          "response format ပြောင်းလဲလျှင် try/except ထားပါ"
        ]
      },
      {
        "type": "tip",
        "text": "API response ကို cache လုပ်ထားရင် အမြန်ဆန်ပြီး API call သက်သာသည်။"
      },
      {
        "type": "summary",
        "items": [
          "dictionaryapi.dev ကို GET query လုပ်သည်",
          "JSON မှ definition / example ကို ထုတ်ပြသည်",
          "မတွေ့လျှင် error message ပြသည်",
          "cache လုပ်ခြင်းက API limit ကို ကာကွယ်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "Word ကို lowercase ပြောင်းပြီး isalpha() စစ်ပါ",
          "API response ကို cache လုပ်ပါ (rate limit ကာကွယ်)",
          "Definition + example မရှိလျှင် \"မတွေ့ပါ\" ပြောပါ",
          "Response format ပြောင်းလဲနိုင်သဖြင့် try/except ထားပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "အသံထွက် (phonetic) ပါ ပြပါ",
          "စကားလုံးအလိုက် cache dict တစ်ခု ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: API key လိုသလား? → A: dictionaryapi.dev သည် အခမဲ့ဖြစ်သည်",
          "Q: မြန်မာအဓိပ္ပာယ် ရသလား? → A: အခမဲ့ API သည် English သာ — မြန်မာအတွက် အခြား API / AI သုံးနိုင်သည်"
        ]
      }
    ]
  },
  {
    "id": 10,
    "icon": "qr",
    "title": "QR Code Generator Bot",
    "desc": "စာသား / link ကို QR code အဖြစ် ပြောင်းပေးတဲ့ bot",
    "duration": 15,
    "level": "အလွယ်",
    "blocks": [
      {
        "type": "p",
        "text": "စာသား သို့ link ပို့လိုက်လျှင် QR code ပုံ ထုတ်ပေးသော bot ဖြစ်သည်။ qrcode library ကို အသုံးပြုသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "qrcode library ဖြင့် QR ထုတ်နိုင်မယ်",
          "BytesIO ဖြင့် ပုံကို memory တွင် ဖန်တီးနိုင်မယ်",
          "reply_photo ဖြင့် ပို့နိုင်မယ်",
          "length limit ထားနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 24 — media ပို့ခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "စာသားကို ရယူပြီး အရှည် ကန့်သတ်သည်",
          "qrcode.make() ဖြင့် QR ဖန်တီးသည်",
          "BytesIO ထဲတွင် PNG အဖြစ် သိမ်းသည်",
          "reply_photo ဖြင့် ပို့သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ လိုအပ်သည့် Package"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-telegram-bot qrcode[pil]"
      },
      {
        "type": "h2",
        "text": "၃။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import io\nimport qrcode\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nasync def make_qr(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    data = (update.message.text or \"\").strip()\n    if not data:\n        return\n    if len(data) > 1000:\n        await update.message.reply_text(\"စာသား အရှည် 1000 အောက် ဖြစ်ရမည်\")\n        return\n\n    buf = io.BytesIO()\n    qrcode.make(data).save(buf, format=\"PNG\")\n    buf.seek(0)\n    await update.message.reply_photo(photo=buf, caption=\"QR Code\")"
      },
      {
        "type": "h2",
        "text": "၄။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "စာသားတစ်ခု ပို့ပါ",
          "QR ပုံ ပြန်ရမည်",
          "ဖုန်းကင်မရာဖြင့် စကင်ဖတ်ပါ → စာသား ပေါ်ရမည်"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "BytesIO ကို seek(0) မလုပ်လျှင် ပုံ ပို့မရ",
          "စာသား ရှည်လွန်လျှင် QR ရှုပ်ထွေးလွန်သည်",
          "qrcode[pil] မဟုတ်ဘဲ qrcode ပဲ တပ်ဆင်လျှင် PNG save မရနိုင်"
        ]
      },
      {
        "type": "tip",
        "text": "QR အရောင် (fill_color / back_color) ကို qrcode.QRCode(...) ဖြင့် စိတ်ကြိုက် ပြင်နိုင်သည်။"
      },
      {
        "type": "summary",
        "items": [
          "qrcode.make() ဖြင့် QR ဖန်တီးသည်",
          "BytesIO ထဲတွင် PNG သိမ်း၍ reply_photo ဖြင့် ပို့သည်",
          "စာသား အရှည် ကန့်သတ်ပါ",
          "seek(0) ကို မမေ့ပါနှင့်"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "စာသား အရှည်ကို 1000 စာလုံးအောက် ကန့်သတ်ပါ",
          "BytesIO ကို seek(0) လုပ်ပြီးမှ ပို့ပါ",
          "qrcode[pil] ကို တပ်ဆင်ပါ (PNG save ရန်)",
          "fill_color / back_color ဖြင့် အရောင် စိတ်ကြိုက် ပြင်နိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "QR အရောင် / size ရွေးနိုင်အောင် လုပ်ပါ",
          "URL link ပါလျှင် QR ထဲ ထည့်ပြီး caption တွင် link ပြပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: QR ပုံ မပို့ရင်? → A: seek(0) မလုပ်ထားလို့ ဖြစ်နိုင်သည်",
          "Q: စာသား ရှည်လွန်လျှင်? → A: QR ရှုပ်ထွေးလွန်သည် — length limit ထားပါ"
        ]
      }
    ]
  },
  {
    "id": 11,
    "icon": "link",
    "title": "URL Shortener Bot",
    "desc": "link ကို တိုပေးတဲ့ bot",
    "duration": 15,
    "level": "အလွယ်",
    "blocks": [
      {
        "type": "p",
        "text": "ရှည်လျားသော URL ကို short link ပြောင်းပေးသော bot ဖြစ်သည်။ is.gd / TinyURL API ကို အသုံးပြုနိုင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "URL မှန်မမှန် စစ်နိုင်မယ်",
          "shortener API ကို ခေါ်နိုင်မယ်",
          "ရလာသော short link ကို ပြသနိုင်မယ်",
          "rate limit ထားနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 6 — Update / message"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "http/https ဖြင့် စသည်ကို စစ်သည်",
          "is.gd API ကို query လုပ်သည်",
          "short link ကို ပြသည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import httpx\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nasync def shorten(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    url = (update.message.text or \"\").strip()\n    if not url.startswith((\"http://\", \"https://\")):\n        await update.message.reply_text(\"URL မှန်ကန်အောင် ပို့ပါ (http...)\")\n        return\n\n    async with httpx.AsyncClient() as client:\n        r = await client.get(\n            \"https://is.gd/create.php\",\n            params={\"format\": \"json\", \"url\": url},\n        )\n    data = r.json()\n    short = data.get(\"shorturl\") or \"မအောင်မြင်ပါ\"\n    await update.message.reply_text(short)"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "URL ရှည်တစ်ခု ပို့ပါ",
          "short link ပြန်ရမည်",
          "short link ကို browser တွင် ဖွင့်ကြည့်ပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "URL မမှန်လျှင် API error JSON ပြန်နိုင် → error field ကို စစ်ပါ",
          "spam short link ကို ကာကွယ်ရန် rate limit ထားပါ",
          "HTTPS မဟုတ်သော link ကို ငြင်းပါ"
        ]
      },
      {
        "type": "tip",
        "text": "user တစ်ဦးချင်း cooldown (rate limit) ထားခြင်းက spam ကို ကာကွယ်ပေးသည်။"
      },
      {
        "type": "summary",
        "items": [
          "URL ကို http/https စစ်ဆေးသည်",
          "is.gd create.php API ကို ခေါ်သည်",
          "short link ကို ပြသည်",
          "rate limit ထားပါ"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "URL ကို http/https ဖြင့်သာ လက်ခံပါ",
          "API error field ကို စစ်ပြီး သုံးသူကို ရှင်းပြပါ",
          "User တစ်ဦးချင်း cooldown ထားပါ (spam ကာကွယ်)",
          "is.gd / TinyURL စသည့် အခြားရွေးချယ်စရာလည်း ရှိသည်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "Domain customize လုပ်သည့် option ထည့်ပါ",
          "ကိုယ်ပိုင် short link DB တစ်ခု ဖန်တီးပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Link ကို ဘယ်လောက်ကြာကြာ သိမ်းသလဲ? → A: is.gd သည် ရေရှည်သိမ်းသည် — ပြောင်းလဲနိုင်သည်",
          "Q: Short link မလုံခြုံလား? → A: Spam ကာကွယ်ရန် rate limit + blocklist ထားပါ"
        ]
      }
    ]
  },
  {
    "id": 12,
    "icon": "weather",
    "title": "Weather Bot",
    "desc": "မြို့နာမ် ပို့ရင် ရာသီဥတု ပြောပေးတဲ့ bot",
    "duration": 18,
    "level": "အလွယ်",
    "blocks": [
      {
        "type": "p",
        "text": "မြို့နာမ် ပို့လိုက်လျှင် လက်ရှိ ရာသီဥတုကို ပြပေးသော bot ဖြစ်သည်။ OpenWeatherMap API ကို အသုံးပြုသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "API key ကို .env တွင် သိမ်းနိုင်မယ်",
          "OpenWeatherMap API ခေါ်နိုင်မယ်",
          "အပူချိန်နှင့် အခြေအနေကို ပြသနိုင်မယ်",
          "မြို့မတွေ့လျှင် အသိပေးနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 28 — env var",
          "OpenWeatherMap API key"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "မြို့နာမ်ကို ရယူသည်",
          "OpenWeatherMap API ကို query လုပ်သည်",
          "temp / description ကို ပြသည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import os, httpx\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nAPI = os.getenv(\"WEATHER_API_KEY\")\n\nasync def weather(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    city = (update.message.text or \"\").strip()\n    if not city:\n        return\n\n    async with httpx.AsyncClient() as client:\n        r = await client.get(\n            \"https://api.openweathermap.org/data/2.5/weather\",\n            params={\"q\": city, \"appid\": API, \"units\": \"metric\"},\n        )\n    if r.status_code != 200:\n        await update.message.reply_text(\"မြို့ မတွေ့ပါ\")\n        return\n\n    d = r.json()\n    await update.message.reply_text(\n        f\"{city}: {d['main']['temp']}°C, {d['weather'][0]['description']}\")"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "မြို့နာမ် (ဥပမာ Yangon) ပို့ပါ",
          "အပူချိန် ပြန်ရမည်",
          "မရှိသော မြို့ ပို့ပါ → မတွေ့ပါ ရမည်"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "API key မမှန် / မရှိလျှင် 401",
          "မြို့အမည် မှားလျှင် 404",
          "အခမဲ့ plan တွင် rate limit ရှိသည်"
        ]
      },
      {
        "type": "tip",
        "text": "Celsius / Fahrenheit ကို user setting အလိုက် (units=metric / imperial) ပြောင်းပေးနိုင်သည်။"
      },
      {
        "type": "summary",
        "items": [
          "OpenWeatherMap API ကို units=metric ဖြင့် ခေါ်သည်",
          "temp / description ကို ပြသည်",
          "မြို့မတွေ့လျှင် 404 ကို ကိုင်တွယ်သည်",
          "API key ကို .env တွင် ထားပါ"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "API key ကို .env တွင် ထားပါ",
          "မြို့မတွေ့ (404) နှင့် key မမှန် (401) ကို ခွဲပြောပါ",
          "Units (metric/imperial) ကို user setting ဖြင့် ရွေးနိုင်စေပါ",
          "Response ကို cache လုပ်ပါ (ဥပမာ 10 မိနစ်)"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "မြို့နာမ် မြန်မာ / English နှစ်မျိုး စမ်းပါ",
          "5 ရက်စာ forecast ပြပေးသည့် /forecast command ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: မြို့ မတွေ့ရင်? → A: မြို့အမည် စာလုံးပေါင်းကို စစ်ပါ; country code ထည့်ပါ (ဥပမာ Yangon,MM)",
          "Q: API key လိုသလား? → A: OpenWeatherMap သည် free tier ရှိပြီး key လိုသည်"
        ]
      }
    ]
  },
  {
    "id": 13,
    "icon": "news",
    "title": "News Feed Bot",
    "desc": "RSS ကနေ သတင်းတွေ အလိုအလျောက် ပို့ပေးတဲ့ bot",
    "duration": 20,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "RSS feed မှ သတင်းအသစ်များကို ဖတ်ပြီး channel / user ဆီ အလိုအလျောက် ပို့ပေးသော bot ဖြစ်သည်။ feedparser ကို အသုံးပြုသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "RSS feed ကို ဖတ်နိုင်မယ်",
          "သတင်းအသစ်ကို ရွေးနိုင်မယ်",
          "JobQueue ဖြင့် နာရီတိုင်း စစ်နိုင်မယ်",
          "အဟောင်း ထပ်မပို့ရန် မှတ်ထားနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 22 — JobQueue",
          "database ဖြင့် ပို့ပြီးသား link မှတ်ခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "RSS URL ကို feedparser ဖြင့် ဖတ်သည်",
          "သတင်းအသစ်ကို ရွေးသည် (seen set နှင့် နှိုင်းယှဉ်)",
          "Channel / user ဆီ ပို့သည်",
          "ပို့ပြီးသား link ကို မှတ်ထားသည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ လိုအပ်သည့် Package"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-telegram-bot feedparser \"python-telegram-bot[job-queue]\""
      },
      {
        "type": "h2",
        "text": "၃။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import feedparser\nfrom telegram import Update\nfrom telegram.ext import ContextTypes\n\nFEED_URL = \"https://example.com/rss\"\nseen = set()\n\ndef latest_items(limit: int = 5):\n    feed = feedparser.parse(FEED_URL)\n    out = []\n    for item in feed.entries:\n        if item.link not in seen:\n            seen.add(item.link)\n            out.append(item)\n        if len(out) >= limit:\n            break\n    return out\n\nasync def latest(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    items = latest_items()\n    if not items:\n        await update.message.reply_text(\"သတင်းအသစ် မရှိပါ\")\n        return\n    for item in items:\n        await update.message.reply_text(f\"{item.title}\\n{item.link}\")"
      },
      {
        "type": "h2",
        "text": "၄။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "RSS URL မှန်ရဲ့လား feedparser.parse() ဖြင့် စစ်ပါ",
          "/news command မှ သတင်းများ ရမည်",
          "ထပ်ခေါ်လျှင် အဟောင်း ထပ်မပို့ကြောင်း စစ်ပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "seen set ကို memory တွင်သာ ထားလျှင် restart ဖြစ်လျှင် ပျက်မည် → DB တွင် သိမ်းပါ",
          "RSS feed malformed ဖြစ်လျှင် entries ဗလာ",
          "JobQueue မတပ်ဆင်လျှင် job_queue None"
        ]
      },
      {
        "type": "tip",
        "text": "သတင်းအဟောင်း ထပ်မပို့ရအောင် ပို့ပြီးသား id/link ကို database မှာ မှတ်ထားပါ။"
      },
      {
        "type": "summary",
        "items": [
          "feedparser.parse(url) ဖြင့် RSS ဖတ်သည်",
          "seen set ဖြင့် အသစ်ကိုသာ ရွေးသည်",
          "JobQueue ဖြင့် အလိုအလျောက် စစ်နိုင်သည်",
          "seen ကို DB တွင် သိမ်းပါ"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "Feed URL များကို config တွင် ထားပါ",
          "ပို့ပြီးသား link ကို DB တွင် သိမ်းပါ (restart ဖြစ်လျှင် ပျက်မည်)",
          "JobQueue ဖြင့် နာရီတိုင်း စစ်ရန် စီစဉ်ပါ",
          "Feedparser error / malformed feed ကို ကိုင်တွယ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "RSS URL တစ်ခုမှ သတင်းအသစ် ၅ ခု ပို့ပါ",
          "Channel ဆီ အလိုအလျောက် နာရီတိုင်း ပို့ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: သတင်း ထပ်ပို့နေရင်? → A: seen set ကို DB တွင် သိမ်းပြီး စစ်ပါ",
          "Q: Feed မရရင်? → A: URL မှန်/မမှန် နှင့် internet ကို စစ်ပါ"
        ]
      }
    ]
  },
  {
    "id": 14,
    "icon": "coins",
    "title": "Currency / Price Converter Bot",
    "desc": "ငွေကြေး / နှုန်းထား ပြောင်းပေးတဲ့ bot",
    "duration": 18,
    "level": "အလွယ်",
    "blocks": [
      {
        "type": "p",
        "text": "\"100 USD to MMK\" ကဲ့သို့ ရိုက်လျှင် ငွေကြေးပြောင်းပေးသော bot ဖြစ်သည်။ exchangerate API ကို အသုံးပြုသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "input ကို (amount, from, to) ခွဲနိုင်မယ်",
          "rate API ခေါ်နိုင်မယ်",
          "တန်ဖိုးကို တွက်ချက်ပြသနိုင်မယ်",
          "rate ကို cache လုပ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 7 — context.args / Regex"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "input ကို Regex ဖြင့် (amount, from, to) ခွဲသည်",
          "open.er-api မှ rate ရယူသည်",
          "amount × rate ကို တွက်ပြသည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import re, httpx\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nPATTERN = re.compile(r\"([\\d.]+)\\s*([A-Za-z]{3})\\s+to\\s+([A-Za-z]{3})\", re.I)\n\nasync def convert(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    m = PATTERN.search(update.message.text or \"\")\n    if not m:\n        await update.message.reply_text(\"ဥပမာ: 100 USD to MMK\")\n        return\n\n    amount = float(m.group(1))\n    src, dst = m.group(2).upper(), m.group(3).upper()\n\n    async with httpx.AsyncClient() as client:\n        r = await client.get(f\"https://open.er-api.com/v6/latest/{src}\")\n    rate = r.json().get(\"rates\", {}).get(dst)\n    if not rate:\n        await update.message.reply_text(\"ငွေကြေး မတွေ့ပါ\")\n        return\n    await update.message.reply_text(f\"{amount} {src} = {amount * rate:.2f} {dst}\")"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "100 USD to MMK ရိုက်ပါ",
          "ပြောင်းလဲတန်ဖိုး ပြန်ရမည်",
          "မမှန်သော format ပို့ပါ → ဥပမာ ပြမည်"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "currency code မမှန် (USD, MMK, EUR, THB ...)",
          "API rate limit → cache လုပ်ပါ",
          "float() error ဖြစ်နိုင်လျှင် try/except ထားပါ"
        ]
      },
      {
        "type": "tip",
        "text": "rate ကို 1 နာရီ cache လုပ်ထားရင် API ခေါ်တာ သက်သာပြီး အမြန်ဆန်သည်။"
      },
      {
        "type": "summary",
        "items": [
          "Regex ဖြင့် amount/from/to ခွဲသည်",
          "open.er-api.com မှ rate ရယူသည်",
          "amount × rate တွက်ပြသည်",
          "rate ကို cache လုပ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "Input format ကို Regex ဖြင့် ခွဲပြီး မမှန်လျှင် ဥပမာ ပြပါ",
          "Currency code ကို upper() လုပ်ပြီး စစ်ပါ",
          "Rate ကို cache လုပ်ပါ (1 နာရီ)",
          "float() error ကို try/except ဖြင့် ကာကွယ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "100 USD to MMK, 50 EUR to THB စမ်းပါ",
          "Rate cache (1 hr) ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Currency မတွေ့ရင်? → A: code မှန်/မမှန် (USD, MMK, EUR...) စစ်ပါ",
          "Q: Rate နောက်ကျနေရင်? → A: API သည် periodic update ဖြစ်သည် — cache time ကို ချိန်ညှိပါ"
        ]
      }
    ]
  },
  {
    "id": 15,
    "icon": "bell",
    "title": "Reminder / To-Do Bot",
    "desc": "သတိပေးချိန် မှတ်ပေးတဲ့ reminder bot",
    "duration": 22,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "\"10 မိနစ်နောက် သတိပေး\" ကဲ့သို့ မှတ်ထားပြီး အချိန်ရောက်လျှင် သတိပေးသော bot ဖြစ်သည်။ JobQueue နှင့် SQLite ကို အသုံးပြုသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "reminder စာသားနှင့် အချိန်ကို လက်ခံနိုင်မယ်",
          "JobQueue.run_once ဖြင့် သတ်မှတ်ချိန်တွင် ပို့နိုင်မယ်",
          "database တွင် သိမ်းထားနိုင်မယ်",
          "restart ဖြစ်လျှင် ပြန်ဖန်တီးနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 17 — SQLite",
          "သင်ခန်းစာ 22 — JobQueue"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "reminder စာသားနှင့် အချိန်ကို Regex ဖြင့် ခွဲသည်",
          "database တွင် သိမ်းသည်",
          "JobQueue.run_once ဖြင့် သတ်မှတ်ချိန်တွင် ပို့သည်",
          "startup တွင် pending reminder များကို ပြန်ဖန်တီးသည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import re\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, CommandHandler, ContextTypes\n\nasync def fire(context: ContextTypes.DEFAULT_TYPE):\n    await context.bot.send_message(chat_id=context.job.chat_id,\n                                   text=f\"သတိပေး: {context.job.data}\")\n\nasync def set_reminder(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    text = \" \".join(context.args)\n    m = re.match(r\"(\\d+)([smh])\\s+(.+)\", text)\n    if not m:\n        await update.message.reply_text(\"ဥပမာ: /remind 10m ဆေးသောက်\")\n        return\n    n, unit, msg = int(m.group(1)), m.group(2), m.group(3)\n    secs = n * {\"s\": 1, \"m\": 60, \"h\": 3600}[unit]\n    context.job_queue.run_once(fire, when=secs, chat_id=update.effective_chat.id, data=msg)\n    await update.message.reply_text(f\"{n}{unit} နောက် သတိပေးမည်\")\n\napp.add_handler(CommandHandler(\"remind\", set_reminder))"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "/remind 10m ဆေးသောက် ပို့ပါ",
          "10 မိနစ်နောက် သတိပေးစာ ရမည်",
          "/remind 30s test ဖြင့် အမြန်စမ်းပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "JobQueue မတပ်ဆင်လျှင် job_queue None",
          "restart ဖြစ်လျှင် pending reminder ပျောက်နိုင် → DB တွင် သိမ်းပါ",
          "unit မမှန် (s/m/h) ဖြစ်လျှင် KeyError"
        ]
      },
      {
        "type": "tip",
        "text": "bot restart ဖြစ်ရင် pending reminder တွေ ပျောက်နိုင်တာမို့ database ထဲသိမ်းပြီး startup မှာ reload လုပ်ပါ။"
      },
      {
        "type": "summary",
        "items": [
          "Regex ဖြင့် အချိန်နှင့် စာသား ခွဲသည်",
          "run_once(when=secs, data=msg) ဖြင့် သတိပေးသည်",
          "DB တွင် သိမ်းပြီး startup တွင် reload လုပ်သည်",
          "unit များကို စစ်ဆေးပါ"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "JobQueue လိုအပ်ကြောင်း စစ်ပါ (job_queue None မဖြစ်စေရ)",
          "Reminder များကို DB တွင် သိမ်းပြီး startup တွင် reload လုပ်ပါ",
          "Time unit (s/m/h) ကို စစ်ပြီး မမှန်လျှင် အသိပေးပါ",
          "စက္ကန့်အလိုက် သတိပေးစာကို သုံးသူဆီ ပို့ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "/remind 10m ဆေးသောက် စမ်းပါ",
          "/listreminders ဖြင့် ရှိသော reminder များ ကြည့်နိုင်အောင် လုပ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Restart ဖြစ်လျှင် reminder ပျောက်သွားသလား? → A: memory job ဖြစ်လျှင် ပျောက်သည် — DB reload လုပ်ပါ",
          "Q: Timezone မှားနေရင်? → A: tzinfo (Asia/Yangon) ထည့်ပြီး စမ်းပါ"
        ]
      }
    ]
  },
  {
    "id": 16,
    "icon": "help",
    "title": "Quiz / Trivia Bot",
    "desc": "မေးခွန်းဖြေတဲ့ quiz bot",
    "duration": 22,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "Trivia API မှ မေးခွန်းများ ယူပြီး inline button ဖြင့် အဖြေရွေးခိုင်းသော quiz bot ဖြစ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Trivia API မှ မေးခွန်း ရယူနိုင်မယ်",
          "inline button များ ဖန်တီးနိုင်မယ်",
          "callback_query မှ အဖြေ စစ်နိုင်မယ်",
          "score ကို user_data တွင် မှတ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 12–13 — inline keyboard / callback",
          "သင်ခန်းစာ 6 — message handling"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "Open Trivia DB မှ မေးခွန်း ရယူသည်",
          "အဖြေ 4 ခုကို inline button လုပ်သည်",
          "callback_query တွင် အဖြေမှန်/မှား စစ်သည်",
          "score ကို user_data တွင် မှတ်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import html, random, httpx\nfrom telegram import InlineKeyboardButton, InlineKeyboardMarkup, Update\nfrom telegram.ext import ApplicationBuilder, CommandHandler, CallbackQueryHandler, ContextTypes\n\nasync def quiz(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    async with httpx.AsyncClient() as client:\n        r = await client.get(\"https://opentdb.com/api.php?amount=1&type=multiple\")\n    q = r.json()[\"results\"][0]\n\n    answers = q[\"incorrect_answers\"] + [q[\"correct_answer\"]]\n    random.shuffle(answers)\n    context.user_data[\"correct\"] = html.unescape(q[\"correct_answer\"])\n\n    kb = [[InlineKeyboardButton(html.unescape(a), callback_data=f\"ans:{i}\")]\n          for i, a in enumerate(answers)]\n    await update.message.reply_text(\n        html.unescape(q[\"question\"]), reply_markup=InlineKeyboardMarkup(kb))\n\nasync def on_answer(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    q = update.callback_query\n    await q.answer()\n    idx = int(q.data.split(\":\")[1])\n    # answers အစီအစဉ်ကို user_data တွင် သိမ်းပါ (ဥပမာ)\n    await q.edit_message_text(\"အဖြေ စစ်ဆေးပြီးပါပြီ\")"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "/quiz ပို့ပါ → မေးခွန်း ရမည်",
          "အဖြေတစ်ခု နှိပ်ပါ → မှန်/မှား ပြရမည်",
          "score ကို ထပ်မံ စစ်ပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "HTML entities (&#039; စသဖြင့်) ကို html.unescape() ဖြင့် ရှင်းပါ",
          "answers အစီအစဉ်ကို user_data တွင် မသိမ်းလျှင် အဖြေမှန် စစ်မရ",
          "Trivia API rate limit ရှိသည်"
        ]
      },
      {
        "type": "tip",
        "text": "မေးခွန်းပုံစံ (type=multiple) ကို ပြောင်းပြီး true/false မေးခွန်းများ လည်း ရနိုင်သည်။"
      },
      {
        "type": "summary",
        "items": [
          "opentdb API မှ မေးခွန်း ရယူသည်",
          "အဖြေများကို inline button လုပ်သည်",
          "callback_query တွင် အဖြေ စစ်သည်",
          "score ကို user_data တွင် မှတ်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "HTML entities များကို html.unescape() ဖြင့် ရှင်းပါ",
          "Answers အစီအစဉ်ကို user_data တွင် သိမ်းထားပါ (မှန်/မှား စစ်ရန်)",
          "Trivia API rate limit ရှိသည် — cache လုပ်ပါ",
          "Score ကို user_data / DB တွင် မှတ်ထားပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "Score ကို ပြသည့် /score command ထည့်ပါ",
          "အဖြေမှန်/မှား ပြပြီး နောက်မေးခွန်း ဆက်ပို့ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Answers မတူတာ ဘာကြောင့်လဲ? → A: random.shuffle() ကြောင့် — အစီအစဉ်ကို user_data တွင် သိမ်းပါ",
          "Q: API error ဖြစ်ရင်? → A: rate limit (429) ဖြစ်နိုင်သည် — ခေတ္တစောင့်ပါ"
        ]
      }
    ]
  },
  {
    "id": 17,
    "icon": "poll",
    "title": "Poll / Survey Bot",
    "desc": "မဲပေးစနစ် / survey bot",
    "duration": 20,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "သုံးသူများ မဲပေးနိုင်သော poll ဖန်တီးပြီး ရလဒ်ကို ပြပေးသော bot ဖြစ်သည်။ Telegram ၏ native Poll ကို အသုံးပြုနိုင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "send_poll ဖြင့် poll ဖန်တီးနိုင်မယ်",
          "မဲပေးမှုကို စီမံနိုင်မယ်",
          "ရလဒ်ကို ပြသနိုင်မယ်",
          "ကိုယ်ပိုင် vote table ဖြင့် ထိန်းချုပ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 12–13 — inline keyboard / callback"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "poll မေးခွန်းနှင့် ရွေးချယ်စရာများ သတ်မှတ်သည်",
          "send_poll() ဖြင့် ပို့သည်",
          "သုံးသူများ မဲပေးသည်",
          "ရလဒ်ကို /result ဖြင့် ကြည့်နိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from telegram import Update\nfrom telegram.ext import ApplicationBuilder, CommandHandler, ContextTypes\n\nasync def make_poll(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    await context.bot.send_poll(\n        chat_id=update.effective_chat.id,\n        question=\"ဘယ်အကြောင်းအရာ လုပ်ချင်လဲ?\",\n        options=[\"Bot\", \"Website\", \"App\"],\n        is_anonymous=False,\n        allows_multiple_answers=False,\n    )\n\napp.add_handler(CommandHandler(\"poll\", make_poll))"
      },
      {
        "type": "h2",
        "text": "၃။ ကိုယ်ပိုင် Vote စနစ် (optional)"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "# native poll ရဲ့ ရလဒ်ကို bot က တိုက်ရိုက်မရပါ။\n# ကိုယ်ပိုင် vote လိုချင်လျှင် inline button + user_data / DB သုံးပါ\nasync def vote(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    q = update.callback_query\n    await q.answer()\n    choice = q.data.split(\":\")[1]\n    votes = context.chat_data.setdefault(\"votes\", {})\n    uid = str(q.from_user.id)\n    votes[uid] = choice          # user တစ်ဦး တစ်မဲသာ\n    await q.edit_message_text(f\"မဲပေးပြီး: {choice}\")"
      },
      {
        "type": "h2",
        "text": "၄။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "/poll ပို့ပါ → poll ပေါ်လာမည်",
          "မဲပေးပါ → ရလဒ် ပြမည်",
          "ထပ်မဲပေးလျှင် အဟောင်း အစားထိုးကြောင်း စစ်ပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "native poll ၏ ရလဒ်ကို bot က အလိုအလျောက် မရပါ",
          "options ကို 2–10 ခုသာ ထားနိုင်သည်",
          "chat_data / user_data ကို restart ဖြစ်လျှင် ပျောက်မည် → DB တွင် သိမ်းပါ"
        ]
      },
      {
        "type": "tip",
        "text": "ရလဒ်ကို သိမ်းချင်လျှင် ကိုယ်ပိုင် vote table (poll_id, user_id, choice) ထားခြင်းက ပိုထိန်းချုပ်နိုင်သည်။"
      },
      {
        "type": "summary",
        "items": [
          "send_poll() ဖြင့် native poll ဖန်တီးသည်",
          "options 2–10 ခု ထားနိုင်သည်",
          "ရလဒ် လိုလျှင် ကိုယ်ပိုင် vote table သုံးပါ",
          "vote ကို DB တွင် သိမ်းပါ"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "Native poll ၏ ရလဒ်ကို bot က တိုက်ရိုက်မရနိုင်ကြောင်း သတိထားပါ",
          "Options ကို 2–10 ခုသာ ထားနိုင်သည်",
          "Vote များကို DB တွင် သိမ်းပါ (restart ဖြစ်လျှင် မပျောက်စေရ)",
          "သုံးသူတစ်ဦး တစ်မဲသာ ပေးနိုင်အောင် စစ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "Inline button ဖြင့် ကိုယ်ပိုင် poll တစ်ခု ဖန်တီးပါ",
          "ရလဒ်ကို /result command ဖြင့် ကြည့်နိုင်အောင် လုပ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Native poll ရလဒ် ဘယ်လိုသိမလဲ? → A: bot က မရနိုင်ပါ — ကိုယ်ပိုင် vote table သုံးပါ",
          "Q: Anonymous poll လား? → A: is_anonymous=True/False ဖြင့် ရွေးနိုင်သည်"
        ]
      }
    ]
  },
  {
    "id": 18,
    "icon": "headset",
    "title": "Auto-Reply / Support Bot",
    "desc": "keyword အလိုက် အလိုအလျောက် ဖြေကြားတဲ့ support bot",
    "duration": 20,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "သုံးသူမေးခွန်းများကို keyword အလိုက် အလိုအလျောက် ဖြေကြားပြီး မသိလျှင် admin ဆီ forward လုပ်ပေးသော support bot ဖြစ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "keyword → answer map ဖန်တီးနိုင်မယ်",
          "message ထဲ keyword ရှာနိုင်မယ်",
          "မတွေ့လျှင် admin ဆီ forward လုပ်နိုင်မယ်",
          "FAQ ကို database တွင် သိမ်းနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 8 — MessageHandler",
          "သင်ခန်းစာ 23 — admin"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "keyword → answer map ကို သတ်မှတ်သည်",
          "message ထဲ keyword ပါမပါ ရှာသည်",
          "တွေ့လျှင် အဖြေ ပြန်သည်",
          "မတွေ့လျှင် admin ဆီ forward လုပ်ပြီး သုံးသူကို အသိပေးသည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nFAQS = {\n    \"price\": \"ဈေးနှုန်းအတွက် /pricing ကြည့်ပါ\",\n    \"shipping\": \"ပို့ဆောင်မှုက 2-3 ရက် ကြာပါတယ်\",\n    \"refund\": \"Refund အတွက် admin ကို ဆက်သွယ်ပါ\",\n}\nADMIN_ID = 123456789\n\nasync def support(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    text = (update.message.text or \"\").lower()\n    for key, ans in FAQS.items():\n        if key in text:\n            await update.message.reply_text(ans)\n            return\n\n    await context.bot.forward_message(\n        ADMIN_ID, update.effective_chat.id, update.message.message_id)\n    await update.message.reply_text(\"မေးခွန်းကို ပို့ပေးလိုက်ပါတယ် — မကြာမီ ပြန်ဖြေပါမယ်\")"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "price ပါသော စာ ပို့ပါ → FAQ အဖြေ ရမည်",
          "မသိတဲ့ စာ ပို့ပါ → admin ဆီ forward ဖြစ်မည်",
          "admin က ပြန်ဖြေကြောင်း စစ်ပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "keyword ကို lowercase မလုပ်လျှင် case-sensitive ဖြစ်နိုင်",
          "keyword များ ထပ်နေလျှင် ပထမတစ်ခုသာ ကိုက်မည်",
          "admin forward မလုပ်နိုင်လျှင် bot ကို admin chat ထဲ ထည့်ထားရမည်"
        ]
      },
      {
        "type": "tip",
        "text": "FAQ ကို database ထဲထည့်ထားရင် admin က bot ထဲကနေ ပြင်နိုင်သည်။"
      },
      {
        "type": "summary",
        "items": [
          "keyword map ဖြင့် အဖြေ ရှာသည်",
          "မတွေ့လျှင် admin ဆီ forward လုပ်သည်",
          "သုံးသူကို ယဉ်ကျေးစွာ အသိပေးသည်",
          "FAQ ကို DB တွင် သိမ်းနိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "Keyword ကို lowercase ပြုလုပ်ပြီး နှိုင်းယှဉ်ပါ",
          "FAQ များကို DB / config တွင် ထားပြီး admin က ပြင်နိုင်အောင် လုပ်ပါ",
          "FAQ မတွေ့လျှင် admin ဆီ forward လုပ်ပါ (သို့မဟုတ် ticket ဖွင့်ပါ)",
          "Keyword များ ထပ်နေခြင်း မရှိစေရန် စစ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "FAQ 5 ခု ထည့်ပြီး စမ်းပါ",
          "Admin က FAQ ထည့်/ဖျက်နိုင်သည့် command ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: FAQ မတွေ့ရင်? → A: admin ဆီ forward လုပ်ပြီး သုံးသူကို အသိပေးပါ",
          "Q: မြန်မာစာ keyword ရသလား? → A: ရသည် — lower() သည် မြန်မာစာအတွက် ပြဿနာ မရှိပါ"
        ]
      }
    ]
  },
  {
    "id": 19,
    "icon": "convert",
    "title": "File Converter Bot",
    "desc": "ပုံ / PDF ပြောင်းလဲပေးတဲ့ bot",
    "duration": 22,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "ပုံ (PNG ↔ JPG) သို့ PDF အဖြစ် ပြောင်းပေးသော bot ဖြစ်သည်။ Pillow / img2pdf ကို အသုံးပြုသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "သုံးသူပို့သော ပုံကို download လုပ်နိုင်မယ်",
          "Pillow ဖြင့် format ပြောင်းနိုင်မယ်",
          "PDF အဖြစ် ပြောင်းနိုင်မယ်",
          "ရလာသော file ကို ပြန်ပို့နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 24 — media ပို့ခြင်း / download"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "ပုံ / document ကို download လုပ်သည်",
          "ရွေးထားသော format သို့ ပြောင်းသည်",
          "ရလာသော file ကို reply_document ဖြင့် ပို့သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ လိုအပ်သည့် Package"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-telegram-bot Pillow img2pdf"
      },
      {
        "type": "h2",
        "text": "၃။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import io\nfrom PIL import Image\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nasync def to_jpg(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    photo = await update.message.photo[-1].get_file()\n    data = io.BytesIO()\n    await photo.download_to_memory(data)\n    data.seek(0)\n\n    img = Image.open(data).convert(\"RGB\")\n    out = io.BytesIO()\n    img.save(out, format=\"JPEG\", quality=90)\n    out.seek(0)\n    await update.message.reply_document(out, filename=\"converted.jpg\")"
      },
      {
        "type": "h2",
        "text": "၄။ PDF ပြောင်းခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import img2pdf\n\nasync def to_pdf(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    photo = await update.message.photo[-1].get_file()\n    data = await photo.download_as_bytearray()\n    pdf = img2pdf.convert(bytes(data))\n    await update.message.reply_document(pdf, filename=\"converted.pdf\")"
      },
      {
        "type": "h2",
        "text": "၅။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "ပုံတစ်ပုံ ပို့ပါ → JPG ပြန်ရမည်",
          "PDF ပြောင်းပြီး စစ်ပါ",
          "format မမှန်လျှင် error message ရမည်"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "BytesIO ကို seek(0) မလုပ်လျှင် file ပို့မရ",
          "Pillow မတပ်ဆင်လျှင် ImportError",
          "ပုံ size ကြီးလျှင် memory များနိုင်သည်"
        ]
      },
      {
        "type": "tip",
        "text": "PDF ပြောင်းဖို့ img2pdf.convert(bytes(data)) ကို သုံးပါ — အရည်အသွေး မကျဆင်းပါ။"
      },
      {
        "type": "summary",
        "items": [
          "get_file() + download_to_memory() ဖြင့် ပုံ ရယူသည်",
          "Pillow ဖြင့် JPG ပြောင်းသည်",
          "img2pdf ဖြင့် PDF ပြောင်းသည်",
          "BytesIO ကို seek(0) လုပ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "BytesIO ကို seek(0) လုပ်ပြီးမှ ပို့ပါ",
          "Pillow / img2pdf ကို တပ်ဆင်ထားပါ",
          "Format / size limit ကို စစ်ပါ (Telegram limit)",
          "မမှန်သော format အတွက် error message ပြပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "PNG → JPG → PDF သုံးမျိုး စမ်းပါ",
          "ပုံအရွယ်အစား ရွေးနိုင်သည့် option ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: ပုံ မပြောင်းရင်? → A: BytesIO seek(0) နှင့် format ကို စစ်ပါ",
          "Q: PDF ကြီးလွန်လျှင်? → A: ပုံကို resize / compress လုပ်ပါ"
        ]
      }
    ]
  },
  {
    "id": 20,
    "icon": "cloud",
    "title": "Cloud Storage / File Saver Bot",
    "desc": "forwarded file တွေကို channel/DB မှာ သိမ်းပေးတဲ့ bot",
    "duration": 20,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "သုံးသူ forward လုပ်သော file / photo / document ကို private channel သို့မဟုတ် database တွင် သိမ်းပေးပြီး file_id ဖြင့် ပြန်ပို့နိုင်သော bot ဖြစ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "file / document ကို လက်ခံနိုင်မယ်",
          "file_id ကို database တွင် သိမ်းနိုင်မယ်",
          "storage channel ဆီ copy လုပ်နိုင်မယ်",
          "file_id ဖြင့် ပြန်ပို့နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 17 — SQLite",
          "သင်ခန်းစာ 24 — media / file_id"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "file / document ကို လက်ခံသည်",
          "file_id ကို database တွင် သိမ်းသည်",
          "file ကို storage channel ဆီ copy လုပ်သည်",
          "လိုအပ်လျှင် file_id ဖြင့် ပြန်ပို့သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import sqlite3\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nconn = sqlite3.connect(\"files.db\")\nconn.execute(\"CREATE TABLE IF NOT EXISTS files (id INTEGER PRIMARY KEY, file_id TEXT)\")\nconn.commit()\n\nasync def save_file(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    doc = update.message.document\n    if not doc:\n        await update.message.reply_text(\"File ပို့ပါ\")\n        return\n    conn.execute(\"INSERT INTO files (file_id) VALUES (?)\", (doc.file_id,))\n    conn.commit()\n    await update.message.reply_text(f\"သိမ်းပြီး: {doc.file_name}\")"
      },
      {
        "type": "h2",
        "text": "၃။ file_id ဖြင့် ပြန်ပို့ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "async def resend(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    row = conn.execute(\"SELECT file_id FROM files ORDER BY id DESC LIMIT 1\").fetchone()\n    if row:\n        await update.message.reply_document(row[0])"
      },
      {
        "type": "h2",
        "text": "၄။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "File တစ်ခု ပို့ပါ → သိမ်းပြီး ဟု ရမည်",
          "files.db တွင် row ရှိကြောင်း စစ်ပါ",
          "resend ဖြင့် ပြန်ပို့ကြည့်ပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "private / storage channel ကို bot admin ပေးထားရမည်",
          "file_id ကို ပြန်သုံးနိုင်သောကြောင့် file ထပ်တင် မလိုပါ",
          "conn.commit() မလုပ်လျှင် data မသိမ်း"
        ]
      },
      {
        "type": "warn",
        "text": "private / storage channel ကို bot ကို admin ပေးထားရမည် — မဟုတ်လျှင် copy မလုပ်နိုင်ပါ။"
      },
      {
        "type": "tip",
        "text": "Telegram file_id ကို ပြန်သုံးလို့ရသောကြောင့် file ကို ထပ်မတင်ဘဲ file_id ဖြင့် ပြန်ပို့နိုင်သည်။"
      },
      {
        "type": "summary",
        "items": [
          "file_id ကို DB တွင် သိမ်းသည်",
          "storage channel ဆီ copy လုပ်နိုင်သည်",
          "file_id ဖြင့် ပြန်ပို့နိုင်သည်",
          "storage channel တွင် bot ကို admin ပေးထားရမည်"
        ]
      },
      {
        "type": "h2",
        "text": "အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ (Best Practices)"
      },
      {
        "type": "list",
        "items": [
          "Private / storage channel ကို bot admin ပေးထားရမည်",
          "file_id ကို DB တွင် သိမ်းပြီး index ထားပါ",
          "File type / extension ကို မှတ်တမ်းတင်ပါ",
          "သုံးသူအလိုက် storage limit ထားပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "Document / photo / video သုံးမျိုး သိမ်းပါ",
          "/mylist command ဖြင့် သိမ်းထားသည့် file များ ကြည့်နိုင်အောင် လုပ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: file_id ကို ပြန်သုံးလို့ရသလား? → A: ရသည် — bot တစ်ခုတည်းအတွက်; upload ထပ်မလိုပါ",
          "Q: Storage channel မရှိရင်? → A: file_id ကို DB တွင်သာ သိမ်းပြီး ပြန်ပို့နိုင်သည်"
        ]
      }
    ]
  },
  {
    "id": 21,
    "icon": "mic",
    "title": "Voice-to-Text Bot",
    "desc": "Voice message ကို စာသားအဖြစ် ပြောင်းပေးတဲ့ bot",
    "duration": 22,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "သုံးသူပို့သော voice message (OGG) ကို download လုပ်ပြီး Whisper (speech-to-text) API ဖြင့် စာသားပြောင်းပေးသော bot ဖြစ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Voice message ကို download လုပ်နိုင်မယ်",
          "Whisper API ဖြင့် transcribe လုပ်နိုင်မယ်",
          "စာသားကို reply လုပ်နိုင်မယ်",
          "File size ကန့်သတ်ချက်ကို စီမံနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 24 — media download",
          "OpenAI API key (.env တွင် သိမ်း)"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "filters.VOICE ဖြင့် voice message ကို ဖမ်းသည်",
          "get_file() → download_to_drive() ဖြင့် /tmp သို့ ရယူသည်",
          "Whisper API ကို ခေါ်သည်",
          "ရလာသော စာသားကို reply လုပ်ပြီး temp file ဖျက်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ လိုအပ်သည့် Package"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-telegram-bot openai"
      },
      {
        "type": "h2",
        "text": "၃။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import os\nfrom openai import AsyncOpenAI\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nclient = AsyncOpenAI(api_key=os.getenv(\"OPENAI_API_KEY\"))\n\nasync def voice_to_text(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    voice = update.message.voice\n    f = await voice.get_file()\n    path = f\"/tmp/{voice.file_unique_id}.ogg\"\n    await f.download_to_drive(path)\n\n    with open(path, \"rb\") as audio:\n        res = await client.audio.transcriptions.create(\n            model=\"whisper-1\", file=audio)\n    os.remove(path)\n    await update.message.reply_text(res.text or \"စာသား မရပါ\")\n\napp = ApplicationBuilder().token(os.getenv(\"BOT_TOKEN\")).build()\napp.add_handler(MessageHandler(filters.VOICE, voice_to_text))\napp.run_polling()"
      },
      {
        "type": "h2",
        "text": "၄။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "Voice message တစ်ခု ပို့ပါ",
          "ပြန်လာသော စာသားကို စစ်ပါ",
          "မြန်မာ / English နှစ်မျိုးလုံး စမ်းပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "Voice file 25MB ကျော်လျှင် API လက်မခံ",
          "API key မရှိလျှင် AuthenticationError",
          "Network timeout ဖြစ်နိုင်သည်",
          "download မလုပ်ဘဲ file object ကို တိုက်ရိုက် မပို့ရ"
        ]
      },
      {
        "type": "tip",
        "text": "မြန်မာစာအတွက် language='my' ကို ထည့်ပေးခြင်းက တိကျမှု ပိုကောင်းစေသည်။"
      },
      {
        "type": "warn",
        "text": "Voice data သည် ကိုယ်ရေးအချက်အလက် ဖြစ်နိုင်သည် — သိမ်းဆည်းမထားဘဲ ချက်ချင်း ဖျက်ပါ။"
      },
      {
        "type": "h2",
        "text": "၅။ အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ"
      },
      {
        "type": "list",
        "items": [
          "Temp file ကို try/finally ဖြင့် အမြဲ ဖျက်ပါ (error ဖြစ်လည်း ဖျက်ရမည်)",
          "ဖိုင် size ကို voice.file_size ဖြင့် ကြိုစစ်ပါ",
          "API error ကို သုံးသူအား ယဉ်ကျေးစွာ ပြောပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၆။ လက်တွေ့ လေ့ကျင့်ခန်း"
      },
      {
        "type": "ol",
        "items": [
          "Voice ကို စာသားပြောင်းပြီး ထို စာသားကို ဘာသာပြန်ပေးသည့် bot ဖြစ်အောင် ချဲ့ပါ",
          "/transcribe command ဖြင့် reply လုပ်ထားသော voice ကို ပြောင်းနိုင်အောင် လုပ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၇။ မေးလေ့ရှိသော မေးခွန်းများ"
      },
      {
        "type": "list",
        "items": [
          "Q: Whisper က မြန်မာစာ ရသလား? → A: ရသည်၊ သို့သော် language hint ပေးခြင်းက ပိုတိကျသည်",
          "Q: Voice အစား audio file ဆိုရော? → A: filters.AUDIO ကို သုံးပြီး audio.get_file() ဖြင့် ရယူပါ"
        ]
      },
      {
        "type": "summary",
        "items": [
          "filters.VOICE + get_file() ဖြင့် voice ရယူသည်",
          "Whisper API ဖြင့် စာသားပြောင်းသည်",
          "Temp file ကို အမြဲ ဖျက်သည်",
          "API key ကို .env တွင် ထားပါ"
        ]
      }
    ]
  },
  {
    "id": 22,
    "icon": "volume",
    "title": "Text-to-Speech Bot",
    "desc": "စာသားကို အသံ (voice) အဖြစ် ပြောင်းပေးတဲ့ bot",
    "duration": 20,
    "level": "အလွယ်",
    "blocks": [
      {
        "type": "p",
        "text": "သုံးသူပို့သော စာသားကို gTTS (Google Text-to-Speech) ဖြင့် အသံဖိုင်အဖြစ် ပြောင်းပြီး reply_voice ဖြင့် ပြန်ပို့ပေးသော bot ဖြစ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "gTTS ဖြင့် အသံ ဖန်တီးနိုင်မယ်",
          "BytesIO ဖြင့် memory တွင် ကိုင်တွယ်နိုင်မယ်",
          "reply_voice ဖြင့် ပို့နိုင်မယ်",
          "ဘာသာစကား ရွေးချယ်မှု ထည့်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 5 — MessageHandler",
          "သင်ခန်းစာ 12 — inline keyboard (ဘာသာစကား ရွေးရန်)"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "စာသားကို ရယူပြီး အရှည် ကန့်သတ်သည်",
          "gTTS ဖြင့် BytesIO ထဲတွင် MP3 ဖန်တီးသည်",
          "seek(0) လုပ်ပြီး reply_voice ဖြင့် ပို့သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ လိုအပ်သည့် Package"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-telegram-bot gTTS"
      },
      {
        "type": "h2",
        "text": "၃။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import io\nfrom gtts import gTTS\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nasync def tts(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    text = (update.message.text or \"\").strip()\n    if not text:\n        return\n    if len(text) > 500:\n        await update.message.reply_text(\"စာသား 500 စာလုံးအောက် ပို့ပါ\")\n        return\n\n    buf = io.BytesIO()\n    gTTS(text=text, lang=\"en\").write_to_fp(buf)\n    buf.seek(0)\n    await update.message.reply_voice(voice=buf)\n\napp = ApplicationBuilder().token(os.getenv(\"BOT_TOKEN\")).build()\napp.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, tts))\napp.run_polling()"
      },
      {
        "type": "h2",
        "text": "၄။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "စာသားတစ်ခု ပို့ပါ",
          "voice message ပြန်ရမည်",
          "lang='my' ပြောင်းပြီး မြန်မာအသံ စမ်းပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "BytesIO ကို seek(0) မလုပ်လျှင် voice ပို့မရ",
          "gTTS မတပ်ဆင်လျှင် ImportError",
          "internet လိုအပ်သည် (Google TTS)",
          "စာသား ရှည်လွန်လျှင် timeout ဖြစ်နိုင်"
        ]
      },
      {
        "type": "tip",
        "text": "ဘာသာစကား ရွေးချယ်ရန် InlineKeyboardButton (en / my / th / ja) ကို ထည့်ပါ။"
      },
      {
        "type": "h2",
        "text": "၅။ အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ"
      },
      {
        "type": "list",
        "items": [
          "စာသား အရှည်ကို ကန့်သတ်ပါ — အသံဖိုင် ကြီးလွန်းလျှင် Telegram limit ကျော်နိုင်",
          "lang code မမှန်လျှင် gTTS error ဖြစ်သည် — ရွေးစရာ list ကို ကန့်သတ်ပါ",
          "cache (text → file_id) လုပ်ထားရင် ထပ်ခေါ်မှု မြန်ဆန်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၆။ လက်တွေ့ လေ့ကျင့်ခန်း"
      },
      {
        "type": "ol",
        "items": [
          "/say <စာသား> command ဖြင့် အသံ ထုတ်ပေးအောင် လုပ်ပါ",
          "ဘာသာစကား ၄ မျိုး ရွေးနိုင်သည့် inline keyboard ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၇။ မေးလေ့ရှိသော မေးခွန်းများ"
      },
      {
        "type": "list",
        "items": [
          "Q: အသံကို mp3 ဖိုင်အဖြစ် လိုချင်ရင်? → A: reply_document(buf, filename='voice.mp3') ကို သုံးပါ",
          "Q: မြန်မာအသံ ရသလား? → A: lang='my' ဖြင့် စမ်းကြည့်ပါ (အရည်အသွေး ကွာခြားနိုင်သည်)"
        ]
      },
      {
        "type": "summary",
        "items": [
          "gTTS(text, lang).write_to_fp(BytesIO) ဖြင့် အသံ ဖန်တီးသည်",
          "seek(0) ပြီး reply_voice ဖြင့် ပို့သည်",
          "စာသား အရှည် ကန့်သတ်ပါ",
          "ဘာသာစကား ရွေးချယ်မှု ထည့်နိုင်သည်"
        ]
      }
    ]
  },
  {
    "id": 23,
    "icon": "camera",
    "title": "Website Screenshot Bot",
    "desc": "URL ပေးရင် website screenshot ရိုက်ပေးတဲ့ bot",
    "duration": 22,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "သုံးသူပို့သော URL ၏ screenshot ကို screenshot API (ဥပမာ thum.io) မှ ရယူပြီး ပုံအဖြစ် ပြန်ပို့ပေးသော bot ဖြစ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "URL ကို စစ်ဆေးနိုင်မယ်",
          "Screenshot API ခေါ်နိုင်မယ်",
          "ရလာသော ပုံကို reply_photo ဖြင့် ပို့နိုင်မယ်",
          "timeout / error ကို ကိုင်တွယ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 6 — Update / message",
          "သင်ခန်းစာ 24 — media ပို့ခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "http/https ဖြင့် စသည်ကို စစ်သည်",
          "Screenshot API URL ကို ဖန်တီးသည်",
          "httpx ဖြင့် ပုံ bytes ရယူသည်",
          "reply_photo ဖြင့် ပို့သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ လိုအပ်သည့် Package"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-telegram-bot httpx"
      },
      {
        "type": "h2",
        "text": "၃။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import httpx\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nasync def shot(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    url = (update.message.text or \"\").strip()\n    if not url.startswith((\"http://\", \"https://\")):\n        await update.message.reply_text(\"URL ပို့ပါ (https://...)\")\n        return\n\n    api = f\"https://image.thum.io/get/width/900/{url}\"\n    async with httpx.AsyncClient(timeout=30) as client:\n        r = await client.get(api)\n\n    if r.status_code != 200:\n        await update.message.reply_text(\"Screenshot မရနိုင်ပါ\")\n        return\n    await update.message.reply_photo(r.content, caption=url)\n\napp = ApplicationBuilder().token(os.getenv(\"BOT_TOKEN\")).build()\napp.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, shot))\napp.run_polling()"
      },
      {
        "type": "h2",
        "text": "၄။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "URL တစ်ခု ပို့ပါ",
          "screenshot ပုံ ပြန်ရမည်",
          "URL မမှန် / timeout ဖြစ်လျှင် error message ရမည်"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "အချို့ site များက bot access ကို ပိတ်ထားသည်",
          "timeout 30s လိုအပ်နိုင်သည်",
          "private / localhost URL ကို မလက်ခံပါနှင့် (SSRF)",
          "API rate limit ရှိနိုင်သည်"
        ]
      },
      {
        "type": "warn",
        "text": "URL ကို လက်ခံရာတွင် internal IP / localhost မဖြစ်အောင် စစ်ပါ — SSRF အန္တရာယ် ကာကွယ်ရမည်။"
      },
      {
        "type": "h2",
        "text": "၅။ အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ"
      },
      {
        "type": "list",
        "items": [
          "URL ကို urllib.parse ဖြင့် စစ်ပြီး scheme (http/https) နှင့် domain ကို ကန့်သတ်ပါ",
          "ရလာသော screenshot ကို cache လုပ်ထားရင် ထပ်ခေါ်မှု သက်သာသည်",
          "width / full page option ကို /shot [url] [width] ဖြင့် ရွေးနိုင်အောင် လုပ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၆။ လက်တွေ့ လေ့ကျင့်ခန်း"
      },
      {
        "type": "ol",
        "items": [
          "Screenshot ကို PDF အဖြစ် ပို့နိုင်အောင် img2pdf ဖြင့် ချဲ့ပါ",
          "URL မှန်မမှန် ကြိုစစ်ပြီး domain allowlist ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၇။ မေးလေ့ရှိသော မေးခွန်းများ"
      },
      {
        "type": "list",
        "items": [
          "Q: Screenshot API အခမဲ့ ရသလား? → A: thum.io သည် အခမဲ့ tier ရှိသည်; ကြီးလာလျှင် API key ဖြင့် သုံးပါ",
          "Q: JavaScript လိုသော site ရသလား? → A: render-capable API (ဥပမာ screenshotone) လိုနိုင်သည်"
        ]
      },
      {
        "type": "summary",
        "items": [
          "URL ကို http/https စစ်ဆေးသည်",
          "Screenshot API မှ ပုံ bytes ရယူသည်",
          "reply_photo ဖြင့် ပို့သည်",
          "SSRF ကို ကာကွယ်ရမည်"
        ]
      }
    ]
  },
  {
    "id": 24,
    "icon": "globe",
    "title": "Wikipedia Search Bot",
    "desc": "စကားလုံး / အကြောင်းအရာ ရှာရင် Wikipedia မှ ရှင်းလင်းချက် ပေးတဲ့ bot",
    "duration": 18,
    "level": "အလွယ်",
    "blocks": [
      {
        "type": "p",
        "text": "Wikipedia API ဖြင့် အကြောင်းအရာ ရှာဖွေပြီး အနှစ်ချုပ်နှင့် link ကို ပြပေးသော bot ဖြစ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Wikipedia Search API ကို ခေါ်နိုင်မယ်",
          "ပထမဆုံး ရလဒ်ကို ရွေးနိုင်မယ်",
          "Summary + link ကို ပြသနိုင်မယ်",
          "မတွေ့လျှင် အသိပေးနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 6 — message",
          "သင်ခန်းစာ 9 — error handling"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "စကားလုံးကို Wikipedia Search API မှာ ရှာသည်",
          "ပထမဆုံး ရလဒ် title ကို ရယူသည်",
          "REST summary API မှ extract ကို ရယူသည်",
          "စာသား + link ကို reply သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ လိုအပ်သည့် Package"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-telegram-bot httpx"
      },
      {
        "type": "h2",
        "text": "၃။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import httpx\nfrom urllib.parse import quote\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nasync def wiki(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    q = (update.message.text or \"\").strip()\n    if not q:\n        return\n\n    async with httpx.AsyncClient() as client:\n        s = await client.get(\"https://en.wikipedia.org/w/api.php\", params={\n            \"action\": \"query\", \"list\": \"search\", \"srsearch\": q,\n            \"format\": \"json\", \"srlimit\": 1})\n        items = s.json().get(\"query\", {}).get(\"search\", [])\n        if not items:\n            await update.message.reply_text(\"ရှာမတွေ့ပါ\")\n            return\n\n        title = items[0][\"title\"]\n        r = await client.get(\n            f\"https://en.wikipedia.org/api/rest_v1/page/summary/{quote(title)}\")\n\n    d = r.json()\n    url = d.get(\"content_urls\", {}).get(\"desktop\", {}).get(\"page\", \"\")\n    await update.message.reply_text(f\"{title}\\n\\n{d.get('extract', '')}\\n\\n{url}\")\n\napp = ApplicationBuilder().token(os.getenv(\"BOT_TOKEN\")).build()\napp.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, wiki))\napp.run_polling()"
      },
      {
        "type": "h2",
        "text": "၄။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "အကြောင်းအရာတစ်ခု ပို့ပါ",
          "အနှစ်ချုပ် + link ပြန်ရမည်",
          "မရှိသော စကားလုံး ပို့ပါ → မတွေ့ပါ ရမည်"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "Disambiguation page များတွင် extract ဗလာ ဖြစ်နိုင်",
          "rate limit ရှိနိုင်သည်",
          "မြန်မာစာ ရလိုလျှင် my.wikipedia.org သုံးရမည်"
        ]
      },
      {
        "type": "tip",
        "text": "မြန်မာစာအတွက် base URL ကို https://my.wikipedia.org သို့ ပြောင်းပြီး စမ်းပါ။"
      },
      {
        "type": "h2",
        "text": "၅။ အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ"
      },
      {
        "type": "list",
        "items": [
          "search + summary ကို တစ်ခါတည်း မခေါ်ဘဲ ၂ ဆင့်ခေါ်ရသည့်အတွက် error ကို သီးခြား ကိုင်တွယ်ပါ",
          "extract ကို 3500 စာလုံးအောက် ဖြတ်ပါ (Telegram limit)",
          "ရလဒ် ၃ ခုခွဲပြချင်လျှင် inline button ဖြင့် ရွေးခိုင်းနိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၆။ လက်တွေ့ လေ့ကျင့်ခန်း"
      },
      {
        "type": "ol",
        "items": [
          "ရလဒ်များစွာကို inline button ၃ ခုဖြင့် ရွေးနိုင်အောင် လုပ်ပါ",
          "ဘာသာစကား (en / my) ရွေးနိုင်သည့် option ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၇။ မေးလေ့ရှိသော မေးခွန်းများ"
      },
      {
        "type": "list",
        "items": [
          "Q: API key လိုသလား? → A: မလိုပါ — Wikipedia API သည် အခမဲ့ဖြစ်သည်",
          "Q: ပုံ ပါရသလား? → A: summary response ထဲက thumbnail.source ကို reply_photo ဖြင့် ပို့နိုင်သည်"
        ]
      },
      {
        "type": "summary",
        "items": [
          "Search API → summary API နှစ်ဆင့် ခေါ်သည်",
          "extract + link ကို ပြသည်",
          "မတွေ့လျှင် အသိပေးသည်",
          "ဘာသာစကား base URL ပြောင်းနိုင်သည်"
        ]
      }
    ]
  },
  {
    "id": 25,
    "icon": "edit",
    "title": "Image Editor Bot",
    "desc": "ပုံကို resize / watermark / format ပြောင်းပေးတဲ့ bot",
    "duration": 22,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "သုံးသူပို့သော ပုံကို Pillow ဖြင့် resize၊ watermark၊ grayscale စသည့် ပြင်ဆင်မှုများ လုပ်ပြီး ပြန်ပို့ပေးသော bot ဖြစ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "ပုံကို download လုပ်နိုင်မယ်",
          "Pillow ဖြင့် resize / watermark လုပ်နိုင်မယ်",
          "BytesIO ဖြင့် ပြန်ပို့နိုင်မယ်",
          "process အမျိုးအစား ရွေးချယ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 24 — media",
          "သင်ခန်းစာ 12–13 — inline button"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "photo ကို get_file() → download_as_bytearray() ဖြင့် ရယူသည်",
          "Pillow ဖြင့် Image.open() → ပြင်ဆင်သည်",
          "BytesIO ဖြင့် JPEG ပြန်သိမ်းသည်",
          "reply_photo ဖြင့် ပို့သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ လိုအပ်သည့် Package"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-telegram-bot Pillow"
      },
      {
        "type": "h2",
        "text": "၃။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import io\nfrom PIL import Image, ImageDraw\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\ndef edit_image(data: bytes) -> bytes:\n    img = Image.open(io.BytesIO(data)).convert(\"RGB\")\n    img.thumbnail((512, 512))                 # resize\n    d = ImageDraw.Draw(img)\n    d.text((10, img.height - 20), \"AmkyawDev\", fill=(255, 255, 255))  # watermark\n    out = io.BytesIO()\n    img.save(out, format=\"JPEG\", quality=85)\n    return out.getvalue()\n\nasync def on_photo(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    f = await update.message.photo[-1].get_file()\n    data = await f.download_as_bytearray()\n    await update.message.reply_photo(edit_image(bytes(data)))\n\napp = ApplicationBuilder().token(os.getenv(\"BOT_TOKEN\")).build()\napp.add_handler(MessageHandler(filters.PHOTO, on_photo))\napp.run_polling()"
      },
      {
        "type": "h2",
        "text": "၄။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "ပုံတစ်ပုံ ပို့ပါ",
          "resize + watermark ပါသော ပုံ ပြန်ရမည်",
          "ပုံကြီး / ပုံသေး နှစ်မျိုး စမ်းပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "BytesIO ကို seek(0) မလုပ်လျှင် ပုံ ပို့မရ",
          "Pillow မတပ်ဆင်လျှင် ImportError",
          "PNG (alpha) ကို JPEG ပြောင်းရင် convert('RGB') လိုသည်",
          "ပုံကြီးလွန်လျှင် memory များနိုင်"
        ]
      },
      {
        "type": "tip",
        "text": "Burmese watermark စာသားအတွက် NotoSansMyanmar ttf ဖိုင်ကို ImageFont.truetype() ဖြင့် သုံးပါ။"
      },
      {
        "type": "h2",
        "text": "၅။ အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ"
      },
      {
        "type": "list",
        "items": [
          "ပုံကို အမြဲ convert('RGB') လုပ်ပြီးမှ JPEG သိမ်းပါ",
          "operation ကို inline button (Resize / Grayscale / Watermark) ဖြင့် ရွေးခိုင်းပါ",
          "thumbnail() သည် aspect ratio ကို ထိန်းပေးသည် — crop လိုလျှင် ImageOps.fit() သုံးပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၆။ လက်တွေ့ လေ့ကျင့်ခန်း"
      },
      {
        "type": "ol",
        "items": [
          "Grayscale / Blur / Rotate option များ ထည့်ပါ",
          "ပုံကို PNG / WEBP အဖြစ် ပြောင်းပေးသည့် option ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၇။ မေးလေ့ရှိသော မေးခွန်းများ"
      },
      {
        "type": "list",
        "items": [
          "Q: အရွယ်အစား ရွေးချယ်နိုင်အောင် ဘယ်လိုလုပ်မလဲ? → A: callback_data='resize:512' စသည်ဖြင့် ပို့ပြီး Image.thumbnail() ကို သုံးပါ",
          "Q: ပုံအရည်အသွေး မကျအောင်? → A: quality=85–92 နှင့် format='PNG' (lossless) ကို ရွေးပါ"
        ]
      },
      {
        "type": "summary",
        "items": [
          "get_file() → download_as_bytearray() ဖြင့် ပုံ ရယူသည်",
          "Pillow ဖြင့် resize / watermark လုပ်သည်",
          "BytesIO ဖြင့် ပြန်ပို့သည်",
          "convert('RGB') ကို မမေ့ပါနှင့်"
        ]
      }
    ]
  },
  {
    "id": 26,
    "icon": "captions",
    "title": "Subtitle / Caption Bot",
    "desc": "စာသားများကို SRT subtitle ဖိုင် ဖန်တီးပေးတဲ့ bot",
    "duration": 22,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "စာကြောင်းများ (တစ်ကြောင်းချင်း) ကို လက်ခံပြီး SRT subtitle ဖိုင်အဖြစ် ပြောင်းပေးသော bot ဖြစ်သည်။ ဘာသာပြန်ခြင်းနှင့် တွဲသုံးနိုင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "စာကြောင်းများကို ခွဲနိုင်မယ်",
          "SRT time format ဖန်တီးနိုင်မယ်",
          "UTF-8 file အဖြစ် ပို့နိုင်မယ်",
          "ဘာသာပြန်နှင့် ပေါင်းစပ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 8 — message handling",
          "သင်ခန်းစာ 24 — document ပို့ခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "စာသားကို line ခွဲသည်",
          "တစ်ကြောင်းချင်း 3 စက္ကန့် အချိန်တွဲပေးသည်",
          "SRT format ဖန်တီးသည်",
          "UTF-8 document အဖြစ် ပို့သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import io\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\ndef to_srt(lines):\n    out = []\n    for i, line in enumerate(lines, 1):\n        start = (i - 1) * 3\n        end = start + 3\n        out.append(\n            f\"{i}\\n00:00:{start:02d},000 --> 00:00:{end:02d},000\\n{line}\\n\")\n    return \"\\n\".join(out)\n\nasync def make_srt(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    lines = [l.strip() for l in (update.message.text or \"\").splitlines() if l.strip()]\n    if not lines:\n        return\n    srt = to_srt(lines)\n    buf = io.BytesIO(srt.encode(\"utf-8\"))\n    await update.message.reply_document(buf, filename=\"subtitle.srt\")\n\napp = ApplicationBuilder().token(os.getenv(\"BOT_TOKEN\")).build()\napp.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, make_srt))\napp.run_polling()"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "စာကြောင်း ၃ ကြောင်း ပို့ပါ",
          "subtitle.srt file ပြန်ရမည်",
          "file ကို VLC / player တွင် စမ်းပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "60 စက္ကန့်ကျော်လျှင် 00:00:65 ကဲ့သို့ မမှန်သော time ဖြစ်နိုင် → HH:MM:SS တွက်ချက်ရမည်",
          "UTF-8 မဟုတ်လျှင် မြန်မာစာ ပျက်နိုင်",
          "စာကြောင်း ရှည်လွန်လျှင် subtitle ဖတ်ရခက်"
        ]
      },
      {
        "type": "tip",
        "text": "အချိန်ကို မှန်ကန်စွာ တွက်ရန် divmod(total, 3600) ဖြင့် HH:MM:SS ပြောင်းပါ။"
      },
      {
        "type": "h2",
        "text": "၄။ အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ"
      },
      {
        "type": "list",
        "items": [
          "time ကို စက္ကန့်မှ HH:MM:SS,mmm သို့ helper function ဖြင့် ပြောင်းပါ",
          "မြန်မာစာကို encode('utf-8') ဖြင့် အမြဲ သိမ်းပါ",
          "deep-translator ဖြင့် line တစ်ခုချင်း ဘာသာပြန်ပြီးမှ SRT ဖန်တီးနိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၅။ လက်တွေ့ လေ့ကျင့်ခန်း"
      },
      {
        "type": "ol",
        "items": [
          "line တစ်ကြောင်းချင်း English → Burmese ဘာသာပြန်ပြီး SRT ထုတ်ပါ",
          "SRT ဖိုင်ကို ပြန်ဖတ်ပြီး time ကို ပြင်နိုင်သည့် /srt command ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၆။ မေးလေ့ရှိသော မေးခွန်းများ"
      },
      {
        "type": "list",
        "items": [
          "Q: VTT format လိုချင်ရင်? → A: 'WEBVTT' header ထည့်ပြီး time separator ကို '.' ပြောင်းပါ",
          "Q: စာကြောင်း အလိုက် အချိန် ကိုယ်တိုင်သတ်မှတ်ချင်ရင်? → A: '00:00:03 --> 00:00:07 | စာသား' ပုံစံ parse လုပ်ပါ"
        ]
      },
      {
        "type": "summary",
        "items": [
          "စာကြောင်းများကို SRT time format ဖြင့် ဖန်တီးသည်",
          "UTF-8 document အဖြင့် ပို့သည်",
          "HH:MM:SS တွက်ချက်မှု မှန်ရမည်",
          "ဘာသာပြန်နှင့် ပေါင်းစပ်နိုင်သည်"
        ]
      }
    ]
  },
  {
    "id": 27,
    "icon": "calculator",
    "title": "Calculator / Math Solver Bot",
    "desc": "သင်္ချာ expression ပို့ရင် တွက်ပေးတဲ့ bot",
    "duration": 18,
    "level": "အလွယ်",
    "blocks": [
      {
        "type": "p",
        "text": "သင်္ချာ expression (ဥပမာ 2 + 3 * 4, (10 - 2) / 4) ကို လုံခြုံစွာ တွက်ချက်ပေးသော bot ဖြစ်သည်။ eval() ကို တိုက်ရိုက် မသုံးဘဲ ast ဖြင့် ခွင့်ပြုထားသော operator များကိုသာ လုပ်ဆောင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "သင်္ချာ expression ကို parse နိုင်မယ်",
          "ast ဖြင့် လုံခြုံစွာ တွက်နိုင်မယ်",
          "မမှန်သော input ကို တားဆီးနိုင်မယ်",
          "ရလဒ်ကို ပြသနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 5 — MessageHandler",
          "သင်ခန်းစာ 29 — security mindset"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "expression ကို ast.parse(expr, mode='eval') ဖြင့် parse သည်",
          "ခွင့်ပြုထားသော node (Constant, BinOp) ကိုသာ တွက်သည်",
          "ရလဒ်ကို reply သည်",
          "မမှန်သော expression အတွက် error message ပြသည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import ast, operator\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nOPS = {ast.Add: operator.add, ast.Sub: operator.sub,\n       ast.Mult: operator.mul, ast.Div: operator.truediv,\n       ast.Pow: operator.pow, ast.Mod: operator.mod}\n\ndef safe_eval(node):\n    if isinstance(node, ast.Expression):\n        return safe_eval(node.body)\n    if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):\n        return node.value\n    if isinstance(node, ast.BinOp):\n        return OPS[type(node.op)](safe_eval(node.left), safe_eval(node.right))\n    raise ValueError(\"not allowed\")\n\nasync def calc(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    expr = (update.message.text or \"\").strip()\n    try:\n        result = safe_eval(ast.parse(expr, mode=\"eval\"))\n        await update.message.reply_text(f\"= {result}\")\n    except Exception:\n        await update.message.reply_text(\"ဥပမာ: 2 + 3 * 4 လို ရေးပါ\")\n\napp = ApplicationBuilder().token(os.getenv(\"BOT_TOKEN\")).build()\napp.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, calc))\napp.run_polling()"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "2 + 3 * 4 ပို့ပါ",
          "= 14 ပြန်ရမည်",
          "(10 - 2) / 4 ပို့ပါ → = 2.0 ရမည်"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "eval() ကို ဘယ်တော့မှ မသုံးပါနှင့် — code injection ဖြစ်နိုင်သည်",
          "0 ဖြင့် စားလျှင် ZeroDivisionError",
          "** (power) အကြီးလွန်းလျှင် CPU ပြည့်နိုင်သည် → ကန့်သတ်ပါ"
        ]
      },
      {
        "type": "warn",
        "text": "သုံးသူ input ကို eval() ဖြင့် တိုက်ရိုက် တွက်ခြင်းသည် အန္တရာယ်များသည်။ ast whitelist ကိုသာ သုံးပါ။"
      },
      {
        "type": "h2",
        "text": "၄။ အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ"
      },
      {
        "type": "list",
        "items": [
          "operator နှင့် node အမျိုးအစားများကို whitelist ဖြင့် ကန့်သတ်ပါ",
          "exponent အကြီးလွန်းခြင်းနှင့် digit အရှည်ကို ကန့်သတ်ပါ",
          "သင်္ချာ function (sqrt, sin) လိုလျှင် ast.Call ကို သီးခြား ခွင့်ပြုထားသော function များဖြင့်သာ ဖွင့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၅။ လက်တွေ့ လေ့ကျင့်ခန်း"
      },
      {
        "type": "ol",
        "items": [
          "sqrt / sin / cos ကို ခွင့်ပြုသည့် function whitelist ထည့်ပါ",
          "sympy ဖြင့် equation ဖြေရှင်းသည့် option ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၆။ မေးလေ့ရှိသော မေးခွန်းများ"
      },
      {
        "type": "list",
        "items": [
          "Q: ဘာကြောင့် eval() မသုံးရသလဲ? → A: သုံးသူက __import__('os').system(...) စသည့် code ပို့နိုင်သည်",
          "Q: ရာခိုင်နှုန်း (%) တွက်လိုရင်? → A: '15% of 200' ကို parse လုပ်ပြီး 200*15/100 သို့ ပြောင်းနိုင်သည်"
        ]
      },
      {
        "type": "summary",
        "items": [
          "ast.parse + whitelist operator ဖြင့် တွက်သည်",
          "eval() ကို လုံးဝ မသုံးပါ",
          "မမှန် input အတွက် error message ပြသည်",
          "exponent / digit ကန့်သတ်ပါ"
        ]
      }
    ]
  },
  {
    "id": 28,
    "icon": "key",
    "title": "Password / UUID Generator Bot",
    "desc": "လုံခြုံသော password နှင့် UUID ထုတ်ပေးတဲ့ bot",
    "duration": 15,
    "level": "အလွယ်",
    "blocks": [
      {
        "type": "p",
        "text": "secrets module ဖြင့် လုံခြုံသော password နှင့် uuid4 ထုတ်ပေးသော bot ဖြစ်သည်။ random မဟုတ်ဘဲ cryptographic-strength ဖြစ်သော secrets ကို သုံးသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "secrets ဖြင့် password ထုတ်နိုင်မယ်",
          "အရှည် / character set ရွေးနိုင်မယ်",
          "uuid4 ထုတ်နိုင်မယ်",
          "မလုံခြုံသော random ကို မသုံးအောင် သိမယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 7 — CommandHandler / context.args"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "context.args မှ အရှည်ကို ဖတ်သည်",
          "ကန့်သတ်ချက် (8–64) အတွင်း ထိန်းသည်",
          "secrets.choice() ဖြင့် password ဖန်တီးသည်",
          "reply လုပ်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import secrets, string, uuid\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, CommandHandler, ContextTypes\n\nALPHABET = string.ascii_letters + string.digits + \"!@#$%^&*\"\n\nasync def password(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    length = 16\n    if context.args:\n        try:\n            length = max(8, min(64, int(context.args[0])))\n        except ValueError:\n            pass\n    pwd = \"\".join(secrets.choice(ALPHABET) for _ in range(length))\n    await update.message.reply_text(f\"Password ({length}):\\n{pwd}\")\n\nasync def gen_uuid(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    await update.message.reply_text(str(uuid.uuid4()))\n\napp = ApplicationBuilder().token(os.getenv(\"BOT_TOKEN\")).build()\napp.add_handler(CommandHandler(\"password\", password))\napp.add_handler(CommandHandler(\"uuid\", gen_uuid))\napp.run_polling()"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "/password ပို့ပါ → 16 လုံး password ရမည်",
          "/password 32 ပို့ပါ → 32 လုံး ရမည်",
          "/uuid ပို့ပါ → UUID ရမည်"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "random ကို မသုံးပါနှင့် — secrets ကို သုံးပါ",
          "အရှည် ကန့်သတ်မထားလျှင် memory/time ပြည့်နိုင်",
          "password ကို log / database တွင် မသိမ်းပါနှင့်"
        ]
      },
      {
        "type": "warn",
        "text": "Password ကို bot log သို့မဟုတ် database တွင် မသိမ်းပါနှင့်။ သုံးသူက chat ထဲ မသိမ်းချင်လျှင် auto-delete နည်းလမ်းကို အကြံပြုပါ။"
      },
      {
        "type": "h2",
        "text": "၄။ အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ"
      },
      {
        "type": "list",
        "items": [
          "secrets ကို အမြဲ သုံးပါ — random သည် predictable ဖြစ်နိုင်သည်",
          "အရှည်ကို 8–64 အတွင်း ကန့်သတ်ပါ",
          "option (uppercase/digits only) ကို inline button ဖြင့် ရွေးခိုင်းနိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၅။ လက်တွေ့ လေ့ကျင့်ခန်း"
      },
      {
        "type": "ol",
        "items": [
          "uppercase / digits / symbols ကို ရွေးနိုင်သည့် inline keyboard ထည့်ပါ",
          "password strength (weak/medium/strong) ကို တွက်ပြပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၆။ မေးလေ့ရှိသော မေးခွန်းများ"
      },
      {
        "type": "list",
        "items": [
          "Q: secrets နဲ့ random ဘာကွာသလဲ? → A: secrets သည် OS ၏ cryptographic random ကို သုံးသည်၊ password အတွက် ပိုလုံခြုံသည်",
          "Q: uuid4 နဲ့ uuid1 ဘာကွာသလဲ? → A: uuid1 က MAC/time ပါသဖြင့် privacy အတွက် uuid4 ကို သုံးပါ"
        ]
      },
      {
        "type": "summary",
        "items": [
          "secrets.choice() ဖြင့် password ထုတ်သည်",
          "uuid.uuid4() ဖြင့် UUID ထုတ်သည်",
          "အရှည်ကို ကန့်သတ်သည်",
          "password ကို log မတင်ပါနှင့်"
        ]
      }
    ]
  },
  {
    "id": 29,
    "icon": "shield",
    "title": "Group Moderation / Anti-Spam Bot",
    "desc": "Group မှာ link / spam ကို ကာကွယ်ပေးတဲ့ moderation bot",
    "duration": 25,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "အုပ်စုထဲတွင် spam link များကို အလိုအလျောက် ဖျက်ခြင်း၊ သတိပေးချက် ပို့ခြင်း၊ မသင့်လျော်သော စာများကို စစ်ဆေးခြင်းတို့ကို လုပ်ပေးသော moderation အုပ်စု bot ဖြစ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Group message များကို ဖမ်းနိုင်မယ်",
          "Admin ဟုတ်မဟုတ် စစ်နိုင်မယ်",
          "Spam link ကို ရှာဖွေဖျက်နိုင်မယ်",
          "အသင်းဝင်အသစ်ကို ကြိုဆိုနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 8 — MessageHandler / filters",
          "သင်ခန်းစာ 23 — admin",
          "သင်ခန်းစာ 29 — rate limiting"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "Group message ကို ဖမ်းသည်",
          "ပို့သူက admin ဟုတ်မဟုတ် get_member() ဖြင့် စစ်သည်",
          "link / spam pattern ကို Regex ဖြင့် ရှာသည်",
          "တွေ့လျှင် message ကို delete လုပ်ပြီး သတိပေးသည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import re\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, MessageHandler, filters, ContextTypes\n\nLINK_RE = re.compile(r\"https?://\\S+|t\\.me/\\S+\")\n\nasync def on_message(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    msg = update.message\n    if not msg or not msg.text:\n        return\n\n    member = await msg.chat.get_member(msg.from_user.id)\n    if member.status in (\"administrator\", \"creator\"):\n        return\n\n    if LINK_RE.search(msg.text):\n        await msg.delete()\n        await msg.chat.send_message(\n            f\"{msg.from_user.first_name} — link ပို့ခြင်း မရပါ\")\n\napp = ApplicationBuilder().token(os.getenv(\"BOT_TOKEN\")).build()\napp.add_handler(MessageHandler(\n    filters.ChatType.GROUPS & filters.TEXT, on_message))\napp.run_polling()"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "Bot ကို group ထဲ ထည့်ပြီး admin ပေးပါ",
          "link ပို့ပါ → ဖျက်ခံရမည်",
          "admin က link ပို့ပါ → မဖျက်ခံရကြောင်း စစ်ပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "Bot ကို admin မပေးထားလျှင် delete မလုပ်နိုင်",
          "privacy mode ကြောင့် message အားလုံး မမြင်နိုင်",
          "false positive — သတင်းထောက် link များပါ ဖျက်ခံရနိုင်"
        ]
      },
      {
        "type": "warn",
        "text": "Moderation rule များကို ဂရုတစိုက် စမ်းပါ — မှားယွင်းဖျက်ခြင်းက သုံးသူများ စိတ်ပျက်စေနိုင်သည်။"
      },
      {
        "type": "h2",
        "text": "၄။ အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ"
      },
      {
        "type": "list",
        "items": [
          "Bot ကို admin (delete permission) ပေးထားရမည်",
          "ခွင့်ပြုထားသော domain allowlist ကို ထားပါ",
          "spam ထပ်ခါတလဲလဲ ပို့လျှင် cooldown / mute ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၅။ လက်တွေ့ လေ့ကျင့်ခန်း"
      },
      {
        "type": "ol",
        "items": [
          "အသင်းဝင်အသစ် ဝင်လာလျှင် ကြိုဆိုစာ ပို့ပါ (ChatMemberHandler)",
          "Link ပို့သူကို 3 ကြိမ်မြောက် mute / kick လုပ်သည့် logic ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၆။ မေးလေ့ရှိသော မေးခွန်းများ"
      },
      {
        "type": "list",
        "items": [
          "Q: privacy mode ဆိုတာ ဘာလဲ? → A: Bot က command / mention များကိုသာ မြင်ရသည့် default mode ဖြစ်သည်; BotFather /setprivacy ဖြင့် ပြောင်းနိုင်သည်",
          "Q: ဖျက်ထားသည့် message ကို ပြန်ယူနိုင်သလား? → A: မရပါ — ဖျက်ပြီးလျှင် ပြန်မရနိုင်ပါ"
        ]
      },
      {
        "type": "summary",
        "items": [
          "Group message ကို ဖမ်းပြီး admin ဟုတ်မဟုတ် စစ်သည်",
          "Link Regex ဖြင့် spam ကို ရှာသည်",
          "delete() လုပ်ပြီး သတိပေးသည်",
          "Bot ကို admin ပေးထားရမည်"
        ]
      }
    ]
  },
  {
    "id": 30,
    "icon": "chat",
    "title": "Feedback / Contact Bot",
    "desc": "သုံးသူအကြံပြုချက်ကို admin ဆီ ပို့ပေးတဲ့ bot",
    "duration": 20,
    "level": "အလယ်အလတ်",
    "blocks": [
      {
        "type": "p",
        "text": "သုံးသူများထံမှ အကြံပြုချက်၊ ပြဿနာ၊ မေးခွန်းများကို လက်ခံပြီး admin ဆီ forward လုပ်ပေးသော contact / feedback bot ဖြစ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Feedback mode ကို စီမံနိုင်မယ်",
          "Admin ဆီ forward လုပ်နိုင်မယ်",
          "သုံးသူကို အတည်ပြုစာ ပြန်ပို့နိုင်မယ်",
          "spam ကို ကာကွယ်နိုင်မယ"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 7 — CommandHandler",
          "သင်ခန်းစာ 23 — admin ID"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ လုပ်ဆောင်ပုံ (Flow)"
      },
      {
        "type": "ol",
        "items": [
          "သုံးသူက /feedback ပို့သည်",
          "bot က 'အကြံပြုချက် ရေးပါ' ဟု တုံ့ပြန်သည်",
          "သုံးသူ message ကို admin ဆီ send_message / forward လုပ်သည်",
          "သုံးသူကို ကျေးဇူးတင်စာ ပြန်ပို့သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ အဓိက Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import os\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, CommandHandler, MessageHandler, filters, ContextTypes\n\nADMIN_ID = int(os.getenv(\"ADMIN_ID\", \"0\"))\nWAITING = set()\n\nasync def feedback_cmd(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    WAITING.add(update.effective_user.id)\n    await update.message.reply_text(\"သင့် အကြံပြုချက် / ပြဿနာကို ရေးပို့ပါ\")\n\nasync def on_text(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    uid = update.effective_user.id\n    if uid not in WAITING:\n        return\n    WAITING.discard(uid)\n    u = update.effective_user\n    await context.bot.send_message(\n        ADMIN_ID,\n        f\"Feedback from {u.full_name} (@{u.username or '-'})\\n\\n{update.message.text}\")\n    await update.message.reply_text(\"ပို့ပေးလိုက်ပါတယ်၊ ကျေးဇူးတင်ပါတယ်\")\n\napp = ApplicationBuilder().token(os.getenv(\"BOT_TOKEN\")).build()\napp.add_handler(CommandHandler(\"feedback\", feedback_cmd))\napp.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, on_text))\napp.run_polling()"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "/feedback ပို့ပါ → ရေးရန် တောင်းဆိုစာ ရမည်",
          "အကြံပြုချက် ပို့ပါ → admin ဆီ ရောက်မည်",
          "သုံးသူက ကျေးဇူးတင်စာ ရမည်"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "ADMIN_ID မမှန် / မရှိလျှင် forward မရောက်",
          "WAITING set ကို memory ထဲသာ ထားလျှင် restart ဖြစ်လျှင် ပျောက်မည်",
          "spam အကြံပြုချက်များကို rate limit မထားလျှင် admin chat ပြည့်နိုင်သည်"
        ]
      },
      {
        "type": "tip",
        "text": "ConversationHandler သို့မဟုတ် database (status column) ဖြင့် waiting state ကို သိမ်းထားခြင်းက ပိုကြာခံနိုင်သည်။"
      },
      {
        "type": "h2",
        "text": "၄။ အကောင်းဆုံး လေ့ကျင့်ရှေ့နည်းများ"
      },
      {
        "type": "list",
        "items": [
          "ADMIN_ID ကို .env မှာ ထားပြီး int() ပြောင်းပါ",
          "သုံးသူတစ်ဦးချင်း cooldown ထားပါ",
          "/cancel command ဖြင့် feedback mode ကို ဖျက်နိုင်အောင် လုပ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၅။ လက်တွေ့ လေ့ကျင့်ခန်း"
      },
      {
        "type": "ol",
        "items": [
          "အကြံပြုချက်များကို SQLite တွင် သိမ်းပြီး /feedbacks command ဖြင့် admin ကြည့်နိုင်အောင် လုပ်ပါ",
          "admin က ပြန်ဖြေလျှင် သုံးသူဆီ ပြန်ပို့သည့် reply flow ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "၆။ မေးလေ့ရှိသော မေးခွန်းများ"
      },
      {
        "type": "list",
        "items": [
          "Q: forward_message နဲ့ send_message ဘာကွာသလဲ? → A: forward က မူရင်း message ကို ပုံစံတူ ပို့သည်; send_message က စာသား အသစ်ဖြင့် ပို့သည်",
          "Q: အမည်မသိ (anonymous) feedback လက်ခံနိုင်သလား? → A: ရသည် — @username မရှိလျှင် user id ကို ပြပါ"
        ]
      },
      {
        "type": "summary",
        "items": [
          "/feedback command ဖြင့် feedback mode စတင်သည်",
          "သုံးသူ message ကို admin ဆီ ပို့သည်",
          "ကျေးဇူးတင်စာ ပြန်ပို့သည်",
          "state ကို DB တွင် သိမ်းနိုင်သည်"
        ]
      }
    ]
  }
];
