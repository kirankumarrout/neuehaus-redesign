const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const main=$('#main');
const image=(file,alt,extra='')=>`<img src="assets/${file}.webp" alt="${alt}" loading="lazy" decoding="async" ${extra}>`;
const arrow=()=>`<svg class="ui-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M5 19 19 5M5 5h14v14"/></svg>`;
const icon=path=>`<svg class="ui-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="${path}"/></svg>`;
const link=(text,to)=>`<a class="text-link" href="#/${to}">${text}<span>${arrow()}</span></a>`;
const heading=(label,title,text='')=>`<section class="page-head"><p class="eyebrow reveal">${label}</p><h1 class="reveal">${title}</h1>${text?`<p class="reveal">${text}</p>`:''}</section>`;
const galleryCards=(list=NH.gallery)=>list.map(item=>`<button class="gallery-card reveal" data-gallery="${NH.gallery.indexOf(item)}" data-category="${item.category}" data-cursor="view"><span class="image-wrap">${image(item.file,item.caption)}</span><h3>${item.title}</h3><p>${item.category} · ${item.project||'The Affluence'}</p></button>`).join('');
const services=()=>`<div class="service-list">${NH.services.map((s,i)=>`<details class="service reveal" ${i===0?'open':''}><summary><span>${s.number}</span><h3>${s.title}</h3><span aria-hidden="true">+</span></summary><div class="service-content"><div><p>${s.text}</p><br>${link('Discuss your project','contact')}</div>${image(s.image,`${s.title} study from The Affluence`)}</div></details>`).join('')}</div>`;
const model=()=>`<section class="section spatial">
 <div class="reveal lab-panel"><p class="eyebrow">Concept 01 &nbsp; / &nbsp; Interactive model</p>
 <h2>Pool <em>House</em></h2>
 <p>An upper floor floats over a shaded terrace. Lift the roof to see the rooms, or move the daylight slider to watch the house light up at dusk.</p>
 <div class="model-controls" role="group" aria-label="Model display mode">
  <button class="pill active" data-mode="solid" aria-pressed="true">Solid</button>
  <button class="pill" data-mode="wireframe" aria-pressed="false">Wireframe</button>
  <button class="pill" data-mode="exploded" aria-pressed="false">Lift roof</button>
 </div>
 <label class="sun-control">Daylight<input type="range" aria-label="Light from daylight to dusk" id="sun" min="0" max="100" value="0">Dusk</label></div>
 <div class="plate">
 <div class="viewpoints" role="group" aria-label="Camera angle">
 ${['Perspective','Front','Aerial','Poolside'].map((name,i)=>`<button data-camera="${i}" aria-pressed="${!i}">${name}</button>`).join('')}</div>
 <div class="model-stage realistic-model" tabindex="0" role="group" aria-label="Interactive villa. Drag horizontally or use arrow keys to rotate."><img class="building-fallback" loading="lazy" src="assets/hero-poster.webp" alt="Portfolio image of The Affluence"></div>
 <div class="plate-tools"><button id="rotate-left" aria-label="Rotate left">${icon('M3 10a9 9 0 1 1 2 8M3 4v6h6')}</button><button id="rotate-right" aria-label="Rotate right">${icon('M21 10a9 9 0 1 0-2 8M21 4v6h-6')}</button><small>DRAG TO ROTATE</small><button id="out" aria-label="Zoom out">−</button><button id="in" aria-label="Zoom in">+</button><button id="reset-model">Reset</button></div>
 </div></section>`;
