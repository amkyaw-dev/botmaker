/* ============================================================
   30 Lessons — AmkyawDev Bot Documentary (teacher edition)
   ============================================================ */
const LESSONS = [
  {
    "id": 1,
    "title": "Telegram Bot ဆိုတာ ဘာလဲ",
    "desc": "Bot ရဲ့ အခြေခံသဘောတရား၊ Bot API နှင့် Polling/Webhook",
    "duration": 10,
    "blocks": [
      {
        "type": "p",
        "text": "ဒီသင်ခန်းစာမှာ Telegram Bot ရဲ့ အခြေခံသဘောတရား၊ Bot နှင့် သာမန် user account ကွာခြားချက်၊ Bot API နှင့် မည်သို့ဆက်သွယ်သလဲ ဆိုတာကို ဆရာသင်ကြားသလို အစဉ်လိုက် လေ့လာပါမယ်။"
      },
      {
        "type": "objectives",
        "items": [
          "Telegram Bot ဆိုတာ ဘာလဲ ရှင်းလင်းစွာ ပြောနိုင်မယ်",
          "Bot နှင့် user account ကွာခြားချက် သိမယ်",
          "Bot API ရဲ့ အလုပ်လုပ်ပုံ (user → Telegram → bot) နားလည်မယ်",
          "Polling နှင့် Webhook ခြားနားချက် အကြမ်းဖျင်း သိမယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "Telegram app (phone သို့ desktop)",
          "Python အခြေခံ (variable, function) အနည်းငယ်"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Bot ဆိုတာ ဘာလဲ"
      },
      {
        "type": "p",
        "text": "Bot ဆိုတာ Telegram ပေါ်မှာ လူတစ်ယောက်လို စကားပြောဆိုပြီး အလိုအလျောက် တုံ့ပြန်ပေးတဲ့ program တစ်ခုပါ။ Bot မှာ ကိုယ်ပိုင် username (အဆုံးမှာ bot ပါ) ရှိပြီး Telegram ၏ Bot API ကနေ ထိန်းချုပ်ပါတယ်။"
      },
      {
        "type": "h2",
        "text": "၂။ Bot နှင့် User Account ကွာခြားချက်"
      },
      {
        "type": "list",
        "items": [
          "User account — လူတစ်ဦး ကိုယ်တိုင် အသုံးပြုသော အကောင့်",
          "Bot account — program က အလိုအလျောက် ပြန်ဖြေသော အကောင့် (BotFather နှင့် ဖန်တီး)",
          "Bot ကို chat အုပ်စုထဲတွင် ထည့်ပြီး /command များဖြင့် ခေါ်ယူနိုင်သည်",
          "Bot သည် privacy mode ကြောင့် သူ့ကို ရည်ရွယ်သော message / command များကိုသာ ဖတ်နိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၃။ အလုပ်လုပ်ပုံ (Flow)"
      },
      {
        "type": "p",
        "text": "သုံးသူက message ပို့သည် → Telegram server က ထို message ကို Bot API (HTTP) မှတဆင့် သင့် program ဆီ ပို့သည် → သင့် program က စီမံပြီး reply ပြန်ပို့သည် → Telegram က သုံးသူဆီ ပြသသည်။"
      },
      {
        "type": "ol",
        "items": [
          "သုံးသူက message ပို့သည်",
          "Telegram က update object ကို Bot API ကနေ ပေးပို့သည်",
          "သင့် code က update ကို လက်ခံစီမံသည်",
          "reply ကို sendMessage API ဖြင့် ပြန်ပို့သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၄။ Polling နှင့် Webhook"
      },
      {
        "type": "p",
        "text": "Update ရယူဖို့ နည်းလမ်း နှစ်မျိုးရှိပြီး တစ်မျိုးချင်းစီတွင် အားသာချက် ကိုယ်စီရှိပါတယ်။"
      },
      {
        "type": "list",
        "items": [
          "Polling — သင့် program က Telegram ကို အလှည့်ကျ မေးမြန်းသည် (getUpdates)။ စတင်ရန် လွယ်၊ local တွင် စမ်းရလွယ်",
          "Webhook — Telegram က သင့် server URL ဆီ update ကို တိုက်ရိုက်ပို့သည်။ production တွင် ပိုမြန်ပြီး သက်သာသည်"
        ]
      },
      {
        "type": "tip",
        "text": "သင်ခန်းစာအစပိုင်းတွင် Polling ကို အသုံးပြုပါမယ် — setup လွယ်ပြီး စမ်းရလွယ်ကူသောကြောင့်ပါ။ Webhook ကို သင်ခန်းစာ 21 တွင် အသေးစိတ် လေ့လာပါမယ်။"
      },
      {
        "type": "warn",
        "text": "Bot token သည် secret ဖြစ်သည်။ GitHub / public နေရာများတွင် ဘယ်တော့မှ မတင်ပါနှင့်။"
      },
      {
        "type": "summary",
        "items": [
          "Bot = Telegram ပေါ်က အလိုအလျောက် ပြန်ဖြေသော program",
          "Bot API က HTTP ဖြင့် update/reply ဖလှယ်သည်",
          "Polling = ကိုယ်က မေးသည်; Webhook = Telegram က ပို့သည်",
          "BotFather ဖြင့် bot ဖန်တီးပြီး token ရယူရမည်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Bot API သည် HTTPS + JSON အပေါ် အလုပ်လုပ်သော REST API ဖြစ်သည်။ api.telegram.org/bot<TOKEN>/<METHOD> သို့ request ပို့သည်။ Bot တစ်ခုလျှင် စက္ကန့် ၃၀ message၊ chat တစ်ခုလျှင် စက္ကန့် ၁ message ကဲ့သို့ rate limit များ ရှိသဖြင့် ပို့ဆောင်မှုကို ထိန်းသိမ်းရမည်။"
      },
      {
        "type": "list",
        "items": [
          "getMe ဖြင့် bot အချက်အလက် စစ်ဆေးနိုင်သည်",
          "getUpdates — long polling; Telegram က update များ သိမ်းထားပြီး ကိုယ်က မေးမြန်းသည်",
          "Bot သည် login မလိုပါ — token လက်ဝယ်ရှိခြင်းက အခွင့်အရေးဖြစ်သည်",
          "Bot API ကို polling / webhook နှစ်နည်းထဲက တစ်နည်းသာ တစ်ချိန်တည်း သုံးရမည်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "curl https://api.telegram.org/bot$BOT_TOKEN/getMe ဖြင့် bot အချက်အလက် ကြည့်ပါ",
          "getUpdates ကို timeout=10 ဖြင့် ခေါ်ပြီး update JSON ဖွဲ့စည်းပုံကို ဖတ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Bot နဲ့ Channel ဘာကွာသလဲ? → A: Channel က ကြေညာချက် ထုတ်ရာ; Bot က သုံးသူနှင့် အပြန်အလှန် တုံ့ပြန်သည်",
          "Q: Bot က အုပ်စုထဲမှာ message အားလုံး ဘာကြောင့် မမြင်တာလဲ? → A: privacy mode ကြောင့် command / mention ကိုသာ မြင်သည်"
        ]
      }
    ]
  },
  {
    "id": 2,
    "title": "BotFather နှင့် Bot Token ရယူခြင်း",
    "desc": "BotFather ဖြင့် Bot အသစ်ဖန်တီးပြီး Token ရယူနည်း",
    "duration": 12,
    "blocks": [
      {
        "type": "p",
        "text": "Bot တစ်ခု ဖန်တီးဖို့ Telegram မှာရှိတဲ့ @BotFather ကို အသုံးပြုရပါတယ်။ BotFather က bot name နှင့် username ကို သတ်မှတ်ပြီး API token ကို ပေးပါတယ်။"
      },
      {
        "type": "objectives",
        "items": [
          "BotFather မှာ bot အသစ် ဖန်တီးနိုင်မယ်",
          "Bot username စည်းမျဉ်း သိမယ်",
          "Bot token ကို ရယူပြီး လုံခြုံစွာ သိမ်းဆည်းနိုင်မယ်",
          "Token ပေါက်ကြားရင် ဘယ်လို ကိုင်တွယ်ရမလဲ သိမယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "Telegram app တွင် @BotFather ကို ရှာနိုင်ခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ BotFather ကို ရှာခြင်း"
      },
      {
        "type": "p",
        "text": "Telegram search မှာ @BotFather (blue tick) ကို ရှာပြီး Start နှိပ်ပါ။ /help ပို့ပြီး command စာရင်းကို ကြည့်နိုင်ပါတယ်။"
      },
      {
        "type": "h2",
        "text": "၂။ Bot အသစ် ဖန်တီးခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "BotFather မှာ /newbot ပို့ပါ",
          "Bot ရဲ့ ပြသမယ့် အမည် (display name) ထည့်ပါ — ဥပမာ AmkyawDev Helper",
          "Username ထည့်ပါ — အဆုံးမှာ 'bot' ပါရမည် (ဥပမာ amkyawdev_helper_bot)",
          "အောင်မြင်လျှင် access token (123456:ABC-DEF...) ကို BotFather က ပြန်ပေးမည်"
        ]
      },
      {
        "type": "code",
        "lang": "text",
        "code": "123456789:AAH...example-token...\n# ဤတန်ဖိုးကို .env ဖိုင်ထဲတွင် သိမ်းပါ\nBOT_TOKEN=123456789:AAH...example-token..."
      },
      {
        "type": "p",
        "text": "Token ကို copy ကူးပြီး project ထဲက .env ဖိုင်တွင် BOT_TOKEN= နှင့် သိမ်းပါ။"
      },
      {
        "type": "h2",
        "text": "၃။ Token ဆိုတာ ဘာလဲ"
      },
      {
        "type": "p",
        "text": "Token သည် သင့် bot ကို ထိန်းချုပ်ခွင့်ပေးသော သော့ချက် ဖြစ်သည်။ Token ရှိသူတိုင်း bot ကို ထိန်းချုပ်နိုင်သောကြောင့် လူမသိအောင် ထိန်းသိမ်းရမည်။"
      },
      {
        "type": "h2",
        "text": "၄။ အသုံးဝင်သော BotFather Commands"
      },
      {
        "type": "list",
        "items": [
          "/setdescription — bot အကြောင်း ရှင်းလင်းချက်",
          "/setabouttext — profile ၏ about text",
          "/setuserpic — bot ၏ profile ပုံ",
          "/setcommands — /start စသည့် command စာရင်း သတ်မှတ်ရန်",
          "/revoke — token အဟောင်း ပယ်ဖျက်ပြီး အသစ်ထုတ်ရန်"
        ]
      },
      {
        "type": "warn",
        "text": "Token ကို chat, screenshot, public repository များတွင် မပြပါနှင့်။ ပေါက်ကြားသွားလျှင် /revoke ဖြင့် token အသစ် ထုတ်ပါ။"
      },
      {
        "type": "summary",
        "items": [
          "@BotFather → /newbot ဖြင့် bot ဖန်တီးသည်",
          "Username အဆုံးတွင် bot ပါရမည်",
          "Token ကို .env တွင် သိမ်းပြီး public မလုပ်ရ",
          "ပေါက်ကြားလျှင် /revoke ဖြင့် အစားထိုးရမည်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Token ၏ ပုံစံမှာ <bot_id>:<secret> ဖြစ်ပြီး နှစ်ပိုင်းလုံး လျှို့ဝှက်စွာ ထိန်းရသည်။ BotFather တွင် /revoke ဖြင့် အဟောင်းကို ပယ်ဖျက်ပြီး အသစ်ထုတ်နိုင်သည်။ /setprivacy, /setinline, /setcommands, /deletebot စသည့် စီမံမှု command များလည်း ရှိသည်။"
      },
      {
        "type": "list",
        "items": [
          "Bot username ကို နောက်ပိုင်း ပြောင်းမရပါ — bot အသစ် ဖန်တီးရမည်",
          "/setprivacy — group ထဲတွင် message ဖတ်နိုင်မှုကို သတ်မှတ်သည်",
          "/deletebot — bot ကို အပြီးဖျက်သည် (token လည်း ပျက်သွားသည်)",
          "Token ကို source control မတင်ရန် .gitignore တွင် .env ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "BotFather တွင် /setcommands ဖြင့် start, help, about သတ်မှတ်ပါ",
          "စမ်းသပ်ရန် bot တစ်ခုအတွက် /revoke လုပ်ပြီး token အသစ် ထည့်ကြည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Token နှစ်ခု တစ်ပြိုင်နက် သုံးလို့ရသလား? → A: မရပါ — token တစ်ခုတည်းသာ အသက်ဝင်သည်",
          "Q: Bot ကို အခြားသူဆီ လွှဲပြောင်းနိုင်သလား? → A: token ကို လွှဲပေးခြင်းဖြင့်သာ လုပ်နိုင်သည်"
        ]
      }
    ]
  },
  {
    "id": 3,
    "title": "Python ပတ်ဝန်းကျင် ပြင်ဆင်ခြင်း",
    "desc": "Python, pip, virtual environment တပ်ဆင်ပုံ",
    "duration": 12,
    "blocks": [
      {
        "type": "p",
        "text": "Bot ရေးဖို့ Python ပတ်ဝန်းကျင်ကို စနစ်တကျ ပြင်ဆင်ထားခြင်းသည် အရေးကြီးပါသည်။ Project တစ်ခုချင်းစီအတွက် virtual environment သုံးခြင်းဖြင့် package ရောနှောမှုကို ကာကွယ်နိုင်ပါသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Python 3.10+ တပ်ဆင်ပြီး version စစ်ဆေးနိုင်မယ်",
          "venv ဖန်တီး / activate လုပ်နိုင်မယ်",
          "pip ဖြင့် package တပ်ဆင်ပြီး requirements.txt သိမ်းနိုင်မယ်",
          "Project ဖွဲ့စည်းပုံ အခြေခံ သိမယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "ကွန်ပျူတာ (Windows / macOS / Linux)",
          "Terminal သို့ Command Prompt အသုံးပြုနိုင်ခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Python တပ်ဆင်ခြင်း"
      },
      {
        "type": "p",
        "text": "python.org မှ Python 3.10+ ကို download လုပ်ပြီး တပ်ဆင်ပါ။ Windows တွင် 'Add python.exe to PATH' ကို အမှတ်ခြစ်ရန် မမေ့ပါနှင့်။"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "python3 --version\npython3 -m pip --version"
      },
      {
        "type": "h2",
        "text": "၂။ Project Folder နှင့် Virtual Environment"
      },
      {
        "type": "p",
        "text": "Virtual environment သည် project သီးသန့် package များကို သီးခြားထားပေးသည်။"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "mkdir amkyaw-bot && cd amkyaw-bot\npython3 -m venv .venv\n# Windows: .venv\\Scripts\\activate\nsource .venv/bin/activate\npip install --upgrade pip"
      },
      {
        "type": "h2",
        "text": "၃။ Package တပ်ဆင်ခြင်း"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-telegram-bot python-dotenv\npip freeze > requirements.txt"
      },
      {
        "type": "h2",
        "text": "၄။ အကြံပြု Project ဖွဲ့စည်းပုံ"
      },
      {
        "type": "code",
        "lang": "text",
        "code": "amkyaw-bot/\n├── .env\n├── .gitignore\n├── requirements.txt\n└── bot.py"
      },
      {
        "type": "tip",
        "text": "သင်ခန်းစာ 10 တွင် folder များကို စနစ်တကျ ခွဲပါမည်။ ယခုတော့ ရိုးရှင်းသော ဖိုင်များဖြင့် စတင်ပါ။"
      },
      {
        "type": "warn",
        "text": ".venv နှင့် .env ကို git မတင်ပါနှင့်။ .gitignore ထဲတွင် ထည့်သတ်မှတ်ပါ။"
      },
      {
        "type": "summary",
        "items": [
          "Python 3.10+ တပ်ဆင်ပြီး version စစ်ပါ",
          "Project တစ်ခုချင်း venv ဖန်တီး / activate လုပ်ပါ",
          "pip install ဖြင့် package တပ်ဆင်ပြီး requirements.txt သိမ်းပါ",
          ".venv / .env ကို git မတင်ပါနှင့်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Virtual environment (venv) သည် project သီးသန့် site-packages ကို ဖန်တီးပေးသည်။ python3 -m pip သုံးခြင်းက pip binary အမှားကို ရှောင်စေသည်။ requirements.txt တွင် version သတ်မှတ်ထားခြင်း (==) က deploy တွင် ပတ်ဝန်းကျင် တူညီစေသည်။"
      },
      {
        "type": "list",
        "items": [
          "venv folder (.venv) ကို git မတင်ပါနှင့်",
          "python3 -m venv .venv → activate → pip install",
          "pip freeze > requirements.txt / pip install -r requirements.txt",
          "PTB v20+ အတွက် Python 3.10+ လိုသည်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "venv အသစ်ဖန်တီးပြီး requirements.txt မှ install ပြန်စမ်းပါ",
          "python -m pip list ဖြင့် package စာရင်း ကြည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: venv နဲ့ conda ဘယ်ဟာ သုံးရမလဲ? → A: စတင်သူများအတွက် venv လုံလောက်သည်",
          "Q: pip install permission denied ဖြစ်ရင်? → A: venv မသုံးဘဲ system တွင် install လုပ်နေလို့ပါ — venv ထဲမှာ install ပါ"
        ]
      }
    ]
  },
  {
    "id": 4,
    "title": "python-telegram-bot မိတ်ဆက်",
    "desc": "လူကြိုက်အများဆုံး Telegram Bot library",
    "duration": 15,
    "blocks": [
      {
        "type": "p",
        "text": "python-telegram-bot (PTB) သည် Telegram Bot API ကို Python ဖြင့် အလွယ်တကူ အသုံးပြုနိုင်ရန် ရေးထားသော library ဖြစ်သည်။ async/await ကို အခြေခံပြီး v20+ တွင် Application ကို ဗဟိုပြုထားသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "PTB ကို pip ဖြင့် တပ်ဆင်နိုင်မယ်",
          "Application object ဖန်တီးနိုင်မယ်",
          "Handler ၏ အလုပ်ကို နားလည်မယ်",
          "run_polling() ဖြင့် bot ကို run နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 2 — Bot token ရရှိထားခြင်း",
          "သင်ခန်းစာ 3 — Python + venv ပြင်ဆင်ထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ PTB တပ်ဆင်ခြင်း"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-telegram-bot python-dotenv"
      },
      {
        "type": "h2",
        "text": "၂။ Application နှင့် Handler"
      },
      {
        "type": "p",
        "text": "Application သည် bot ၏ အဓိက တည်ဆောက်ပုံဖြစ်ပြီး Handler များသည် update အမျိုးအစားအလိုက် မည်သည့် function ကို ခေါ်မည်ကို သတ်မှတ်ပေးသည်။"
      },
      {
        "type": "h2",
        "text": "၃။ ပထမဆုံး Bot (အနည်းဆုံး)"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import os\nfrom telegram import Update\nfrom telegram.ext import ApplicationBuilder, CommandHandler, ContextTypes\n\nTOKEN = os.getenv(\"BOT_TOKEN\")\n\nasync def start(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    await update.message.reply_text(\"မင်္ဂလာပါ! Bot စတင်ပါပြီ။\")\n\ndef main():\n    app = ApplicationBuilder().token(TOKEN).build()\n    app.add_handler(CommandHandler(\"start\", start))\n    app.run_polling()\n\nif __name__ == \"__main__\":\n    main()"
      },
      {
        "type": "h2",
        "text": "၄။ Run လုပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "venv ကို activate လုပ်ပါ",
          "python bot.py run လုပ်ပါ",
          "Telegram မှာ သင့် bot ကို /start ပို့ပါ",
          "reply ရရှိကြောင်း စစ်ဆေးပါ"
        ]
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "TOKEN မထည့်လျှင် 401 Unauthorized",
          "Token ပုံစံမမှန်လျှင် InvalidToken",
          "NetworkError — internet / proxy ကို စစ်ပါ",
          "callback တွင် async def မသုံးလျှင် warning ထွက်မည်"
        ]
      },
      {
        "type": "summary",
        "items": [
          "PTB ကို pip install python-telegram-bot ဖြင့် တပ်ဆင်သည်",
          "Application = bot engine; Handler = event routing",
          "run_polling() သည် polling ကို စတင်သည်",
          "callback များကို async def + await ဖြင့် ရေးရမည်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "PTB v20+ တွင် Application သည် Updater (update ရယူခြင်း) နှင့် Dispatcher (handler ခေါ်ခြင်း) ကို ပေါင်းစပ်ထားသည်။ ApplicationBuilder().token().build() ဖြင့် ဖန်တီးပြီး add_handler() များ ထည့်ကာ run_polling() သို့မဟုတ် run_webhook() ဖြင့် စတင်သည်။ callback များသည် coroutine ဖြစ်ရမည်။"
      },
      {
        "type": "list",
        "items": [
          "ApplicationBuilder().token().build() ဖြင့် app ဖန်တီးသည်",
          "app.add_handler(CommandHandler(...)) ဖြင့် event routing သတ်မှတ်သည်",
          "async def callback(update, context) ပုံစံ သုံးရမည်",
          "run_polling(drop_pending_updates=True) က bot ပိတ်ထားစဉ် update များကို ပယ်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "အနည်းဆုံး bot တစ်ခု run ပြီး /start reply စစ်ပါ",
          "drop_pending_updates=True / False ကွာခြားချက် စမ်းပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: PTB v13 နဲ့ v20 ကွာခြားချက်? → A: v20 တွင် Updater အစား Application + async ကို အဓိကထားသည်",
          "Q: callback တွင် async def မထည့်ရင်? → A: warning ထွက်ပြီး update မလုပ်နိုင်ပါ"
        ]
      }
    ]
  },
  {
    "id": 5,
    "title": "ပထမဆုံး Echo Bot",
    "desc": "ရိုးရှင်းတဲ့ echo bot တည်ဆောက်ခြင်း",
    "duration": 15,
    "blocks": [
      {
        "type": "p",
        "text": "Echo bot သည် သုံးသူပို့သော စာကို ပြန်ပို့ပေးသော bot ဖြစ်ပြီး bot များ၏ အခြေခံ flow (receive → respond) ကို လက်တွေ့ နားလည်စေသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Update ထဲက message ကို ရယူနိုင်မယ်",
          "MessageHandler ကို အသုံးပြုနိုင်မယ်",
          "စာသားကို ပြန်ပို့ (reply) နိုင်မယ်",
          "filter ဖြင့် command နှင့် သာမန်စာကို ခွဲနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 4 — Application တည်ဆောက်နည်း သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ အပြည့်အစုံ Code"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import os\nfrom telegram import Update\nfrom telegram.ext import (\n    ApplicationBuilder, CommandHandler, MessageHandler, filters, ContextTypes)\n\nTOKEN = os.getenv(\"BOT_TOKEN\")\n\nasync def start(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    await update.message.reply_text(\"မင်္ဂလာပါ! စာတစ်ကြောင်း ပို့ကြည့်ပါ။\")\n\nasync def echo(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    await update.message.reply_text(update.message.text)\n\ndef main():\n    app = ApplicationBuilder().token(TOKEN).build()\n    app.add_handler(CommandHandler(\"start\", start))\n    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, echo))\n    app.run_polling()\n\nif __name__ == \"__main__\":\n    main()"
      },
      {
        "type": "h2",
        "text": "၂။ တစ်ကြောင်းချင်း ရှင်းပြချက်"
      },
      {
        "type": "list",
        "items": [
          "filters.TEXT & ~filters.COMMAND — command မဟုတ်သော စာသားများကိုသာ ဖမ်းသည်",
          "update.message.text — သုံးသူ ပို့သော စာသား",
          "update.message.reply_text(...) — သုံးသူ၏ message ကို reply လုပ်သည်",
          "update.effective_user — ပို့သူ user ၏ အချက်အလက်"
        ]
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "python bot.py run",
          "/start ပို့ → နှုတ်ဆက်စာ ရမည်",
          "hello ပို့ → hello ပြန်ရမည်",
          "/help ပို့ → command ဖြစ်သောကြောင့် echo မလုပ်ကြောင်း သတိထားပါ"
        ]
      },
      {
        "type": "tip",
        "text": "filters.TEXT & ~filters.COMMAND သည် /start ကဲ့သို့ command များကို echo မလုပ်အောင် ဖယ်ထုတ်ပေးသည်။"
      },
      {
        "type": "summary",
        "items": [
          "MessageHandler + filters ဖြင့် text ကို ဖမ်းသည်",
          "reply_text ဖြင့် ပြန်ပို့သည်",
          "~filters.COMMAND သည် command များကို ဖယ်ထုတ်သည်",
          "Echo bot သည် receive → respond flow ကို ပြသပေးသည်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Echo bot သည် Update → message → reply flow ကို ပြသပေးသည်။ filters.TEXT & ~filters.COMMAND က command မဟုတ်သော စာသားများကိုသာ ဖမ်းသည်။ handler များသည် အစဉ်လိုက် အလုပ်လုပ်သဖြင့် command handler များကို အရင် ထည့်သင့်သည်။"
      },
      {
        "type": "list",
        "items": [
          "update.message.reply_text() — သုံးသူ message ကို reply",
          "update.effective_message — message မရှိလျှင် None (callback_query တွင် သုံးရလွယ်)",
          "Telegram message limit သည် 4096 စာလုံး",
          "filters.COMMAND ကို ~ ဖြင့် ဖယ်ထုတ်ခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "Echo ကို uppercase ပြန်ပို့အောင် ပြင်ပါ",
          "/start, /help နှင့် echo handler သုံးခု ပေါင်းထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Echo မပြန်တာ ဘာကြောင့်လဲ? → A: handler order, filters, သို့မဟုတ် privacy mode ကို စစ်ပါ",
          "Q: 4096 ကျော်လျှင်? → A: စာသားကို အပိုင်းခွဲ ပို့ပါ"
        ]
      }
    ]
  },
  {
    "id": 6,
    "title": "Update နှင့် Message များ",
    "desc": "Telegram Update object ကို နားလည်ခြင်း",
    "duration": 14,
    "blocks": [
      {
        "type": "p",
        "text": "Telegram က သင့် bot ဆီ ပို့သော data တစ်ခုချင်းကို Update ဟု ခေါ်သည်။ Update ထဲတွင် message, callback_query, inline_query စသည့် အမျိုးအစားများ ပါဝင်နိုင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Update object ၏ အစိတ်အပိုင်းများ သိမယ်",
          "effective_user / effective_chat ကို အသုံးပြုနိုင်မယ်",
          "message attributes များကို ရယူနိုင်မယ်",
          "entities ဆိုတာ ဘာလဲ သိမယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 5 — Echo bot တွင် message ကို ရယူပြီးသား"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Update ၏ အဓိက Fields"
      },
      {
        "type": "list",
        "items": [
          "update.update_id — update ၏ သီးခြား id",
          "update.message — စာသား / မီဒီယာ message",
          "update.callback_query — inline button နှိပ်မှု",
          "update.inline_query — inline mode query",
          "update.effective_user / effective_chat — ပို့သူနှင့် chat"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ Message Attributes"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "async def inspect(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    m = update.message\n    print(\"text:\", m.text)\n    print(\"message_id:\", m.message_id)\n    print(\"chat_id:\", m.chat.id)\n    print(\"from_user:\", m.from_user.id if m.from_user else None)\n    print(\"entities:\", m.entities)"
      },
      {
        "type": "h2",
        "text": "၃။ Entities ဆိုတာ"
      },
      {
        "type": "p",
        "text": "entities သည် text ထဲက link, mention, bold, command စသည့် အထူးအပိုင်းများ၏ တည်နေရာနှင့် အမျိုးအစားကို ဖော်ပြပေးသည်။"
      },
      {
        "type": "list",
        "items": [
          "MessageEntity.BOT_COMMAND — /start ကဲ့သို့ command",
          "MessageEntity.URL — link",
          "MessageEntity.MENTION — @username",
          "MessageEntity.BOLD — အထူစာလုံး"
        ]
      },
      {
        "type": "tip",
        "text": "အများအားဖြင့် update.message မရှိဘဲ update.callback_query ဖြစ်နိုင်သည်။ ထို့ကြောင့် update.effective_message / effective_chat ကို သုံးခြင်းက ပိုလုံခြုံသည်။"
      },
      {
        "type": "summary",
        "items": [
          "Update = Telegram က ပို့လာသော event တစ်ခု",
          "update.message သည် စာသား / မီဒီယာ message",
          "effective_user / effective_chat ကို သုံးပါ",
          "entities သည် text ၏ အထူးအပိုင်းများကို ဖော်ပြသည်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Update တစ်ခုတွင် update_id နှင့် event တစ်မျိုးသာ ပါသည် (message, edited_message, callback_query, inline_query, chat_member ...)။ Message ထဲတွင် text, caption, entities, reply_to_message စသည်များ ပါနိုင်သည်။ entities ၏ offset/length သည် UTF-16 code unit ဖြင့် တွက်သဖြင့် မြန်မာစာတွဲတွင် သတိထားရသည်။"
      },
      {
        "type": "list",
        "items": [
          "update.effective_user / effective_chat / effective_message",
          "message.text သို့ message.caption (မီဒီယာ)",
          "entities — BOT_COMMAND, URL, MENTION, BOLD ...",
          "update_id များ ဆက်တိုက် မတူညီနိုင် (အခြား update များ ရောနိုင်)"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "message_id, chat_id, from_user.id ကို log တွင် ရိုက်ကြည့်ပါ",
          "/start ပို့ပြီး entities စာရင်းကို ကြည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: effective_message နဲ့ update.message ဘာကွာသလဲ? → A: callback_query တွင် update.message မရှိဘဲ effective_message ရနိုင်သည်",
          "Q: edited message ကို ဖမ်းလိုရင်? → A: filters.UpdateType.EDITED_MESSAGE ကို သုံးပါ"
        ]
      }
    ]
  },
  {
    "id": 7,
    "title": "Command Handler များ",
    "desc": "/start, /help စတဲ့ command တွေ ဖမ်းယူခြင်း",
    "duration": 14,
    "blocks": [
      {
        "type": "p",
        "text": "Command သည် / ဖြင့် စတင်သော message ဖြစ်သည်။ CommandHandler ဖြင့် command တစ်ခုချင်းစီအတွက် function ကို သီးခြားချိတ်ဆက်နိုင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "CommandHandler ကို အသုံးပြုနိုင်မယ်",
          "command argument (context.args) ကို ဖတ်နိုင်မယ်",
          "command စာရင်းကို စီမံနိုင်မယ်",
          "/start /help /about စသည့် command များ ရေးနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 6 — Update ကို နားလည်ထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ CommandHandler အခြေခံ"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from telegram.ext import CommandHandler\n\napp.add_handler(CommandHandler(\"start\", start))\napp.add_handler(CommandHandler(\"help\", help_cmd))"
      },
      {
        "type": "h2",
        "text": "၂။ Command Argument ဖတ်ခြင်း"
      },
      {
        "type": "p",
        "text": "/echo မင်္ဂလာပါ ကဲ့သို့ command နောက် စာသားများကို context.args ထဲတွင် list အဖြစ် ရသည်။"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "async def echo(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    if not context.args:\n        await update.message.reply_text(\"ဥပမာ: /echo မင်္ဂလာပါ\")\n        return\n    await update.message.reply_text(\" \".join(context.args))"
      },
      {
        "type": "h2",
        "text": "၃။ Command စာရင်း သတ်မှတ်ခြင်း"
      },
      {
        "type": "p",
        "text": "BotFather တွင် /setcommands ပို့ပြီး သုံးသူ မြင်ရမည့် command စာရင်းကို သတ်မှတ်နိုင်သည်။"
      },
      {
        "type": "code",
        "lang": "text",
        "code": "start - Bot စတင်ရန်\nhelp - အကူအညီ\nabout - အကြောင်းအရာ"
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "command name တွင် / မထည့်ရ — CommandHandler('start', ...) လို့သာ ရေးပါ",
          "argument မရှိလျှင် context.args သည် [] ဖြစ်သည်",
          "Telegram က command ကို lowercase ပြောင်းသည် — စာလုံးအသေးဖြင့် ရေးပါ"
        ]
      },
      {
        "type": "summary",
        "items": [
          "CommandHandler(name, callback) ဖြင့် command ကို ဖမ်းသည်",
          "context.args သည် command နောက်က စာသားများ",
          "BotFather /setcommands ဖြင့် list သတ်မှတ်သည်",
          "command name တွင် / မထည့်ရ"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Command သည် '/' ဖြင့် စပြီး စာလုံး/ဂဏန်း/_ များသာ ပါသည်။ Group ထဲတွင် '/start@my_bot' ပုံစံဖြင့် ခေါ်ရသည်။ CommandHandler သည် command name နှင့် callback ကို ချိတ်ဆက်ပေးပြီး context.args တွင် command နောက်က စာသားများကို list အဖြစ် ပေးသည်။"
      },
      {
        "type": "list",
        "items": [
          "CommandHandler('start', fn) — name မှာ / မထည့်ရ",
          "context.args — /echo a b c → ['a','b','c']",
          "Group တွင် command ကို @botname ဖြင့် ခေါ်ရသည်",
          "BotFather /setcommands ဖြင့် သုံးသူမြင်ရမည့် list သတ်မှတ်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "/echo ကို args ပါ/မပါ နှစ်မျိုး စမ်းပါ",
          "Group ဖန်တီးပြီး /start@yourbot ဖြင့် စမ်းပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Command မခေါ်ခံရဘာကြောင့်လဲ? → A: command name မှာ / ပါနေခြင်း သို့မဟုတ် group တွင် @botname မပါခြင်းကြောင့် ဖြစ်နိုင်သည်",
          "Q: args ထဲမှာ space ပါအောင်? → A: context.args ကို ' '.join() လုပ်ပါ"
        ]
      }
    ]
  },
  {
    "id": 8,
    "title": "Message Handler များ",
    "desc": "Text, Photo, Document message တွေကို Filter လုပ်ခြင်း",
    "duration": 15,
    "blocks": [
      {
        "type": "p",
        "text": "MessageHandler သည် စာသား၊ ပုံ၊ ဗီဒီယို၊ ဖိုင်စသည့် message အမျိုးအစားများကို filters ဖြင့် ခွဲခြားဖမ်းယူပေးသည်။ filters များကို & (AND), | (OR), ~ (NOT) ဖြင့် ပေါင်းစပ်နိုင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "filters.TEXT / PHOTO / DOCUMENT ကို အသုံးပြုနိုင်မယ်",
          "custom filter ရေးနိုင်မယ်",
          "handler အစဉ်လိုက် အလုပ်လုပ်ပုံ သိမယ်",
          "group ဖြင့် handler ခွဲနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 7 — CommandHandler အခြေခံ သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Filter အမျိုးအစားများ"
      },
      {
        "type": "list",
        "items": [
          "filters.TEXT, filters.COMMAND, filters.PHOTO, filters.VIDEO, filters.AUDIO",
          "filters.Document.ALL / filters.Document.PDF",
          "filters.ChatType.PRIVATE / GROUP / CHANNEL",
          "& (AND), | (OR), ~ (NOT) ဖြင့် ပေါင်းစပ်နိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ Message အမျိုးအစားအလိုက် Handler"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "async def on_photo(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    await update.message.reply_text(\"ပုံ ရရှိပါပြီ\")\n\nasync def on_doc(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    doc = update.message.document\n    await update.message.reply_text(f\"ဖိုင်: {doc.file_name}\")\n\napp.add_handler(MessageHandler(filters.PHOTO, on_photo))\napp.add_handler(MessageHandler(filters.Document.ALL, on_doc))"
      },
      {
        "type": "h2",
        "text": "၃။ Custom Filter"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import re\nfrom telegram.ext import filters\n\n# အကြောင်းအရာထဲ 'hello' ပါသော စာသားများကိုသာ\nHELLO = filters.TEXT & filters.Regex(r\"(?i)hello\")"
      },
      {
        "type": "h2",
        "text": "၄။ Handler အစဉ်လိုက်"
      },
      {
        "type": "p",
        "text": "Handler များသည် ထည့်ထားသော အစဉ်အတိုင်း အလုပ်လုပ်သည်။ ပထမ matching handler က ဖမ်းပြီးလျှင် ကျန်တာများကို မလုပ်တော့ပါ။"
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "handler order မှားလျှင် photo handler မရောက်မီ text handler က ဖမ်းသွားနိုင်သည်",
          "filters.COMMAND မဖယ်ထုတ်လျှင် /start ကို echo handler ဖမ်းနိုင်သည်"
        ]
      },
      {
        "type": "summary",
        "items": [
          "MessageHandler(filter, callback) ဖြင့် message ကို ဖမ်းသည်",
          "filters ကို &, |, ~ ဖြင့် ပေါင်းစပ်နိုင်သည်",
          "handler များသည် အစဉ်လိုက် အလုပ်လုပ်သည်",
          "group ဖြင့် handler ကို ခွဲနိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "filters များသည် update ကို စစ်ထုတ်သော object များဖြစ်ပြီး & (AND), | (OR), ~ (NOT) ဖြင့် ပေါင်းစပ်နိုင်သည်။ handler များကို group ဖြင့် ခွဲနိုင်ပြီး တူညီသော group ထဲတွင် ပထမ matching handler တစ်ခုသာ အလုပ်လုပ်သည်။"
      },
      {
        "type": "list",
        "items": [
          "filters.TEXT, PHOTO, VIDEO, DOCUMENT, AUDIO, VOICE",
          "filters.ChatType.PRIVATE / GROUPS / CHANNEL",
          "handler order — အရင် register လုပ်တာက အရင် စစ်သည်",
          "app.add_handler(..., group=1) ဖြင့် သီးခြား group ထားနိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "ပုံ handler နှင့် document handler နှစ်ခု ရေးပါ",
          "filters.Regex ဖြင့် keyword တစ်ခုကို ဖမ်းပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: handler နှစ်ခု တစ်ပြိုင်နက် အလုပ်လုပ်နိုင်သလား? → A: group မတူရင် ရသည်; group တူရင် ပထမတစ်ခုသာ",
          "Q: caption ပါသော ပုံကို ဖမ်းလိုရင်? → A: filters.PHOTO & filters.CaptionRegex(...) ကို သုံးပါ"
        ]
      }
    ]
  },
  {
    "id": 9,
    "title": "Error Handling နှင့် Logging",
    "desc": "Bot ကို exception တွေကနေ ကာကွယ်ခြင်း",
    "duration": 16,
    "blocks": [
      {
        "type": "p",
        "text": "Bot ကို အသုံးပြုသူ များလာလျှင် error များ ဖြစ်နိုင်သည်။ try/except နှင့် global error handler ဖြင့် ကာကွယ်ပြီး logging ဖြင့် ပြဿနာကို ရှာဖွေနိုင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "try/except ဖြင့် handler ကို ကာကွယ်နိုင်မယ်",
          "application error handler ကို အသုံးပြုနိုင်မယ်",
          "logging ကို စနစ်တကျ သတ်မှတ်နိုင်မယ်",
          "သုံးသူကို ယဉ်ကျေးစွာ error ပြန်ပြောနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 5–8 — handler များကို ရေးတတ်ပြီးသား"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ try/except ဖြင့် ကာကွယ်ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "async def risky(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    try:\n        result = 10 / 0\n    except Exception as e:\n        await update.message.reply_text(\"မှားယွင်းသွားပါတယ်\")\n        raise  # error handler ဆီ ဆက်ပို့"
      },
      {
        "type": "h2",
        "text": "၂။ Global Error Handler"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "async def on_error(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    logger.exception(\"Error while handling update\")\n    if update and update.effective_message:\n        await update.effective_message.reply_text(\n            \"တစ်ခုခု မှားယွင်းသွားပါတယ်။ နောက်မှ ပြန်စမ်းပါ။\")\n\napp.add_error_handler(on_error)"
      },
      {
        "type": "h2",
        "text": "၃။ Logging စနစ်"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import logging\n\nlogging.basicConfig(\n    format=\"%(asctime)s - %(name)s - %(levelname)s - %(message)s\",\n    level=logging.INFO,\n)\nlogger = logging.getLogger(__name__)"
      },
      {
        "type": "h2",
        "text": "၄။ ဘာများ Log လုပ်သင့်သလဲ"
      },
      {
        "type": "list",
        "items": [
          "update type, user id, chat id",
          "exception traceback",
          "API error (RetryAfter, TimedOut)",
          "bot startup / shutdown"
        ]
      },
      {
        "type": "warn",
        "text": "Token နှင့် သုံးသူ၏ လျှို့ဝှက်အချက်အလက်များကို log မတင်ပါနှင့်။"
      },
      {
        "type": "summary",
        "items": [
          "try/except ဖြင့် handler ကို ကာကွယ်ပါ",
          "add_error_handler သည် global error ကို ဖမ်းသည်",
          "logging.basicConfig ဖြင့် level/format သတ်မှတ်ပါ",
          "သုံးသူကို ယဉ်ကျေးစွာ error ပြန်ပြောပါ"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Handler အတွင်း ဖြစ်ပေါ်သော exception များကို application.add_error_handler() ဖြင့် ဖမ်းနိုင်သည်။ Telegram API error များထဲမှ RetryAfter (429), TimedOut, NetworkError တို့ကို သီးခြား ကိုင်တွယ်သင့်သည်။ Log များတွင် timestamp, level, module name ထည့်ခြင်းက ပြဿနာ ရှာရလွယ်စေသည်။"
      },
      {
        "type": "list",
        "items": [
          "add_error_handler(on_error) — global error ဖမ်းသည်",
          "logging.basicConfig(level=logging.INFO, format=...)",
          "RetryAfter → retry_after စက္ကန့် စောင့်ပြီး ပြန်ပို့",
          "Token နှင့် ကိုယ်ရေးအချက်အလက်ကို log မတင်ပါနှင့်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "handler ထဲမှာ 1/0 ဖြစ်အောင် လုပ်ပြီး error handler ခေါ်ကြောင်း စစ်ပါ",
          "RotatingFileHandler ဖြင့် log ကို file သိမ်းပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: error handler မခေါ်တာ ဘာကြောင့်လဲ? → A: add_error_handler မထည့်ခြင်း သို့မဟုတ် sync callback အတွင်း raise လုပ်ခြင်းကြောင့်",
          "Q: production တွင် log level ဘယ်လောက်ထားမလဲ? → A: INFO; debug လိုချိန် DEBUG ကို ခေတ္တ သုံးပါ"
        ]
      }
    ]
  },
  {
    "id": 10,
    "title": "Bot Project အဖွဲ့အစည်း",
    "desc": "Code ကို modules ခွဲပြီး သန့်ရှင်းအောင် စီစဉ်ခြင်း",
    "duration": 16,
    "blocks": [
      {
        "type": "p",
        "text": "Bot ကြီးလာလျှင် code အားလုံးကို ဖိုင်တစ်ခုတည်းတွင် ရေးထားလျှင် စီမံရခက်လာသည်။ config, handlers, services စသည်ဖြင့် module ခွဲခြင်းက ပြင်ဆင်ရလွယ်ကူစေသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Project ကို module များအဖြစ် ခွဲနိုင်မယ်",
          "config ကို သီးခြားထားနိုင်မယ်",
          "handler များကို ဖိုင်များခွဲ စီစဉ်နိုင်မယ်",
          "circular import ကို ရှောင်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 5–9 — handler, error handling သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ အကြံပြု ဖွဲ့စည်းပုံ"
      },
      {
        "type": "code",
        "lang": "text",
        "code": "amkyaw-bot/\n├── bot.py              # entry point\n├── config.py           # env + constants\n├── handlers/\n│   ├── __init__.py\n│   ├── start.py\n│   └── echo.py\n├── services/\n│   └── db.py\n└── requirements.txt"
      },
      {
        "type": "h2",
        "text": "၂။ config.py"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import os\nfrom dotenv import load_dotenv\n\nload_dotenv()\nBOT_TOKEN = os.getenv(\"BOT_TOKEN\")\nif not BOT_TOKEN:\n    raise SystemExit(\"BOT_TOKEN is missing\")"
      },
      {
        "type": "h2",
        "text": "၃။ handlers/start.py"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from telegram import Update\nfrom telegram.ext import ContextTypes\n\nasync def start(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    await update.message.reply_text(\"မင်္ဂလာပါ!\")"
      },
      {
        "type": "h2",
        "text": "၄။ bot.py (ပေါင်းစည်းခြင်း)"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from telegram.ext import ApplicationBuilder, CommandHandler\nfrom config import BOT_TOKEN\nfrom handlers.start import start\n\ndef main():\n    app = ApplicationBuilder().token(BOT_TOKEN).build()\n    app.add_handler(CommandHandler(\"start\", start))\n    app.run_polling()\n\nif __name__ == \"__main__\":\n    main()"
      },
      {
        "type": "h3",
        "text": "အဖြစ်များသော အမှား"
      },
      {
        "type": "list",
        "items": [
          "circular import — handler များသည် config ကိုသာ import လုပ်ပါ",
          "secret ကို code ထဲ hardcode မလုပ်ပါနှင့်",
          "handler အသစ်ထည့်လျှင် bot.py တွင် register လုပ်ရမည်"
        ]
      },
      {
        "type": "summary",
        "items": [
          "entry point, config, handlers, services ခွဲပါ",
          "config.py တွင် env ဖတ်ပါ",
          "handler module တစ်ခုချင်း ရေးပြီး bot.py တွင် register လုပ်ပါ",
          "circular import ကို ရှောင်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Project ကြီးလာလျှင် config (env), handlers (event), services (business logic / DB) ကို ခွဲထုတ်ခြင်းက ပြင်ဆင်ရလွယ်ကူစေသည်။ Dependency direction ကို handlers → services → config သို့ တစ်လမ်းတည်း ထားခြင်းက circular import ကို ရှောင်စေသည်။"
      },
      {
        "type": "list",
        "items": [
          "config.py — env + constants",
          "handlers/ — start.py, echo.py စသည်ဖြင့် ခွဲ",
          "services/ — database, API client စသည့် logic",
          "bot.py — handler များကို register လုပ်သည့် entry point"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "echo handler ကို handlers/echo.py သို့ ရွှေ့ပါ",
          "services/db.py ဖန်တီးပြီး SQLite connect ကို ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: circular import ဖြစ်ရင်? → A: shared config ကို base module ထဲထားပြီး handler များကို bot.py မှ import လုပ်ပါ",
          "Q: Token ကို ဘယ်မှာ ထားရမလဲ? → A: config.py က .env မှ read လုပ်ပါ — code ထဲ မရေးပါနှင့်"
        ]
      }
    ]
  },
  {
    "id": 11,
    "title": "Reply Keyboard မိတ်ဆက်",
    "desc": "သုံးသူအတွက် reply keyboard button များ",
    "duration": 13,
    "blocks": [
      {
        "type": "p",
        "text": "Reply keyboard သည် chat input အောက်ရှိ သုံးသူ၏ screen တွင် ပေါ်နေသော button များဖြစ်ပြီး နှိပ်လိုက်လျှင် စာသားတစ်ကြောင်း ပို့သလို ဖြစ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "ReplyKeyboardMarkup ဖြင့် button များ ဖန်တီးနိုင်မယ်",
          "resize_keyboard / one_time_keyboard ကို နားလည်မယ်",
          "button နှိပ်မှုကို filter ဖြင့် ဖမ်းနိုင်မယ်",
          "keyboard ကို ပြန်ဖျောက်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 8 — MessageHandler နှင့် filters သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Keyboard ဖန်တီးခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from telegram import ReplyKeyboardMarkup, KeyboardButton\n\nkeyboard = ReplyKeyboardMarkup(\n    [\n        [KeyboardButton(\"အကူအညီ\"), KeyboardButton(\"အကြောင်း\")],\n        [KeyboardButton(\"ဆက်သွယ်ရန်\")],\n    ],\n    resize_keyboard=True,\n    one_time_keyboard=True,\n)\n\nawait update.message.reply_text(\"မီနူး ရွေးပါ\", reply_markup=keyboard)"
      },
      {
        "type": "h2",
        "text": "၂။ Button နှိပ်မှုကို ဖမ်းခြင်း"
      },
      {
        "type": "p",
        "text": "Reply button နှိပ်လိုက်လျှင် button စာသားအတိုင်း message ဝင်လာသည်။ ထို့ကြောင့် Regex filter ဖြင့် ဖမ်းနိုင်သည်။"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "async def help_btn(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    await update.message.reply_text(\"ဤသည်မှာ အကူအညီ စာသားဖြစ်သည်\")\n\napp.add_handler(MessageHandler(filters.Regex(\"^အကူအညီ$\"), help_btn))"
      },
      {
        "type": "h2",
        "text": "၃။ Keyboard ပြန်ဖျောက်ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from telegram import ReplyKeyboardRemove\n\nawait update.message.reply_text(\"keyboard ပိတ်လိုက်ပါပြီ\", reply_markup=ReplyKeyboardRemove())"
      },
      {
        "type": "tip",
        "text": "resize_keyboard=True ထားခြင်းက button များကို အရွယ်အစား သင့်တင့်အောင် ပြသည်။ one_time_keyboard=True က button နှိပ်ပြီးနောက် keyboard ပျောက်သွားစေသည်။"
      },
      {
        "type": "summary",
        "items": [
          "ReplyKeyboardMarkup ဖြင့် input အောက် button များ ဖန်တီးသည်",
          "button စာသားသည် သာမန် message လို ဝင်လာသည် → Regex filter ဖြင့် ဖမ်းသည်",
          "ReplyKeyboardRemove() ဖြင့် ပြန်ဖျောက်သည်",
          "resize_keyboard / one_time_keyboard ကို အသုံးချပါ"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Reply keyboard သည် client-side keyboard ဖြစ်ပြီး button နှိပ်လျှင် button စာသားအတိုင်း message ပို့သလို ဖြစ်သည်။ resize_keyboard, one_time_keyboard, selective တို့ဖြင့် အပြုအမူ ချိန်ညှိနိုင်သည်။ KeyboardButton တွင် request_contact / request_location ထည့်နိုင်သည်။"
      },
      {
        "type": "list",
        "items": [
          "Button နှိပ်လျှင် စာသား message ဝင်လာသည် → Regex filter ဖြင့် ဖမ်းသည်",
          "resize_keyboard=True — button အရွယ်အစား သင့်တင့်စေသည်",
          "one_time_keyboard=True — ရွေးပြီးနောက် keyboard ပျောက်သည်",
          "ReplyKeyboardRemove() — keyboard ကို ဖျောက်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "button ၃ ခုပါ menu တစ်ခု ဖန်တီးပါ",
          "menu ရွေးပြီးနောက် ReplyKeyboardRemove() ဖြင့် ဖျောက်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Reply keyboard နဲ့ inline keyboard ဘာကွာသလဲ? → A: reply က input အောက်တွင် ပေါ်ပြီး စာသား ပို့သည်; inline က message နှင့် တွဲပြီး callback_data ပို့သည်",
          "Q: သုံးသူတစ်ဦးစီအတွက် keyboard မတူအောင်? → A: update.effective_chat.id အလိုက် keyboard ဖန်တီးပါ"
        ]
      }
    ]
  },
  {
    "id": 12,
    "title": "Inline Keyboard",
    "desc": "Message အတွင်းမှာ button ထည့်ခြင်း",
    "duration": 15,
    "blocks": [
      {
        "type": "p",
        "text": "Inline keyboard သည် message နှင့် တွဲနေသော button များဖြစ်ပြီး callback_data သို့မဟုတ် url ဖြင့် အလုပ်လုပ်သည်။ Reply keyboard နှင့် မတူဘဲ message နှင့် အတူ ရွေ့လျားသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "InlineKeyboardMarkup / InlineKeyboardButton ကို အသုံးပြုနိုင်မယ်",
          "callback_data နှင့် url button ၏ ကွာခြားချက် သိမယ်",
          "callback_data ၏ 64-byte ကန့်သတ်ချက် သိမယ်",
          "inline button ပါသော message ပို့နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 11 — keyboard အခြေခံ သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Inline Keyboard ဖန်တီးခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from telegram import InlineKeyboardMarkup, InlineKeyboardButton\n\nkb = InlineKeyboardMarkup([\n    [InlineKeyboardButton(\"သိပြီ\", callback_data=\"ok:1\")],\n    [InlineKeyboardButton(\"Website\", url=\"https://example.com\")],\n])\n\nawait update.message.reply_text(\"ရွေးချယ်ပါ\", reply_markup=kb)"
      },
      {
        "type": "h2",
        "text": "၂။ Button အမျိုးအစား နှစ်မျိုး"
      },
      {
        "type": "list",
        "items": [
          "callback_data — button နှိပ်လျှင် bot ဆီ callback_query အဖြစ် ရောက်လာသည် (အများဆုံး 64 bytes)",
          "url — browser / Telegram ဖြင့် link ဖွင့်သည် (bot ဆီ ပြန်မရောက်ပါ)"
        ]
      },
      {
        "type": "h2",
        "text": "၃။ callback_data ကို စနစ်တကျ ရေးခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "# pattern: action:value  (ဥပမာ delete:42)\nInlineKeyboardButton(\"ဖျက်မည်\", callback_data=\"delete:42\")"
      },
      {
        "type": "warn",
        "text": "callback_data သည် 1 မှ 64 bytes အတွင်းသာ ဖြစ်ရမည်။ user id စသည့် ရှည်သော data ကို callback_data တွင် မထည့်ဘဲ context.user_data / DB တွင် သိမ်းပါ။"
      },
      {
        "type": "summary",
        "items": [
          "Inline keyboard သည် message နှင့် တွဲသည်",
          "callback_data = bot ဆီ callback_query ရောက်သည်; url = link ဖွင့်သည်",
          "callback_data သည် 64 bytes အောက် ဖြစ်ရမည်",
          "action:value ပုံစံဖြင့် စနစ်တကျ ရေးပါ"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Inline keyboard သည် message နှင့် တွဲနေသော button များဖြစ်သည်။ callback_data သည် 1–64 bytes သာ ဖြစ်ရသည်။ url, login_url, switch_inline_query စသည့် button အမျိုးအစားများ ရှိသည်။"
      },
      {
        "type": "list",
        "items": [
          "callback_data — button နှိပ်လျှင် callback_query update ရောက်သည်",
          "url — link ဖွင့်သည် (bot ဆီ ပြန်မရောက်)",
          "callback_data ကို action:value ပုံစံဖြင့် စနစ်တကျ ရေးပါ",
          "message တစ်ခုတွင် inline keyboard တစ်ခုသာ ပါနိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "2x2 grid button များ ဖန်တီးပါ",
          "url button နှင့် callback_data button တွဲထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: callback_data ရှည်လွန်လျှင်? → A: user id စသည့် data ကို user_data / DB မှာ သိမ်းပြီး callback_data မှာ key သာ ပို့ပါ",
          "Q: keyboard ကို နောက်ပိုင်း ပြင်လိုရင်? → A: edit_message_reply_markup(reply_markup=...) ကို သုံးပါ"
        ]
      }
    ]
  },
  {
    "id": 13,
    "title": "CallbackQuery Handler",
    "desc": "Inline button ရဲ့ အပြန်အလှန် တုံ့ပြန်ခြင်း",
    "duration": 15,
    "blocks": [
      {
        "type": "p",
        "text": "Inline button နှိပ်လိုက်လျှင် Telegram က callback_query update ကို ပို့သည်။ CallbackQueryHandler ဖြင့် ဖမ်းပြီး answer() ခေါ်ကာ message ကို ပြင်နိုင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "CallbackQueryHandler ကို အသုံးပြုနိုင်မယ်",
          "query.answer() ကို မှန်ကန်စွာ ခေါ်နိုင်မယ်",
          "edit_message_text ဖြင့် message ပြင်နိုင်မယ်",
          "callback_data ကို parse လုပ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 12 — Inline Keyboard သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Callback ကို ဖမ်းခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from telegram.ext import CallbackQueryHandler\n\nasync def on_callback(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    q = update.callback_query\n    await q.answer()  # loading spinner ပိတ်ရန်\n    action, _, val = q.data.partition(\":\")\n\n    if action == \"ok\":\n        await q.edit_message_text(\"ကျေးဇူးတင်ပါတယ်\")\n    elif action == \"delete\":\n        await q.edit_message_text(f\"Item {val} ကို ဖျက်ပြီး\")\n\napp.add_handler(CallbackQueryHandler(on_callback))"
      },
      {
        "type": "h2",
        "text": "၂။ သတိပြုရမည့်အချက်များ"
      },
      {
        "type": "list",
        "items": [
          "query.answer() ကို အမြဲ ခေါ်ပါ — မခေါ်လျှင် button တွင် loading ဒီတိုင်း ကျန်နေမည်",
          "edit_message_text သည် bot ပို့ထားသော message ကိုသာ ပြင်နိုင်သည်",
          "callback_data ကို partition(':') ဖြင့် ခွဲပါ"
        ]
      },
      {
        "type": "tip",
        "text": "answer() တွင် text= ထည့်လျှင် သုံးသူဆီ toast message အတိုလေး ပြနိုင်သည် — ဥပမာ await q.answer('သိမ်းပြီး')။"
      },
      {
        "type": "summary",
        "items": [
          "CallbackQueryHandler ဖြင့် inline button နှိပ်မှုကို ဖမ်းသည်",
          "query.answer() ကို အမြဲ ခေါ်ရမည်",
          "edit_message_text ဖြင့် message ကို ပြင်နိုင်သည်",
          "callback_data ကို action:value ပုံစံဖြင့် ခွဲပါ"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Inline button နှိပ်လျှင် Telegram က callback_query update ကို ပို့သည်။ query.answer() ခေါ်ရမည် — မခေါ်လျှင် button တွင် loading indicator ကျန်နေမည်။ ပြီးလျှင် edit_message_text / edit_message_reply_markup ဖြင့် message ကို ပြင်နိုင်သည်။ callback_data ကို action:value ပုံစံဖြင့် ခွဲပြီး စီမံပါ။"
      },
      {
        "type": "list",
        "items": [
          "query.answer() ကို အမြဲ ခေါ်ပါ (text= ထည့်ရင် toast ပြမည်)",
          "query.edit_message_text() — message ကို ပြင်သည်",
          "query.message — button ပါသော message",
          "CallbackQueryHandler(fn, pattern=r'^ok:') ဖြင့် pattern ခွဲနိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "confirm / cancel နှစ်ခလုတ် flow ရေးပါ",
          "callback_data 'page:2' ကို parse လုပ်ပြီး message ပြင်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: 'message is not modified' error ဖြစ်ရင်? → A: အကြောင်းအရာ မပြောင်းလဲသောကြောင့် — စစ်ဆေးပြီးမှ edit လုပ်ပါ",
          "Q: query.answer() မခေါ်ရင် ဘာဖြစ်မလဲ? → A: loading spinner မပျောက်ဘဲ သုံးသူ စောင့်နေရမည်"
        ]
      }
    ]
  },
  {
    "id": 14,
    "title": "Inline Mode နိဒါန်း",
    "desc": "Chat ဘယ်နေရာမှာမဆို bot ကို သုံးနိုင်စေခြင်း",
    "duration": 16,
    "blocks": [
      {
        "type": "p",
        "text": "Inline mode သည် သုံးသူက chat မည်သည့်နေရာတွင်မဆို @yourbot query ရိုက်ပြီး result များကို ရွေးချယ်နိုင်စေသည်။ ဥပမာ GIF ရှာခြင်း၊ စာသား အမြန် ပို့ခြင်း စသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Inline mode ကို BotFather တွင် enable လုပ်နိုင်မယ်",
          "InlineQueryHandler ကို အသုံးပြုနိုင်မယ်",
          "InlineQueryResultArticle ဖြင့် result ပြန်ပေးနိုင်မယ်",
          "inline result ကို chat ထဲ ပို့စေနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 12–13 — inline button / callback သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Inline Mode Enable လုပ်ခြင်း"
      },
      {
        "type": "p",
        "text": "BotFather တွင် /setinline ပို့ပြီး placeholder စာသား (ဥပမာ 'ရှာရန်...') ထည့်ပါ။"
      },
      {
        "type": "h2",
        "text": "၂။ Inline Query Handler"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from telegram import InlineQueryResultArticle, InputTextMessageContent\nfrom telegram.ext import InlineQueryHandler\n\nasync def on_inline(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    q = update.inline_query.query.strip()\n    results = [\n        InlineQueryResultArticle(\n            id=\"1\",\n            title=f\"ပို့ရန်: {q}\",\n            input_message_content=InputTextMessageContent(q or \"မင်္ဂလာပါ\"),\n        )\n    ]\n    await update.inline_query.answer(results)\n\napp.add_handler(InlineQueryHandler(on_inline))"
      },
      {
        "type": "h2",
        "text": "၃။ စမ်းသပ်ခြင်း"
      },
      {
        "type": "ol",
        "items": [
          "BotFather တွင် /setinline ဖြင့် enable လုပ်ပါ",
          "chat တစ်ခုခုတွင် @yourbot hello ဟု ရိုက်ပါ",
          "result ပေါ်လာလျှင် ရွေးပြီး ပို့ပါ"
        ]
      },
      {
        "type": "warn",
        "text": "Inline result များကို သုံးသူ များစွာ တစ်ပြိုင်နက် ခေါ်နိုင်သည်။ မြန်ဆန်အောင် answer() တွင် cache_time ကို သင့်တင့်စွာ သတ်မှတ်ပါ။"
      },
      {
        "type": "summary",
        "items": [
          "Inline mode ကို /setinline ဖြင့် enable လုပ်သည်",
          "InlineQueryHandler ဖြင့် query ကို ဖမ်းသည်",
          "InlineQueryResultArticle + InputTextMessageContent ဖြင့် result ပြန်ပေးသည်",
          "query.inline_query.answer(results) ဖြင့် ပြသသည်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Inline mode တွင် သုံးသူက chat မည်သည့်နေရာတွင်မဆို @yourbot query ရိုက်ပြီး result ရွေးနိုင်သည်။ result များကို InlineQueryResultArticle / Photo / Document စသည်ဖြင့် ပြန်ပေးသည်။ answer() တွင် cache_time, is_personal, switch_pm_text စသည်ဖြင့် အပြုအမူ ချိန်ညှိနိုင်သည်။"
      },
      {
        "type": "list",
        "items": [
          "BotFather /setinline ဖြင့် enable လုပ်ရမည်",
          "answer(results, cache_time=..., is_personal=True)",
          "InlineQueryResultArticle(id, title, input_message_content)",
          "switch_pm_text — bot chat သို့ ကူးရန် ခလုတ်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "query နှင့် ကိုက်သော result တစ်ခု ပြန်ပေးပါ",
          "photo result (InlineQueryResultPhoto) ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: inline mode မပေါ်တာ ဘာကြောင့်လဲ? → A: BotFather တွင် /setinline enable မလုပ်ရသေးလို့ပါ",
          "Q: result id ထပ်နေလျှင်? → A: id သည် result set ထဲတွင် တစ်မူထူး ဖြစ်ရမည်"
        ]
      }
    ]
  },
  {
    "id": 15,
    "title": "Menu နှင့် Pagination",
    "desc": "ကြီးမားတဲ့ data တွေကို စာမျက်နှာခွဲပြသခြင်း",
    "duration": 17,
    "blocks": [
      {
        "type": "p",
        "text": "Data များကို တစ်ခါတည်း မပြဘဲ page ခွဲပြခြင်းက message ကို ဖတ်ရလွယ်ကူစေသည်။ page အခြေအနေကို callback_data သို့ context.user_data တွင် ထိန်းသိမ်းနိုင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Pagination logic ကို ရေးနိုင်မယ်",
          "page နှင့် ရလဒ် အပိုင်းအခြား တွက်နိုင်မယ်",
          "prev / next inline button များ ဖန်တီးနိုင်မယ်",
          "page ပြောင်းလျှင် message ကို edit လုပ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 13 — CallbackQueryHandler သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Page Render Logic"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "PAGE_SIZE = 5\nITEMS = [f\"Item {i}\" for i in range(1, 24)]\n\ndef render_page(page: int):\n    start = page * PAGE_SIZE\n    chunk = ITEMS[start:start + PAGE_SIZE]\n    text = \"\\n\".join(chunk) or \"မရှိပါ\"\n    row = []\n    if page > 0:\n        row.append(InlineKeyboardButton(\"Prev\", callback_data=f\"page:{page-1}\"))\n    if start + PAGE_SIZE < len(ITEMS):\n        row.append(InlineKeyboardButton(\"Next\", callback_data=f\"page:{page+1}\"))\n    markup = InlineKeyboardMarkup([row]) if row else None\n    return text, markup"
      },
      {
        "type": "h2",
        "text": "၂။ Callback နှင့် ချိတ်ဆက်ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "async def on_page(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    q = update.callback_query\n    await q.answer()\n    _, _, p = q.data.partition(\":\")\n    text, markup = render_page(int(p))\n    await q.edit_message_text(text, reply_markup=markup)"
      },
      {
        "type": "h2",
        "text": "၃။ စစ်ဆေးရန်"
      },
      {
        "type": "ol",
        "items": [
          "First page ကို ပို့ပါ",
          "Next နှိပ်လျှင် နောက်အပိုင်း ပြရမည်",
          "Prev နှိပ်လျှင် ပြန်ရမည်",
          "စာမျက်နှာ အစွန်းရောက်လျှင် button ပျောက်ရမည်"
        ]
      },
      {
        "type": "tip",
        "text": "page အခြေအနေကို callback_data တွင် ထည့်ခြင်းက stateless ဖြစ်ပြီး user များစွာအတွက် အလွယ်ကူသည်။"
      },
      {
        "type": "summary",
        "items": [
          "page = start index ÷ PAGE_SIZE ဖြင့် တွက်သည်",
          "chunk = ITEMS[start:start + PAGE_SIZE] ဖြင့် ရွေးသည်",
          "Prev/Next button ကို callback_data page:N ဖြင့် ဖန်တီးသည်",
          "edit_message_text ဖြင့် page ပြောင်းလဲပြသည်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Data များကို page ခွဲပြခြင်းက message ကို ဖတ်ရလွယ်စေသည်။ Page state ကို callback_data ထဲတွင် ('page:2') ထည့်ခြင်းက stateless ဖြစ်ပြီး သုံးသူများစွာအတွက် အလွယ်ကူသည်။ အစွန်းရောက်လျှင် button မပြခြင်းက မှားယွင်းမှုကို ကာကွယ်စေသည်။"
      },
      {
        "type": "list",
        "items": [
          "start = page * PAGE_SIZE; chunk = items[start:start + PAGE_SIZE]",
          "Prev / Next button ကို အစွန်းမရောက်မှသာ ဖန်တီးပါ",
          "edit_message_text / edit_message_reply_markup ဖြင့် ပြင်",
          "page အခြေအနေကို callback_data သို့ user_data တွင် ထားနိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "PAGE_SIZE=5 ဖြင့် list တစ်ခုကို page ခွဲပြပါ",
          "page indicator (2/5) ကို message ထဲ ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: 'message is not modified' ဖြစ်ရင်? → A: page အကြောင်းအရာ တူနေလို့ — စစ်ဆေးပြီးမှ edit လုပ်ပါ",
          "Q: page အများကြီးရှိလျှင်? → A: callback_data တွင် page number သာ ထည့်ပြီး data ကို DB မှ ရယူပါ"
        ]
      }
    ]
  },
  {
    "id": 16,
    "title": "Database မိတ်ဆက်",
    "desc": "Bot data တွေကို ဘာကြောင့် database မှာ သိမ်းသလဲ",
    "duration": 12,
    "blocks": [
      {
        "type": "p",
        "text": "Bot ကို restart လုပ်လျှင် memory ထဲက data ပျောက်သွားသည်။ လူများစွာ အသုံးပြုသော bot အတွက် data များကို database တွင် စနစ်တကျ သိမ်းရမည်။"
      },
      {
        "type": "objectives",
        "items": [
          "data ကို database မှာ သိမ်းရသည့် အကြောင်းရင်း ရှင်းပြနိုင်မယ်",
          "relational / key-value / document database ကွာခြားချက် အကြမ်းဖျင်း သိမယ်",
          "Bot အတွက် သင့်တော်သော database ရွေးချယ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 5–10 — bot တစ်ခု အလုပ်လုပ်နေပြီး"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ ဘာကြောင့် Database လိုသလဲ"
      },
      {
        "type": "list",
        "items": [
          "Memory (dict) သည် process ပိတ်လျှင် ပျက်သွားသည်",
          "သုံးသူစာရင်း၊ မှတ်တမ်း၊ setting များကို အမြဲသိမ်းထားရမည်",
          "လူများစွာ တစ်ပြိုင်နက် ဝင်ရောက်လျှင် စနစ်တကျ စီမံနိုင်သည်",
          "စစ်ဆေးမေးမြန်း (query) လုပ်ရလွယ်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ Database အမျိုးအစားများ"
      },
      {
        "type": "list",
        "items": [
          "Relational (SQL) — SQLite, PostgreSQL, MySQL — table/row, JOIN နိုင်သည်",
          "Key-Value — Redis — အမြန်ဆုံး၊ cache / session အတွက်",
          "Document — MongoDB — JSON ပုံစံ data အတွက်"
        ]
      },
      {
        "type": "h2",
        "text": "၃။ Bot အတွက် ဘယ်ဟာ ရွေးမလဲ"
      },
      {
        "type": "p",
        "text": "စတင်သူများအတွက် SQLite သည် လုံလောက်ပြီး file တစ်ခုတည်းဖြင့် အလုပ်လုပ်သည်။ သုံးသူ များလာလျှင် PostgreSQL သို့ ပြောင်းနိုင်သည်။"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\"bot.db\")\nprint(\"SQLite ready — version:\", sqlite3.sqlite_version)"
      },
      {
        "type": "tip",
        "text": "data ပုံစံကို အရင်သတ်မှတ်ပါ (ဘယ် table, ဘယ် column) — ပြီးမှ code ရေးခြင်းက ပြဿနာ နည်းစေသည်။"
      },
      {
        "type": "summary",
        "items": [
          "Database သည် restart ဖြစ်သော်လည်း data မပျောက်စေရန် သိမ်းသည်",
          "SQLite = ရိုးရှင်းသော file database; PostgreSQL = ကြီးမားသော scale အတွက်",
          "Bot data (user, setting, history) ကို table များဖြင့် စီစဉ်သည်",
          "စတင်ရန် SQLite ဖြင့် စပါ"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Database သည် data ကို disk တွင် တည်တံ့စေပြီး သုံးသူများစွာ တစ်ပြိုင်နက် ဝင်ရောက်နိုင်စေသည်။ SQLite သည် file တစ်ခုတည်းဖြင့် အလုပ်လုပ်ပြီး စတင်ရန် အလွယ်ကူဆုံးဖြစ်သည်။ သုံးသူ များလာလျှင် PostgreSQL ကဲ့သို့ client-server database သို့ ပြောင်းနိုင်သည်။"
      },
      {
        "type": "list",
        "items": [
          "SQLite — file-based, zero-config",
          "PostgreSQL — concurrency ကောင်း, scale ရ",
          "Redis — cache / session / queue",
          "Schema ကို အရင်သတ်မှတ်ပြီးမှ code ရေးပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "Bot အတွက် table ၃ ခု (users, notes, settings) ကို ဒီဇိုင်းဆွဲပါ",
          "SQLite နှင့် PostgreSQL ၏ အားသာချက် နှိုင်းယှဉ်ရေးပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: SQLite ကို သုံးသူ ၁၀၀၀ နဲ့ ရသလား? → A: ရသည် — သို့သော် write များလာလျှင် WAL mode သို့ PostgreSQL စဉ်းစားပါ",
          "Q: data ကို ဘယ်လို backup လုပ်မလဲ? → A: SQLite file ကို မိတ္တူကူးခြင်း သို့ sqlite3 .backup command"
        ]
      }
    ]
  },
  {
    "id": 17,
    "title": "SQLite နှင့် Bot Data",
    "desc": "python sqlite3 ကို အသုံးပြုခြင်း",
    "duration": 18,
    "blocks": [
      {
        "type": "p",
        "text": "Python တွင် sqlite3 module ပါဝင်ပြီး database ဖန်တီးခြင်း၊ table ဖန်တီးခြင်း၊ data ထည့်ခြင်း/ဖတ်ခြင်းတို့ကို အလွယ်တကူ လုပ်နိုင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "SQLite connection ဖွင့်ပြီး table ဖန်တီးနိုင်မယ်",
          "parameterized query ဖြင့် data ထည့်/ဖတ်နိုင်မယ်",
          "UPDATE / DELETE လုပ်နိုင်မယ်",
          "SQL injection ကို ကာကွယ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 16 — Database အခြေခံ သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Connection နှင့် Table ဖန်တီးခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\"bot.db\")\nconn.execute(\"\"\"\nCREATE TABLE IF NOT EXISTS users (\n    user_id   INTEGER PRIMARY KEY,\n    name      TEXT,\n    joined_at TEXT DEFAULT CURRENT_TIMESTAMP\n)\n\"\"\")\nconn.commit()"
      },
      {
        "type": "h2",
        "text": "၂။ Data ထည့်ခြင်း (INSERT)"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "def save_user(user_id: int, name: str):\n    conn.execute(\n        \"INSERT OR IGNORE INTO users (user_id, name) VALUES (?, ?)\",\n        (user_id, name),\n    )\n    conn.commit()"
      },
      {
        "type": "h2",
        "text": "၃။ Data ရယူခြင်း (SELECT)"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "def get_user(user_id: int):\n    cur = conn.execute(\n        \"SELECT name, joined_at FROM users WHERE user_id = ?\",\n        (user_id,),\n    )\n    return cur.fetchone()  # None သို့ (name, joined_at)"
      },
      {
        "type": "h2",
        "text": "၄။ Update / Delete"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "conn.execute(\"UPDATE users SET name = ? WHERE user_id = ?\", (\"Aung\", 123))\nconn.execute(\"DELETE FROM users WHERE user_id = ?\", (123,))\nconn.commit()"
      },
      {
        "type": "warn",
        "text": "SQL ကို f-string ဖြင့် မဆက်ပါနှင့် — SQL injection ဖြစ်နိုင်သည်။ ? placeholder သို့မဟုတ် named placeholder ကိုသာ သုံးပါ။"
      },
      {
        "type": "summary",
        "items": [
          "sqlite3.connect('bot.db') ဖြင့် ချိတ်ဆက်သည်",
          "CREATE TABLE IF NOT EXISTS ဖြင့် table ဖန်တီးသည်",
          "? placeholder ဖြင့် parameterized query ကို အသုံးပြုသည်",
          "commit() ကို မမေ့ပါနှင့်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "sqlite3 module ဖြင့် connect, execute, commit လုပ်နိုင်သည်။ SQL တွင် သုံးသူ data ကို ? placeholder ဖြင့်သာ ထည့်ရမည် — f-string ဖြင့် ဆက်ခြင်းသည် SQL injection အန္တရာယ် ရှိသည်။ စစ်ဆေးမှုများစွာ လုပ်လျှင် transaction (with conn:) ကို သုံးပါ။"
      },
      {
        "type": "list",
        "items": [
          "conn.execute('... WHERE id = ?', (uid,))",
          "INSERT OR IGNORE / INSERT OR REPLACE",
          "conn.row_factory = sqlite3.Row — column name ဖြင့် ဖတ်နိုင်သည်",
          "PRAGMA journal_mode=WAL — concurrency ကောင်းစေသည်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "users table ဖန်တီးပြီး CRUD လုပ်ပါ",
          "WAL mode ဖွင့်ပြီး စမ်းပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: 'database is locked' error ဖြစ်ရင်? → A: WAL mode + timeout သတ်မှတ်ပါ; connection ကို ပြန်သုံးပါ",
          "Q: commit မလုပ်လျှင်? → A: data မသိမ်းပါ — conn.commit() သို့ with conn: ကို သုံးပါ"
        ]
      }
    ]
  },
  {
    "id": 18,
    "title": "ORM သုံးပြီး Data စီမံခြင်း",
    "desc": "Peewee / SQLAlchemy နှင့် database သုံးခြင်း",
    "duration": 18,
    "blocks": [
      {
        "type": "p",
        "text": "ORM (Object Relational Mapper) သည် table များကို Python class များအဖြစ် ရေးနိုင်စေသည်။ SQL ကို ကိုယ်တိုင် မရေးဘဲ model များဖြင့် စီမံနိုင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "ORM ဆိုတာ ဘာလဲ သိမယ်",
          "Peewee model ဖန်တီးနိုင်မယ်",
          "get_or_create / select စသည့် query များ ရေးနိုင်မယ်",
          "ORM နှင့် raw SQL ၏ အားသာချက် နှိုင်းယှဉ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 17 — SQLite အခြေခံ သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Peewee တပ်ဆင်ခြင်း"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install peewee"
      },
      {
        "type": "h2",
        "text": "၂။ Model သတ်မှတ်ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from peewee import (\n    Model, SqliteDatabase, IntegerField, CharField, DateTimeField)\nimport datetime\n\ndb = SqliteDatabase(\"bot.db\")\n\nclass User(Model):\n    user_id = IntegerField(primary_key=True)\n    name = CharField(null=True)\n    joined_at = DateTimeField(default=datetime.datetime.now)\n\n    class Meta:\n        database = db"
      },
      {
        "type": "h2",
        "text": "၃။ Table ဖန်တီးခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "db.connect()\ndb.create_tables([User])"
      },
      {
        "type": "h2",
        "text": "၄။ Data ထည့် / ဖတ်ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "# မရှိမှ ဖန်တီးသည်\nuser, created = User.get_or_create(user_id=123, defaults={\"name\": \"Aung\"})\n\n# ရှာဖွေခြင်း\nu = User.get_or_none(User.user_id == 123)\ncount = User.select().count()"
      },
      {
        "type": "tip",
        "text": "ORM သည် code ကို ရှင်းလင်းစေပြီး SQL injection ကို အလိုအလျောက် ကာကွယ်ပေးသည်။ သို့သော် ရှုပ်ထွေးသော query များအတွက် raw SQL နှင့် ပေါင်းသုံးနိုင်သည်။"
      },
      {
        "type": "summary",
        "items": [
          "ORM = table ကို Python class အဖြစ် ရေးခြင်း",
          "Peewee ကို pip install peewee ဖြင့် တပ်ဆင်သည်",
          "create_tables() ဖြင့် table ဖန်တီးသည်",
          "get_or_create / select ဖြင့် data ကို စီမံသည်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "ORM (Object Relational Mapper) သည် table များကို Python class များအဖြစ် ရေးနိုင်စေပြီး query များကို method များဖြင့် ရေးစေသည်။ Peewee သည် ပေါ့ပါးပြီး သင်ယူရလွယ်သည်။ Schema ပြောင်းလဲသောအခါ migration tool (pw_migrate / alembic) ကို သုံးသင့်သည်။"
      },
      {
        "type": "list",
        "items": [
          "class User(Model): user_id = IntegerField(primary_key=True)",
          "User.get_or_create(user_id=123, defaults={...})",
          "User.select().where(User.name == 'Aung')",
          "db.create_tables([User]) / db.connect()"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "Note model တစ်ခု ဖန်တီးပြီး CRUD လုပ်ပါ",
          "condition ဖြင့် data ရှာပြီး count ရယူပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: ORM က raw SQL ထက် ဘယ်လိုကောင်းသလဲ? → A: injection ကာကွယ်ပေးသည်; code ရှင်းလင်းသည်; refactor လွယ်သည်",
          "Q: ကြီးမားသော query များအတွက်? → A: raw SQL ကို ပေါင်းသုံးနိုင်သည်; N+1 ပြဿနာကို select().join() ဖြင့် ဖြေရှင်းပါ"
        ]
      }
    ]
  },
  {
    "id": 19,
    "title": "Conversation Handler",
    "desc": "သုံးသူနဲ့ multi-step dialog ဆောက်ခြင်း",
    "duration": 20,
    "blocks": [
      {
        "type": "p",
        "text": "ConversationHandler သည် သုံးသူနှင့် အဆင့်များစွာ ဆက်သွယ်ရသော dialog (ဥပမာ မှတ်ပုံတင်ခြင်း) ကို state များဖြင့် စီမံပေးသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "ConversationHandler ၏ state သဘောတရား သိမယ်",
          "entry_points / states / fallbacks ရေးနိုင်မယ်",
          "context.user_data တွင် လုပ်ငန်းစဉ် data သိမ်းနိုင်မယ်",
          "multi-step form ဆောက်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 8, 11, 17 — handler နှင့် data သိမ်းခြင်း သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ State များ သတ်မှတ်ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from telegram.ext import ConversationHandler\n\nASK_NAME, ASK_AGE = range(2)"
      },
      {
        "type": "h2",
        "text": "၂။ အဆင့်တစ်ခုချင်း Function များ"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    await update.message.reply_text(\"နာမည် ရိုက်ပါ\")\n    return ASK_NAME\n\nasync def ask_age(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    context.user_data[\"name\"] = update.message.text\n    await update.message.reply_text(\"အသက် ရိုက်ပါ\")\n    return ASK_AGE\n\nasync def finish(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    name = context.user_data.get(\"name\", \"\")\n    age = update.message.text\n    await update.message.reply_text(f\"မှတ်ပုံတင်ပြီး: {name}, {age}\")\n    return ConversationHandler.END"
      },
      {
        "type": "h2",
        "text": "၃။ ConversationHandler ချိတ်ဆက်ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "conv = ConversationHandler(\n    entry_points=[CommandHandler(\"register\", start)],\n    states={\n        ASK_NAME: [MessageHandler(filters.TEXT & ~filters.COMMAND, ask_age)],\n        ASK_AGE:  [MessageHandler(filters.TEXT & ~filters.COMMAND, finish)],\n    },\n    fallbacks=[CommandHandler(\"cancel\", lambda u, c: ConversationHandler.END)],\n)\napp.add_handler(conv)"
      },
      {
        "type": "tip",
        "text": "fallbacks တွင် /cancel command ထည့်ထားခြင်းက သုံးသူက dialog ကို အချိန်မရွေး ဖျက်နိုင်စေသည်။"
      },
      {
        "type": "summary",
        "items": [
          "ConversationHandler သည် multi-step dialog ကို state ဖြင့် စီမံသည်",
          "entry_points = စတင်သည့် trigger; states = အဆင့်များ; fallbacks = ဖျက်ရန်/အရေးပေါ်",
          "context.user_data တွင် လုပ်ငန်းစဉ် data သိမ်းသည်",
          "ConversationHandler.END ဖြင့် အဆုံးသတ်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "ConversationHandler သည် သုံးသူတစ်ဦးချင်းစီအတွက် state (အဆင့်) ကို မှတ်ထားပြီး multi-step dialog ကို စီမံပေးသည်။ entry_points က စတင်သည်၊ states က အဆင့်တစ်ခုချင်း handler များ၊ fallbacks က /cancel စသည်ဖြင့် အရေးပေါ် ထွက်ရန် ဖြစ်သည်။ callback မှ နောက်ထပ် state ကို return လုပ်သည်။"
      },
      {
        "type": "list",
        "items": [
          "return ASK_NAME — နောက်ထပ် state သို့ ကူးသည်",
          "ConversationHandler.END — dialog ကို အဆုံးသတ်သည်",
          "fallbacks=[CommandHandler('cancel', ...)]",
          "per_user=True (default) — သုံးသူတစ်ဦးချင်း သီးခြား state"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "မှတ်ပုံတင်ခြင်း (နာမည် → အသက် → အတည်ပြု) flow ရေးပါ",
          "မမှန်သော input ပေးလျှင် ထို state ကို ပြန်ပို့ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: conversation ကြာရှည် ပိတ်မိနေရင်? → A: timeout သတ်မှတ်ပါ (conversation_timeout) သို့မဟုတ် /cancel fallback ထည့်ပါ",
          "Q: သုံးသူများစွာ တစ်ပြိုင်နက် သုံးလျှင်? → A: per_user=True က user_data ကို သီးခြားထားပေးသည်; user id ကို key အဖြစ် သုံးပါ"
        ]
      }
    ]
  },
  {
    "id": 20,
    "title": "Data Validation နှင့် Migration",
    "desc": "Data တွေ မှန်ကန်အောင် ထိန်းသိမ်းခြင်း",
    "duration": 16,
    "blocks": [
      {
        "type": "p",
        "text": "သုံးသူထံမှ ရသော data ကို မစစ်ဆေးဘဲ မသိမ်းရပါ။ data မှန်ကန်ကြောင်း စစ်ဆေးခြင်း (validation) နှင့် schema ပြောင်းလဲသောအခါ လုံခြုံစွာ ပြောင်းခြင်း (migration) သည် အရေးကြီးသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "input validation ရေးနိုင်မယ်",
          "လုပ်ငန်းစဉ် data ကို စစ်ဆေးနိုင်မယ်",
          "ALTER TABLE ဖြင့် schema ပြောင်းနိုင်မယ်",
          "data backup ရယူနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 17–19 — database နှင့် conversation သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Input Validation"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "def clean_name(text: str) -> str | None:\n    text = (text or \"\").strip()\n    if not (2 <= len(text) <= 40):\n        return None\n    return text"
      },
      {
        "type": "h2",
        "text": "၂။ try/except ဖြင့် စစ်ဆေးခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "name = clean_name(update.message.text)\nif name is None:\n    await update.message.reply_text(\"နာမည်က 2–40 စာလုံး ဖြစ်ရမည်\")\n    return ASK_NAME"
      },
      {
        "type": "h2",
        "text": "၃။ Schema Migration"
      },
      {
        "type": "code",
        "lang": "sql",
        "code": "-- နောက်ပိုင်းတွင် column အသစ်ထည့်လိုလျှင်\nALTER TABLE users ADD COLUMN phone TEXT;"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "# လုံခြုံစွာ migration လုပ်ရန်\nconn.execute(\"ALTER TABLE users ADD COLUMN phone TEXT\")\nconn.commit()"
      },
      {
        "type": "h2",
        "text": "၄။ Backup ရယူခြင်း"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "cp bot.db bot.db.backup-$(date +%Y%m%d)"
      },
      {
        "type": "warn",
        "text": "Migration မလုပ်မီ database ကို backup ယူထားပါ။ column ဖျက်ခြင်း/နာမည်ပြောင်းခြင်းကို ဂရုတစိုက် လုပ်ပါ။"
      },
      {
        "type": "summary",
        "items": [
          "သုံးသူ data ကို အမြဲ validate လုပ်ပါ",
          "မှားသော input ကို ပြန်မေးခြင်း (re-ask) ကို အသုံးပြုပါ",
          "ALTER TABLE ဖြင့် schema ကို ပြောင်းနိုင်သည်",
          "Migration မလုပ်မီ backup ယူပါ"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "သုံးသူထံမှ ရသော data ကို အမြဲ စစ်ဆေးရမည် (အရှည်, အမျိုးအစား, ခွင့်ပြုစာလုံး)။ မမှန်လျှင် ထို state ကို ပြန်မေးပါ။ Schema ပြောင်းလဲသောအခါ migration (ALTER TABLE) ကို backup ယူပြီးမှ လုပ်ရမည်။"
      },
      {
        "type": "list",
        "items": [
          "validate — strip(), len(), isdigit(), regex",
          "မမှန်လျှင် re-ask (state ကို ပြန်ပို့)",
          "ALTER TABLE ... ADD COLUMN ... — column အသစ်ထည့်",
          "Migration မလုပ်မီ backup ယူပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "အသက်ကို 1–120 ဂဏန်းသာ လက်ခံအောင် စစ်ပါ",
          "users table တွင် phone column ထည့်ပြီး backup/rollback စမ်းပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: column ကို ဖျက်ချင်ရင်? → A: SQLite တွင် table အသစ်ဖန်တီး → data ကူး → အဟောင်းဖျက် → အသစ်နာမည်ပြောင်း နည်းလမ်းကို သုံးပါ",
          "Q: migration မှားသွားလျှင်? → A: backup မှ ပြန်ယူပါ — ထို့ကြောင့် backup ကို အမြဲ ဦးစားပေးပါ"
        ]
      }
    ]
  },
  {
    "id": 21,
    "title": "Webhooks vs Polling",
    "desc": "Bot ကို server နဲ့ ချိတ်ဆက်ခြင်း",
    "duration": 18,
    "blocks": [
      {
        "type": "p",
        "text": "Production တွင် bot ကို ပိုထိရောက်စေရန် Webhook ကို သုံးလေ့ရှိသည်။ Webhook သည် Telegram က သင့် HTTPS URL ဆီ update ကို တိုက်ရိုက်ပို့ခြင်းဖြစ်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Polling နှင့် Webhook ကွာခြားချက် နှိုင်းယှဉ်နိုင်မယ်",
          "Webhook အတွက် လိုအပ်ချက်များ သိမယ်",
          "PTB တွင် run_webhook ကို အသုံးပြုနိုင်မယ်",
          "Webhook URL ကို စနစ်တကျ သတ်မှတ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 4 — run_polling() ကို သိထားခြင်း",
          "HTTPS domain / server (ဥပမာ VPS + reverse proxy)"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Polling vs Webhook နှိုင်းယှဉ်ချက်"
      },
      {
        "type": "list",
        "items": [
          "Polling — bot က Telegram ကို အလှည့်ကျ မေးသည်။ setup လွယ်၊ HTTPS မလိုပါ",
          "Webhook — Telegram က bot URL ဆီ တိုက်ရိုက်ပို့သည်။ latency နည်း၊ resource သက်သာ",
          "Webhook အတွက် public HTTPS URL တစ်ခု လိုသည် (TLS certificate ဖြင့်)"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ PTB တွင် Webhook Run ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "app.run_webhook(\n    listen=\"0.0.0.0\",\n    port=8443,\n    webhook_url=\"https://bot.example.com/telegram\",\n    secret_token=\"choose-a-long-random-string\",\n)"
      },
      {
        "type": "h2",
        "text": "၃။ Webhook သတ်မှတ်ခြင်း (နောက်ကွယ်)"
      },
      {
        "type": "p",
        "text": "bot.run_webhook() သည် Telegram ၏ setWebhook API ကို ခေါ်ပေးပြီး URL ကို မှတ်ပုံတင်ပေးသည်။"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "# ကိုယ်တိုင် စစ်ဆေးလိုလျှင်\nawait bot.set_webhook(\n    url=\"https://bot.example.com/telegram\",\n    secret_token=\"choose-a-long-random-string\",\n)"
      },
      {
        "type": "warn",
        "text": "Webhook တွင် HTTPS မဖြစ်မနေ လိုသည်။ self-signed certificate ကို Telegram က လက်မခံပါ — တရားဝင် certificate (Let's Encrypt) သုံးပါ။"
      },
      {
        "type": "tip",
        "text": "Webhook နှင့် Polling ကို တစ်ပြိုင်နက် မသုံးပါနှင့်။ ပြောင်းလိုက်လျှင် delete_webhook() ခေါ်ပြီးမှ polling ပြန်စတင်ပါ။"
      },
      {
        "type": "summary",
        "items": [
          "Webhook = Telegram က သင့် HTTPS URL ဆီ update တိုက်ရိုက်ပို့သည်",
          "Polling = ကိုယ်က အလှည့်ကျ မေးသည်",
          "Webhook အတွက် public HTTPS URL + certificate လိုသည်",
          "run_webhook() ဖြင့် PTB တွင် အလွယ်တကူ သုံးနိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Webhook တွင် Telegram က သင့် HTTPS URL ဆီ update ကို POST လုပ်သည်။ Public HTTPS URL နှင့် တရားဝင် TLS certificate လိုသည်။ လုံခြုံရန်အတွက် setWebhook ၏ secret_token ကို သုံးပြီး request header ကို စစ်နိုင်သည်။ Polling နှင့် Webhook ကို တစ်ပြိုင်နက် မသုံးရပါ။"
      },
      {
        "type": "list",
        "items": [
          "run_webhook(listen='0.0.0.0', port=8443, webhook_url='https://...')",
          "secret_token — request မှန်/မမှန် စစ်ရန်",
          "delete_webhook() ပြီးမှ polling ပြန်စတင်ပါ",
          "drop_pending_updates / allowed_updates ကို စဉ်းစားပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "set_webhook / delete_webhook ကို စမ်းပါ",
          "Local တွင် tunnel (ngrok / cloudflared) ဖြင့် webhook စမ်းပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: webhook 404 / certificate error ဖြစ်ရင်? → A: URL မှန်/မမှန်, HTTPS, certificate chain ကို စစ်ပါ",
          "Q: polling ပြန်သုံးလိုရင်? → A: delete_webhook() ခေါ်ပြီးမှ run_polling() စတင်ပါ"
        ]
      }
    ]
  },
  {
    "id": 22,
    "title": "Background Jobs (JobQueue)",
    "desc": "Time-based task များ အချိန်ဇယားဆွဲခြင်း",
    "duration": 18,
    "blocks": [
      {
        "type": "p",
        "text": "JobQueue သည် သတ်မှတ်ချိန်တွင် သို့မဟုတ် ပုံမှန်အချိန်တိုင်း function ကို အလိုအလျောက် လုပ်ဆောင်စေသည်။ ဥပမာ နေ့စဉ်သတိပေးချက်၊ စာရင်းအင်း ပို့ခြင်း။"
      },
      {
        "type": "objectives",
        "items": [
          "JobQueue တပ်ဆင်နိုင်မယ်",
          "run_once / run_repeating ကို အသုံးပြုနိုင်မယ်",
          "job ကို ဖျက်နိုင်မယ်",
          "အချိန်ဇယား task များကို စနစ်တကျ စီမံနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 4–5 — Application နှင့် handler သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ JobQueue တပ်ဆင်ခြင်း"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install \"python-telegram-bot[job-queue]\""
      },
      {
        "type": "h2",
        "text": "၂။ တစ်ကြိမ်သာ (run_once)"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "async def remind(context: ContextTypes.DEFAULT_TYPE):\n    await context.bot.send_message(chat_id=context.job.chat_id,\n                                   text=\"သတိပေးချိန် ရောက်ပါပြီ\")\n\nasync def set_reminder(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    context.job_queue.run_once(remind, when=10, chat_id=update.effective_chat.id)\n    await update.message.reply_text(\"10 စက္ကန့်အနံ့ သတိပေးမည်\")"
      },
      {
        "type": "h2",
        "text": "၃။ ပုံမှန်အချိန်တိုင်း (run_repeating)"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "context.job_queue.run_repeating(\n    remind, interval=3600, first=10, chat_id=update.effective_chat.id)"
      },
      {
        "type": "h2",
        "text": "၄။ Job ကို ဖျက်ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "job = context.job_queue.run_repeating(remind, interval=60)\njob.schedule_removal()"
      },
      {
        "type": "tip",
        "text": "JobQueue သည် memory ထဲတွင်သာ သိမ်းသောကြောင့် bot restart ဖြစ်လျှင် job များ ပျောက်နိုင်သည်။ အရေးကြီး schedule များကို database တွင် သိမ်းပြီး startup တွင် ပြန်ဖန်တီးပါ။"
      },
      {
        "type": "summary",
        "items": [
          "JobQueue သည် အချိန်သတ်မှတ် task များအတွက်",
          "run_once = တစ်ကြိမ်; run_repeating = ပုံမှန်တိုင်း",
          "schedule_removal() ဖြင့် job ကို ဖျက်နိုင်သည်",
          "restart ဖြစ်လျှင် job ပျောက်နိုင်သောကြောင့် DB တွင် သိမ်းပါ"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "JobQueue သည် APScheduler ကို အခြေခံထားပြီး run_once / run_repeating ဖြင့် function များကို အချိန်သတ်မှတ်ခေါ်နိုင်သည်။ Job များသည် memory တွင်သာ ရှိသဖြင့် bot restart ဖြစ်လျှင် ပျောက်နိုင်သည် — အရေးကြီး schedule များကို database တွင် သိမ်းပြီး startup တွင် ပြန်ဖန်တီးပါ။"
      },
      {
        "type": "list",
        "items": [
          "pip install 'python-telegram-bot[job-queue]'",
          "job_queue.run_once(fn, when=10, chat_id=..., data=...)",
          "run_repeating(fn, interval=60, first=5)",
          "job.schedule_removal() — job ကို ရပ်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "10 စက္ကန့်အနံ့ သတိပေးစာ ပို့ပါ",
          "နာရီတိုင်း ပို့သော repeating job တစ်ခု ဖန်တီးပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: job များ restart ဖြစ်လျှင် ပျောက်သွားသလား? → A: ပျောက်သည် — DB တွင် သိမ်းပြီး startup တွင် ပြန်ထည့်ပါ",
          "Q: timezone ကို ဘယ်လိုသတ်မှတ်မလဲ? → A: datetime တွင် tzinfo ထည့်ပါ (ဥပမာ Asia/Yangon)"
        ]
      }
    ]
  },
  {
    "id": 23,
    "title": "Admin & Owner Tools",
    "desc": "Bot owner အတွက် ထိန်းချုပ်မှု tools များ",
    "duration": 16,
    "blocks": [
      {
        "type": "p",
        "text": "Bot ကို စီမံသူ (admin) များအတွက် အထူး command များ၊ ခွင့်ပြုချက် စစ်ဆေးခြင်းနှင့် စာရင်းအင်း ကြည့်ခြင်းတို့ကို ထည့်သွင်းနိုင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Admin ID များကို config တွင် သိမ်းနိုင်မယ်",
          "admin-only decorator ရေးနိုင်မယ်",
          "ခွင့်ပြုချက် မရှိသူကို ယဉ်ကျေးစွာ တားဆီးနိုင်မယ်",
          "စီမံခန့်ခွဲမှု command များ ရေးနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 7 — CommandHandler သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Admin ID သတ်မှတ်ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "ADMIN_IDS = {123456789, 987654321}"
      },
      {
        "type": "h2",
        "text": "၂။ Admin-only Decorator"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from functools import wraps\n\ndef admin_only(fn):\n    @wraps(fn)\n    async def wrapper(update: Update, context: ContextTypes.DEFAULT_TYPE):\n        if update.effective_user.id not in ADMIN_IDS:\n            await update.message.reply_text(\"ဤ command ကို ခွင့်ပြုချက် မရှိပါ\")\n            return\n        return await fn(update, context)\n    return wrapper\n\n@admin_only\nasync def stats(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    await update.message.reply_text(\"သုံးသူ စုစုပေါင်း: 120\")\n\napp.add_handler(CommandHandler(\"stats\", stats))"
      },
      {
        "type": "h2",
        "text": "၃။ ဘာများ ထည့်နိုင်သလဲ"
      },
      {
        "type": "list",
        "items": [
          "သုံးသူ စာရင်းအင်း (count, active)",
          "broadcast (သတင်းစာ ပို့ခြင်း) — rate limit ဖြင့်",
          "ban / unban စီမံခန့်ခွဲမှု",
          "bot setting များ ပြောင်းလဲခြင်း"
        ]
      },
      {
        "type": "warn",
        "text": "Admin command များကို အများသိသော နေရာတွင် မကြေညာပါနှင့်။ ခွင့်ပြုချက်စစ်ဆေးမှုကို မမေ့ပါနှင့်။"
      },
      {
        "type": "summary",
        "items": [
          "Admin များကို config (env) တွင် သတ်မှတ်ပါ",
          "admin-only decorator ဖြင့် ခွင့်ပြုချက် စစ်ဆေးပါ",
          "ခွင့်ပြုချက် မရှိသူကို ယဉ်ကျေးစွာ တားဆီးပါ",
          "broadcast ကဲ့သို့ လုပ်ငန်းများကို rate limit ထားပါ"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Admin / owner tool များတွင် ခွင့်ပြုချက် စစ်ဆေးခြင်း (whitelist), broadcast, statistics စသည်များ ပါဝင်သည်။ Admin ID များကို code ထဲ မရေးဘဲ environment variable မှာ ထားပါ။ Broadcast သည် Telegram rate limit ကြောင့် စောင့်ဆိုင်းပို့ရမည်။"
      },
      {
        "type": "list",
        "items": [
          "ADMIN_IDS = {int(x) for x in os.getenv('ADMIN_IDS').split(',')}",
          "admin_only decorator ဖြင့် ခွင့်ပြုချက် စစ်ပါ",
          "Broadcast — user များကို တစ်ဦးချင်း ပို့ပြီး စောင့်ပါ (RetryAfter ကို ကိုင်တွယ်)",
          "Admin command များကို /stats စသည်ဖြင့် သတ်မှတ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "/stats (user count) ကို admin-only လုပ်ပါ",
          "Broadcast command တစ်ခုကို rate limit ဖြင့် ရေးပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Admin ID များကို ဘယ်မှာ ထားရမလဲ? → A: .env တွင် ADMIN_IDS=123,456 ဟု ထားပြီး int() ပြောင်းပါ",
          "Q: Group ထဲတွင် admin command ကို လုံခြုံအောင်? → A: private chat တွင်သာ ခွင့်ပြုပါ သို့မဟုတ် admin user id ကို စစ်ပါ"
        ]
      }
    ]
  },
  {
    "id": 24,
    "title": "Media ပို့ခြင်း",
    "desc": "Photo, Video, Document, Audio ပို့နည်း",
    "duration": 15,
    "blocks": [
      {
        "type": "p",
        "text": "Bot သည် ပုံ၊ ဗီဒီယို၊ ဖိုင်၊ အသံ စသည့် မီဒီယာများကို ပို့နိုင်သည်။ file_id ကို ပြန်သုံးခြင်းက upload ထပ်မလုပ်ဘဲ မြန်ဆန်စေသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "reply_photo / video / document / audio ကို သုံးနိုင်မယ်",
          "caption နှင့် file ဖတ်ပုံကို နားလည်မယ်",
          "file_id ကို ပြန်သုံးနိုင်မယ်",
          "သုံးသူပို့သော မီဒီယာကို download လုပ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 5–8 — message handler သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ မီဒီယာ ပို့ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "await update.message.reply_photo(photo=file_id, caption=\"ပုံ\")\nawait update.message.reply_video(video=file_path, caption=\"ဗီဒီယို\")\nawait update.message.reply_document(document=open(\"report.pdf\", \"rb\"),\n                                    filename=\"report.pdf\")\nawait update.message.reply_audio(audio=file_id, title=\"သီချင်း\")"
      },
      {
        "type": "h2",
        "text": "၂။ file_id ကို ပြန်သုံးခြင်း"
      },
      {
        "type": "p",
        "text": "Telegram က file တစ်ခုစီအတွက် file_id ပေးသည်။ ထို file_id ကို database တွင် သိမ်းထားပြီး နောက်ပိုင်း ပြန်ပို့နိုင်သည် — upload ထပ်မလိုပါ။"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "# သုံးသူပို့သော ပုံ၏ file_id ကို ရယူ\nphoto_id = update.message.photo[-1].file_id\n# နောက်မှ ပြန်ပို့\nawait context.bot.send_photo(chat_id, photo=photo_id)"
      },
      {
        "type": "h2",
        "text": "၃။ မီဒီယာ Download လုပ်ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "file = await update.message.document.get_file()\nawait file.download_to_drive(\"/tmp/incoming.bin\")"
      },
      {
        "type": "tip",
        "text": "photo array တွင် အရွယ်အစားအလိုက် ပုံများ ပါသည်။ အကြီးဆုံးကို update.message.photo[-1] ဖြင့် ရယူပါ။"
      },
      {
        "type": "summary",
        "items": [
          "reply_photo/video/document/audio ဖြင့် မီဒီယာ ပို့သည်",
          "file_id ကို ပြန်သုံးခြင်းက upload သက်သာစေသည်",
          "get_file() + download_to_drive() ဖြင့် ရယူသည်",
          "photo[-1] သည် အကြီးဆုံးပုံ ဖြစ်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "မီဒီယာ ပို့ခြင်းတွင် reply_photo, reply_video, reply_document, reply_audio စသည်တို့ကို သုံးသည်။ Telegram က file တစ်ခုစီအတွက် file_id ပေးသဖြင့် ထိုတန်ဖိုးကို သိမ်းထားပြီး နောက်ပိုင်း ပြန်ပို့နိုင်သည် (upload ထပ်မလိုပါ)။ Bot က download လုပ်နိုင်သော file အရွယ်အစား ကန့်သတ်ချက် ရှိသည် (50MB ဝန်းကျင်)။"
      },
      {
        "type": "list",
        "items": [
          "update.message.photo[-1].file_id — အကြီးဆုံးပုံ",
          "file = await msg.get_file(); await file.download_to_drive(path)",
          "caption / parse_mode ကို ထည့်နိုင်သည်",
          "MediaGroup (album) ကို send_media_group ဖြင့် ပို့သည်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "ပုံကို file_id ဖြင့် ပြန်ပို့ပါ",
          "သုံးသူပို့သော document ကို download လုပ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: file ကြီးလွန်လျှင်? → A: Bot download limit ကျော်နိုင်သည် — user ကို ပြောပါ; local Bot API server သုံးနိုင်သည်",
          "Q: file_id ကို ဘယ်လောက်ကြာကြာ သုံးနိုင်သလဲ? → A: Bot တစ်ခုတည်းအတွက် ရည်ရွယ်သည်; bot အပြောင်းအလဲတွင် ပြန်မသုံးနိုင်ပါ"
        ]
      }
    ]
  },
  {
    "id": 25,
    "title": "Payments & Special Features",
    "desc": "Payments, contact, location စသဖြင့်",
    "duration": 20,
    "blocks": [
      {
        "type": "p",
        "text": "Telegram သည် Payments API အပြင် contact/location တောင်းခံခြင်း စသည့် အထူးလုပ်ဆောင်ချက်များကို ပေးထားသည်။ ဤသင်ခန်းစာတွင် အခြေခံ အသုံးပြုပုံကို လေ့လာပါမည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Invoice ပို့ခြင်းနှင့် payment flow ကို နားလည်မယ်",
          "pre_checkout_query ကို အချိန်မီ အတည်ပြုနိုင်မယ်",
          "successful_payment ကို လက်ခံနိုင်မယ်",
          "contact / location တောင်းခံနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 12–13 — inline / callback သိထားခြင်း",
          "Payment provider token (စမ်းသပ်ရန် test token)"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Invoice ပို့ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from telegram import LabeledPrice\n\nawait context.bot.send_invoice(\n    chat_id=update.effective_chat.id,\n    title=\"Premium Plan\",\n    description=\"တစ်လစာ premium အသုံးပြုခွင့်\",\n    payload=\"premium-1month\",\n    provider_token=PROVIDER_TOKEN,\n    currency=\"USD\",\n    prices=[LabeledPrice(\"Premium\", 500)],  # 500 cents = $5.00\n)"
      },
      {
        "type": "h2",
        "text": "၂။ Pre-checkout ကို အတည်ပြုခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "async def precheckout(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    # 10 စက္ကန့်အတွင်း answer လုပ်ရမည်\n    await update.pre_checkout_query.answer(ok=True)\n\napp.add_handler(PreCheckoutQueryHandler(precheckout))"
      },
      {
        "type": "h2",
        "text": "၃။ Payment အောင်မြင်မှု လက်ခံခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "async def paid(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    p = update.message.successful_payment\n    await update.message.reply_text(f\"ငွေပေးချေမှု အောင်မြင်ပါတယ်: {p.total_amount}\")\n\napp.add_handler(MessageHandler(filters.SUCCESSFUL_PAYMENT, paid))"
      },
      {
        "type": "h2",
        "text": "၄။ Contact / Location တောင်းခံခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from telegram import KeyboardButton, ReplyKeyboardMarkup\n\nkb = ReplyKeyboardMarkup(\n    [[KeyboardButton(\"ဖုန်းနံပါတ် ပို့ရန်\", request_contact=True)],\n     [KeyboardButton(\"တည်နေရာ ပို့ရန်\", request_location=True)]],\n    resize_keyboard=True, one_time_keyboard=True)\nawait update.message.reply_text(\"ရွေးပါ\", reply_markup=kb)"
      },
      {
        "type": "warn",
        "text": "Payment စမ်းသပ်ရန် Telegram ၏ test provider token ကို သုံးပါ။ Production တွင် ငွေရှင်းလက်မခံမီ legal / tax အချက်များကို စစ်ဆေးပါ။"
      },
      {
        "type": "summary",
        "items": [
          "send_invoice ဖြင့် Invoice ပို့သည်",
          "pre_checkout_query ကို 10 စက္ကန့်အတွင်း answer(ok=True) လုပ်ရမည်",
          "successful_payment handler ဖြင့် အောင်မြင်မှုကို လက်ခံသည်",
          "request_contact / request_location ဖြင့် တောင်းခံနိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Telegram Payments flow တွင် send_invoice → သုံးသူ ပေးချေသည် → pre_checkout_query (10 စက္ကန့်အတွင်း answer(ok=True)) → successful_payment update ရောက်လာသည်။ payload ကို သင့်ဘက်မှ သိမ်းထားပြီး successful_payment တွင် ပြန်စစ်ပါ။ စမ်းသပ်ရန် test provider token ကို သုံးပါ။"
      },
      {
        "type": "list",
        "items": [
          "send_invoice(provider_token=..., currency=..., prices=[LabeledPrice(...)])",
          "pre_checkout_query ကို 10 စက္ကန့်အတွင်း answer(ok=True)",
          "filters.SUCCESSFUL_PAYMENT — ငွေပေးချေမှု အောင်မြင်ကြောင်း update",
          "payload ကို idempotency key အဖြစ် သုံးပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "test token ဖြင့် invoice ပို့ပြီး စမ်းပါ",
          "request_contact / request_location button များ ထည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: test payment ဘယ်လိုစမ်းမလဲ? → A: Telegram ၏ test provider token ကို သုံးပြီး payment flow ကို simulation လုပ်ပါ",
          "Q: refund လုပ်လိုရင်? → A: ငွေပြန်အမ်းခြင်းကို provider / ကိုယ်တိုင် refund logic ဖြင့် စီမံရသည် — Telegram က အလိုအလျောက် မလုပ်ပါ"
        ]
      }
    ]
  },
  {
    "id": 26,
    "title": "Hosting Options",
    "desc": "Bot ကို internet ပေါ်မှာ အမြဲ run စေခြင်း",
    "duration": 20,
    "blocks": [
      {
        "type": "p",
        "text": "Bot ကို သင့်ကွန်ပျူတာမှာသာ run ထားလျှင် ကွန်ပျူတာ ပိတ်လျှင် ရပ်သွားသည်။ ထို့ကြောင့် 24/7 အလုပ်လုပ်နိုင်သော server တစ်ခုခုတွင် တင်ရမည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Hosting ရွေးချယ်စရာများ နှိုင်းယှဉ်နိုင်မယ်",
          "Bot အတွက် လိုအပ်သော resource ကို ခန့်မှန်းနိုင်မယ်",
          "Polling/Webhook အတွက် network လိုအပ်ချက် သိမယ်",
          "ကုန်ကျစရိတ် နှိုင်းယှဉ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 1–25 — bot တစ်ခု အပြည့်အစုံ ရေးပြီး"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Hosting အမျိုးအစားများ"
      },
      {
        "type": "list",
        "items": [
          "VPS — DigitalOcean, Linode, Contabo — ထိန်းချုပ်ခွင့် အပြည့်၊ စျေးနှုန်း သင့်တင့်",
          "Cloud — AWS, GCP, Azure — ကြီးမားသော scale အတွက်",
          "PaaS — Railway, Render, Fly.io — deploy လွယ်၊ အလိုအလျောက်",
          "Free tier — Oracle Cloud Free Tier စသည့် အခမဲ့ အစီအစဉ်များ"
        ]
      },
      {
        "type": "h2",
        "text": "၂။ ဘာတွေ လိုအပ်သလဲ"
      },
      {
        "type": "list",
        "items": [
          "Python 3.10+",
          "အမြဲ internet (outbound)",
          "Polling — outbound သာ လိုသည်; Webhook — public HTTPS လိုသည်",
          "bot data အတွက် disk / database"
        ]
      },
      {
        "type": "h2",
        "text": "၃။ ရွေးချယ်ရန် မေးခွန်းများ"
      },
      {
        "type": "ol",
        "items": [
          "သုံးသူ ဘယ်လောက်များမလဲ?",
          "budget ဘယ်လောက်လဲ?",
          "root access လိုသလား?",
          "webhook (HTTPS) လိုသလား?"
        ]
      },
      {
        "type": "warn",
        "text": "VPS ဝယ်ပြီးလျှင် firewall (ufw) ဖွင့်ပြီး SSH key ကို သုံးပါ။ root password ဖြင့် login မလုပ်ပါနှင့်။"
      },
      {
        "type": "summary",
        "items": [
          "Bot ကို 24/7 server တွင် တင်ထားရမည်",
          "VPS / Cloud / PaaS / Free tier များ ရွေးနိုင်သည်",
          "Polling သည် outbound သာ လိုသည်; Webhook သည် public HTTPS လိုသည်",
          "budget နှင့် scale ကို ကြည့်ပြီး ရွေးပါ"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Bot ကို 24/7 run ရန် server တစ်ခု လိုသည်။ VPS သည် ထိန်းချုပ်ခွင့် အပြည့်ပေးပြီး PaaS သည် deploy လွယ်သည်။ Polling သုံးလျှင် outbound internet သာ လိုသည်; Webhook သုံးလျှင် public HTTPS URL လိုသည်။ Server တွင် firewall (ufw), SSH key login, regular backup များ လုပ်ထားရမည်။"
      },
      {
        "type": "list",
        "items": [
          "VPS / Cloud / PaaS — ကိုယ့်လိုအပ်ချက်အလိုက် ရွေး",
          "Polling → outbound သာ; Webhook → HTTPS",
          "ufw allow OpenSSH; SSH key ဖြင့် login",
          "Backup — database + .env (လုံခြုံစွာ)"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "သင့် bot အတွက် host တစ်ခု ရွေးပြီး VPS ပေါ်တွင် python + venv တပ်ဆင်ပါ",
          "ufw firewall ဖွင့်ပြီး SSH key login သတ်မှတ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: အခမဲ့ host ရှိလား? → A: Oracle Cloud Free Tier စသည့် အစီအစဉ်များ ရှိသည် — အခြေအနေများကို စစ်ပါ",
          "Q: ဖုန်းပေါ်မှာ run လို့ရသလား? → A: terminate ဖြစ်နိုင်သဖြင့် production အတွက် မသင့်တော်ပါ"
        ]
      }
    ]
  },
  {
    "id": 27,
    "title": "Process Manager နဲ့ Run ခြင်း",
    "desc": "systemd / PM2 နဲ့ bot ကို service လုပ်ခြင်း",
    "duration": 17,
    "blocks": [
      {
        "type": "p",
        "text": "Bot ကို terminal မှာ ကိုယ်တိုင် run ထားလျှင် terminal ပိတ်လျှင် ရပ်သွားသည်။ systemd (Linux) သို့ PM2 ဖြင့် service အဖြစ် run ခြင်းက auto-restart နှင့် log စီမံမှုကို ပေးသည်။"
      },
      {
        "type": "objectives",
        "items": [
          "systemd service ဖန်တီးနိုင်မယ်",
          "bot ကို enable / start လုပ်နိုင်မယ်",
          "log ကို journalctl ဖြင့် ကြည့်နိုင်မယ်",
          "PM2 ကို အစားထိုးနည်းအဖြစ် သိမယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 26 — server တစ်ခုတွင် bot ဖိုင်များ ရှိပြီးသား"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ systemd Service File"
      },
      {
        "type": "code",
        "lang": "ini",
        "code": "[Unit]\nDescription=AmkyawDev Bot\nAfter=network.target\n\n[Service]\nUser=botuser\nWorkingDirectory=/opt/amkyaw-bot\nExecStart=/opt/amkyaw-bot/.venv/bin/python bot.py\nRestart=always\nRestartSec=5\nEnvironmentFile=/opt/amkyaw-bot/.env\n\n[Install]\nWantedBy=multi-user.target"
      },
      {
        "type": "h2",
        "text": "၂။ Service ကို ဖွင့်ခြင်း"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "sudo systemctl daemon-reload\nsudo systemctl enable --now amkyawbot\nsudo systemctl status amkyawbot"
      },
      {
        "type": "h2",
        "text": "၃။ Log ကြည့်ခြင်း"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "journalctl -u amkyawbot -f"
      },
      {
        "type": "h2",
        "text": "၄။ PM2 ဖြင့် အစားထိုးနည်း"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pm2 start bot.py --name amkyawbot --interpreter .venv/bin/python\npm2 save\npm2 startup"
      },
      {
        "type": "tip",
        "text": "EnvironmentFile= ဖြင့် .env ကို ဖတ်စေခြင်းက token ကို service file ထဲ မရေးရဘဲ လုံခြုံစေသည်။"
      },
      {
        "type": "summary",
        "items": [
          "systemd service ဖြင့် bot ကို 24/7 run စေသည်",
          "Restart=always က crash ဖြစ်လျှင် အလိုအလျောက် ပြန်စေသည်",
          "journalctl -u <service> -f ဖြင့် log ကြည့်သည်",
          "PM2 ကိုလည်း အစားထိုး အသုံးပြုနိုင်သည်"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "systemd service ဖြင့် bot ကို background service အဖြစ် run စေပြီး crash ဖြစ်လျှင် အလိုအလျောက် restart စေသည်။ WorkingDirectory, ExecStart တို့ကို မှန်ကန်စွာ သတ်မှတ်ပါ။ EnvironmentFile= ဖြင့် .env ကို ဖတ်စေခြင်းက secret ကို service file ထဲ မရေးရဘဲ လုံခြုံစေသည်။"
      },
      {
        "type": "list",
        "items": [
          "ExecStart=/path/.venv/bin/python bot.py",
          "Restart=always, RestartSec=5",
          "EnvironmentFile=/path/.env",
          "journalctl -u <service> -f ဖြင့် log ကြည့်"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "amkyawbot.service ဖန်တီးပြီး enable --now လုပ်ပါ",
          "journalctl ဖြင့် log ကြည့်ပြီး restart စမ်းပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: service start မရဘာကြောင့်လဲ? → A: ExecStart path, WorkingDirectory, permission ကို စစ်ပါ (journalctl မှာ error ပြမည်)",
          "Q: env မဖတ်ရင်? → A: EnvironmentFile path နှင့် .env format (KEY=VALUE) ကို စစ်ပါ"
        ]
      }
    ]
  },
  {
    "id": 28,
    "title": "Secrets & Environment",
    "desc": "Token / keys တွေကို လုံခြုံစွာ စီမံခြင်း",
    "duration": 15,
    "blocks": [
      {
        "type": "p",
        "text": "Bot token, API key, database password စသည့် လျှို့ဝှက်အချက်အလက်များကို code ထဲ မထည့်ဘဲ environment variable များဖြင့် စီမံရမည်။"
      },
      {
        "type": "objectives",
        "items": [
          "python-dotenv ကို အသုံးပြုနိုင်မယ်",
          ".gitignore ဖြင့် secret ဖိုင်ကို ကာကွယ်နိုင်မယ်",
          "env var ကို စနစ်တကျ ဖတ်နိုင်မယ်",
          "secret ပေါက်ကြားလျှင် ဘယ်လိုကိုင်တွယ်ရမလဲ သိမယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 2 — token ရရှိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ dotenv တပ်ဆင်ခြင်း"
      },
      {
        "type": "code",
        "lang": "bash",
        "code": "pip install python-dotenv"
      },
      {
        "type": "h2",
        "text": "၂။ .env ဖိုင်"
      },
      {
        "type": "code",
        "lang": "text",
        "code": "BOT_TOKEN=123456789:AAH...\nWEATHER_API_KEY=your_key\nADMIN_IDS=123456789"
      },
      {
        "type": "h2",
        "text": "၃။ Python တွင် ဖတ်ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "import os\nfrom dotenv import load_dotenv\n\nload_dotenv()\nBOT_TOKEN = os.getenv(\"BOT_TOKEN\")\nif not BOT_TOKEN:\n    raise SystemExit(\"BOT_TOKEN is missing\")"
      },
      {
        "type": "h2",
        "text": "၄။ .gitignore"
      },
      {
        "type": "code",
        "lang": "text",
        "code": ".env\n.venv/\n__pycache__/\n*.db\n*.log"
      },
      {
        "type": "warn",
        "text": "Secret ပါသော .env ကို ဘယ်တော့မှ git commit မလုပ်ပါနှင့်။ မတော်တဆ commit ဖြစ်သွားလျှင် token ကို ချက်ချင်း revoke / rotate လုပ်ပါ။"
      },
      {
        "type": "tip",
        "text": "production server တွင် secret များကို systemd EnvironmentFile, Docker secret, သို့မဟုတ် cloud secret manager ဖြင့် စီမံနိုင်သည်။"
      },
      {
        "type": "summary",
        "items": [
          "Secret များကို .env တွင် ထားပြီး load_dotenv() ဖြင့် ဖတ်ပါ",
          ".env ကို .gitignore တွင် ထည့်ပါ",
          "Secret မရှိလျှင် program ကို ရပ်ပါ (fail fast)",
          "ပေါက်ကြားလျှင် rotate / revoke လုပ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Secret များကို .env ဖိုင်တွင် ထားပြီး python-dotenv ဖြင့် ဖတ်သည်။ .env ကို .gitignore တွင် ထည့်ရမည်။ Secret မရှိလျှင် program ကို ရပ်ပါ (fail fast)။ ပေါက်ကြားသွားလျှင် token ကို ချက်ချင်း revoke / rotate လုပ်ပါ။"
      },
      {
        "type": "list",
        "items": [
          "load_dotenv(); os.getenv('BOT_TOKEN')",
          ".gitignore — .env, .venv/, *.db",
          "Secret မရှိလျှင် raise SystemExit",
          "ကွဲပြားသော environment (dev / prod) အတွက် key သီးခြား သုံးပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          ".env နှင့် .gitignore ဖန်တီးပါ",
          "Token ကို ပြောင်းလဲပြီး (rotate) bot ပြန် run ကြည့်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Secret ကို git commit မှားသွားလျှင်? → A: ချက်ချင်း revoke/rotate လုပ်ပါ; history မှ ဖျက်ခြင်းက လုံလောက်မည် မဟုတ်ပါ",
          "Q: team နဲ့ ဘယ်လိုမျှမလဲ? → A: password manager / secret manager သုံးပါ — chat မှာ မပို့ပါနှင့်"
        ]
      }
    ]
  },
  {
    "id": 29,
    "title": "Authorization & Rate Limiting",
    "desc": "သုံးသူထိန်းချုပ်ခြင်းနဲ့ spam ကာကွယ်ခြင်း",
    "duration": 18,
    "blocks": [
      {
        "type": "p",
        "text": "Bot ကို အများသုံးခွင့်ပြုလျှင် spam နှင့် abuse ကို ကာကွယ်ရမည်။ allowlist ဖြင့် သုံးသူထိန်းချုပ်ခြင်းနှင့် rate limiting ဖြင့် တောင်းဆိုမှု ကန့်သတ်ခြင်းတို့ကို ထည့်သွင်းနိုင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "Allowlist / blocklist ဖြင့် သုံးသူ ထိန်းချုပ်နိုင်မယ်",
          "per-user cooldown ထည့်နိုင်မယ်",
          "spam ကို ကာကွယ်နိုင်မယ်",
          "RetryAfter error ကို ကိုင်တွယ်နိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 23 — admin / decorator သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ Allowlist ဖြင့် ထိန်းချုပ်ခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "ALLOWED_USERS = {123456789, 987654321}\n\ndef is_allowed(update: Update) -> bool:\n    return update.effective_user.id in ALLOWED_USERS"
      },
      {
        "type": "h2",
        "text": "၂။ Cooldown (rate limiting)"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from time import time\n\nCOOLDOWN = 3  # စက္ကန့်\n\nasync def limited(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    last = context.user_data.get(\"last_call\", 0)\n    now = time()\n    if now - last < COOLDOWN:\n        return await update.message.reply_text(\"စက္ကန့်အနည်းငယ် စောင့်ပါ\")\n    context.user_data[\"last_call\"] = now\n    # ... လုပ်ငန်း"
      },
      {
        "type": "h2",
        "text": "၃။ Telegram Rate Limit ကို လေးစားခြင်း"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from telegram.error import RetryAfter\n\ntry:\n    await update.message.reply_text(\"hi\")\nexcept RetryAfter as e:\n    await asyncio.sleep(e.retry_after)"
      },
      {
        "type": "warn",
        "text": "Broadcast ကဲ့သို့ message အများအပြား ပို့သောအခါ Telegram က ကန့်သတ်မည် (429 RetryAfter)။ ထို error ကို ဖမ်းပြီး စောင့်ကာ ပြန်ပို့ပါ။"
      },
      {
        "type": "summary",
        "items": [
          "Allowlist / blocklist ဖြင့် သုံးသူကို ထိန်းချုပ်ပါ",
          "per-user cooldown ဖြင့် spam ကာကွယ်ပါ",
          "RetryAfter error ကို ဖမ်းပြီး စောင့်ပါ",
          "broadcast တွင် rate limit ကို အသေအချာ စီမံပါ"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "အများသုံး bot တွင် allowlist / blocklist, cooldown (per-user rate limit), RetryAfter ကိုင်တွယ်ခြင်း စသည်ဖြင့် abuse ကို ကာကွယ်ရမည်။ Telegram က စက္ကန့် ၃၀ message (global) နှင့် chat တစ်ခုလျှင် စက္ကန့် ၁ message ကန့်သတ်ထားသည်။ RetryAfter error ကို ဖမ်းပြီး စောင့်ကာ ပြန်ပို့ပါ။"
      },
      {
        "type": "list",
        "items": [
          "per-user cooldown — context.user_data['last'] စစ်ပါ",
          "RetryAfter → await asyncio.sleep(e.retry_after)",
          "Allowlist / blocklist — user id ဖြင့် စစ်ပါ",
          "Broadcast တွင် message များကို အုပ်စုခွဲ စောင့်ဆိုင်းပို့ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "cooldown 3 စက္ကန့် ထည့်ပါ",
          "RetryAfter ကို ဖမ်းပြီး စောင့်ကာ ပြန်ပို့သည့် wrapper ရေးပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: Telegram rate limit ဘယ်လောက်လဲ? → A: global ~30 msg/sec; chat တစ်ခုလျှင် ~1 msg/sec; group တွင် ~20 msg/min",
          "Q: spammer ကို ဘယ်လိုတားမလဲ? → A: cooldown + allowlist + moderation bot (သင်ခန်းစာ 30 bot အမျိုးအစား)"
        ]
      }
    ]
  },
  {
    "id": 30,
    "title": "Bot Monitoring & Analytics",
    "desc": "Bot ဘယ်လောက် အလုပ်လုပ်နေလဲ စောင့်ကြည့်ခြင်း",
    "duration": 16,
    "blocks": [
      {
        "type": "p",
        "text": "Bot ကို deploy လုပ်ပြီးနောက် အလုပ်လုပ်ပုံကို စောင့်ကြည့်ရမည်။ log များ၊ စာရင်းအင်းများ၊ error သတိပေးချက်များဖြင့် ပြဿနာကို စောစောသိအောင် လုပ်နိုင်သည်။"
      },
      {
        "type": "objectives",
        "items": [
          "အခြေခံ metrics များ မှတ်တမ်းတင်နိုင်မယ်",
          "စာရင်းအင်း command ရေးနိုင်မယ်",
          "error သတိပေးချက် ထည့်နိုင်မယ်",
          "log rotation ကို စီမံနိုင်မယ်"
        ]
      },
      {
        "type": "prereq",
        "items": [
          "သင်ခန်းစာ 9, 27 — logging နှင့် process manager သိထားခြင်း"
        ]
      },
      {
        "type": "h2",
        "text": "၁။ အခြေခံ Metrics"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "from collections import Counter\n\nMETRICS = Counter()  # event -> count\n\nasync def track(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    METRICS[\"messages\"] += 1\n    METRICS[f\"user:{update.effective_user.id}\"] += 1"
      },
      {
        "type": "h2",
        "text": "၂။ စာရင်းအင်း Command"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "@admin_only\nasync def report(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    total = METRICS.get(\"messages\", 0)\n    await update.message.reply_text(f\"စုစုပေါင်း message: {total}\")"
      },
      {
        "type": "h2",
        "text": "၃။ Error သတိပေးချက်"
      },
      {
        "type": "code",
        "lang": "python",
        "code": "async def on_error(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    logger.exception(\"Bot error\")\n    if ADMIN_ID:\n        await context.bot.send_message(ADMIN_ID, \"Bot တွင် error ဖြစ်နေပါသည်\")"
      },
      {
        "type": "h2",
        "text": "၄။ Log စီမံခြင်း"
      },
      {
        "type": "list",
        "items": [
          "log ကို file သို့ ရေးပြီး rotate လုပ်ပါ (RotatingFileHandler)",
          "disk ပြည့်ခြင်းကို ကာကွယ်ရန် အရွယ်အစား ကန့်သတ်ပါ",
          "sensitive data ကို log မတင်ပါနှင့်"
        ]
      },
      {
        "type": "tip",
        "text": "အခြေခံအားဖြင့် systemd journal / PM2 log ကို စောင့်ကြည့်ခြင်းက လုံလောက်သည်။ ကြီးလာလျှင် Prometheus / Grafana စသည်တို့ ထည့်နိုင်သည်။"
      },
      {
        "type": "summary",
        "items": [
          "Metrics (count, active users) ကို မှတ်တမ်းတင်ပါ",
          "စာရင်းအင်း command ကို admin-only ထားပါ",
          "Error ဖြစ်လျှင် admin ကို သတိပေးပါ",
          "Log rotation ဖြင့် disk ကို ထိန်းသိမ်းပါ"
        ]
      },
      {
        "type": "h2",
        "text": "နက်ရှိုင်းစွာ နားလည်ရန် (Deep Dive)"
      },
      {
        "type": "p",
        "text": "Bot ကို deploy ပြီးနောက် အလုပ်လုပ်ပုံကို စောင့်ကြည့်ရမည်။ အခြေခံ metrics (message count, active users, error count), error သတိပေးချက်, log rotation, uptime monitor စသည်တို့က ပြဿနာကို စောစောသိစေသည်။ Prometheus / Grafana ကဲ့သို့ tool များကို ကြီးလာလျှင် ထည့်နိုင်သည်။"
      },
      {
        "type": "list",
        "items": [
          "Counter / dict ဖြင့် event count မှတ်သည်",
          "Error ဖြစ်လျှင် admin ဆီ alert ပို့သည်",
          "logging.handlers.RotatingFileHandler — log rotate",
          "Uptime monitor / health check endpoint"
        ]
      },
      {
        "type": "h2",
        "text": "လက်တွေ့ လေ့ကျင့်ခန်း (Practice)"
      },
      {
        "type": "ol",
        "items": [
          "message count / error count metric ထည့်ပါ",
          "/stats command ဖြင့် admin က ကြည့်နိုင်အောင် လုပ်ပါ"
        ]
      },
      {
        "type": "h2",
        "text": "မေးလေ့ရှိသော မေးခွန်းများ (FAQ)"
      },
      {
        "type": "list",
        "items": [
          "Q: tool မသုံးဘဲ စောင့်ကြည့်နိုင်သလား? → A: ရသည် — log + /stats + error alert ဖြင့် စတင်ပါ",
          "Q: log ထဲမှာ ကိုယ်ရေးအချက်အလက် ပါနိုင်သလား? → A: ပါနိုင်သည် — user id / message content ကို လိုအပ်သလောက်သာ မှတ်ပါ"
        ]
      }
    ]
  }
];
