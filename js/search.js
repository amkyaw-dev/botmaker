/* ============================================================
   Search — filters the current list (bots or lessons)
   ============================================================ */
const Search = {
  query: '',

  init() {
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        document.getElementById('searchInput')?.focus();
      }
    });

    const input = document.getElementById('searchInput');
    if (input) {
      input.addEventListener('input', () => {
        this.query = input.value;
        this.apply();
      });
    }
  },

  filter(list) {
    const q = this.query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((l) =>
      (l.title || '').toLowerCase().includes(q) ||
      (l.desc || '').toLowerCase().includes(q) ||
      String(l.id) === q
    );
  },

  apply() {
    if (typeof Router === 'undefined') return;
    const path = Router.current().path;
    if (path === '/lessons' && typeof LessonsPage !== 'undefined') LessonsPage.refresh();
    else if (path === '/bots' && typeof BotsPage !== 'undefined') BotsPage.refresh();
  },
};
