import {icon,link,heading,instrument} from './system.js';
import {NH} from './data.js';
const number=n=>String(n).padStart(2,'0');
const image=(i,priority=false)=>`<img src="/assets/${NH.gallery[i].file}.webp" alt="${NH.gallery[i].caption}" ${priority?'fetchpriority="high"':'loading="lazy"'}>`;
const photos=(ids,priority=false)=>`<div class="collection">${ids.map((id,j)=>`
 <button class="print" data-photo="${id}" data-type="${NH.gallery[id].category}">
 <span class="window">${image(id,priority&&j===0)}<b>${icon('expand')}</b></span>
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
   <a class="scroll" href="#residence">${icon('down')} <span>Selected work</span></a>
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
const address=`<address>B.C Complex, Cuttack Road, 2nd Lane<br>Bhubaneswar, Odisha 751006, India</address>`;
export const pages={
 '/':cover+`
 <section class="chapter" id="residence">
  <div class="caption"><small>Selected residence</small><small>Odisha &nbsp; / &nbsp; 2020</small></div>
  <a href="/project/affluence/" class="feature"><h2>The <em>Affluence</em> <span>${icon('arrow')}</span></h2><div class="pan">${image(6)}</div></a>
  <div class="essay grid"><small>Inside the house</small><div><h3>Stone at the entrance.<br><em>Timber within.</em></h3><p>A double-height opening cuts through the front of the house. Beyond it, the rooms turn towards a sheltered garden.</p>${link('/project/affluence/','Visit the residence')}</div></div>
  ${photos([8,2])}
 </section>
 <section class="split stone"><div class="pan">${image(5)}</div><div><small>Our practice</small><h2>From room<br>to <em>garden.</em></h2><p>We bring architecture, interiors, engineering and landscape together in one Bhubaneswar studio.</p>${link('/studio/','About Neuehaus')}</div></section>`,
 '/work':heading('Portfolio / 10 views','Project <em>archive.</em>')+`
 <section class="chapter archive"><div class="filter"><div>${['All','Architecture','Interiors'].map((n,i)=>`<button data-filter="${n}" aria-pressed="${!i}">${n}</button>`).join('')}</div><button id="layout">List view</button></div>
 ${photos([0,7,2,8,4,1,3,5,9,6],true)}
 ${link('/project/affluence/','Read the project story')}</section>`,
 '/project/affluence':heading('Private residence / Odisha, India','The <em>Affluence.</em>')+`
 <div class="pan full">${image(0,true)}</div>
 <section class="chapter"><div class="specs">${['2020','Two storeys','Six bedrooms','Four bathrooms'].map(n=>`<span>${n}</span>`).join('')}</div>
 <div class="essay grid"><small>01 / Approach</small><div><h3>A frame for <em>arrival.</em></h3><p>The two stone bays give the street elevation its symmetry. A quieter route follows the side of the house, opening onto a lawn and a shaded terrace.</p></div></div>
 ${photos([6,2,4,5,3])}
 <div class="essay grid"><small>02 / Interiors</small><div><h3>Light along <em>the edges.</em></h3><p>Recessed lighting traces the ceiling. Timber panels continue the lines down the walls, framing places to sit and gather.</p></div></div>
 ${photos([7,9,8])}</section>`,
 '/studio':heading('Bhubaneswar, India','The <em>studio.</em>','We design buildings, rooms and landscapes around the lives they hold.')+`
 <section class="split stone"><div class="pan">${image(9,true)}</div><div><small>Neuehaus</small><h2>One <em>table.</em></h2><p>A window brings several decisions together. The structure sets its span. A chair sets the height of the sill. A tree outside determines the view.</p><p>Our architects, interior designers, engineers and landscape designers make these decisions together.</p>${link('/expertise/','Our disciplines')}</div></section>
 <section class="chapter"><div class="essay grid"><small>Studio visits</small><div><h3>Meet us in <em>Bhubaneswar.</em></h3>${address}${link('/contact/','Arrange a visit')}</div></div></section>`,
 '/expertise':heading('Our services','Four <em>disciplines.</em>')+NH.services.map((s,i)=>`
 <section class="split discipline"><div class="pan">${image([0,8,4,5][i],!i)}</div><div><small>${s.number} / 04</small><h2>${s.title}</h2><p>${s.text}</p>${link('/contact/?service='+s.title,'Discuss '+s.title.toLowerCase())}</div></section>`).join(''),
 '/contact':heading('Enquiries and studio visits','Get in <em>touch.</em>')+`
 <section class="chapter contact grid">
 <div><small>Studio</small>${address}${link('https://www.google.com/maps/search/?api=1&amp;query=B.C+Complex+Cuttack+Road+Bhubaneswar+Odisha+751006','Directions')}
 <p><a href="mailto:info.neuehaus@gmail.com">info.neuehaus@gmail.com</a><br><a href="tel:+919078072597">+91 90780 72597</a></p></div>
 <form><small>Project enquiry</small>
 <label>Name<input name="name" required autocomplete="name" maxlength="100"></label>
 <label>Email<input name="email" type="email" required autocomplete="email" maxlength="160"></label>
 <label>Phone (optional)<input type="tel" name="phone" autocomplete="tel" maxlength="30"></label>
 <label>Discipline<select name="service"><option>Multiple disciplines</option>${NH.services.map(s=>`<option>${s.title}</option>`).join('')}</select></label>
 <label>Site location<input name="location" maxlength="120"></label>
 <label>Stage and timeline<input name="timeline" maxlength="150"></label>
 <label>Project brief<textarea name="brief" rows="4" required maxlength="2400"></textarea></label>
 <button class="link">Prepare email <span>${icon('arrow')}</span></button>
 <p>Opens a draft in your email app. You choose when to send it.</p><output></output>
 </form></section>`
};
