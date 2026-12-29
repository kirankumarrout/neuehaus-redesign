import {projectGrid} from './architecture.js';
import {questions} from './discovery.js';
import {NH,projects,coverFile} from './data.js';
import {icon,link} from './system.js';
const services=NH.services;
const path=s=>'/expertise/'+s.slug;
const img=i=>`<img src="/assets/${NH.gallery[i].file}.webp" alt="${NH.gallery[i].caption}">`;
const title=services.map(s=>s.slug==='interiors'?'Interior design':s.title);
export const serviceMeta=Object.fromEntries(services.map((s,i)=>[path(s),[title[i]+' in Bhubaneswar | Neuehaus',s.text]]));
const tabs=(items)=>`<div class="choices">${items.map((t,i)=>`<button type="button" data-choice="${i}" aria-pressed="${!i}">${t}</button>`).join('')}</div>`;
const sequence=(rows)=>`<div class="sequence">${rows.map(([name,copy],i)=>`<details${i?'':' open'}><summary><small>0${i+1}</small>${name}</summary><p>${copy}</p></details>`).join('')}</div>`;
const intro=(i,headline)=>`<div class="disciplineIntro"><small>${services[i].number} / ${title[i]}</small><h1>${headline}</h1><p>${services[i].text}</p></div>`;
const discuss=service=>link('/contact/?service='+encodeURIComponent(service.title),'Discuss '+service.title.toLowerCase());
const end=i=>`<div class="serviceEnd">${discuss(services[i])}${link(path(services[(i+1)%4])+'/','Next · '+title[(i+1)%4])}</div>`;
const scenes=(items)=>`<div class="scenes">${items.map(([id,name,text],i)=>`<figure${i?' hidden':''}>${img(id)}<figcaption><strong>${name}</strong> ${text}</figcaption></figure>`).join('')}</div>`;
const studio=`<section class="practice">
 <div class="principles" data-switch>
  <div><small>Neuehaus &nbsp; / &nbsp; Bhubaneswar</small><h1>Inside the<br><em>studio.</em></h1>
  ${tabs(['Site','Movement','Light'])}
  <div aria-live="polite"><p>We start with the ground. A tree worth keeping can move a room, turn a window or change the route to the door.</p><p hidden>We walk the plan before the walls go up. The route from the gate to the kitchen tells us where to make space for a pause.</p><p hidden>We follow the light from morning to evening. A deep reveal softens the sun at a desk while a high opening carries daylight into a hall.</p></div></div>
  ${scenes([[5,'01','The courtyard'],[3,'02','The garden path'],[9,'03','The sitting room']])}
 </div>
 <div class="practiceProcess"><div><small>Design process</small><h2>How we <em>work.</em></h2></div>
 ${sequence([['Listen','We map your routines, the site and your budget before sketching a plan.'],['Test','We compare layouts and sections to see how daylight, privacy and movement change.'],['Coordinate','Architects and engineers align the frame with rooms, openings and services. Interior and landscape designers work out where materials meet.'],['Build','Drawings and material samples guide decisions on site, from the first footing to the final door handle.']])}</div>
 <div class="milestone">${img(0)}<div><small>Studio archive &nbsp; / &nbsp; 2020</small><h2>The <em>Affluence.</em></h2><p>In Odisha, a two-storey residence brings a formal stone entrance and a quiet garden together.</p><div class="facts"><small><b>2</b> Storeys</small><small><b>6</b> Bedrooms</small><small><b>4</b> Bathrooms</small></div>${link('/project/affluence/','Read the story')}</div></div>
 <div class="team"><small>Our design team</small><h2>Four disciplines,<br>one <em>studio.</em></h2>${services.map((s,i)=>`<a href="${path(s)}/"><small>${s.number}</small><strong>${title[i]}</strong><span>${s.text}</span>${icon('arrow')}</a>`).join('')}</div>
</section>`;
const directory=`<section class="directory"><small>Our expertise &nbsp; / &nbsp; 01–04</small><h1>Design <em>disciplines.</em></h1>
 ${services.map((s,i)=>`<a href="${path(s)}/"><div>${i===0?`<img src="/assets/${coverFile(projects[0])}.webp" alt="The Luxe Den at dusk">`:img([0,7,4,3][i])}</div><small>${s.number}</small><h2>${title[i]}</h2>${icon('arrow')}</a>`).join('')}</section>`;
