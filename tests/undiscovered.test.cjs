const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {debuts,opening,excerpt,pairing} = require('../undiscovered.js');

const issue = {issue:'2',launch:'2027-03-01',released:true};
function client(rows) {
  return {from(view){
    assert.equal(view,'published_contributions');
    let items = rows;
    return {
      select(fields){assert.ok(['id,user_id','user_id'].includes(fields));return this;},
      eq(key,val){items = items.filter(row=>row[key]===val);return this;},
      lt(key,val){items = items.filter(row=>row[key]<val);return this;},
      in(key,ids){assert.ok(ids.length<=40);items=items.filter(row=>ids.includes(row[key]));return this;},
      order(k){assert.equal(k,'id');return this;},
      range(a,b){return {data:items.slice(a,b+1)};}
    };
  }};
}
function row(id,author,previous=false,letter=false) {
  return {id,user_id:author,issue:previous?'1':'2',issue_launch:previous?'2027-02-01':issue.launch,is_editors_letter:letter};
}
test('An upcoming issue makes no article requests',async()=>{
  assert.deepEqual(await debuts(null,{...issue,released:false},true),[]);
  assert.deepEqual(await debuts(null,null,true),[]);
});
test('One first appearance per writer, excluding letters, even across pages and batches',async()=>{
  const past = Array.from({length:120},(_,i)=>row(i,'old'+i,true));
  const articles = [...past,...past.map((_,i)=>row(i+120,'old'+i)),row(240,'new'),row(241,'new'),
    row(242,'editor',false,true),row(243,'second'),row(244,'third',true,true),row(245,'third')];
  const result = await debuts(client(articles),issue,true);
  assert.deepEqual(result.map(r=>r.id).sort(),[240,243,245]);
});
test('The first issue includes each eligible writer. An empty issue has no invented bylines.',async()=>{
  assert.deepEqual(await debuts(client([row(0,'first'),row(1,'first')]),issue,false),[{user_id:'first',id:0}]);
  assert.deepEqual(await debuts(client([row(1,'editor',false,true)]),issue,false),[]);
});
test('An archive lookup failure cannot reclassify returning writers as new',async()=>{
  const c=client([row(1,'old')]);
  const from=c.from;
  let calls=0;
  c.from=v=>{if (++calls>1) throw Error('unavailable');return from(v);};
  await assert.rejects(debuts(c,issue,true),/unavailable/);
});
test('Excerpts keep the opening paragraph and readable link text',()=>{
  assert.equal(excerpt('  First [line](https://example.test/). \n\nLater.'),'First line.');
  assert.ok(excerpt('🌱'.repeat(500)).endsWith('🌱…'));
  assert.ok(excerpt('a '.repeat(400)).length<210);
});
test('Only the four editorial exercises can prefill Ada, in all three languages',()=>{
  for (const lang of ['tr','en','de']) {
    const lines = ['1','2','3','4'].map(n=>opening(n,lang));
    assert.equal(new Set(lines).size,4);
    assert.ok(lines.every(str=>str.length>80));
  }
  for(const s of ['0','5','javascript:alert(1)','constructor','2&text=words',null])assert.equal(opening(s,'tr'),'');
  assert.equal(opening('2','__proto__'),'');
});
test('Reading and listening suggestions point to the local catalogue in each language',()=>{
  const jukebox=fs.readFileSync('jukebox.js','utf8'), archive=fs.readFileSync('notes.html','utf8');
  for(const topic of ['food','literature','fashion','travel','design','art','music','nightlife','cinema','beauty','astrology','culture','tech','sport','constructor','']) {
    for(const lang of ['en','tr','de']) {
      const pair=pairing(topic,lang);
      assert.ok(fs.existsSync('notes-'+pair.page+'.html'));
      assert.ok(archive.includes(pair.title));
      assert.ok(jukebox.includes("'"+pair.code+"','"+pair.name+"'"));
    }
  }
  assert.equal(pairing('travel','tr').name,'Istanbul Evenings');
});
