import {discovery,dimensions,responsive} from './discovery.js';
import {serviceMeta} from './practice.js';
import {icon,mark,wordmark,navigation} from './system.js';
import {readdir,readFile,writeFile,copyFile,cp,mkdir,rm} from 'node:fs/promises';
import {pages} from './pages.js';
const dist=new URL('./dist/',import.meta.url);
await rm(dist,{recursive:true,force:true});
await mkdir(dist);
for(const file of ['styles.css','app.js','capability.js','building.js','software.js','studio.css','studio.js','data.js','_headers','_redirects']){
 await copyFile(new URL(file,import.meta.url),new URL(file,dist));
}
await cp(new URL('./assets/',import.meta.url),new URL('./assets/',dist),{recursive:true});
const template=await readFile(new URL('./index.html',import.meta.url),'utf8');
// The homepage is the film-led studio experience. Keep the separate long-form
// pages and their published URLs, metadata and enquiry tools intact.
const studioTemplate=template.split('<body')[0]
 .replace('#101110','#1b1b1b')
 .replace(/<link rel="preload" href="[^"]*bodoni[^"]*".*?>/,'<link rel="preload" as="image" href="/assets/post.webp">')
 .replace('/styles.css?', '/studio.css?').replace('/app.js?', '/studio.js?')
 + '<body class="returning">{{content}}</body></html>';
const metadata={"/":["Neuehaus | Architecture & Interior Design in Bhubaneswar","Neuehaus is a Bhubaneswar studio working across architecture, interiors, engineering and structures, urban and landscapes, and furniture and product design."],"/work":["Architectural Portfolio | Neuehaus","Explore original architectural and interior photographs from Neuehaus, including The Affluence residential project."],"/project/affluence":["The Affluence | Residential Architecture in Odisha | Neuehaus","Explore The Affluence, a two-storey residence in Odisha completed in 2020, through exterior and interior photography."],"/studio":["Architecture Studio in Bhubaneswar | Neuehaus","Meet the Neuehaus design practice and explore its integrated approach to architecture, interiors, engineering and landscape."],"/expertise":["Design Services | Neuehaus","Explore Interiors, Engineering and Structures, Furniture and Product Design, and Urban and Landscapes at Neuehaus in Bhubaneswar."],"/contact":["Contact Neuehaus | Architecture Studio in Bhubaneswar","Contact Neuehaus at B.C Complex, Cuttack Road, Bhubaneswar, Odisha, to discuss your architectural project."]};
Object.assign(metadata,serviceMeta);
metadata['/expertise/architecture']=['Architecture Projects | Neuehaus','Explore The Luxe Den, Jagamara, Ambika Palace in Jajpur, BDRES and Patrapada in five architectural galleries by Neuehaus.'];
const origin=new URL(process.env.SITE_URL||'https://neuehaus.in').origin;
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');

const revision=(process.env.COMMIT_REF||process.env.VERCEL_GIT_COMMIT_SHA)?.match(/^[0-9a-f]{40}$/i)?.[0]||'atelier';
await writeFile(new URL('assets/favicon.svg',dist),mark.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" color="#BDA27B" '));
const sizes=new Map();
for(const file of await readdir(new URL('assets/',dist))){
 if(file.endsWith('.webp'))sizes.set(file,dimensions(await readFile(new URL('assets/'+file,dist))));
}
const urls=[];
for(const [route,content] of Object.entries(pages)){
 const path=route==='/'?'/':route+'/';
 const url=origin+path;
 const images=[...new Set([...content.matchAll(/<img src="(\/assets\/[^"]+)"/g)].map(m=>origin+m[1]))];
 urls.push({url,images});
 const nav=navigation(route);
 const [title,description]=metadata[route];
 const {schema,social,caption}=discovery(route,origin,url,title,description);
 const values={schema,social:esc(social),caption:esc(caption),mark,wordmark,arrow:icon('arrow'),prev:icon('prev'),next:icon('next'),close:icon('close'),page:route==='/expertise/architecture'?'inside architecture':'inside',title:esc(title),description:esc(description),url:esc(url),origin:esc(origin),nav,content:responsive(content,sizes),revision,year:new Date().getFullYear()};
 const html=(route==='/'?studioTemplate:template).replace(/{{(\w+)}}/g,(_,key)=>values[key]);
 const dir=new URL('.'+path,dist);
 await mkdir(dir,{recursive:true});
 await writeFile(new URL('index.html',dir),html);
}
await writeFile(new URL('release.txt',dist),revision+'\n');
await writeFile(new URL('robots.txt',dist),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
await writeFile(new URL('sitemap.xml',dist),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'+urls.map(({url,images})=>'<url><loc>'+esc(url)+'</loc>'+images.map(src=>'<image:image><image:loc>'+esc(src)+'</image:loc></image:image>').join('')+'</url>').join('')+'</urlset>');
console.log('Static website and ten crawlable pages built in dist/.');
