/* ============================================================
   AmkyawDev Bot Documentary — Bootstrap
   ============================================================ */
window.addEventListener('DOMContentLoaded', () => {
  Icon.mount();          // fill static [data-icon] placeholders

  // Desktop preview: ?mobile=1 forces the mobile wave nav to show
  if (new URLSearchParams(location.search).get('mobile') === '1') {
    document.body.classList.add('preview-mobile');
  }
  Theme.init();          // also sets theme-toggle SVG icons
  Drawer.init();
  Search.init();
  PWA.init();
  Bots.renderSidebar();  // menu: 1-20 bots + 21 Lessons

  registerRoutes();

  const routeBinds = () => {
    const { path } = Router.current();
    if (path === '/lessons') LessonsPage.bindAfter();
    else if (path === '/bots') BotsPage.bindAfter();
    else if (/^\/lesson\//.test(path)) LessonPage.bindAfter();
  };

  // Wrap Router._render to sync nav, binds and icons after every render
  const origRender = Router._render.bind(Router);
  Router._render = (params, fn) => {
    origRender(params, fn);
    setActiveNav();
    routeBinds();
    Icon.mount(document.getElementById('app'));
  };

  window.addEventListener('progress:change', () => Progress.syncUI());

  Router.init();
  Lessons.renderSidebarCategories();

  // Nav clicks (delegated — covers sidebar, bottom nav, logo)
  document.body.addEventListener('click', (e) => {
    const el = e.target.closest('[data-route]');
    if (el) {
      e.preventDefault();
      Router.go(el.dataset.route);
      Drawer.close();
    }
  });
});
