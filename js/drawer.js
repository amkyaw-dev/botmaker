/* ============================================================
   Mobile Drawer (open/close + swipe)
   ============================================================ */
const Drawer = {
  els: {},

  init() {
    this.els = {
      drawer:   document.getElementById('sidebar'),
      overlay:  document.getElementById('drawerOverlay'),
      openBtn:  document.getElementById('menuToggle'),
      closeBtn: document.getElementById('drawerClose'),
    };
    const { drawer, overlay, openBtn, closeBtn } = this.els;
    if (!drawer) return;

    openBtn?.addEventListener('click', () => this.open());
    closeBtn?.addEventListener('click', () => this.close());
    overlay?.addEventListener('click', () => this.close());

    // Swipe-left to close
    let sx = 0;
    drawer.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    drawer.addEventListener('touchend', (e) => {
      if (e.changedTouches[0].clientX - sx < -60) this.close();
    }, { passive: true });
  },

  open() {
    this.els.drawer?.classList.add('open');
    this.els.overlay?.classList.add('open');
  },

  close() {
    this.els.drawer?.classList.remove('open');
    this.els.overlay?.classList.remove('open');
  },
};