const designJourney=()=>`<section class="design-journey" id="intro" aria-label="Design philosophy — scroll through the architectural sequence"><div class="journey-stage"><video class="journey-film" muted playsinline preload="none" poster="assets/design-journey-hq.webp" aria-hidden="true" data-src="assets/journey-wide.mp4" data-small="assets/journey-small.mp4"></video><div class="journey-top"><span>NEUEHAUS / DESIGN PHILOSOPHY</span><a href="#selected-work">Skip to our work ${arrow()}</a></div><div class="journey-bottom"><span class="journey-label">Form & light</span><span class="journey-hint">SCROLL TO EXPLORE ↓</span><span class="journey-count">01 / 06</span></div><div class="journey-meter" aria-hidden="true"><i></i></div><p class="sr-only">A cinematic study of form, material and structure: Bold, Confident, Quiet, Engineering as Foundation, and Detail as Discipline. Scroll to move through the sequence, then explore Neuehaus projects.</p><p class="journey-error" hidden>The design film could not load. <a href="#selected-work">Explore our work ${arrow()}</a></p></div></section>`;
const selection=[6,7,2,5,1];
const journeyWork=()=>`<section class="journey-work section" id="selected-work">
 <div class="section-top reveal"><h2>Selected <em>work</em></h2>${link('Full portfolio','work')}</div>
 <div class="folio reveal">
 <div class="frames">${selection.map((index,i)=>`<button class="print" data-gallery="${index}" data-cursor="view" ${i?'hidden':''}>${image(NH.gallery[index].file,NH.gallery[index].caption)}<span class="enlarge">View full screen ${arrow()}</span></button>`).join('')}</div>
 <div class="catalogue"><div class="eyebrow">Plate index <span>01 — 05</span></div>
 ${selection.map((index,i)=>`<button class="entry" aria-pressed="${i===0}">${image(NH.gallery[index].file,'')}<small>0${i+1}</small><span>${NH.gallery[index].title}</span></button>`).join('')}
 <div class="catalogue-end">${link('The Affluence · Project story','project/affluence')}</div></div></div></section>`;
