// Shared by the public homepage and the Newsstand. These are dated editorial
// selections. The current playlist is always supplied by Spotify's own player.
(() => {
  const section = document.getElementById('lists');
  if (!section) return;
  const playlist = '37i9dQZEVXbMDoHDwVN2tF';
  // Spotify's playlist last_updated date and our verification date can differ.
  const playlistUpdated = '2026-12-20';
  const checked = '2026-12-21';
  // Weekly editions. Only use "cover" and "publisher" for a verified local
  // press image. Otherwise show a book icon. Check each language separately.
  const editions = {
    "tr": {
      "checked": "2026-12-21",
      "chart": ["BKM Kitap","https://www.bkmkitap.com/cok-satan-kitaplar"],
      "books": [
        {"kind":"award","title":"Şimdi Dönecek Dünya","author":"Burçe Bahadır","award":"Sait Faik Hikâye Armağanı 2025","href":"https://iletisim.com.tr/kitap/simdi-donecek-dunya/10546"},
        {"kind":"award","title":"Bir Dava","author":"Ayhan Geçgin","award":"Orhan Kemal Roman Armağanı 2020","href":"https://metiskitap.com/catalog/book/36569"},
        {"kind":"new","title":"Sarkaç Ritmi","author":"Behçet Çelik","published":"2026-12","href":"https://iletisim.com.tr/kitap/sarkac-ritmi/11052"},
        {"kind":"new","title":"Forsyte Efsanesi","author":"John Galsworthy","translator":"Mîna Urgan","published":"2026-12","href":"https://iletisim.com.tr/kitap/forsyte-efsanesi/11053"},
        {"kind":"classic","title":"Mai ve Siyah","author":"Halit Ziya Uşaklıgil","href":"https://iletisim.com.tr/kitap/mai-ve-siyah-elestirel-basim/9563"},
        {"kind":"ada","title":"Korkuyu Beklerken","author":"Oğuz Atay","note":"Kitaba adını veren öyküde kapıya kulak verin. Sizce anlatıcı ne zaman dışarıdan çok kendi evinden korkmaya başlıyor?","href":"https://iletisim.com.tr/kitap/korkuyu-beklerken/7067"}
      ]
    },
    "de": {
      "checked": "2026-12-21",
      "chart": ["SPIEGEL · Thalia","https://www.thalia.de/themenwelten/spiegel-bestseller/best-spiegel-literatur"],
      "books": [
        {"kind":"award","title":"Hey guten Morgen, wie geht es dir?","author":"Martina Hefter","award":"Deutscher Buchpreis 2024","href":"https://www.klett-cotta.de/produkt/martina-hefter-hey-guten-morgen-wie-geht-es-dir-9783608123531-t-8828","cover":"hey-guten-morgen","publisher":"Klett-Cotta"},
        {"kind":"award","title":"Echtzeitalter","author":"Tonio Schachinger","award":"Deutscher Buchpreis 2023","href":"https://www.rowohlt.de/buch/tonio-schachinger-echtzeitalter-9783499010118","cover":"echtzeitalter","publisher":"Rowohlt Taschenbuch"},
        {"kind":"new","title":"Die Schwestern","author":"Jonas Hassen Khemiri","translator":"Ursel Allenstein","published":"2026-12","href":"https://www.rowohlt.de/buch/jonas-hassen-khemiri-die-schwestern-9783499014208","cover":"die-schwestern","publisher":"Rowohlt Taschenbuch"},
        {"kind":"new","title":"Wörtersee","author":"Bettina Rust","published":"2026-12","href":"https://www.rowohlt.de/buch/bettina-rust-woertersee-9783499020261","cover":"woertersee","publisher":"Rowohlt Polaris"},
        {"kind":"classic","title":"Radetzkymarsch","author":"Joseph Roth","href":"https://www.suhrkamp.de/buch/joseph-roth-radetzkymarsch-t-9783458351764","cover":"radetzkymarsch","publisher":"Insel Verlag"},
        {"kind":"ada","title":"Der Spaziergang","author":"Robert Walser","note":"Lies den ersten Satz laut. Wie lange braucht Walser, um aus dem Haus zu kommen, und wie schnell ist er dann die Treppe hinunter?","href":"https://www.suhrkamp.de/buch/robert-walser-der-spaziergang-t-9783458194491","cover":"der-spaziergang","publisher":"Insel Verlag"}
      ]
    },
    "en": {
      "checked": "2026-12-21",
      "chart": ["Bookshop.org","https://bookshop.org/lists/bestselling-books-in-fiction"],
      "books": [
        {"kind":"award","title":"Flesh","author":"David Szalay","award":"Booker Prize 2025","href":"https://www.penguin.co.uk/books/420940/flesh-by-szalay-david/9781529932423"},
        {"kind":"award","title":"Heart Lamp","author":"Banu Mushtaq","translator":"Deepa Bhasthi","award":"International Booker Prize 2025","href":"https://www.penguin.co.in/book/heart-lamp/"},
        {"kind":"new","title":"Exhumation","author":"Nicholas Binge","published":"2026-12","href":"https://www.penguinrandomhouse.com/books/804814/exhumation-by-nicholas-binge/9798217179183/"},
        {"kind":"new","title":"The Ruiners","author":"Ellena Savage","published":"2026-12","href":"https://www.penguinrandomhouse.com/books/827741/the-ruiners-by-ellena-savage/9781646223503/"},
        {"kind":"classic","title":"Passing","author":"Nella Larsen","href":"https://www.penguinrandomhouse.com/books/696665/passing-by-nella-larsen-with-an-introduction-by-brit-bennett/"},
        {"kind":"ada","title":"The Summer Book","author":"Tove Jansson","translator":"Thomas Teal","note":"Linger over the tiny Venice Sophia and her grandmother build. Which of them takes the fate of the city more seriously?","href":"https://www.penguinrandomhouse.com/books/643099/the-summer-book-movie-tie-in-edition-by-tove-jansson-translated-from-the-swedish-by-thomas-teal-introduction-by-kathryn-davis/9798896230595/"}
      ]
    }
  };
  // The reader guide follows the same weekly list, including translations.
  window.adaReaderBooks = () => (editions[getLang()] || editions.en).books;
  const tracks = [
    ['Last Christmas','Wham!','2FRnf9qhLbvw8fu4IBXx78'],
    ['All I Want for Christmas Is You','Mariah Carey','0bYg9bo50gSsH3LtXe2SQn'],
    ["Rockin' Around The Christmas Tree",'Brenda Lee','2EjXfH91m7f8HiJN1yQg97'],
    ['Jingle Bell Rock','Bobby Helms','7vQbuQcyTflfCIOu3Uzzya']
  ];
  const external = (name,href) => {
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    if (name) link.textContent = name;
    return link;
  };
  const make = (tag,cls,content) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (content) el.textContent = content;
    return el;
  };
  const label = (tag,cls,key) => {
    const el = make(tag,cls,t(key));
    el.setAttribute('data-i18n',key);
    return el;
  };
  const column = (id,heading,kicker) => {
    const box = make('section','rl-column');
    box.id = id;
    const h = label('h2','rl-heading',heading);
    h.id = id+'-heading';
    box.setAttribute('aria-labelledby',h.id);
    const deck = label('p','rl-deck',kicker);
    const list = make('ol','rl-entries');
    box.append(h,deck,list);
    return {box,deck,list};
  };
  const entry = (href,title,author) => {
    const li = make('li');
    const link = external('',href);
    const copy = make('span','rl-copy');
    copy.append(make('strong','rl-title',title),make('span','rl-credit',author));
    link.append(copy);
    li.append(link);
    return {li,copy,link};
  };
  const library = column('literature','cat.literature','lists.books');
  const booksDate = make('time');
  const bookStamp = make('div','rl-date');
  library.deck.replaceWith(bookStamp);
  bookStamp.append(library.deck,booksDate);
  const sources = make('div','rl-sources');
  library.box.append(sources);
  const music = column('music','lists.music','lists.snapshot');
  const date = make('time');
  date.setAttribute('datetime',playlistUpdated);
  date.dataset.checked = checked;
  const stamp = make('div','rl-date');
  music.deck.replaceWith(stamp);
  stamp.append(music.deck,date);

  // The adjacent text already names the book. Never invent a cover.
  function bookIcon() {
    const ns = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(ns,'svg');
    icon.setAttribute('class','rl-book-icon');
    icon.setAttribute('viewBox','0 0 32 28');
    icon.setAttribute('aria-hidden','true');
    icon.setAttribute('focusable','false');
    const pages = document.createElementNS(ns,'path');
    pages.setAttribute('d','M16 7Q11 3 4.5 4v16q6.5-1 11.5 3 5-4 11.5-3V4Q21 3 16 7v16 M2 7v16q7-1 14 2 7-3 14-2V7');
    icon.append(pages);
    return icon;
  }
  function showCoverCredits() {
    sources.querySelector('.rl-art-credit')?.remove();
    const jackets = library.list.querySelectorAll('.rl-jacket');
    const publishers = [...new Set(Array.from(jackets,el=>el.title))];
    if (publishers.length) {
      sources.append(make('small','rl-art-credit',t('lists.covers')+' · '+publishers.join(', ')));
    }
  }
  function jacket(book) {
    if (!book.cover) return bookIcon();
    const wrap = make('span','rl-jacket');
    wrap.setAttribute('aria-hidden','true');
    wrap.title = book.publisher;
    const image = make('img');
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.addEventListener('error',()=>{
      if (!wrap.isConnected) return;
      wrap.replaceWith(bookIcon());
      showCoverCredits();
    },{once:true});
    image.src = 'images/books/'+book.cover+'.webp';
    wrap.append(image);
    return wrap;
  }
  function bookEntry(book,lang) {
    const {li,link,copy} = entry(book.href,book.title,book.author);
    li.dataset.kind = book.kind;
    const tag = make('span','rl-kind',t('lists.'+book.kind));
    if (book.published) {
      const release = make('time','',fmtIssueDate(book.published+'-01',{month:'long',year:'numeric'},lang));
      release.setAttribute('datetime',book.published);
      tag.append(' · ',release);
    }
    const arrow = make('span','rl-arrow','↗');
    arrow.setAttribute('aria-hidden','true');
    tag.append(' ',arrow);
    copy.prepend(tag);
    if (book.translator) copy.append(make('span','rl-translation',t('lists.translated')+' '+book.translator));
    if (book.award) copy.append(make('span','rl-award',book.award));
    if (book.note) copy.append(make('span','rl-recommendation',book.note));
    link.prepend(jacket(book));
    return li;
  }
  let shown;
  function showEdition() {
    const selected = getLang();
    const lang = ['tr','de','en'].includes(selected) ? selected : 'en';
    if (shown === lang) return;
    shown = lang;
    const {books,chart,checked:booksChecked} = editions[lang];
    const fullDate = {day:'numeric',month:'long',year:'numeric'};
    booksDate.setAttribute('datetime',booksChecked);
    booksDate.textContent = fmtIssueDate(booksChecked,fullDate,lang);
    date.textContent = fmtIssueDate(playlistUpdated,fullDate,lang);
    date.title = t('lists.checked')+' '+fmtIssueDate(checked,fullDate,lang);
    library.list.replaceChildren(...books.map(book=>bookEntry(book,lang)));
    sources.replaceChildren(make('h3','',t('lists.bestsellers')),external(chart[0]+' ↗',chart[1]));
    showCoverCredits();
  }
  showEdition();
  // Refresh only the literature and timestamps. Leave an open player playing.
  new MutationObserver(showEdition).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.adaReaderTracks = () => tracks.map(([title,artist,id])=>[title,artist,'https://open.spotify.com/track/'+id]);
  tracks.forEach(([title,artist,id],i) => {
    const {li,link} = entry('https://open.spotify.com/track/'+id,title,artist);
    const rank = make('span','rl-rank',String(i+1).padStart(2,'0'));
    link.prepend(rank);
    const arrow = make('span','rl-arrow','↗');
    arrow.setAttribute('aria-hidden','true');
    link.append(arrow);
    music.list.append(li);
  });

  const controls = make('div','rl-controls');
  const toggle = label('button','rl-toggle','lists.load');
  toggle.type = 'button';
  toggle.setAttribute('aria-controls','spotify-frame');
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-describedby','player-notice');
  const notice = make('p','rl-notice');
  notice.id = 'player-notice';
  const policy = label('a','','lists.privacy');
  policy.href = 'privacy.html#spotify-player';
  notice.append(label('span','','lists.notice'),' ',policy);
  const target = make('div','rl-frame');
  target.id = 'spotify-frame';
  target.hidden = true;
  const open = external('','https://open.spotify.com/playlist/'+playlist);
  open.append(label('span','','lists.open'),' ↗');
  const chart = external('Spotify Charts ↗','https://charts.spotify.com/charts/view/regional-global-daily/latest');
  controls.append(toggle,open,chart);
  music.box.append(controls,notice,target);
  function setPlayer(active){
    target.replaceChildren();
    target.hidden = !active;
    toggle.setAttribute('aria-expanded',String(active));
    const key = active ? 'lists.close' : 'lists.load';
    toggle.setAttribute('data-i18n',key);
    toggle.textContent = t(key);
    if (!active) return;
    // No preconnect, iframe, playback or stored consent before an explicit click.
    const frame = make('iframe');
    frame.title = 'Spotify — Top 50 Global';
    frame.width = '100%';
    frame.height = '352';
    frame.allow = 'encrypted-media; fullscreen; picture-in-picture';
    frame.referrerPolicy = 'no-referrer';
    frame.src = 'https://open.spotify.com/embed/playlist/'+playlist;
    target.append(frame);
  }
  toggle.addEventListener('click',()=>setPlayer(target.hidden));
  window.addEventListener('pagehide',()=>setPlayer(false));
  const grid = make('div','rl-grid');
  grid.append(library.box,music.box);
  section.replaceChildren(grid);
  // The notes preview above us arrives asynchronously. Preserve direct links
  // through that layout change unless the reader has already taken control.
  const hash = window.location?.hash;
  const preview = document.querySelector('#notes .nl-list');
  if (preview && !preview.childElementCount && ['#lists','#literature','#music'].includes(hash)) {
    const stop = new AbortController();
    const observer = new MutationObserver(() => {
      observer.disconnect();
      requestAnimationFrame(() => {
        if (!stop.signal.aborted && window.location.hash === hash) {
          document.getElementById(hash.slice(1))?.scrollIntoView({block:'start',behavior:'instant'});
        }
        stop.abort();
      });
    });
    observer.observe(preview,{childList:true,attributes:true,attributeFilter:['hidden']});
    for (const event of ['pointerdown','wheel','keydown','touchstart','pagehide']) {
      window.addEventListener(event,() => {
        observer.disconnect();
        stop.abort();
      },{signal:stop.signal,passive:true});
    }
  }

  window.filterReadingLists = category => {
    const all = category === 'all' || category === 'culture';
    library.box.hidden = !all && category !== 'literature';
    music.box.hidden = !all && category !== 'music';
    section.hidden = library.box.hidden && music.box.hidden;
    if (music.box.hidden && !target.hidden) setPlayer(false);
  };
})();
