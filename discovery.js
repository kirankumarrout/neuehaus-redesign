import {NH,projects,coverFile} from './data.js';

export const questions=[
 ['Where is the Neuehaus studio?','The studio is at B.C Complex, Cuttack Road, 2nd Lane, Bhubaneswar, Odisha 751006, India. Contact the team before visiting.'],
 ['Which services can I request?',`You can request Architecture, Interiors, ${NH.services[2].title}, ${NH.services[3].title} or ${NH.furniture.title}. Choose multiple disciplines if your project combines services.`],
 ['What should I include in my project brief?','Describe the space, the site location and your preferred start date. You can leave the budget open for discussion.'],
 ['How do I arrange a consultation?','Choose a phone call, studio visit or video consultation in the enquiry form. Review the draft, then send it to info.neuehaus@gmail.com. The studio will need to confirm a time.']
];
const labels={'/':'Home','/work':'Work','/project/affluence':'The Affluence','/studio':'Studio','/expertise':'Expertise','/expertise/architecture':'Architecture','/contact':'Contact'};
const covers={'/':'af1','/work':'5-1','/studio':'7-2','/expertise':'5-1','/expertise/interiors':'int-1a','/expertise/engineering':'6-1','/expertise/landscape':'13','/contact':'7-2'};
export function discovery(route,origin,url,title,description){
 const name=labels[route]||title.split(' in Bhubaneswar')[0];
 const image=route==='/expertise/architecture'?{file:coverFile(projects[0]),caption:projects[0].name+' at dusk'}:NH.gallery.find(item=>item.file===(covers[route]||'af1'));
 const social=origin+'/assets/'+image.file+'.webp';
 const office={'@id':origin+'/#studio'};
 const studio={...office,'@type':'ProfessionalService',name:'Neuehaus',url:origin+'/',image:origin+'/assets/af1.webp',
  telephone:'+919078072597',email:'info.neuehaus@gmail.com',address:{'@type':'PostalAddress',streetAddress:'B.C Complex, Cuttack Road, 2nd Lane',addressLocality:'Bhubaneswar',addressRegion:'Odisha',postalCode:'751006',addressCountry:'IN'}};
 const page={'@type':route==='/contact'?'ContactPage':route==='/work'?'CollectionPage':route==='/studio'?'AboutPage':'WebPage',
  '@id':url+'#page',url,name:title,description,inLanguage:'en-IN',publisher:office,primaryImageOfPage:{'@type':'ImageObject',contentUrl:social,caption:image.caption}};
 const graph=[studio,page];
 if(route!=='/'){
  const parent=route.startsWith('/expertise/')?'/expertise':route.startsWith('/project/')?'/work':null;
  const trail=[['Home',origin+'/']];
  if(parent)trail.push([labels[parent],origin+parent+'/']);
  trail.push([name,url]);
  page.breadcrumb={'@type':'BreadcrumbList',itemListElement:trail.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))};
 }
 if(route.startsWith('/expertise/'))page.mainEntity={'@type':'Service',name,serviceType:name,description,provider:office,url};
 if(route==='/project/affluence')page.mainEntity={'@type':'CreativeWork',name,creator:office,image:social,dateCreated:'2020',description};
 if(route==='/contact')graph.push({'@type':'FAQPage','@id':url+'#questions',mainEntity:questions.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))});
 return {social,caption:image.caption,schema:JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')};
}

// Width and height are read from the existing WebP files at build time.
export function dimensions(bytes){
 const chunk=bytes.toString('ascii',12,16);
 if(chunk==='VP8X')return [bytes.readUIntLE(24,3)+1,bytes.readUIntLE(27,3)+1];
 if(chunk==='VP8 ')return [bytes.readUInt16LE(26)&16383,bytes.readUInt16LE(28)&16383];
 if(chunk==='VP8L'){const size=bytes.readUInt32LE(21);return [(size&16383)+1,((size>>>14)&16383)+1]}
 throw Error('Unsupported image format');
}
export function responsive(content,sizes){
 let first=true;
 return content.replace(/<img src="\/assets\/([\w-]+\.webp)"([^>]*)>/g,(_,file,attrs)=>{
  const [w,h]=sizes.get(file);
  const thumb=attrs.includes('data-size="thumb"');
  const eager=!thumb&&(first||attrs.includes('fetchpriority'));
  first=false;
  const size=thumb?'80px':attrs.includes('data-size="cover"')?'(max-width:760px) 46vw, 30vw':file==='court.webp'?'(max-width: 760px) 100vw, 64vw':'(max-width: 760px) 100vw, 90vw';
  return `<img src="/assets/${file}" width="${w}" height="${h}" decoding="async" srcset="/assets/small/${file} 640w, /assets/${file} ${w}w" sizes="${size}"${attrs.replace(/ (loading|fetchpriority)="[^"]*"/g,'')} ${eager?'fetchpriority="high"':'loading="lazy"'}>`;
 });
}
