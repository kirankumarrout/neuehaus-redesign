import {practicePages,contact} from './practice.js';
import {icon,link,instrument} from './system.js';
import {NH} from './data.js';
const number=n=>String(n).padStart(2,'0');
const image=(i,priority=false)=>`<img src="/assets/${NH.gallery[i].file}.webp" alt="${NH.gallery[i].caption}" ${priority?'fetchpriority="high"':'loading="lazy"'}>`;
const photos=(ids,priority=false)=>`<div class="collection">${ids.map((id,j)=>`
 <button class="print" data-photo="${id}" data-type="${NH.gallery[id].category}">
 <span class="window">${image(id,priority&&j===0)}<span class="credit">${NH.gallery[id].project||"The Affluence"}</span><b>${icon('expand')}</b></span>
 <span class="label"><small>${number(j+1)}</small>${NH.gallery[id].title}</span>
 </button>`).join('')}</div>`;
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
<dialog id="explorer" aria-label="Explore Court Villa">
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
</dialog>
`;
export const pages={
 '/':cover+`
 <section class="chapter" id="residence">
  <div class="caption"><small>Selected residence</small><small>Odisha &nbsp; / &nbsp; 2020</small></div>
  <a href="/project/affluence/" class="feature"><h2>The <em>Affluence</em> <span>${icon('arrow')}</span></h2><div class="pan">${image(6)}</div></a>
  <div class="essay grid"><small>Inside the house</small><div><h3>Stone at the entrance.<br><em>Timber within.</em></h3><p>A double-height opening cuts through the front of the house. Beyond it, the rooms turn towards a sheltered garden.</p>${link('/project/affluence/','Visit the residence')}</div></div>
  <section class="passage" aria-label="A walk through The Affluence">
   <div class="passageStage">
    <div class="measure"><small>Through the residence</small><i></i><small>01 — 03</small></div>
    <div class="strip">${photos([0,8,2])}</div>
   </div>
  </section>
 </section>
 <section class="split stone"><div class="pan">${image(5)}</div><div><small>Our practice</small><h2>From room<br>to <em>garden.</em></h2><p>We bring architecture, interiors, engineering and landscape together in one Bhubaneswar studio.</p>${link('/studio/','About Neuehaus')}</div></section>`,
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
