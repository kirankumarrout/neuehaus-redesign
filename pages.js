import {practicePages,contact} from './practice.js';
import {icon,link,instrument} from './system.js';
import {NH,projects,architecturePath,coverFile} from './data.js';
const number=n=>String(n).padStart(2,'0');
const image=(i,priority=false)=>`<img src="/assets/${NH.gallery[i].file}.webp" alt="${NH.gallery[i].caption}" ${priority?'fetchpriority="high"':'loading="lazy"'}>`;
const photos=(ids,priority=false)=>`<div class="collection">${ids.map((id,j)=>`
 <button class="print" data-photo="${id}" data-type="${NH.gallery[id].category}">
 <span class="window">${image(id,priority&&j===0)}<span class="credit">${NH.gallery[id].project||"The Affluence"}</span><b>${icon('expand')}</b></span>
 <span class="label"><small>${number(j+1)}</small>${NH.gallery[id].title}</span>
 </button>`).join('')}</div>`;
const explorer=`<dialog id="explorer" aria-label="Explore Court Villa">
 <div class="tourHead"><small>Court Villa &nbsp; / &nbsp; Concept</small><button data-close>Close ${icon('close')}</button></div>
 <div class="finishes">
  ${Object.entries({Light:['Morning','Afternoon','Golden hour','Twilight','Night'],Facade:['Travertine','Marble','Concrete'],Screen:['Oak','Walnut','Brass','Glass']}).map(([title,options])=>`<label><span>${title}</span><select data-finish="${title}">${options.map(name=>`<option${name==='Afternoon'?' selected':''}>${name}</option>`).join('')}</select></label>`).join('')}
 </div>
 <div class="exhibit"></div>
 <div class="tourNote" aria-live="polite"></div>
 <div class="deck">
  <div class="views" aria-label="Camera and drawing views" role="group">
   ${Object.entries({orbit:'Exterior',inside:'Interior',layers:'Exploded',frame:'Structure',drawing:'Blueprint',cut:'Section',plan:'Plan'}).map(([id,label])=>`<button data-angle="${id}" aria-pressed="${id==='orbit'}">${label}</button>`).join('')}
  </div>
  <div class="utilities">
   <button data-zoom="-1" aria-label="Zoom out">−</button><button data-zoom="1" aria-label="Zoom in">+</button>
   <button data-light aria-pressed="false">Dusk</button>
   <button data-notes aria-pressed="false">Details</button>
   <button data-tour>Start tour</button><button data-reset>Reset</button>
  </div>
 </div>
</dialog>`;
const cover=`
<section class="study" aria-label="Interactive architectural study">
 <div class="stage">
  <div class="lead">
   <small>Architecture &amp; interiors</small>
   <h1>Neue<em>haus.</em></h1>
   <p>An architecture and interior design studio in Bhubaneswar, India.</p>
   ${link('/work/','Explore our work')}
  </div>
  <button class="replay" hidden>Replay build</button>
  <div class="object">${instrument()}
   <div id="model" tabindex="0" role="group" aria-label="Court Villa concept. Drag or use left and right arrow keys to turn the building.">
    <img src="/assets/court.webp" alt="Court Villa architectural model">
   </div>
   <div class="annotation"><span>01</span> Court Villa <span> / Concept</span></div>
  </div>
  <div class="bar">
   <a class="scroll" aria-label="Skip to selected work" href="#residence">${icon('down')} <span>Selected work</span></a>
   <div class="controls" role="group" aria-label="Villa view">
    <button data-angle="orbit" aria-pressed="true">Orbit</button>
    <button data-angle="layers" aria-pressed="false">Layers</button>
    <button data-angle="plan" aria-pressed="false">Plan</button>
    <button data-light aria-pressed="false">Dusk</button>
   </div>
   <button class="expandVilla" disabled>Explore 3D ${icon('expand')}</button>
   <small class="hint" hidden>Drag to rotate</small>
  </div>
 </div>
</section>
${explorer}
`;
export const pages={
 '/':`
<svg aria-hidden="true" width="0" height="0" style="position:absolute">
<defs>
<symbol id="searchIcon" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7.3"/><path d="M15 15l6.3 6.3"/></symbol>
<symbol id="menuIcon" viewBox="0 0 24 24"><path d="M3 5h18M3 12h18M3 19h18"/></symbol>
<symbol id="crossIcon" viewBox="0 0 24 24"><path d="M4 4l16 16M20 4 4 20"/></symbol>
<symbol id="downIcon" viewBox="0 0 24 24"><path d="M5 9l7 7 7-7"/></symbol>
<symbol id="leftIcon" viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></symbol>
<symbol id="rightIcon" viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></symbol>
<symbol id="pauseIcon" viewBox="0 0 24 24"><path stroke-width="2.6" d="M8 4v16M16 4v16"/></symbol>
<symbol id="playIcon" viewBox="0 0 24 24"><path fill="currentColor" d="M6.5 4v16L19 12Z"/></symbol>
<symbol id="expandIcon" viewBox="0 0 24 24"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/></symbol>
<symbol id="emailIcon" viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="1"/><path d="m3 6 9 7 9-7"/></symbol>
<symbol id="phoneIcon" viewBox="0 0 24 24"><path d="M6 2H4c-1 0-2 1-2 3C3 14 10 21 19 22q3 0 3-2v-3l-6-3-2.5 2A18 18 0 0 1 8 10.5L10 8 7 2Z"/></symbol>
<symbol id="pinIcon" viewBox="0 0 24 24"><path d="M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.5"/></symbol>
<symbol id="brandIcon" viewBox="0 0 46 42"><path stroke-width="2.4" d="M2 39V3l23 32V3M8 39V21l13 18M31 3v36m0-18h13M44 3v36"/></symbol>
</defs></svg>
<a class="skip" href="#studio">Skip to Studio</a>
<header id="topbar"><a class="brand" href="#home" aria-label="Neuehaus home"><svg aria-hidden="true"><use href="#brandIcon"/></svg>Neuehaus</a>
<nav aria-label="Navigation"><button class="icon" data-open="search" aria-label="Search"><svg aria-hidden="true"><use href="#searchIcon"/></svg></button>
<button class="icon" data-open="menu" aria-label="Menu"><svg aria-hidden="true"><use href="#menuIcon"/></svg></button></nav></header>
<main id="home">
<section id="film" aria-label="Project films" aria-roledescription="carousel">
<div class="cinema"><video class="front" muted playsinline poster="/assets/post.webp" preload="metadata" aria-hidden="true"></video><video muted playsinline preload="none" aria-hidden="true"></video><video muted playsinline preload="none" aria-hidden="true"></video></div>
<div class="filmInfo">
  <a class="filmTitle" href="/project/affluence/" data-page="affluence"><h1>The Affluence</h1><span>Odisha, India</span></a>
  <a class="nextPart icon" href="#villa" aria-label="Go to the 3D model"><svg aria-hidden="true"><use href="#downIcon"/></svg></a>
  <div class="filmControls">
    <button id="pause" class="icon" aria-label="Pause films"><svg aria-hidden="true"><use href="#pauseIcon"/></svg></button>
    <div class="lines"><button data-film="0" aria-label="The Affluence film" aria-current="true"><span></span></button><button data-film="1" aria-label="Courtyard film"><span></span></button><button data-film="2" aria-label="Interior film"><span></span></button></div>
    <button id="prevFilm" class="icon" aria-label="Previous film"><svg aria-hidden="true"><use href="#leftIcon"/></svg></button><button id="nextFilm" class="icon" aria-label="Next film"><svg aria-hidden="true"><use href="#rightIcon"/></svg></button>
  </div>
</div>
</section>
<section id="villa" class="study" aria-label="Court Villa 3D model">
 <div class="stage">
   <div class="studyTop"><div><h2>Court Villa</h2><p>Interactive model</p></div>
    <button class="expandVilla inline" disabled>Explore in 3D <svg aria-hidden="true"><use href="#expandIcon"/></svg></button>
   </div>
   <div class="object">
    <div id="model" tabindex="0" role="group" aria-label="Court Villa concept. Drag or use arrow keys to turn the building, plus and minus to zoom."><img src="/assets/court.webp" alt="Court Villa architectural model"></div>
    <span class="annotation" aria-live="polite"></span>
   </div>
   <div class="bar">
    <span class="hint">Drag to rotate</span>
    <div class="controls" role="group" aria-label="Model view"><button data-angle="orbit" aria-pressed="true">Orbit</button><button data-angle="layers" aria-pressed="false">Layers</button><button data-angle="plan" aria-pressed="false">Plan</button><button data-light aria-pressed="false">Dusk</button></div>
    <button class="replay" hidden>Replay build</button>
   </div>
 </div>
</section>
<div class="editorial">
<section id="studio" class="block">
 <h2>Studio</h2>
 <div class="tiles">
  <a class="tile span" href="/studio/" data-page="about"><img src="/assets/living.webp" alt="Living room seen from the entrance"><h3>About</h3></a>
  <div class="aside"><p>Neuehaus is an architecture and interiors studio in Bhubaneswar, India. We design homes, the rooms inside them and the gardens they open onto.</p><strong>Neuehaus</strong></div>
  <a class="tile" id="work" href="/work/" data-page="projects"><img src="/assets/mres-cmp.webp" class="brick" alt="Brick screen and balconies of a residential study"><h3>Our work</h3></a>
  <a class="tile" href="/studio/" data-page="process"><img src="/assets/texture.webp" alt="Sunlight on a perforated screen"><h3>Our process</h3></a>
  <a class="tile" id="presence" href="/contact/" data-page="bhubaneswar"><img src="/assets/13.webp" alt="Garden path at The Affluence"><h3>Our presence</h3></a>
 </div>
</section>
<section id="architecture" class="block">
 <h2>Architecture</h2>
 <a class="architectureCover" href="${architecturePath}" aria-label="View all architecture projects">
  <div class="coverImage"><img src="/assets/${coverFile(projects[0])}.webp" alt="${projects[0].name} at dusk"></div>
  <div class="coverCaption"><h3>${projects[0].name}</h3><span>View all projects <svg aria-hidden="true"><use href="#rightIcon"/></svg></span></div>
 </a>
</section>
<section id="services" class="block">
 <h2>Services</h2>
 <div class="tiles">
  <a class="tile span" href="/expertise/interiors/" data-page="interiors"><img src="/assets/int-1a.webp" alt="Timber joinery in a sitting room"><h3>${NH.services[1].title}</h3></a>
  <a class="tile" href="/expertise/engineering/" data-page="engineering"><img src="/assets/af1.webp" alt="Stone bays and tall openings" class="structure"><h3>${NH.services[2].title}</h3></a>
  <a class="tile" href="/expertise/interiors/#furniture" data-page="furniture"><img src="/assets/${NH.furniture.image}.webp" alt="Sofas and a low table in the sitting room"><h3>${NH.furniture.title}</h3></a>
  <a class="tile span" href="/expertise/landscape/" data-page="landscape"><img src="/assets/11-1.webp" alt="The terrace garden"><h3>${NH.services[3].title}</h3></a>
 </div>
</section>
<section id="journal" class="block">
 <h2>Design notes</h2>
 <div class="tiles">
  <a class="tile span" href="/project/affluence/" data-page="garden"><img src="/assets/pavilion.webp" alt="A path between palms and two garden walls"><h3>Making a room in the garden</h3></a>
  <a class="tile" href="/project/affluence/" data-page="light"><img src="/assets/int-1.webp" alt="Recessed lighting above timber panels"><h3>Light along the edges</h3></a>
 </div>
</section>
<section id="contact" class="block">
 <h2>Contact</h2>
 <div class="tiles">
  <a class="tile span" href="/contact/" data-page="enquiry"><img src="/assets/post.webp" alt="The approach to the villa from above"><h3>Start a project</h3></a>
  <div class="aside contactCard"><strong>Bhubaneswar studio</strong><p>B.C Complex, Cuttack Road, 2nd Lane<br>Bhubaneswar, Odisha 751006, India</p><a href="mailto:info.neuehaus@gmail.com">info.neuehaus@gmail.com</a><a href="tel:+919078072597">+91 90780 72597</a></div>
 </div>
</section>
</div>
</main>
<main id="subpage" hidden></main>
<footer>
 <div class="footHead"><a class="brand" href="#home"><svg aria-hidden="true"><use href="#brandIcon"/></svg>Neuehaus</a>
  <div class="contactIcons"><a class="icon" href="mailto:info.neuehaus@gmail.com" aria-label="Email Neuehaus"><svg aria-hidden="true"><use href="#emailIcon"/></svg></a><a class="icon" href="tel:+919078072597" aria-label="Call studio"><svg aria-hidden="true"><use href="#phoneIcon"/></svg></a><a class="icon" href="/contact/" data-page="bhubaneswar" aria-label="Studio address"><svg aria-hidden="true"><use href="#pinIcon"/></svg></a></div>
  <button id="backTop" class="inline">Back to top <svg aria-hidden="true"><use href="#downIcon"/></svg></button>
 </div>
 <div class="footLinks"><nav aria-label="Footer"><a href="#studio">Studio</a><a href="/work/" data-page="projects">Our work</a><a href="${architecturePath}">Architecture</a><a href="#services">Services</a><a href="#journal">Design notes</a><a href="#contact">Contact</a></nav><span>© ${new Date().getFullYear()} Neuehaus</span></div>
</footer>
<dialog id="navigation" aria-label="Main navigation">
 <div class="dialogPic"><img alt=""><a class="brand" href="#home"><svg aria-hidden="true"><use href="#brandIcon"/></svg>Neuehaus</a></div>
 <div class="dialogBody">
 <div class="dialogHead"><a class="brand" href="#home"><svg aria-hidden="true"><use href="#brandIcon"/></svg>Neuehaus</a><button class="icon" data-open="search" aria-label="Search the website"><svg aria-hidden="true"><use href="#searchIcon"/></svg></button><button class="icon" data-open="menu" aria-label="Navigation menu"><svg aria-hidden="true"><use href="#menuIcon"/></svg></button><button class="icon close" aria-label="Close navigation" data-dismiss><svg aria-hidden="true"><use href="#crossIcon"/></svg></button></div>
 <div id="menuBody"><div><p>Menu</p><nav aria-label="Sections"></nav></div><div class="context"><p></p><nav aria-label="Related links"></nav></div></div>
 <div id="searchBody" hidden>
  <label for="find">Search Neuehaus</label>
  <div class="searchLine"><svg aria-hidden="true"><use href="#searchIcon"/></svg><input id="find" type="search" autocomplete="off" placeholder="Search projects, services and more"></div>
  <p class="resultsInfo" aria-live="polite"></p><nav id="results" aria-label="Search results"></nav>
 </div>
 <div class="navFoot"><a href="mailto:info.neuehaus@gmail.com">info.neuehaus@gmail.com</a><a href="tel:+919078072597">+91 90780 72597</a></div>
 </div>
</dialog>
${explorer}
<dialog id="lightbox" aria-label="Project gallery">
 <div><p id="counter"></p><button class="icon" aria-label="Close gallery" data-dismiss><svg aria-hidden="true"><use href="#crossIcon"/></svg></button></div>
 <div class="focal"><img alt=""></div>
 <div class="photoBottom"><p id="caption" aria-live="polite"></p><button class="icon" id="prevPhoto" aria-label="Previous image"><svg aria-hidden="true"><use href="#leftIcon"/></svg></button><button class="icon" id="nextPhoto" aria-label="Next image"><svg aria-hidden="true"><use href="#rightIcon"/></svg></button></div>
</dialog>
`,
 '/work':`
 <section class="archive chapter" data-mode="Editorial">
  <div class="archiveTitle"><h1>Selected <em>work.</em></h1><small aria-live="polite" id="total">10 views</small></div>
  <div class="filter">
   <div role="group" aria-label="Filter photographs">${['All','Architecture','Interiors','Saved'].map((n,i)=>`<button data-filter="${n}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
   <div role="group" aria-label="Gallery layout">${['Editorial','Cinematic','Spatial','Index'].map((n,i)=>`<button data-mode="${n}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
  </div>
  <div class="folio">
   ${photos([0,7,1,4,2,9,5,8,3,6],true)}
   <div class="turn" hidden><button aria-label="Previous view">${icon('prev')}</button><small aria-live="polite"></small><button aria-label="Next view">${icon('next')}</button></div>
  </div>
  <p id="noSaved" hidden>Open a photograph and choose Save to keep it here on this device.</p>
  <aside class="preview"><small>Project story &nbsp; / &nbsp; Odisha, India</small><a href="/project/affluence/">The <em>Affluence</em> ${icon('arrow')}</a>${image(6)}</aside>
 </section>`,
 '/project/affluence':`
 <section class="arrival">
  ${image(6,true)}
  <div><small>Odisha, India &nbsp; / &nbsp; 2020</small><h1>The <em>Affluence.</em></h1>
  <a href="#approach">Explore the residence ${icon('down')}</a></div>
 </section>
 <nav class="storyNav" aria-label="Project chapters"><a href="/work/">All work</a><a href="#approach">Exterior</a><a href="#rooms">Interiors</a><a href="#palette">Materials</a><a href="/contact/?project=affluence">Enquire ↗</a></nav>
 <section class="chapter story" id="approach">
  <div class="specs">${['Private residence','Two storeys','Six bedrooms','Four bathrooms'].map(n=>`<span>${n}</span>`).join('')}</div>
  <div class="essay grid"><small>01 / Approach</small><div><h3>From the street<br>to the <em>garden.</em></h3><p>Two stone bays frame the tall entrance. At the side of the house, a narrower path leads away from the street and opens onto a lawn. From above, the garden reads as a second room alongside the house.</p></div></div>
  ${photos([0,4,3,2,5])}
 </section>
 <section id="rooms" class="chapter story">
  <div class="essay grid"><small>02 / Interiors</small><div><h3>Light along <em>the edges.</em></h3><p>A line of light follows the ceiling around the sitting room. Below it, timber panels frame the seating and a pair of illuminated shelves.</p></div></div>
  ${photos([7,9,8])}
 </section>
 <section id="palette" class="chapter story">
  <div class="essay grid"><small>03 / Materials</small><div><h3>Up <em>close.</em></h3></div></div>
  <div class="samples">${[[0,'Stone','Vertical joints draw the eye up the entrance.'],[8,'Timber','Dark panelling gives the pale floor a warm edge.'],[2,'Glass','Tall panes open the terrace to the lawn.']].map(([i,title,copy])=>`<figure><div>${image(i)}</div><figcaption><h4>${title}</h4>${copy}</figcaption></figure>`).join('')}</div>
  ${link('/contact/?project=affluence','Discuss a similar residence')}
 </section>`,
 ...practicePages(cover),
 '/contact':contact
};
