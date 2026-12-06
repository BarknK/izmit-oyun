(function () {
  'use strict';
  const select = document.getElementById('catalog-sort');
  const grid = document.querySelector('.catalog-grid');
  if (!select || !grid) return;
  const cards = Array.from(grid.children);
  const status = document.querySelector('.catalog-sort-status');
  function sortCards() {
    const [field, direction] = select.value.split('-');
    const ordered = cards.slice();
    if (field === 'levels' || field === 'sales') {
      ordered.sort((a,b) => (Number(a.dataset[field]) - Number(b.dataset[field])) * (direction === 'desc' ? -1 : 1) || Number(a.dataset.game) - Number(b.dataset.game));
    }
    ordered.forEach(card => grid.appendChild(card));
    if (status) status.textContent = select.options[select.selectedIndex].text + ': ' + cards.length + ' oyun.';
  }
  select.addEventListener('change', sortCards);
  sortCards();
})();
