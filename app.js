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
 for(const node of all('.essay,.print,.split>div:last-child,.feature h2,.invitation'))reveal.observe(node);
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
 image.src=source.src;image.alt=source.alt;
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
let touchX;
viewport.ontouchstart=e=>touchX=e.touches[0].clientX;
viewport.ontouchend=e=>{
 const dx=e.changedTouches[0].clientX-touchX;
 if(!viewer.classList.contains('zoomed')&&Math.abs(dx)>55)show(dx<0?1:-1);
};
const query=new URLSearchParams(location.search);
if($('#layout')){
 const filters=all('[data-filter]');
 function apply(active){
  const name=active.dataset.filter;
  for(const button of filters)button.setAttribute('aria-pressed',String(button===active));
  let count=0;
  for(const card of cards){
   card.hidden=name!=='All'&&card.dataset.type!==name;
   if(!card.hidden)card.querySelector('small').textContent=String(++count).padStart(2,'0');
  }
  history.replaceState(null,'',location.pathname+(name==='All'?'':'?filter='+name));
 }
 filters.forEach(button=>button.onclick=()=>apply(button));
 apply(filters.find(b=>b.dataset.filter===query.get('filter'))||filters[0]);
 $('#layout').onclick=e=>{
  const list=$('.collection').classList.toggle('list');
  e.target.textContent=list?'Grid view':'List view';
 };
}
const form=$('form');
if(form){
 const options=form.elements.service;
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
