// Adım 4: mobil menü ve erişilebilir açılır menüler.
(function () {
  const nav = document.getElementById('site-navigation');
  const toggle = document.querySelector('.site-menu-toggle');
  if (!nav || !toggle) return;
  const dropdowns = Array.from(nav.querySelectorAll('details'));
  function closeDropdowns(except) { dropdowns.forEach(d => { if (d !== except) d.open = false; }); }
  function closeMenu() { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); closeDropdowns(); }
  toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') === 'true'; if (open) closeMenu(); else { nav.classList.add('is-open'); toggle.setAttribute('aria-expanded','true'); } });
  dropdowns.forEach(d => d.addEventListener('toggle', () => { if (d.open) closeDropdowns(d); }));
  document.addEventListener('click', e => { if (!e.target.closest('.site-header-bar')) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { const active = dropdowns.find(d => d.open); if (active) { active.open = false; active.querySelector('summary').focus(); } else if (toggle.getAttribute('aria-expanded') === 'true') { closeMenu(); toggle.focus(); } } });
})();
