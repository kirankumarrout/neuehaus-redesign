import assert from 'node:assert/strict';
import {readFile,access,readdir} from 'node:fs/promises';
import {pages} from './pages.js';
import {projects,architecturePath,projectURL,coverFile} from './data.js';
const dist=new URL('./dist/',import.meta.url);
const read=name=>readFile(new URL(name,dist),'utf8');
const version=(await read('release.txt')).trim();
const titles=new Set();
const sitemap=await read('sitemap.xml');
const root=new URL(process.env.SITE_URL||'https://neuehaus.in').origin;
assert.equal(Object.keys(pages).length,10);
for(const route in pages){
 const html=await read('.'+route+'/index.html');
 assert(!html.includes('{{'));
 const title=html.match(/<title>(.*?)<\/title>/)?.[1];
 assert(title&&!titles.has(title));titles.add(title);
 assert.equal((html.match(/<h1\b[^>]*>/g)||[]).length,1);
 assert(html.includes('rel="canonical"'));
 const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
 if(route==='/'){
  for(const id of ['topbar','navigation','searchBody','backTop','lightbox','find'])assert(ids.includes(id));
  assert(html.includes('data-open="menu"')&&html.includes('data-open="search"'));
 }else{
  assert(html.includes('class="return" href="#top"'));
  assert(html.includes('class="maquette"')&&html.includes('aria-label="Rotate bronze sculpture"'));
  assert(html.includes('class="signature"'));
  for(const id of ["open","navigation"])assert(ids.includes(id));
 }
 const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
 const url=root+(route==='/'?'/':route+'/');
 assert(html.includes('rel="canonical" href="'+url+'"')&&sitemap.includes('<loc>'+url+'</loc>'));
 const [studio,page]=schema['@graph'];
 assert.equal(page.url,url);
 assert.equal(studio['@id'],page.publisher['@id']);
 if(route.startsWith('/expertise/'))assert.equal(page.mainEntity['@type'],'Service');
 if(route==='/contact')for(const q of schema['@graph'][2].mainEntity){
  assert(html.includes(q.name)&&html.includes(q.acceptedAnswer.text));
 }
 for(const [,file,attrs] of html.matchAll(/<img src="(\/assets\/[^"]+)"([^>]*)>/g)){
  if(attrs.includes('alt=""'))continue;
  assert(/width="\d+" height="\d+"/.test(attrs)&&attrs.includes('alt="'));
  assert(sitemap.includes('<image:loc>'+root+file+'</image:loc>'));
  for(const [,asset] of attrs.matchAll(/(\/assets\/[\w./-]+) \d+w/g))await access(new URL('.'+asset,dist));
 }
 for(const [,ref] of html.matchAll(/(?:src|href)="([/#][^"]*)"/g)){
  if(ref.startsWith('#'))assert(ids.includes(ref.slice(1)));
  else{
   const [path,fragment]=ref.split('?')[0].split('#');
   await access(new URL('.'+path+(path.endsWith('/')?'index.html':''),dist));
   if(fragment)assert((await read('.'+path+'index.html')).includes('id="'+fragment+'"'),ref);
  }
 }
 for(const asset of route==='/'?['studio.js','studio.css']:['app.js','styles.css'])assert(html.includes('/'+asset+'?v='+version));
 if(route==='/'){
  assert(ids.includes('model'));
  const sections=['film','villa','studio','work','presence','architecture','services','journal','contact'];
  let last=-1;
  for(const section of sections){
   assert(ids.indexOf(section)>last,'Missing or out-of-order section '+section);
   last=ids.indexOf(section);
  }
  assert.equal(html.match(/<video /g).length,3);
  assert.equal(html.match(/data-film="/g).length,3);
  assert(html.includes('poster="/assets/post.webp"'));
  assert(html.includes('data-page="projects"')&&html.includes('data-page="enquiry"'));
  const feature=html.split('<section id="architecture"')[1].split('</section>')[0];
  assert(feature.includes('href="'+architecturePath+'"'));
  assert(feature.includes('/assets/'+coverFile(projects[0])+'.webp'));
  const homeJS=await read('studio.js');
  for(const name of ['affluence','garden','room']){
   const file='assets/films/'+name+'.mp4';
   const data=await readFile(new URL(file,dist));
   assert.equal(data.toString('ascii',4,8),'ftyp',file);
   assert(data.byteLength<4*1024*1024&&homeJS.includes('/'+file));
  }
  assert(!html.includes('data:video')&&!html.includes('data:image'));
  assert(homeJS.includes("import('./building.js'"));
  for(const [field,choices] of Object.entries({
   Light:['Morning','Afternoon','Golden hour','Twilight','Night'],
   Facade:['Travertine','Marble','Concrete'],Screen:['Oak','Walnut','Brass','Glass']
  })){
   const start=html.indexOf('data-finish="'+field+'"');
   assert(start>=0);
   const select=html.slice(start,html.indexOf('</select>',start));
   for(const choice of choices)assert(select.includes('>'+choice+'</option>'));
  }
  assert(ids.includes('explorer')&&html.includes('data-tour')&&html.includes('data-reset'));
  assert(html.includes("Court Villa"));
  for(const angle of ['orbit','plan','layers','frame','drawing','cut','inside'])assert(html.includes('data-angle="'+angle+'"'));
 }
 if(route==='/contact'){
  assert.equal(html.match(/<fieldset/g).length,4);
  for(const field of ['service','timeline','budget','consultation','brief','name','email'])assert(html.includes('name="'+field+'"'));
  for(const id of ['mailDraft','shareDraft','copyBrief'])assert(ids.includes(id));
 }
 if(route==='/expertise')for(const name of ['architecture','interiors','engineering','landscape'])assert(html.includes('href="/expertise/'+name+'/"'));
 if(route==='/expertise/architecture'){
  assert(ids.includes('model')&&html.includes('data-angle="drawing"'));
  assert(html.includes('<h1 id="projectsTitle">Projects</h1>'));
  assert.equal(html.match(/class="projectCover"/g)?.length,projects.length);
  assert.equal(new Set(projects.map(p=>p.slug)).size,5);
  assert.equal(projects.reduce((count,p)=>count+p.views.length,0),18);
  for(const project of projects){
   const entry=html.split('href="'+projectURL(project)+'"')[1].split('</article>')[0];
   const [card,album]=entry.split('<template>');
   assert(card.includes('<h2>'+project.name+'</h2>'));
   assert.equal(card.match(/<img /g)?.length,1);
   assert(card.includes('/assets/'+coverFile(project)+'.webp'));
   assert.equal(album.match(/<img /g)?.length,project.views.length);
   project.views.forEach((alt,i)=>assert(album.includes('src="/assets/'+project.slug+'-'+(i+1)+'.webp"')&&album.includes('alt="'+alt+'"')));
  }
 }
 if(route==='/expertise/interiors')assert(ids.includes('rearrange'));
 if(route==='/work'){
  assert.equal(new Set([...html.matchAll(/data-photo="(\d+)"/g)].map(m=>m[1])).size,10);
  for(const mode of ['Editorial','Cinematic','Spatial','Index'])assert(html.includes('<button data-mode="'+mode+'"'));
  assert(html.includes('data-filter="Saved"')&&ids.includes('save'));
 }
 if(route==='/project/affluence'){
  for(const chapter of ['approach','rooms','palette'])assert(ids.includes(chapter));
  assert(html.includes('/contact/?project=affluence'));
 }
}
for(const [,font] of (await read('styles.css')).matchAll(/url\(\/(assets\/fonts\/[^)]+)\)/g))await access(new URL(font,dist));
for(const asset of ['building.js','software.js','assets/three.module.min.js','assets/three.core.min.js'])await access(new URL(asset,dist));
assert(!(await readdir(new URL('assets/',dist))).some(n=>n.endsWith('.mp4')));
assert.equal((await read('sitemap.xml')).match(/<loc>/g).length,10);
console.log('Ten pages, internal links, three films, model controls, portfolio, schema and sitemap passed.');
// Raw file sizes, before any CDN compression. Keep these budgets explicit.
const budgets={shell:96,fonts:140,renderer:800,poster:110};
const bytes=async name=>(await readFile(new URL(name,dist))).byteLength;
const sum=async files=>(await Promise.all(files.map(bytes))).reduce((a,b)=>a+b,0);
const totals={
 shell:await sum(['index.html','studio.js','studio.css','data.js']),
 fonts:await sum((await readdir(new URL('assets/fonts/',dist))).filter(n=>n.endsWith('.woff2')).map(n=>'assets/fonts/'+n)),
 renderer:await sum(['building.js','software.js','assets/three.module.min.js','assets/three.core.min.js']),
 poster:Math.max(await bytes('assets/court.webp'),await bytes('assets/post.webp'))
};
for(const [group,size] of Object.entries(totals)){
 assert(size<=budgets[group]*1024,group+' exceeds '+budgets[group]+' KiB');
 console.log(group,Math.ceil(size/1024)+' / '+budgets[group]+' KiB');
}
