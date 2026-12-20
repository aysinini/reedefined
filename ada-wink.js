// A single ink shape inside the right-hand lens, in the coordinates of Ada's
// original 384px portrait. No background loop, storage, or chat dependency.
(() => {
  if (!window.matchMedia || !window.requestAnimationFrame) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const open = [181.5,177, 182.3,171,186.5,166,190,167.3, 193.8,168.4,194.2,174.6,193,179.6,
    191.8,185.6,188.4,190.2,185,189.3, 181.4,188.4,180.7,182.5,181.5,177];
  const half = [179.5,181.5, 180.5,177.5,184.4,173,188.4,173, 192,173,194.8,175.2,196.5,177,
    193,176.8,192.4,184,186,184.3, 181,184.6,182.5,179.6,179.5,181.5];
  const closed = [171,184.5, 173,177.5,179.5,171,187.5,170.8, 193,170.3,199,173.8,204,177.8,
    198,176.8,193,176.5,187.7,177, 181.5,177.6,176.2,180.9,171,184.5];
  function eyelid(ms) {
    // Faster closing stroke, hold the smile for a beat, ease back open.
    const u = Math.max(0, Math.min(ms/140, 1, (540-ms)/220));
    const t = u*u*(3-2*u);
    const [a,b,f] = t < .5 ? [open,half,2*t] : [half,closed,2*t-1];
    const points = a.map((n,i) => (n + (b[i]-n)*f).toFixed(2));
    return 'M'+points.slice(0,2).join(' ')+' C'+points.slice(2).join(' ')+' Z';
  }

  for (const portrait of document.querySelectorAll('[data-ada-wink]')) {
    const photo = portrait.querySelector('img');
    let timer, frame, observer, last = -Infinity;
    function wink() {
      clearTimeout(timer);
      if (reduced.matches || document.hidden || !photo.naturalWidth ||
          !portrait.getClientRects().length || performance.now()-last < 3200) return;
      observer?.disconnect();
      last = performance.now();
      const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 384 384');
      svg.setAttribute('aria-hidden','true');
      svg.innerHTML = '<ellipse cx="187.5" cy="178.3" rx="13" ry="16.5" transform="rotate(13 187.5 178.3)" fill="#ffbd8f"></ellipse><path fill="#080507"></path>';
      const ink = svg.querySelector('path');
      function draw(now) {
        const ms = now - last;
        if (ms >= 540 || document.hidden || reduced.matches) {
          svg.remove();
          return;
        }
        ink.setAttribute('d',eyelid(ms));
        frame = requestAnimationFrame(draw);
      }
      draw(last);
      portrait.append(svg);
    }

    // Greet the reader once, when this portrait actually enters the viewport.
    if (window.IntersectionObserver) {
      observer = new IntersectionObserver(([entry]) => {
        clearTimeout(timer);
        if (entry.intersectionRatio < .6) return;
        timer = setTimeout(() => {
          observer.disconnect();
          wink();
        }, 800);
      },{threshold:.6});
      if (photo.complete) observer.observe(portrait);
      else photo.addEventListener('load',() => observer.observe(portrait),{once:true});
    }
    portrait.addEventListener('ada:greet',wink);
    portrait.addEventListener('pointerenter',e => {
      if (e.pointerType === 'mouse') wink();
    });
    portrait.closest('button,a')?.addEventListener('focus',wink);
    document.addEventListener('visibilitychange',() => {
      if (!document.hidden) return;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      portrait.querySelector('svg')?.remove();
    });
  }
})();
