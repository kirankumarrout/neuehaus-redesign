const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const main=$('#main');
const image=(file,alt,extra='')=>`<img src="assets/${file}.webp" alt="${alt}" loading="lazy" decoding="async" ${extra}>`;
const arrow=()=>`<svg class="ui-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M5 19 19 5M5 5h14v14"/></svg>`;
const icon=path=>`<svg class="ui-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="${path}"/></svg>`;
const link=(text,to)=>`<a class="text-link" href="#/${to}">${text}<span>${arrow()}</span></a>`;
const heading=(label,title,text='')=>`<section class="page-head"><p class="eyebrow reveal">${label}</p><h1 class="reveal">${title}</h1>${text?`<p class="reveal">${text}</p>`:''}</section>`;
// Source dimensions keep rooflines and furniture in frame before lazy images decode.
const sizes=[[2000,960],[2000,964],[2000,1125],[2000,1125],[2000,1030],
 [2000,997],[2000,1211],[1394,929],[1400,939],[1400,966]];
const sequence=[6,0,2,7,8,9,5,3,4,1];
const galleryCards=(list=sequence)=>list.map((index,i)=>{
 const item=NH.gallery[index],[width,height]=sizes[index];
 return `<button class="gallery-card reveal" data-gallery="${index}" data-category="${item.category}" data-cursor="view" style="--ratio:${width/height}" aria-label="View ${item.caption}">
 <span class="image-wrap">${image(item.file,item.caption,`width="${width}" height="${height}"`)}</span>
 <span class="image-label"><small>${String(i+1).padStart(2,'0')}</small><span>${item.title}</span><span class="genre">${item.category}</span><span class="expand">${icon('M4 10V4h6m10 10v6h-6M4 14v6h6m10-10V4h-6')}</span></span>
 </button>`
}).join('');
function arrangeGallery(grid){
 // Each row distributes width in proportion to the photographs' native ratios.
 const cards=$$('.gallery-card',grid),visible=cards.filter(card=>!card.hidden);
 const rows=document.createDocumentFragment();
 for(let i=0;i<visible.length;){
  const row=document.createElement('div');
  row.className='gallery-row';
  const remaining=visible.length-i;
  const panorama=visible.length>=5&&(i===0||[5,9].includes(+visible[i].dataset.gallery))&&remaining!==2;
  const count=panorama||remaining===1?1:2;
  row.append(...visible.slice(i,i+count));
  if(count===2){row.style.setProperty('align-items','start');row.children[0].style.setProperty('flex',i%2?'1.35 1 0':'1 1 0');row.children[1].style.setProperty('flex',i%2?'1 1 0':'1.35 1 0');}else row.children[0].style.removeProperty('flex');
  rows.append(row);i+=count;
 }
 grid.replaceChildren(rows,...cards.filter(card=>card.hidden));
}
const services=()=>`<div class="expertise-editorial">${NH.services.map(s=>`<article class="expertise-panel reveal"><div class="expertise-photo">${image(s.image,`${s.title} study from The Affluence`)}</div><div class="expertise-copy"><p class="eyebrow">Discipline / ${s.number}</p><h3>${s.title}</h3><p>${s.text}</p>${link("Discuss your project","contact")}</div></article>`).join("")}</div>`;
const model=()=>`<section class="section spatial">
 <div class="reveal lab-panel"><p class="eyebrow">Concept 01 &nbsp; / &nbsp; Interactive model</p>
 <h2>Pool <em>House</em></h2>
 <p>An upper floor floats over a shaded terrace. Separate the roof and upper storey to study the spatial layers, or move the daylight slider to experience the house at dusk.</p>
 <div class="model-controls" role="group" aria-label="Model display mode">
  <button class="pill active" data-mode="solid" aria-pressed="true">Solid</button>
  <button class="pill" data-mode="wireframe" aria-pressed="false">Wireframe</button>
  <button class="pill" data-mode="exploded" aria-pressed="false">Exploded view</button>
 </div>
 <label class="sun-control">Daylight<input type="range" aria-label="Light from daylight to dusk" id="sun" min="0" max="100" value="0">Dusk</label></div>
 <div class="plate">
 <div class="viewpoints" role="group" aria-label="Camera angle">
 ${['Perspective','Front','Aerial','Poolside'].map((name,i)=>`<button data-camera="${i}" aria-pressed="${!i}">${name}</button>`).join('')}</div>
 <div class="model-stage realistic-model" tabindex="0" role="group" aria-label="Interactive villa. Drag horizontally or use arrow keys to rotate."><img class="building-fallback" loading="lazy" src="assets/hero-poster.webp" alt="Portfolio image of The Affluence"></div>
 <div class="plate-tools"><button id="rotate-left" aria-label="Rotate left">${icon('M3 10a9 9 0 1 1 2 8M3 4v6h6')}</button><button id="rotate-right" aria-label="Rotate right">${icon('M21 10a9 9 0 1 0-2 8M21 4v6h-6')}</button><small>DRAG TO ROTATE</small><button id="out" aria-label="Zoom out">−</button><button id="in" aria-label="Zoom in">+</button><button id="reset-model">Reset</button></div>
 </div></section>`;
