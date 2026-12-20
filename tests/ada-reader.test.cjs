// Run from the repository root with node --test tests/ada-reader.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = file => fs.readFileSync(file,'utf8');
const src = read('ada-reader.js');
new vm.Script(src);
const window = {};
vm.runInNewContext(read('ada-weekend.js'),{window});
const {weekly,cities} = window.AdaWeekend;
const core = src.slice(0,src.indexOf('  const lang ='))+
  'window.core={closest,live,intent,choose,text,lookup,films};})();';
vm.runInNewContext(core,{window});
const {closest,live,intent,choose,text} = window.core;
function source(href) {
  const url = new URL(href);
  assert.equal(url.protocol,'https:');
  assert.equal(url.username+url.password,'');
}
function translations(labels) {
  for (const l of ['tr','en','de']) assert.ok(labels[l]?.trim());
}
test('both reader surfaces load the local catalogues before the guide and the wink after it',()=>{
  for (const file of ['index.html','newsstand.html']) {
    const html=read(file);
    const order=['reading-lists.js','notes.js','ada-weekend.js','ada-reader.js','ada-wink.js']
      .map(path=>html.indexOf('src="'+path+'" defer'));
    assert.ok(order[0]>0 && order.every((n,i)=>!i||n>order[i-1]));
  }
  assert.doesNotMatch(src,/\bfetch\s*\(|XMLHttpRequest|sendBeacon|watchPosition|anthropic|supabase/i);
  assert.equal(src.match(/getCurrentPosition/g).length,1);
  assert.match(read('privacy.html'),/id="ada-reader-privacy"/);
  for(const entry of Object.values(text))assert.ok(entry.length===3&&entry.every(s=>s.trim()));
});
test('Friday edit has a complete set in each language and a dated exhibition',()=>{
  assert.equal(new Date(weekly.friday+'T12:00Z').getUTCDay(),5);
  translations(weekly.intro);
  for(const lang of ['tr','en','de']){
    const b=weekly.books[lang];
    assert.ok(b.title.trim()&&b.author.trim());
    source(b.href);
  }
  for(const entry of [weekly.film,weekly.exhibit,weekly.song,weekly.find]){
    source(entry.href);
    assert.ok(entry.title.trim()&&entry.credit.trim());
  }
  assert.ok(weekly.exhibit.until>=weekly.friday);
  assert.ok(live(weekly.exhibit,weekly.exhibit.until));
  assert.ok(!live(weekly.exhibit,'2999-01-01'));
});
test('city recommendations, sources, names, expiry and nearest match',()=>{
  assert.ok(cities.length>=12);
  for (const city of cities) {
    for(const entry of [city.art,city.events,city.books])source(entry[1]);
    source(city.pick.href);
    translations(city.pick.tip);
    if(city.pick.until)assert.match(city.pick.until,/^\d{4}-\d\d-\d\d$/);
    assert.equal(intent(city.name).city,city);
    assert.equal(closest({latitude:city.lat,longitude:city.lon}),city);
  }
  assert.equal(closest({latitude:49.59,longitude:11.0}).name,'Nürnberg');
  assert.equal(closest({latitude:0,longitude:0}),undefined);
  assert.equal(intent('Weekend in Munich').city.name,'München');
  assert.equal(intent('Londra’da hafta sonu').kind,'weekend');
  assert.equal(intent("Istanbul'da hangi sergiler var?").city.name,'İstanbul');
});
test('moods, topics and follow-ups keep the reader inside curated material',()=>{
  for (const [q,k] of [['bir kahve molası','coffee'],['Etwas Ruhiges','quiet'],['a little inspiration','inspire'],
     ['biraz caz','jazz'],['im Kino','cinema'],['another one','again'],['hello','surprise'],['###','other']])assert.equal(intent(q).kind,k);
  const items=[{topic:'music',news:true},{topic:'music',news:false}];
  const books=['a','b','c'];
  assert.equal(choose('music',0,items,books).note,items[0]);
  assert.equal(choose('music',1,items,books).note,items[1]);
  assert.ok(books.includes(choose('quiet',2,items,books).book));
  assert.equal(choose('world',3,items,books).note,items[0]);
});
test('explicit requests for jazz, authors and artists take priority',()=>{
  const jazz={topic:'music',href:'/notes-sonny-clark'};
  const items=[{topic:'music',href:'notes-piano.html'},jazz];
  const books=[{title:'Other book',author:'Other author'},{title:'Görünmez Kentler',author:'Italo Calvino'}];
  assert.equal(choose('jazz',0,items,books).note,jazz);
  assert.equal(choose('jazz',0,items,books).song[1],'Miles Davis');
  assert.equal(choose('literature',0,items,books,'Calvino öner').book,books[1]);
  const art={topic:'art',source:'Anna Atkins · Photograph'};
  assert.equal(choose('art',0,[{topic:'art'},art],books,'Anna Atkins').note,art);
});
test('Film names in each edition, misspellings and sequel before city or generic recommendations',()=>{
  const {lookup,films}=window.core;
  for(const name of ['Home Alone','HomeAlone','HOME ALONE!', 'home alon', 'Home Alnoe','Evde Tek Başına','evde tek basina filmi', 'Kevin – Allein zu Haus','Home Alone soundtrack'])assert.equal(lookup(name).film,'home',name);
  for(const name of ['Evde tek başına 2', 'Home Alone 2: Lost in New York','Kevin allein in New York'])assert.equal(lookup(name).film,'lost',name);
  assert.equal(lookup('Home Alone 3'),null);
  assert.equal(lookup('Paris Café').station,3);
  assert.ok(lookup(weekly.film.title));
  for(const f of films){
    source(f.href);assert.ok(f.notes.length===3&&f.notes.every(Boolean));
    for(const id of f.related)assert.ok(films.some(g=>g.id===id));
  }
});
test('Both pages expose the player and a separate, optional conversation panel',()=>{
  for(const file of ['index.html','newsstand.html']){
    const html=read(file);
    assert.ok(html.indexOf('ada-conversation.js')>0&&html.indexOf('ada-conversation.js')<html.indexOf('ada-reader.js'));
    assert.match(html,/href="#jukebox"/);
    assert.match(html,/id="jukebox" data-inline/);
  }
  assert.match(read('jukebox.js'),/preload="none"/);
  assert.doesNotMatch(read('jukebox.js'),/spotify\.com|autoplay/);
  assert.match(read('privacy.html'),/doc.readerAI/);
  for(const code of ['A1','A2','A3','B1','B2','B3'])assert.ok(fs.statSync('audio/'+code+'.mp3').size>10000);
});
