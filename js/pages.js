/* ============================================================
   Page Renderers — Home, Bots, Bot, Lessons, Lesson, Category, Docs
   ============================================================ */

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function renderBlocks(blocks) {
  return blocks.map((b) => {
    switch (b.type) {
      case 'h2': return `<h2>${escapeHTML(b.text)}</h2>`;
      case 'h3': return `<h3>${escapeHTML(b.text)}</h3>`;
      case 'p': return `<p>${escapeHTML(b.text)}</p>`;
      case 'list': return `<ul>${b.items.map((i) => `<li>${escapeHTML(i)}</li>`).join('')}</ul>`;
      case 'ol': return `<ol>${b.items.map((i) => `<li>${escapeHTML(i)}</li>`).join('')}</ol>`;
      case 'objectives':
        return `<div class="callout goal">${Icon.svg('target', 18)}<div><strong>သင်ယူပြီးရင် ရနိုင်မည့်အချက်</strong><ul>${b.items.map((i) => `<li>${escapeHTML(i)}</li>`).join('')}</ul></div></div>`;
      case 'prereq':
        return `<div class="callout prereq">${Icon.svg('clipboard', 18)}<div><strong>လိုအပ်ချက် / ပြင်ဆင်မှု</strong><ul>${b.items.map((i) => `<li>${escapeHTML(i)}</li>`).join('')}</ul></div></div>`;
      case 'summary':
        return `<div class="callout summary">${Icon.svg('checkCircle', 18)}<div><strong>အနှစ်ချုပ်</strong><ul>${b.items.map((i) => `<li>${escapeHTML(i)}</li>`).join('')}</ul></div></div>`;
      case 'code':
        return `<pre class="code-block" data-lang="${escapeHTML(b.lang || 'text')}">${escapeHTML(b.code)}</pre>`;
      case 'tip':
        return `<div class="callout tip">${Icon.svg('info', 18)}<div><strong>မှတ်စု။</strong> ${escapeHTML(b.text)}</div></div>`;
      case 'warn':
        return `<div class="callout warn">${Icon.svg('alert', 18)}<div><strong>သတိပြုရန်။</strong> ${escapeHTML(b.text)}</div></div>`;
      default: return '';
    }
  }).join('');
}

/* ------------------------------------------------------------
   Lessons helper
   ------------------------------------------------------------ */
const Lessons = {
  byId(id) { const n = Number(id); return LESSONS.find((l) => l.id === n) || null; },
  prev(id) { const n = Number(id); return n > 1 ? LESSONS.find((l) => l.id === n - 1) : null; },
  next(id) { const n = Number(id); return n < LESSONS.length ? LESSONS.find((l) => l.id === n + 1) : null; },

  renderSidebarCategories() {
    const wrap = document.getElementById('sidebarCats');
    if (!wrap) return;
    wrap.innerHTML = CATEGORIES.map((c) => {
      const count = c.range[1] - c.range[0] + 1;
      const done = LESSONS.filter((l) => l.id >= c.range[0] && l.id <= c.range[1] && Progress.isDone(l.id)).length;
      return `<a class="bot-link" data-cat="${c.id}" href="#/category/${c.id}">
        <span class="ic-wrap">${Icon.svg(c.icon, 15)}</span>
        <span class="bl-title">${escapeHTML(c.name)}</span>
        <span style="margin-left:auto;font-family:var(--font-mono);font-size:11px;color:var(--text-secondary)">${done}/${count}</span>
      </a>`;
    }).join('');
  },
};

/* ------------------------------------------------------------
   Bots helper
   ------------------------------------------------------------ */
const Bots = {
  byId(id) { const n = Number(id); return BOTS.find((b) => b.id === n) || null; },
  prev(id) { const n = Number(id); return n > 1 ? BOTS.find((b) => b.id === n - 1) : null; },
  next(id) { const n = Number(id); return n < BOTS.length ? BOTS.find((b) => b.id === n + 1) : null; },

  /* Sidebar menu: 1-20 bots + 21 Lessons */
  renderSidebar() {
    const wrap = document.getElementById('sidebarBots');
    if (!wrap) return;
    const botLinks = BOTS.map((b) =>
      `<a class="bot-link" href="#/bot/${b.id}">
        <span class="num">${b.id}.</span>
        <span class="ic-wrap">${Icon.svg(b.icon, 15)}</span>
        <span class="bl-title">${escapeHTML(b.title)}</span>
      </a>`).join('');
    const lessonsLink = `<a class="bot-link bot-lessons-link" href="#/lessons">
        <span class="num">${BOTS.length + 1}.</span>
        <span class="ic-wrap">${Icon.svg('book', 15)}</span>
        <span class="bl-title">Lessons (1 to 30)</span>
      </a>`;
    wrap.innerHTML = botLinks + lessonsLink;
  },
};