const layout=`<section class="layoutStudy" id="furniture"><div><small>${NH.furniture.title}</small><h2>Where we <em>sit.</em></h2>
 <p>Try two arrangements around the same low table. Watch how the route through the room changes.</p>
 <button type="button" id="rearrange" class="link">Try corner seating</button><div>${discuss(NH.furniture)}</div></div>
 <svg viewBox="0 0 400 260" role="img" aria-label="Concept seating plan">
 <path d="M50 215V25H350V215H145M50 215h18" fill="none" stroke="currentColor" stroke-width="5"/>
 <rect x="96" y="56" width="208" height="129" fill="#d9c6ad"/>
 <rect x="179" y="86" width="42" height="67" rx="9" fill="#745338"/>
 ${['fixed','moveSeat'].map(n=>`<g class="${n}" fill="#faf4e8" stroke="#87745d"><rect x="103" y="65" width="42" height="110" rx="6"/><path d="M111 65v110m0-36h34m-34-38h34"/></g>`).join('')}
 <path class="walk" d="M104 250V212Q104 195 128 195H325V60" fill="none" stroke="#85643b" stroke-width="2" stroke-dasharray="6 5"/>
 </svg></section>`;
const room=`<section class="roomStudy" data-switch>${intro(1,'A room in<br><em>detail.</em>')}
 <div class="roomControls">${tabs(['Seating','Timber','Lighting'])}<label>Light study <input type="range" min="35" max="115" value="100" aria-label="Room brightness"></label></div>
 ${scenes([[7,'Seating','Two sofas face across a broad rug, leaving a clear path to the door.'],[8,'Timber','Dark joinery frames the pale wall and gives the shelves depth.'],[9,'Lighting','Recessed strips trace the edge of the ceiling above the seating.']])}</section>${layout}${end(1)}`;
const line=(d)=>`<path pathLength="1" d="${d}"/>`;
const diamond=(x,y,w,h)=>line(`M${x} ${y}l${w} ${w*.44} -${h} ${h*.44} -${w} -${w*.44}Z`);
const grid=Array.from({length:9},(_,i)=>[260+(i%3)*92-Math.floor(i/3)*78,220+(i%3)*40.48+Math.floor(i/3)*34.32]);
const frame=`<svg viewBox="0 0 550 420" fill="none" stroke="currentColor" stroke-width="1.6" role="img" aria-label="Illustrative frame with nine foundations, columns and two beam levels">
 <g>${grid.map(([x,y])=>diamond(x,y-12,28,28)+line(`M${x-28} ${y}v10l28 12 28 -12v-10`)).join('')}</g>
 <g>${grid.map(([x,y])=>line(`M${x-4} ${y}v-176h8v176`)).join('')}</g>
 <g>${[44,132].map(y=>diamond(260,y,184,156)+line(`M352 ${y+40.48}l-156 68.64M182 ${y+34.32}l184 80.96`)).join('')}</g>
</svg>`;
const engineering=`<section class="frameStudy" data-switch>${intro(2,'Behind<br>the <em>walls.</em>')}
 <div class="drawing">${frame}<small>Fig. 01 &nbsp; / &nbsp; Schematic only</small></div>
 <div>${tabs(['Footings','Columns','Beams'])}<div aria-live="polite"><p>Start at the ground. Site and soil conditions guide the choice of foundations.</p><p hidden>Column positions follow the plan. We check them against doorways, parking and the rooms above.</p><p hidden>Beams connect the columns. We review the resulting spans alongside ceiling heights and service routes.</p></div></div></section>${end(2)}`;
const branch=`<svg class="branch" viewBox="0 0 250 110" aria-hidden="true"><path d="M5 100Q138 64 240 18" fill="none" stroke="currentColor"/>${Array.from({length:8},(_,i)=>`<g transform="translate(${25+26*i} ${94-7*i-i*i*.35})"><path style="animation-delay:-${i*.43}s" d="M0 0 Q-28 -10 -18 -38 Q1 -26 0 0 M0 0 Q19 -9 39 9 Q18 15 0 0"/></g>`).join('')}</svg>`;
const landscape=`<section class="gardenStudy" data-switch>${branch}${intro(3,'A path to<br>the <em>house.</em>')}
 ${tabs(['Approach','Terrace','From above'])}
 ${scenes([[3,'Approach','A line of paving cuts through the grass, drawing the eye towards the house.'],[2,'Terrace','The roof shades the threshold where glass meets the garden.'],[4,'Site','Seen from above, the lawn runs alongside the building, linking the front and back.']])}
 </section>${end(3)}`;
