import {NH,projects,architecturePath,projectURL,coverFile} from './data.js';
const $=(s,el=document)=>el.querySelector(s), all=(s,el=document)=>Array.from(el.querySelectorAll(s));
const reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'Icon"/></svg>';
const movies=['/assets/films/affluence.mp4','/assets/films/garden.mp4','/assets/films/room.mp4'];
const photoUrl=name=>'/assets/'+name+'.webp';
const initialTitle=document.title;
const studioMap='https://www.google.com/maps/search/?api=1&query=B.C+Complex+Cuttack+Road+2nd+Lane+Bhubaneswar+751006';
const email='info.neuehaus@gmail.com';
const phone='+91 90780 72597';
function fillMedia(node){all('[data-photo]',node).forEach(img=>{img.src=photoUrl(img.dataset.photo)})}

for(const el of all('[data-dismiss]'))el.onclick=()=>el.closest('dialog').close();
const home=$('#home'),detail=$('#subpage'),header=$('#topbar'),panel=$('#navigation'),box=$('#lightbox');
const jump=(to,reset=false)=>window.scrollTo({top:to,behavior:(reduce||reset)?'instant':'smooth'});
function reveal(){
 const obs=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){
    e.target.classList.add('shown');obs.unobserve(e.target);
 }},{threshold:.015,rootMargin:'0px 0px 40px'});
 for(const x of all('.tiles>*')){x.classList.add('reveal');obs.observe(x)}
}
if(!reduce&&'IntersectionObserver' in window)reveal();
let scrollAt=0;
window.addEventListener('scroll',()=>{
 const y=Math.max(0,scrollY);
 if(Math.abs(y-scrollAt)>4||y<5){
  header.classList.toggle('away',y>header.offsetHeight&&y>scrollAt&&!document.querySelector('dialog[open]'));
  scrollAt=y;
 }
},{passive:true});
$('#backTop').onclick=()=>jump(0);
const cinema=$('.cinema'),screenList=all('video'),switches=all('[data-film]'),pause=$('#pause');
const films=[
 ['The Affluence','Odisha, India','affluence','post'],
 ['The courtyard',NH.services[3].title,'garden','7-2'],
 ['The sitting room','Interiors','light','int-1b']
];
let showing=0,wantsPlay=!reduce&&!navigator.connection?.saveData,inView=false;
function updatePlayback(){
 const now=screenList[showing],playing=wantsPlay&&inView&&!home.hidden&&!document.hidden&&!$('dialog[open]');
 for(const film of screenList)if(film!==now||!playing)film.pause();
 if(playing&&!now.getAttribute('src'))now.src=movies[showing];
 if(playing&&now.paused)now.play().catch(e=>{if(e.name!=='AbortError'&&now===screenList[showing]){wantsPlay=false;updatePlayback()}});
 pause.setAttribute('aria-label',wantsPlay?'Pause films':'Play films');
 pause.innerHTML=icon(wantsPlay?'pause':'play');
}
function switchFilm(index){
 showing=(index+films.length)%films.length;
 screenList.forEach((film,i)=>{
  film.classList.toggle('front',i===showing);
  switches[i].setAttribute('aria-current',i===showing?'true':'false');
  switches[i].firstElementChild.style.transform='scaleX('+(i<showing?1:0)+')';
 });
 const v=screenList[showing],f=films[showing];
 if(!v.getAttribute('src')){
  v.poster=photoUrl(f[3]);
  if(wantsPlay&&inView&&!home.hidden)v.src=movies[showing];
 }else v.currentTime=0;
 const title=$('.filmTitle');
 title.dataset.page=f[2];$('h1',title).textContent=f[0];$('span',title).textContent=f[1];
 if(!reduce)title.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:470,easing:'ease-out'});
 updatePlayback();
}
screenList.forEach((film,i)=>{
 film.muted=true;
 film.onended=()=>{if(i===showing)switchFilm(i+1)};
 film.ontimeupdate=()=>{if(i===showing&&Number.isFinite(film.duration))switches[i].firstElementChild.style.transform='scaleX('+(film.currentTime/film.duration)+')'};
 switches[i].onclick=()=>switchFilm(i);
});
pause.onclick=()=>{wantsPlay=!wantsPlay;updatePlayback()};
$('#prevFilm').onclick=()=>switchFilm(showing-1);
$('#nextFilm').onclick=()=>switchFilm(showing+1);
function swipe(el,change){
 let touch=null;
 el.addEventListener('touchstart',e=>touch=e.touches.length===1?e.touches[0]:null,{passive:true});
 el.addEventListener('touchend',e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
 if(Math.abs(dx)>48&&Math.abs(dx)>2*Math.abs(dy))change(dx<0?1:-1);touch=null},{passive:true});
}
swipe(cinema,dir=>switchFilm(showing+dir));
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;updatePlayback()},{threshold:.05}).observe(cinema);
document.addEventListener('visibilitychange',updatePlayback);
all('dialog').forEach(d=>d.addEventListener('close',updatePlayback));
const vue=$('#model');
async function loadVilla(){
 try{
  const {villa}=await import('./building.js'+new URL(import.meta.url).search);
  villa(vue,reduce);
 }catch(error){
  $('.stage').classList.add('still');$('.studyTop p').textContent='Concept model';
  vue.removeAttribute('tabindex');console.warn('Static view of Court Villa',error.message)
 }
}
const firstModel=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){firstModel.disconnect();loadVilla()}},{rootMargin:'-2px'});
firstModel.observe($('#villa'));
$('[data-close]').onclick=()=>$('#explorer').close();
const aboutText='We design homes around the way people live. In our Bhubaneswar studio, architects and engineers work with interior and landscape designers from the first site visit.';
const pages={
 about:['About Neuehaus','Studio','living',aboutText,
  'A tree worth keeping can move a room. The walk from the gate to the kitchen can change the entrance. We start with these details, then draw a plan that makes sense of them.',
  [3,9],'process','Our process'],
 process:['Our process','Studio','texture','How will the house feel on a hot afternoon? Where will guests sit? We test those questions in plans, sections and models before settling on a design.',
  '',[4,0],'villa','Explore Court Villa'],
 bhubaneswar:['Bhubaneswar','Our presence','13','Our studio is on Cuttack Road in Bhubaneswar, Odisha. To arrange a visit or discuss a site, contact the team by phone or email.',
  '',[],'enquiry','Start a project'],
 affluence:['The Affluence','Odisha, India · 2020','5-1','Two stone bays frame the double-height entrance of this six-bedroom residence. A quieter route runs alongside the house to a garden where the family can gather in private.',
  'Inside, warm timber frames the sitting room. A line of light follows the ceiling and brings out the grain of the joinery.',[0,6,4,3,2,5,7,8,9],'enquiry','Discuss a similar home'],
 furniture:[NH.furniture.title,'Services',NH.furniture.image,NH.furniture.text,
  'In the sitting room at The Affluence, a low table sits within reach of both sofas. Timber shelves along the wall leave the floor clear.',[8,9],'affluence','View The Affluence'],
 interiors:[NH.services[1].title,'Services','int-1a',NH.services[1].text,
  'In the sitting room at The Affluence, two sofas face one another across a rug. The space around them leaves a clear route between the entrance and the next room.',[7,9],'light','Light along the edges'],
 engineering:[NH.services[2].title,'Services','af1',NH.services[2].text,
  'The Court Villa model lets you see this relationship. Choose Structure in the full-screen viewer to isolate the frame, or Section to look through the living space.',[1,4],'villa','Study the villa in 3D'],
 landscape:[NH.services[3].title,'Services','11-1',NH.services[3].text,
  'Garden design begins at the threshold. We look at the shade from an overhang, the position of a seat and where a paved path should meet grass.',[5,3],'garden','Read the garden study'],
 garden:['Making a room in the garden','Design notes','pavilion','From the terrace, a row of pale paving stones leads across the lawn. The path gives the eye a destination and leaves space on either side for planting.',
  'The boundary wall takes the place of a fourth wall. Trees soften its edge. From the house, the whole garden reads as an outdoor room, with the terrace as its shaded entrance.',[3,2,5,4],'landscape',NH.services[3].title],
 light:['Light along the edges','Design notes','int-1','The first line of light in the sitting room is easy to miss. It runs around the ceiling, just inside a shallow recess, and draws the outline of the room.',
  'Closer to eye level, light falls on the backs of the timber shelves. The glow brings out the wood grain, keeping the wall behind the sofas softly lit.',[8,7],'interiors','Explore interiors'],
 projects:['Our work','Portfolio','mres-cmp'],
 enquiry:['Start a project','Contact','post','Tell us about your site and what you have in mind. You can review the message in your email app before sending it to Neuehaus.']
};
const groups=[
 ['Films','home','post',[['The Affluence','home',0],['The courtyard','home',1],['The sitting room','home',2]]],
 ['3D model','villa','court',[['Court Villa','villa'],['Design process','process']]],
 ['Studio','studio','living',[['About','about'],['Our process','process'],['Our presence','bhubaneswar']]],
 ['Our work','projects','mres-cmp',[['All work','projects'],['The Affluence','affluence'],['Court Villa','villa']]],
 ['Architecture',architecturePath,coverFile(projects[0]),projects.map(p=>[p.name,projectURL(p)])],
 ['Services','services','int-1a',['interiors','engineering','furniture','landscape'].map(slug=>[pages[slug][0],slug])],
 ['Design notes','journal','pavilion',[['Making a room in the garden','garden'],['Light along the edges','light']]],
 ['Contact','contact','13',[['Start a project','enquiry'],['Bhubaneswar studio','bhubaneswar']]]
];
const links=$('#menuBody>div>nav'),context=$('.context nav'),cover=$('.dialogPic img');
let activeGroup=-1,groupId=2;
const destination=slug=>slug.startsWith('/')?slug:'#'+slug;
function group(i){
 if(i===activeGroup)return;activeGroup=i;
 const [name,slug,img,items]=groups[i];
 cover.src=photoUrl(img);cover.style.objectPosition=img==='mres-cmp'?'10% center':'center';cover.style.objectFit=img==='court'?'contain':'cover';
 $('.context p').textContent=name;
 context.innerHTML=items.map(([name,slug,f])=>'<a href="'+destination(slug)+'" '+(f===undefined?'':'data-jump="'+f+'"')+'>'+icon('right')+name+'</a>').join('');
 Array.from(links.children).forEach((el,j)=>el.classList.toggle('active',i===j));
 if(!reduce)context.animate({opacity:[.25,1]},{duration:220});
}
groups.forEach(([label,slug],i)=>{
 const a=document.createElement('a');a.href=destination(slug);a.textContent=label;a.onmouseenter=a.onfocus=()=>group(i);links.append(a);
});
const find=$('#find');
const directory=[[architecturePath,['Architecture projects','Architecture',coverFile(projects[0])]],...projects.map(p=>[projectURL(p),[p.name,'Architecture',coverFile(p)]]),['villa',['Court Villa','3D model','court','3D model plan layers dusk concept structure']],...Object.entries(pages)];
function search(){
 const term=find.value.trim().toLowerCase();const found=term?directory.filter(([url,item])=>
  term.split(/\s+/).every(word=>[url,...item.slice(0,2),...item.slice(3,5)].join(' ').toLowerCase().includes(word))):directory.filter(([url])=>[architecturePath,'affluence','villa','about','projects','enquiry'].includes(url));
 $('.resultsInfo').textContent=term?(found.length?found.length+(found.length===1?' result':' results'):'No matches. Try “villa”, “garden” or “studio”.'):'Suggested pages';
 $('#results').innerHTML=found.map(([url,[title,cat,pic]])=>'<a href="'+destination(url)+'"><img alt="" src="'+photoUrl(pic)+'">'+title+'<span>'+cat+'</span></a>').join('');
}
find.oninput=search;
find.onkeydown=e=>{if(e.key==='Enter')$('#results a')?.click()};
function openPanel(type){
 const searching=type==='search';
 $('#menuBody').hidden=searching;$('#searchBody').hidden=!searching;
 $('[data-open="search"]',panel).hidden=searching;$('[data-open="menu"]',panel).hidden=!searching;
 panel.setAttribute('aria-label',searching?'Search':'Main navigation');
 if(searching){find.value='';search();cover.src=photoUrl('5-1');cover.style.objectPosition='center';cover.style.objectFit='cover'}
 else{activeGroup=-1;group(groupId)}
 if(!panel.open)panel.showModal();
 $('.dialogBody').scrollTop=0;
 (searching?find:$('[data-dismiss]',panel)).focus({preventScroll:true});updatePlayback();
}
all('[data-open]').forEach(button=>button.onclick=()=>openPanel(button.dataset.open));
let collection=[],cursor=0;
function turn(dir){
 cursor=(cursor+dir+collection.length)%collection.length;
 const obj=NH.gallery[collection[cursor]];
 $('#counter').textContent=(cursor+1)+' / '+collection.length;
 $('#caption').textContent=obj.caption;
 const image=$('img',box);image.alt=obj.caption;image.src=photoUrl(obj.file);
 if(!reduce)image.animate({opacity:[.45,1]},{duration:280});
}
$('#prevPhoto').onclick=()=>turn(-1);$('#nextPhoto').onclick=()=>turn(1);
swipe($('.focal'),turn);
box.onkeydown=e=>{if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1)};
function buildGrid(ids,allWork){
 const grid=$('.photoGrid',detail);
 grid.innerHTML=ids.map(i=>{let g=NH.gallery[i];return '<button data-index="'+i+'"><span><img class="'+(i===1?'brick':'')+'" data-photo="'+g.file+'" alt=""></span><strong>'+g.title+'</strong>'+(allWork?'<small>'+(g.project||'The Affluence')+' · '+g.category+'</small>':'')+'</button>'}).join('');
 fillMedia(grid);
 all('button',grid).forEach((b,i)=>b.onclick=()=>{collection=ids;cursor=i;turn(0);box.showModal();updatePlayback()});
}
const processList=[['Listen','We walk the site and discuss your routines, priorities and budget before we draw.'],['Test','We compare layouts and follow the daylight through each room. A section helps us see how the floors, stairs and terraces meet.'],['Coordinate','Our architects and engineers align the frame with openings and services. The interior and landscape teams work through finishes and planting.'],['Detail','We draw the junctions at doors, shelves, steps and edges so the people building the house can see how each piece fits.']];
const direct='<address>B.C Complex, Cuttack Road, 2nd Lane<br>Bhubaneswar, Odisha 751006, India</address><a class="textLink" href="mailto:'+email+'">'+email+'</a><br><a class="textLink" href="tel:+919078072597">'+phone+'</a>';
const brief='<form id="brief"><label>Your name<input name="client" required maxlength="80" autocomplete="name"></label><label>Project location<input name="place" required maxlength="120" placeholder="City or town"></label><label>About the project<textarea name="message" rows="5" maxlength="1200" required placeholder="Type of space, size, timing and what matters to you"></textarea></label><div class="actionRow"><button class="solid">Open email draft</button><button type="button" class="textLink" id="plain">Show message</button></div><output aria-live="polite"></output><div hidden id="draft"></div></form>';
function initBrief(){
 const form=$('#brief'),out=$('output',form),draft=$('#draft');
 function message(){const d=new FormData(form);return 'Hello Neuehaus,\n\n'+d.get('message').trim()+'\n\nLocation: '+d.get('place').trim()+'\nName: '+d.get('client').trim()}
 $('#plain').onclick=()=>{draft.hidden=false;draft.textContent=message();out.textContent='Copy the message below and email it to '+email+'.'};
 form.oninput=()=>{out.textContent='';draft.hidden=true};
 form.onsubmit=e=>{e.preventDefault();out.textContent='If your email app did not open, choose Show message to copy your enquiry.';location.href='mailto:'+email+'?subject=Project%20enquiry&body='+encodeURIComponent(message())};
}
function showPage(slug){
 const [title,cat,file,intro,extra,ids,next,nextTitle]=pages[slug];
 let output='';
 if(slug==='projects'){
  output='<div class="sectionHead"><h1 class="storyTitle">Our work</h1><div class="filters" role="group" aria-label="Filter work">'+['All','Architecture','Interiors'].map((v,i)=>'<button aria-pressed="'+!i+'">'+v+'</button>').join('')+'</div><div class="photoGrid"></div>';
 }else{
  output='<div class="storyPic"><img data-photo="'+file+'" alt=""><h1 class="storyTitle">'+title+'</h1></div><div class="copy"><p>'+intro+'</p>'+(extra?'<p>'+extra+'</p>':'');
  if(slug==='bhubaneswar')output+=direct;
  if(slug==='enquiry')output+=brief+direct;
  if(slug==='process')output+='<h2>From site to detail</h2>'+processList.map(([k,v],i)=>'<details '+(!i?'open':'')+'><summary>'+k+'</summary><p>'+v+'</p></details>').join('');
  if(slug==='affluence')output+='<h2>Project details</h2><p>'+cat+'<br>Private residence · Two storeys<br>Six bedrooms · Four bathrooms</p>';
  if(next)output+='<div class="actionRow"><a class="solid" href="#'+next+'">'+nextTitle+'</a>'+(slug==='bhubaneswar'?'<a class="textLink" target="_blank" rel="noopener" href="'+studioMap+'">Get directions</a>':next==='enquiry'?'':'<a class="textLink" href="#enquiry">Start a project</a>')+'</div>';
  output+='</div>';
  if(ids?.length)output+='<div class="photoGrid contentWidth '+(ids.length%2?'':'compact')+'"></div>';
 }
 output+='<div class="pageLinks contentWidth"><a href="#studio">Back to Studio</a><a href="'+(slug==='projects'?'#villa':'#projects')+'">'+(slug==='projects'?'Explore Court Villa':'All work')+'</a></div>';
 detail.innerHTML=output;detail.classList.toggle('contentWidth',slug==='projects');
 detail.classList.toggle('projects',slug==='projects');fillMedia(detail);
 if(slug==='projects'){
  const buttons=all('.filters button');
  buttons.forEach((button,k)=>button.onclick=()=>{
   buttons.forEach(b=>b.setAttribute('aria-pressed',b===button));
   buildGrid([0,1,7,5,4,9,6,3,8,2].filter(i=>!k||NH.gallery[i].category===button.textContent),true)
  });buttons[0].click();
 }else if(ids?.length)buildGrid(ids,false);
 if(slug==='enquiry')initBrief();
 header.classList.remove('away');document.title=title+' — Neuehaus';
}
let returnY=0;
history.scrollRestoration='manual';
function route(mode='click'){
 const slug=location.hash==='#residential'?'furniture':location.hash.slice(1)||'home';
 const isDetail=Object.hasOwn(pages,slug);
 for(const d of all('dialog[open]'))d.close();
 const wasHome=!home.hidden;
 if(wasHome&&isDetail)returnY=scrollY;
 if(!wasHome&&!isDetail)detail.innerHTML='';
 home.hidden=isDetail;detail.hidden=!isDetail;document.body.classList.toggle('light',isDetail);
 let i=groups.findIndex(row=>row[1]===slug);
 if(i<0)i=groups.findIndex((row,index)=>index>1&&row[3].some(it=>it[1]===slug));
 groupId=i<0||slug==='home'?2:i;
 if(isDetail){
   showPage(slug);jump(0,true);
 }else{
   document.title=initialTitle;
   const el=document.getElementById(slug);
   const resume=mode==='history'&&!wasHome;
   if(resume)jump(returnY,true);
   else if(!el||!home.contains(el)||el===home)jump(0,!wasHome);
   else if(el.id==='villa')jump(el.offsetTop,!wasHome);
   else el.scrollIntoView({behavior:!wasHome||reduce?'instant':'smooth',block:'start'});
 }

 updatePlayback();
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[data-page],a[href^="#"]');
 if(!link||e.defaultPrevented||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
 e.preventDefault();const target=link.dataset.page?'#'+link.dataset.page:link.getAttribute('href');
 if(target!==location.hash)history.pushState({},'',target);
 if(link.dataset.jump!==undefined){wantsPlay=true;switchFilm(Number(link.dataset.jump))}
 route();
});
window.addEventListener('popstate',()=>route('history'));
route('initial');switchFilm(0);requestAnimationFrame(()=>requestAnimationFrame(()=>cinema.classList.add('running')));