/* ------------------------------------------------------------
   Cards
   ------------------------------------------------------------ */
function botCard(b) {
  return `<article class="card">
    <a class="card-link" href="#/bot/${b.id}">
      <div class="card-top">
        <span class="card-icon">${Icon.svg(b.icon, 22)}</span>
        <span class="card-done">How-to ${b.id}</span>
      </div>
      <h3>${escapeHTML(b.title)}</h3>
      <p>${escapeHTML(b.desc)}</p>
      <div class="card-meta">
        <span>${Icon.svg('clock', 14)} ${b.duration} min</span>
        <span>${escapeHTML(b.level)}</span>
      </div>
    </a>
  </article>`;
}

function lessonCard(l) {
  const done = Progress.isDone(l.id);
  const cat = getCategoryForLesson(l.id);
  const catIcon = cat ? cat.icon : 'book';
  return `<article class="card">
    <a class="card-link" href="#/lesson/${l.id}">
      <div class="card-top">
        <span class="card-icon">${Icon.svg(catIcon, 22)}</span>
        <span class="card-done ${done ? 'is-done' : ''}">${done ? 'Done' : 'Lesson ' + l.id}</span>
      </div>
      <h3>#${l.id} · ${escapeHTML(l.title)}</h3>
      <p>${escapeHTML(l.desc)}</p>
      <div class="card-meta">
        <span>${escapeHTML(cat ? cat.name : '')}</span>
        <span>${Icon.svg('clock', 14)} ${l.duration} min</span>
      </div>
    </a>
  </article>`;
}

/* ------------------------------------------------------------
   Home
   ------------------------------------------------------------ */
const HomePage = {
  render() {
    const total = LESSONS.length;
    const done = Progress.count();
    const pct = Progress.percent(total);
    return `
    <section class="hero">
      <span class="hero-badge">${Icon.svg('sparkles', 14)} Bot လုပ်နည်း ${BOTS.length} + သင်ခန်းစာ ${LESSONS.length}</span>
      <h1>Telegram Bot ကို <span class="grad">Python</span> နဲ့ တည်ဆောက်ကြမယ်</h1>
      <p class="lead">YouTube Downloader ကနေ AI Chat Bot အထိ — Bot လုပ်နည်း ${BOTS.length} မျိုး၊ ပြီးတော့ အခြေခံကနေ deploy အထိ သင်ခန်းစာ 30 ခု။</p>
      <div class="hero-actions">
        <a class="btn" href="#/bots">${Icon.svg('bot', 16)} Bot လုပ်နည်းများ</a>
        <a class="btn ghost" href="#/lessons">${Icon.svg('book', 16)} Lessons (1 to 30)</a>
      </div>
    </section>

    <div class="section-head"><h2>Bot လုပ်နည်းများ (${BOTS.length})</h2>
      <a class="more" href="#/bots">အားလုံးကြည့်ရန် ${Icon.svg('arrowRight', 14)}</a></div>
    <div class="grid">${BOTS.slice(0, 6).map(botCard).join('')}</div>

    <div class="section-head"><h2>${BOTS.length + 1}. Lessons (1 to ${LESSONS.length})</h2>
      <a class="more" href="#/lessons">အားလုံးကြည့်ရန် ${Icon.svg('arrowRight', 14)}</a></div>
    <div class="cat-chips">
      ${CATEGORIES.map((c) => {
        const cdone = LESSONS.filter((l) => l.id >= c.range[0] && l.id <= c.range[1] && Progress.isDone(l.id)).length;
        return `<a class="chip" href="#/category/${c.id}">${Icon.svg(c.icon, 16)} ${escapeHTML(c.name)}
          <span class="chip-count">${cdone}/${c.range[1] - c.range[0] + 1}</span></a>`;
      }).join('')}
    </div>
    <p class="muted" style="margin:18px 0 6px;">သင်ခန်းစာ <strong>${done}</strong> / ${total} ပြီးစီး — <strong>${pct}%</strong></p>
    <div class="grid">${LESSONS.slice(0, 3).map(lessonCard).join('')}</div>
    `;
  },
};

/* ------------------------------------------------------------
   Bots list (searchable)
   ------------------------------------------------------------ */
