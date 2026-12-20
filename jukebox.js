(()=>{
'use strict';
const host=document.getElementById('jukebox');
if(!host||host.shadowRoot)return;
const inline=host.hasAttribute('data-inline');
const shadow=host.attachShadow({mode:'open'});
const $=id=>shadow.getElementById(id);
const root=document.createElement('div');
root.className=inline?'radio inline':'radio';
const style=document.createElement('link');style.rel='stylesheet';style.href='jukebox.css';
root.hidden=true;
style.onload=()=>{root.hidden=false};
style.onerror=()=>{host.replaceChildren(document.createElement('a'));host.firstChild.href='jukebox.html';host.firstChild.textContent='Jukebox';shadow.replaceChildren(document.createElement('slot'))};
root.innerHTML=`
<div class="sheet">
<header class="mast">
 <h2 class="section-name">Jukebox</h2><a id="open" class="open" href="jukebox.html"></a>
 <div class="brand"><a href="index.html"><img src="brand-wordmark.svg" alt="Reedefined"></a><span>Jukebox</span></div>
 <div role="group" id="languages" class="languages"><button type="button" lang="tr" aria-label="Türkçe">TR</button><button type="button" lang="en" aria-label="English">EN</button><button type="button" lang="de" aria-label="Deutsch">DE</button></div>
</header>
<div>
 <section class="feature" aria-labelledby="name">
  <div class="album">
   <div class="disc" aria-hidden="true">
    <div class="label">
     <svg viewBox="0 0 120 120">
      <defs><path id="arc" d="M 15,60 A45 45 0 0 1 105,60"/><path id="lower" d="M 10,60 A50 50 0 0 0 110,60"/></defs>
      <g fill="none" stroke="currentColor"><circle cx="60" cy="60" r="55" stroke-width=".6"/><circle cx="60" cy="60" r="40" stroke-width=".7"/><circle cx="60" cy="60" r="18" stroke-width=".4"/></g>
      <g text-anchor="middle" font-weight="600"><text font-size="8.7" letter-spacing="2"><textPath href="#arc" startOffset="50%">REEDEFINED</textPath></text><text font-size="7.5" letter-spacing="2.1"><textPath href="#lower" startOffset="50%">JUKEBOX</textPath></text>
      <text x="60" y="36" font-size="12" id="albumCode">A1</text><text x="60" y="91" font-size="7" letter-spacing="1.2">STEREO</text>
      <path d="M89 51l1.5 7.5L97 60l-6.5 1.5L89 69l-1.5-7.5L81 60l6.5-1.5zM31 51l1.5 7.5L39 60l-6.5 1.5L31 69l-1.5-7.5L23 60l6.5-1.5z"/></g>
     </svg>
    </div>
   </div>
   <div class="sleeve"><img id="illustration" loading="lazy" decoding="async" width="1254" height="1254" src="images/ada-radio.webp" alt=""><button type="button" id="dial"></button></div>
  </div>
  <div class="player">
   <div class="eyebrow"><span class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span id="kicker"></span></div>
   <div aria-live="polite" aria-atomic="true"><h1 id="name" lang="en">Sunday Morning</h1><p id="note"></p></div>
   <div id="tuner" role="group"></div>
   <div class="timeline">
    <span id="elapsed">0:00</span><input id="seek" type="range" min="0" step="0.05" value="0" max="195"><span id="length">3:15</span>
   </div>
   <div class="transport">
    <div class="main-controls">
     <button id="prev" type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4.6 4.2h2.5v15.6H4.6zM19.4 4.2v15.6L7.3 12Z"/></svg></button>
     <button id="play" type="button"><svg aria-hidden="true" class="play-icon" viewBox="0 0 24 24"><path d="M6.5 3.2a.9.9 0 0 1 1.3-.78l13.3 8.82a.9.9 0 0 1 0 1.52L7.8 21.58a.9.9 0 0 1-1.3-.78Z"/></svg><svg aria-hidden="true" viewBox="0 0 24 24" class="pause-icon"><rect x="5.2" y="3.5" width="4.3" height="17" rx=".8"/><rect x="14.5" y="3.5" width="4.3" height="17" rx=".8"/></svg></button>
     <button id="next" type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M17 4.2h2.5v15.6H17zM4.6 4.2v15.6L16.7 12Z"/></svg></button>
    </div>
    <div class="others">
     <button id="repeat" type="button" aria-pressed="false"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3.3 11V9.5A4 4 0 0 1 7.3 5.5H20M16.5 2 20 5.5 16.5 9M20.7 13v1.5a4 4 0 0 1-4 4H4m3.5 3.5L4 18.5 7.5 15"/></svg></button>
     <div class="vol">
      <button id="mute" type="button">
       <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path class="loud" d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9.5 9.5 0 0 1 0 13"/><path class="silent" d="m16 9 6 6m-6 0 6-6"/></svg>
      </button>
      <input id="volume" max="100" step="1" value="72" type="range" min="0">
     </div>
    </div>
   </div>
   <audio id="audio" preload="none"></audio><p id="error" role="alert"></p>
  </div>
 </section>
 <section aria-labelledby="stations">
  <div class="stations-head"><h2 id="stations"></h2><p id="description"></p></div>
  <div class="grid" id="choices"></div>
  <details class="liner">
   <summary id="linerTitle"></summary>
   <div class="essay">
    <strong id="linerName"></strong>
    <p id="linerCopy"></p>
    <button id="listenAt" type="button"></button>
   </div>
   <div class="credits">
    <span id="production"></span>
    <a href="https://www.schristiancollins.com/generaluser.php" target="_blank" rel="noopener noreferrer">GeneralUser GS · S. Christian Collins</a>
    <a href="https://archive.org/details/SalamanderGrandPianoV3" target="_blank" rel="noopener noreferrer">Salamander Grand Piano V3 · Alexander Holm</a>
    <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">CC BY 3.0</a>
   </div>
  </details>
 </section>
</div>
</div>
`;
shadow.append(style,root);
if(inline){$('name').setAttribute('role','heading');$('name').setAttribute('aria-level','3')}
const tracks=[
 ['A1','Sunday Morning','#d34b2b',195.109],
 ['A2','New York After Dark','#395160',209.763],
 ['A3','The Reading Room','#687650',210.286],
 ['B1','Paris Café','#a44343',200.751],
 ['B2','Istanbul Evenings','#247171',202.684],
 ['B3','Vinyl Stories','#ae6b25',220.865]
];
const notes=[
 [
  36,
  "Vibrafonun ilk cümlesini aklında tut. Gitar aynı akorların üzerinde cümleyi başka türlü bitiriyor, sanki masanın karşısından cevap veriyor.",
  "Hold on to the opening vibraphone phrase. The guitar takes it up and changes the ending, like someone answering across a café table.",
  "Merke dir die erste Phrase des Vibrafons. Die Gitarre greift sie auf und ändert den Schluss, wie eine Antwort von der anderen Seite des Tisches."
 ],
 [
  87,
  "Trompet sustuğunda bası takip et. Piyano kısa cümlelerle öne çıkarken o hâlâ aynı sokakta, adım adım yürüyor.",
  "Follow the bass as the muted trumpet falls silent. The piano takes the lead in short phrases while the bass keeps walking down the same street.",
  "Folge dem Bass, wenn die gedämpfte Trompete verstummt. Das Klavier übernimmt mit kurzen Phrasen, während der Bass dieselbe Straße entlangspaziert."
 ],
 [
  56,
  "Çello söze girdiğinde piyano bir an bekliyor. Cevabını üst perdeden, birkaç notayla veriyor. Benim en sevdiğim yer aradaki o küçük boşluk.",
  "The cello enters and the piano waits a moment before answering a few notes high above it. My favourite part is that little space in between.",
  "Als das Cello einsetzt, wartet das Klavier einen Moment und antwortet dann mit wenigen hohen Tönen. Am liebsten mag ich die kleine Lücke dazwischen."
 ],
 [
  25,
  "Akordeonun cümlesini klarnet bu kez başka bir yerden başlatıyor. Altta gitarın iki kısa vuruşu valsin adımlarını sayıyor.",
  "The clarinet comes in with a different take on the accordion’s tune. Underneath, two short guitar strokes count out the steps of the waltz.",
  "Die Klarinette greift die Akkordeonmelodie mit einem neuen Auftakt auf. Darunter zählen zwei kurze Gitarrenschläge die Walzerschritte."
 ],
 [
  97,
  "Vurmalılar çekildiğinde dokuz sekizliği içinden saymaya devam et. İki, iki, iki, üç. Flütle tellilerin arasındaki boşlukta bile o son üçlü duyuluyor.",
  "Keep counting when the drums drop away. Two, two, two, three. Listen for that last group of three in the space between the flute and the plucked strings.",
  "Zähle weiter, wenn das Schlagzeug aussetzt. Zwei, zwei, zwei, drei. Selbst zwischen Flöte und gezupften Saiten schwingt die letzte Dreiergruppe nach."
 ],
 [
  112,
  "Bakır üflemeliler çekilince basla gitar baş başa kalıyor. Birkaç ölçü sonra orgun aynı ritmin üstüne nasıl yerleştiğini dinle.",
  "The brass steps back and the bass and guitar come into focus. A few bars later, listen to the organ settle into the very same groove.",
  "Wenn die Bläser zurücktreten, rücken Bass und Gitarre nach vorn. Ein paar Takte später setzt die Orgel über demselben Rhythmus ein."
 ]
];
const words={
 tr:{
  linerTitle:'Ada’nın dinleme notu',jump:'Buradan dinle',production:'Kod ve sanal çalgılarla hazırlanmış özgün kayıtlar. Piyano örnekleri A2, A3 ve B1 için yeniden örneklendi ve miksajda işlendi.',
  language:'Dil',kicker:'Ada’nın seçkisi',stations:'İstasyonlar',description:'Vol. 1 · 6 beste · 20:39',
  illustration:'Ada, New York manzaralı odasında ahşap radyosunu ayarlıyor.',
  tuner:'İstasyon kadranı',play:'Çal',pause:'Duraklat',prev:'Önceki istasyon',next:'Sonraki istasyon',repeat:'Bu kaydı tekrarla',seek:'Kayıt içinde ilerle',volume:'Ses düzeyi',mute:'Sesi kapat',unmute:'Sesi aç',
  error:'Kayıt çalınamadı. Lütfen biraz sonra tekrar dene.',
  genres:['Bossa nova','Gece cazı','Piyano ve yaylılar','Musette valsi','Hicaz · 9/8','60’lar soul'],
  lines:['Kahveni al. İlk sayfayı birlikte çevirelim.','Şehir uyumadan son bir caz molası.','Kitabın açık kalsın. Sesi biraz kısalım.','Köşedeki masadan bir akordeon sesi geliyor.','Vapur iskeleden ayrılıyor. Ritim dokuz sekiz.','Plağın bu yüzünde biraz dans var.']
 },
 en:{
  linerTitle:'Ada’s listening note',jump:'Listen from here',production:'Original recordings made with code and virtual instruments. Piano samples resampled and mixed for A2, A3 and B1.',
  language:'Language',kicker:'Ada’s picks',stations:'Stations',description:'Vol. 1 · 6 tracks · 20:39',
  illustration:'Ada tunes a wooden radio overlooking the New York skyline.',
  tuner:'Station dial',play:'Play',pause:'Pause',prev:'Previous station',next:'Next station',repeat:'Repeat this track',seek:'Playback position',volume:'Volume',mute:'Mute',unmute:'Unmute',error:'Unable to play. Please try again in a moment.',
  genres:['Bossa nova','Late-night jazz','Piano and strings','Musette waltz','Hicaz · 9/8','’60s soul'],
  lines:['Grab your coffee. Let’s turn the first page.','One last jazz break before the city sleeps.','Keep your book open. Let’s turn the music down.','An accordion plays at the corner table.','The ferry pulls away in nine-eight time.','There’s a little dancing on this side of the record.']
 },
 de:{
  linerTitle:'Adas Hörtipp',jump:'Ab hier hören',production:'Eigene Aufnahmen mit Code und virtuellen Instrumenten. Klavierklänge für A2, A3 und B1 neu abgetastet und abgemischt.',
  language:'Sprache',kicker:'Adas Auswahl',stations:'Sender',description:'Vol. 1 · 6 Stücke · 20:39',
  illustration:'Ada stellt ihr Holzradio ein. Vor dem Fenster liegt New York.',
  tuner:'Senderskala',play:'Abspielen',pause:'Pause',prev:'Vorheriger Sender',next:'Nächster Sender',repeat:'Dieses Stück wiederholen',seek:'Wiedergabeposition',volume:'Lautstärke',mute:'Ton aus',unmute:'Ton an',error:'Wiedergabe fehlgeschlagen. Bitte versuche es gleich noch einmal.',
  genres:['Bossa Nova','Jazz bei Nacht','Klavier und Streicher','Musette-Walzer','Hicaz · 9/8-Takt','Soul der 60er'],
  lines:['Hol dir einen Kaffee. Wir blättern zusammen um.','Noch ein wenig Jazz, bevor die Stadt einschläft.','Lies ruhig weiter. Ich drehe die Musik leiser.','Am Ecktisch spielt jemand Akkordeon.','Die Fähre legt ab, im Neunachteltakt.','Auf dieser Plattenseite wird getanzt.']
 }
};
const files=Object.fromEntries(tracks.map(([code])=>[code,"audio/"+code+".mp3?v=vol1"]));
const audio=$('audio'),seek=$('seek'),volume=$('volume');
let pending=null,current=0,lang='tr',display=words.tr,lastVolume=.72,generation=0;
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function title(el,label){el.setAttribute('aria-label',label);el.title=label}
function progress(){
 const duration=Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:tracks[current][3];
 const time=Math.max(0,Math.min(pending??(audio.currentTime||0),duration));
 const length=clock(Math.round(duration)),elapsed=audio.ended?length:clock(time);
 seek.max=String(duration);seek.value=String(time);
 seek.style.setProperty('--pct',(time/duration*100)+'%');
 seek.setAttribute('aria-valuetext',elapsed+' / '+length);
 $('elapsed').textContent=elapsed;$('length').textContent=length;
}
function level(){
 const v=audio.muted?0:Math.round(audio.volume*100);
 volume.value=v;
 volume.style.setProperty('--pct',v+'%');
 volume.setAttribute('aria-valuetext',v+'%');
 root.classList.toggle('muted',v===0);
 title($('mute'),v?display.mute:display.unmute)
}
function updateButtons(){
 const active=!audio.paused&&!audio.ended;
 root.classList.toggle('playing',active);
 title($('play'),active?display.pause:display.play);
 title($('dial'),active?display.pause:display.play);
 $('repeat').setAttribute('aria-pressed',String(audio.loop));
 for(let i=0;i<tracks.length;i++){
  const [code,name]=tracks[i],selected=current===i;
  const what=selected&&active?display.pause:display.play;
  const station=$('item'+i),tune=$('key'+i);
  title(tune,code+' · '+name+' · '+what);
  title(station,code+' · '+name+' · '+display.genres[i]+' · '+clock(Math.round(tracks[i][3]))+' · '+what);
  for(const el of [station,tune]) el.setAttribute('aria-pressed',String(selected));
 }
}
function draw(){
 const [code,name,color]=tracks[current];
 $('name').textContent=name;$('name').dataset.key=code;
 $('name').lang=current===3?'fr':'en';
 $('linerName').textContent=code+' · '+name;
 $('linerCopy').textContent=notes[current][{tr:1,en:2,de:3}[lang]];
 $('listenAt').textContent='▶  '+display.jump+' · '+clock(notes[current][0]);
 $('note').textContent=display.lines[current];$('albumCode').textContent=code;
 root.style.setProperty('--label',color);
 $('open').href='jukebox.html?lang='+lang+'&station='+code;
 updateButtons();progress();
}
function language(next){
 lang=next;display=words[lang];root.lang=lang;
 $('open').textContent=({tr:'Tam sayfada aç',en:'Open full page',de:'Großansicht'})[lang]+' →';
 $('open').href='jukebox.html?lang='+lang+'&station='+tracks[current][0];
 $('languages').setAttribute('aria-label',display.language);
 for(const el of $('languages').children)el.setAttribute('aria-pressed',String(el.lang===lang));
 for(const k of ['kicker','stations','description','linerTitle','production'])$(k).textContent=display[k];
 $('illustration').alt=display.illustration;$('tuner').setAttribute('aria-label',display.tuner);
 for(const k of ['prev','next','repeat','seek','volume'])title($(k),display[k]);
 if($('error').textContent)$('error').textContent=display.error;
 tracks.forEach((t,i)=>{$('genre'+i).textContent=display.genres[i]+' · '+clock(Math.round(t[3]))});
 draw();level()
}
function trouble(){
 $('error').textContent=display.error;updateButtons()
}
async function start(){
 const id=++generation;$('error').textContent='';
 try{await audio.play()}catch(err){if(generation===id&&err.name!=='AbortError')trouble()}
}
function toggle(){
 if(audio.paused||audio.ended){if(audio.ended)audio.currentTime=0;start()}
 else{generation++;audio.pause()}
}
function select(index,play=true){
 pending=null;
 generation++;
 current=(index+tracks.length)%tracks.length;
 audio.src=files[tracks[current][0]];
 draw();if(play)start()
}
function choose(index){
 if(index===current)toggle();
 else select(index)
}
tracks.forEach(([code,name],i)=>{
 const tune=document.createElement('button');tune.id='key'+i;tune.type='button';tune.textContent=code;
 tune.onclick=()=>choose(i);$('tuner').append(tune);
 const station=document.createElement('button');station.id='item'+i;station.type='button';station.className='item';
 station.innerHTML='<span class="code">'+code+'</span><span class="item-body"><span lang="'+(i===3?'fr':'en')+'" class="item-title">'+name+'</span><span class="genre" id="genre'+i+'"></span></span><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M5 3.2 16 10 5 16.8Z"/></svg>';
 station.append(shadow.querySelector('.bars').cloneNode(true));
 station.onclick=()=>choose(i);$('choices').append(station);
});
for(const el of $('languages').children)el.onclick=()=>{document.documentElement.lang=el.lang;language(el.lang);try{localStorage.setItem('rd-lang',el.lang)}catch{};const url=new URL(location.href);url.searchParams.set('lang',el.lang);history.replaceState(null,'',url)};
$('play').onclick=toggle;
$('dial').onclick=toggle;
$('next').onclick=()=>select(current+1);
$('prev').onclick=()=>select(current-1);
$('repeat').onclick=()=>{audio.loop=!audio.loop;updateButtons()};
$('mute').onclick=()=>{
 if(audio.muted||audio.volume===0){
  if(audio.volume===0)audio.volume=lastVolume;
  audio.muted=false
 }else audio.muted=true;
 level()
};
volume.oninput=()=>{
 const v=Number(volume.value)/100;
 if(v>0)lastVolume=v;
 audio.volume=v;audio.muted=v===0;level()
};
function jumpTo(t){
 if(audio.readyState>=1){pending=null;audio.currentTime=t}
 else{
  pending=t;
  if(audio.networkState!==2){audio.preload='metadata';audio.load()}
 }
 progress()
}
seek.oninput=()=>jumpTo(Number(seek.value));
$('listenAt').onclick=()=>{
 jumpTo(notes[current][0]);start();
 $('play').focus({preventScroll:true});
 $('play').scrollIntoView({block:'center',behavior:'instant'})
};
audio.ontimeupdate=progress;audio.onloadedmetadata=()=>{
 if(pending!==null){const t=pending;pending=null;audio.currentTime=t}
 progress()
};
audio.onvolumechange=level;audio.onplay=updateButtons;audio.onpause=updateButtons;
audio.onended=()=>{if(current<tracks.length-1)select(current+1);else{progress();updateButtons()}};
audio.onerror=trouble;
document.addEventListener('keydown',e=>{
 if(inline||e.code!=='Space'||e.metaKey||e.altKey||e.ctrlKey||e.target!==document.body)return;
 e.preventDefault();if(!e.repeat)toggle()
});
audio.volume=.72;
if(Math.abs(audio.volume-.72)>.05){volume.style.display='none';volume.parentElement.style.width='auto'}
const params=new URLSearchParams(location.search);
let stored;try{stored=localStorage.getItem('rd-lang')}catch{}
const supported=key=>Object.hasOwn(words,key);
const initial=inline?document.documentElement.lang:[params.get('lang'),stored,'en'].find(supported);
const first=tracks.findIndex(t=>t[0]===params.get('station'));
select(first<0?0:first,false);language(supported(initial)?initial:'en');
if(!inline)document.documentElement.lang=lang;
else new MutationObserver(()=>{const l=document.documentElement.lang;if(supported(l)&&l!==lang)language(l)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
host.addEventListener('rd:station',event=>{const index=tracks.findIndex(t=>t[0]===event.detail);if(index>=0)select(index,false)});
if(inline && 'IntersectionObserver' in window){
  const observer=new IntersectionObserver(([entry])=>{
    document.body.classList.toggle('rd-jukebox-in-view',entry.isIntersecting);
  },{rootMargin:'-70px 0px -110px 0px'});
  observer.observe(host);
}
})();
