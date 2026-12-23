/* ============================================================
   Hash Router — route matching + rendering
   ============================================================ */
const Router = {
  routes: [],

  register(pattern, fn) {
    const keys = [];
    const source = pattern.split('/').filter(Boolean).map((seg) => {
      if (seg.startsWith(':')) { keys.push(seg.slice(1)); return '([^/]+)'; }
      return seg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }).join('/');
    this.routes.push({ regex: new RegExp('^' + source + '$'), keys, fn });
  },

  current() {
    const raw = (location.hash || '#/').replace(/^#/, '') || '/';
    let path = (raw.startsWith('/') ? raw : '/' + raw).replace(/\/+/g, '/');
    if (path.length > 1) path = path.replace(/\/+$/, '');
    // Routes are matched without the leading slash (root matches empty string)
    const matchPath = path === '/' ? '' : path.slice(1);
    for (const r of this.routes) {
      const m = r.regex.exec(matchPath);
      if (m) {
        const params = {};
        r.keys.forEach((k, i) => { params[k] = decodeURIComponent(m[i + 1]); });
        return { fn: r.fn, params, path };
      }
    }
    return { fn: null, params: {}, path };
  },

  init() {
    window.addEventListener('hashchange', () => this.dispatch());
    this.dispatch();
  },

  go(path) {
    const target = '#' + path;
    if (location.hash === target) { this.dispatch(); }
    else { location.hash = path; }
  },

  dispatch() {
    const { fn, params } = this.current();
    this._render(params, fn);
  },

  _render(params, fn) {
    const app = document.getElementById('app');
    if (!fn) {
      app.innerHTML =
        '<div class="not-found"><h1>404</h1><p>စာမျက်နှာ မတွေ့ပါ 🧐</p>' +
        '<a class="btn" href="#/">ပင်မစာမျက်နှာသို့ ပြန်သွားမည်</a></div>';
    } else {
      app.innerHTML = fn(params);
    }
    if (typeof Progress !== 'undefined') Progress.syncUI();
    if (typeof CopyCode !== 'undefined') setTimeout(() => CopyCode.inject(app), 80);
    window.scrollTo(0, 0);
  },
};