const designJourney=()=>`<section class="design-journey" id="intro" aria-label="Design philosophy — scroll through the architectural sequence"><div class="journey-stage"><video class="journey-film" muted playsinline preload="none" poster="assets/design-journey-hq.webp" aria-hidden="true" data-src="assets/journey-wide.mp4" data-small="assets/journey-small.mp4"></video><div class="journey-top"><span>NEUEHAUS / DESIGN PHILOSOPHY</span><a href="#selected-work">Skip to our work ${arrow()}</a></div><div class="journey-bottom"><span class="journey-label">Form & light</span><span class="journey-hint">SCROLL TO EXPLORE ↓</span><span class="journey-count">01 / 06</span></div><div class="journey-meter" aria-hidden="true"><i></i></div><p class="sr-only">A cinematic study of form, material and structure: Bold, Confident, Quiet, Engineering as Foundation, and Detail as Discipline. Scroll to move through the sequence, then explore Neuehaus projects.</p><p class="journey-error" hidden>The design film could not load. <a href="#selected-work">Explore our work ${arrow()}</a></p></div></section>`;
const journeyWork=()=>`<section class="journey-work section" id="selected-work">
 <div class="section-top reveal"><div><p class="eyebrow">03 &nbsp; / &nbsp; Portfolio</p><h2>Selected <em>views</em></h2></div>${link('View all work','work')}</div>
 <div class="gallery-grid">${galleryCards([6,0,7,9,5])}</div>
 <div class="project-note">${link('Inside The Affluence','project/affluence')}</div></section>`;