const BotsPage = {
  render() {
    const list = Search.filter(BOTS);
    return `
    <div class="lesson-breadcrumb"><a href="#/">ပင်မ</a> ${Icon.svg('chevronRight', 13)} Bot လုပ်နည်းများ</div>
    <div class="section-head" style="margin-top:0;"><h1 style="font-size:30px;">Bot လုပ်နည်းများ (${BOTS.length})</h1></div>
    <div class="search-box"><span class="search-ic">${Icon.svg('search', 18)}</span>
      <input id="pageSearch" type="search" placeholder="Bot လုပ်နည်း ရှာရန်…" value="${escapeHTML(Search.query)}" /></div>
    <div class="grid" id="botGrid">${list.length ? list.map(botCard).join('') : emptyResult()}</div>
    <p class="muted" id="listCount" style="margin-top:16px;">စုစုပေါင်း ${list.length} ခု</p>
    `;
  },

  refresh() {
    const grid = document.getElementById('botGrid');
    if (!grid) return;
    const list = Search.filter(BOTS);
    grid.innerHTML = list.length ? list.map(botCard).join('') : emptyResult();
    const c = document.getElementById('listCount');
    if (c) c.textContent = 'စုစုပေါင်း ' + list.length + ' ခု';
  },

  bindAfter() {
    const el = document.getElementById('pageSearch');
    if (el) el.addEventListener('input', () => { Search.query = el.value; this.refresh(); });
  },
};

/* ------------------------------------------------------------
   Bot detail
   ------------------------------------------------------------ */
const BotPage = {
  render(params) {
    const bot = Bots.byId(params.id);
    if (!bot) return notFound();
    const prev = Bots.prev(bot.id);
    const next = Bots.next(bot.id);

    const navHtml = `
      <div class="lesson-nav">
        ${prev ? `<a class="nav-pill" href="#/bot/${prev.id}"><div class="np-label">${Icon.svg('arrowLeft', 13)} ရှေ့</div><div class="np-title">${prev.id}. ${escapeHTML(prev.title)}</div></a>` : '<span></span>'}
        ${next ? `<a class="nav-pill next" href="#/bot/${next.id}"><div class="np-label">နောက် ${Icon.svg('arrowRight', 13)}</div><div class="np-title">${next.id}. ${escapeHTML(next.title)}</div></a>` : '<span></span>'}
      </div>`;

    return `
    <div class="lesson-header">
      <div class="lesson-breadcrumb">
        <a href="#/">ပင်မ</a> ${Icon.svg('chevronRight', 13)}
        <a href="#/bots">Bot လုပ်နည်းများ</a> ${Icon.svg('chevronRight', 13)}
        <span>${bot.id}</span>
      </div>

      <section class="lesson-hero">
        <div class="lesson-top">
          <span class="tag accent">${Icon.svg(bot.icon, 14)} Bot လုပ်နည်း ${bot.id}</span>
          <span class="tag">${Icon.svg('clock', 13)} ${bot.duration} min</span>
          <span class="tag">${escapeHTML(bot.level)}</span>
        </div>
        <h1>${escapeHTML(bot.title)}</h1>
        <p class="desc">${escapeHTML(bot.desc)}</p>
        <div class="lesson-meta">
          <span>${Icon.svg('bot', 15)} Bot လုပ်နည်း ${bot.id} / ${BOTS.length}</span>
        </div>
      </section>

      <div class="lesson-body">
        ${renderBlocks(bot.blocks)}
      </div>

      <div class="callout tip" style="margin-top:28px;">
        ${Icon.svg('book', 18)}
        <div>ဒီ Bot ကို ဆက်လေ့လာချင်ရင် <a href="#/lessons">Lessons (1 to 30)</a> မှာ အခြေခံကို လေ့လာနိုင်ပါတယ်။</div>
      </div>

      ${navHtml}
    </div>
    `;
  },
};

/* ------------------------------------------------------------
   Lessons list (searchable)
   ------------------------------------------------------------ */
