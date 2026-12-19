// Run from the repository root with node --test tests/reader-access.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = path => fs.readFileSync(path, 'utf8');
const env = ['i18n.js','reader-access.js'].map(source).join('\n');
const session = {user:{id:'reader'}};
const story = (id, user_id, issue='2') => ({
  id,user_id,issue,is_editors_letter:false,updated_at:'2027-03-0'+id
});
const follow = contributor_id => ({user_id:'reader',contributor_id});
const tick = () => new Promise(resolve => setImmediate(resolve));

function fixture(){
  const db = {
    publication_calendar: [
      {issue:'1',launch:'2027-02-01',released:true},
      {issue:'2',launch:'2027-03-01',released:true},
      {issue:'3',launch:'2027-04-01',released:false}
    ],
    follows:['a','b','c'].map(follow),
    // Only rows allowed by the moderated public view can appear here.
    published_contributions: [
      story(1,'reader'), story(2,'other'), story(3,'a','1'),
      {...story(4,'a'),is_editors_letter:true}
    ]
  };
  const events = {}, queries = [];
  const ctx = {
    addEventListener:(name,fn) => events[name] = fn,
    document:{addEventListener:(name,fn) => events[name] = fn,querySelector:()=>null,querySelectorAll:()=>[]},
    localStorage:{getItem:()=> 'tr'}, location:{reload:()=>events.reloaded=true},
    setTimeout, setInterval:fn=>events.poll=fn
  };
  ctx.window=ctx;
  vm.runInNewContext(env,ctx);
  const sb = {
    auth:{
      getSession:async()=>({data:{session}}),
      onAuthStateChange:fn=>events.auth=fn
    },
    from(table){
      assert.ok(Object.hasOwn(db,table),'Unexpected data source '+table);
      const query = {table};
      queries.push(query);
      let rows = db[table].slice();
      return {
        select(fields){query.fields=fields; return this;},
        eq(key,val){rows=rows.filter(row=>row[key]===val);return this;},
        order(){return this;},
        in(key,vals){assert.ok(vals.length<=40);rows=rows.filter(row=>vals.includes(row[key]));return this;},
        range(a,b){rows=rows.slice(a,b+1);return this;},
        then(resolve){resolve(table===db.failed ? {error:'offline'} : {data:rows});}
      };
    }
  };
  return {sb,db,events,queries,access:ctx.ReaderAccess,read:options=>ctx.ReaderAccess.read(sb,options)};
}

test('logged-out visitors cannot open a personal issue', async()=>{
  const {sb,read,queries}=fixture();
  sb.auth.getSession=async()=>({data:{session:null}});
  assert.equal((await read()).state,'signedOut');
  assert.equal(queries.length,0);
});
test('before launch even an existing story cannot open the reader',async()=>{
  const {db,read,queries}=fixture();
  db.publication_calendar.forEach(row=>row.released=false);
  db.published_contributions.push(story(6,'a','1'));
  assert.equal((await read()).state,'before');
  assert.deepEqual(queries.map(q=>q.table),['publication_calendar']);
});
test('no follows, self-follows and another reader’s follows are ineligible',async()=>{
  const {db,read}=fixture();
  db.follows=[follow('reader'),{user_id:'someone',contributor_id:'other'}];
  assert.equal((await read()).state,'follow');
});
test('other writers, own stories, the letter, past and future issues do not unlock',async()=>{
  const {db,read}=fixture();
  db.published_contributions.push(story(5,'a','3'));
  assert.equal((await read()).state,'waiting');
});
test('one of three writers opens the issue, later stories join and unfollowing removes them',async()=>{
  const {db,read,queries}=fixture();
  db.published_contributions.push(story(5,'b'));
  const first=await read();
  assert.equal(first.ready,true);
  assert.equal(first.issue,'2');
  assert.deepEqual(Array.from(first.articles,s=>s.id),[5]);
  assert.equal(queries.at(-1).fields,'id,user_id,updated_at');
  db.published_contributions.push(story(6,'a'));
  const next=await read({full:true});
  assert.notEqual(next.version,first.version);
  assert.deepEqual(Array.from(next.articles,s=>s.id),[6,5]);
  assert.match(queries.at(-1).fields,/body/);
  db.follows=[follow('c')];
  assert.equal((await read()).ready,false);
});
test('follows beyond the first page still count',async()=>{
  const {db,read}=fixture();
  db.follows=Array.from({length:105},(_,i)=>follow('writer-'+i));
  db.published_contributions.push(story(5,'writer-104'));
  assert.equal((await read()).ready,true);
});
test('a session switch during a fetch cannot show the old issue',async()=>{
  const {db,read,sb}=fixture();
  db.published_contributions.push(story(5,'a'));
  let n=0;
  sb.auth.getSession=async()=>({data:{session: n++ ? {user:{id:'new'}} : session}});
  assert.equal((await read()).state,'signedOut');
});
test('missing calendar, follow or publication data fails closed',async()=>{
  for(const name of ['publication_calendar','follows','published_contributions']){
    const {db,read}=fixture();
    db.failed=name;
    assert.equal((await read()).state,'unavailable');
  }
});
test('a visible page detects new work, sign-out and a new release',async()=>{
  const {db,sb,events,access}=fixture();
  const states=[];
  const refresh=access.watch(sb,result=>states.push(result.state),{poll:true});
  await tick();
  db.published_contributions.push(story(5,'b'));
  events.poll();
  await tick();
  events.auth('SIGNED_OUT');
  assert.deepEqual(states,['waiting','ready','signedOut']);
  db.publication_calendar[2].released=true;
  await refresh();
  assert.ok(events.reloaded);
});
test('an older response cannot re-enable the reader after sign-out',async()=>{
  const {db,sb,events,access}=fixture();
  db.published_contributions.push(story(5,'a'));
  const states=[];
  access.watch(sb,result=>states.push(result.state));
  events.auth('SIGNED_OUT');
  await tick();
  assert.deepEqual(states,['signedOut']);
});
