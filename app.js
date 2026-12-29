const $=selector=>document.querySelector(selector);
const all=selector=>[...document.querySelectorAll(selector)];
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const header=$('header'),reading=$('.reading'),menu=$('#navigation'),backTop=$('.return');
try{
 if(sessionStorage.getItem('visited'))document.body.classList.add('returning');
 sessionStorage.setItem('visited','1');
}catch{}
function progress(){
 const max=document.documentElement.scrollHeight-innerHeight;
 header.classList.toggle('floating',scrollY>55);
 const fraction=max?Math.min(1,Math.max(0,scrollY/max)):0;
 reading.style.transform='scaleX('+fraction+')';
 backTop.style.setProperty('--read',fraction);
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
 for(const a of all('header nav a,.link,.expandVilla,.return,.reach')){
  a.onpointermove=e=>{
   const r=a.getBoundingClientRect();
   a.style.translate=(e.clientX-r.left-r.width/2)*.09+'px '+(e.clientY-r.top-r.height/2)*.16+'px';
  };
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
 const study=$('.study'),open=$('.expandVilla'),controls=$('.stage .controls');
 const connection=navigator.connection;
 // Avoid running an animated assembly on a software rasterizer.
 function needsManualStart(){
  return new Promise(resolve=>{
   let worker;
   try{worker=new Worker(new URL('./capability.js'+rev,import.meta.url))}
   catch{resolve(true);return}
   const finish=manual=>{clearTimeout(timer);worker.terminate();resolve(manual)};
   const timer=setTimeout(()=>finish(true),2500);
   worker.onmessage=e=>finish(e.data);
   worker.onerror=()=>finish(true);
  });
 }
 let limited=!!(connection?.saveData||/2g/.test(connection?.effectiveType)||navigator.deviceMemory<=2||navigator.hardwareConcurrency<=2);
 let pending;
 function fallback(){
  study.classList.add('static');
  $('.hint').textContent='Concept rendering';
  host.classList.remove('ready');host.removeAttribute('tabindex');host.removeAttribute('aria-label');
  if($('#explorer').open)$('#explorer').close();
 }
 function loadModel(explore=false){
  if(pending)return;
  open.disabled=true;
  open.firstChild.textContent='Loading… ';
  open.setAttribute('aria-busy','true');
  pending=import('./building.js'+rev).then(({villa})=>{
   villa(host,motion.matches,limited);
   host.querySelector('canvas').addEventListener('webglcontextlost',fallback,{once:true});
   open.firstChild.textContent='Explore 3D ';
   controls.hidden=false;
   if(explore)open.click();
  }).catch(fallback).finally(()=>open.removeAttribute('aria-busy'));
 }
 controls.hidden=true;
 open.disabled=false;
 open.onclick=()=>loadModel(true);
 if(!limited){
  const warm=()=>requestAnimationFrame(()=>requestAnimationFrame(async()=>{
   if(pending)return;
   const manual=await needsManualStart();
   if(pending)return;
   limited=manual;
   if(limited)study.classList.add('lightweight');
   else loadModel();
  }));
  if('IntersectionObserver' in window){
   const io=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){io.disconnect();warm()}
   });
   io.observe(host);
  }else warm();
 }else study.classList.add('lightweight');
}
if(!motion.matches&&'IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   const node=entry.target;
   const mask=node.matches('.pan,.window,.signature,h2,h3,.milestone img');
   node.animate(mask?[{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0)'}]:
    [{opacity:0,translate:'0 28px'},{opacity:1,translate:'0 0'}],
    {duration:mask?920:720,easing:'cubic-bezier(.2,.8,.2,1)'});
   reveal.unobserve(entry.target);
  }
 },{threshold:.06});
 for(const node of all('.essay h3,.story .window,.pan,.milestone img,.split>div:last-child,.feature h2,.invitation,.signature'))reveal.observe(node);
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
 if(!viewer.classList.contains('projectViewer'))savedState();
 image.src=source.src;image.alt=source.alt;
 $('#viewer span').textContent=(index+1)+' / '+pool.length+'   '+source.alt;
 if(viewer.classList.contains('projectViewer')){
  pool.forEach((thumb,i)=>thumb.setAttribute('aria-pressed',String(i===index)));
  const thumb=pool[index],strip=thumb.parentElement;
  strip.scrollTo({left:thumb.offsetLeft-(strip.clientWidth-thumb.clientWidth)/2,behavior:motion.matches?'instant':'smooth'});
 }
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
const projectGrid=$('.projectGrid');
if(projectGrid){
 const toggles=all('.indexModes button');
 for(const button of toggles)button.onclick=()=>{
  projectGrid.dataset.layout=button.dataset.layout;
  for(const other of toggles)other.setAttribute('aria-pressed',String(other===button));
 };
 const covers=all('.projectCover');
 const strip=document.createElement('section');
 strip.className='projectStrip';
 strip.setAttribute('aria-label','Project images');
 viewport.after(strip);
 const title=document.createElement('strong');
 title.id='projectTitle';
 $('#save').hidden=true;
 $('#zoom').before(title);
 viewer.setAttribute('aria-labelledby',title.id);
 viewer.classList.add('projectViewer');
 function syncProject(){
  const slug=new URLSearchParams(location.search).get('project');
  const cover=covers.find(link=>link.dataset.project===slug);
  if(!cover){
   if(viewer.open)viewer.close();
   return;
  }
  title.textContent=cover.querySelector('h2').textContent;
  strip.replaceChildren(cover.nextElementSibling.content.cloneNode(true));
  pool=Array.from(strip.children);
  pool.forEach((button,i)=>button.onclick=()=>{index=i;show()});
  index=0;
  if(!viewer.open)viewer.showModal();
  show();
 }
 for(const cover of covers)cover.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
  e.preventDefault();
  history.pushState({gallery:true},'',cover.href);
  syncProject();
 };
 viewer.addEventListener('close',()=>{
  if(viewer.open)return;
  const url=new URL(location.href);
  if(!url.searchParams.has('project'))return;
  if(history.state?.gallery)history.back();
  else{
   url.searchParams.delete('project');
   history.replaceState(null,'',url);
  }
 });
 window.addEventListener('popstate',syncProject);
 syncProject();
}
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
for(const panel of all('[data-switch]')){
 const buttons=[...panel.querySelectorAll('[data-choice]')];
 const items=panel.querySelectorAll('figure,[aria-live] p');
 const strokes=panel.querySelectorAll('.drawing g');
 function display(i){
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  items.forEach((el,j)=>el.hidden=j%buttons.length!==i);
  strokes.forEach((g,j)=>g.classList.toggle('drawn',j<=i));
 }
 buttons.forEach((button,i)=>button.onclick=()=>display(i));
 display(0);
}
const dimmer=$('.roomControls input');
if(dimmer)dimmer.oninput=()=>$('.roomStudy').style.setProperty('--light',dimmer.value+'%');
const form=$('#brief');
if(form){
 const fields=all('#brief fieldset'),data=form.elements,review=$('#review'),status=$('#brief output');
 let page=0;
 const map=$('.map iframe');
 $('.map').ontoggle=()=>{if($('.map').open&&!map.src)map.src=map.dataset.src};
 if(query.get('project')==='affluence'){
  data.service.value='Architecture';
  data.brief.value='I’m interested in a residence inspired by The Affluence. ';
 }
 const requested=query.get('service')?.toLowerCase();
 if(requested){
  const option=[...data.service.options].find(o=>o.value.toLowerCase()===requested||o.dataset.service===requested);
  if(option)data.service.value=option.value;
 }
 function render(){
  fields.forEach((field,i)=>field.hidden=i!==page);
  $('#step').textContent='0'+(page+1)+' / 04 · Project enquiry';
  $('#brief progress').value=page+1;
  $('#back').hidden=!page;
  $('#advance').firstChild.textContent=page===3?'Review brief ':'Continue ';
  data.phone.required=data.consultation.value==='Phone call';
  $('#phoneLabel span').textContent=data.phone.required?'Phone':'Phone (optional)';
  status.textContent='';review.hidden=true;
  const legend=fields[page].querySelector('legend');
  legend.tabIndex=-1;legend.focus({preventScroll:true});
  form.scrollIntoView({block:'start',behavior:'instant'});
 }
 $('#back').onclick=()=>{if(page){page--;render()}};
 form.oninput=e=>{
  e.target.setCustomValidity('');review.hidden=true;status.textContent='';
 };
 form.onsubmit=e=>{
  e.preventDefault();
  const phone=data.phone;
  phone.setCustomValidity(phone.value&&(!/^[+()0-9 .-]+$/.test(phone.value)||!/^\d{7,15}$/.test(phone.value.replace(/\D/g,'')))?'Enter a phone number with 7 to 15 digits.':'');
  for(const input of fields[page].querySelectorAll('input,textarea,select')){
   if(input.required&&input.value&&!input.value.trim())input.setCustomValidity('Please enter a value.');
   if(!input.reportValidity()){status.textContent=input.validationMessage;return}
  }
  if(page<3){page++;render();return}
  const body=[...new FormData(form)].filter(([,v])=>v.trim()).map(([k,v])=>k.toUpperCase()+'\n'+v.trim()).join('\n\n');
  $('#review pre').textContent=body;
  $('#mailDraft').href='mailto:info.neuehaus@gmail.com?subject='+encodeURIComponent('Neuehaus enquiry — '+data.service.value)+'&body='+encodeURIComponent(body);
  $('#shareDraft').href='https://wa.me/?text='+encodeURIComponent(body);
  $('#copyBrief').onclick=async()=>{
   try{await navigator.clipboard.writeText(body);status.textContent='Brief copied.'}
   catch{status.textContent='Select and copy the text below.';getSelection().selectAllChildren($('#review pre'))}
  };
  review.hidden=false;status.textContent='Draft ready. Nothing has been sent.';
  review.scrollIntoView({block:'nearest'});
 };
}
const arrange=$('#rearrange');
if(arrange)arrange.onclick=()=>{
 const corner=$('.layoutStudy').classList.toggle('corner');
 arrange.textContent=corner?'Try facing sofas':'Try corner seating';
 $('.walk').setAttribute('d',corner?'M104 250V212Q104 195 128 195H258Q275 195 275 178V55':'M104 250V212Q104 195 128 195H325V60');
};

