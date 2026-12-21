// The Undiscovered · public first appearances and Ada's writing exercises
(() => {
  'use strict';
  const copy = {
    tr: {
      title:'Yeni Kalemler', debut:'Bu sayıda ilk kez', workshop:'Ada’nın yazı atölyesi',
      intro:'İlk sayımızda seni yeni yazarlarla tanıştıracağız. O zamana kadar ilk cümle bizden, devamı senden.',
      invite:'Her sayıda yeni yazarlara yer açıyoruz. Bir başlangıç seç, gerisini sen yaz.',
      about:'Reedefined’da ilk kez yazıyorlar. Önce birkaç satır oku, sonra yazarı keşfet. Takipçi sayısı sıralamayı etkilemez.',
      prompt:'İlk cümle', excerpt:'Yazıdan', more:'Yazarı keşfet', story:'Yazıyı oku',
      follow:'Yazarın profiline git ve yazılarını dergine eklemek için takip et.', profile:'Yazarın profili', join:'Reedefined’da yaz', desk:'Ada’yla geliştir',
      previous:'Önceki', next:'Sonraki', deadline:'Son gönderim', release:'İlk sayı',
      ask:'Bu cümleden yola çıkarak kendi hikâyemi bulmama yardım et. Bana tek bir soru sor.',
      byAda:'Ada’nın seçkisi', pair:'Yazının ardından', listen:'Dinle', read:'Oku',
      starters:[
        ['İlk kez o sabah, ben daha sipariş vermeden kahvemi getirdiler.', 'Bir şehre ait olduğunu hangi küçük ayrıntıdan anladın?'],
        ['Babamın plaklarını ayırırken birinin içinden benim el yazımla bir mektup çıktı.', 'Zarfın üzerindeki ismi en sona sakla.'],
        ['Bizim evde her pazar sofraya bir tabak fazla konurdu.', 'Masadakilerden yalnızca birinin bildiği bir sırrı anlat.'],
        ['Annemin yaşına geldiğim gün, o fotoğrafı bir daha çektim.', 'İki fotoğraf arasındaki tek bir farkı anlat.']
      ]
    },
    en: {
      title:'The Undiscovered', debut:'First appearances', workshop:'Ada’s writing room',
      intro:'Our first issue will introduce you to new writers. Until then, take a first line and make it yours.',
      invite:'We make room for new voices in every issue. Pick an opening line and take it from here.',
      about:'These writers are making their Reedefined debut. Read a few lines before you meet them. Follower counts play no part in the order.',
      prompt:'Opening line', excerpt:'From the piece', more:'Meet the writer', story:'Read the piece',
      follow:'Follow the writer on their profile to add their work to your magazine.', profile:'Writer’s profile', join:'Write for Reedefined', desk:'Explore with Ada',
      previous:'Previous', next:'Next', deadline:'Submit by', release:'First issue',
      ask:'Help me find my own story in this opening line. Ask me one question.',
      byAda:'Ada’s picks', pair:'After the last line', listen:'Listen', read:'Read',
      starters:[
        ['That morning, for the first time, they brought me my coffee before I ordered it.', 'What small detail told you that you belonged in a city?'],
        ['Tucked inside one of my father’s records was a letter in my own handwriting.', 'Save the name on the envelope for the last line.'],
        ['Every Sunday we set one extra place at the table.', 'Tell a secret that only one person at the table knows.'],
        ['The day I turned the age my mother was in that photograph, I took it again.', 'Describe a single difference between the two pictures.']
      ]
    },
    de: {
      title:'Neue Stimmen', debut:'Zum ersten Mal dabei', workshop:'Adas Schreibwerkstatt',
      intro:'Mit der ersten Ausgabe lernst du hier Menschen kennen, die zum ersten Mal für Reedefined schreiben. Bis dahin kommt der erste Satz von uns. Wie geht es weiter?',
      invite:'In jeder Ausgabe ist Platz für neue Stimmen. Such dir einen ersten Satz aus und schreib weiter.',
      about:'Sie schreiben zum ersten Mal für Reedefined. Lies erst ein paar Zeilen und entdecke dann, wer dahintersteckt. Die Zahl der Follower spielt dabei keine Rolle.',
      prompt:'Erster Satz', excerpt:'Leseprobe', more:'Wer schreibt hier?', story:'Beitrag lesen',
      follow:'Über das Profil kannst du dieser Person folgen und ihre Beiträge in dein Magazin aufnehmen.', profile:'Zum Profil', join:'Für Reedefined schreiben', desk:'Mit Ada weiterschreiben',
      previous:'Zurück', next:'Weiter', deadline:'Einsendeschluss', release:'Erste Ausgabe',
      ask:'Hilf mir, in diesem ersten Satz meine eigene Geschichte zu finden. Stell mir eine einzige Frage.',
      byAda:'Adas Auswahl', pair:'Nach der letzten Zeile', listen:'Hören', read:'Lesen',
      starters:[
        ['An diesem Morgen stand mein Kaffee zum ersten Mal vor mir, bevor ich ihn bestellt hatte.', 'An welcher Kleinigkeit hast du gemerkt, dass du in einer Stadt zu Hause bist?'],
        ['In einer der Plattenhüllen meines Vaters steckte ein Brief in meiner eigenen Handschrift.', 'Hebe dir den Namen auf dem Umschlag für den letzten Satz auf.'],
        ['Jeden Sonntag deckten wir für eine Person mehr.', 'Erzähl ein Geheimnis, das nur eine Person am Tisch kennt.'],
        ['Als ich so alt war wie meine Mutter auf dem Foto, stellte ich das Bild nach.', 'Beschreibe einen einzigen Unterschied zwischen den beiden Bildern.']
      ]
    }
  };

  function opening(index, lang) {
    if (typeof index !== 'string' || !/^[1-4]$/.test(index) || !Object.hasOwn(copy,lang)) return '';
    const c = copy[lang], [line, hint] = c.starters[Number(index)-1];
    return c.ask + '\n\n' + line + '\n' + hint;
  }

  function excerpt(body) {
    const text = String(body || '').trim().split(/\n\s*\n/)[0]
      .replace(/\[([^\[\]]+)\]\(https?:\/\/[^\s()]+\)/g,'$1').replace(/\s+/g,' ').trim();
    const chars = Array.from(text);
    if (chars.length <= 208) return text;
    const chunk = chars.slice(0,206).join('');
    const end = chunk.lastIndexOf(' ');
    return (end > 140 ? chunk.slice(0,end) : chunk).trimEnd() + '…';
  }

  // This public view only includes released, approved articles. Keep the
  // index light and fetch a single opening when it comes into view.
  function published(client, fields) {
    return client.from('published_contributions').select(fields).eq('is_editors_letter',false);
  }
  async function pages(make, accept) {
    for (let start=0;;start+=100) {
      const {data,error} = await make().order('id').range(start,start+99);
      if (error || !Array.isArray(data)) throw error || Error('Missing issue');
      data.forEach(accept);
      if (data.length < 100) break;
    }
  }
  async function debuts(client, issue, previous) {
    if (issue?.released !== true || !issue.launch) return [];
    const authors = new Map();
    await pages(() => published(client,'id,user_id').eq('issue',String(issue.issue)), row => {
      if (row.user_id && !authors.has(row.user_id)) authors.set(row.user_id,row.id);
    });
    if (previous) {
      const ids = [...authors.keys()];
      for (let i=0;i<ids.length;i+=40) {
        await pages(() => published(client,'user_id').in('user_id',ids.slice(i,i+40))
          .lt('issue_launch',issue.launch), row => authors.delete(row.user_id));
      }
    }
    const rows = Array.from(authors, ([user_id,id]) => ({user_id,id}));
    const start = Math.floor(Math.random()*rows.length);
    return rows.slice(start).concat(rows.slice(0,start));
  }

  const notes = {
    milk:['Ekmeğin üzerindeki ışık','The light on the bread','Das Licht auf dem Brot'],
    letter:['Mektubun son cümlesi','The last line of a letter','Die letzte Zeile eines Briefes'],
    pocket:['Bir cebe kaç ağaç sığar?','How many trees fit in a pocket?','Wie viele Bäume passen in eine Tasche?'],
    galata:['Köprüde öğle kalabalığı','The noon crowd on Galata Bridge','Mittags auf der Galatabrücke'],
    algae:['Denizin el yazısı','The sea’s handwriting','Die Handschrift des Meeres'],
    rain:['İkinci köprüde yağmur','Rain on the second bridge','Regen auf der zweiten Brücke'],
    piano:['Bir tuşa iki kere basın','Play one key twice','Eine Taste, zwei Anschläge'],
    moon:['Beyaz çizginin dönüşü','The white line returns','Die weiße Linie kehrt zurück']
  };
  const tracks = {A1:'Sunday Morning', A2:'New York After Dark', A3:'The Reading Room',
                  B1:'Paris Café', B2:'Istanbul Evenings', B3:'Vinyl Stories'};
  const pairs = {
    food:['milk','A1'], literature:['letter','A3'], fashion:['pocket','B1'], travel:['galata','B2'],
    design:['algae','A3'], art:['rain','B1'], music:['piano','B3'], nightlife:['moon','A2'],
    cinema:['rain','A2'], beauty:['pocket','B1'], astrology:['moon','A3'], culture:['letter','B2'],
    tech:['piano','A2'], sport:['galata','B3']
  };
  function pairing(category,lang) {
    const key = String(category || '').toLowerCase();
    const [page,code] = Object.hasOwn(pairs,key) ? pairs[key] : ['letter','A3'];
    return {page, code, name:tracks[code], title:notes[page][['tr','en','de'].indexOf(lang)]};
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {excerpt,opening,debuts,pairing};
    return;
  }
  function language() {
    const lang = document.documentElement.lang;
    return Object.hasOwn(copy,lang) ? lang : 'en';
  }
  function observe(paint) {
    let last = language();
    new MutationObserver(() => {
      if (last !== language()) {last = language(); paint();}
    }).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }
  function el(tag,css,text) {
    const node = document.createElement(tag);
    node.className = css;
    if (text) node.textContent = text;
    return node;
  }
  function link(label,href,css='ud-link') {
    const a=el('a',css,label+' →');
    a.href=href;
    return a;
  }
  function afterword(category) {
    const root = document.getElementById('rd-afterword');
    if (!root) return;
    function paint() {
      const lang = language(), c = copy[lang], pick = pairing(category,lang);
      const note = link(pick.title,'notes-'+pick.page+'.html?lang='+lang,'ud-pick');
      const music = link(pick.name,'jukebox.html?lang='+lang+'&station='+pick.code,'ud-pick');
      note.prepend(el('span','ud-label',c.read+' · '+t('lists.notes')));
      music.prepend(el('span','ud-label',c.listen+' · Jukebox'));
      const choices = el('div','ud-choices');
      choices.append(note,music);
      root.replaceChildren(el('div','ud-label',c.byAda),el('h2','',c.pair),choices);
      root.hidden = false;
    }
    paint();
    observe(paint);
  }
  window.RDOpenings = {opening,afterword};
  const root = document.getElementById('undiscovered');
  if (!root) return;
  const client = window.__rdHomeClient || window.__nsSb || (typeof sb !== 'undefined' && sb);
  if (!client) return;
  const anchor = document.querySelector('[data-ud-nav]');
  async function mount() {
    const issue = await loadPublicationCalendar(client);
    if (!issue) return;
    const call = publicationCalendar.find(row => row.accepting === true && !row.released && row.deadline);
    const entries = await debuts(client,issue,publicationCalendar.some(row => row.released && row.launch < issue.launch));
    const user = (await client.auth.getSession()).data?.session?.user;
    const writer = user?.user_metadata?.role === 'contrib';
    let index = 0, current = null, revealed = false, loading = false;
    const deck = el('div','ud-deck'), paper = el('div','ud-paper');
    const kicker = el('div','ud-label'), title = el('h2','ud-title'), intro = el('p','ud-intro'), dates = el('div','ud-dates');
    title.id = 'ud-title';
    const controls = el('div','ud-controls'), previous = el('button','ud-arr','←'), next = el('button','ud-arr','→');
    const count = el('span','ud-count'), label = el('span','ud-label'), actions = el('div','ud-actions');
    const passage = el('div','ud-passage'), live = el('div','ud-live');
    live.setAttribute('aria-live','polite');
    live.setAttribute('aria-atomic','true');
    previous.type = next.type = 'button';
    previous.onclick = () => move(-1);
    next.onclick = () => move(1);
    controls.append(previous,count,next);
    const row = el('div','ud-row');
    row.append(label,controls);
    live.append(passage,actions);
    deck.append(kicker,title,intro,dates);
    paper.append(row,live);
    root.replaceChildren(deck,paper);
    root.setAttribute('aria-labelledby',title.id);

    function paint() {
      live.querySelector('.ud-error')?.remove();
      const lang = language(), c = copy[lang];
      const size = entries.length || c.starters.length;
      const date = value => fmtIssueDate(value,{day:'numeric',month:'long',year:'numeric'},lang);
      title.textContent = c.title;
      if (anchor) {anchor.textContent = c.title; anchor.hidden = false;}
      kicker.textContent = current ? c.debut : c.workshop;
      intro.textContent = current ? c.about : issue.released ? c.invite : c.intro;
      dates.replaceChildren();
      if (current) dates.append(el('span','',issueMonth(lang)));
      else {
        if (call) dates.append(el('span','',c.deadline+' · '+date(call.deadline)));
        if (!issue.released) dates.append(el('span','',c.release+' · '+date(issue.launch)));
      }
      dates.hidden = !dates.childElementCount;
      controls.hidden = size < 2;
      count.textContent = String(index+1).padStart(2,'0')+' / '+String(size).padStart(2,'0');
      previous.setAttribute('aria-label',c.previous);
      next.setAttribute('aria-label',c.next);
      label.textContent = current ? tCat(current.category) || c.excerpt : c.prompt;
      const line = current ? excerpt(current.body) || current.tagline || current.title : c.starters[index][0];
      passage.replaceChildren(el('p','ud-text'+(current ? ' ud-excerpt' : ''),line));
      actions.replaceChildren();
      if (!current) {
        passage.append(el('p','ud-hint',c.starters[index][1]));
        actions.append(link(writer ? c.desk : c.join,writer ? 'editor-portal.html?ada=1&opening='+(index+1) : 'why-contribute.html'));
      } else {
        const name = current.profiles?.name?.trim() || t('mr.contributor_fallback');
        const profile = link(name,'profile.html?id='+encodeURIComponent(current.user_id),'ud-author');
        profile.setAttribute('aria-label',c.profile+' · '+name);
        const meet = el('button','ud-link',c.more+' →');
        meet.type = 'button';
        meet.onclick = () => {
          revealed = true;
          paint();
          actions.querySelector('a').focus({preventScroll:true});
        };
        if (revealed && current.title) passage.append(el('p','ud-hint',current.title));
        actions.append(revealed ? profile : meet,link(c.story,'article.html?id='+encodeURIComponent(current.id)));
        if (revealed && user?.id !== current.user_id) actions.append(el('small','ud-follow',c.follow));
      }
      root.hidden = false;
    }
    async function move(delta) {
      if (loading) return;
      loading = true;
      paper.setAttribute('aria-busy','true');
      try {
        let target = index + delta;
        while (entries.length) {
          target = (target+entries.length)%entries.length;
          const item = entries[target];
          const {data,error} = await published(client,'id,user_id,title,tagline,body,category,profiles')
            .eq('issue',String(issue.issue)).eq('user_id',item.user_id).eq('id',item.id).maybeSingle();
          if (error) throw error;
          if (data) {current=data; break;}
          entries.splice(target,1);
          if (delta < 0) target--;
        }
        if (!entries.length) {
          if (current) target = 0;
          current = null;
          const n = copy.en.starters.length;
          target = (target+n)%n;
        }
        index=target;
        revealed=false;
        paint();
      } catch {
        if (!current) root.hidden = true;
        else {
          const message = {en:'Unable to load this piece. Try again.',tr:'Yazı yüklenemedi. Tekrar dene.',de:'Der Beitrag konnte nicht geladen werden. Versuche es erneut.'};
          live.querySelector('.ud-error')?.remove();
          live.append(el('small','ud-error',message[language()]));
        }
      } finally {
        loading=false;
        paper.removeAttribute('aria-busy');
      }
    }
    await move(0);
    if (root.hidden) return;
    observe(paint);
    if (location.hash === '#undiscovered' && window.scrollY < 10) root.scrollIntoView();
  }
  mount().catch(() => {root.hidden=true;});
})();
