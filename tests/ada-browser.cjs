// From repository root with Playwright available: node tests/ada-browser.cjs
// All requests are intercepted. No user account, database or API key needed.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const origin = 'https://desk.test';
function mockClient() {
  const session = {user:{id:'writer',user_metadata:{role:'contrib'}},access_token:'test'};
  window.requests=[]; window.saves=[];
  window.supabase = {createClient:()=>({
    auth:{getSession:async()=>({data:{session}}),onAuthStateChange(fn){window.authEvent=fn;}},
    functions:{async invoke(name,{body}) {
      requests.push({name,body});
      if (window.hold) await new Promise(resolve=>window.release=resolve);
      if (window.fail) return {error:{context:Response.json({error:'burst'},{status:429})}};
      return {data:{reply:'Feedback <img src=x onerror=alert(1)>',replacement:body.task==='copy'?'iskele':''}};
    }},
    from(table){
      let query = {select(){return this;}, eq(){return this;}, limit(){return this;},order(){return this;},
        insert(d){saves.push(d);return this;},update(d){saves.push(d);return this;},
        single:async()=>({data:{id:99}}), maybeSingle:async()=>({data:null}),
        then(resolve){resolve({data:table==='publication_calendar'?[{
          issue:1,launch:'2027-02-01',deadline:'2027-01-15',released:false,accepting:true
        }]:[]});}};
      return query;
    },
    channel(){return {on(){return this;},subscribe(){}};}
  })};
}
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM || undefined,
    args:process.env.CHROMIUM ? ['--no-sandbox'] : [],headless:true});
  try {
    const page=await browser.newPage({serviceWorkers:'block',viewport:{width:1380,height:940}});
    const errors=[];
    page.on('pageerror',err=>{errors.push(err.message);console.error(err.message);});
    page.setDefaultTimeout(4500);
    await page.route('**/*',route=>{
      const url=new URL(route.request().url());
      if(url.hostname==='cdn.jsdelivr.net' && url.pathname.includes('supabase'))
        return route.fulfill({contentType:'text/javascript',body:'('+mockClient.toString()+')();'});
      const file=path.resolve('.'+url.pathname);
      if(url.origin===origin && file.startsWith(process.cwd()+'/') && fs.existsSync(file) && fs.statSync(file).isFile())
        return route.fulfill({path:file});
      return route.abort();
    });
    const l=s=>page.locator(s);
    const click=async selector=>l(selector).click();
    const snap=async file=>{if(process.env.ADA_SCREENSHOTS) await page.screenshot({path:file+'.png'});};
    const tr=async lang=>click('.lang-btn[data-lang="'+lang+'"]');
    const send=async()=>{await l('#ada-consent').check();await click('#ada-send');};
    const checkWidth=async()=>{
      const dims=await page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth,
        document.querySelector('#ada-scroll').scrollWidth,document.querySelector('#ada-scroll').clientWidth]);
      assert.ok(dims[0]<=dims[1]+1 && dims[2]<=dims[3]+1,JSON.stringify(dims));
    };
    await page.goto(origin+'/dashboard.html');
    await tr('tr');
    assert.equal(await l('.desk-ada').innerText(),'Ada’ya danış');
    await click('.desk-ada');
    await l('#ada[open]').waitFor();
    await snap('ada-open');
    await click('#ada-close');
    await page.waitForFunction(()=>document.querySelector('.ada-intro img').getBoundingClientRect().top >=
      document.querySelector('.topbar').getBoundingClientRect().bottom);
    await snap('ada-closed');
    await click('.ada-intro');
    const welcomes={en:'What would you like to write about today?',de:'Worüber möchtest du heute schreiben?',tr:'Bugün ne yazmak istersin?'};
    for(const lang of ['en','de','tr']){
      await tr(lang);
      assert.equal(await l('#ada h3').textContent(),welcomes[lang]);
      assert.ok(await l('#ada [data-ada]').evaluateAll(nodes=>nodes.every(n=>n.textContent.trim())));
      await l('#ada-question').fill('Question '+lang);
      assert.ok(await l('#ada-send').isDisabled());
      await send();
      await l('#ada-log article').waitFor();
      assert.equal(await page.evaluate(()=>requests.at(-1).body.lang),lang);
      assert.equal(await l('#ada-log img').count(),0);
      await click('#ada-clear');
      assert.equal(await l('#ada-log article').count(),0);
      await checkWidth();
    }
    console.log('PASS Dashboard, tr/en/de, consent, plain text responses, clear');
    await click('#ada-close');
    await page.evaluate(()=>{setBodyPlainText('Bir liman. Gizli bölüm.\n\nBu da ikinci paragraf.');});
    async function select() {
      await page.evaluate(()=>{
        const n=document.querySelector('#col-body div').firstChild;
        const r=new Range();r.setStart(n,4);r.setEnd(n,9);
        const sel=getSelection();sel.removeAllRanges();sel.addRange(r);
      });
      await click('#ada-pick');
      assert.equal(await l('#ada-selection blockquote').textContent(),'liman');
    }
    await select();await send();await l('.ada-suggestion').waitFor();
    const request=await page.evaluate(()=>requests.at(-1));
    assert.equal(request.name,'ada-editor');assert.equal(request.body.passage,'liman');
    assert.ok(!JSON.stringify(request).includes('Gizli'));
    assert.equal(await page.evaluate(()=>saves.length),0);
    await click('.ada-suggestion button:last-child');
    assert.equal(await page.evaluate(()=>getBodyPlainText()),'Bir liman. Gizli bölüm.\n\nBu da ikinci paragraf.');
    await select();await send();await l('.ada-suggestion').waitFor();
    await page.evaluate(()=>document.querySelector('#col-body div').firstChild.appendData(' Yeni.'));
    await click('.ada-suggestion button:first-of-type');
    assert.match(await l('#ada-state').textContent(),/değişti/);
    await click('#ada-clear');
    await select();await send();await click('.ada-suggestion button:first-of-type');
    assert.equal(await page.evaluate(()=>getBodyPlainText()),'Bir iskele. Gizli bölüm. Yeni.\n\nBu da ikinci paragraf.');
    assert.equal(await page.evaluate(()=>saves.length),0);
    await click('[onclick="saveDraft()"]');
    assert.equal(await page.evaluate(()=>saves[0].body),'Bir iskele. Gizli bölüm. Yeni.\n\nBu da ikinci paragraf.');
    assert.equal(await page.evaluate(()=>saves[0].status),'draft');
    await click('.tb-submit');await l('#submit-overlay.open').waitFor();await page.evaluate(()=>closeSubmit());
    console.log('PASS Selected text isolation, reject, stale guard, apply, explicit save, submission dialog');
    await click('#ada-clear');
    await click('#ada-notes');await l('#ada-note').fill('Selected post');
    await l('#ada-file').setInputFiles({name:'notes.txt',mimeType:'text/plain',buffer:Buffer.from('My note')});
    await l('#ada-files').setInputFiles('images/ada-editor.webp');
    await l('#ada-photos img').waitFor();
    assert.equal(await page.evaluate(()=>requests.length),6);
    await click('#ada-settings summary');
    await l('#ada-preference').fill('Short sentences');
    await l('#ada-remember').check();
    await send();
    const sent=await page.evaluate(()=>requests.at(-1).body);
    assert.equal(sent.note,'Selected post\nMy note');assert.equal(sent.passage,'');assert.equal(sent.previous,'');
    assert.equal(sent.preference,'Short sentences');assert.ok(sent.images[0].startsWith('/9j/'));
    assert.ok(!JSON.stringify(sent).includes('webp'));
    assert.equal(await l('#ada-photos img').count(),0);
    assert.equal(await l('#ada-note').inputValue(),'');
    await l('#ada-include').check();await l('#ada-question').fill('And then?');await send();
    assert.match(await page.evaluate(()=>requests.at(-1).body.previous),/Feedback/);
    await click('#ada-clear');
    assert.equal(await page.evaluate(()=>localStorage.getItem('rd-ada-style-v1:writer')),'Short sentences');
    assert.ok(!await page.evaluate(()=>JSON.stringify(localStorage).includes('Selected post')));
    await click('#ada-settings summary');await click('#ada-erase');
    assert.equal(await page.evaluate(()=>localStorage.getItem('rd-ada-style-v1:writer')),null);
    console.log('PASS Note, selected social post, photo re-encoding, opt-in previous turn, preference deletion');
    await page.evaluate(()=>window.fail=true);await l('#ada-question').fill('A request');await send();
    await page.waitForFunction(()=>!document.querySelector('#ada-fields').disabled);
    assert.match(await l('#ada-state').textContent(),/dakikada/);
    await page.evaluate(()=>{window.fail=false;window.hold=true;});
    await send();await page.waitForFunction(()=>window.release);await click('#ada-clear');
    await page.evaluate(async()=>{window.release();await new Promise(r=>requestAnimationFrame(r));});
    assert.equal(await l('#ada-log article').count(),0);
    await page.evaluate(()=>{window.hold=false;window.authEvent('SIGNED_OUT',null);});
    assert.ok(!await l('#ada').isVisible());
    console.log('PASS Quota error, clearing while pending, logout');
    for(const width of [320,390,768,1024,1440]){
      await page.setViewportSize({width,height:844});
      await page.goto(origin+'/editor-portal.html');
      if(width===320)await tr('de');if(width===390)await tr('tr');
      await click(width<=950?'.ada-mobile':'.ada-intro');
      await l('#ada[open]').waitFor();
      await snap('ada-'+width);await checkWidth();
      await page.keyboard.press('Escape');
      assert.ok(!await l('#ada').isVisible());
      assert.ok(await l('#col-category').isVisible());
    }
    assert.deepEqual(errors,[]);
    console.log('PASS Layout and keyboard checks at 320, 390, 768, 1024, 1440');
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
