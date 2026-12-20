// Run from the repository root with node --test tests/reader-contents.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('magazine-reader.html','utf8');
const langScript = fs.readFileSync('i18n.js','utf8');
const reader = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(match=>match[1]).find(script=>script.includes('function monoContents('));

function fixture({mobile=false,lang='tr',search='',letter=true,count=1}={}){
  const element = () => ({
    style:{}, classList:{toggle(){},remove(){}}, addEventListener(){},
    setAttribute(){}, removeAttribute(){}, focus(){}, scrollIntoView(){}
  });
  const nodes = new Map();
  const node = key => {
    if(!nodes.has(key)) nodes.set(key,element());
    return nodes.get(key);
  };
  let url;
  const ctx = vm.createContext({
    navigator:{},localStorage:{getItem:key=>key==='rd-lang'?lang:null},
    URLSearchParams,location:{search,pathname:'/magazine-reader'},
    history:{replaceState(_state,_title,path){url=new URL(path,'https://reader.invalid')}},supabase:{createClient:()=>({})},
    ReaderAccess:{watch(){}},matchMedia:()=>({matches:mobile,addEventListener(){}}),
    addEventListener(){},document:{
      getElementById:node,querySelector:node,querySelectorAll:()=>[],
      addEventListener(){},createElement:element,head:{appendChild(){}}
    }
  });
  ctx.window=ctx;
  const run = script=>vm.runInContext(script,ctx);
  run(langScript);
  run(reader);
  ctx.count=count;
  ctx.letter=letter;
  run(`
    EDITORS_LETTER_ARTICLE=letter?{id:7,title:'Letter',profiles:{name:'M.'}}:null;
    CONTRIBUTIONS=Array.from({length:count},(_,i)=>({
      id:10+i,title:'Title '+i,category:'culture',profiles:{name:'Writer '+i}
    }));
    DYNAMIC_PAGES=CONTRIBUTIONS.map((article,i)=>({id:'m-article-'+i,
      article,label:article.profiles.name,left:'article-plate-'+i,right:'article-full-'+i}));
    readerReady=true;
    goToLinkedArticle();
    render();
  `);
  return {run,node,url:()=>url};
}

for(const [lang,title] of [['tr','İçindekiler'],['en','Contents'],['de','Inhalt']]){
  test(lang+' desktop opens opposite the cover and advances directly to the letter',()=>{
    const {run,node}=fixture({lang});
    assert.match(node('page-left').innerHTML,/rd-front-logo/);
    assert.ok(node('page-right').innerHTML.includes('>'+title+'</h1>'));
    assert.equal(node('nav-prev').disabled,true);
    assert.equal(run('nextPage(); getPages()[cur].id'),'m-editor');
    assert.equal(run('showContents(); getPages()[cur].id'),'m-contents');
    assert.match(node('page-right').innerHTML,/Writer 0/);
  });
  test(lang+' mobile shows contents immediately after the cover, also without a letter',()=>{
    const {run,node}=fixture({lang,mobile:true,letter:false});
    assert.match(node('page-right').innerHTML,/onclick="showContents\(\)"/);
    run('nextPage()');
    assert.ok(node('page-right').innerHTML.includes('>'+title+'</h1>'));
    assert.match(node('page-right').innerHTML,/data-page="2" onclick="jumpToPage\(2\)"/);
    assert.equal(run('jumpToPage(2); getPages()[cur].article.id'),10);
    assert.match(node('page-counter').textContent,/3 .* 3$/);
  });
}

test('31 stories, both horoscope pages and crossword use the real destination numbers',()=>{
  const {run}=fixture({count:31});
  const index=run('HOROSCOPES={aries:"a",pisces:"b"}; PUZZLE={}; monoContents()');
  const pages=Array.from(index.matchAll(/data-page="(\d+)" onclick="jumpToPage\((\d+)\)"/g));
  assert.equal(pages.length,35);
  pages.forEach(([,page,target],i)=>{
    assert.equal(+page,i+2);
    assert.equal(page,target);
  });
  assert.match(index,/>10<\/span>/);
  assert.doesNotMatch(index,/>010<\/span>/);
  assert.equal(run('getPages()[33].article.title'),'Title 30');
  assert.equal(run('getPages()[36].id'),'m-puzzle');
  assert.equal(run('HOROSCOPES={aries:"a"}; PUZZLE=null; getPages().length'),35);
});
test('direct links stay aligned with the index',()=>{
  for(const [search,id] of [['?article=7','m-editor'],['?article=10','m-article-0'],['?contents=1','m-contents'],['?page=1','m-contents']]){
    assert.equal(fixture({search}).run('getPages()[cur].id'),id);
  }
});
test('titles, bylines and photo URLs cannot inject index or cover markup',()=>{
  const {run}=fixture();
  const markup=run(`Object.assign(CONTRIBUTIONS[0],{title:'<b>text</b>',profiles:{name:'<script>'},
    photos:[{url:'javascript:example()'}]}); monoContents()+monoCover()+articlePlate(0)`);
  assert.doesNotMatch(markup,/<b>text|<script>|javascript:/);
  assert.match(markup,/&lt;b&gt;text/);
});


test('the Newsstand shortcut opens the personal index on both layouts',()=>{
  const stand = fs.readFileSync('newsstand.html','utf8');
  const shortcut = stand.match(/<a id="issue-contents"[^>]+>/)[0];
  assert.match(shortcut,/hidden/);
  const href = shortcut.match(/href="([^"]+)"/)[1];
  const {pathname,search} = new URL(href,'https://reader.invalid');
  assert.equal(pathname,'/magazine-reader.html');
  for(const mobile of [false,true]){
    const {node,run,url}=fixture({mobile,search});
    assert.equal(run('getPages()[cur].id'),'m-contents');
    assert.match(node('page-right').innerHTML,/İçindekiler/);
    assert.equal(url().searchParams.get('contents'),'1');
    assert.equal(run('jumpToPage(3); getPages()[cur].article.id'),10);
    assert.equal(url().searchParams.has('contents'),false);
    assert.equal(url().searchParams.get('article'),'10');
    run('showContents()');
    assert.equal(url().searchParams.has('article'),false);
  }
});

test('reloading after a page shift keeps the chosen story and avoids a stale page number',()=>{
  const original=fixture({letter:false,count:2});
  original.run('showContents(); jumpToPage(3)');
  const {search}=original.url();
  assert.equal(original.url().searchParams.get('article'),'11');
  const shifted=fixture({search,letter:true,count:2});
  assert.equal(shifted.run('getPages()[cur].article.id'),11);
  assert.equal(shifted.run('cur'),4);
  const removed=fixture({search,letter:true,count:1});
  assert.equal(removed.run('getPages()[cur].id'),'m-contents');
  assert.equal(removed.url().searchParams.has('article'),false);
  const letter=fixture({search:'?article=7'});
  assert.equal(letter.url().searchParams.get('article'),'7');
  assert.equal(fixture({letter:false,search:letter.url().search}).run('getPages()[cur].id'),'m-contents');
});
