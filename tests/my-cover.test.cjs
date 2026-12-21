const test = require('node:test');
const assert = require('node:assert/strict');
const {normalise,get,save} = require('../my-cover.js');

test('Ink is selected from a fixed palette. Display names have a safe length.',()=>{
  assert.equal(normalise({name:'x',ink:'url(example)'}),null);
  assert.equal(normalise({name:['x'],ink:'pine'}),null);
  assert.equal(normalise({name:'  Pazar   Sabahı \u202e',ink:'pine'}).name,'Pazar Sabahı');
  assert.equal(normalise({name:'🌿'.repeat(27),ink:'claret'}).name,'🌿'.repeat(26));
  assert.deepEqual(normalise({name:'',ink:'navy',extra:'ignored'}),{name:'',ink:'navy'});
});
test('Opt-in covers are isolated per account, can be reset and survive malformed data',()=>{
  const store = new Map();
  global.localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
  const edition={ink:'umber',name:'Winter'};
  assert.equal(save('',edition),false);
  assert.equal(get('one'),null);
  assert.equal(store.size,0);
  assert.ok(save('one',edition));
  assert.deepEqual(get('one'),edition);
  assert.equal(get('two'),null);
  assert.ok(save('two',{name:'Only mine',ink:'navy'}));
  assert.ok(save('one',null));
  assert.equal(get('one'),null);
  assert.equal(get('two').ink,'navy');
  store.set([...store.keys()][0],'{');
  assert.equal(get('two'),null);
  delete global.localStorage;
  assert.equal(get('two'),null);
  assert.equal(save('two',edition),false);
});
test('The cover is optional and its user-defined name is escaped in the reader',()=>{
  const html=require('node:fs').readFileSync('magazine-reader.html','utf8');
  assert.ok(html.includes('window.RDMyCover?.get(readerUser)'));
  assert.ok(html.includes('escMR(cover.name)'));
  assert.ok(html.includes('class="rd-front-logo"'));
});
