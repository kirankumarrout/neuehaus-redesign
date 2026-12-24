import {serviceMeta} from './practice.js';
import {icon,mark,wordmark,navigation} from './system.js';
import {readFile,writeFile,copyFile,cp,mkdir,rm} from 'node:fs/promises';
import {pages} from './pages.js';
const dist=new URL('./dist/',import.meta.url);
await rm(dist,{recursive:true,force:true});
await mkdir(dist);
for(const file of ['styles.css','app.js','building.js','_headers','_redirects']){
 await copyFile(new URL(file,import.meta.url),new URL(file,dist));
}
await cp(new URL('./assets/',import.meta.url),new URL('./assets/',dist),{recursive:true});
const template=await readFile(new URL('./index.html',import.meta.url),'utf8');
const metadata={"/":["Neuehaus | Architecture & Interior Design in Bhubaneswar","Neuehaus is an architecture, interiors, engineering and landscape design studio in Bhubaneswar, Odisha, India."],"/work":["Architectural Portfolio | Neuehaus","Explore original architectural and interior photographs from Neuehaus, including The Affluence residential project."],"/project/affluence":["The Affluence | Residential Architecture in Odisha | Neuehaus","Explore The Affluence, a two-storey residence in Odisha completed in 2020, through exterior and interior photography."],"/studio":["Architecture Studio in Bhubaneswar | Neuehaus","Meet the Neuehaus design practice and explore its integrated approach to architecture, interiors, engineering and landscape."],"/expertise":["Architecture, Interiors, Engineering & Landscape | Neuehaus","Explore four design disciplines at Neuehaus and discuss your architectural project with the Bhubaneswar studio."],"/contact":["Contact Neuehaus | Architecture Studio in Bhubaneswar","Contact Neuehaus at B.C Complex, Cuttack Road, Bhubaneswar, Odisha, to discuss your architectural project."]};
Object.assign(metadata,serviceMeta);
const origin=new URL(process.env.SITE_URL||'https://neuehaus.in').origin;
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');

const revision=process.env.COMMIT_REF?.match(/^[0-9a-f]{40}$/i)?.[0]||'atelier';
await writeFile(new URL('assets/favicon.svg',dist),mark.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" color="#BDA27B" '));
const urls=[];
for(const [route,content] of Object.entries(pages)){
 const path=route==='/'?'/':route+'/';
 const url=origin+path;
 urls.push(url);
 const nav=navigation(route);
 const [title,description]=metadata[route];
 const values={mark,wordmark,arrow:icon('arrow'),prev:icon('prev'),next:icon('next'),close:icon('close'),page:route==='/'||route==='/expertise/architecture'?'home':'inside',title:esc(title),description:esc(description),url:esc(url),origin:esc(origin),nav,content,revision,year:new Date().getFullYear()};
 const html=template.replace(/{{(\w+)}}/g,(_,key)=>values[key]);
 const dir=new URL('.'+path,dist);
 await mkdir(dir,{recursive:true});
 await writeFile(new URL('index.html',dir),html);
}
await writeFile(new URL('release.txt',dist),revision+'\n');
await writeFile(new URL('robots.txt',dist),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
await writeFile(new URL('sitemap.xml',dist),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+esc(url)+'</loc></url>').join('')+'</urlset>');
console.log('Static website and ten crawlable pages built in dist/.');
