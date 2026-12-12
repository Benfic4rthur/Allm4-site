(() => {
  const root = document.documentElement;
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.getElementById('navigation');
  const locale = () => root.lang.split('-')[0];
  const labels = {pt:['Abrir menu','Fechar menu'],en:['Open menu','Close menu'],es:['Abrir menú','Cerrar menú']};
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', (labels[locale()] || labels.pt)[Number(open)]);
    navigation.classList.toggle('open',open);
  }
  menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      toggleMenu(false);
      menu.focus();
    }
  });
  window.addEventListener('allm4:language', () => toggleMenu(false));
  matchMedia('(min-width: 861px)').addEventListener('change', () => toggleMenu(false));
  const header = document.querySelector('.site-header');
  header.addEventListener('focusout', e => { if (!header.contains(e.relatedTarget)) toggleMenu(false); });
  const controls = document.querySelectorAll('[data-view]');
  const items = document.querySelector('.catalog-items');
  const viewKey = 'allm4.horizonte.catalog';
  const changeView = view => {
    items.classList.toggle('compact', view === 'list');
    for (const button of controls) button.setAttribute('aria-pressed', String(button.dataset.view === view));
  };
  for (const button of controls) {
    button.addEventListener('click', () => {
      changeView(button.dataset.view);
      try { localStorage.setItem(viewKey, button.dataset.view); } catch {}
    });
  }
  try { if (localStorage.getItem(viewKey) === 'list') changeView('list'); } catch {}

  // Neighboring icons lift slightly, like the Mac Dock. Hit areas stay in place.
  const dock = document.querySelector('.app-shelf');
  const links = [...dock.querySelectorAll('a')];
  const effects = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  function reset() { for(const link of links) link.style.removeProperty('--lift'); }
  dock.addEventListener('pointermove', e => {
    if (!effects.matches) return;
    const centers = links.map(link => { const box=link.getBoundingClientRect(); return box.left+box.width/2; });
    links.forEach((link,i) => {
      const distance = Math.min(1, Math.abs(e.clientX-centers[i]) / (links[i].clientWidth*1.85));
      link.style.setProperty('--lift', ((1+Math.cos(Math.PI*distance))/2).toFixed(3));
    });
  });
  dock.addEventListener('pointerleave',reset);
  effects.addEventListener('change',reset);
})();
