const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {topics,destination,archiveLink,findPiece} = require('../topic-invite.js');
const read = f => fs.readFileSync(f,'utf8');
const notes = [
  {topic:'music',href:'notes-piano.html'},
  {topic:'music',href:'notes-sonny-clark.html',news:true},
  {topic:'art',href:'notes-le-gray.html',news:true}
];

function lookup(topic, result) {
  const events=[];
  const client={from(name){
    events.push(name);
    return {
      select(key){events.push(key);return this;},
      eq(k,v){events.push([k,v]);return this;},
      order(k,{ascending}){events.push([k,ascending]);return this;},
      limit(n){events.push(n);return result;}
    };
  }};
  return {client,verify(){
    assert.deepEqual(events,['published_contributions','id',['is_editors_letter',false],['category',topic],
      ['issue_launch',false],['updated_at',false],['id',false],1]);
  }};
}
test('All nine home topics are real buttons, with a matching desk option',()=>{
  const keys=[...read('index.html').matchAll(/<button type="button" class="tag" data-topic="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(keys).size,9);
  assert.deepEqual(keys,topics);
  for(const key of keys) assert.ok(read('editor-portal.html').includes('<option value="'+key+'"'));
  for(const key of ['topic.first','topic.yes','topic.later','topic.reader','topic.activate','topic.failed','topic.retry','topic.error','cat.photography']){
    assert.equal(read('i18n.js').split("'"+key+"':").length,4);
  }
});
test('Click opens the newest public article in that topic, ahead of the house archive',async()=>{
  const q=lookup('music',{data:[{id:142}]});
  assert.equal(await findPiece(q.client,'music',()=>assert.fail('unexpected fallback'),'tr'),'article.html?id=142');
  q.verify();
});
test('Public notes use the chosen language and only matching topics',async()=>{
  const q=lookup('music',{data:[]});
  assert.equal(await findPiece(q.client,'music',async()=>notes,'de'),'notes-sonny-clark.html?lang=de');
  q.verify();
  assert.equal(archiveLink(notes,'photography','tr'),'notes-le-gray.html?lang=tr');
  assert.equal(archiveLink(notes,'literature','en'),null);
  assert.throws(()=>archiveLink([{topic:'food',href:'https://example.test/'}],'food','tr'));
});
test('An invitation requires a verified empty category in both sources',async()=>{
  const empty=lookup('culture',{data:[]});
  assert.equal(await findPiece(empty.client,'culture',async()=>notes,'tr'),null);
  await assert.rejects(findPiece(empty.client,'culture',async()=>undefined,'tr'));
  const failed=lookup('culture',{data:null,error:Error('unavailable')});
  await assert.rejects(findPiece(failed.client,'culture',async()=>notes,'tr'));
  await assert.rejects(findPiece(null,'culture',async()=>[],'de'));
});
test('Guests, readers and writers have distinct next steps. Invalid topics never become links.',()=>{
  assert.equal(destination('culture','guest'),'portal.html?signup=contrib&write=culture');
  assert.equal(destination('culture','reader'),'newsstand.html?write=culture');
  assert.equal(destination('cinema','contrib'),'editor-portal.html?new=1&topic=cinema');
  for(const invalid of ['','constructor','https://example.test','design&draft=3','__proto__',null]){
    assert.equal(destination(invalid,'contrib'),'choose.html');
    assert.equal(destination(invalid,'reader'),'newsstand.html');
  }
});
