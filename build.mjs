import {mkdir,copyFile,cp,rm,readFile,writeFile} from 'node:fs/promises';
import vm from 'node:vm';
const dist=new URL('./dist/',import.meta.url);
await rm(dist,{recursive:true,force:true});await mkdir(dist,{recursive:true});
for(const name of ['styles.css','app.js','hero.js','building.js','journey.js','data.js','_redirects','_headers'])await copyFile(new URL(name,import.meta.url),new URL(name,dist));
await cp(new URL('./assets/',import.meta.url),new URL('./assets/',dist),{recursive:true});
const read=name=>readFile(new URL(name,import.meta.url),'utf8');
const template=await read('index.html'),app=await read('app.js'),data=await read('data.js');
const context=vm.createContext({document:{querySelector:()=>null},matchMedia:()=>({matches:false})});
vm.runInContext(data+'\n'+app.slice(0,app.indexOf('function menu(open)')),context);
const metadata={"/":["Neuehaus | Architecture & Interior Design in Bhubaneswar","Neuehaus is an architecture, interiors, engineering and landscape design studio in Bhubaneswar, Odisha, India."],"/work":["Architectural Portfolio | Neuehaus","Explore original architectural and interior photographs from Neuehaus, including The Affluence residential project."],"/project/affluence":["The Affluence | Residential Architecture in Odisha | Neuehaus","Explore The Affluence, a two-storey residence in Odisha completed in 2020, through exterior and interior photography."],"/studio":["Architecture Studio in Bhubaneswar | Neuehaus","Meet the Neuehaus design practice and explore its integrated approach to architecture, interiors, engineering and landscape."],"/expertise":["Architecture, Interiors, Engineering & Landscape | Neuehaus","Explore four design disciplines at Neuehaus and discuss your architectural project with the Bhubaneswar studio."],"/contact":["Contact Neuehaus | Architecture Studio in Bhubaneswar","Contact Neuehaus at B.C Complex, Cuttack Road, Bhubaneswar, Odisha, to discuss your architectural project."]};
const origin=new URL(process.env.SITE_URL||'https://neuehaus.in').origin;
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const revision=process.env.COMMIT_REF?.match(/^[0-9a-f]{40}$/i)?.[0]||'neuehaus-sun';
await writeFile(new URL('release.txt',dist),revision+'\n');
const urls=[];
for(const [route,[title,description]] of Object.entries(metadata)){
 const path=route==='/'?'/':route+'/';const url=origin+path;urls.push(url);
 const markup=vm.runInContext('pages['+JSON.stringify(route)+']()',context);
 const html=template.replace('<head>','<head>\n<base href="/">\n<link rel="canonical" href="'+esc(url)+'">\n<meta property="og:url" content="'+esc(url)+'"><meta property="og:image" content="'+esc(origin+'/assets/hero-poster.webp')+'">')
 .replace('<header class="header">',route==='/'?'<header class="header">':'<header class="header inner">')
 .replace(/(src|href)="([a-z]+\.(?:js|css))"/g,(_,attr,file)=>attr+'="'+file+'?v='+revision+'"')
 .replace(/<title>.*?<\/title>/,'<title>'+esc(title)+'</title>')
 .replace(/(<meta name="description" content=")[^"]*"/,'$1'+esc(description)+'"')
 .replace(/(<meta property="og:title" content=")[^"]*"/,'$1'+esc(title)+'"')
 .replace(/(<meta property="og:description" content=")[^"]*"/,'$1'+esc(description)+'"')
 .replace(/<main id="main" tabindex="-1">[\s\S]*?<\/main>/,()=>'<main id="main" tabindex="-1" data-route="'+route+'">'+markup+'</main>')
 .replace(/href="#(main|intro|selected-work)"/g,(_,id)=>'href="'+path+'#'+id+'"')
 .replace(/href="#\/(work|studio|expertise|contact|project\/affluence)?"/g,(_,p)=>'href="/'+(p?p+'/':'')+'"');
 const dir=new URL('.'+path,dist);await mkdir(dir,{recursive:true});await writeFile(new URL('index.html',dir),html);
}
await writeFile(new URL('robots.txt',dist),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
await writeFile(new URL('sitemap.xml',dist),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+esc(url)+'</loc></url>').join('')+'</urlset>');
console.log('Static website and six crawlable pages built in dist/.');