// Keep native page scrolling. At narrow widths the strip is a touch carousel.
const passage=$('.passage');
if(passage){
 const strip=$('.strip'),track=strip.firstElementChild,stage=$('.passageStage');
 const wide=matchMedia('(min-width: 901px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)');
 let pending=false;
 function travel(){
  pending=false;
  const span=Math.max(1,track.scrollWidth-strip.clientWidth);
  const p=wide.matches?Math.max(0,Math.min(1,-passage.getBoundingClientRect().top/Math.max(1,passage.offsetHeight-stage.offsetHeight))):strip.scrollLeft/span;
  track.style.transform=wide.matches?'translate3d('+(-p*span)+'px,0,0)':'';
  stage.style.setProperty('--position',p);
 }
 function requestTravel(){if(!pending){pending=true;requestAnimationFrame(travel)}}
 passage.addEventListener('focusin',e=>{
  if(!wide.matches||!e.target.matches(':focus-visible'))return;
  const items=[...track.children],i=items.indexOf(e.target);
  if(i<0)return;
  window.scrollTo({top:scrollY+passage.getBoundingClientRect().top+i/(items.length-1)*(passage.offsetHeight-stage.offsetHeight),behavior:'instant'});
 });
 wide.onchange=()=>{strip.scrollLeft=0;travel()};
 strip.addEventListener('scroll',requestTravel,{passive:true});
 window.addEventListener('scroll',requestTravel,{passive:true});
 window.addEventListener('resize',requestTravel);
 new ResizeObserver(requestTravel).observe(track);
 travel();
}
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!motion.matches){
 for(const node of all('.feature .pan,.archive[data-mode] .window,.passage .window,.directory a div')){
  node.onpointermove=e=>{
   if(node.closest('[data-mode=Spatial]'))return;
   const r=node.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
   node.style.setProperty('--x',x+'px');node.style.setProperty('--y',y+'px');
   node.style.rotate=(.5-y/r.height)+' '+(x/r.width-.5)+' 0 3deg';
  };
  node.onpointerleave=()=>node.style.rotate='';
 }
}
const signature=$('.signature');
signature.replaceChildren(...[...signature.textContent].map((letter,i)=>{
 const span=document.createElement('span');span.textContent=letter;span.style.setProperty('--n',i);return span;
}));
if('IntersectionObserver' in window){
 const appear=new IntersectionObserver(([e])=>{if(e.isIntersecting){signature.classList.add('signed');appear.disconnect()}});
 appear.observe(signature);
}else signature.classList.add('signed');
backTop.onclick=e=>{
 e.preventDefault();header.querySelector('a').focus({preventScroll:true});
 window.scrollTo({top:0,behavior:motion.matches?'instant':'smooth'});
};

