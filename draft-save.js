// Serialize autosave, explicit save and preview. Compare revisions across tabs.
function createDraftStore({client, uid, read, status, id, revision, created}) {
  let saved = JSON.stringify(read()), pending, timer, locked = false;
  function changed(){
    return saved !== JSON.stringify(read());
  }
  function schedule(){
    if(locked) return;
    clearTimeout(timer);
    if(!changed() && !pending){
      status(id ? 'ep.draft_saved_check' : '');
      return;
    }
    status('ep.unsaved');
    timer = setTimeout(save, 1200);
  }
  async function flush(){
    try{
      while(changed()){
        const fields = read();
        // Keep a recoverable draft when someone selects all and clears the sheet.
        if(!fields.title && !fields.body && !fields.tagline &&
          [fields.photos,fields.products,fields.videos].every(v=>v==='[]')){
          status('ep.nothing_to_save');
          return false;
        }
        status('ep.saving');
        const {data:{session}}=await client.auth.getSession();
        if(session?.user.id!==uid){ status('ep.not_signed_in'); return false; }
        const payload={...fields,user_id:uid,status:'draft',updated_at:new Date().toISOString()};
        const table=client.from('contributions');
        const request=id ? table.update(payload).eq('id',id).eq('user_id',uid)
          .eq('status','draft').eq('review_revision',revision) : table.insert(payload);
        const {data,error}=await request.select('id,review_revision').single();
        if(error || !data?.id){
          status(error?.code==='PGRST116'?'ep.conflict':'ep.save_failed');
          return false;
        }
        const first=!id;
        id=data.id;
        revision=data.review_revision;
        saved=JSON.stringify(fields);
        if(first) created?.(id);
      }
      status(id?'ep.draft_saved_check':'ep.nothing_to_save');
      return Boolean(id);
    }catch{
      status('ep.save_failed');
      return false;
    }
  }
  function save(){
    clearTimeout(timer);
    if(locked) return Promise.resolve(false);
    if(!pending) pending=flush().finally(()=>{pending=null;});
    return pending;
  }
  return {
    schedule, save, get id(){return id;}, get revision(){return revision;},
    dirty:()=>Boolean(pending)||changed(),
    lock(){clearTimeout(timer); locked=true;},
    unlock(){locked=false; if(changed()) schedule();}
  };
}
