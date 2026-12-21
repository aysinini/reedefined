// Public topic links and the optional path to an empty writing desk.
(() => {
  'use strict';
  const topics = ['cinema','literature','fashion','music','food','travel','photography','culture','design'];
  const valid = value => topics.includes(value) ? value : '';
  const queryTopic = () => valid(new URLSearchParams(location.search).get('write'));
  function destination(topic, role) {
    if (!valid(topic)) return role==='contrib' ? 'choose.html' : 'newsstand.html';
    if (role==='contrib') return 'editor-portal.html?new=1&topic='+topic;
    if (role==='reader') return 'newsstand.html?write='+topic;
    return 'portal.html?signup=contrib&write='+topic;
  }

  function archiveLink(notes, topic, lang) {
    if (!Array.isArray(notes) || !notes.length || !valid(topic)) throw Error('Archive unavailable');
    const matches=notes.filter(note=>note.topic===topic ||
      (topic==='photography' && /^\/?notes-le-gray(?:\.html)?$/.test(note.href)));
    const note=matches.find(item=>item.news) || matches[0];
    if (!note) return null;
    if (!/^\/?notes-[a-z0-9-]+(?:\.html)?$/.test(note.href)) throw Error('Invalid public link');
    return note.href+'?lang='+(['tr','en','de'].includes(lang) ? lang : 'en');
  }

  async function findPiece(client,topic,readNotes,lang) {
    if (!valid(topic)) throw Error('Bad topic');
    // No issue restriction here. Earlier released articles also count.
    let rows;
    try {
      const {data,error} = await client.from('published_contributions').select('id')
        .eq('is_editors_letter',false).eq('category',topic)
        .order('issue_launch',{ascending:false}).order('updated_at',{ascending:false})
        .order('id',{ascending:false}).limit(1);
      if (!error && Array.isArray(data)) rows=data;
    } catch { /* The public notes may still be available. */ }
    if (rows?.length && /^\d+$/.test(String(rows[0]?.id))) return 'article.html?id='+rows[0].id;
    const note = archiveLink(await readNotes(),topic,lang);
    if (note) return note;
    // A failed lookup is not evidence that the first article is still unwritten.
    if (!rows || rows.length) throw Error('Unable to verify publication');
    return null;
  }

  if (typeof module!=='undefined' && module.exports) {
    module.exports={topics,valid,destination,archiveLink,findPiece};
    return;
  }
  function dialog(topic,prompt,action,accept) {
    const box=document.createElement('dialog');
    box.className='topic-dialog';
    box.setAttribute('aria-labelledby','topic-question');
    box.setAttribute('aria-describedby','topic-name');
    function element(tag,className,label) {
      const item=document.createElement(tag);
      item.className=className;
      item.textContent=label;
      return item;
    }
    const label=element('p','topic-name',t(topic==='cinema'?'idx.tag_film':'cat.'+topic));
    label.id='topic-name';
    const heading=element('h2','',t(prompt));
    heading.id='topic-question';
    const buttons=element('div','topic-actions','');
    const yes=element('button','topic-yes',t(action));
    const no=element('button','topic-no',t('topic.later'));
    no.type=yes.type='button';
    const error=element('p','topic-message','');
    error.setAttribute('role','alert');
    yes.onclick=async()=>{
      if (yes.disabled) return;
      yes.disabled=true;
      error.textContent='';
      try {
        await accept(box);
      } catch {
        error.textContent=t('topic.error');
      } finally {yes.disabled=false;}
    };
    no.onclick=()=>box.close();
    buttons.append(yes,no);
    box.append(label,heading,buttons,error);
    box.addEventListener('close',()=>box.remove(),{once:true});
    document.body.append(box);
    box.showModal();
  }

  function mountHome(group) {
    const status=document.getElementById('topic-status');
    let revision=0;
    async function open(button) {
      const topic=valid(button.dataset.topic);
      if (!topic || button.getAttribute('aria-busy')==='true') return;
      const ticket=++revision;
      button.setAttribute('aria-busy','true');
      status.textContent=t('common.loading');
      try {
        const client=window.__rdHomeClient;
        const href=await findPiece(client,topic,async()=>{
          await window.rdNotesReady;
          return window.adaReaderNotes;
        },getLang());
        if (ticket!==revision) return;
        if (href) {location.assign(href);return;}
        const {data,error}=await client.auth.getSession();
        if (error) throw error;
        if (ticket!==revision) return;
        const user=data?.session?.user;
        const role=!user?'guest':user.user_metadata?.role==='contrib'?'contrib':'reader';
        dialog(topic,'topic.first','topic.yes',()=>location.assign(destination(topic,role)));
      } catch {
        if (ticket===revision) dialog(topic,'topic.failed','topic.retry',box=>{
          box.close();
          open(button);
        });
      } finally {
        button.removeAttribute('aria-busy');
        if (ticket===revision) status.textContent='';
      }
    }
    group.addEventListener('click',event=>{
      const button=event.target.closest('button[data-topic]');
      if (button) open(button);
    });
    window.addEventListener('pagehide',()=>{
      revision++;
      status.textContent='';
      document.querySelector('.topic-dialog')?.close();
      group.querySelectorAll('[aria-busy]').forEach(node=>node.removeAttribute('aria-busy'));
    });
  }

  // Becoming a contributor requires a separate explicit choice on Newsstand.
  function offerWriting(role,activate) {
    const topic=queryTopic();
    if (!topic) return;
    const url=new URL(location.href);
    url.searchParams.delete('write');
    history.replaceState(history.state,'',url);
    if (role==='contrib') return location.replace(destination(topic,role));
    dialog(topic,'topic.reader','topic.activate',async box=>{
      box.oncancel=event=>event.preventDefault();
      box.querySelector('.topic-no').disabled=true;
      try {await activate(topic);}
      finally {
        box.oncancel=null;
        box.querySelector('.topic-no').disabled=false;
      }
    });
  }

  window.TopicInvite={destination,queryTopic,offerWriting};
  const group=document.querySelector('[data-write-topics]');
  if (group) mountHome(group);
})();
