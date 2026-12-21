(() => {
  'use strict';
  const copy = {
    tr:{
      copy:"Yazım ve anlatımı düzeltelim",titles:"Başlık ve spot bulalım",adapt:"Başka bir dile uyarlayalım",evidence:"İddiaları kaynaklarla karşılaştıralım",
      tip:"Yazından bir bölüm seçip yanındaki Ada düğmesine basabilirsin.",sourceTip:"Kaynak metnini not olarak ekle. Ada bağlantıları açamaz ve internette arama yapmaz.",
      excerpt:"Eklediğin bölüm",noteLabel:"Notunu, paylaşımını veya kaynak metnini buraya yapıştır.",txt:"Metin dosyası seç (.txt)",remove:"Kaldır",
      remember:"Bu tercihi bu tarayıcıda hesabım için hatırla.",erase:"Tercihimi sil",
      empty:"Önce bir mesaj yaz veya içerik ekle.",noBody:"Yazı alanı boş.",long:"En fazla 6.000 karakterlik bir bölüm seç.",target:"Hangi dile uyarlamak istediğini yaz.",
      photoError:"En fazla 3 fotoğraf seçebilirsin. Her biri JPEG, PNG veya WebP biçiminde ve en fazla 10 MB olmalı.",noteError:"En fazla 4.000 karakterlik bir düz metin dosyası seç.",
      loading:"Ek hazırlanıyor…",cleared:"Sohbet ve ekler bu sayfadan silindi.",erased:"Üslup tercihin silindi.",
      storage:"Tarayıcıdaki tercihlere erişilemedi.",proposal:"Ada’nın önerisi",apply:"Seçime uygula",skip:"Öneriyi geç",applied:"Öneri metne eklendi.",
      stale:"Yazı değişti. Bölümü yeniden seç.",auth:"Yazar hesabınla yeniden giriş yap.",invalid:"Gönderilecek metni ve ekleri kontrol et.",unavailable:"Ada şu an yanıt veremiyor. Biraz sonra tekrar dene.",
      daily:"Bugünkü 12 istek hakkını kullandın.",burst:"Bir dakikada en fazla 3 istek gönderebilirsin.",capacity:"Derginin günlük istek sınırına ulaşıldı. Yarın tekrar dene.",
      adviceOnly:"Bu bölümü okuyabilirim. Doğrudan düzeltme için tek paragrafta en fazla 1.500 karakter seç.",
      role:'Yapay zekâ editörün', open:'Ada’ya danış', close:'Ada’yı kapat',
      greetings:['Günaydın','Merhaba','İyi akşamlar'], welcome:'Bugün aklında ne var?',
      ideas:'Farklı bir açı bulalım', explore:'Fotoğraflarımdan yola çıkalım', review:'Taslağımı oku', challenge:'Fikrimi sorgula',
      attach:'İçerik ekle', tools:'Editör araçları', cancel:'Bu seçimi kaldır', safe:'Yalnızca onayladıkların gönderilir.',
      chat:'Bir düşünce, bir cümle, bir soru…', reply:'Ada’ya yanıt yaz…',
      prompts:{
        chat:'Eklediklerimde gözümden kaçmış olabilecek bir ayrıntı bul.',
        ideas:'Eldeki ayrıntılardan yola çıkarak bana bir yazı açısı öner. Konuyu bulmamız gerekiyorsa bir soruyla başla.',
        review:'Yazıya nereden başlamalıyım? Nerede ritmi düşüyor?',
        challenge:'Fikrimin en zayıf noktasını bul ve onu nasıl sınayabileceğimi söyle.',
        copy:'Sesimi koruyarak bu bölümü düzelt ve nedenini açıkla.',
        titles:'Bu yazıya üç farklı başlık ve spot öner.',
        evidence:'Metindeki hangi iddiaları eklediğim kaynak destekliyor? Neler belirsiz?'
      },
      cues:{
        ideas:'Son günlerde başkalarına tekrar tekrar anlattığın bir an var mı?',
        review:'Hangi satırda durup geri döndüğümü ve yazıya hangi cümleyle başlayacağımı söyleyeyim.',
        challenge:'Bana en çok inandığın cümleyi yaz. İkna olmayan bir okurun nerede itiraz edeceğine bakalım.',
        copy:'Düzeltmemi istediğin bölümü paylaş. Sana özgü ifadeleri koruyalım.',
        titles:'Yazını veya ana fikrini paylaş. Üç ayrı başlık ve spot deneyelim.',
        adapt:'Metni ve hangi dile uyarlamak istediğini yaz.',
        evidence:'İddianı yaz, kaynaktan ilgili bölümü de not olarak ekle.'
      },
      confirm:'Gönderelim mi?', edit:'Geri dön', done:'Tamam', consent:'Onayla ve gönder',
      include:'Son sorumu ve Ada’nın yanıtını da ekle.',notice:'Onayladığında burada gördüğün içerik, seçtiğin dil ve istek türü Anthropic’e gönderilir. Sohbeti silmek gönderilenleri geri almaz.',
      photo:'Fotoğraf seç', notes:'Not veya paylaşım ekle', body:'Açık taslağın metnini ekle', settings:'Yazı tercihlerin', preference:'Üslubunla ilgili neyi bilmemi istersin?',
      waiting:'Ada okuyor…', question:'Ada’ya mesajın',send:'Ada’ya gönder', clear:'Sohbeti ve ekleri temizle', style:'Üslup tercihin', memo:'Not', picture:'Fotoğraf',
      styleNote:'Üslup notunu bir sonraki gönderimde görebilir ve değiştirebilirsin. Ortak bir cihazda bu tercihi kaydetme.',
      type:'Taslağını buraya yapıştır veya ataşla ekle…', need:'Yazından bir bölüm seç, bir not ekle veya metni buraya yaz.',
      photosCue:'Fotoğrafta başkasının fark etmeyeceği hangi ayrıntı senin için önemli?',
    },
    en:{
      copy:"Proofread a passage",titles:"Find a headline and deck",adapt:"Adapt to another language",evidence:"Compare claims with sources",
      tip:"Select a passage in your piece and tap Ada beside it.",sourceTip:"Add the source text as a note. Ada can’t open links or search the web.",
      excerpt:"Attached passage",noteLabel:"Paste a note, post or source excerpt.",txt:"Choose text file (.txt)",remove:"Remove",
      remember:"Remember this preference for my account in this browser.",erase:"Delete preference",
      empty:"Write a message or attach something first.",noBody:"Your article is empty.",long:"Choose up to 6,000 characters.",target:"Which language should I use?",
      photoError:"Choose up to 3 JPEG, PNG or WebP photos, each up to 10 MB.",noteError:"Choose a plain text file up to 4,000 characters.",
      loading:"Preparing attachment…",cleared:"Chat and attachments removed from this page.",erased:"Style preference deleted.",
      storage:"Couldn’t access browser preferences.",proposal:"Ada’s suggestion",apply:"Apply to selection",skip:"Dismiss",applied:"Suggestion applied.",
      stale:"This passage has changed. Select it again.",auth:"Please sign in again as a writer.",invalid:"Check your text and attachments.",unavailable:"Ada can’t reply right now. Please try again later.",
      daily:"You’ve used today’s 12 requests.",burst:"You can send 3 requests per minute.",capacity:"The magazine has reached its daily limit. Try again tomorrow.",
      adviceOnly:"For direct edits select up to 1,500 characters within a paragraph. I can still give feedback on this passage.",
      role:'Your AI editor', open:'Ask Ada', close:'Close Ada',
      greetings:['Good morning','Hello','Good evening'], welcome:'What’s been on your mind lately?',
      ideas:'Find my angle', explore:'Explore my photos', review:'Read my draft', challenge:'Challenge my idea',
      attach:'Attach material', tools:'Editing tools', cancel:'Clear this choice', safe:'I’ll only share what you approve.',
      chat:'A thought, a sentence, a question…', reply:'Reply to Ada…',
      prompts:{
        chat:'Find a detail I might have missed in this material.',
        ideas:'Suggest an angle based on the details I’ve shared. If we still need a subject, start with one question.',
        review:'Where would you start this piece? Where does it lose momentum?',
        challenge:'What’s the weakest point in my idea? How could I test it?',
        copy:'Edit this passage in my voice and explain your changes.',titles:'Suggest three headline and deck pairs.',
        evidence:'Which claims does the supplied source support? What still needs checking?'
      },
      cues:{
        ideas:'What’s the one moment you keep telling people about lately?',
        review:'I’ll tell you where I stopped to read twice, and which line I’d open with.',
        challenge:'Give me the sentence you believe most. Let’s see where a sceptical reader might push back.',
        copy:'Share the passage. I’ll keep an ear out for what makes it sound like you.',
        titles:'Give me the piece or its main idea. Let’s try three headlines and decks.',
        adapt:'Share the text and tell me which language you’d like it in.',
        evidence:'Tell me the claim and attach the relevant source excerpt as a note.'
      },
      confirm:'Ready to send?', edit:'Back', done:'Done', consent:'Confirm and send',
      include:'Include my last question and Ada’s reply.',notice:'When you confirm, this material, language and task go to Anthropic. Clearing the chat can’t recall sent material.',
      photo:'Choose photos', notes:'Add a note or post', body:'Attach the open draft’s text', settings:'Writing preferences', preference:'What should I know about your voice?',
      waiting:'Ada is reading…', question:'Message to Ada',send:'Send to Ada',clear:'Clear chat and attachments',style:'Your style note', memo:'Note',picture:'Photo',
      styleNote:'You can review your style note before sending. Avoid saving it on a shared device.',
      type:'Paste your draft here or attach it with the paperclip…', need:'Select a passage, attach a note or write your text here.',
      photosCue:'Which detail matters to you that someone else might miss?',
    },
    de:{
      copy:"Eine Passage korrigieren",titles:"Titel und Vorspann finden",adapt:"In eine andere Sprache übertragen",evidence:"Aussagen mit Quellen abgleichen",
      tip:"Markiere eine Textstelle und tippe daneben auf Ada.",sourceTip:"Füge die Quelle als Notiz ein. Ada kann keine Links öffnen oder im Internet suchen.",
      excerpt:"Deine Textstelle",noteLabel:"Füge deine Notiz, deinen Beitrag oder einen Quellenauszug ein.",txt:"Textdatei wählen (.txt)",remove:"Entfernen",
      remember:"Für mein Konto in diesem Browser merken.",erase:"Stilhinweis löschen",
      empty:"Schreib zuerst eine Nachricht oder füge etwas hinzu.",noBody:"Dein Textfeld ist leer.",long:"Wähle bis zu 6.000 Zeichen aus.",target:"In welche Sprache soll ich den Text übertragen?",
      photoError:"Wähle bis zu 3 Fotos als JPEG, PNG oder WebP mit jeweils maximal 10 MB.",noteError:"Wähle eine reine Textdatei mit bis zu 4.000 Zeichen.",
      loading:"Anhang wird vorbereitet…",cleared:"Chat und Anhänge von dieser Seite entfernt.",erased:"Stilhinweis gelöscht.",
      storage:"Kein Zugriff auf die Browsereinstellungen.",proposal:"Adas Vorschlag",apply:"Auf Auswahl anwenden",skip:"Verwerfen",applied:"Vorschlag übernommen.",
      stale:"Die Textstelle hat sich geändert. Markiere sie erneut.",auth:"Melde dich erneut mit deinem Autorenkonto an.",invalid:"Überprüfe deinen Text und die Anhänge.",unavailable:"Ada kann gerade nicht antworten. Versuche es später erneut.",
      daily:"Du hast deine 12 Anfragen für heute verbraucht.",burst:"Du kannst 3 Anfragen pro Minute senden.",capacity:"Das Tageslimit des Magazins ist erreicht. Versuche es morgen noch einmal.",
      adviceOnly:"Für direkte Änderungen markiere bis zu 1.500 Zeichen in einem Absatz. Feedback zu dieser Passage ist möglich.",
      role:'Deine KI-Redakteurin', open:'Ada fragen', close:'Ada schließen',
      greetings:['Guten Morgen','Hallo','Guten Abend'], welcome:'Was beschäftigt dich gerade?',
      ideas:'Einen Blickwinkel finden', explore:'Mit meinen Fotos beginnen', review:'Lies meinen Entwurf', challenge:'Hinterfrage meine Idee',
      attach:'Material hinzufügen', tools:'Redaktion', cancel:'Auswahl aufheben',safe:'Ich teile nur, was du freigibst.',
      chat:'Ein Gedanke, ein Satz, eine Frage …',reply:'Ada antworten …',
      prompts:{
        chat:'Welches Detail könnte ich hier übersehen haben?',
        ideas:'Schlag einen Blickwinkel zu meinem Material vor. Falls noch ein Thema fehlt, stell mir zuerst eine Frage.',
        review:'Wo würdest du einsteigen? Wo verliert der Text an Tempo?',
        challenge:'Wo ist meine Idee am schwächsten? Wie könnte ich sie überprüfen?',
        copy:'Korrigiere diese Passage in meinem Stil und begründe deine Änderungen.',titles:'Schlage drei Titel mit jeweils einem Vorspann vor.',
        evidence:'Welche Aussagen belegt die beigefügte Quelle? Welche Fragen bleiben offen?'
      },
      cues:{
        ideas:'Von welchem Moment erzählst du in letzter Zeit immer wieder?',
        review:'Ich sage dir, wo ich zweimal gelesen habe und mit welchem Satz ich anfangen würde.',
        challenge:'Schreib mir den Satz, von dem du am meisten überzeugt bist. Wo könnte jemand widersprechen?',
        copy:'Zeig mir die Stelle. Wir achten darauf, dass sie nach dir klingt.',
        titles:'Gib mir den Text oder die Kernidee. Wir probieren drei Titel mit Vorspann aus.',
        adapt:'Teile den Text und nenne mir die gewünschte Sprache.',
        evidence:'Nenne die Behauptung und füge die passende Textstelle aus deiner Quelle als Notiz hinzu.'
      },
      confirm:'Bereit zum Senden?', edit:'Zurück',done:'Fertig',consent:'Bestätigen und senden',
      include:'Meine letzte Frage und Adas Antwort mitsenden.',notice:'Wenn du bestätigst, gehen diese Inhalte, Sprache und Aufgabe an Anthropic. Bereits Gesendetes lässt sich nicht zurückholen.',
      photo:'Fotos auswählen', notes:'Notiz oder Beitrag hinzufügen', body:'Text des offenen Entwurfs hinzufügen', settings:'Schreibstil',preference:'Was sollte ich über deinen Stil wissen?',
      waiting:'Ada liest …',question:'Nachricht an Ada',send:'An Ada senden',clear:'Chat und Anhänge entfernen',style:'Dein Stilhinweis',memo:'Notiz',picture:'Foto',
      styleNote:'Vor dem Senden siehst du deinen Stilhinweis. Speichere ihn nicht auf gemeinsam genutzten Geräten.',
      type:'Füge deinen Entwurf hier ein oder nutze die Büroklammer …', need:'Markiere eine Passage, füge eine Notiz hinzu oder schreib den Text hier.',
      photosCue:'Welches Detail ist dir wichtig, das andere vielleicht übersehen?',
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

  window.initAda = (client, writer, fullName) => {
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
    // The local salutation is display-only, never part of a request.
    const first = typeof fullName === 'string' && !fullName.includes('@') ? fullName.trim().split(/\s+/)[0] : '';
    const name = /^[\p{L}\p{M}'’\-]{1,28}$/u.test(first) ? first : '';
    const panes = {attachments:'clip', tools:'more', settings:'options', preview:'send'};
    let view = '', task = 'chat', pending = null, returnScroll = 0;
    function label(node, key) {
      node.dataset.ada = key;
      node.textContent = t(key);
    }
    function inform(key) {
      state = key;
      $('state').textContent = key ? t(key) : '';
      panel.classList.toggle('is-thinking',key === 'waiting');
      $('clear').hidden = !!view || !(previous || selection || images.length || !$('reference').hidden ||
        key === 'waiting' || key === 'loading');
    }
    function paint() {
      const hour = new Date().getHours();
      const greeting = t('greetings')[hour < 5 || hour >= 18 ? 2 : hour < 12 ? 0 : 1];
      $('greeting').textContent = greeting + (name ? ', ' + name : '') + '.';
      const hasNote = !$('reference').hidden;
      const material = !!(selection || images.length || hasNote);
      const isChat = task === 'chat';
      const showTip = task === 'evidence' || (selection && (!selection.node || selection.text.length > 1500) && ['copy','adapt'].includes(task));
      $('start').hidden = !!(view || previous || !isChat || material);
      $('log').hidden = !!view;
      $('material').hidden = !!view || !(material || showTip);
      $('brief').hidden = !!view || (isChat && !images.length);
      $('prompt').textContent = images.length && (task==='ideas' || isChat) ? t('photosCue') : t('cues')[task] || '';
      $('mode').hidden = isChat;
      $('mode').firstElementChild.textContent = isChat ? '' : t(task);
      $('mode').setAttribute('aria-label', t('cancel') + ' · ' + t(task));
      $('tip').textContent = showTip ? t(task === 'evidence' ? 'sourceTip' : 'adviceOnly') : '';
      $('tip').hidden = !showTip;
      const needsDraft = task === 'review' && !selection && !hasNote;
      $('question').placeholder = needsDraft ? t('type') :
        task === 'adapt' ? t('cues').adapt : previous && isChat ? t('reply') : t('chat');
      $('fields').hidden = view === 'preview' || view === 'settings';
      $('safety').hidden = $('fields').hidden;
      $('approval').hidden = view !== 'preview';
      $('options').disabled = busy();
      for (const [pane,btn] of Object.entries(panes)) {
        $(pane).hidden = pane !== view;
        if (pane !== 'preview') $(btn).setAttribute('aria-expanded', String(pane === view));
      }
      for (const button of panel.querySelectorAll('[data-mode],#ada-explore,#ada-draft,#ada-material button,#ada-material textarea')) {
        button.disabled = busy();
      }
      inform(state);
    }
    function refresh() {
      document.querySelectorAll('[data-ada]').forEach(n => n.textContent = t(n.dataset.ada));
      panel.querySelectorAll('[data-ada-label]').forEach(n => {
        n.title = t(n.dataset.adaLabel);
        n.setAttribute('aria-label', n.title);
      });
      paint();
    }
    function focusQuestion() {
      if (!busy()) $('question').focus({preventScroll:true});
    }
    function show(next = '') {
      if (!view) returnScroll = $('scroll').scrollTop;
      if (next !== 'preview') {
        pending = null;
        $('include').checked = false;
        $('context').textContent = '';
        $('context').hidden = true;
        $('summary').replaceChildren();
      }
      view = next;
      paint();
      $('scroll').scrollTop = next ? 0 : returnScroll;
    }
    function back() {
      show();
      focusQuestion();
    }
    function endOfChat() {
      $('scroll').scrollTop = $('scroll').scrollHeight;
    }
    function choose(next) {
      task = next;
      state = '';
      show();
      endOfChat();
      focusQuestion();
    }
    new MutationObserver(() => {
      if (view === 'preview') show();
      refresh();
    }).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
    function open() {
      if (!active || panel.open) return;
      layout.classList.add('ada-on');
      openers.forEach(b => b.setAttribute('aria-expanded', 'true'));
      if (mobile.matches) panel.showModal();
      else panel.show();
      paint();
      fitViewport();
      if (mobile.matches) panel.focus({preventScroll:true});
      else {
        if (panel.getBoundingClientRect().top < 0) panel.scrollIntoView({block:'start'});
        focusQuestion();
      }
      resizeQuestion();
    }
    function close() {
      if (!panel.open) return;
      panel.close();
      layout.classList.remove('ada-on');
      openers.forEach(b => b.setAttribute('aria-expanded', 'false'));
      show();
    }
    openers.forEach(button => {button.hidden = false; button.onclick = open;});
    panel.oncancel = event => {event.preventDefault(); view ? back() : close();};
    $('close').onclick = close;
    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.stopPropagation(); event.preventDefault();
        if (view) back(); else close();
      }
    });
    mobile.addEventListener('change', () => {if (panel.open) { close(); open(); }});
    // A mobile keyboard can shrink the visible area without resizing the layout.
    function fitViewport() {
      const viewport = window.visualViewport;
      if (!viewport || !panel.open) return;
      if (mobile.matches && viewport.scale === 1 && viewport.height < innerHeight - 80) {
        panel.style.setProperty('--visible-height', Math.floor(viewport.height) + 'px');
        panel.style.setProperty('--visible-top', viewport.offsetTop + 'px');
      } else {
        panel.style.removeProperty('--visible-height');
        panel.style.removeProperty('--visible-top');
      }
    }
    window.visualViewport?.addEventListener('resize', fitViewport);
    window.visualViewport?.addEventListener('scroll', fitViewport);
    function resizeQuestion() {
      const input = $('question');
      if (!input.clientWidth) return;
      input.style.height = 'auto';
      input.style.height = input.scrollHeight + 'px';
    }
    window.addEventListener('resize', resizeQuestion);
    $('question').oninput = resizeQuestion;
    $('question').onkeydown = event => {
      if (event.key === 'Enter' && !event.isComposing && !event.shiftKey && (!mobile.matches || event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        if (!event.repeat) $('form').requestSubmit();
      }
    };
    $('form').addEventListener('input', event => {
      if (event.target === $('include')) return;
      if (view === 'preview') show();
      if (!busy()) inform('');
    });
    for (const pane of ['settings','tools','attachments']) {
      $(panes[pane]).onclick = () => {
        if (view === pane) return back();
        inform('');
        show(pane);
        $(pane).querySelector('button,textarea')?.focus({preventScroll:true});
      };
    }
    $('edit').onclick = $('done').onclick = back;
    $('mode').onclick = () => choose('chat');
    for (const button of panel.querySelectorAll('[data-mode]')) {
      button.onclick = () => choose(button.dataset.mode);
    }
    $('question').onfocus = () => {if (view === 'attachments' || view === 'tools') show();};
    $('include').onchange = () => {
      $('context').hidden = !$('include').checked;
      if ($('include').checked) endOfChat();
    };

    // Only the writer's opt-in style preference can persist.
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
    $('preference').oninput = () => { if ($('remember').checked) remember(); };
    $('remember').onchange = remember;
    $('erase').onclick = () => {
      $('preference').value = ''; $('remember').checked = false;
      if (remember()) inform('erased');
    };

    function attach(part) {
      selection = part;
      $('selection').hidden = !part;
      $('selection').querySelector('blockquote').textContent = part?.text || '';
      if (part && !busy()) inform('');
      paint();
    }
    $('forget-selection').onclick = () => {attach(null); focusQuestion();};
    function attachDraft(text) {
      if (!text.trim() || text.length > 6000) {
        if (!text.trim() && task === 'review') { back(); return inform('noBody'); }
        return inform(text.trim() ? 'long' : 'noBody');
      }
      attach({text});
      choose(task === 'chat' ? 'review' : task);
    }
    $('body').onclick = () => attachDraft(getBodyPlainText());
    $('draft').onclick = () => {
      choose('review');
      const text = getBodyPlainText();
      if (text.trim()) attachDraft(text);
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
      choose('copy');
    };
    function renderImages() {
      const box = $('photos');
      box.replaceChildren();
      images.forEach((url,i) => {
        const item = document.createElement('div'), pic = new Image(), remove = document.createElement('button');
        pic.src = url;
        pic.alt = t('picture') + ' ' + (i+1);
        remove.type = 'button';
        label(remove,'remove');
        remove.onclick = () => { images.splice(i,1); renderImages(); paint(); };
        item.append(pic,remove);
        box.append(item);
      });
    }
    $('photo').onclick = $('explore').onclick = () => $('files').click();
    $('txt').onclick = () => $('file').click();
    function notes(visible) {
      $('reference').hidden = !visible;
      if (!visible) $('note').value = '';
      state = '';
      show();
      if (visible) {
        endOfChat();
        $('note').focus({preventScroll:true});
      }
    }
    $('notes').onclick = () => notes(true);
    $('forget-note').onclick = () => notes(false);
    async function readFiles(input, photos) {
      const files = Array.from(input.files);
      input.value = '';
      if (!files.length || busy() || !active || !panel.open || view === 'preview') return;
      const id = ++generation;
      $('fields').disabled = true; show(); inform('loading');
      try {
        if (photos) {
          if (images.length + files.length > 3) throw Error();
          const prepared = [];
          for (const file of files) {
            prepared.push(await jpeg(file));
            if (id !== generation) return;
          }
          images.push(...prepared); renderImages();
          if (task === 'chat' && !previous && !selection) task = 'ideas';
        } else {
          const f = files[0];
          if (!/\.txt$/i.test(f.name) || f.size > 16000) throw Error();
          const text = await f.text();
          const next = [$('note').value,text].filter(Boolean).join('\n');
          if (id !== generation) return;
          if (!text.trim() || next.length > 4000 || text.includes('\0')) throw Error();
          $('note').value = next;
          $('reference').hidden = false;
        }
        inform('');
      } catch { if (id === generation) inform(photos ? 'photoError' : 'noteError'); }
      finally { if (id === generation) { $('fields').disabled = false; paint(); endOfChat(); } }
    }
    $('files').onchange = () => readFiles($('files'),true);
    $('file').onchange = () => readFiles($('file'),false);

    function resetInputs() {
      task = 'chat'; images = [];
      $('question').value = ''; $('question').style.height = '';
      renderImages(); notes(false); attach(null);
    }
    function clear() {
      generation++;
      resetInputs(); previous = '';
      $('fields').disabled = false; $('log').replaceChildren();
      if (!$('remember').checked) $('preference').value = '';
      refresh(); inform('cleared');
    }
    $('clear').onclick = () => { clear(); focusQuestion(); };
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
      refresh(); openers.forEach(b => b.hidden = false);
    });


    function add(parent,tag,text) {
      const item = document.createElement(tag);
      item.textContent = text;
      parent.append(item);
      return item;
    }
    function display(message, answer, part, language) {
      const turn = document.createElement('article');
      add(turn,'p',message).className = 'ada-user';
      add(turn,'strong','Ada').className = 'ada-by';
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

            card.remove();
            inform('applied');
          };
        }
        const skip = add(card,'button','');
        label(skip,'skip');
        skip.onclick = () => card.remove();
      }
      $('log').append(turn);
      $('scroll').scrollTop += turn.getBoundingClientRect().top - $('scroll').getBoundingClientRect().top - 16;
    }
    // Reviewing a message is local. Only the explicit approval button can invoke Ada.
    $('form').onsubmit = event => {
      event.preventDefault();
      if (!active || !panel.open || busy() || view === 'preview' || view === 'settings') return;
      if (view) show();
      const custom = $('question').value.trim(), note = $('note').value.trim();
      const part = selection;
      if (!custom && !note && !part && !images.length && task !== 'ideas') {
        focusQuestion(); return inform(['review','copy','adapt','evidence'].includes(task) ? 'need' : 'empty');
      }
      if (!custom && task === 'adapt') {focusQuestion();return inform('target');}
      const message = custom || t('prompts')[task];
      const preference = $('preference').value.trim();
      const summary = $('summary');
      summary.replaceChildren();
      add(summary,'b',task === 'chat' ? t('question') : t(task));
      add(summary,'blockquote',message);
      for (const [key,value] of [['excerpt',part?.text],['memo',note],['style',preference]]) {
        if (!value) continue;
        add(summary,'b',t(key));
        add(summary,'blockquote',value);
      }
      images.forEach((url,i) => {
        const image = add(summary,'img','');
        image.src = url; image.alt = t('picture') + ' ' + (i+1);
      });
      $('follow').hidden = !previous;
      $('include').checked = false;
      $('context').textContent = previous;
      $('context').hidden = true;
      pending = {writer, lang:lang(), task, message, note, passage:part?.text || '',
        preference, images:images.map(url=>url.split(',')[1])};
      state = '';
      show('preview');
      $('edit').focus({preventScroll:true});
    };
    $('consent').onclick = async () => {
      if (!active || !panel.open || busy() || view !== 'preview' || !pending || pending.lang !== lang()) return;
      const body = {...pending, consent:true, previous:$('include').checked ? previous : ''};
      const {message} = body;
      const part = selection;
      const id = ++generation;
      $('fields').disabled = true;
      show();
      inform('waiting');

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
        resetInputs();
        refresh(); inform(''); display(message, data, part, body.lang);
      } catch { if (id === generation) inform('unavailable'); }
      finally {
        if (id === generation) {
          $('fields').disabled = false;
          paint();
          if (panel.open && !mobile.matches && (panel.contains(document.activeElement) || document.activeElement === document.body)) focusQuestion();
        }
      }
    };
    refresh();
    const params = new URLSearchParams(location.search);
    if (location.hash === '#ada' || params.get('ada') === '1') {
      // Only accept the index of a house prompt, never text from the URL.
      const seed = window.RDOpenings?.opening(params.get('opening'),typeof getLang === 'function' ? getLang() : lang());
      if (seed && !$('question').value) $('question').value = seed;
      open();
    }
  };
})();

