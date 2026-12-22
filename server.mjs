import http from 'node:http';
import {createReadStream} from "node:fs";
import {stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('./dist',import.meta.url));
const types={'.woff2':'font/woff2','.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.svg':'image/svg+xml','.mp4':'video/mp4','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8'};
const port=Number(process.env.PORT||3000);
http.createServer(async(req,res)=>{
 try{
  const route=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  let file=path.resolve(root,'.'+route);
  if(file!==root&&!file.startsWith(root+path.sep))throw new Error('Invalid path');
  if((await stat(file)).isDirectory())file=path.join(file,'index.html');
  const info=await stat(file);
  if(!info.isFile())throw new Error('Missing file');
  const headers={'Content-Type':types[path.extname(file)]||'application/octet-stream','Accept-Ranges':'bytes'};
  // Browsers request byte ranges when seeking through the scroll film.
  const range=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range||'');
  let start=0,end=info.size-1;
  if(range){
   if(range[1])start=Number(range[1]);
   else start=Math.max(0,info.size-Number(range[2]));
   if(range[1]&&range[2])end=Math.min(end,Number(range[2]));
   if(start>end){res.writeHead(416,{'Content-Range':`bytes */${info.size}`});return res.end()}
   headers['Content-Range']=`bytes ${start}-${end}/${info.size}`;
  }
  res.writeHead(range?206:200,{...headers,'Content-Length':end-start+1});
  if(req.method==='HEAD'||!info.size)return res.end();
  createReadStream(file,{start,end}).on('error',()=>res.destroy()).pipe(res);
 }catch{res.writeHead(404);res.end('Not found')}
}).listen(port,'127.0.0.1',()=>console.log(`Neuehaus: http://localhost:${port}`));
