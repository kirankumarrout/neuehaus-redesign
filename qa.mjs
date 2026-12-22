import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
const routes=['','work/','project/affluence/','studio/','expertise/','contact/'];
const titles=new Set();
for(const route of routes){
 const html=await readFile(new URL('./dist/'+route+'index.html',import.meta.url),'utf8');
 const title=html.match(/<title>(.*?)<\/title>/)?.[1];
 assert(title&&!titles.has(title),'Missing or duplicate title: '+route);titles.add(title);
 assert(/<main[^>]*>[\s\S]*?<h1\b/.test(html),'Missing heading: '+route);
 assert(html.includes('rel="canonical"'),'Missing canonical: '+route);
 const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,'Duplicate IDs: '+route);
 for(const match of html.matchAll(/(?:src|poster|href)="(?:\/)?(assets\/[^"#?]+)"/g))await access(new URL('./dist/'+match[1],import.meta.url));
 const schema=html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);assert(schema);JSON.parse(schema[1]);
}
const sitemap=await readFile(new URL('./dist/sitemap.xml',import.meta.url),'utf8');assert.equal([...sitemap.matchAll(/<loc>/g)].length,routes.length);
await access(new URL('./dist/robots.txt',import.meta.url));
console.log('Six static pages, unique titles and IDs, local assets, schema and sitemap checked.');