const LessonsPage = {
  render() {
    const list = Search.filter(LESSONS);
    return `
    <div class="lesson-breadcrumb"><a href="#/">ပင်မ</a> ${Icon.svg('chevronRight', 13)} Lessons (1 to 30)</div>
    <div class="section-head" style="margin-top:0;"><h1 style="font-size:30px;">${BOTS.length + 1}. Lessons (1 to ${LESSONS.length})</h1></div>
    <div class="search-box"><span class="search-ic">${Icon.svg('search', 18)}</span>
      <input id="pageSearch" type="search" placeholder="သင်ခန်းစာ ရှာရန်…" value="${escapeHTML(Search.query)}" /></div>
    <div class="cat-chips" style="margin-bottom:22px;">
      ${CATEGORIES.map((c) => `<a class="chip" href="#/category/${c.id}">${Icon.svg(c.icon, 16)} ${escapeHTML(c.name)}</a>`).join('')}
    </div>
    <div class="grid" id="lessonGrid">${list.length ? list.map(lessonCard).join('') : emptyResult()}</div>
    <p class="muted" id="listCount" style="margin-top:16px;">စုစုပေါင်း ${list.length} ခု</p>
    `;
  },

  refresh() {
    const grid = document.getElementById('lessonGrid');
    if (!grid) return;
    const list = Search.filter(LESSONS);
    grid.innerHTML = list.length ? list.map(lessonCard).join('') : emptyResult();
    const c = document.getElementById('listCount');
    if (c) c.textContent = 'စုစုပေါင်း ' + list.length + ' ခု';
  },

  bindAfter() {
    const el = document.getElementById('pageSearch');
    if (el) el.addEventListener('input', () => { Search.query = el.value; this.refresh(); });
  },
};

/* ------------------------------------------------------------
   Category
   ------------------------------------------------------------ */
const CategoryPage = {
  render(params) {
    const cat = getCategoryById(params.id);
    if (!cat) return notFound();
    const items = LESSONS.filter((l) => l.id >= cat.range[0] && l.id <= cat.range[1]);
    return `
    <div class="lesson-breadcrumb"><a href="#/">ပင်မ</a> ${Icon.svg('chevronRight', 13)}
      <a href="#/lessons">Lessons</a> ${Icon.svg('chevronRight', 13)} ${escapeHTML(cat.name)}</div>
    <section class="lesson-hero">
      <div class="lesson-top"><span class="tag accent">${Icon.svg(cat.icon, 14)} Category</span></div>
      <h1>${escapeHTML(cat.name)}</h1>
      <p class="desc">Lesson ${cat.range[0]} – ${cat.range[1]} · ${items.length} ခု ပါဝင်ပါတယ်။</p>
    </section>
    <div class="grid">${items.map(lessonCard).join('')}</div>
    `;
  },
};

/* ------------------------------------------------------------
   Lesson detail
   ------------------------------------------------------------ */
