// The archive is both a readable page and the one catalogue for the three previews.
(() => {
  const section = document.querySelector('[data-notes]');
  if (section) {
    const mode = section.dataset.notes;
    const list = section.querySelector('ol');
    let filter = 'all', query = '';
    // Match İstanbul / Istanbul and diacritics in the three editions.
    const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
    function update() {
      for (const item of list.children) {
        const match = filter === 'all' || filter === 'culture' || filter === item.dataset.topic;
        item.hidden = !match || !normalize(item.textContent + ' ' + item.dataset.source).includes(query);
      }
      section.hidden = list.childElementCount > 0 && !list.querySelector('li:not([hidden])');
    }
    if (mode === 'discover') {
      window.filterNotes = (category, term) => {
        filter = category;
        query = normalize(term.trim());
        update();
      };
    }
    window.rdNotesReady = fetch('notes.html', {mode: 'same-origin'}).then(response => {
      if (!response.ok) throw new Error('Notes index unavailable');
      return response.text();
    }).then(text => {
      const doc = new DOMParser().parseFromString(text, 'text/html');
      const items = [...doc.querySelectorAll('#notes-contents > li, [data-notes-archive] > li')];
      // Share the public archive with the reader guide. Never use a private issue.
      if (mode==='home' || mode==='stand') {
        const labels = (item,field) => Object.fromEntries(['tr','en','de'].map(lang =>
          [lang,item.querySelector('.nl-'+field+'[lang="'+lang+'"]')?.textContent.trim()]));
        window.adaReaderNotes = items.map(item=>{
          const href=item.querySelector('a')?.getAttribute('href')||'';
          const img=item.querySelector('img')?.getAttribute('src');
          const titles=labels(item,'title');
          if (!/^\/?notes-[a-z0-9-]+(?:\.html)?$/.test(href) || !Object.values(titles).every(Boolean)) return null;
          return {href,topic:item.dataset.topic,source:item.dataset.source,titles,decks:labels(item,'deck'),img,news:!img};
        }).filter(Boolean);
      }
      const preview = mode === 'discover' ? items : items.slice(0, 3);
      list.replaceChildren(...preview.map(item => document.importNode(item, true)));
      update();
    }).catch(() => {
      // The static link to the public archive still works without the preview.
      list.hidden = true;
    });
    return;
  }

  // A shared link can specify its language without changing the reader's saved preference.
  const buttons = [...document.querySelectorAll('[data-notes-lang]')];
  const url = new URL(location.href);
  let preferred;
  try { preferred = localStorage.getItem('rd-lang'); } catch {}
  function show(lang) {
    if (!['en', 'de', 'tr'].includes(lang)) lang = 'en';
    document.documentElement.lang = lang;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.notesLang === lang));
    }
    const selected = '.nl-text[lang="' + lang + '"]';
    document.title = document.querySelector('h1 ' + selected).textContent + ' — Reedefined';
    document.querySelector('meta[name="description"]').content =
      document.querySelector('.nl-front p ' + selected).textContent;
    for (const img of document.querySelectorAll('img[data-alt-en]')) {
      img.alt = img.getAttribute('data-alt-' + lang) || img.alt;
    }
    for (const a of document.querySelectorAll('a[href]')) {
      if (a.getAttribute('href').startsWith('#')) continue;
      const link = new URL(a.href);
      if (link.origin !== location.origin || !link.pathname.split('/').pop().startsWith('notes')) continue;
      link.searchParams.set('lang', lang);
      a.href = link.href;
    }
  }
  show(url.searchParams.get('lang') || preferred || 'en');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const lang = button.dataset.notesLang;
      show(lang);
      try { localStorage.setItem('rd-lang', lang); } catch {}
      const current = new URL(location.href);
      current.searchParams.set('lang', lang);
      history.replaceState(null, '', current);
    });
  }
})();
