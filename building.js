// Court Villa — a terraced house overlooking a reflecting pool.
import * as T from './assets/three.module.min.js';

export function villa(host, reduced) {
 const compact=matchMedia('(max-width:760px)').matches;
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,compact?1.4:1.65));
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate=false;
 const scene=new T.Scene(), camera=new T.OrthographicCamera(-6,6,6,-6,.1,100);
 const group=new T.Group();
 scene.add(group);
 let seed=91;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 // Generate repeatable material maps locally, without extra network requests.
 function surface(type){
  const c=document.createElement('canvas');c.width=c.height=256;
  const ctx=c.getContext('2d'),pixels=ctx.createImageData(256,256);
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){
   const i=4*(y*256+x),s=y+.9*Math.sin(x*.07+y*.22);
   const v=type==='water'?154+60*Math.sin(s*1.4+Math.sin(x*.22))+32*rand():
    type==='oak'?192+22*Math.sin(s*2)+36*rand():201+12*Math.sin(s*.7)+42*rand();
   pixels.data.set([v,v,v,255],i);
  }
  ctx.putImageData(pixels,0,0);
  const tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;
  return tex;
 }
 const stone=surface('stone'),grain=surface('oak'),waves=surface('water');
 const mat=(color,opts={})=>new T.MeshStandardMaterial({color,roughness:.72,...opts});
 const shell=mat(0xede2cc,{map:stone,bumpMap:stone,bumpScale:.035}),
  steel=mat(0x292822,{metalness:.4}),oak=mat(0xac6e40,{map:grain}),
  gold=mat(0xffcf88,{emissive:0xffa549,emissiveIntensity:1.5}),
  wall=mat(0xb18259,{emissive:0xff9635,emissiveIntensity:.22}),
  fabric=mat(0xf6e6c9),base=mat(0x504b40,{map:stone}),
  glass=mat(0x537a82,{transparent:true,opacity:.42,depthWrite:false,roughness:.09,metalness:.48}),
  pool=mat(0x419797,{map:waves,bumpMap:waves,bumpScale:.04,roughness:.16,metalness:.28});
 const env=document.createElement('canvas');env.width=512;env.height=256;
 const ctx=env.getContext('2d'),skyline=ctx.createLinearGradient(0,0,0,256);
 for(const [stop,color] of [[0,'#6786a0'],[.49,'#fff9ee'],[.52,'#595c45'],[1,'#a59788']])skyline.addColorStop(stop,color);
 ctx.fillStyle=skyline;ctx.fillRect(0,0,512,256);
 for(let x=0;x<512;x+=3){
  ctx.fillStyle='#404837';ctx.fillRect(x,127-rand()*12,3,16);
 }
 scene.environment=new T.CanvasTexture(env);
 scene.environment.mapping=T.EquirectangularReflectionMapping;
 scene.environment.colorSpace=T.SRGBColorSpace;
 scene.environmentIntensity=.56;
 const key=new T.DirectionalLight(0xfff1d9,2.85);
 key.position.set(-9,10,7);
 key.castShadow=true;
 key.shadow.mapSize.setScalar(compact?1024:2048);
 Object.assign(key.shadow.camera,{left:-8,right:8,bottom:-8,top:8,near:.1,far:40});
 key.shadow.normalBias=.014;
 const back=new T.DirectionalLight(0x97caff,1.05);
 back.position.set(4,5,-8);
 const sky=new T.HemisphereLight(0xc8dfff,0x927b68,1.15);
 scene.add(key,back,sky);
 const boxGeo=new T.BoxGeometry(),dummy=new T.Object3D();
 // Instance repeated mullions, fins, stairs and shading slats by material.
 function builder(parent){
  const bins=new Map();
  function block(m,x,y,z,w,h,d,angle=0){
   dummy.position.set(x,y,z);dummy.rotation.set(0,angle,0);
   dummy.scale.set(w,h,d);dummy.updateMatrix();
   if(!bins.has(m))bins.set(m,[]);
   bins.get(m).push(dummy.matrix.clone());
  }
  function finish(){
   for(const [material,matrices] of bins){
    const mesh=new T.InstancedMesh(boxGeo,material,matrices.length);
    matrices.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix));
    mesh.receiveShadow=true;mesh.castShadow=material!==gold&&material!==glass;
    parent.add(mesh);
   }
  }
  return {block,finish};
 }
 const levels=Array.from({length:3},()=>{const part=new T.Group();group.add(part);return part});
 // Site, infinity edge and entry stair.
 const site=builder(levels[0]),add=site.block;
 add(base,0,-.38,0,9.9,.48,7.5);
 add(shell,0,-.12,0,10.1,.22,7.7);
 add(pool,1.15,.017,2.76,6.82,.08,2.22);
 add(pool,1.15,-.23,3.87,6.82,.52,.025);
 for(let j=0;j<4;j++)add(shell,-3.48,-.08-j*.13,3.97+j*.24,1.85,.14,.26);
 for(let j=0;j<12;j++)add(oak,-3.49,.006,1.65+j*.18,1.96,.028,.17);
 // Open treads hung from the slab.
 for(let j=0;j<14;j++){
  const z=1.34-j*.24,h=.13+j*.145;
  add(oak,-3.36,h,z,1.15,.073,.25);
  add(steel,-2.81,1.07+h/2,z,.014,2.14-h,.014);
 }
 site.finish();
 // Clusters of leaves on a branching frame, instanced in one draw call.
 const crowns=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),mat(0xffffff,{flatShading:true}),500);
 let count=0;
 function foliage(x,y,z,r){
  dummy.position.set(x,y,z);dummy.rotation.set(rand(),rand(),rand());
  dummy.scale.set(r,r*.78,r);dummy.updateMatrix();
  crowns.setMatrixAt(count,dummy.matrix);
  crowns.setColorAt(count++,new T.Color().setHSL(.19+rand()*.045,.24,.20+rand()*.17));
 }
 const trees=builder(levels[0]);
 for(const [x,z,h] of [[-4.52,-2.8,3.6],[4.48,-2.95,3],[-4.68,1.7,2.22],[4.6,.72,1.46]]){
  trees.block(base,x,h*.42,z,.09,h*.84,.09);
  for(let j=0;j<56;j++){
   const a=rand()*6.283,r=rand()*.23*h;
   foliage(x+Math.cos(a)*r,h*(.74+rand()*.29)-r*.4,z+Math.sin(a)*r,h*(.05+rand()*.083));
  }
 }
 for(let i=0;i<100;i++)foliage(i%2?4.87:-4.87,.115,-3.65+rand()*7.25,.13+rand()*.18);
 crowns.count=count;crowns.castShadow=crowns.receiveShadow=true;
 levels[0].add(crowns);trees.finish();
 for(let i=0;i<2;i++){
  const {block:b,finish}=builder(levels[i]);
  const x=i?-.67:.69,z=i?.44:1.17,w=6.14;
  b(oak,x,.106,-.69,w-.12,.035,3.35);
  b(base,x+.55,.132,-.71,3.55,.014,1.99);
  b(steel,x+2.91,1,z-.08,.115,2,.115);
  b(steel,x+2.91,1,-2.22,.115,2,.115);
  for(let j=0;j<7;j++)b(oak,x-2.9+j*.97,1.96,z+.33,.026,.064,.65);
  for(let j=0;j<6;j++)b(shell,x+2.18,.31+j*.28,-2.17,1.23,.033,.25);
  if(i)b(shell,-.07,0,-.51,8.88,.19,5.04);
  b(shell,x,1,-2.4,w,2,.2);
  b(wall,x,1,-2.28,w-.3,1.85,.08);
  b(shell,x-w/2,1,(z-2.4)/2,.22,2,z+2.4);
  b(glass,x,1,z,w,2,.03);
  b(glass,x+w/2,1,(z-2.4)/2,.03,2,z+2.4);
  for(let j=0;j<=7;j++)b(steel,x-w/2+j*w/7,1,z,.04,2,.065);
  for(let j=1;j<5;j++)b(steel,x+w/2,1,z-(z+2.4)*j/5,.06,2,.04);
  const soffit=builder(levels[i+1]);
  soffit.block(oak,x,-.13,-.51,i?8:7.45,.09,4.88);
  soffit.finish();
  b(gold,x,1.93,z-.3,w-.35,.025,.04);
  // Timber brise-soleil and limestone return.
  for(let j=0;j<19;j++)b(oak,x-3+j*.107,1,z+.17,.051,2,.23,-.32);
  b(shell,x-3.21,1,z+.24,.42,2.05,1.08);
  for(let j=0;j<6;j++)b(base,x-3.21,.24+j*.315,z+.785,.42,.008,.01);
  // Upholstered seating, stone tables and pendant lights.
  b(oak,x+.38,.21,-1.18,2.75,.22,1.04);
  for(let j=0;j<3;j++){
   b(fabric,x-.51+j*.89,.4,-1.18,.87,.19,.91);
   b(fabric,x-.51+j*.89,.58,-1.58,.87,.51,.17);
  }
  b(steel,x+.45,.18,-.18,1,.3,.45);
  b(shell,x+.45,.33,-.18,1.48,.07,.62);
  for(const px of [x-.4,x+1.2]){
   b(steel,px,1.72,-.6,.02,.6,.02);
   b(gold,px,1.41,-.6,.28,.14,.28);
  }
  if(i){
   for(const pos of [2.97,3.72]){
    b(steel,pos,.25,-.59,.62,.14,1.73);
    b(fabric,pos,.37,-.59,.59,.135,1.71);
    b(fabric,pos,.48,-1.2,.55,.11,.35);
   }
   b(glass,.3,.46,1.88,7.99,.78,.033);
   b(steel,.3,.86,1.88,7.99,.026,.034);
   b(glass,4.29,.46,-.51,.03,.78,4.81);
   b(steel,4.29,.86,-.51,.032,.026,4.81);
   for(let j=0;j<15;j++)b(oak,3.36,.109,-2.38+j*.28,1.7,.035,.265);
  }
  finish();
 }
 const roof=builder(levels[2]);
 roof.block(shell,-.61,0,-.57,8.32,.24,5.12);
 roof.block(base,-.61,.127,-.57,7.99,.03,4.8);
 // Raised skylight and roof battens.
 roof.block(steel,-.95,.21,-.88,4.44,.16,2.66);
 const skylight=mat(0x526971,{metalness:.58,roughness:.16});
 for(let i=0;i<7;i++)roof.block(skylight,-2.81+i*.62,.304,-.88,.593,.045,2.55);
 for(let j=0;j<17;j++)roof.block(oak,2.57,.18,-2.62+j*.25,1.39,.105,.112);
 roof.finish();
 let progress=0,turn=0,tilt=.34,zoom=1,target=0,frame=0,seen=false,drag,mode='orbit';
 let currentTilt=.34,currentTurn=reduced?0:-.34,currentZoom=1,previous=0;
 function resize(){
  const aspect=host.clientWidth/Math.max(host.clientHeight,1);
  const h=Math.max(4.82,6.84/aspect);
  camera.left=-h*aspect;camera.right=h*aspect;camera.top=h;camera.bottom=-h;
  renderer.setSize(host.clientWidth,host.clientHeight,false);draw();
 }
 function draw(){
  const p=progress;
  levels.forEach((level,i)=>level.position.y=i*(2.12+p*1.6));
  const elevation=Math.min(1.569,currentTilt+p*.24),azimuth=.52+currentTurn+p*.31;
  const focus=1.82+p*1.6;
  camera.position.set(22*Math.sin(azimuth)*Math.cos(elevation),focus+22*Math.sin(elevation),22*Math.cos(azimuth)*Math.cos(elevation));
  camera.lookAt(0,focus,0);camera.zoom=currentZoom/(1+.48*p);camera.updateProjectionMatrix();
  renderer.render(scene,camera);
 }
 function tick(time){
  frame=0;
  if(!seen||document.hidden)return;
  const elapsed=Math.min(54,Math.max(1,time-previous));
  previous=time;
  const rate=reduced||drag?1:1-Math.exp(-elapsed/120);
  const ease=(a,b)=>Math.abs(a-b)<.0008?b:a+(b-a)*rate;
  const last=progress;
  progress=ease(progress,target);
  currentTilt=ease(currentTilt,tilt);
  currentTurn=ease(currentTurn,turn);
  currentZoom=ease(currentZoom,zoom);
  if(last!==progress)renderer.shadowMap.needsUpdate=true;
  draw();
  if(progress!==target||currentTilt!==tilt||currentTurn!==turn||currentZoom!==zoom)schedule();
 }
 function schedule(){if(!frame&&seen)frame=requestAnimationFrame(tick)}
 function scroll(){
  if(mode!=='orbit'||reduced)return;
  const rect=host.closest('.study').getBoundingClientRect();
  const travel=rect.height-host.closest('.stage').offsetHeight;
  target=travel>1?Math.max(0,Math.min(1,-rect.top/travel)):0;
  if(progress!==target)schedule();
 }
 new ResizeObserver(resize).observe(host);
 new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;if(seen){scroll();schedule()}}).observe(host);
 addEventListener('scroll',scroll,{passive:true});
 document.addEventListener('visibilitychange',schedule);
 host.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  drag=[e.clientX,e.clientY];host.setPointerCapture(e.pointerId);
 });
 host.addEventListener('pointermove',e=>{
  if(!drag)return;
  turn-=(e.clientX-drag[0])*.01;
  if(e.pointerType==='mouse')tilt=T.MathUtils.clamp(tilt+(e.clientY-drag[1])*.005,.08,1.24);
  drag=[e.clientX,e.clientY];schedule();
 });
 host.addEventListener('lostpointercapture',()=>drag=null);
 host.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();turn+=e.key==='ArrowRight'?.22:-.22;schedule();
 });
 const tools=host.closest('.stage');
 for(const button of tools.querySelectorAll('[data-angle]'))button.onclick=()=>{
  mode=button.dataset.angle;
  tools.querySelectorAll('[data-angle]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  turn=mode==='plan'?-.52:0;
  tilt=mode==='plan'?1.569:.34;
  levels[2].visible=mode!=='plan';
  renderer.shadowMap.needsUpdate=true;
  zoom=mode==='plan'?.86:1;
  target=mode==='layers'?1:0;
  scroll();schedule();
 };
 const light=tools.querySelector('[data-light]');
 light.onclick=()=>{
  const dusk=light.getAttribute('aria-pressed')==='false';
  light.setAttribute('aria-pressed',String(dusk));light.textContent=dusk?'Daylight':'Dusk';
  key.intensity=dusk?.32:2.85;sky.intensity=dusk?.32:1.15;
  wall.emissiveIntensity=dusk?1.45:.22;back.intensity=dusk?.55:1.05;scene.environmentIntensity=dusk?.12:.56;
  tools.classList.toggle('night',dusk);schedule();
 };
 renderer.shadowMap.needsUpdate=true;
 host.append(renderer.domElement);resize();host.classList.add('ready');
}
