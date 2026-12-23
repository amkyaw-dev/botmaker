/* ============================================================
   Service Worker registration + draggable install FAB
   ============================================================ */
const PWA = {
  deferredPrompt: null,
  fab: null,
  labelOpen: false,
  dragging: false,
  moved: false,
  pos: null,
  POS_KEY: 'amkyawdev:fab-pos',

  init() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
      this.showInstallButton();
    });

    window.addEventListener('resize', () => this.clampPosition());
  },

  showInstallButton() {
    if (document.getElementById('pwaInstallFab')) return;

    const fab = document.createElement('div');
    fab.id = 'pwaInstallFab';
    fab.className = 'pwa-fab label-left';
    fab.innerHTML = `
      <button class="pwa-fab__label" id="pwaInstallLabel" type="button">Install App?</button>
      <button class="pwa-fab__btn" id="pwaInstallBtn" type="button"
        aria-label="Install App" aria-expanded="false" title="Install App">
        ${Icon.svg('download', 20)}
      </button>`;
    document.body.appendChild(fab);
    this.fab = fab;

    const btn = fab.querySelector('#pwaInstallBtn');
    const label = fab.querySelector('#pwaInstallLabel');

    const saved = this.readPos();
    if (saved) this.setPosition(saved.x, saved.y);
    this.updateLabelSide();

    btn.addEventListener('click', () => {
      if (this.moved) { this.moved = false; return; }
      this.toggleLabel();
    });

    label.addEventListener('click', () => this.install());

    this.bindDrag(fab, btn);
  },

  toggleLabel(force) {
    if (!this.fab) return;
    this.labelOpen = force === undefined ? !this.labelOpen : force;
    this.fab.classList.toggle('open', this.labelOpen);
    const btn = this.fab.querySelector('#pwaInstallBtn');
    btn.setAttribute('aria-expanded', String(this.labelOpen));
    this.updateLabelSide();
  },

  updateLabelSide() {
    if (!this.fab) return;
    const r = this.fab.getBoundingClientRect();
    const onLeftHalf = r.left + r.width / 2 > window.innerWidth / 2;
    this.fab.classList.toggle('label-left', onLeftHalf);
    this.fab.classList.toggle('label-right', !onLeftHalf);
  },

  readPos() {
    try { return JSON.parse(localStorage.getItem(this.POS_KEY) || 'null'); } catch { return null; }
  },

  setPosition(x, y) {
    if (!this.fab) return;
    const w = this.fab.offsetWidth || 48;
    const h = this.fab.offsetHeight || 48;
    x = Math.max(8, Math.min(window.innerWidth - w - 8, x));
    y = Math.max(8, Math.min(window.innerHeight - h - 8, y));
    this.fab.style.left = x + 'px';
    this.fab.style.top = y + 'px';
    this.fab.style.right = 'auto';
    this.fab.style.bottom = 'auto';
    this.pos = { x, y };
    this.updateLabelSide();
  },

  clampPosition() {
    if (this.pos) this.setPosition(this.pos.x, this.pos.y);
    else this.updateLabelSide();
  },

  bindDrag(fab, handle) {
    let startX = 0, startY = 0, originX = 0, originY = 0, pid = null;

    handle.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      pid = e.pointerId;
      this.moved = false;
      this.dragging = true;
      const r = fab.getBoundingClientRect();
      originX = r.left;
      originY = r.top;
      startX = e.clientX;
      startY = e.clientY;
      fab.classList.add('is-dragging');
      handle.setPointerCapture?.(pid);
    });

    handle.addEventListener('pointermove', (e) => {
      if (!this.dragging || e.pointerId !== pid) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!this.moved && Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
      this.moved = true;
      e.preventDefault();
      this.setPosition(originX + dx, originY + dy);
    });

    const end = (e) => {
      if (!this.dragging) return;
      this.dragging = false;
      fab.classList.remove('is-dragging');
      handle.releasePointerCapture?.(pid);
      if (this.moved) {
        localStorage.setItem(this.POS_KEY, JSON.stringify(this.pos));
        this.toggleLabel(false);
        window.setTimeout(() => { this.moved = false; }, 60);
      }
    };
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  },

  async install() {
    if (!this.deferredPrompt) return;
    this.deferredPrompt.prompt();
    await this.deferredPrompt.userChoice;
    this.deferredPrompt = null;
    this.fab?.remove();
    this.fab = null;
  },
};
