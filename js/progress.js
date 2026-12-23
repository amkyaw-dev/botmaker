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

  /* Refresh sidebar progress bar + active nav states */
  syncUI() {
    const fill = document.getElementById('progressBarFill');
    const label = document.getElementById('progressLabel');
    const total = typeof LESSONS !== 'undefined' ? LESSONS.length : 30;
    const pct = this.percent(total);
    if (fill) fill.style.width = pct + '%';
    if (label) label.textContent = pct + '%';
    if (typeof Lessons !== 'undefined') Lessons.renderSidebarCategories();
  },
};
