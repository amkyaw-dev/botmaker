/* ============================================================
   Service Worker registration + install prompt
   ============================================================ */
const PWA = {
  deferredPrompt: null,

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
  },

  showInstallButton() {
    if (document.getElementById('pwaInstallBtn')) return;
    const btn = document.createElement('button');
    btn.id = 'pwaInstallBtn';
    btn.className = 'pwa-install';
    btn.innerHTML = Icon.svg('download', 16) + '<span>Install App</span>';
    btn.addEventListener('click', () => this.install());
    document.body.appendChild(btn);
  },

  async install() {
    if (!this.deferredPrompt) return;
    this.deferredPrompt.prompt();
    await this.deferredPrompt.userChoice;
    this.deferredPrompt = null;
    document.getElementById('pwaInstallBtn')?.remove();
  },
};