// Project a stack of twisted bronze plates without keeping a second WebGL context alive.
function sculpture(figure){
 const canvas=figure.querySelector('canvas'),ctx=canvas.getContext('2d');
 if(!ctx)return;
 let degrees=0,press,frame=0;
 const rad=Math.PI/180;
 function paint(){
  frame=0;
  const w=canvas.width,h=canvas.height;
  ctx.setTransform(w/640,0,0,h/460,0,0);ctx.clearRect(0,0,640,460);
  const shadow=ctx.createRadialGradient(320,400,0,320,400,210);
  shadow.addColorStop(0,'#000c');shadow.addColorStop(1,'#0000');
  ctx.save();ctx.translate(0,300);ctx.scale(1,.25);ctx.fillStyle=shadow;ctx.fillRect(0,140,640,520);ctx.restore();
  for(let i=0;i<17;i++){
   const a=(degrees+i*5.4)*rad,y=352-i*15.6;
   const r=171-32*Math.sin(i*Math.PI/16);
   const points=[];
   for(let j=0;j<64;j++){
    const t=j*Math.PI/32;
    const x=r*Math.cos(t),z=r*.59*Math.sin(t);
    points.push([320+x*Math.cos(a)-z*Math.sin(a),y+.39*(x*Math.sin(a)+z*Math.cos(a))]);
   }
   for(let j=0;j<64;j++){
    const [x,z]=points[j],[u,v]=points[(j+1)%64];
    if(u>x)continue;
    const slope=Math.atan2(v-z,x-u),shine=Math.max(0,Math.cos(slope+.5));
    ctx.fillStyle=ctx.strokeStyle='hsl(36 39% '+(19+34*shine**5+24*shine**60)+'%)';
    ctx.beginPath();ctx.moveTo(x,z);ctx.lineTo(u,v);ctx.lineTo(u,v+7);ctx.lineTo(x,z+7);ctx.closePath();ctx.fill();ctx.stroke();
   }
   const face=ctx.createLinearGradient(180,y-40,448,y+60);
   face.addColorStop(0,'#f6e0ba');face.addColorStop(.46,'#ac824e');face.addColorStop(1,'#62503a');
   ctx.fillStyle=face;ctx.strokeStyle='#ffedc980';
   ctx.beginPath();for(const [x,z] of points)ctx.lineTo(x,z);
   ctx.closePath();ctx.fill();ctx.stroke();
  }
  const value=Math.floor(degrees);
  canvas.setAttribute('aria-valuenow',value);
  figure.querySelector('span').textContent=String(value).padStart(3,'0')+'°';
 }
 function turn(n){degrees=(n%360+360)%360;if(!frame)frame=requestAnimationFrame(paint)}
 figure.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>turn(degrees+(i?15:-15)));
 canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  press=[degrees,e.clientX];canvas.setPointerCapture(e.pointerId);
 };
 canvas.onpointermove=e=>{if(press&&e.isPrimary)turn(press[0]+(e.clientX-press[1])*.7)};
 canvas.onlostpointercapture=()=>press=null;
 canvas.onkeydown=e=>{
  const n={ArrowLeft:-5,ArrowDown:-5,ArrowRight:5,ArrowUp:5,Home:-degrees,End:359-degrees}[e.key];
  if(typeof n==='number'){e.preventDefault();turn(degrees+n)}
 };
 figure.hidden=false;
 if('IntersectionObserver' in window){
  const firstPaint=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting){paint();firstPaint.disconnect()}
  },{rootMargin:'450px'});
  firstPaint.observe(figure);
 }else paint();
}
sculpture($('.maquette'));