const LessonPage = {
  render(params) {
    const lesson = Lessons.byId(params.id);
    if (!lesson) return notFound();
    const cat = getCategoryForLesson(lesson.id);
    const prev = Lessons.prev(lesson.id);
    const next = Lessons.next(lesson.id);
    const done = Progress.isDone(lesson.id);

    const navHtml = `
      <div class="lesson-nav">
        ${prev ? `<a class="nav-pill" href="#/lesson/${prev.id}"><div class="np-label">${Icon.svg('arrowLeft', 13)} ရှေ့သင်ခန်းစာ</div><div class="np-title">#${prev.id} ${escapeHTML(prev.title)}</div></a>` : '<span></span>'}
        ${next ? `<a class="nav-pill next" href="#/lesson/${next.id}"><div class="np-label">နောက်သင်ခန်းစာ ${Icon.svg('arrowRight', 13)}</div><div class="np-title">#${next.id} ${escapeHTML(next.title)}</div></a>` : '<span></span>'}
      </div>`;

    return `
    <div class="lesson-header">
      <div class="lesson-breadcrumb">
        <a href="#/">ပင်မ</a> ${Icon.svg('chevronRight', 13)}
        <a href="#/lessons">Lessons</a> ${Icon.svg('chevronRight', 13)}
        ${cat ? `<a href="#/category/${cat.id}">${escapeHTML(cat.name)}</a> ${Icon.svg('chevronRight', 13)}` : ''}
        <span>#${lesson.id}</span>
      </div>

      <section class="lesson-hero">
        <div class="lesson-top">
          <span class="tag accent">${Icon.svg(cat ? cat.icon : 'book', 14)} ${escapeHTML(cat ? cat.name : 'Lesson')}</span>
          <span class="tag">${Icon.svg('clock', 13)} ${lesson.duration} min</span>
          ${done ? `<span class="tag accent">${Icon.svg('check', 13)} Done</span>` : ''}
        </div>
        <h1>#${lesson.id} · ${escapeHTML(lesson.title)}</h1>
        <p class="desc">${escapeHTML(lesson.desc)}</p>
        <div class="lesson-meta">
          <span>${Icon.svg('book', 15)} Lesson ${lesson.id} / ${LESSONS.length}</span>
          <span>${Icon.svg('folder', 15)} ${escapeHTML(cat ? cat.name : 'General')}</span>
        </div>
      </section>

      <button class="done-toggle ${done ? 'done' : ''}" data-lesson="${lesson.id}" id="doneToggle">
        ${Icon.svg('check', 16)} ${done ? 'ပြီးပြီလို့ ဖျက်မည်' : 'ဖတ်ပြီးပြီလို့ မှတ်မည်'}
      </button>

      <div class="lesson-body">
        ${renderBlocks(lesson.blocks)}
      </div>

      ${navHtml}
    </div>
    `;
  },

  bindAfter() {
    const btn = document.getElementById('doneToggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.lesson);
        Progress.toggle(id);
        const nowDone = Progress.isDone(id);
        btn.classList.toggle('done', nowDone);
        btn.innerHTML = Icon.svg('check', 16) + ' ' + (nowDone ? 'ပြီးပြီလို့ ဖျက်မည်' : 'ဖတ်ပြီးပြီလို့ မှတ်မည်');
      });
    }
  },
};

/* ------------------------------------------------------------
   Docs
   ------------------------------------------------------------ */
const DocsPage = {
  render(params) {
    const slug = params.slug || 'about';
    const current = DOCS.find((d) => d.slug === slug) || DOCS[0];
    return `
    <div class="docs-grid">
      <aside class="docs-toc">
        <h4>Docs</h4>
        ${DOCS.map((d) =>
          `<a href="#/docs/${d.slug}" class="${d.slug === current.slug ? 'active' : ''}">
            ${Icon.svg(d.slug === 'about' ? 'info' : d.slug === 'getting-started' ? 'rocket' : 'file', 15)}
            ${escapeHTML(d.title)}</a>`
        ).join('')}
      </aside>
      <article class="docs-body">
        <h1>${escapeHTML(current.title)}</h1>
        <p class="text-dim" style="margin-bottom:18px;">${escapeHTML(current.desc)}</p>
        ${renderBlocks(current.blocks)}
      </article>
    </div>
    `;
  },
};

/* ------------------------------------------------------------
   Helpers
   ------------------------------------------------------------ */
function emptyResult() {
  return `<p class="search-empty">ရှာဖွေမှုနဲ့ ကိုက်ညီတာ မတွေ့ပါ။</p>`;
}

function notFound() {
  return `<div class="not-found"><h1>404</h1><p>စာမျက်နှာ မတွေ့ပါ 🧐</p>
    <a class="btn" href="#/">ပင်မစာမျက်နှာသို့ ပြန်သွားမည်</a></div>`;
}

/* ------------------------------------------------------------
   Register routes
   ------------------------------------------------------------ */
function registerRoutes() {
  Router.register('/', HomePage.render);
  Router.register('/bots', BotsPage.render);
  Router.register('/bot/:id', BotPage.render);
  Router.register('/lessons', LessonsPage.render);
  Router.register('/category/:id', CategoryPage.render);
  Router.register('/lesson/:id', LessonPage.render);
  Router.register('/docs', DocsPage.render);
  Router.register('/docs/:slug', DocsPage.render);
}

/* Update active states after every render */
function setActiveNav() {
  const { path } = Router.current();

  let activeNav = '';
  if (path === '/lessons' || path.startsWith('/category')) activeNav = '/lessons';
  else if (path === '/bots') activeNav = '/bots';
  else if (path === '/docs' || path.startsWith('/docs/')) activeNav = '/docs';
  else if (path === '/') activeNav = '/';

  document.querySelectorAll('.nav-item, .mb-item').forEach((el) => {
    const isActive = el.dataset.route === activeNav && !!activeNav;
    const was = el.classList.contains('active');
    el.classList.toggle('active', isActive);
    if (isActive && !was && el.classList.contains('mb-item')) {
      el.classList.remove('wave');
      void el.offsetWidth;          // restart animation
      el.classList.add('wave');
      setTimeout(() => el.classList.remove('wave'), 700);
    }
  });

  document.querySelectorAll('.bot-link').forEach((el) => {
    const href = el.getAttribute('href');
    if (href && href.startsWith('#/') && !el.dataset.cat) {
      el.classList.toggle('active', href === '#' + path);
    }
  });

  document.querySelectorAll('.sidebar-cats .bot-link').forEach((el) => {
    el.classList.toggle('active', path === '/category/' + el.dataset.cat);
  });
}
