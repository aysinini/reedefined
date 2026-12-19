(() => {
  'use strict';
  const copy = {
    tr:{
      role:'Yapay zekâ editörü', open:'Ada’ya danış', close:'Ada’yı kapat',
      welcome:'Bugün ne yazmak istersin?',
      intro:'Bir fotoğraf, yarım kalmış bir not ya da kaydettiğin bir paylaşım… İstersen birlikte bir yazı fikri bulalım. Yalnızca senin seçtiklerine bakarım.',
      task:'Nereden başlayalım?', ideas:'Bir yazı fikri bulalım', chat:'Biraz sohbet edelim',
      review:'Metnin akışına bakalım', copy:'Yazım ve anlatımı düzeltelim', titles:'Başlık ve spot bulalım',
      adapt:'Başka bir dile uyarlayalım', evidence:'İddiaları kaynaklarla karşılaştıralım',
      prompts:{
        ideas:'Bana üç yazı fikri öner. Eklediğim bir şey varsa ondan ilham al.',
        chat:'Aklından ne geçiyor?', review:'Yazımın neresi merak uyandırıyor, nerede ritmi düşüyor?',
        copy:'Sesimi koruyarak bu bölümü düzelt ve nedenini açıkla.',
        titles:'Bu yazıya üç farklı başlık ve spot öner.',
        adapt:'Bu bölümü hangi dile uyarlayalım?',
        evidence:'Metindeki hangi iddiaları eklediğim kaynak destekliyor? Neler belirsiz?'
      },
      question:'Ada’ya mesajın', tip:'Yazından bir bölüm seçip yanındaki Ada düğmesine basabilirsin.',
      sourceTip:'Kaynak metnini not olarak ekle. Ada bağlantıları açamaz ve internette arama yapmaz.',
      photo:'+ Fotoğraf', notes:'+ Not veya paylaşım', body:'+ Yazı metni', excerpt:'Eklediğin bölüm',
      noteLabel:'Notunu, paylaşımını veya kaynak metnini buraya yapıştır.', txt:'Metin dosyası seç (.txt)',
      remove:'Kaldır', settings:'Yazı tercihlerim', preference:'Üslubunla ilgili neyi bilmemi istersin?',
      remember:'Bu tercihi bu tarayıcıda hesabım için hatırla.', erase:'Tercihimi sil',
      include:'Son sorumu ve Ada’nın yanıtını da ekle.', notice:'Sadece mesajın, eklediklerin ve varsa üslup tercihin Anthropic’e gönderilir. Arşivin ve hesapların taranmaz. Sohbeti temizlemek gönderilenleri geri almaz.',
      consent:'Bu istek için paylaşmayı kabul ediyorum.', send:'Ada’ya gönder', clear:'Sohbeti ve ekleri temizle',
      empty:'Önce bir mesaj yaz veya içerik ekle.', need:'Önce yazından bir bölüm seç veya metnini ekle.',
      noBody:'Yazı alanı boş.', long:'En fazla 6.000 karakterlik bir bölüm seç.',
      photoError:'En fazla 3 fotoğraf seçebilirsin. Her biri JPEG, PNG veya WebP biçiminde ve en fazla 10 MB olmalı.',
      noteError:'En fazla 4.000 karakterlik bir düz metin dosyası seç.', loading:'Ek hazırlanıyor…',
      waiting:'Ada okuyor…', cleared:'Sohbet ve ekler bu sayfadan silindi.', erased:'Üslup tercihin silindi.',
      storage:'Tarayıcıdaki tercihlere erişilemedi.', proposal:'Ada’nın önerisi', apply:'Seçime uygula',
      skip:'Öneriyi geç', applied:'Uygulandı. Değişikliği saklamak için taslağını kaydet.',
      stale:'Yazı değişti. Bölümü yeniden seç.', auth:'Yazar hesabınla yeniden giriş yap.',
      invalid:'Gönderilecek metni ve ekleri kontrol et.', unavailable:'Ada şu an yanıt veremiyor. Biraz sonra tekrar dene.',
      daily:'Bugünkü 12 istek hakkını kullandın.', burst:'Bir dakikada en fazla 3 istek gönderebilirsin.',
      capacity:'Derginin günlük istek sınırına ulaşıldı. Yarın tekrar dene.', unsaved:'Kaydedilmedi',
      savedStyle:'Üslup tercihin eklenecek.', adviceOnly:'Bu bölümü okuyabilirim. Doğrudan düzeltme için tek paragrafta en fazla 1.500 karakter seç.'
    },
    en:{
      role:'AI editor',open:'Ask Ada',close:'Close Ada',welcome:'What would you like to write about today?',
      intro:'A photo, an unfinished note, a post you saved… Shall we look for a story together? I’ll only look at what you choose to share.',
      task:'Where shall we start?',ideas:'Find a story idea',chat:'Talk it through',review:'Review the flow',
      copy:'Proofread a passage',titles:'Find a headline and deck',adapt:'Adapt to another language',
      evidence:'Compare claims with sources',
      prompts:{
        ideas:'Suggest three story ideas, drawing on any material I’ve shared.',chat:'What’s on your mind?',
        review:'Where does this piece draw you in, and where does it lose momentum?',
        copy:'Edit this passage in my voice and explain your changes.',titles:'Suggest three headline and deck pairs.',
        adapt:'Which language should we adapt this for?',evidence:'Which claims does the supplied source support? What still needs checking?'
      },
      question:'Message to Ada',tip:'Select a passage in your piece and tap Ada beside it.',
      sourceTip:'Add the source text as a note. Ada can’t open links or search the web.',
      photo:'+ Photo',notes:'+ Note or post',body:'+ Article text',excerpt:'Attached passage',
      noteLabel:'Paste a note, post or source excerpt.',txt:'Choose text file (.txt)',remove:'Remove',
      settings:'Writing preferences',preference:'What should I know about your voice?',
      remember:'Remember this preference for my account in this browser.',erase:'Delete preference',
      include:'Include my last question and Ada’s reply.',notice:'Only your message, attachments and any style preference go to Anthropic. No account or archive is scanned. Clearing the chat can’t recall sent material.',
      consent:'I agree to share this for this request.',send:'Send to Ada',clear:'Clear chat and attachments',
      empty:'Write a message or attach something first.',need:'Select a passage or attach your writing first.',
      noBody:'Your article is empty.',long:'Choose up to 6,000 characters.',
      photoError:'Choose up to 3 JPEG, PNG or WebP photos, each up to 10 MB.',noteError:'Choose a plain text file up to 4,000 characters.',
      loading:'Preparing attachment…',waiting:'Ada is reading…',cleared:'Chat and attachments removed from this page.',
      erased:'Style preference deleted.',storage:'Couldn’t access browser preferences.',proposal:'Ada’s suggestion',
      apply:'Apply to selection',skip:'Dismiss',applied:'Applied. Save your draft to keep this change.',
      stale:'This passage has changed. Select it again.',auth:'Please sign in again as a writer.',
      invalid:'Check your text and attachments.',unavailable:'Ada can’t reply right now. Please try again later.',
      daily:'You’ve used today’s 12 requests.',burst:'You can send 3 requests per minute.',
      capacity:'The magazine has reached its daily limit. Try again tomorrow.',unsaved:'Unsaved',
      savedStyle:'Your style preference will be included.',adviceOnly:'For direct edits select up to 1,500 characters within a paragraph. I can still give feedback on this passage.'
    },
    de:{
      role:'KI-Redakteurin',open:'Ada fragen',close:'Ada schließen',welcome:'Worüber möchtest du heute schreiben?',
      intro:'Ein Foto, eine angefangene Notiz, ein gespeicherter Beitrag … Suchen wir gemeinsam nach einer Geschichte? Ich sehe mir nur an, was du mit mir teilen möchtest.',
      task:'Wo fangen wir an?',ideas:'Eine Schreibidee finden',chat:'Eine Idee besprechen',review:'Den Lesefluss prüfen',
      copy:'Eine Passage korrigieren',titles:'Titel und Vorspann finden',adapt:'In eine andere Sprache übertragen',
      evidence:'Aussagen mit Quellen abgleichen',
      prompts:{
        ideas:'Schlag mir drei Schreibideen vor. Lass dich von meinen Anhängen inspirieren, falls es welche gibt.',chat:'Was geht dir durch den Kopf?',
        review:'Was weckt Interesse, wo stockt der Text?',copy:'Korrigiere diese Passage in meinem Stil und begründe deine Änderungen.',
        titles:'Schlag drei Titel mit jeweils einem Vorspann vor.',adapt:'In welche Sprache soll ich die Passage übertragen?',
        evidence:'Welche Aussagen belegt die beigefügte Quelle? Welche Fragen bleiben offen?'
      },
      question:'Nachricht an Ada',tip:'Markiere eine Textstelle und tippe daneben auf Ada.',
      sourceTip:'Füge die Quelle als Notiz ein. Ada kann keine Links öffnen oder im Internet suchen.',
      photo:'+ Foto',notes:'+ Notiz oder Beitrag',body:'+ Artikeltext',excerpt:'Deine Textstelle',
      noteLabel:'Füge deine Notiz, deinen Beitrag oder einen Quellenauszug ein.',txt:'Textdatei wählen (.txt)',remove:'Entfernen',
      settings:'Schreibstil',preference:'Was sollte ich über deinen Stil wissen?',
      remember:'Für mein Konto in diesem Browser merken.',erase:'Stilhinweis löschen',
      include:'Meine letzte Frage und Adas Antwort mitsenden.',notice:'Nur deine Nachricht, Anhänge und ggf. dein Stilhinweis gehen an Anthropic. Konten und Archive werden nicht durchsucht. Gesendete Inhalte lassen sich durch Löschen des Chats nicht zurückrufen.',
      consent:'Ich stimme der Weitergabe für diese Anfrage zu.',send:'An Ada senden',clear:'Chat und Anhänge entfernen',
      empty:'Schreib zuerst eine Nachricht oder füge etwas hinzu.',need:'Markiere eine Passage oder füge einen Text hinzu.',
      noBody:'Dein Textfeld ist leer.',long:'Wähle bis zu 6.000 Zeichen aus.',
      photoError:'Wähle bis zu 3 Fotos als JPEG, PNG oder WebP mit jeweils maximal 10 MB.',
      noteError:'Wähle eine reine Textdatei mit bis zu 4.000 Zeichen.',loading:'Anhang wird vorbereitet…',waiting:'Ada liest …',
      cleared:'Chat und Anhänge von dieser Seite entfernt.',erased:'Stilhinweis gelöscht.',
      storage:'Kein Zugriff auf die Browsereinstellungen.',proposal:'Adas Vorschlag',apply:'Auf Auswahl anwenden',skip:'Verwerfen',
      applied:'Übernommen. Speichere deinen Entwurf, um die Änderung zu behalten.',
      stale:'Die Textstelle hat sich geändert. Markiere sie erneut.',auth:'Melde dich erneut mit deinem Autorenkonto an.',
      invalid:'Überprüfe deinen Text und die Anhänge.',unavailable:'Ada kann gerade nicht antworten. Versuche es später erneut.',
      daily:'Du hast deine 12 Anfragen für heute verbraucht.',burst:'Du kannst 3 Anfragen pro Minute senden.',
      capacity:'Das Tageslimit des Magazins ist erreicht. Versuche es morgen noch einmal.',unsaved:'Nicht gespeichert',
      savedStyle:'Dein Stilhinweis wird mitgesendet.',adviceOnly:'Für direkte Änderungen markiere bis zu 1.500 Zeichen in einem Absatz. Feedback zu dieser Passage ist möglich.'
    }
  };

  // Decode, resize and re-encode on the device. Never send the original file,
  // filename, EXIF data or an account URL to the model.
  async function jpeg(file) {
    if (!['image/jpeg','image/webp','image/png'].includes(file.type) || file.size > 10 * 1024 * 1024) throw Error();
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const scale = Math.min(1, 900 / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      for (const q of [.82,.68,.48,.32]) {
        const data = canvas.toDataURL('image/jpeg',q);
        if (data.startsWith('data:image/jpeg;base64,') && data.length <= 320000) return data;
      }
      throw Error();
    } finally { URL.revokeObjectURL(url); }
  }

  window.initAda = (client, writer) => {
    const $ = id => document.getElementById('ada-' + id);
    const panel = document.getElementById('ada');
    if (!panel || !writer || panel.dataset.ready) return;
    panel.dataset.ready = 'true';
    const article = document.getElementById('col-body');
    const layout = panel.closest('main');
    const openers = document.querySelectorAll('[data-ada-open]');
    const mobile = matchMedia('(max-width:950px)');
    const storageKey = 'rd-ada-style-v1:' + writer;
    const lang = () => Object.hasOwn(copy, document.documentElement.lang) ? document.documentElement.lang : 'en';
    const t = key => copy[lang()][key];
    let images = [], selection = null, previous = '', state = '', generation = 0, active = true;
    const busy = () => $('fields').disabled;
    const inform = key => {
      state = key;
      $('state').textContent = key ? t(key) : '';
      if (key && panel.open) $('scroll').scrollTop = $('scroll').scrollHeight;
    };
    function label(node, key) {
      node.dataset.ada = key;
      node.textContent = t(key);
    }
    function revoke() {
      $('consent').checked = false;
      $('send').disabled = true;
    }
    function refresh() {
      document.querySelectorAll('[data-ada]').forEach(n => n.textContent = t(n.dataset.ada));
      panel.querySelectorAll('[data-ada-label]').forEach(n => n.setAttribute('aria-label', t(n.dataset.adaLabel)));
      $('question').placeholder = t('prompts')[$('task').value];
      $('tip').textContent = t($('task').value === 'evidence' ? 'sourceTip' :
        selection && (!selection.node || selection.text.length > 1500) ? 'adviceOnly' : 'tip');
      $('state').textContent = state ? t(state) : '';
    }
    new MutationObserver(() => { revoke(); refresh(); })
      .observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
    function open() {
      if (!active || panel.open) return;
      layout.classList.add('ada-on');
      openers.forEach(b => b.setAttribute('aria-expanded', 'true'));
      if (mobile.matches) panel.showModal();
      else panel.show();
      $('close').focus({preventScroll:true});
      if (!mobile.matches && panel.getBoundingClientRect().top < 0) panel.scrollIntoView({block:'start'});
    }
    function close() {
      if (!panel.open) return;
      panel.close();
      layout.classList.remove('ada-on');
      openers.forEach(b => b.setAttribute('aria-expanded', 'false'));
      revoke();
    }
    openers.forEach(button => {button.hidden = false; button.onclick = open;});
    panel.oncancel = event => {event.preventDefault(); close();};
    $('close').onclick = close;
    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape') {event.stopPropagation(); event.preventDefault(); close();}
    });
    mobile.addEventListener('change', () => {if (panel.open) { close(); open(); }});
    $('form').addEventListener('input', event => {
      if (event.target !== $('consent')) revoke();
      if (state && !busy()) inform('');
    });
    $('consent').onchange = () => { $('send').disabled = !$('consent').checked; };
    $('task').onchange = () => { revoke(); refresh(); };

    // Only a writer-entered preference can persist. The message and media never do.
    const styleHint = document.createElement('p');
    styleHint.className = 'ada-fine';
    $('settings').after(styleHint);
    function hint() {
      styleHint.hidden = !$('preference').value.trim();
      label(styleHint, 'savedStyle');
    }
    function remember() {
      try {
        if ($('remember').checked && $('preference').value.trim()) {
          localStorage.setItem(storageKey, $('preference').value);
        } else localStorage.removeItem(storageKey);
      } catch { $('remember').checked = false; inform('storage'); return false; }
      return true;
    }
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) { $('preference').value = saved.slice(0,400); $('remember').checked = true; }
    } catch { inform('storage'); }
    hint();
    $('preference').oninput = () => { hint(); if ($('remember').checked) remember(); };
    $('remember').onchange = remember;
    $('erase').onclick = () => {
      $('preference').value = ''; $('remember').checked = false;
      hint(); revoke();
      if (remember()) inform('erased');
    };

    function attach(part) {
      revoke();
      selection = part;
      $('selection').hidden = !part;
      $('selection').querySelector('blockquote').textContent = part?.text || '';
      if (part && $('task').value === 'ideas') $('task').value = 'review';
      if (part && !busy()) inform('');
      refresh();
    }
    $('forget-selection').onclick = () => attach(null);
    $('body').onclick = () => {
      const text = getBodyPlainText();
      if (!text || text.length > 6000) return inform(text ? 'long' : 'noBody');
      attach({text});
    };
    // Capture only when the author presses Ada in the selection toolbar.
    const pick = $('pick');
    function showPick() {
      const s = getSelection();
      pick.hidden = true;
      if (!active || busy() || !s?.rangeCount || s.isCollapsed ||
          !article.contains(s.getRangeAt(0).commonAncestorContainer)) return;
      const link = document.getElementById('link-selection-btn');
      const r = link.getBoundingClientRect();
      if (!r.width) return;
      pick.hidden = false;
      const left = r.right + 5 + pick.offsetWidth < innerWidth ? r.right + 5 : r.left - pick.offsetWidth - 5;
      pick.style.left = Math.max(4,left) + 'px';
      pick.style.top = r.top + 'px';
    }
    document.addEventListener('selectionchange', showPick);
    pick.onclick = () => {
      const s = getSelection();
      if (!s?.rangeCount || busy()) return;
      const range = s.getRangeAt(0);
      if (!article.contains(range.commonAncestorContainer)) return;
      const text = s.toString();
      const node = range.startContainer;
      const start = range.startOffset, end = range.endOffset;
      const canApply = node === range.endContainer && node.nodeType === Node.TEXT_NODE &&
        node.data.slice(start,end) === text && !node.parentElement.closest('a');
      s.removeAllRanges();
      open();
      if (!text.trim() || text.length > 6000) return inform(text.trim() ? 'long' : 'need');
      attach(canApply ? {text,node,start,end,original:node.data} : {text});
      $('task').value = 'copy';
      refresh();
      $('selection').scrollIntoView({block:'nearest'});
      $('task').focus({preventScroll:true});
    };
    function renderImages() {
      const box = $('photos');
      box.replaceChildren();
      images.forEach((url,i) => {
        const item = document.createElement('div'), pic = new Image(), remove = document.createElement('button');
        pic.src = url;
        pic.alt = t('photo').slice(2) + ' ' + (i+1);
        remove.type = 'button';
        label(remove,'remove');
        remove.onclick = () => { images.splice(i,1); renderImages(); revoke(); };
        item.append(pic,remove);
        box.append(item);
      });
    }
    $('photo').onclick = () => $('files').click();
    $('txt').onclick = () => $('file').click();
    const notes = show => {
      $('reference').hidden = !show;
      $('notes').setAttribute('aria-expanded', String(show));
      if (show) $('note').focus();
      else $('note').value = '';
      revoke();
    };
    $('notes').onclick = () => notes(true);
    $('forget-note').onclick = () => notes(false);
    async function readFiles(input, photos) {
      const files = Array.from(input.files);
      input.value = '';
      if (!files.length || busy()) return;
      const id = ++generation;
      revoke(); $('fields').disabled = true; inform('loading');
      try {
        if (photos) {
          if (images.length + files.length > 3) throw Error();
          const prepared = [];
          for (const file of files) {
            prepared.push(await jpeg(file));
            if (id !== generation) return;
          }
          images.push(...prepared); renderImages();
        } else {
          const f = files[0];
          if (!/\.txt$/i.test(f.name) || f.size > 16000) throw Error();
          const text = await f.text();
          const next = [$('note').value,text].filter(Boolean).join('\n');
          if (id !== generation) return;
          if (!text.trim() || next.length > 4000 || text.includes('\0')) throw Error();
          $('note').value = next;
        }
        inform('');
      } catch { if (id === generation) inform(photos ? 'photoError' : 'noteError'); }
      finally { if (id === generation) $('fields').disabled = false; }
    }
    $('files').onchange = () => readFiles($('files'),true);
    $('file').onchange = () => readFiles($('file'),false);

    function resetInputs() {
      images = []; renderImages(); notes(false); attach(null);
      $('question').value = ''; $('include').checked = false;
    }
    function clear() {
      generation++;
      resetInputs(); previous = '';
      $('fields').disabled = false; $('log').replaceChildren(); $('start').hidden = false;
      $('follow').hidden = true; $('task').value = 'ideas'; $('settings').open = false;
      if (!$('remember').checked) $('preference').value = '';
      hint(); refresh(); inform('cleared');
    }
    $('clear').onclick = clear;
    function leave() {
      active = false; close(); clear(); pick.hidden = true;
      $('preference').value = ''; openers.forEach(b => b.hidden = true);
    }
    client.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || (session && session.user.id !== writer)) leave();
    });
    window.addEventListener('pagehide', leave);
    window.addEventListener('pageshow', async event => {
      if (!event.persisted) return;
      const {data:{session}} = await client.auth.getSession();
      if (session?.user.id !== writer) { location.replace('portal.html'); return; }
      active = true;
      $('remember').checked = false;
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) { $('preference').value = saved.slice(0,400); $('remember').checked = true; }
      } catch { inform('storage'); }
      hint(); openers.forEach(b => b.hidden = false);
    });


    function add(parent,tag,text) {
      const item = document.createElement(tag);
      item.textContent = text;
      parent.append(item);
      return item;
    }
    function display(message, answer, part, language) {
      $('start').hidden = true;
      const turn = document.createElement('article');
      add(turn,'p',message).className = 'ada-user';
      add(turn,'strong','Ada');
      add(turn,'p',answer.reply).lang = language;
      const proposed = answer.replacement;
      if (part && proposed?.trim() && proposed !== part.text) {
        const card = add(turn,'div','');
        card.className = 'ada-suggestion';
        label(add(card,'b',''),'proposal');
        add(card,'blockquote',part.text);
        add(card,'p',proposed);
        if (part.node && !/[\n\r]/.test(proposed)) {
          const apply = add(card,'button','');
          label(apply,'apply');
          apply.onclick = () => {
            if (!active || !article.contains(part.node) || part.node.data !== part.original) {
              apply.disabled = true;
              return inform('stale');
            }
            // Never insert HTML or split a paragraph. Existing draft/save handlers
            // and the writer's explicit publish flow remain in control.
            getSelection().removeAllRanges();
            part.node.replaceData(part.start,part.end-part.start,proposed);
            article.dispatchEvent(new Event('input',{bubbles:true}));
            clearTimeout(draftTimer);
            document.getElementById('draft-status').textContent = t('unsaved');
            card.remove();
            inform('applied');
          };
        }
        const skip = add(card,'button','');
        label(skip,'skip');
        skip.onclick = () => card.remove();
      }
      $('log').append(turn);
      turn.scrollIntoView({block:'start'});
    }
    $('form').onsubmit = async event => {
      event.preventDefault();
      if (!active || busy() || !$('consent').checked) return;
      const task = $('task').value;
      const custom = $('question').value.trim(), note = $('note').value.trim();
      const last = $('include').checked ? previous : '';
      const part = selection;
      if (!custom && (['chat','adapt'].includes(task) || (task !== 'ideas' && !note && !part && !images.length && !last))) {
        revoke(); inform('empty'); $('question').focus(); return;
      }
      if (['copy','review','adapt','evidence'].includes(task) && !part && !note && !custom) return inform('need');
      const message = custom || t('prompts')[task];
      const id = ++generation;
      const body = {writer, lang:lang(), task, consent:true, message, note, passage:part?.text || '',
        preference:$('preference').value.trim(), previous:last, images:images.map(url=>url.split(',')[1])};
      $('fields').disabled = true; revoke(); inform('waiting');
      try {
        const {data:{session}} = await client.auth.getSession();
        if (generation !== id) return;
        if (session?.user.id !== writer) { leave(); return; }
        const {data, error} = await client.functions.invoke('ada-editor', {
          body, headers:{Authorization:'Bearer ' + session.access_token}
        });
        if (generation !== id) return;
        if (error || typeof data?.reply !== 'string' || !data.reply.trim() || typeof data.replacement !== 'string') {
          const response = error?.context;
          const result = await response?.json?.().catch(()=>null);
          if (generation !== id) return;
          const code = result?.error;
          return inform(['auth','burst','daily','capacity','invalid'].includes(code) ? code :
            [401,403].includes(response?.status) ? 'auth' : 'unavailable');
        }
        previous = (message + '\nAda: ' + data.reply).slice(0,4000);
        resetInputs(); $('task').value = 'chat'; $('follow').hidden = false;
        refresh(); inform(''); display(message, data, part, body.lang);
      } catch { if (id === generation) inform('unavailable'); }
      finally { if (id === generation) $('fields').disabled = false; }
    };
    refresh();
    if (location.hash === '#ada' || new URLSearchParams(location.search).get('ada') === '1') open();
  };
})();

