(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#site-nav');
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
  if (!header || !toggle || !nav) return;
  const smallScreen = window.matchMedia('(max-width: 690px)');
  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  };
  const syncMenu = () => {
    header.classList.toggle('js-nav', smallScreen.matches);
    toggle.hidden = !smallScreen.matches;
    closeMenu();
  };
  syncMenu();
  smallScreen.addEventListener('change', syncMenu);
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });
})();
