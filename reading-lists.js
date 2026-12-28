// Shared by the public homepage and the Newsstand. These are dated editorial
// selections. The current playlist is always supplied by Spotify's own player.
(() => {
  const section = document.getElementById('lists');
  if (!section) return;
  const playlist = '37i9dQZEVXbMDoHDwVN2tF';
  // Spotify's playlist last_updated date and our verification date can differ.
  const playlistUpdated = '2026-12-27';
  const checked = '2026-12-28';
  // Weekly editions. Only use "cover" and "publisher" for a verified local
  // press image. Otherwise show a book icon. Check each language separately.
  const editions = {
    "tr": {
      "checked": "2026-12-28",
      "chart": ["BKM Kitap","https://www.bkmkitap.com/cok-satan-kitaplar"],
      "books": [
        {"kind":"award","title":"Anatomi Dersi","author":"Ayşegül Devecioğlu","award":"Sait Faik Hikâye Armağanı 2023","href":"https://www.metiskitap.com/catalog/book/37024"},
        {"kind":"award","title":"Taş ve Gölge","author":"Burhan Sönmez","award":"Orhan Kemal Roman Armağanı 2022","href":"https://iletisim.com.tr/kitap/tas-ve-golge/9995"},
        {"kind":"new","title":"Çöl","author":"Yılmaz Şener","published":"2026-12","href":"https://iletisim.com.tr/kitap/col/11054"},
        {"kind":"new","title":"Kanın Hükmü","author":"Maurizio De Giovanni","translator":"Bülent Ayyıldız","published":"2026-12","href":"https://iletisim.com.tr/kitap/kanin-hukmu/11058"},
        {"kind":"classic","title":"Araba Sevdası","author":"Recaizade Mahmut Ekrem","href":"https://iletisim.com.tr/kitap/araba-sevdasi/8986"},
        {"kind":"ada","title":"Yazıcı Bartleby","author":"Herman Melville","translator":"Murat Belge","note":"Bartleby’nin her reddinden sonra avukatın açıklamalarına kulak verin. Sizce kimin kendini haklı çıkarmaya daha çok ihtiyacı var?","href":"https://iletisim.com.tr/kitap/yazici-bartleby/10136"}
      ]
    },
    "de": {
      "checked": "2026-12-28",
      "chart": ["SPIEGEL · Thalia","https://www.thalia.de/themenwelten/spiegel-bestseller/best-spiegel-literatur"],
      "books": [
        {"kind":"award","title":"Blaue Frau","author":"Antje Rávik Strubel","award":"Deutscher Buchpreis 2021","href":"https://www.fischerverlage.de/buch/antje-ravik-strubel-blaue-frau-9783596708154","cover":"blaue-frau-9783596708154","publisher":"FISCHER Taschenbuch"},
        {"kind":"award","title":"Archipel","author":"Inger-Maria Mahlke","award":"Deutscher Buchpreis 2018","href":"https://www.rowohlt.de/buch/inger-maria-mahlke-archipel-9783499291562","cover":"archipel-9783499291562","publisher":"Rowohlt Taschenbuch"},
        {"kind":"new","title":"Papiergeflüster","author":"Susanne Bohne","published":"2026-12","href":"https://www.rowohlt.de/buch/susanne-bohne-papiergefluester-9783499014062","cover":"papiergefluester-9783499014062","publisher":"Rowohlt Taschenbuch"},
        {"kind":"new","title":"Eine gebrochene Frau","author":"Simone de Beauvoir","translator":"Claudia Marquardt und Amelie Thoma","published":"2026-12","href":"https://www.rowohlt.de/buch/simone-de-beauvoir-eine-gebrochene-frau-9783498007843"},
        {"kind":"classic","title":"Die Verwandlung / Das Urteil","author":"Franz Kafka","href":"https://www.suhrkamp.de/buch/franz-kafka-die-verwandlung-das-urteil-t-9783458352419","cover":"kafka-9783458352419","publisher":"Insel Verlag"},
        {"kind":"ada","title":"Siddhartha","author":"Hermann Hesse","note":"Lies die Stelle, an der Siddhartha und der Fährmann dem Fluss lauschen, einmal laut. Wann verschmelzen für dich die vielen Stimmen zu einer einzigen?","href":"https://www.suhrkamp.de/buch/hermann-hesse-siddhartha-t-9783518012277","cover":"siddhartha-9783518012277","publisher":"Suhrkamp Verlag"}
      ]
    },
    "en": {
      "checked": "2026-12-28",
      "chart": ["Bookshop.org","https://bookshop.org/lists/bestselling-books-in-fiction"],
      "books": [
        {"kind":"award","title":"Orbital","author":"Samantha Harvey","award":"Booker Prize 2024","href":"https://groveatlantic.com/book/orbital/"},
        {"kind":"award","title":"Kairos","author":"Jenny Erpenbeck","translator":"Michael Hofmann","award":"International Booker Prize 2024","href":"https://www.ndbooks.com/book/kairos/"},
        {"kind":"new","title":"Rabbit Rabbit","author":"Jennifer E. Smith","published":"2026-12","href":"https://www.penguinrandomhouse.com/books/830015/rabbit-rabbit-by-jennifer-e-smith/"},
        {"kind":"new","title":"Friends","author":"Aurora Venturini","translator":"Kit Maude","published":"2026-12","href":"https://www.penguinrandomhouse.com/books/827744/friends-by-aurora-venturini/9781593768232/"},
        {"kind":"classic","title":"Persuasion","author":"Jane Austen","href":"https://www.penguinrandomhouse.com/books/286398/persuasion-by-jane-austen-edited-with-an-introduction-and-notes-by-gillian-beer-cover-illustrated-by-coralie-bickford-smith/9780141439686/"},
        {"kind":"ada","title":"We Have Always Lived in the Castle","author":"Shirley Jackson","note":"Walk through the village with Merricat. Which of her private rules would make you feel safer, and which would make you turn back?","href":"https://www.penguinrandomhouse.com/books/350817/we-have-always-lived-in-the-castle-by-shirley-jackson-afterword-by-jonathan-lethem/9780143039976/"}
      ]
    }
  };
  // The reader guide follows the same weekly list, including translations.
  window.adaReaderBooks = () => (editions[getLang()] || editions.en).books;
  const tracks = [
    ['Last Christmas','Wham!','2FRnf9qhLbvw8fu4IBXx78'],
    ['All I Want for Christmas Is You','Mariah Carey','0bYg9bo50gSsH3LtXe2SQn'],
    ["Rockin' Around The Christmas Tree",'Brenda Lee','2EjXfH91m7f8HiJN1yQg97'],
    ['Snowman','Sia','7uoFMmxln0GPXQ0AcCBXRq']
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
