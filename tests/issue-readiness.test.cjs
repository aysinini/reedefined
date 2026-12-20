const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=file=>fs.readFileSync(file,'utf8');
const tick=()=>new Promise(resolve=>setImmediate(resolve));

function desk(){
  const writes=[],labels=[],fields={title:'',body:'',tagline:'',photos:'[]',videos:'[]',products:'[]'};
  let nextTimer;
  const create=vm.runInNewContext(source('draft-save.js')+'\ncreateDraftStore',{
    setTimeout:fn=>{nextTimer=fn;},clearTimeout:()=>{nextTimer=null;}
  });
  const client={auth:{getSession:async()=>({data:{session:{user:{id:'writer'}}}})},
    from(){
      const conditions={};
      const query={
        insert(row){this.row=row;this.action='insert';return this;},
        update(row){this.row=row;this.action='update';return this;},
        eq(key,value){conditions[key]=value;return this;},
        select(){return this;},
        single(){return new Promise(finish=>writes.push({conditions,row:this.row,action:this.action,finish}));}
      };
      return query;
    }};
  const store=create({client,uid:'writer',read:()=>({...fields}),status:key=>labels.push(key)});
  return {store,writes,labels,fields,client,fire:()=>nextTimer()};
}
test('autosave confirms only after the server and serializes edits during an insert', async()=>{
  const {store,writes,labels,fields,fire}=desk();
  fields.body='first';store.schedule();const done=fire();await tick();
  assert.equal(writes.length,1);
  assert.equal(labels.at(-1),'ep.saving');
  fields.body='latest';store.schedule();const manual=store.save();
  assert.equal(writes.length,1);
  writes[0].finish({data:{id:5,review_revision:1}});await tick();
  assert.equal(writes[1].action,'update');
  assert.equal(writes[1].row.body,'latest');
  assert.deepEqual(writes[1].conditions,{id:5,user_id:'writer',status:'draft',review_revision:1});
  assert.ok(!labels.includes('ep.draft_saved_check'));
  writes[1].finish({data:{id:5,review_revision:2}});
  assert.equal(await done,true);assert.equal(await manual,true);
  assert.equal(labels.at(-1),'ep.draft_saved_check');
  assert.equal(store.dirty(),false);
  assert.equal(store.revision,2);
});
test('failed save and concurrent edits prevent preview even when a draft already exists',async()=>{
  const {store,writes,fields,labels,client}=desk();
  fields.title='T';const saved=store.save();await tick();
  writes[0].finish({data:{id:9,review_revision:7}});await saved;
  fields.title='Next';
  const save=store.save();await tick();writes[1].finish({error:{code:'PGRST116'}});
  assert.equal(await save,false);assert.equal(labels.at(-1),'ep.conflict');assert.equal(store.dirty(),true);
  client.auth.getSession=async()=>{throw Error('offline');};
  assert.equal(await store.save(),false);assert.equal(labels.at(-1),'ep.save_failed');
  client.auth.getSession=async()=>({data:{session:{user:{id:'other'}}}});
  assert.equal(await store.save(),false);assert.equal(writes.length,2);
  assert.equal(store.dirty(),true);
});
test('media changes can be saved before a headline and an empty sheet cannot erase a draft',async()=>{
  const {store,fields,writes}=desk();
  fields.photos='[{"url":"https://example.org/a.png"}]';
  const save=store.save();await tick();
  writes[0].finish({data:{id:8,review_revision:1}});assert.equal(await save,true);
  fields.photos='[]';assert.equal(await store.save(),false);
  assert.equal(store.dirty(),true);assert.equal(writes.length,1);
});
function cover(){
  const fields={},uploads=[],requests=[];
  const element=id=>fields[id]??={value:id,style:{},dataset:{},addEventListener(){},reportValidity:()=>true,querySelectorAll:()=>[]};
  const context={document:{getElementById:element},crypto,window:{scrollTo(){}},t:k=>k,
    async fetch(url,options){
      if(context.offline) throw Error('offline');
      if(url.includes('/storage/')){
        uploads.push(options.body);
        return {ok:!context.failUpload,json:async()=>({Key:url.split('/object/')[1]})};
      }
      requests.push(JSON.parse(options.body));
      return {status:context.failRow?500:201};
    }};
  const html=source('cover-brief.html');
  vm.runInNewContext(html.slice(html.indexOf("const SBU="),html.indexOf('</script>',html.indexOf("const SBU="))),context);
  return {context,element,requests,uploads};
}
test('a failed artwork upload cannot display a receipt or insert a row',async()=>{
  const {context:c,element,requests,uploads}=cover();
  c.handleFile({files:[new File(['test'],'entry.png')]});
  c.failUpload=true;await c.submitForm();
  assert.equal(uploads.length,1);assert.equal(requests.length,0);
  assert.notEqual(element('success').style.display,'block');
  assert.equal(element('submit-btn').disabled,false);
  c.offline=true;await c.submitForm();assert.equal(requests.length,0);
});
test('send both binary files and retry a failed row without repeating uploads',async()=>{
  const {context:c,element,requests,uploads}=cover();
  const art=new File(['test'],'entry.pdf'),sketch=new File(['draft'],'sketch.png');
  c.handleFile({files:[art]});c.handleFile2({files:[sketch]});
  c.failRow=true;await Promise.all([c.submitForm(),c.submitForm()]);
  assert.deepEqual(uploads,[art,sketch]);assert.equal(requests.length,1);
  assert.match(requests[0].artwork_path,/\/art\.pdf$/);
  assert.match(requests[0].sketch_path,/\/sketch\.png$/);
  assert.notEqual(element('success').style.display,'block');
  c.failRow=false;await c.submitForm();
  assert.equal(uploads.length,2);assert.deepEqual(requests[1],requests[0]);
  assert.equal(element('success').style.display,'block');
});
test('translation keys exist in all three languages across public documents',()=>{
  const dict=vm.runInNewContext(source('i18n.js')+'\n'+source('document-languages.js')+'\nTRANSLATIONS',{document:{addEventListener(){}}});
  for(const lang of ['en','tr','de']){
    assert.deepEqual(Object.keys(dict[lang]).sort(),Object.keys(dict.en).sort());
    for(const file of ['legal','terms','privacy','profile-edit','discover','editor-portal','cover-brief']){
      for(const match of source(file+'.html').matchAll(/data-i18n="([\w.]+)"/g)) assert.ok(dict[lang][match[1]],lang+': '+match[1]);
    }
  }
});
