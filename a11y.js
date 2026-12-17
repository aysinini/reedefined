// Keyboard access for click-only elements.
//
// Much of the site uses <span>/<div onclick="…"> for links and buttons.
// Those can't be reached with Tab or activated with Enter, so a visible
// focus ring alone wouldn't help keyboard users. This makes every such
// element focusable (tabindex="0"), gives it a role (link if it navigates,
// button otherwise) and lets Enter/Space trigger it. It also covers cards
// rendered later from Supabase data via a MutationObserver.
(function () {
  var NATIVE = 'a[href],button,input,select,textarea,summary,iframe,[contenteditable="true"]';

  function enhance(root) {
    if (!root || !root.querySelectorAll) return;
    var els = root.querySelectorAll('[onclick]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.matches(NATIVE) || el.hasAttribute('tabindex')) continue;
      el.setAttribute('tabindex', '0');
      if (!el.hasAttribute('role')) {
        var js = el.getAttribute('onclick') || '';
        el.setAttribute('role', /location\.(href|assign|replace)|window\.open/.test(js) ? 'link' : 'button');
      }
    }
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var el = e.target;
    if (!el || !el.getAttribute || !el.hasAttribute('onclick') || el.matches(NATIVE)) return;
    if (e.key === ' ' && el.getAttribute('role') === 'link') return; // Space scrolls on links
    e.preventDefault();
    el.click();
  });

  function start() {
    enhance(document);
    var pending = false;
    new MutationObserver(function () {
      if (pending) return;
      pending = true;
      requestAnimationFrame(function () { pending = false; enhance(document); });
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
