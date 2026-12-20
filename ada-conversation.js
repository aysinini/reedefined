// Optional reader conversation. Never invoked by local searches, location or the writer desk.
(() => {
  'use strict';
  const labels={
    title:['Editörüne sor','Ask your editor','Frag deine Redakteurin'],
    about:['Bir sahneyi birlikte yorumlayabiliriz. Ya da sevdiğin bir kitabı söyle, yanına bir film seçeyim.','Let’s talk about a scene. Or name a book you love and I’ll pair it with a film.','Besprechen wir eine Szene. Oder nenne mir dein Lieblingsbuch und ich suche einen passenden Film aus.'],
    prompt:['Ada’ya sor','Your question for Ada','Deine Frage an Ada'],
    example:['Evde Tek Başına neden hâlâ bu kadar seviliyor?','Why do we still love Home Alone?','Warum mögen wir Kevin – Allein zu Haus bis heute?'],
    sample:['Örnek soruyu kullan','Try a sample question','Beispielfrage einsetzen'],
    limit:['Hesap başına günde 5 gönderim. Sayaç 00.00 UTC’de yenilenir.','5 questions per account each day. Resets at 00:00 UTC.','5 Fragen pro Konto und Tag. Zurücksetzung um 00:00 UTC.'],
    signin:['AI sohbeti için giriş yap. Keşfet sekmesindeki arama herkese açık.','Sign in to chat with Ada AI. Everyone can search in Discover.','Melde dich für den KI-Chat an. Die Suche unter Entdecken ist für alle offen.'],
    login:['Giriş yap','Sign in','Anmelden'],
    share:['Sorumu ve yalnızca işaretlediysem son konuşmayı Supabase üzerinden Anthropic’e göndermeyi onaylıyorum.','I agree to send my question and, only if selected, the last exchange to Anthropic via Supabase.','Ich stimme zu, meine Frage und nur bei Auswahl den letzten Austausch über Supabase an Anthropic zu senden.'],
    previous:['Son sorumu ve Ada’nın yanıtını da ekle','Include my last question and Ada’s reply','Meine letzte Frage und Adas Antwort mitsenden'],
    submit:['Ada’ya gönder','Send to Ada','An Ada senden'],
    sending:['Ada düşünüyor…','Ada is thinking…','Ada denkt nach …'],
    privacy:['Gizlilik','Privacy','Datenschutz'],
    safety:['Özel bilgi paylaşma. Yapay zekâ yanılabilir.','Keep private details out. AI can make mistakes.','Teile keine privaten Daten. KI kann sich irren.'],
    left:['Bugün kalan soru hakkın','Questions left today','Heute noch verfügbar'],
    daily:['Bugünkü 5 gönderim hakkını kullandın. Keşfet’te aramaya devam edebilirsin.','You’ve used today’s 5 questions. You can still search in Discover.','Du hast heute 5 Fragen gestellt. Die Suche unter Entdecken bleibt verfügbar.'],
    problem:['Yanıt alınamadı. Bu gönderim kotana sayılmış olabilir. Tekrar denemek için yeniden onayla.','No reply came through. This attempt may count toward your limit. Confirm again to retry.','Keine Antwort erhalten. Der Versuch kann mitzählen. Bestätige erneut, um es noch einmal zu versuchen.'],
    clear:['Sohbeti temizle','Clear chat','Chat löschen']
  };
  function mount({body,language,initial,client}) {
    const t=k=>labels[k][['tr','en','de'].indexOf(language)];
    const node=(name,cls,value)=>{
      const el=document.createElement(name);el.className='ag-'+cls;
      if(value)el.textContent=value;
      return el;
    };
    const btn=(k,cls,fn)=>{
      const b=node('button',cls,t(k));b.type='button';b.onclick=fn;return b;
    };
    const tick=(k)=>{
      const label=node('label','consent'),input=document.createElement('input');input.type='checkbox';
      label.append(input,node('span','checktext',t(k)));return [label,input]
    };
    let stopped=false,owner='',prior='',busy=false,exhausted=false,subscription;
    const controller=new AbortController();
    const active=()=>!stopped&&body.contains(form)&&body.closest('dialog')?.open;
    const intro=node('p','tip',t('about'));
    const conversation=node('div','history');conversation.setAttribute('aria-live','polite');
    const status=node('p','ai-status');status.setAttribute('role','status');
    const form=node('form','ai-form');form.autocomplete='off';
    const input=node('textarea','ai-input');
    input.maxLength=600;input.rows=3;input.autocomplete='off';
    input.setAttribute('aria-label',t('prompt'));input.placeholder=t('example');
    const [contextLabel,context]=tick('previous'),[confirmLabel,confirm]=tick('share');
    contextLabel.hidden=true;
    const privacy=node('a','privacy',t('privacy'));privacy.href='privacy.html#ada-reader-privacy';privacy.target='_blank';privacy.rel='noopener noreferrer';
    const privacyLine=node('p','detail',t('safety')+' ');privacyLine.append(privacy);
    const submit=node('button','chip ai-submit',t('submit'));submit.type='submit';submit.disabled=true;
    const count=node('p','detail',t('limit'));
    const sign=node('div','sign');const login=node('a','link',t('login')+' →');login.href='portal.html';
    sign.append(node('p','tip',t('signin')),login);
    function refresh(){
      input.disabled=busy||!owner||exhausted;
      context.disabled=input.disabled;
      confirm.disabled=input.disabled||!input.value.trim();
      submit.disabled=confirm.disabled||!confirm.checked;
      clear.disabled=busy;
      submit.textContent=busy?t('sending'):t('submit');
    }
    function revoke(){confirm.checked=false;refresh()}
    function erase(){
      prior='';input.value='';context.checked=false;contextLabel.hidden=true;
      intro.hidden=false;conversation.replaceChildren();clear.hidden=true;status.textContent='';revoke()
    }
    const clear=btn('clear','link',()=>{erase();input.focus()});clear.hidden=true;
    const sample=btn('sample','link',()=>{input.value=t('example');revoke();input.focus()});
    input.addEventListener('input',revoke);context.onchange=revoke;confirm.onchange=refresh;
    form.append(conversation,clear,input,sample,contextLabel,confirmLabel,privacyLine,submit,status,count);
    form.hidden=true;sign.hidden=true;
    body.append(node('h3','question',t('title')),intro,sign,form);
    function signedOut(){
      owner='';erase();form.hidden=true;sign.hidden=false;
    }
    function resetAuth(){
      if(active()){stopped=true;controller.abort();signedOut()}
    }
    const valid=s=>s?.user?.id&&!s.user.is_anonymous&&s.access_token;
    async function init(){
      try{
        const {data:{session}}=await client.auth.getSession();
        if(!active())return;
        if(!valid(session))return signedOut();
        owner=session.user.id;
        subscription=client.auth.onAuthStateChange((_event,next)=>{
          if(!valid(next)||next.user.id!==owner)resetAuth()
        }).data.subscription;
        input.value=initial||'';form.hidden=false;revoke()
      }catch{if(active())signedOut()}
    }
    form.addEventListener('submit',async e=>{
      e.preventDefault();
      if(!active()||!owner||busy||exhausted||!confirm.checked||!input.value.trim())return;
      const message=input.value.trim(),previous=context.checked?prior:'';
      const payload={reader:owner,lang:language,message,previous,includePrevious:Boolean(previous),consent:true};
      busy=true;revoke();status.textContent=t('sending');
      try{
        const {data:{session}}=await client.auth.getSession();
        if(!active())return;
        if(!valid(session)||session.user.id!==owner)return resetAuth();
        const {data,error}=await client.functions.invoke('ada-reader',{
          body:payload,headers:{Authorization:'Bearer '+session.access_token},signal:controller.signal
        });
        if(!active())return;
        if(error||typeof data?.reply!=='string'||!data.reply.trim()){
          if([401,403].includes(error?.context?.status))return resetAuth();
          if(error?.context?.status===429){exhausted=true;count.textContent=t('daily');status.textContent='';return}
          throw new Error('unavailable')
        }
        prior=message+'\nAda: '+data.reply;
        conversation.replaceChildren(node('div','request',message),node('p','reply',data.reply));
        contextLabel.hidden=false;context.checked=false;intro.hidden=true;clear.hidden=false;
        input.value='';status.textContent='';body.scrollTop=0;
        exhausted=data.remaining===0;
        count.textContent=exhausted?t('daily'):t('left')+' · '+data.remaining+' / 5'
      }catch{if(active())status.textContent=t('problem')}
      finally{if(active()){busy=false;revoke()}}
    });
    init();
    return ()=>{stopped=true;controller.abort();subscription?.unsubscribe();erase();owner=''}
  }
  window.AdaConversation={mount};
})();
