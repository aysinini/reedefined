// Shared by the public homepage and the Newsstand. These are dated editorial
// selections. The current playlist is always supplied by Spotify's own player.
(() => {
  const section = document.getElementById('lists');
  if (!section) return;
  const playlist = '37i9dQZEVXbMDoHDwVN2tF';
  const checked = '2026-12-19';
  // Weekly editions. A verified press cover is stored locally, otherwise use
  // a Reedefined typographic design. Keep the three check dates independent.
  const editions = {
    "tr": {
      "checked": "2026-12-20",
      "chart": ["Kitapyurdu","https://www.kitapyurdu.com/index.php?list_id=16&route=product/list"],
      "books": [
        {"kind":"award","title":"Sardunyalar Güneşe Bayılır","author":"Başak Arslan","award":"Sait Faik Hikâye Armağanı 2026","href":"https://selyayincilik.com/kitap/sardunyalar-gunese-bayilir-1950","design":"bloom"},
        {"kind":"award","title":"Kırmızı Buğday","author":"Ahmet Büke","award":"Orhan Kemal Roman Armağanı 2026","href":"https://www.orhankemal.org/v05/odul_tr.htm","design":"grain"},
        {"kind":"new","title":"La Mancha Rehberi","author":"Ali Ayçil","published":"2026-12","href":"https://iletisim.com.tr/kitap/la-mancha-rehberi/11056","design":"hills"},
        {"kind":"new","title":"Kanın Hükmü","author":"Maurizio De Giovanni","translator":"Bülent Ayyıldız","published":"2026-12","href":"https://iletisim.com.tr/kitap/kanin-hukmu/11058","design":"noir"},
        {"kind":"classic","title":"Kürk Mantolu Madonna","author":"Sabahattin Ali","href":"https://www.yapikrediyayinlari.com.tr/kurk-mantolu-madonna-butun-yapitlari.aspx","design":"portrait"},
        {"kind":"ada","title":"Görünmez Kentler","author":"Italo Calvino","translator":"Işıl Saatçıoğlu","note":"Her akşam bir kent okuyun. Bakalım hangisinde kendi sokağınızı bulacaksınız.","href":"https://www.yapikrediyayinlari.com.tr/gorunmez-kentler.aspx","design":"city"}
      ]
    },
    "de": {
      "checked": "2026-12-20",
      "chart": ["SPIEGEL · Thalia","https://www.thalia.de/themenwelten/spiegel-bestseller/best-spiegel-literatur"],
      "books": [
        {"kind":"award","title":"Die Lücken","author":"Shida Bazyar","award":"Deutscher Buchpreis 2026","href":"https://www.deutscher-buchpreis.de/news/eintrag/die-luecken-ist-der-roman-des-jahres-2026/","cover":"die-luecken","publisher":"Kiepenheuer & Witsch"},
        {"kind":"award","title":"Unwucht","author":"Sarah Elena Müller","award":"Schweizer Buchpreis 2026","href":"https://www.schweizerbuchpreis.ch/unwucht/","cover":"unwucht","publisher":"Limmat Verlag"},
        {"kind":"new","title":"Amazonen","author":"Don DeLillo als Cleo Birdwell","translator":"Frank Heibert","published":"2026-11","href":"https://www.kiwi-verlag.de/buch/cleo-birdwell-amazonen-9783462056099","cover":"amazonen","publisher":"Kiepenheuer & Witsch"},
        {"kind":"new","title":"Stumme Fjorde","author":"Michael Hjorth & Bjarni Thorsson","translator":"Wibke Kuhn","published":"2026-11","href":"https://www.rowohlt.de/buch/michael-hjorth-bjarni-thorsson-stumme-fjorde-9783805201322","cover":"stumme-fjorde","publisher":"Rowohlt Wunderlich"},
        {"kind":"classic","title":"Schachnovelle","author":"Stefan Zweig","href":"https://www.suhrkamp.de/buch/stefan-zweig-schachnovelle-t-9783458359012","cover":"schachnovelle","publisher":"Insel Verlag"},
        {"kind":"ada","title":"Die Wand","author":"Marlen Haushofer","note":"Achtet auf die Tiere. An ihnen zeigt sich, was Nähe in der Einsamkeit bedeuten kann.","href":"https://www.ullstein.de/werke/die-wand/taschenbuch/9783548605715","cover":"die-wand","publisher":"Ullstein"}
      ]
    },
    "en": {
      "checked": "2026-12-20",
      "chart": ["Bookshop.org","https://bookshop.org/lists/bestselling-books-in-fiction"],
      "books": [
        {"kind":"award","title":"The End of Everything","author":"M. John Harrison","award":"Booker Prize 2026","href":"https://thebookerprizes.com/media-centre/press-releases/the-end-of-everything-by-m-john-harrison-wins-the-booker-prize-2026","design":"eclipse"},
        {"kind":"award","title":"Taiwan Travelogue","author":"Yáng Shuāng-zǐ","translator":"Lin King","award":"International Booker Prize 2026","href":"https://thebookerprizes.com/the-booker-library/books/taiwan-travelogue","design":"waves"},
        {"kind":"new","title":"Rabbit Rabbit","author":"Jennifer E. Smith","published":"2026-12","href":"https://www.penguinrandomhouse.com/books/830015/rabbit-rabbit-by-jennifer-e-smith/9798217375196/","design":"pair"},
        {"kind":"new","title":"Night on the Galactic Railroad","author":"Kenji Miyazawa","published":"2026-12","translator":"Asa Yoneda & David Boyd","href":"https://www.penguinrandomhouse.com/books/781849/night-on-the-galactic-railroad-by-kenji-miyazawa-illustrated-by-osamu-tsukasa-translated-from-the-japanese-by-asa-yoneda-and-david-boyd/9781962770309/","design":"stars"},
        {"kind":"classic","title":"The Enchanted April","author":"Elizabeth von Arnim","href":"https://www.penguinrandomhouse.com/books/318861/the-enchanted-april-by-elizabeth-von-arnim-introduction-by-brenda-bowen/9780143107736/","design":"arch"},
        {"kind":"ada","title":"A Month in the Country","author":"J. L. Carr","note":"Watch what happens to Tom as he uncovers a medieval mural, one patch of paint at a time.","href":"https://www.penguinrandomhouse.com/books/24451/a-month-in-the-country-by-jl-carr-introduction-by-michael-hoyroyd/","design":"fields"}
      ]
    }
  };
  // The reader guide follows the same weekly list, including translations.
  window.adaReaderBooks = () => (editions[getLang()] || editions.en).books;
  const tracks = [
    ['Last Christmas','Wham!','2FRnf9qhLbvw8fu4IBXx78'],
    ['All I Want for Christmas Is You','Mariah Carey','0bYg9bo50gSsH3LtXe2SQn'],
    ["Rockin’ Around the Christmas Tree",'Brenda Lee','2EjXfH91m7f8HiJN1yQg97'],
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
  const artCredit = make('small','rl-art-credit');
  library.box.append(sources);
  const music = column('music','lists.music','lists.snapshot');
  const date = make('time');
  date.setAttribute('datetime',checked);
  const stamp = make('div','rl-date');
  music.deck.replaceWith(stamp);
  stamp.append(music.deck,date);

  // The adjacent link already names the title and author for screen readers.
  function jacket(book) {
    const wrap = make('span','rl-jacket');
    wrap.setAttribute('aria-hidden','true');
    function typeset() {
      const design = make('span','rl-design rl-'+(book.design || 'fields'));
      design.append(make('span','rl-by',book.author),make('span','rl-name',book.title));
      wrap.title = t('lists.design');
      wrap.replaceChildren(design);
    }
    if (book.cover) {
      const image = make('img');
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';
      image.addEventListener('error',typeset,{once:true});
      image.src = 'images/books/'+book.cover+'.webp';
      wrap.title = '© '+book.publisher;
      wrap.append(image);
    } else {
      typeset();
    }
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
    date.textContent = fmtIssueDate(checked,fullDate,lang);
    library.list.replaceChildren(...books.map(book=>bookEntry(book,lang)));
    const publishers = [...new Set(books.filter(book=>book.cover).map(book=>book.publisher))];
    const credits = publishers.length ? [t('lists.covers')+' © '+publishers.join(', ')] : [];
    if (books.some(book=>!book.cover)) credits.push(t('lists.design'));
    artCredit.textContent = credits.join(' · ');
    sources.replaceChildren(make('h3','',t('lists.bestsellers')),external(chart[0]+' ↗',chart[1]),artCredit);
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