export function practicePages(cover){
 const architecture=cover.replace('<h1>', '<h2>').replace('</h1>', '</h2>').replace('Architecture &amp; interiors','01 / Architecture').replace('Neue<em>haus.</em>','Form <em>&amp;</em><br>space.').replace('An architecture and interior design studio in Bhubaneswar, India.','Explore Court Villa from the first drawing to the finished form.').replace('href="/work/"','href="#residence"').replace('Explore our work','View residence').replace('data-angle="plan"','data-angle="drawing"').replace('>Plan<','>Drawing<');
 return {'/studio':studio,'/expertise':directory,
  '/expertise/architecture':projectGrid+architecture+`<div class="milestone" id="residence">${img(6)}<div><small>Private residence / Odisha</small><h2>The <em>Affluence.</em></h2>${link('/project/affluence/','Visit the residence')}</div></div>`+end(0),
  '/expertise/interiors':room,'/expertise/engineering':engineering,'/expertise/landscape':landscape};
}
const choices=(name,items)=>items.map((item,i)=>`<label><input type="radio" name="${name}" value="${item}" ${!i?'checked':''}><span>${item}</span></label>`).join('');
const select=(name,label,items)=>`<label>${label}<select name="${name}">${items.map(t=>`<option>${t}</option>`).join('')}</select></label>`;
export const contact=`<section class="brief">
 <aside><small>Bhubaneswar &nbsp; / &nbsp; India</small><h1>Let’s <em>talk.</em></h1>
 <a href="mailto:info.neuehaus@gmail.com">info.neuehaus@gmail.com</a><br><a href="tel:+919078072597">+91 90780 72597</a>
 <address>B.C Complex, Cuttack Road, 2nd Lane<br>Bhubaneswar, Odisha 751006, India</address>
 <details class="map"><summary>View studio map</summary><iframe title="Studio address on Google Maps" loading="lazy" data-src="https://maps.google.com/maps?q=B.C+Complex+Cuttack+Road+2nd+Lane+Bhubaneswar+751006&amp;output=embed"></iframe>
 ${link('https://www.google.com/maps/search/?api=1&amp;query=B.C+Complex+Cuttack+Road+Bhubaneswar+751006','Directions')}</details></aside>
 <form id="brief" novalidate>
 <small id="step" aria-live="polite">01 / 04</small><progress max="4" value="1" aria-label="Enquiry progress"></progress>
 <fieldset><legend>What are you planning?</legend>
 <div class="picks">${choices('project',['New home','Renovation','Commercial space','Other'])}</div>
 <label>Which team do you need?<select name="service"><option>Multiple disciplines</option>${[...services,NH.furniture].map(s=>`<option data-service="${s.slug}">${s.title}</option>`).join('')}</select></label></fieldset>
 <fieldset hidden><legend>Where and when?</legend>
 <label>Site location<input name="location" placeholder="City or neighbourhood" maxlength="120"></label>
 ${select('timeline','Preferred start',['Flexible','Within 3 months','3 to 6 months','6 to 12 months','Next year or later'])}
 ${select('budget','Estimated project budget',['To be discussed','Under ₹25 lakh','₹25–50 lakh','₹50 lakh–1 crore','₹1–3 crore','Over ₹3 crore'])}</fieldset>
 <fieldset hidden><legend>Tell us about the project.</legend>
 <label>Project brief<textarea name="brief" rows="4" placeholder="What do you want the space to feel like?" maxlength="1800" required></textarea></label>
 ${select('consultation','How would you like to connect?',['Email','Phone call','Studio visit','Video consultation'])}</fieldset>
 <fieldset hidden><legend>How can we reach you?</legend>
 <label>Name<input name="name" autocomplete="name" required maxlength="100"></label>
 <label>Email<input type="email" name="email" autocomplete="email" required maxlength="160"></label>
 <label id="phoneLabel"><span>Phone (optional)</span><input name="phone" type="tel" autocomplete="tel" maxlength="22"></label></fieldset>
 <div class="briefNav"><button type="button" id="back" hidden>Back</button><button class="link" id="advance">Continue ${icon('arrow')}</button></div>
 <output aria-live="polite"></output>
 <div id="review" hidden><h2>Review your brief</h2><pre></pre><p>Choose an app and send the draft there. For WhatsApp, select the recipient yourself.</p>
 <div><a id="mailDraft">Open email</a><a id="shareDraft" target="_blank" rel="noopener noreferrer">Share via WhatsApp</a><button type="button" id="copyBrief">Copy brief</button></div></div>
 </form></section><section class="practiceProcess" id="questions"><div><small>Before we meet</small><h2>Common <em>questions.</em></h2></div>${sequence(questions)}</section>`;