let disposeHero=()=>{},disposeBuilding=()=>{},disposeJourney=()=>{};
const pages={
 '/':()=>`<div class="masthead" style="height:auto;min-height:var(--mast);padding-block:clamp(28px,4vw,70px);gap:24px"><div><p class="eyebrow" style="margin-bottom:18px">Neuehaus / Architecture &amp; Design</p><h1 style="font-family:var(--serif);font-size:clamp(48px,8.5vw,150px);letter-spacing:-.035em;line-height:.94;margin:0">Spaces shaped<br>by <em>purpose.</em></h1></div><div class="descriptor" style="max-width:25ch;display:block">Architecture, interiors,<br> engineering &amp; landscape.<br><span>Bhubaneswar, India</span></div></div><section class="hero hero-v2" data-view="film"><div class="hero-atmosphere" aria-hidden="true"></div><div class="hero-media"><video muted loop playsinline preload="none" poster="assets/hero-poster.webp" aria-hidden="true"><source src="assets/hero-film-v2.mp4" type="video/mp4"></video></div><div class="hero-scene" tabindex="0" role="group" aria-label="Interactive 3D pavilion. Drag horizontally or use the left and right arrow keys to rotate."><img class="building-fallback" loading="lazy" src="assets/hero-poster.webp" alt="Portfolio image of The Affluence"><span class="scene-caption">DRAG TO EXPLORE <i></i> CONCEPT STUDY</span></div><div class="scene-tools" role="group" aria-label="Explore the pavilion"><button data-scene="roof" aria-pressed="false"><span>${icon('M12 20V4M5 11l7-7 7 7')}</span> Lift roof</button><button data-scene="light" aria-pressed="false"><span>${icon('M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2')}</span> Dusk</button><button data-scene="reset" aria-label="Reset pavilion view">${icon('M3 10a9 9 0 1 1 2 8M3 4v6h6')}</button></div><div class="hero-content"><div class="film-copy"><a class="hero-primary" href="#/project/affluence"><span><span class="eyebrow">Featured residence &nbsp; / &nbsp; Odisha, 2020</span><strong>The Affluence</strong></span><span class="round">${arrow()}</span></a></div>
 <div class="model-copy"><p class="eyebrow">Interactive concept</p><h2>Pool <em>House</em></h2><p>Drag to explore</p></div></div>
 <div class="hero-bottom"><a class="hero-scroll" aria-label="Scroll to explore" href="#intro"><span>${icon('M12 3v18m-7-7 7 7 7-7')}</span> Scroll to explore</a>
 <div class="hero-view-controls" role="group" aria-label="Hero experience"><button data-hero-view="film" aria-pressed="true">Project film</button><button data-hero-view="model" aria-pressed="false">3D concept</button><button class="motion-toggle" aria-label="Pause animation">Ⅱ</button></div></div><p class="hero-media-status" role="status"></p></section><section class="section" aria-labelledby="philosophy-title" style="border-bottom:1px solid var(--line)"><div class="section-top reveal"><div><p class="eyebrow">01 / Design philosophy</p><h2 id="philosophy-title">Beyond form.<br><em>Closer to life.</em></h2></div><div style="max-width:34ch"><p style="margin-bottom:24px">Architecture begins with the relationship between people, place and light. We bring structure, material and everyday experience into one considered whole.</p>${link('Discover our studio','studio')}</div></div><div class="principles" style="margin-top:0"><div class="reveal"><p class="eyebrow">01 / Place</p><h3>Context first.</h3><p>Respond to the setting and the way people live.</p></div><div class="reveal"><p class="eyebrow">02 / Material</p><h3>Detail matters.</h3><p>Consider light, texture and structure together.</p></div><div class="reveal"><p class="eyebrow">03 / Experience</p><h3>Space with intent.</h3><p>Design for the moments that happen within.</p></div></div></section><section class="reveal" style="background:var(--ink);color:var(--paper);padding:clamp(30px,5vw,90px) var(--pad)"><div class="section-top" style="margin:0"><div><p class="eyebrow">02 / Architecture in motion</p><h2 style="font-size:clamp(42px,6vw,110px)">From idea to <em>form.</em></h2></div><p style="color:var(--paper)">Scroll through a cinematic study of architectural form, light and structure.</p></div></section>${designJourney()}${journeyWork()}<section class="section studio-strip">${image('int-1a','The Affluence, timber and stone interior','class="reveal"')}<div class="reveal"><p class="eyebrow">04 &nbsp; / &nbsp; Studio</p><h2>One studio.<br><em>Many perspectives.</em></h2><p>From our studio in Bhubaneswar, we design buildings, interiors and landscapes together. We start with how you live and what the site offers.</p>${link('Our approach','studio')}</div></section><section class="section"><div class="section-top reveal"><div><p class="eyebrow">05 &nbsp; / &nbsp; Services</p><h2>Expertise</h2></div><p>Explore the four disciplines behind our projects.</p></div>${services()}</section>${model()}`,
 '/work':()=>`${heading('Selected work &nbsp; / &nbsp; 10 views','Portfolio','')}<section class="section" style="padding-top:0"><div class="filters" role="group" aria-label="Filter project images"><button id="layout" aria-pressed="false">List view</button><button class="pill active" data-filter="All" aria-pressed="true">All work</button><button class="pill" data-filter="Architecture" aria-pressed="false">Architecture</button><button class="pill" data-filter="Interiors" aria-pressed="false">Interiors</button><a class="text-link" href="#/project/affluence" style="margin-left:auto">Project story ${arrow()}</a></div><div class="gallery-grid">${galleryCards()}</div></section>`,
 '/project/affluence':()=>`${heading('RESIDENTIAL / ODISHA, INDIA / 2020','The <em>Affluence</em>')}<img class="project-banner" src="assets/5-1.webp" alt="The Affluence exterior" fetchpriority="high" decoding="async" width="2000" height="960"><section class="section project-body"><div class="reveal"><p class="eyebrow">PROJECT AT A GLANCE</p><dl class="facts"><div><dt>Location</dt><dd>Odisha, India</dd></div><div><dt>Built year</dt><dd>2020</dd></div><div><dt>Bedrooms</dt><dd>6</dd></div><div><dt>Bathrooms</dt><dd>4</dd></div><div><dt>Stories</dt><dd>2</dd></div><div><dt>Type</dt><dd>Residential</dd></div></dl></div><div class="project-story reveal"><h2>Life beyond <em>the façade.</em></h2><p>At The Affluence in Odisha, a tall recessed entrance sits between two stone-framed bays. The symmetry of the street façade gives way to a garden behind the house.</p><p>Inside, warm timber and indirect light soften the edges of the living room.</p>${link('Discuss a similar brief','contact')}</div></section><section class="section project-gallery"><div class="section-top reveal"><div><p class="eyebrow">01 / Exterior</p><h2>Form &amp; <em>landscape.</em></h2></div><p>Explore the entrance, terraces, courtyard and garden perspectives.</p></div><div class="gallery-grid">${galleryCards(sequence.filter(index=>!NH.gallery[index].project&&NH.gallery[index].category==='Architecture'))}</div></section><section class="section project-gallery"><div class="section-top reveal"><div><p class="eyebrow">02 / Interiors</p><h2>Material &amp; <em>light.</em></h2></div><p>A closer look at the sitting room, timber finishes and living spaces.</p></div><div class="gallery-grid">${galleryCards([7,8,9])}</div></section><section class="section reveal" style="border-top:1px solid var(--line)"><div class="section-top"><div><p class="eyebrow">Continue exploring</p><h2>More <em>perspectives.</em></h2></div>${link('Return to portfolio','work')}</div></section>`,
 '/studio':()=>`${heading('Practice &nbsp; / &nbsp; Odisha, India','The <em>studio</em>','Architecture, interiors, engineering and landscape design under one roof.')}<section class="section studio-layout">${image('int-1b','A Neuehaus interior perspective','class="reveal"')}<div class="reveal"><p class="eyebrow">OUR PRACTICE</p><br><h2>One <em>practice.</em></h2><p>Our Bhubaneswar studio brings architects, engineers and interior and landscape designers to the same table.</p><p>We see design as a conversation between people and place: the practical needs of a brief, the character of a setting and the small details that bring a space to life.</p><br>${link('Start a conversation','contact')}</div></section><section class="section" style="padding-top:0"><p class="eyebrow reveal">OUR DESIGN PERSPECTIVE</p><div class="principles"><div class="reveal"><span class="eyebrow">01 / CONTEXT</span><h3>Begin with place.</h3><p>Understand the setting before drawing the first line. Let context help shape the conversation.</p></div><div class="reveal"><span class="eyebrow">02 / EXPERIENCE</span><h3>Think beyond form.</h3><p>Consider how people move, gather and live in a space, alongside how it looks.</p></div><div class="reveal"><span class="eyebrow">03 / INTEGRATION</span><h3>Connect the details.</h3><p>Architecture, interiors, engineering and landscape considered as parts of one whole.</p></div></div></section>`,
 '/expertise':()=>`${heading('Services &nbsp; / &nbsp; 01 – 04','Expertise','Architecture, engineering, interiors and landscape — brought together in one practice.')}<section class="section" style="padding-top:0">${services()}</section>${model()}<section class="section"><p class="eyebrow reveal">A CONVERSATION TO BEGIN</p><h2 class="reveal" style="margin-top:25px">From possibility<br>to a clear brief.</h2><div class="process"><div class="reveal"><p class="eyebrow">01 / CONNECT</p><h3>Tell us your vision.</h3><p>Share your site, aspirations and the kind of space you want to create.</p></div><div class="reveal"><p class="eyebrow">02 / UNDERSTAND</p><h3>Explore the context.</h3><p>Discuss the setting, intended use, priorities and practical constraints.</p></div><div class="reveal"><p class="eyebrow">03 / DEFINE</p><h3>Shape the brief.</h3><p>Identify the design disciplines and scope your project may need.</p></div><div class="reveal"><p class="eyebrow">04 / PLAN</p><h3>Agree the next step.</h3><p>Discuss a suitable engagement, timeline and path forward with the team.</p></div></div></section>`,
 '/contact':()=>`${heading('Enquiries &nbsp; / &nbsp; Studio visits','Get in <em>touch</em>','A new home, an interior or a bigger idea. Tell us what you have in mind.')}<section class="section contact-layout"><div class="contact-info reveal"><p class="eyebrow">NEUEHAUS DESIGN TEAM</p><h3>Contact</h3><a href="mailto:info.neuehaus@gmail.com">info.neuehaus@gmail.com ${arrow()}</a><br><a href="tel:+919078072597">+91 90780 72597 ${arrow()}</a><h3>Visit</h3><p>B.C Complex, Cuttack Road, 2nd Lane<br>Bhubaneswar, Odisha 751006<br>India</p><a class="text-link" href="https://www.google.com/maps/search/?api=1&query=B.C+Complex+Cuttack+Road+Bhubaneswar+Odisha+751006" target="_blank" rel="noopener">Open address in Maps <span>${arrow()}</span></a></div><form class="form reveal" id="inquiry"><p class="eyebrow">01 / Your brief</p><h3>Tell us what you envision.</h3><p class="note">Share a few details about your project to begin a conversation with our studio.</p><div class="form-row"><div><label for="name">Your name *</label><input id="name" name="name" autocomplete="name" required maxlength="100" placeholder="Full name"></div><div><label for="email">Email address *</label><input id="email" name="email" type="email" autocomplete="email" required maxlength="200" placeholder="you@example.com"></div></div><div class="form-row"><div><label for="phone">Phone number</label><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="30" placeholder="+91"></div><div><label for="service">I’m interested in</label><select id="service" name="service"><option>Architecture</option><option>Interiors</option><option>Engineering</option><option>Landscape</option><option>Multiple disciplines</option></select></div></div><div class="form-row"><div><label for="stage">Project stage</label><select id="stage" name="stage"><option>Exploring ideas</option><option>Site identified</option><option>Design underway</option><option>Renovation or extension</option></select></div><div><label for="timeline">Preferred timeline</label><select id="timeline" name="timeline"><option>Flexible / to discuss</option><option>Within 3 months</option><option>3–6 months</option><option>6+ months</option></select></div></div><label for="location">Project location</label><input id="location" name="location" autocomplete="address-level2" maxlength="200" placeholder="City / region"><label for="message">Tell us about your project *</label><textarea id="message" name="message" required minlength="10" maxlength="4000" placeholder="Your idea, requirements and the space you have in mind…"></textarea><button class="submit" type="submit">Prepare email inquiry <span>${arrow()}</span></button><p class="note">Opens your email application with your inquiry ready to send.</p><div class="form-status" role="status" aria-live="polite"></div></form></section><section class="section faq"><h2 class="reveal">Before we begin.</h2><details><summary>What services does Neuehaus provide?</summary><p>Architecture, engineering, interior design and landscape architecture. Contact the team to discuss the scope of your project.</p></details><details><summary>How do I share my project brief?</summary><p>Prepare an inquiry using the form above, email the team directly or call. Include your project location, requirements and any available drawings.</p></details><details><summary>Can I visit the studio?</summary><p>Contact the design team to arrange a meeting at the Bhubaneswar address listed above.</p></details></section>`
};
function menu(open){$('#menu').hidden=!open;$('.menu-toggle').setAttribute('aria-expanded',String(open));$('.menu-toggle').setAttribute('aria-label',open?'Close navigation':'Open navigation');$('.header').classList.toggle('menu-open',open);document.body.classList.toggle('lock',open)}
$('.menu-toggle').addEventListener('click',()=>menu($('#menu').hidden));
$$('#menu a').forEach(a=>a.addEventListener('click',()=>menu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#menu').hidden){menu(false);$('.menu-toggle').focus()}if(e.key==='Tab'&&!$('#menu').hidden){const nodes=[$('.menu-toggle'),...$$('#menu a')];const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
function render(){
 const path=location.pathname.replace(/\/index\.html$/,'').replace(/\/$/,'')||'/';
 const fragment=location.hash.slice(1);const hash=fragment.startsWith('/')?fragment:(pages[path]?path:'/');
 if(fragment==='main'&&main.children.length){main.focus({preventScroll:true});return}
 if(['intro','selected-work'].includes(fragment)&&$('.hero',main)){document.getElementById(fragment)?.scrollIntoView();return;}
 if($('#lightbox').open)$('#lightbox').close();
 const [route,query]=hash.startsWith('/')?hash.split('?'):['/'];
 disposeHero();disposeBuilding();disposeJourney();disposeHero=()=>{};disposeBuilding=()=>{};menu(false);main.innerHTML=pages[route]?pages[route]():`<section class="not-found"><p class="eyebrow">404 / PAGE NOT FOUND</p><h1>A different path.</h1><p>The page you’re looking for isn’t here.</p>${link('Return home','')}</section>`;
 if(document.querySelector('base')){main.querySelectorAll('a[href^="#/"]').forEach(a=>{const target=a.getAttribute('href').slice(1);a.setAttribute('href',target==='/'?'/':target+'/')});main.querySelectorAll('a[href="#intro"],a[href="#selected-work"]').forEach(a=>a.href=location.pathname+a.getAttribute('href'));}
 $('.header').classList.toggle('inner',route!=='/');main.dataset.page=route.slice(1)||'home';
 $$('header nav a').forEach(a=>{a.removeAttribute('aria-current');if(a.hash.split('?')[0]===`#${route}`||(!a.hash&&a.pathname.replace(/\/$/,'')===(route==='/'?'':route)))a.setAttribute('aria-current','page')});
 const metadata={"/":["Neuehaus | Architecture & Interior Design in Bhubaneswar","Neuehaus is an architecture, interiors, engineering and landscape design studio in Bhubaneswar, Odisha, India."],"/work":["Architectural Portfolio | Neuehaus","Explore original architectural and interior photographs from Neuehaus, including The Affluence residential project."],"/project/affluence":["The Affluence | Residential Architecture in Odisha | Neuehaus","Explore The Affluence, a two-storey residence in Odisha completed in 2020, through exterior and interior photography."],"/studio":["Architecture Studio in Bhubaneswar | Neuehaus","Meet the Neuehaus design practice and explore its integrated approach to architecture, interiors, engineering and landscape."],"/expertise":["Architecture, Interiors, Engineering & Landscape | Neuehaus","Explore four design disciplines at Neuehaus and discuss your architectural project with the Bhubaneswar studio."],"/contact":["Contact Neuehaus | Architecture Studio in Bhubaneswar","Contact Neuehaus at B.C Complex, Cuttack Road, Bhubaneswar, Odisha, to discuss your architectural project."]};const entry=metadata[route]||['Page not found | Neuehaus','Explore the Neuehaus architectural portfolio.'];document.title=entry[0];document.querySelector('meta[name="description"]').content=entry[1];document.querySelector('meta[property="og:title"]').content=entry[0];document.querySelector('meta[property="og:description"]').content=entry[1];const canonical=document.querySelector('link[rel="canonical"]');if(canonical){canonical.href=new URL(route==='/'?'/':route+'/',canonical.href).href;document.querySelector('meta[property="og:url"]')?.setAttribute('content',canonical.href);}
 window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true});
 document.documentElement.classList.add('js-ready');setupReveal();setupGallery();setupFilters(new URLSearchParams(query||location.search).get('filter')||'All');setupModel();setupFilm();setupForm();disposeJourney=createDesignJourney();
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
 $$(".gallery-grid",main).forEach(arrangeGallery);
 const cards=$$('[data-gallery]',main);
 cards.forEach(button=>button.onclick=()=>{
  galleryPool=$('[data-gallery]',button.closest('.gallery-grid')).filter(x=>!x.hidden).map(x=>Number(x.dataset.gallery));
  galleryIndex=Number(button.dataset.gallery);lastGalleryButton=button;
  strip.replaceChildren(...galleryPool.map(index=>{
   const item=NH.gallery[index],thumb=document.createElement('button');
   thumb.innerHTML=image(item.file,item.caption);thumb.setAttribute('aria-label','View '+item.caption);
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
 const buttons=$$('[data-filter]',main);
 if(!buttons.length)return;
 const grid=$('.gallery-grid',main),allCards=$('[data-gallery]',grid);const count=document.createElement('p');count.className='eyebrow';count.setAttribute('role','status');count.style.margin='0 0 24px';grid.before(count);
 function apply(filter){
  if(!buttons.some(button=>button.dataset.filter===filter))filter='All';
  buttons.forEach(button=>{
   const active=button.dataset.filter===filter;
   button.classList.toggle('active',active);
   button.setAttribute('aria-pressed',String(active));
  });
  grid.replaceChildren(...allCards);
  allCards.forEach(card=>card.hidden=filter!=='All'&&card.dataset.category!==filter);
  arrangeGallery(grid);count.textContent=String(allCards.filter(card=>!card.hidden).length).padStart(2,'0')+' / '+allCards.length+' photographs';
 }
 buttons.forEach(button=>button.onclick=()=>{
  const filter=button.dataset.filter;
  apply(filter);
  history.replaceState(null,'',document.querySelector('base')?`/work/${filter==='All'?'':'?filter='+encodeURIComponent(filter)}`:`#/work${filter==='All'?'':'?filter='+encodeURIComponent(filter)}`);
 });
 apply(initial);
}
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
function setupForm(){const form=$('#inquiry',main);if(!form)return;form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const body=`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone')||'Not supplied'}\nService: ${d.get('service')}\nLocation: ${d.get('location')||'Not supplied'}\nStage: ${d.get('stage')}\nTimeline: ${d.get('timeline')}\n\nProject brief:\n${d.get('message')}`;const mailto=`mailto:info.neuehaus@gmail.com?subject=${encodeURIComponent('Project inquiry — '+d.get('service'))}&body=${encodeURIComponent(body)}`;const status=$('.form-status',form);status.textContent='Your inquiry is ready. Review and send it in your email application. If it did not open, use the link below or copy your brief.';const a=document.createElement('a');a.href=mailto;a.textContent='Open email draft';a.className='email-fallback';status.append(a);const copy=document.createElement('button');copy.type='button';copy.className='email-fallback';copy.style.marginLeft='20px';copy.textContent='Copy inquiry';copy.onclick=async()=>{try{await navigator.clipboard.writeText(body);copy.textContent='Copied'}catch{const ta=document.createElement('textarea');ta.value=body;status.append(ta);ta.select();copy.textContent='Select and copy text below'}};status.append(copy);location.href=mailto})}
if(!reduced&&matchMedia('(pointer:fine)').matches){const cursor=$('.cursor');document.addEventListener('pointermove',e=>{cursor.style.display='block';cursor.style.left=`${e.clientX}px`;cursor.style.top=`${e.clientY}px`;cursor.classList.toggle('view',Boolean(e.target.closest('[data-cursor="view"]')))});document.addEventListener('pointerleave',()=>cursor.style.display='none')}
function progress(){const max=document.documentElement.scrollHeight-innerHeight;$('.scroll-progress').style.transform=`scaleX(${max>0?Math.max(0,Math.min(1,scrollY/max)):0})`}
let progressFrame;
function scheduleProgress(){progressFrame??=requestAnimationFrame(()=>{progressFrame=null;progress()})}
addEventListener('scroll',scheduleProgress,{passive:true});
const progressObserver=new ResizeObserver(scheduleProgress);progressObserver.observe(document.body);
addEventListener('hashchange',render);$('#year').textContent=new Date().getFullYear();render();



// Independent, lazy-mounted architectural exhibition in the persistent footer.
const footerStage=document.querySelector('.footer-model-stage');
if(footerStage){let footerModel;const mount=()=>{if(!footerModel){footerModel=createBuildingScene(footerStage);footerModel.setPaused(true)}return footerModel};const watch=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){mount();watch.disconnect()}},{rootMargin:'100px'});watch.observe(footerStage);document.querySelectorAll('[data-footer-view]').forEach(b=>b.addEventListener('click',()=>{const m=mount();if(b.dataset.footerView==='rotate')m.rotate(.45);else if(b.dataset.footerView==='dusk'){const on=b.getAttribute('aria-pressed')!=='true';m.setWarm(on?1:0);b.setAttribute('aria-pressed',String(on))}else{m.reset();document.querySelector('[data-footer-view="dusk"]').setAttribute('aria-pressed','false')}}));}
