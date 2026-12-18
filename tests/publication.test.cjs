const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = name => fs.readFileSync(path.join(__dirname,'..',name),'utf8');
function section(file, start, end){
  const text = source(file);
  const a = text.indexOf(start), b = text.indexOf(end,a);
  assert.ok(a >= 0 && b > a, file+' / '+start);
  return text.slice(a,b);
}
function env(lang='en'){
  const ctx=vm.createContext({
    localStorage:{ getItem:()=>lang }, console:{error(){}}, window:{},
    document:{addEventListener(){}, querySelectorAll:()=>[], querySelector:()=>null},
    supabase:{createClient:()=>({})}
  });
  const run = script => vm.runInContext(script,ctx);
  run(source('i18n.js'));
  run(section('magazine-reader.html','function basePages()', 'const ZODIAC_ORDER'));
  return {ctx,run};
}

function database(number, follows=['A'], fail=false){
  const calendar=[
    {issue:'1',launch:'2027-02-01',deadline:'2027-01-15',released:number>=1,accepting:number===0},
    {issue:'2',launch:'2027-03-01',deadline:null,released:number>=2,accepting:null}
  ];
  // Simulate the published view, including the archive of earlier editions.
  const columns = ['1','2'].flatMap(issue => ['A','B','E'].map(user_id => ({
    issue, user_id, id:user_id+issue, is_editors_letter:user_id==='E', profiles:{name:user_id}
  }))).filter(c=>Number(c.issue)<=number);
  const tables = { publication_calendar: calendar, published_contributions:columns,
    follows:follows.map(contributor_id=>({user_id:'R',contributor_id})) };
  const calls=[];
  return {calls,auth:{getSession:async()=>({data:{session:{user:{id:'R'}}}})},from(name){
    calls.push(name);
    let rows = [...tables[name]];
    return {
      select(){return this},order(){return this},
      eq(k,v){ rows=rows.filter(r=>r[k]===v);return this },
      in(k,vs){rows=rows.filter(r=>vs.includes(r[k]));return this},
      maybeSingle(){ assert.ok(rows.length<=1); return {data:rows[0]} },
      then(resolve){resolve(name==='follows'&&fail ? {error:new Error('failed')} : {data:rows})}
    };
  }};
}

for(const [n,author] of [[1,'A'],[2,'A'],[2,'B']]){
  test('edition '+n+' contains its own letter and only followed writer '+author,async()=>{
    const {ctx,run}=env();
    ctx.sb=database(n,[author]);
    await run('loadPublicationCalendar(sb)');
    await run('loadContributions(sb)');
    assert.deepEqual(Array.from(run('CONTRIBUTIONS'),a=>a.id),[author+n]);
    assert.equal(run('EDITORS_LETTER_ARTICLE.id'),'E'+n);
    assert.equal(run('basePages().length'),3);
    assert.equal(run('DYNAMIC_PAGES.length'),1);
  });
}

test('before first release no stories, letter or follow query',async()=>{
  const {ctx,run}=env();ctx.sb=database(0);
  await run('loadPublicationCalendar(sb)');
  await run('loadContributions(sb)');
  assert.equal(run('basePages().length'),2);
  assert.equal(run('emptyIssueKey'),'pub.before');
  assert.deepEqual(ctx.sb.calls,['publication_calendar']);
  ctx.escMR = s => s;
  run(section('magazine-reader.html','function monoCover()', 'function monoEditorPhoto()'));
  assert.ok(ctx.monoCover().includes(ctx.t('pub.before')));
  assert.ok(!ctx.monoCover().includes('A magazine made of everyone'));

});

for(const failed of [false,true]){
  test(failed?'follow error never expands readership':'new reader gets a discovery prompt',async()=>{
    const {ctx,run}=env();ctx.sb=database(2,[],failed);
    await run('loadPublicationCalendar(sb)');
    await run('loadContributions(sb)');
    assert.equal(run('CONTRIBUTIONS.length'),0);
    assert.equal(run('emptyIssueKey'),failed?'pub.unavailable':'pub.follow');
  });
}

test('writing and reading select separate editions',async()=>{
  const {ctx,run}=env();ctx.sb=database(1);
  await run('loadPublicationCalendar(sb,true)');
  assert.equal(run('ISSUE.number'),2);
  assert.equal(run('selectEdition(publicationCalendar).issue'),'1');
  assert.equal(run('ISSUE.accepting'),null);
});
for(const [lang,month] of [['tr','Mart'],['en','March'],['de','März']]){
  test('reader issue labels in '+lang,async()=>{
    const {ctx,run}=env(lang);ctx.sb=database(2);
    await run('loadPublicationCalendar(sb)');
    assert.ok(run("t('idx.hero_eyebrow')").includes(month));
    for(const key of ['idx.hero_eyebrow','idx.hero_eyebrow_full','ns.issue_h1','ns.flip_sub']){
      const label=ctx.t(key);
      assert.match(label,/\b2\b/);assert.doesNotMatch(label,/\{\w+\}/);
    }
    assert.notEqual(ctx.t('pub.queue'),'pub.queue');
  });
}

test('dashboard distinguishes pending, scheduled and released',async()=>{
  const {ctx,run}=env('tr');ctx.sb=database(1);
  await run('loadPublicationCalendar(sb,true)');
  run(section('dashboard.html','function editionOf','async function deleteDraft'));
  run(section('dashboard.html','function esc(s)','// For href/src'));
  run(section('dashboard.html','function renderSubmission','async function reviewSubmission'));
  const r={id:1,title:'<draft>',issue:null,review_revision:4,moderation_passed:false};
  assert.ok(!ctx.wasPublished(r));
  const html=ctx.renderSubmission(r,true);
  assert.match(html,/&lt;draft&gt;/);assert.match(html,/revision=4/);
  assert.doesNotMatch(html,/option value="1"/);
  assert.match(html,/option value="2"/);
  assert.doesNotMatch(ctx.renderSubmission(r,false),/<button/);
  assert.ok(!ctx.wasPublished({...r,issue:'2',moderation_passed:true}));
  assert.ok(!ctx.wasPublished({...r,issue:'1'}));
  assert.ok(ctx.wasPublished({...r,issue:'1',moderation_passed:true}));
});

test('changed copy and unavailable checks never submit',async()=>{
  const {ctx,run}=env();
  const alerts=[];
  Object.assign(ctx,{
    closeSubmit(){},openModOverlay(){},closeModOverlay(){},showModResult(){},
    alert:msg=>alerts.push(msg), readColumn:()=>({title:'Copy',body:'version one',category:'Film'}),
    moderateText:async()=>({passed:true})
  });
  run(section('editor-portal.html','let checkedColumn =','// Link preview'));
  await ctx.confirmSubmit();
  ctx.readColumn=()=>({title:'Copy',body:'version two',category:'Film'});
  await ctx.doSubmit();
  assert.equal(alerts[0],ctx.t('pub.recheck'));
  ctx.moderateText=async()=>({passed:false,unavailable:true});
  await ctx.confirmSubmit();
  assert.equal(run('checkedColumn'),null);
});

test('all modified pages have valid inline scripts',()=>{
  for(const name of ['article','dashboard','discover','editor-portal','index','magazine-reader','newsstand','profile']){
    const scripts=source(name+'.html').matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi);
    for(const m of scripts) if(!m[0].includes('type="application/')) new vm.Script(m[1],{filename:name});
  }
});
