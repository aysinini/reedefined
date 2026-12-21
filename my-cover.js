// Optional, device-local masthead. No account writes or changes to shared issues.
(() => {
  'use strict';
  const inks = ['claret','pine','navy','umber'];
  const labels = {
    tr:['Kapağını tasarla','Derginin adı','Kapak rengi','Bordo','Çam yeşili','Gece mavisi','Tarçın',
      'Bu seçim yalnızca bu tarayıcıda, hesabına ait tüm sayılarda görünür. Paylaştığın içindekiler sayfasına eklenmez.',
      'Kaydet','Özgün kapağa dön','Kapat','Kaydedilemedi. Bu tarayıcıda yerel depolama kapalı olabilir.','Kapağın güncellendi.'],
    en:['Design your cover','Magazine name','Cover colour','Claret','Pine','Midnight blue','Cinnamon',
      'Your cover applies to all your issues on this account in this browser. Shared contents pages stay unchanged.',
      'Save','Restore original','Close','Couldn’t save. Local storage may be disabled in this browser.','Cover updated.'],
    de:['Cover gestalten','Name des Magazins','Coverfarbe','Bordeaux','Tannengrün','Nachtblau','Zimt',
      'Das Cover gilt für alle Ausgaben deines Kontos in diesem Browser. Geteilte Inhaltsverzeichnisse bleiben unverändert.',
      'Speichern','Original wiederherstellen','Schließen','Speichern fehlgeschlagen. Der lokale Speicher ist eventuell deaktiviert.','Cover aktualisiert.']
  };
  function normalise(value) {
    if (!value || !inks.includes(value.ink) || typeof value.name !== 'string') return null;
    const name=Array.from(value.name.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,'').trim().replace(/\s+/g,' ')).slice(0,26).join('');
    return {name, ink:value.ink};
  }
  const key = uid => 'rd-cover-v1:'+uid;
  function get(uid) {
    if (!uid) return null;
    try {return normalise(JSON.parse(localStorage.getItem(key(uid))));}
    catch {return null;}
  }
  function save(uid,value) {
    if (!uid) return false;
    try {
      if (value === null) localStorage.removeItem(key(uid));
      else {
        const cover = normalise(value);
        if (!cover) return false;
        localStorage.setItem(key(uid),JSON.stringify(cover));
      }
      return true;
    } catch {return false;}
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {normalise,get,save};
    return;
  }
  window.RDMyCover = {get};
  const button = document.getElementById('mc-design');
  if (!button || !window.__nsSb) return;
  const text = () => Object.hasOwn(labels,getLang()) ? labels[getLang()] : labels.en;
  async function mount() {
    const client=window.__nsSb;
    const {data} = await client.auth.getSession();
    const uid = data?.session?.user?.id;
    if (!uid) return;
    const cover = document.querySelector('.ns-edition-mark');
    const original = cover.querySelector('strong');
    const dialog = document.getElementById('mc-dialog');
    const form = dialog.querySelector('form');
    const input = form.elements.masthead;
    const sample = dialog.querySelector('.mc-sample');
    const error = document.getElementById('mc-error');
    const status = document.getElementById('mc-status');
    const reset = document.getElementById('mc-restore');
    function preview() {
      const current = normalise({name:input.value,ink:form.elements.ink.value});
      sample.dataset.ink = current.ink;
      sample.querySelector('strong').textContent = current.name || 'Reedefined';
      sample.toggleAttribute('data-long',current.name.length>14);
    }
    let connected = true;
    function refresh() {
      if (!connected) return;
      const saved = get(uid), c = text();
      button.textContent = c[0];
      button.hidden = false;
      button.setAttribute('aria-label',saved ? c[0]+' · '+(saved.name || 'Reedefined') : c[0]);
      original.textContent = saved?.name || 'Reedefined';
      original.dir = 'auto';
      if (saved) cover.dataset.ink = saved.ink;
      else delete cover.dataset.ink;
      cover.toggleAttribute('data-long',!!saved && saved.name.length>14);
      dialog.querySelectorAll('[data-mc]').forEach(node => {node.textContent = c[Number(node.dataset.mc)];});
      dialog.querySelector('.mc-close').setAttribute('aria-label',c[10]);
      status.textContent = '';
    }
    button.onclick = () => {
      const saved = get(uid);
      input.value = saved?.name || '';
      form.elements.ink.value = saved?.ink || inks[0];
      error.textContent = status.textContent = '';
      reset.hidden = !saved;
      preview();
      dialog.showModal();
    };
    form.addEventListener('input',preview);
    dialog.querySelector('.mc-close').onclick = () => dialog.close();
    dialog.addEventListener('close',()=>{form.reset();preview();});
    async function commit(value) {
      const active = await client.auth.getSession().catch(()=>null);
      if (!connected || !dialog.open) return;
      if (active?.data?.session?.user?.id !== uid || !save(uid,value)) {
        error.textContent = text()[11];
        return;
      }
      refresh();
      dialog.close();
      status.textContent = text()[12];
    }
    form.onsubmit = event => {
      event.preventDefault();
      commit({name:input.value,ink:form.elements.ink.value});
    };
    reset.onclick = () => commit(null);
    refresh();
    new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    window.addEventListener('storage',e=>{if (!e.key || e.key===key(uid)) refresh();});
    window.addEventListener('pageshow',e=>{if (e.persisted) refresh();});
    client.auth.onAuthStateChange((event,session) => {
      if (event === 'SIGNED_OUT' || (session?.user && session.user.id !== uid)) {
        connected=false;
        dialog.close();
        form.reset();
        preview();
        button.removeAttribute('aria-label');
        button.hidden = true;
        original.textContent = 'Reedefined';
        delete cover.dataset.ink;
        status.textContent='';
      }
    });
  }
  mount().catch(()=>{button.hidden=true;});
})();