function setupCatalogue(){
 const entries=$$('.entry'),prints=$$('.print');
 if(!entries.length)return;
 let current=0,start,swiped=false;
 function select(i){
  if(i===current)return;
  prints[current].hidden=true;entries[current].setAttribute('aria-pressed','false');
  current=i;prints[i].hidden=false;entries[i].setAttribute('aria-pressed','true');
  if(!reduced)prints[i].animate([{opacity:.35,transform:'scale(1.035)'},{opacity:1,transform:'none'}],{duration:540,easing:'cubic-bezier(.2,.7,.2,1)'});
  const rail=$('.catalogue');
  rail.scrollLeft=entries[i].offsetLeft-(rail.clientWidth-entries[i].clientWidth)/2;
 }
 entries.forEach((b,i)=>b.onclick=()=>select(i));
 const frames=$('.frames');
 frames.onpointerdown=e=>{start=e.clientX;swiped=false};
 frames.addEventListener("click",e=>{if(swiped&&e.detail){e.stopPropagation();swiped=false}},true);
 frames.onpointercancel=()=>start=null;
 frames.onpointerup=e=>{
  if(start!=null&&Math.abs(e.clientX-start)>40){swiped=true;select((current+(e.clientX<start?1:-1)+prints.length)%prints.length)}
  start=null;
 };
}
let disposeHero=()=>{},disposeBuilding=()=>{},disposeJourney=()=>{};
const pages={
 '/':()=>`<section class="hero hero-v2" data-view="film"><div class="hero-atmosphere" aria-hidden="true"></div><div class="hero-media"><video muted loop playsinline preload="metadata" poster="assets/hero-poster.webp" aria-hidden="true"><source src="assets/hero-film-v2.mp4" type="video/mp4"></video></div><div class="hero-scene" tabindex="0" role="group" aria-label="Interactive 3D pavilion. Drag horizontally or use the left and right arrow keys to rotate."><img class="building-fallback" loading="lazy" src="assets/hero-poster.webp" alt="Portfolio image of The Affluence"><span class="scene-caption">DRAG TO EXPLORE <i></i> CONCEPT STUDY</span></div><div class="scene-tools" role="group" aria-label="Explore the pavilion"><button data-scene="roof" aria-pressed="false"><span>${icon('M12 20V4M5 11l7-7 7 7')}</span> Lift roof</button><button data-scene="light" aria-pressed="false"><span>${icon('M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2')}</span> Dusk</button><button data-scene="reset" aria-label="Reset pavilion view">${icon('M3 10a9 9 0 1 1 2 8M3 4v6h6')}</button></div><div class="hero-content"><div class="film-copy"><p class="eyebrow">Featured residence &nbsp; / &nbsp; Odisha, India</p>
 <h1><span>The</span> <em>Affluence</em></h1>
 <a class="hero-primary" href="#/project/affluence">Discover the project ${arrow()}</a></div>
 <div class="model-copy"><p class="eyebrow">Interactive concept &nbsp; / &nbsp; 01</p><h1>Pool<br><em>House</em></h1><p>Drag to explore the villa.</p></div></div>
 <div class="hero-bottom"><a class="hero-scroll" aria-label="Scroll to explore" href="#intro"><span>${icon('M12 3v18m-7-7 7 7 7-7')}</span> Scroll to explore</a>
 <div class="hero-view-controls" role="group" aria-label="Hero experience"><button data-hero-view="film" aria-pressed="true">Project film</button><button data-hero-view="model" aria-pressed="false">3D concept</button><button class="motion-toggle" aria-label="Pause animation">Ⅱ</button></div></div><p class="hero-media-status" role="status"></p></section>${designJourney()}${journeyWork()}<section class="section studio-strip">${image('int-1b','Interior study from the Neuehaus portfolio','class="reveal"')}<div class="reveal"><p class="eyebrow">The studio</p><h2>Rooted in<br><em>Odisha.</em></h2><p>From our studio in Bhubaneswar, we design buildings, interiors and landscapes together. We start with how you live and what the site offers.</p>${link('Our approach','studio')}</div></section><section class="section"><div class="section-top reveal"><div><p class="eyebrow">Design services</p><h2>Expertise</h2></div><p>A full-service design practice, bringing different disciplines into a shared conversation.</p></div>${services()}</section>${model()}`,
 '/work':()=>`${heading('ARCHIVE / 10 VIEWS','Portfolio','')}<section class="section" style="padding-top:0"><div class="filters" role="group" aria-label="Filter project images"><button id="layout" aria-pressed="false">List view</button><button class="pill active" data-filter="All" aria-pressed="true">All perspectives</button><button class="pill" data-filter="Architecture" aria-pressed="false">Architecture</button><button class="pill" data-filter="Interiors" aria-pressed="false">Interiors</button><a class="text-link" href="#/project/affluence" style="margin-left:auto">Project story ${arrow()}</a></div><div class="gallery-grid">${galleryCards()}</div></section>`,
 '/project/affluence':()=>`${heading('RESIDENTIAL / ODISHA, INDIA / 2020','The <em>Affluence.</em>')}<img class="project-banner" src="assets/5-1.webp" alt="The Affluence exterior" fetchpriority="high"><section class="section project-body"><div class="reveal"><p class="eyebrow">PROJECT AT A GLANCE</p><dl class="facts"><div><dt>Location</dt><dd>Odisha, India</dd></div><div><dt>Built year</dt><dd>2020</dd></div><div><dt>Bedrooms</dt><dd>6</dd></div><div><dt>Bathrooms</dt><dd>4</dd></div><div><dt>Stories</dt><dd>2</dd></div><div><dt>Type</dt><dd>Residential</dd></div></dl></div><div class="project-story reveal"><h2>Built for<br>the everyday.</h2><p>At The Affluence in Odisha, a tall recessed entrance sits between two stone-framed bays. The symmetry of the street façade gives way to a garden behind the house.</p><p>Inside, warm timber and indirect light soften the edges of the living room.</p>${link('Discuss a similar brief','contact')}</div></section><section class="section project-gallery"><div class="gallery-grid">${galleryCards(NH.gallery.filter(item=>!item.project))}</div></section>`,
 '/studio':()=>`${heading('NEUEHAUS / BHUBANESWAR','The <em>studio</em>','A full-service practice based in Bhubaneswar, Odisha.')}<section class="section studio-layout">${image('int-1b','A Neuehaus interior perspective','class="reveal"')}<div class="reveal"><p class="eyebrow">OUR PRACTICE</p><br><h2>A shared<br><em>perspective.</em></h2><p>Neuehaus provides architectural, engineering, interior and landscape design services. Our multidisciplinary experience supports projects of different scales and types.</p><p>We see design as a conversation between people and place: the practical needs of a brief, the character of a setting and the small details that bring a space to life.</p><br>${link('Start a conversation','contact')}</div></section><section class="section" style="padding-top:0"><p class="eyebrow reveal">OUR DESIGN PERSPECTIVE</p><div class="principles"><div class="reveal"><span class="eyebrow">01 / CONTEXT</span><h3>Begin with place.</h3><p>Understand the setting before drawing the first line. Let context help shape the conversation.</p></div><div class="reveal"><span class="eyebrow">02 / EXPERIENCE</span><h3>Think beyond form.</h3><p>Consider how people move, gather and live in a space, alongside how it looks.</p></div><div class="reveal"><span class="eyebrow">03 / INTEGRATION</span><h3>Connect the details.</h3><p>Architecture, interiors, engineering and landscape considered as parts of one whole.</p></div></div></section>`,
 '/expertise':()=>`${heading('OUR EXPERTISE','Expertise','Architecture, engineering, interiors and landscape — brought together in one practice.')}<section class="section" style="padding-top:0">${services()}</section>${model()}<section class="section"><p class="eyebrow reveal">A CONVERSATION TO BEGIN</p><h2 class="reveal" style="margin-top:25px">From possibility<br>to a clear brief.</h2><div class="process"><div class="reveal"><p class="eyebrow">01 / CONNECT</p><h3>Tell us your vision.</h3><p>Share your site, aspirations and the kind of space you want to create.</p></div><div class="reveal"><p class="eyebrow">02 / UNDERSTAND</p><h3>Explore the context.</h3><p>Discuss the setting, intended use, priorities and practical constraints.</p></div><div class="reveal"><p class="eyebrow">03 / DEFINE</p><h3>Shape the brief.</h3><p>Identify the design disciplines and scope your project may need.</p></div><div class="reveal"><p class="eyebrow">04 / PLAN</p><h3>Agree the next step.</h3><p>Discuss a suitable engagement, timeline and path forward with the team.</p></div></div></section>`,
 '/contact':()=>`${heading('START A CONVERSATION','Get in <em>touch</em>','A new home, an interior or a bigger idea. Tell us what you have in mind.')}<section class="section contact-layout"><div class="contact-info reveal"><p class="eyebrow">NEUEHAUS DESIGN TEAM</p><h3>Say hello.</h3><a href="mailto:info.neuehaus@gmail.com">info.neuehaus@gmail.com ${arrow()}</a><br><a href="tel:+919078072597">+91 90780 72597 ${arrow()}</a><h3>Find the studio.</h3><p>B.C Complex, Cuttack Road, 2nd Lane<br>Bhubaneswar, Odisha 751006<br>India</p><a class="text-link" href="https://www.google.com/maps/search/?api=1&query=B.C+Complex+Cuttack+Road+Bhubaneswar+Odisha+751006" target="_blank" rel="noopener">Open address in Maps <span>${arrow()}</span></a></div><form class="form reveal" id="inquiry"><h3>Let’s begin.</h3><div class="form-row"><div><label for="name">Your name *</label><input id="name" name="name" autocomplete="name" required maxlength="100" placeholder="Full name"></div><div><label for="email">Email address *</label><input id="email" name="email" type="email" autocomplete="email" required maxlength="200" placeholder="you@example.com"></div></div><div class="form-row"><div><label for="phone">Phone number</label><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="30" placeholder="+91"></div><div><label for="service">I’m interested in</label><select id="service" name="service"><option>Architecture</option><option>Interiors</option><option>Engineering</option><option>Landscape</option><option>Multiple disciplines</option></select></div></div><label for="location">Project location</label><input id="location" name="location" autocomplete="address-level2" maxlength="200" placeholder="City / region"><label for="message">Tell us about your project *</label><textarea id="message" name="message" required minlength="10" maxlength="4000" placeholder="Your idea, requirements and the space you have in mind…"></textarea><button class="submit" type="submit">Prepare email inquiry <span>${arrow()}</span></button><p class="note">Opens your email application with your inquiry ready to send.</p><div class="form-status" role="status" aria-live="polite"></div></form></section><section class="section faq"><h2 class="reveal">Before we begin.</h2><details><summary>What services does Neuehaus provide?</summary><p>Architecture, engineering, interior design and landscape architecture. Contact the team to discuss the scope of your project.</p></details><details><summary>How do I share my project brief?</summary><p>Prepare an inquiry using the form above, email the team directly or call. Include your project location, requirements and any available drawings.</p></details><details><summary>Can I visit the studio?</summary><p>Contact the design team to arrange a meeting at the Bhubaneswar address listed above.</p></details></section>`
};
function menu(open){$('#menu').hidden=!open;$('.menu-toggle').setAttribute('aria-expanded',String(open));$('.menu-toggle').setAttribute('aria-label',open?'Close navigation':'Open navigation');$('.header').classList.toggle('menu-open',open);document.body.classList.toggle('lock',open)}
$('.menu-toggle').addEventListener('click',()=>menu($('#menu').hidden));
$$('#menu a').forEach(a=>a.addEventListener('click',()=>menu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#menu').hidden){menu(false);$('.menu-toggle').focus()}if(e.key==='Tab'&&!$('#menu').hidden){const nodes=[$('.menu-toggle'),...$$('#menu a')];const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
function render(){
 const hash=location.hash.slice(1)||'/';
 if(hash==='main'&&main.children.length){main.focus({preventScroll:true});return}
 if(['intro','selected-work'].includes(hash)&&$('.hero',main))return;
 if($('#lightbox').open)$('#lightbox').close();
 const [route,query]=hash.startsWith('/')?hash.split('?'):['/'];
 disposeHero();disposeBuilding();disposeJourney();disposeHero=()=>{};disposeBuilding=()=>{};menu(false);main.innerHTML=pages[route]?pages[route]():`<section class="not-found"><p class="eyebrow">404 / PAGE NOT FOUND</p><h1>A different path.</h1><p>The page you’re looking for isn’t here.</p>${link('Return home','')}</section>`;
 $('.header').classList.toggle('inner',route!=='/');main.dataset.page=route.slice(1)||'home';
 $$('header nav a').forEach(a=>{a.removeAttribute('aria-current');if(a.hash.split('?')[0]===`#${route}`)a.setAttribute('aria-current','page')});
 const titles={'/':'Stasis in Design','/work':'Selected Work','/project/affluence':'The Affluence','/studio':'The Studio','/expertise':'Expertise','/contact':'Contact'};document.title=`NEUEHAUS — ${titles[route]||'Page not found'}`;
 window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true});
 setupReveal();setupCatalogue();setupGallery();setupFilters(new URLSearchParams(query).get('filter')||'All');setupModel();setupFilm();setupForm();disposeJourney=createDesignJourney();
 if(['intro','selected-work'].includes(hash))document.getElementById(hash)?.scrollIntoView({behavior:'instant'});
}
let revealObserver;
function setupReveal(){revealObserver?.disconnect();if(reduced){$$('.reveal').forEach(el=>el.classList.add('visible'));return}const observer=revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{rootMargin:"0px 0px 70px",threshold:0});$$('.reveal',main).forEach(el=>observer.observe(el))}
let galleryIndex=0,lastGalleryButton,galleryPool=[];
const viewer=$('#lightbox'),photo=$('#lightbox img'),strip=$('#thumbnails');
let swipe=null;
function zoomPhoto(on){
 viewer.classList.toggle('zoomed',on);
 $('#magnify').textContent=on?'Fit image':'Zoom in';
 photo.style.transformOrigin='50% 50%';
}
function showImage(){
 const item=NH.gallery[galleryIndex],pos=galleryPool.indexOf(galleryIndex);
 zoomPhoto(false);
 photo.src=`assets/${item.file}.webp`;photo.alt=item.caption;
 $('#image-caption').textContent=`${String(pos+1).padStart(2,'0')} / ${galleryPool.length}  ·  ${item.caption}`;
 [...strip.children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===pos)));
 strip.children[pos].scrollIntoView({block:'nearest',inline:'center',behavior:'instant'});
 if(!reduced)photo.animate([{opacity:.3},{opacity:1}],320);
}
function setupGallery(){
 const cards=$$('[data-gallery]',main);
 cards.forEach(button=>button.onclick=()=>{
  galleryPool=cards.filter(x=>!x.hidden||x.classList.contains("print")).map(x=>Number(x.dataset.gallery));
  galleryIndex=Number(button.dataset.gallery);lastGalleryButton=button;
  strip.replaceChildren(...galleryPool.map(index=>{
   const item=NH.gallery[index],thumb=document.createElement('button');
   thumb.innerHTML=image(item.file,item.caption);
   thumb.onclick=()=>{galleryIndex=index;showImage()};
   return thumb;
  }));
  viewer.showModal();showImage();
 });
}
$('#previous-image').innerHTML=icon('M21 12H3m7-7-7 7 7 7');
$('#next-image').innerHTML=icon('M3 12h18m-7-7 7 7-7 7');
function stepPhoto(dir){
 galleryIndex=galleryPool[(galleryPool.indexOf(galleryIndex)+dir+galleryPool.length)%galleryPool.length];showImage();
}
$('#previous-image').onclick=()=>stepPhoto(-1);
$('#next-image').onclick=()=>stepPhoto(1);
viewer.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();stepPhoto(e.key==='ArrowLeft'?-1:1)}
};
$('#magnify').onclick=()=>zoomPhoto(!viewer.classList.contains('zoomed'));
function pan(e){
 const r=photo.parentElement.getBoundingClientRect();
 photo.style.transformOrigin=`${100*(e.clientX-r.left)/r.width}% ${100*(e.clientY-r.top)/r.height}%`;
}
photo.onpointerdown=e=>{swipe=e.clientX;photo.setPointerCapture(e.pointerId)};
photo.onpointermove=e=>{if(viewer.classList.contains('zoomed'))pan(e)};
photo.onpointercancel=()=>swipe=null;
photo.onpointerup=e=>{
 if(swipe===null)return;
 const dx=e.clientX-swipe;swipe=null;
 if(Math.abs(dx)<8){$('#magnify').click();pan(e)}
 else if(Math.abs(dx)>40&&!viewer.classList.contains('zoomed'))stepPhoto(dx>0?-1:1);
};
$$('dialog .dialog-close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
$('#lightbox').addEventListener('close',()=>lastGalleryButton?.focus({preventScroll:true}));$('#privacy-button').onclick=()=>$('#privacy').showModal();
function setupFilters(initial){
 const toggle=$('#layout');
 if(toggle)toggle.onclick=()=>{
  const list=$('.gallery-grid').classList.toggle('as-list');
  toggle.textContent=list?'Grid view':'List view';toggle.setAttribute('aria-pressed',String(list));
 };
 const buttons=$$('[data-filter]',main);if(!buttons.length)return;const apply=filter=>{if(!['All','Architecture','Interiors'].includes(filter))filter='All';buttons.forEach(b=>{b.classList.toggle('active',b.dataset.filter===filter);b.setAttribute('aria-pressed',String(b.dataset.filter===filter))});$$('[data-category]',main).forEach(c=>{c.hidden=filter!=='All'&&c.dataset.category!==filter})};buttons.forEach(b=>b.onclick=()=>{apply(b.dataset.filter);history.replaceState(null,'',`#/work${b.dataset.filter==='All'?'':`?filter=${b.dataset.filter}`}`)});apply(initial)}
function setupFilm(){const hero=$('.hero-v2',main);if(hero)disposeHero=createHero(hero);}
function setupModel(){const stage=$('.realistic-model',main);if(!stage)return;let model;
 const mount=()=>{observer.disconnect();return model??=createBuildingScene(stage)};
 const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting)mount()},{rootMargin:'380px'});
 observer.observe(stage);
 disposeBuilding=()=>{observer.disconnect();model?.destroy()};
 $$('[data-mode]',main).forEach(b=>b.onclick=()=>{mount().setRoof(b.dataset.mode==='exploded'?1:0);model.setWireframe(b.dataset.mode==='wireframe');$$('[data-mode]',main).forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))})});$('#rotate-left').onclick=()=>mount().rotate(-.3);$('#rotate-right').onclick=()=>mount().rotate(.3);const cameras=$$('[data-camera]',main);
 stage.addEventListener('pointermove',e=>{if(e.buttons)markCamera(null)});
 stage.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))markCamera(null)});
 for(const b of [$('#rotate-left'),$('#rotate-right')])b.addEventListener('click',()=>markCamera(null));
 function markCamera(selected){cameras.forEach(b=>b.setAttribute('aria-pressed',String(b===selected)))}
 cameras.forEach(b=>b.onclick=()=>{markCamera(b);mount().view(Number(b.dataset.camera))});
 $('#sun').oninput=e=>{mount().setWarm(e.target.value/100);stage.parentElement.style.setProperty('--dusk',e.target.value/100)};
 $('#in').onclick=()=>mount().zoom(.15);
 $('#out').onclick=()=>mount().zoom(-.15);
 $('#reset-model').onclick=()=>{
  mount().reset();markCamera(cameras[0]);$('#sun').value=0;$('#sun').oninput({target:$('#sun')});
  $('[data-mode="solid"]').click();
 };
}
function setupForm(){const form=$('#inquiry',main);if(!form)return;form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const body=`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone')||'Not supplied'}\nService: ${d.get('service')}\nLocation: ${d.get('location')||'Not supplied'}\n\nProject brief:\n${d.get('message')}`;const mailto=`mailto:info.neuehaus@gmail.com?subject=${encodeURIComponent('Project inquiry — '+d.get('service'))}&body=${encodeURIComponent(body)}`;const status=$('.form-status',form);status.textContent='Your inquiry is ready. Review and send it in your email application. If it did not open, use the link below or copy your brief.';const a=document.createElement('a');a.href=mailto;a.textContent='Open email draft';a.className='email-fallback';status.append(a);const copy=document.createElement('button');copy.type='button';copy.className='email-fallback';copy.style.marginLeft='20px';copy.textContent='Copy inquiry';copy.onclick=async()=>{try{await navigator.clipboard.writeText(body);copy.textContent='Copied'}catch{const ta=document.createElement('textarea');ta.value=body;status.append(ta);ta.select();copy.textContent='Select and copy text below'}};status.append(copy);location.href=mailto})}
if(!reduced&&matchMedia('(pointer:fine)').matches){const cursor=$('.cursor');document.addEventListener('pointermove',e=>{cursor.style.display='block';cursor.style.left=`${e.clientX}px`;cursor.style.top=`${e.clientY}px`;cursor.classList.toggle('view',Boolean(e.target.closest('[data-cursor="view"]')))});document.addEventListener('pointerleave',()=>cursor.style.display='none')}
function progress(){const max=document.documentElement.scrollHeight-innerHeight;$('.scroll-progress').style.transform=`scaleX(${max>0?Math.max(0,Math.min(1,scrollY/max)):0})`}
let progressFrame;
function scheduleProgress(){progressFrame??=requestAnimationFrame(()=>{progressFrame=null;progress()})}
addEventListener('scroll',scheduleProgress,{passive:true});
new ResizeObserver(scheduleProgress).observe(document.body);
addEventListener('hashchange',render);$('#year').textContent=new Date().getFullYear();render();


