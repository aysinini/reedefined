// Standalone public issue. Keep ordinary fragment links usable without JavaScript.
(() => {
  const pages = Array.from(document.querySelectorAll('[data-page]'));
  const menu = document.getElementById('day-menu');
  const previous = document.getElementById('day-prev');
  const next = document.getElementById('day-next');
  const contents = document.getElementById('day-index');
  const position = document.getElementById('day-position');
  let current = -1;
  function show(focus) {
    const index = Math.max(0, pages.findIndex(page => page.id === location.hash.slice(1)));
    if (index === current) return;
    current = index;
    pages.forEach((page, n) => { page.hidden = n !== index; });
    menu.hidden = index < 2;
    if (!menu.hidden) {
      previous.href = '#' + pages[index - 1].id;
      next.hidden = index === pages.length - 1;
      if (!next.hidden) next.href = '#' + pages[index + 1].id;
      position.textContent = String(index - 1).padStart(2, '0') + ' / ' + String(pages.length - 2).padStart(2, '0');
    }
    if (focus) pages[index].querySelector('[tabindex="-1"]').focus({preventScroll:true});
    window.scrollTo(0, 0);
  }
  function turn(delta) {
    const destination = pages[current + delta];
    if (destination) location.hash = destination.id;
  }
  window.addEventListener('hashchange', () => show(true));
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      turn(event.key === 'ArrowRight' ? 1 : -1);
    } else if (event.key === 'Escape' && current > 1) contents.click();
  });
  let origin;
  const book = document.querySelector('.day-wrap');
  book.addEventListener('touchstart', event => {
    origin = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  book.addEventListener('touchcancel', () => { origin = null; });
  book.addEventListener('touchend', event => {
    if (!origin || event.touches.length || window.visualViewport?.scale > 1) return;
    const dx = event.changedTouches[0].clientX - origin.clientX;
    const dy = event.changedTouches[0].clientY - origin.clientY;
    origin = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2 && !window.getSelection()?.toString()) turn(dx < 0 ? 1 : -1);
  }, {passive:true});
  show(false);
})();
