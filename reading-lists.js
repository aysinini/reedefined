// Shared by the public homepage and the Newsstand. These are dated editorial
// selections. The current playlist is always supplied by Spotify's own player.
(() => {
  const section = document.getElementById('lists');
  if (!section) return;
  const playlist = '37i9dQZEVXbMDoHDwVN2tF';
  const booksChecked = '2026-12-19';
  const checked = '2026-12-19';
  const books = [
    ['Sardunyalar Güneşe Bayılır','Başak Arslan','Sait Faik Hikâye Armağanı',
      'https://selyayincilik.com/kitap/sardunyalar-gunese-bayilir-1950'],
    ['Die Lücken','Shida Bazyar','Deutscher Buchpreis',
      'https://www.deutscher-buchpreis.de/news/eintrag/die-luecken-ist-der-roman-des-jahres-2026/'],
    ['The End of Everything','M. John Harrison','Booker Prize',
      'https://thebookerprizes.com/media-centre/press-releases/the-end-of-everything-by-m-john-harrison-wins-the-booker-prize-2026'],
    ['Taiwan Travelogue','Yáng Shuāng-zǐ','International Booker Prize',
      'https://thebookerprizes.com/the-booker-library/books/taiwan-travelogue','Lin King']
  ];
  const bookCharts = [
    ['Kitapyurdu','https://www.kitapyurdu.com/index.php?list_id=16&route=product/list'],
    ['SPIEGEL · Thalia','https://www.thalia.de/themenwelten/spiegel-bestseller/best-spiegel-literatur'],
    ['Bookshop.org','https://bookshop.org/lists/bestselling-books-in-fiction']
  ];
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
  const library = column('literature','cat.literature','lists.awards');
  for (const [title,author,award,href,translator] of books) {
    const {li,copy,link} = entry(href,title,author);
    if (translator) {
      const credit = copy.querySelector('.rl-credit');
      credit.append(' · ',label('span','','lists.translated'),' '+translator);
    }
    copy.append(make('span','rl-award',award));
    const arrow = make('span','rl-arrow','↗');
    arrow.setAttribute('aria-hidden','true');
    link.append(arrow);
    library.list.append(li);
  }
  const sources = make('div','rl-sources');
  sources.append(label('h3','','lists.bestsellers'));
  for (const [name,url] of bookCharts) sources.append(external(name+' ↗',url));
  library.box.append(sources);

  const music = column('music','lists.music','lists.snapshot');
  const booksDate=make('time');
  booksDate.setAttribute('datetime',booksChecked);
  const bookStamp=make('div','rl-date');
  library.deck.replaceWith(bookStamp);
  bookStamp.append(library.deck,booksDate);
  const date = make('time');
  date.setAttribute('datetime',checked);
  const stamp = make('div','rl-date');
  music.deck.replaceWith(stamp);
  stamp.append(music.deck,date);
  function updateDate(){
    const lang = document.documentElement.lang || 'en';
    for(const [el,day] of [[booksDate,booksChecked],[date,checked]]) el.textContent = new Date(day+'T12:00:00Z').toLocaleDateString(lang==='en'?'en-GB':lang,
      {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  }
  updateDate();
  new MutationObserver(updateDate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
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
    grid.classList.toggle('rl-single',!all);
    if (music.box.hidden && !target.hidden) setPlayer(false);
  };
})();
