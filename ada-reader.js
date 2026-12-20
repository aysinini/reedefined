// Local catalogue stays on the device. AI chat is a separate, opt-in tab.
(() => {
  'use strict';
  const {cities,weekly} = window.AdaWeekend;
  const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/[^\p{Letter}\p{Number}]+/gu,' ').trim();
  const topics = {
    weekend:/hafta son|haftason|weekend|wochenend|cuma|freitag|friday/,
    city:/sehir|yakini|yakinim|etkinlik|stadt|veranstaltung|what s on|near me|nearby|city|concert|konser|konzert|sergi|ausstellung|exhibition/,
    again:/^(baska|bir tane daha|bir daha|devam|siradaki|more|another|next|noch|weiter|mehr|etwas anderes)\b/,
    world:/gundem|haber|dunyada|news|aktuell|nachricht/,
    jazz:/caz|jazz|sonny clark|blue note|miles davis/,
    music:/muzik|sarki|piyano|music|musik|piano|klavier|song|lied|platten|plak/,
    cinema:/sinema|film|movie|kino|cinema|berlinale/,
    literature:/edebiyat|yazar|kitap|roman|literatur|buch|bucher|book|novel|poetry|siir|gedicht|letter|mektup|brief/,
    travel:/seyahat|gezi|kopru|travel|reis[e]|unterwegs|stroll/,
    fashion:/moda|fashion|\bmode\b|style|stil|kiyafet|tekstil/,
    design:/tasarim|design|botanik|bitki|botany|pflanz/,
    food:/mutfak|tarif|yemek|kitchen|food|cook|kuche|essen|koch/,
    art:/sanat|\bart\b|arts|painting|resim|fotograf|photo|kunst|malerei|foto/,
    quiet:/huzur|yorgun|uzaklas|sakin|dinlen|melankol|uzgun|kacis|sessiz|rahat|ruhe|ruhig|auszeit|mude|entspann|quiet|calm|tired|peaceful|relax|escape|sad/,
    coffee:/kahve|kisa|cay|dakika|coffee|short|minute|tea\b|kaffee|kurz|pause/,
    inspire:/ilham|yaratic|inspir|creative|kreativ|ideen/,
    surprise:/sasirt|farkli|surpr|uberrasch|rastgele|random|oner|recommend|vorschlag|tipp|merhaba|hello|hallo/
  };
  const themes = {
    coffee:['food','literature','fashion','travel'],
    inspire:['design','art','fashion','music'],
    quiet:['art','music','design','travel'],
    world:['cinema','literature','music','food','fashion','design'],
    surprise:['art','literature','travel','cinema','design','food','fashion','music']
  };
  const songs = [
    ['Blue in Green','Miles Davis','https://milesdavis.com/track/blue-in-green-5/'],
    ['Here Comes the Sun','The Beatles','https://www.thebeatles.com/here-comes-sun'],
    ['Rain','The Beatles','https://www.thebeatles.com/rain'],
    ['Blackbird','The Beatles','https://www.thebeatles.com/blackbird']
  ];
  const jazz = [songs[0],
    ["So What","Miles Davis","https://milesdavis.com/track/so-what-feat-john-coltrane-cannonball-adderley-bill-evans/"],
    ["All Blues","Miles Davis","https://milesdavis.com/track/all-blues-feat-john-coltrane-cannonball-adderley-bill-evans-2/"],
    ["Freddie Freeloader","Miles Davis","https://milesdavis.com/track/freddie-freeloader-feat-john-coltrane-cannonball-adderley-wynton-kelly-paul-chambers-2/"]
  ];
  const day = () => new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const live = (item,today=day()) => item && (!item.until || today<=item.until);
  const weekend = () => [5,6,0].includes(new Date(day()+'T12:00Z').getUTCDay());
  function closest(coords) {
    const rad = n => n * Math.PI / 180;
    let limit = 60, result;
    for (const city of cities) {
      const h = Math.sin(rad(coords.latitude-city.lat)/2)**2 +
        Math.cos(rad(city.lat))*Math.cos(rad(coords.latitude))*Math.sin(rad(coords.longitude-city.lon)/2)**2;
      const km = 12742*Math.asin(Math.sqrt(h));
      if (km<=limit) { result=city; limit=km; }
    }
    return result;
  }
  // Match a named work before city or mood words (e.g. Lost in New York).
  // Only editorial data, no search text persisted or sent to external services.
  const films = [
    {id:'home',titles:['Evde Tek Başına','Home Alone','Kevin – Allein zu Haus'],
      aliases:['Kevin allein zu Hause','Kevin McCallister','Macaulay Culkin','John Williams','Somewhere in My Memory','Chris Columbus','John Hughes','evde tek basina 1','home alone 1'],
      credit:'Chris Columbus · 1990',href:'https://family.20thcenturystudios.com/movies/home-alone',
      notes:['Kevin başta evin sessizliğine bayılıyor. Sonra aynı sessizlikte ailesini özlemeye başlıyor. Bir daha izlerken John Williams’ın müziğinin o dönüşümü nasıl anlattığına kulak ver.',
        'Try listening to Home Alone with your eyes closed for a moment. When does the silence Kevin wanted start to sound like homesickness in John Williams’s score?',
        'Schließ bei „Kevin – Allein zu Haus“ kurz die Augen. Wann wird aus Kevins geliebter Ruhe in John Williams’ Musik plötzlich Heimweh?'],
      related:['lost','matilda','miracle','doubt','holiday']},
    {id:'lost',titles:['Evde Tek Başına 2','Home Alone 2: Lost in New York','Kevin – Allein in New York'],
      aliases:['Home Alone 2','Home Alone II','Lost in New York','Evde Tek Başına II','Kevin allein zu Haus 2'],
      credit:'Chris Columbus · 1992',href:'https://family.20thcenturystudios.com/movies/home-alone-2',
      notes:['İlk filmde Kevin’ın oyun alanı bir evdi. Bu kez bütün New York. Şehrin hangi köşesinde kendini ilk kez gerçekten yalnız hissediyor?',
        'In the first film Kevin had a house to himself. Now he has all of New York. Watch for the moment the city starts to feel lonely.',
        'Erst hatte Kevin ein Haus für sich, jetzt ganz New York. Achte auf den Moment, in dem die Stadt sich plötzlich einsam anfühlt.'],
      related:['home','miracle','matilda','holiday']},
    {id:'matilda',title:'Matilda',aliases:['Roald Dahl'],credit:'1996',href:'https://www.sonypictures.com/movies/matilda',
      notes:['Kevin’ın pratik zekâsı hoşuna gittiyse Matilda’yla tanış. Onun en iyi kaçış planı bir kütüphane kartıyla başlıyor.',
        'If you like Kevin’s resourcefulness, meet Matilda. Her best escape plan starts with a library card.',
        'Wenn dir Kevins Einfallsreichtum gefällt, lern Matilda kennen. Ihr bester Fluchtplan beginnt mit einem Bibliotheksausweis.'],
      related:['home','doubt','lost']},
    {id:'doubt',title:'Mrs. Doubtfire',aliases:['Robin Williams','Müthiş Dadı'],credit:'Chris Columbus · 1993',href:'https://family.20thcenturystudios.com/movies/mrs-doubtfire',
      notes:['Chris Columbus bu kez aileye dışarıdan bakmayı bir babaya öğretiyor. Robin Williams’ın iki rol arasında sesini nasıl değiştirdiğine kulak ver.',
        'Chris Columbus gives a father an outsider’s view of his own family. Listen to the way Robin Williams moves between voices.',
        'Chris Columbus lässt einen Vater die eigene Familie von außen erleben. Hör darauf, wie Robin Williams die Stimme wechselt.'],
      related:['home','matilda','lost']},
    {id:'holiday',title:'The Holiday',aliases:['Nancy Meyers','Liebe braucht keine Ferien','Tatil filmi'],credit:'Nancy Meyers · 2006',href:'https://www.sonypictures.com/movies/theholiday',
      notes:['İki kadın tatilde evlerini değiştiriyor. Nancy Meyers’in odalarına dikkat et. Kimse konuşmadan ev sahipleri hakkında neler öğreniyorsun?',
        'Two women swap homes for the holidays. Look at Nancy Meyers’s rooms. What do they tell you about the owners before anyone speaks?',
        'Zwei Frauen tauschen über die Feiertage ihre Häuser. Was verraten die Zimmer in Nancy Meyers’ Film schon vor dem ersten Gespräch?'],
      related:['miracle','lost','home']},
    {id:'miracle',title:'Miracle on 34th Street',aliases:['34 Cadde Mucizesi','Das Wunder von Manhattan'],credit:'George Seaton · 1947',href:'https://family.20thcenturystudios.com/movies/miracle-on-34th-street',
      notes:['1947’nin New York’una gidelim. Bir mağazanın Noel Baba’sı herkesi aynı soruyla baş başa bırakıyor. İnanmak için ne kadar kanıt gerekir?',
        'Step into New York in 1947. A department store Santa poses an awkward little question. How much proof do we need to believe?',
        'New York, 1947. Ein Kaufhausweihnachtsmann stellt eine knifflige Frage. Wie viele Beweise braucht man, um zu glauben?'],
      related:['lost','holiday','home']}
  ];
  const stations=['Sunday Morning','New York After Dark','The Reading Room','Paris Café','Istanbul Evenings','Vinyl Stories'];
  // One insertion, deletion, substitution or transposition for longer titles.
  function closeSpelling(a,b) {
    if(Math.min(a.length,b.length)<7 || Math.abs(a.length-b.length)>1)return false;
    let i=0;
    while(i<a.length&&a[i]===b[i])i++;
    if(a.length!==b.length)return a.length>b.length?a.slice(i+1)===b.slice(i):a.slice(i)===b.slice(i+1);
    return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
  }
  function lookup(value) {
    const line=normalize(value);
    if(!line)return null;
    const compact=line.replaceAll(' ','');
    let best=null,score=0;
    function rank(names,entry) {
      for(const field of names){
        if(!field)continue;
        const key=normalize(field),flat=key.replaceAll(' ','');
        if(flat.length<3)continue;
        const points=flat===compact?1000+flat.length:
          (' '+line+' ').includes(' '+key+' ')?500+flat.length:
          closeSpelling(compact,flat)?200+flat.length:0;
        if(points>score){best=entry;score=points}
      }
    }
    for(const f of films) rank([f.title,...(f.titles||[]),...f.aliases],{film:f.id});
    stations.forEach((s,i)=>rank([s],{station:i}));
    if(/\b(jukebox|juke box|radyo|radio|plak cal|bossa nova)\b/.test(line))rank([line],{station:Math.max(0,best?.station??0)});
    if(/^(christmas movies?|weihnachtsfilm\w*|noel film\w*|yilbasi film\w*)$/.test(line))return {film:'home'};
    for(const [key,item] of [['film',weekly.film],['exhibit',weekly.exhibit],['find',weekly.find],['song',weekly.song]]) {
      if(item&&live(item))rank([item.title,item.credit?.split(' · ')[0]],{key,title:item.title,credit:item.credit,href:item.href});
    }
    for(const [title,artist,url] of [...songs,...jazz,...(window.adaReaderTracks?.()||[])]) {
      rank([title, ...(!['Miles Davis'].includes(artist)?[artist]:[])],{key:'song',title,credit:artist,href:url});
    }
    if(best?.film==='home'&&/\b(home alone|evde tek basina) [3-9]\b/.test(line))return null;
    if(!best&&compact.length>=5&&!cities.some(c=>normalize(c.name)===line)){
      for(const note of window.adaReaderNotes||[]){
        const words=[...Object.values(note.titles),note.source||''].map(normalize);
        if(words.some(key=>(' '+key+' ').includes(' '+line+' ')))return {note};
      }
    }
    return best;
  }

  function intent(value) {
    const line=normalize(value);
    const city=cities.find(c=>[c.name,...c.aliases.split(' ')].some(alias=>alias && (' '+line+' ').includes(' '+normalize(alias)+' ')));
    if (city) return {kind:topics.weekend.test(line)?'weekend':'city',city};
    const kind=Object.keys(topics).find(key=>topics[key].test(line));
    if(['city','again','weekend','jazz'].includes(kind))return {kind};
    const found=byName(line,window.adaReaderNotes||[],window.adaReaderBooks?.()||[]);
    return {kind:found.note?.topic || (found.book?'literature':kind) || 'other'};
  }
  // Prefer an explicitly named artist, work or author over the generic topic.
  function byName(value,notes,books) {
    const line=' '+normalize(value)+' ';
    const named=name=>{
      const key=normalize(name||'');
      return key.length>3 && line.includes(' '+key+' ');
    };
    const note=notes.find(x=>Object.values(x.titles||{}).some(named) || named(x.source?.split(' · ')[0]));
    const book=books.find(b=>named(b.title)||named(b.author)||named(b.author?.split(' ').at(-1)));
    return {note,book};
  }
  function choose(topic,n,notes,books,value='') {
    const group=themes[topic] || [topic];
    const focus=topic==='jazz'?'music':group[n%group.length];
    const eligible=topic==='world'?notes.filter(x=>x.news):notes;
    const matches=eligible.filter(x=>x.topic===focus);
    const pool=matches.length?matches:eligible;
    const named=byName(value,notes,books);
    if(topic==='jazz')named.note=matches.find(x=>/sonny-clark|jazz|blue note/i.test(x.href+' '+x.source));
    const ordered=(items,first)=>first&&items.includes(first)?[first,...items.filter(x=>x!==first)]:items;
    const ranking=ordered(pool,named.note);
    const note=ranking[Math.floor(n/group.length)%ranking.length];
    const offset={quiet:4,coffee:2,inspire:5,world:0,surprise:1,literature:0,music:1,cinema:3,art:4,design:5,travel:2,food:0,fashion:3}[topic]||0;
    const book=named.book?ordered(books,named.book)[n%books.length]:books[(offset+n)%books.length];
    const song=topic==='jazz'?jazz[n%jazz.length]:songs[((topic==='quiet'?0:offset+1)+n)%songs.length];
    return {note,book,song};
  }

  // Strings are Turkish, English and German, in that order.
  const text = {
    label:['Ada’ya sor','Ask Ada','Frag Ada'],
    guide:['Okuma ve kültür editörün','Your reading and culture editor','Deine Kulturredakteurin'],
    welcome:['Bugün ne keşfedelim?','What shall we explore today?','Was entdecken wir heute?'],
    greet:['Hafta sonu için planın var mı? Benim birkaç fikrim var…','Any plans for the weekend? I have a few ideas…','Schon Pläne fürs Wochenende? Ich hätte ein paar Ideen …'],
    close:['Kapat','Close','Schließen'],
    dismiss:['Öneriyi kapat','Dismiss suggestion','Hinweis schließen'],
    read:['Keşfet','Discover','Entdecken'],
    ai:['Ada AI','Ada AI','Ada KI'],
    askAI:['Ada AI’a sor','Ask Ada AI','Ada KI fragen'],
    city:['Şehrim','My city','Meine Stadt'],
    weekend:['Hafta sonu','Weekend','Wochenende'],
    surprise:['Beni şaşırt','Surprise me','Überrasch mich'],
    coffee:['Kahve molası','Coffee break','Kaffeepause'],
    inspire:['İlham arıyorum','Inspire me','Inspiration'],
    quiet:['Biraz uzaklaşalım','A quiet escape','Eine Auszeit'],
    world:['Kültür gündemi','Culture news','Kultur aktuell'],
    nearby:['Şehrimde neler var?','What’s on near me?','Was ist in meiner Nähe los?'],
    prompt:['Film, kitap, sanatçı veya bir soru…','A film, book, artist or question…','Film, Buch, Künstler oder Frage …'],
    soundtrack:['Film müziği','Film score','Filmmusik'],
    similar:['Benzer bir film öner','Another film like this','Ähnlicher Film'],
    pair:['Ardından izle','Watch next','Danach ansehen'],
    tune:['Bu kayıt Jukebox’ta. Dinlemek için oynat düğmesine dokun.','This is on the Jukebox. Press play to listen.','Dieses Stück ist in der Jukebox. Drück zum Hören auf Play.'],
    jukebox:['Jukebox','Jukebox','Jukebox'],
    searchOutside:['Vikipedi’de ara ↗︎','Search Wikipedia ↗︎','Auf Wikipedia suchen ↗︎'],
    searchHint:['Tıklarsan araman Vikipedi’ye iletilir.','Clicking sends your search to Wikipedia.','Beim Klick geht dein Suchtext an Wikipedia.'],
    send:['Öneri iste','Get a suggestion','Vorschlag holen'],
    private:['Önce bu cihazda seçkilerime bakıyorum.','I check my picks on this device first.','Zuerst durchsuche ich meine Auswahl auf diesem Gerät.'],
    title:['Okuma önerisi','Reading suggestion','Lesetipp'],
    book:['Kitap','Book','Buch'],
    film:['Film','Film','Film'],
    exhibit:['Sergi','Exhibition','Ausstellung'],
    permanent:['Koleksiyon','Collection','Sammlung'],
    song:['Şarkı','Song','Musikstück'],
    find:['Keşif','Discovery','Entdeckung'],
    again:['Bir öneri daha','Another pick','Noch ein Tipp'],
    reset:['Başa dön','Start over','Von vorn'],
    other:['Seçkimde tam eşleşme bulamadım. Bir film, kitap ya da sanatçı mı arıyorsun?','I couldn’t match that in my picks. Is it a film, a book or an artist?','In meiner Auswahl finde ich keinen Treffer. Suchst du einen Film, ein Buch oder jemanden aus der Kunstwelt?'],
    archive:['Kenar Notları','In the Margins','Randnotizen'],
    coffeeReply:['Kahven soğumadan bir ayrıntının izini sürelim.','Let’s follow a small detail before your coffee gets cold.','Folgen wir einem kleinen Detail, bevor der Kaffee kalt wird.'],
    inspireReply:['Bir sonraki fikrin için kendine bir soru sor. Neyi daha önce fark etmemiştin?','A small exercise for your next idea. What did you miss the first time around?','Eine kleine Übung für deine nächste Idee. Was ist dir beim ersten Mal entgangen?'],
    quietReply:['Biraz yavaşlayalım. Önce birkaç satır, sonra müzik.','Let’s slow down. A few lines first, then some music.','Schalten wir einen Gang zurück. Erst ein paar Zeilen, dann Musik.'],
    surpriseReply:['Ben olsam bugün buradan başlardım.','This is where I’d start today.','Hier würde ich heute anfangen.'],
    worldReply:['Kültür gündeminden seçtiğim bir habere birlikte bakalım.','Here’s a story from the culture desk.','Hier ist eine Nachricht aus dem Kulturressort.'],
    topicReply:['Bu konuyla başlayalım. Yanına bir kitap ve bir parça da seçtim.','Let’s start here. I’ve paired this read with a book and a song.','Fangen wir hier an. Dazu habe ich ein Buch und ein Musikstück ausgesucht.'],
    save:['Bu temayı bu tarayıcıda hatırla','Remember this theme in this browser','Dieses Thema in diesem Browser merken'],
    forget:['Kayıtlı temayı unut','Forget my theme','Thema vergessen'],
    saved:['Kayıtlı teman','Your saved theme','Dein gespeichertes Thema'],
    noSave:['Tarayıcı kayda izin vermedi.','Your browser blocked saving.','Speichern im Browser nicht möglich.'],
    jazz:['Caz','Jazz','Jazz'], addCity:['Seçkime ekle →','Add to my weekend →','Fürs Wochenende →'],
    music:['Müzik','Music','Musik'], art:['Sanat','Art','Kunst'], food:['Mutfak','Food','Küche'],
    literature:['Edebiyat','Literature','Literatur'], cinema:['Sinema','Film','Kino'], fashion:['Moda','Fashion','Mode'],
    travel:['Seyahat','Travel','Reisen'], design:['Tasarım','Design','Design'],
    where:['Hangi şehri keşfedelim?','Which city shall we explore?','Welche Stadt wollen wir entdecken?'],
    select:['Şehir seç','Choose a city','Stadt auswählen'],
    locate:['Yakınımı bul','Find a nearby city','Stadt in der Nähe finden'],
    locating:['Yakındaki rehberi arıyorum…','Looking for a nearby guide…','Suche nach einem Stadtführer in deiner Nähe …'],
    denied:['Konum alınamadı. Listeden bir şehir seçebilirsin.','Location unavailable. You can choose a city instead.','Kein Standort verfügbar. Wähle eine Stadt aus der Liste.'],
    far:['60 km içinde hazır bir rehberim yok. Listeden bir şehir seçebilirsin.','I don’t have a guide within 60 km. Pick a city from the list.','Im Umkreis von 60 km habe ich noch keinen Guide. Wähle eine Stadt aus der Liste.'],
    geo:['İstersen konumuna bir kez bakıp 60 km içindeki en yakın rehberi bulabilirim. Koordinatlarını kaydetmem, Reedefined’a göndermem.','With your permission I can check your location once for the nearest guide within 60 km. I won’t save your coordinates or send them to Reedefined.','Mit deiner Erlaubnis suche ich einmalig den nächsten Guide im Umkreis von 60 km. Deine Koordinaten werden weder gespeichert noch an Reedefined gesendet.'],
    until:['Son gün','Until','Bis'],
    arts:['Müze ve sergiler','Museum and exhibitions','Museum und Ausstellungen'],
    calendar:['Etkinlik takvimi','What’s on','Veranstaltungen'],
    stop:['Kültür durağı','Culture stop','Kulturtipp'],
    confirm:['Gitmeden önce saatleri ve bilet durumunu kurumun sayfasından kontrol et.','Check opening hours and tickets with the venue before going.','Prüfe vor deinem Besuch die Öffnungszeiten und Tickets beim Veranstalter.'],
    edit:['Ada’nın hafta sonu seçkisi','Ada’s Weekend Edit','Adas Wochenendauswahl'],
    weekly:['Her cuma yeni bir seçki','A new edit every Friday','Jeden Freitag eine neue Auswahl'],
    change:['Şehrime göre seç','Tailor to my city','Für meine Stadt auswählen'],
    pick:['Ada’nın kitap önerisi','Ada’s book pick','Adas Buchtipp'],
    previous:['Son doğrulanan seçki','Last verified edit','Zuletzt geprüfte Auswahl'],
    privacy:['Gizlilik','Privacy','Datenschutz'],

  };
  const lang = () => ['tr','de','en'].includes(document.documentElement.lang)?document.documentElement.lang:'en';
  const tr = key => text[key][['tr','en','de'].indexOf(lang())];
  const formatDate = date => new Date(date+'T12:00:00Z').toLocaleDateString(lang()==='en'?'en-GB':lang(),{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  const el = (tag,cls,label) => {
    const node=document.createElement(tag);
    if(cls) node.className='ag-'+cls;
    if(label) node.textContent=label;
    return node;
  };
  function button(key,cls,action) {
    const b=el('button',cls,tr(key));
    b.type='button';
    b.addEventListener('click',action);
    return b;
  }
  function closeButton(key,action) {
    const b=button(key,'cross',action);
    b.textContent='×';
    b.setAttribute('aria-label',tr(key));
    return b;
  }
  function card(key,title,detail,href,img) {
    const link=el('a','card');
    link.href=href;
    if(href.startsWith('https://')) {
      link.target='_blank';
      link.rel='noopener noreferrer';
    }
    if(img && /^(?:\/)?images\/margins\/[a-z0-9-]+\.webp$/.test(img)) {
      const art=el('img'); art.alt=''; art.src=img;
      link.append(art);
    }
    const label=el('span','copy');
    label.append(el('small','kind',tr(key)),el('strong','name',title));
    if(detail) label.append(el('span','meta',detail));
    const arrow=el('span','arrow',link.target?'↗︎':'→');
    arrow.setAttribute('aria-hidden','true');
    link.append(label,arrow);
    return link;
  }
  // A small nudge at the bridge of Ada's own cat-eye frames on opening.
  // The static portrait underneath is also the reduced-motion version.
  function openingPortrait() {
    const bust=el('span','bust');
    bust.setAttribute('aria-hidden','true');
    bust.append(portrait.cloneNode(false));
    if(!window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches) return bust;
    const overlay=document.createElementNS('http://www.w3.org/2000/svg','svg');
    overlay.setAttribute('viewBox','0 0 384 384');
    overlay.innerHTML =
      '<path fill="#fff5d5" d="M56 133l42 9-9 58Q67 182 56 133Z"/>'+
      '<path fill="#090608" d="M72 136l30 8-7 58-7-3 6-43-16-2Z"/>'+
      '<path fill="#ffbd8f" d="M100 144Q133 155 144 168Q176 145 229 138L237 167Q210 217 169 207L147 193L133 197Q100 217 93 192Z"/>'+
      '<path fill="#080507" d="M218 159L229 138L252 134L243 171L235 162Z"/>'+
      '<ellipse fill="#090608" cx="122.5" cy="180" rx="5.6" ry="10.9" transform="rotate(13 122 180)"/>'+
      '<ellipse fill="#090608" cx="187.5" cy="178" rx="5.9" ry="11.5" transform="rotate(13 187 178)"/>'+
      '<path class="ag-frames" fill="#080507" fill-rule="evenodd" d="M57 137Q112 146 139 171Q143 175 148 171Q185 138 250 137Q188 254 146 182Q143 178 140 182Q98 243 57 137Z M77 155Q117 153 136 178Q109 228 77 155Z M150 178Q174 151 224 153Q190 239 150 178Z"/>';
    const remove=()=>overlay.remove();
    overlay.addEventListener('animationend',remove,{once:true});
    overlay.addEventListener('animationcancel',remove,{once:true});
    bust.append(overlay);
    return bust;
  }

  const memory='rd-ada-reader-theme-v1', greeted='rd-ada-reader-hello';
  const validTopic = topic => Object.hasOwn(topics,topic)&&!['city','again','weekend'].includes(topic);
  function savedTheme() {
    try {const k=localStorage.getItem(memory); return validTopic(k)?k:null;} catch {return null;}
  }
  const dock=el('div','dock');
  const prompt=el('div','bubble');
  const launcher=el('button','launcher');
  launcher.id='ada-reader';
  launcher.type='button';
  launcher.setAttribute('aria-haspopup','dialog');
  launcher.setAttribute('aria-controls','ada-reader-dialog');
  const face=el('span','face');
  face.setAttribute('data-ada-wink','');
  face.setAttribute('aria-hidden','true');
  const portrait=el('img');
  portrait.src='images/ada-editor.webp'; portrait.width=60; portrait.height=60; portrait.alt='';
  face.append(portrait);
  launcher.append(face,el('span','signature','Ada'));
  prompt.hidden=true;
  dock.append(prompt,launcher);
  const dialog=el('dialog','panel');
  dialog.id='ada-reader-dialog';
  dialog.setAttribute('aria-labelledby','ada-reader-title');
  const head=el('header','head'), nav=el('div','nav'), body=el('div','body'), foot=el('div','foot');
  dialog.append(head,nav,body,foot);
  document.body.append(dock,dialog);
  const pages=window.AdaConversation?['read','ai','city','weekend']:['read','city','weekend'];
  let endChat;
  let page='read', city=null, locationTicket=0, question='', theme='', step=0;
  let delay,expiry,returnToWeekend=false;
  const hrefFor = p=>p==='read'?'#ada':p==='ai'?'#ada-ai':p==='city'?'#ada-city':'#ada-weekend';
  const hashPage = ()=>pages.find(p=>hrefFor(p)===location.hash);
  function dismiss() {
    clearTimeout(delay); clearTimeout(expiry);
    prompt.hidden=true;
    try{sessionStorage.setItem(greeted,'1');}catch{}
  }
  function greet() {
    if(document.hidden||dialog.open||document.querySelector('dialog[open]')||document.activeElement?.matches('input,textarea,select,[contenteditable="true"]'))return;
    try {if(sessionStorage.getItem(greeted))return;}catch{}
    dismiss();
    const fri=weekend();
    const ask=button(fri?'greet':'welcome','ask',()=>open(fri?'weekend':'read'));
    prompt.replaceChildren(ask,closeButton('dismiss',()=>{dismiss();launcher.focus();}));
    prompt.hidden=false;
    face.dispatchEvent(new Event('ada:greet'));
    expiry=setTimeout(()=>{if(!prompt.contains(document.activeElement))prompt.hidden=true;},16000);
  }
  function clear() {
    endChat?.(); endChat=null;
    ++locationTicket;
    city=null; theme=''; question=''; step=0; returnToWeekend=false;
    body.replaceChildren(); foot.replaceChildren();
    head.replaceChildren();
    if(hashPage())history.replaceState(history.state,'',location.pathname+location.search);
  }
  function open(p='read') {
    dismiss();
    if(!dialog.open) dialog.showModal();
    change(p);
  }
  function change(p,initial="") {
    endChat?.(); endChat=null;
    ++locationTicket;
    page=p;
    if(p!=='city') returnToWeekend=false;
    const info=el('div','identity');
    const title=el('h2','title','Ada');title.id='ada-reader-title';
    info.append(title,el('span','meta',tr('guide')));
    const bust=head.querySelector('.ag-bust') || openingPortrait();
    head.replaceChildren(bust,info,closeButton('close',()=>dialog.close()));
    nav.replaceChildren(...pages.map(key=>{
      const b=button(key,'tab',()=>{returnToWeekend=false;change(key);});
      b.setAttribute('aria-pressed',String(key===page));
      return b;
    }));
    body.replaceChildren(); foot.replaceChildren();
    foot.hidden=page==='ai';
    if(page==='ai')endChat=window.AdaConversation.mount({body,language:lang(),initial,client:window.__nsSb||window.__rdHomeClient});
    if(page==='read') discover();
    if(page==='city') guide();
    if(page==='weekend') edit();
    body.scrollTop=0;
    nav.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  }
  launcher.addEventListener('click',()=>open());
  dialog.addEventListener('close',()=>{clear();launcher.focus({preventScroll:true});});
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!prompt.hidden)dismiss();});
  function refresh() {
    launcher.setAttribute('aria-label',tr('label'));launcher.title=tr('label');
    if(!prompt.hidden) dismiss();
    if(dialog.open) change(page);
  }
  function locationChanged() {
    if(hashPage()) open(hashPage());
    else if(dialog.open) dialog.close();
  }
  window.addEventListener('hashchange',locationChanged);
  window.addEventListener('pagehide',()=>{
    clearTimeout(delay);clearTimeout(expiry);prompt.hidden=true;
    if(dialog.open)dialog.close();
    clear();
  });
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  refresh();
  if (hashPage()) open(hashPage());
  else delay=setTimeout(greet,8500);

  function action(key,fn) {return button(key,'chip',fn);}
  function discover() {
    const form=el('form','form'),input=el('input','input'),submit=el('button','send','↑');
    input.type='text';input.maxLength=160;input.autocomplete='off';
    input.placeholder=tr('prompt');input.setAttribute('aria-label',tr('welcome'));
    submit.type='submit';submit.setAttribute('aria-label',tr('send'));
    form.append(input,submit);
    const detail=el('p','detail',tr('private')+' ');
    const privacy=el('a','privacy',tr('privacy'));
    privacy.href='privacy.html#ada-reader-privacy';detail.append(privacy);
    foot.append(form,detail);
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=input.value.trim();
      if(!raw) { input.focus();return; }
      input.value='';
      if(theme==='work' && /^(benzer|bir tane daha|baska|bir film daha|buna benzer|devam|siradaki|more|another|similar|like this|next|noch|weiter|mehr|ahnlich)\b/.test(normalize(raw)) && lookup(question)?.film){more();return;}
      if(fromCatalogue(raw))return;
      const result=intent(raw);
      if(result.city)city=result.city;
      if(pages.includes(result.kind)){change(result.kind);return;}
      if(result.kind==='again'){more();return;}
      reply(result.kind,raw);
    });
    function start() {
      body.replaceChildren(el('h3','question',tr('welcome')));
      const saved=savedTheme();
      if(saved) {
        const resume=action(saved,()=>reply(saved));
        resume.textContent=tr('saved')+' · '+tr(saved)+' →';
        const forget=button('forget','link',()=>{
          try{localStorage.removeItem(memory);start();}catch{forget.textContent=tr('noSave');}
        });
        body.append(resume,forget);
      }
      const choices=el('div','choices');
      for(const key of ['surprise','inspire','coffee','quiet','world']) choices.append(action(key,()=>reply(key)));
      choices.append(action('nearby',()=>change('city')));
      body.append(choices);
      const pick=window.adaReaderBooks?.().find(b=>b.kind==='ada');
      if(pick) {
        const feature=el('div','feature');
        feature.append(card('pick',pick.title,pick.author,pick.href),el('p','tip',pick.note));
        body.append(feature);
      }
    }
    function askAI(container,raw){
      if(!window.AdaConversation)return;
      const ask=action('askAI',()=>change('ai',raw));
      ask.classList.add('ag-talk');container.prepend(ask);
    }
    function localResult(hit,raw,index=0) {
      theme='work';question=raw;step=index;
      const turn=el('div','turn');turn.setAttribute('aria-live','polite');
      body.replaceChildren(turn);turn.append(el('div','request',raw));
      const buttons=el('div','choices');
      if(hit.film) {
        const first=films.find(f=>f.id===hit.film);
        const ids=[first.id,...first.related];
        const film=films.find(f=>f.id===ids[index%ids.length]);
        const label=f=>f.titles?.[['tr','en','de'].indexOf(lang())]||f.title;
        const show=(f,k)=>card(k,label(f),f.credit,f.href);
        turn.append(el('p','reply',film.notes[['tr','en','de'].indexOf(lang())]),show(film,'film'));
        if(film.id==='home'){
          turn.append(card('soundtrack','Somewhere in My Memory','John Williams · Apple Music Classical','https://classical.music.apple.com/de/album/1049526462'));
        }
        const next=films.find(f=>f.id===ids[(index+1)%ids.length]);
        turn.append(show(next,'pair'));
        buttons.append(action('similar',more));
      }else if(hit.station!==undefined) {
        const i=hit.station;
        turn.append(el('p','reply',tr('tune')));
        stationLink(turn,i);
      }else if(hit.note){
        const n=hit.note;
        turn.append(card('title',n.titles[lang()],n.decks[lang()],n.href+'?lang='+lang(),n.img));
      }else{
        turn.append(card(hit.key,hit.title,hit.credit,hit.href));
      }
      askAI(buttons,raw);
      buttons.append(action('reset',reset));body.append(buttons);body.scrollTop=0;
    }
    function stationLink(container,i){
      const code=['A1','A2','A3','B1','B2','B3'][i];
      const link=card('jukebox',stations[i],code,'jukebox.html?lang='+lang()+'&station='+code);
      link.addEventListener('click',event=>{
        const host=document.getElementById('jukebox');
        if(!host?.shadowRoot||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
        event.preventDefault();dialog.close();
        host.dispatchEvent(new CustomEvent('rd:station',{detail:code}));
        host.scrollIntoView({block:'start'});
        host.shadowRoot.getElementById('play')?.focus({preventScroll:true});
      });
      container.append(link);
    }
    function fromCatalogue(raw,index=0){
      const hit=lookup(raw);
      if(!hit)return false;
      localResult(hit,raw,index);return true;
    }

    function more() {
      if(theme==='work'&&lookup(question)?.film){fromCatalogue(question,step+1);return;}
      if(!validTopic(theme)) return reply('surprise');
      step++;
      reply(theme,question,true);
    }
    function reply(kind,request,continueTurn=false) {
      if(!continueTurn)step=kind==='surprise'?Math.floor(Math.random()*themes.surprise.length):0;
      theme=kind;
      question=(request||tr(kind)).slice(0,160);
      const turn=el('div','turn');turn.setAttribute('aria-live','polite');
      body.replaceChildren(turn);
      turn.append(el('div','request',question));
      body.scrollTop=0;
      if(!validTopic(kind)) {
        turn.append(el('p','reply',tr('other')));
        const options=el('div','choices');
        for(const topic of ['art','cinema','music','literature']) options.append(action(topic,()=>reply(topic)));
        askAI(options,question);
        const external=el('a','link',tr('searchOutside'));
        external.href='https://'+lang()+'.wikipedia.org/wiki/Special:Search?search='+encodeURIComponent(question);
        external.target='_blank';external.rel='noopener noreferrer';
        body.append(options,external,el('p','detail',tr('searchHint')),button('reset','link',reset));
        return;
      }
      turn.append(el('p','reply',tr(themes[kind]?kind+'Reply':'topicReply')));
      const {note,book,song}=choose(kind,step,window.adaReaderNotes||[],window.adaReaderBooks?.()||[],question);
      if(note) {
        const noteUrl=note.href+'?lang='+lang();
        turn.append(card('title',note.titles[lang()],note.decks[lang()],noteUrl,note.img));
      }else turn.append(card('title',tr('archive'),'','notes.html?lang='+lang()));
      if(book)turn.append(card('book',book.title,book.author,book.href));
      turn.append(card('song',...song));
      if(kind==='music'||kind==='jazz')stationLink(turn,kind==='jazz'?1:0);
      const buttons=el('div','choices');
      buttons.append(action('again',more),action('reset',reset));
      if(request&&window.AdaConversation)buttons.append(action('askAI',()=>change('ai',question)));
      body.append(buttons);
      if(kind!=='surprise') {
        const remember=button(savedTheme()===kind?'forget':'save','link',()=>{
          try{
            if(savedTheme()===kind)localStorage.removeItem(memory);
            else localStorage.setItem(memory,kind);
            remember.textContent=tr(savedTheme()===kind?'forget':'save');
          }catch{remember.textContent=tr('noSave');}
        });
        body.append(remember);
      }
      body.scrollTop=0;
      if(document.activeElement!==input)buttons.firstElementChild.focus({preventScroll:true});
    }
    function reset(){theme='';step=0;question='';start();input.focus();}
    if(theme==='work'&&fromCatalogue(question,step))return;
    if(theme)reply(theme,question,true);else start();
  }
  function guide() {
    const select=el('select','select');
    select.setAttribute('aria-label',tr('select'));
    const first=el('option','',tr('select'));first.value='';
    select.append(first);
    for(const entry of [...cities].sort((a,b)=>a.name.localeCompare(b.name,lang()))) {
      const o=el('option','',entry.name);o.value=entry.name;
      select.append(o);
    }
    const locate=button('locate','locate',locateOnce);
    const results=el('div','results');results.setAttribute('aria-live','polite');
    const inputs=el('div','inputs');inputs.append(select,locate);
    body.append(el('h3','question',tr('where')),inputs,el('p','detail',tr('geo')),results);
    foot.append(el('p','detail',tr('confirm')));
    function showCity(value,notice) {
      ++locationTicket;
      locate.disabled=false;locate.textContent=tr('locate');
      city=value;
      select.value=city?.name||'';
      results.replaceChildren();
      if(notice)results.append(el('p','reply',tr(notice)));
      if(!city)return;
      const row=el('div','row');
      row.append(el('h3','city',city.name),button('addCity','link',()=>change('weekend')));
      results.append(row);
      if(live(city.pick)) {
        const pick=city.pick;
        results.append(el('p','tip',pick.tip[lang()]),exhibition(city));
      } else results.append(card('arts',city.art[0],'',city.art[1]));
      results.append(card('calendar',city.events[0],'',city.events[1]),card('stop',city.books[0],'',city.books[1]));
      if(returnToWeekend) change('weekend');
    }
    select.addEventListener('change',()=>showCity(cities.find(c=>c.name===select.value)));
    function locateOnce() {
      const ticket=++locationTicket;
      locate.disabled=true; locate.textContent=tr('locating');
      const current=()=>ticket===locationTicket&&dialog.open&&page==='city';
      const failed=()=>{if(current())showCity(null,'denied');};
      try {
        navigator.geolocation.getCurrentPosition(position=>{
          if(!current())return;
          const guide=closest(position.coords);
          showCity(guide,guide?'':'far');
        },failed,{enableHighAccuracy:false,timeout:9000,maximumAge:0});
      } catch {failed();}
    }
    if(city)showCity(city);
  }
  function exhibition(place) {
    const pick=place?.pick||weekly.exhibit;
    const credit=place?place.art[0]+' · '+place.name:pick.credit;
    const until=pick.until?' · '+tr('until')+' '+formatDate(pick.until):'';
    return card(pick.until?'exhibit':'permanent',pick.title,credit+until,pick.href);
  }
  function edit() {
    const today=day();
    const archived=Date.parse(today)-Date.parse(weekly.friday)>=7*86400000;
    const header=el('div','edition');
    header.append(el('small','kind',(archived?tr('previous'):tr('weekly'))+' · '+formatDate(weekly.friday)),el('h3','question',tr('edit')));
    const local=city && live(city.pick,today);
    const content=el('div','week');
    const book=weekly.books[lang()];
    content.append(card('book',book.title,book.author,book.href),card('film',weekly.film.title,weekly.film.credit,weekly.film.href));
    if(local) content.append(exhibition(city));
    else if(live(weekly.exhibit,today))content.append(exhibition());
    else if(city)content.append(card('arts',city.art[0],city.name,city.art[1]));
    else content.append(button('nearby','chip',()=>change('city')));
    content.append(card('song',weekly.song.title,weekly.song.credit,weekly.song.href),card('find',weekly.find.title,weekly.find.credit,weekly.find.href));
    body.append(header,el('p','intro',weekly.intro[lang()]),content);
    if(city) {
      if(!local) body.append(card('calendar',city.events[0],city.name,city.events[1]));
      const swap=action('select',()=>{city=null;returnToWeekend=true;change('city');});
      foot.append(swap);
    }else{
      foot.append(action('change',()=>{returnToWeekend=true;change('city');}));
    }
  }
})();
