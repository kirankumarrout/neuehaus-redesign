// Shared, build-time primitives. No icon library or font service is required.
const strokes={
 arrow:'M4 20 20 4M5 4h15v15',
 next:'M3 12h18m-8-8 8 8-8 8',
 prev:'M21 12H3m8-8-8 8 8 8',
 down:'M12 2v20m-8-8 8 8 8-8',
 close:'M5 5l14 14M5 19 19 5',
 expand:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6'
};
export function icon(name){
 return `<svg class="glyph" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45"><path d="${strokes[name]}"/></svg>`;
}
export const mark=`<svg viewBox="0 0 46 42" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 39V3l23 32V3M8 39V21l13 18M31 3v36m0-18h13M44 3v36"/></svg>`;
export const wordmark=`<a class="wordmark" href="/" aria-label="Neuehaus home">${mark}Neuehaus</a>`;
export const link=(url,title)=>`<a class="link" href="${url}">${title}<span>${icon('arrow')}</span></a>`;
export const heading=(tag,title,copy='')=>`<section class="pageTitle grid"><small>${tag}</small><h1>${title}</h1>${copy?`<p>${copy}</p>`:''}</section>`;
export function navigation(route){
 return Object.entries({'/work':'Work','/studio':'Studio','/expertise':'Expertise'}).map(([slug,text])=>
  `<a href="${slug}/"${route===slug||route.startsWith(slug+'/')?' aria-current="page"':''}>${text}</a>`).join('');
}
export function instrument(){
 const ticks=Array.from({length:72},(_,i)=>`<path transform="rotate(${i*5})" d="M0 -295v${i%9===0?12:4}"/>`).join('');
 return `<svg class="instrument" viewBox="-300 -300 600 600" stroke="currentColor" stroke-width=".65" fill="none" aria-hidden="true"><circle r="282"/><circle r="298" stroke-dasharray="1 5"/>${ticks}</svg>`;
}
