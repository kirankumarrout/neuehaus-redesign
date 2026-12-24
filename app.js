const $=selector=>document.querySelector(selector);
const all=selector=>[...document.querySelectorAll(selector)];
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const header=$('header'),reading=$('.reading'),menu=$('#navigation');
try{
 if(sessionStorage.getItem('visited'))document.body.classList.add('returning');
 sessionStorage.setItem('visited','1');
}catch{}
function progress(){
 const max=document.documentElement.scrollHeight-innerHeight;
 header.classList.toggle('floating',scrollY>55);
 reading.style.transform='scaleX('+(max?Math.min(1,Math.max(0,scrollY/max)):0)+')';
}
progress();
addEventListener('scroll',progress,{passive:true});
addEventListener('resize',progress);
const preview=$('.menuPhoto img');
all('#navigation nav a').forEach((a,i)=>{
 a.style.setProperty('--delay',i*55+'ms');
 function photo(){
  const src='/assets/'+['af1','5-1','7-2','int-1a','11-1'][i]+'.webp';
  if(preview.getAttribute('src')===src)return;
  preview.src=src;
  if(!motion.matches)preview.animate([{opacity:.5,scale:1.045},{opacity:1,scale:1}],450);
 }
 a.onpointerenter=a.onfocus=photo;
});
if(matchMedia('(pointer:fine)').matches&&!motion.matches){
 for(const a of all('header nav a')){
  a.onpointermove=e=>a.style.translate=(e.offsetX-a.clientWidth/2)*.16+'px '+(e.offsetY-a.clientHeight/2)*.2+'px';
  a.onpointerleave=()=>a.style.translate='';
 }
 $('#model')?.addEventListener('pointermove',e=>{
  const box=e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx',e.clientX-box.left+'px');
  e.currentTarget.style.setProperty('--my',e.clientY-box.top+'px');
 });
}
$('#open').onclick=()=>menu.showModal();
for(const b of all('[data-close]'))b.onclick=()=>b.closest('dialog').close();
for(const a of all('dialog nav a'))a.onclick=()=>menu.close();
const host=$('#model');
if(host){
 const rev=new URL(import.meta.url).search;
 import('./building.js'+rev).then(({villa})=>villa(host,motion.matches)).catch(()=>{
  $('.study').classList.add('static');
  $('.hint').textContent='Concept rendering';
  host.removeAttribute('tabindex');host.removeAttribute('aria-label');
 });
}
if(!motion.matches&&'IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.animate([{opacity:0,translate:'0 35px'},{opacity:1,translate:'0 0'}],{duration:900,easing:'cubic-bezier(.2,.8,.2,1)'});
   reveal.unobserve(entry.target);
  }
 },{threshold:.06});
 for(const node of all('.essay,.chapter:not(.archive) .print,.split>div:last-child,.feature h2,.invitation'))reveal.observe(node);
}
const cards=all('[data-photo]');
const viewer=$('#viewer'),image=$('#viewer img'),viewport=$('.viewport');
let pool=[],index=0;
function zoom(value){
 viewer.classList.toggle('zoomed',value);
 $('#zoom').textContent=value?'Zoom out':'Zoom in';
 if(value)viewport.scrollTo((viewport.scrollWidth-viewport.clientWidth)/2,(viewport.scrollHeight-viewport.clientHeight)/2);
}
function show(step=0){
 index=(index+step+pool.length)%pool.length;
 zoom(false);
 const source=pool[index].querySelector('img');
 savedState();image.src=source.src;image.alt=source.alt;
 $('#viewer span').textContent=(index+1)+' / '+pool.length+'   '+source.alt;
 if(!motion.matches)image.animate([{opacity:.25},{opacity:1}],340);
}
for(const card of cards)card.onclick=()=>{
 pool=cards.filter(c=>!c.hidden);
 index=pool.indexOf(card);show();viewer.showModal();
};
$('#zoom').onclick=image.onclick=()=>zoom(!viewer.classList.contains('zoomed'));
$('#prev').onclick=()=>show(-1);$('#next').onclick=()=>show(1);
viewer.onkeydown=e=>{
 if(e.key==='ArrowLeft')show(-1);
 if(e.key==='ArrowRight')show(1);
};
const archive=$('.archive');
let saved=new Set();
try{
 const keys=JSON.parse(localStorage.getItem('nh.photos')||'[]');
 if(Array.isArray(keys))saved=new Set(keys);
}catch{}
const keyOf=card=>card.querySelector('img').getAttribute('src');
function savedState(){
 const active=saved.has(keyOf(pool[index]));
 $('#save').setAttribute('aria-pressed',String(active));
 $('#save').textContent=active?'Saved ✓':'Save';
}
$('#save').onclick=()=>{
 const key=keyOf(pool[index]);
 if(saved.has(key))saved.delete(key);else saved.add(key);
 savedState();
 try{localStorage.setItem('nh.photos',JSON.stringify([...saved]))}
 catch{$('#save').textContent=saved.has(key)?'Saved for now':'Save'}
};
function swipe(node,move){
 let start;
 node.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 node.addEventListener('touchend',e=>{
  if(!start||viewer.classList.contains('zoomed')&&viewer.open)return;
  const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)move(dx<0?1:-1);
  start=null;
 });
}
swipe(viewport,show);
const query=new URLSearchParams(location.search);
if(archive){
 const filters=all('[data-filter]'),modes=all('button[data-mode]');
 let filter=filters.find(b=>b.dataset.filter===query.get('filter'))||filters[0];
 let mode=modes.find(b=>b.dataset.mode===query.get('view'))||modes[0];
 let slide=0,visible=[];
 const turn=$('.turn'),folio=$('.folio');
 function select(step=0){
  if(!visible.length)return;
  slide=(slide+step+visible.length)%visible.length;
  const spatial=mode.dataset.mode==='Spatial',cinema=mode.dataset.mode==='Cinematic';
  turn.hidden=!(cinema||spatial)||visible.length===1;
  turn.querySelector('small').textContent=(slide+1)+' / '+visible.length;
  visible.forEach((card,i)=>{
   let distance=i-slide;
   if(Math.abs(distance)>visible.length/2)distance-=Math.sign(distance)*visible.length;
   card.dataset.side=distance===0?'center':distance===1?'right':distance===-1?'left':'away';
   card.inert=(cinema||spatial)&&distance!==0;
  });
 }
 function apply(){
  const name=filter.dataset.filter,view=mode.dataset.mode;
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b===filter)));
  modes.forEach(b=>b.setAttribute('aria-pressed',String(b===mode)));
  archive.dataset.mode=view;
  visible=cards.filter(card=>{
   card.hidden=name==='Saved'?!saved.has(keyOf(card)):name!=='All'&&card.dataset.type!==name;
   return !card.hidden;
  });
  visible.forEach((c,i)=>{
   c.querySelector('small').textContent=String(i+1).padStart(2,'0');
   if(view==='Spatial'||view==='Cinematic')c.querySelector('img').loading='eager';
  });
  $('#total').textContent=visible.length+(visible.length===1?' view':' views');
  $('#noSaved').hidden=!!visible.length;folio.hidden=!visible.length;
  slide=0;select();
  const params=new URLSearchParams();
  if(name!=='All')params.set('filter',name);
  if(view!=='Editorial')params.set('view',view);
  history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));
  if(!motion.matches)folio.animate([{clipPath:'inset(0 0 12% 0)',opacity:.45},{clipPath:'inset(0)',opacity:1}],380);
 }
 filters.forEach(b=>b.onclick=()=>{filter=b;apply()});
 modes.forEach(b=>b.onclick=()=>{mode=b;apply()});
 turn.firstElementChild.onclick=()=>select(-1);
 turn.lastElementChild.onclick=()=>select(1);
 swipe(folio,d=>{if(!turn.hidden)select(d)});
 document.addEventListener('keydown',e=>{
  if($('dialog[open]')||turn.hidden||folio.hidden)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();select(e.key==='ArrowLeft'?-1:1)}
 });
 viewer.addEventListener('close',()=>{
  const last=pool[index];
  if(filter.dataset.filter==='Saved')apply();
  if(visible.includes(last)){
   select(visible.indexOf(last)-slide);
   if(!turn.hidden)last.focus({preventScroll:true});
  }
 });
 apply();
}
const form=$('form');
if(form){
 const options=form.elements.service;
 if(query.get('project')==='affluence'){
  form.querySelector('small').textContent='Project enquiry / The Affluence';
  options.value='Architecture';
  form.elements.brief.value='I’m interested in a residence inspired by The Affluence. ';
 }
 if([...options.options].some(o=>o.value===query.get('service')))options.value=query.get('service');
 form.onsubmit=e=>{
  e.preventDefault();
  const body=[...new FormData(form)].map(([k,v])=>k.toUpperCase()+'\n'+v).join('\n\n');
  const copy=document.createElement('button');
  copy.type='button';copy.textContent='Copy brief';
  copy.onclick=async()=>{
   try{await navigator.clipboard.writeText(body);copy.textContent='Copied'}
   catch{const t=document.createElement('textarea');t.value=body;copy.replaceWith(t);t.select()}
  };
  $('output').replaceChildren('No email app? Send your brief to info.neuehaus@gmail.com. ',copy);
  location.href='mailto:info.neuehaus@gmail.com?subject='+encodeURIComponent('Neuehaus enquiry — '+options.value)+'&body='+encodeURIComponent(body);
 };
}
