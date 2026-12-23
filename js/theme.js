/* ============================================================
   Theme toggle — warm parchment (light) / soft charcoal (dark)
   ============================================================ */
const Theme = {
  KEY: 'amkyawdev:theme',

  init() {
    const saved = localStorage.getItem(this.KEY) || 'light';
    this.apply(saved);
    document.querySelectorAll('.theme-toggle').forEach((btn) => {
      btn.addEventListener('click', () => this.toggle());
    });
  },

  apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const iconName = theme === 'light' ? 'sun' : 'moon';
    document.querySelectorAll('.theme-toggle').forEach((btn) => {
      btn.innerHTML = Icon.svg(iconName, 18);
    });
  },

  toggle() {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'light' ? 'dark' : 'light';
    localStorage.setItem(this.KEY, next);
    this.apply(next);
  },
};
