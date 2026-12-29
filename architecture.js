import {projects,coverFile,projectURL} from './data.js';
import {icon} from './system.js';

export const projectGrid=`
<section class="architectureIndex" aria-labelledby="projectsTitle">
 <a class="indexBack" href="/#architecture">${icon('prev')} Architecture</a>
 <div class="indexIntro">
  <h1 id="projectsTitle">Projects</h1>
  <div class="indexModes" role="group" aria-label="Project layout">
   <button type="button" data-layout="grid" aria-label="Grid view" aria-pressed="true"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M1 1h7v7H1zM12 1h7v7h-7zM1 12h7v7H1zM12 12h7v7h-7z"/></svg></button>
   <button type="button" data-layout="list" aria-label="List view" aria-pressed="false"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M0 2h20v2H0zM0 9h20v2H0zM0 16h20v2H0z"/></svg></button>
  </div>
 </div>
 <div class="projectGrid" data-layout="grid">
 ${projects.map(p=>`<article>
  <a class="projectCover" href="${projectURL(p)}" data-project="${p.slug}" aria-haspopup="dialog">
   <div class="projectImage"><img src="/assets/${coverFile(p)}.webp" alt="${p.views[0]}" data-size="cover"></div>
   <div class="projectName"><h2>${p.name}</h2><span>${p.views.length} images</span></div>${icon('arrow')}
  </a>
  <template>${p.views.map((alt,i)=>`<button type="button" aria-label="View image ${i+1}"><img src="/assets/${p.slug}-${i+1}.webp" alt="${alt}" data-size="thumb"></button>`).join('')}</template>
 </article>`).join('')}
 </div>
</section>`;
