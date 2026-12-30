"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const index=new Map(catalog.map(t=>[t.id,t]));
const categories=['All',...new Set(catalog.map(t=>t.category))];
let bookmarks=new Set(), group="All", favorites=false, current="", slide=0;
try{bookmarks=new Set(JSON.parse(localStorage.getItem('saved')||'[]').filter(id=>index.has(id)))}catch{}
const star=t=>'<button class="star" data-save="'+t.id+'" aria-label="Save '+esc(t.title)+'" aria-pressed="'+bookmarks.has(t.id)+'">'+(bookmarks.has(t.id)?'★':'☆')+'</button>';
const link=(url,name)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+' ↗</a>';
const ext=t=>t.file.split('.').pop().toLowerCase();
const sound=t=>['mp3','wav','ogg'].includes(ext(t));
const movie=t=>['mp4','webm'].includes(ext(t));
const audio=t=>'<audio controls preload="none" src="'+t.file+'" aria-label="'+esc(t.title)+'"></audio>';
function card(t){
 const badge=(sound(t)?'♫ ':movie(t)?'▶ ':'')+ext(t);
 return '<article><button class="open" data-open="'+t.id+'"><div class="media"><img loading="lazy" decoding="async" src="'+t.image+'" alt="'+esc(t.caption)+'" class="'+(t.crop?'crop':'')+'"><span class="format">'+badge+'</span></div><div class="info"><div class="title"><h3>'+esc(t.title)+'</h3></div><p>'+esc(t.prompt)+'</p></div></button>'+(sound(t)?audio(t):'')+'<div class="cap">'+link(t.url,t.tool)+star(t)+'</div></article>'
}
function draw(){
 const words=$('q').value.trim().toLowerCase().split(/\s+/);
 const rows=catalog.filter(t=>(!favorites||bookmarks.has(t.id))&&(group=='All'||group==t.category)&&words.every(w=>JSON.stringify(Object.values(t)).toLowerCase().includes(w)));
 if($('sort').value)rows.sort((a,b)=>a.title.localeCompare(b.title)*($('sort').value=='az'?1:-1));
 $('items').innerHTML=rows.map(card).join('')||'<p class="empty">'+(favorites&&!bookmarks.size?'Save examples with the ☆ beside a tool.':'No examples found. Try a broader search or clear the filters.')+'</p>';
 $('cats').innerHTML=categories.map(c=>'<button aria-pressed="'+(group===c)+'" class="'+(group===c?'active':'')+'" data-group="'+esc(c)+'">'+esc(c)+'</button>').join('');
 $('counter').textContent=(favorites?'Saved · ':'')+rows.length+' '+(rows.length===1?'example':'examples')+' / '+catalog.length;
 $('sCount').textContent=bookmarks.size;
 $('saved').classList.toggle('active',favorites);$('saved').setAttribute('aria-pressed',String(favorites));
 $('clear').hidden=!favorites&&!$('q').value&&group==="All";
}
function reset(category="All",saved=false){group=category;favorites=saved;$("q").value="";draw()}
function show(t){
 $('reel').pause();
 const data=Object.entries(t.info).map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join('');
 $('section').textContent=t.category+' / '+ext(t);
 const parts=t.parts?'<section class="parts"><span class="mono">Inside this scene</span><div class="actions">'+t.parts.map(p=>'<a download title="SHA-256 '+esc(p.sha256)+'" href="'+esc(p.file)+'">'+esc(p.label)+' · '+ext(p).toUpperCase()+' ↓</a>').join('')+'</div></section>':'';
 const video=movie(t)?'<video controls playsinline preload="metadata" poster="'+t.image+'" src="'+t.file+'"></video>':'';
 $('body').innerHTML=video+(!video||t.pair?'<img src="'+t.image+'" alt="'+esc(t.caption)+'">':'')+(sound(t)?audio(t):'')+'<div class="details"><div class="title"><h2 id="dTitle">'+esc(t.title)+'</h2>'+star(t)+'</div><p>'+esc(t.caption)+'</p>'+parts+'<div class="prompt"><span class="mono">Example prompt</span>'+esc(t.prompt)+'</div><div class="actions"><a class="primary" download href="'+t.file+'">Download '+ext(t).toUpperCase()+' ↓</a><button id="copy">Copy prompt</button><button id="cmd">Copy command</button><button id="share">Copy link</button></div><dl><dt>Tool</dt><dd>'+link(t.url,t.tool)+'</dd>'+data+(t.related?.length?'<dt>Related tools</dt><dd>'+t.related.map(x=>link(x[1],x[0])).join(' · ')+'</dd>':'')+'</dl><span class="mono">Local command</span><code>'+esc(t.command)+'</code></div>';
 current=t.id;
 $('detail').showModal();$('detail').scrollTop=0;
 for(const [id,value] of [['copy',t.prompt],['cmd',t.command],['share',location.href]])$(id).onclick=async()=>{
  const b=$(id),label=b.textContent;
  try{await navigator.clipboard.writeText(value);b.textContent='Copied';setTimeout(()=>b.textContent=label,1400)}
  catch{window.prompt('Copy this text',value)}
 };
}
function route(){
 const id=location.hash.slice(1);
 if(index.has(id)){show(index.get(id));return}
 if($('detail').open)$('detail').close();
 if(id==="workflows"){reset("Workflows");$('index').scrollIntoView()}
 if(id==="index"){reset();$('index').scrollIntoView()}
}
$('detail').onclose=()=>{current='';$('body').replaceChildren();if(index.has(location.hash.slice(1)))history.replaceState(null,'',location.pathname+location.search)};
$('close').onclick=()=>$('detail').close();
$('detail').onclick=e=>{if(e.target===$('detail'))$('detail').close()};
document.addEventListener("click",e=>{
 const b=e.target.closest('button');
 if(!b)return;
 const {open,save,group:g}=b.dataset;
 if(g){group=g;draw();$('cats').querySelector('.active').scrollIntoView({block:'nearest',inline:'nearest'})}
 if(save){
  if(bookmarks.has(save))bookmarks.delete(save);else bookmarks.add(save);
  try{localStorage.setItem('saved',JSON.stringify([...bookmarks]))}catch{}
  if(favorites)draw();else{
   $('sCount').textContent=bookmarks.size;
   document.querySelectorAll('[data-save="'+save+'"]').forEach(el=>{el.textContent=bookmarks.has(save)?'★':'☆';el.setAttribute('aria-pressed',String(bookmarks.has(save)))})
  }
  if(current&&b.isConnected)b.setAttribute('aria-pressed',String(bookmarks.has(save)));
 }
 if(open){document.querySelectorAll('audio,video').forEach(el=>el.pause());location.hash=open}
});
$('q').oninput=draw;$('sort').onchange=draw;$('clear').onclick=()=>reset();
$('flows').onclick=e=>{e.preventDefault();reset('Workflows');$('index').scrollIntoView()};
$('browse').onclick=e=>{e.preventDefault();reset();$('index').scrollIntoView()};
$('saved').onclick=()=>{reset('All',!favorites);$('index').scrollIntoView()};
document.addEventListener('keydown',e=>{if(e.key=='/'&&!current&&document.activeElement!==$('q')){e.preventDefault();$('q').focus()}if(e.key==="Enter"&&document.activeElement===$("q"))$('index').scrollIntoView()});
const featured=['abyss-pack','dock-pack','alpine-pack','neon','patina','warden','hound'].map(id=>index.get(id)).filter(Boolean);
const reel=$('reel'), playReel=$('playReel'), chapters=$('chapters');
reel.controls=false;
playReel.hidden=false;
function playFrom(seconds){
 reel.currentTime=seconds;
 reel.controls=true;
 playReel.hidden=true;
 reel.play().catch(error=>{
  if(error.name!=='AbortError'){
   reel.controls=false;
   playReel.hidden=false;
  }
 });
}
playReel.onclick=()=>{
 playFrom(0);
 reel.focus({preventScroll:true});
};
for(const button of chapters.children)button.onclick=()=>playFrom(Number(button.dataset.start));
reel.ontimeupdate=()=>{
 for(const button of chapters.children){
  const start=Number(button.dataset.start);
  button.classList.toggle('active',!reel.ended && reel.currentTime>=start && reel.currentTime<start+6);
 }
};
reel.onended=()=>{
 reel.controls=false;
 playReel.hidden=false;
};
function feature(delta){
 const count=featured.length+1;
 slide=(slide+delta+count)%count;
 const isReel=slide===0;
 $('showcase').hidden=chapters.hidden=!isReel;
 $('cover').hidden=$('spotlight').hidden=isReel;
 if(isReel)return;
 reel.pause();
 const t=featured[slide-1];
 $('cover').innerHTML='<img src="'+t.image+'" alt="'+esc(t.title)+'">';
 $('cover').dataset.open=t.id;
 $('issue').textContent='Spotlight  /  0'+slide+' of 0'+featured.length;
 $('featureTitle').textContent=t.title+'  ·  '+(movie(t)?'Three.js + Csound':'Blender');
}
$('total').textContent=catalog.length;$('prev').onclick=()=>feature(-1);$('next').onclick=()=>feature(1);
feature(0);draw();addEventListener('hashchange',route);route();
document.addEventListener('play',e=>document.querySelectorAll('audio,video').forEach(a=>{if(a!==e.target)a.pause()}),true);
$('method').onclick=$('about').onclick=()=>{
 reel.pause();
 $('section').textContent='AILAB / Method';
 $('body').innerHTML='<div class="details"><h2 id="dTitle">One local workstation</h2><p>An agent selects tools, writes scripts, and hands files between them. The generators run locally on Windows or Linux under WSL. This page serves the finished files.</p><dl><dt>Graphics</dt><dd>NVIDIA GeForce RTX 5090 · 32 GB</dd><dt>CPU</dt><dd>Geometry, audio synthesis, conversion, and software rendering also run locally.</dd><dt>Prompts</dt><dd>Model entries use the recorded generation brief. Other examples show a request an agent can turn into a local command.</dd><dt>Evidence</dt><dd>Open any card for its tool, sample request, format and file checksum. Timings refer to an individual recorded run. Host GPU readings include other applications.</dd><dt>Previews</dt><dd>Geometry diagrams show exported data. Audio waveforms come from the downloadable recording. Some plug-ins are illustrated by their rendered proof.</dd></dl><p>Search by name, file format or task. Saved examples stay in this browser.</p></div>';
 $('detail').showModal();$('detail').scrollTop=0;
};
