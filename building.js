// Tide Pavilion — three curving gallery floors around an open court.
import * as T from './assets/three.module.min.js';

export function pavilion(host, reduced) {
 const compact=matchMedia('(max-width:760px)').matches;
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,compact?1.4:1.65));
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate=false;
 const scene=new T.Scene(), camera=new T.OrthographicCamera(-6,6,6,-6,.1,100);
 const group=new T.Group();
 scene.add(group);
 const TAU=Math.PI*2;
 const mat=(color,opts={})=>new T.MeshStandardMaterial({color,...opts});
 const shell=mat(0xe6e3dc),rim=mat(0xfcfcfa),deck=mat(0xa79b8c),base=mat(0x707e90),
  steel=mat(0x243442,{metalness:.38}),oak=mat(0xa87549),gold=mat(0xffce87,{emissive:0xffac53,emissiveIntensity:1.1}),
  windowPane=mat(0x24384a,{roughness:.25,metalness:.38}),wall=mat(0xa46c3e,{emissive:0xf68a38,emissiveIntensity:.47}),
  leaves=mat(0x637055);
 const key=new T.DirectionalLight(0xfff1d9,3.6);
 key.position.set(-7,14,6);
 key.castShadow=true;
 key.shadow.mapSize.setScalar(compact?1024:2048);
 Object.assign(key.shadow.camera,{left:-8,right:8,bottom:-8,top:8,near:.1,far:40});
 key.shadow.normalBias=.014;
 const back=new T.DirectionalLight(0x97caff,2.5);
 back.position.set(4,5,-8);
 const sky=new T.HemisphereLight(0xc8dfff,0x927b68,1.6);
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
    mesh.receiveShadow=true;mesh.castShadow=material!==gold;
    parent.add(mesh);
   }
  }
  return {block,finish};
 }
 // The same plan curve defines soffits, curtain walls and parapets.
 function curve(t,level=0){
  const a=t+level*.78;
  return 4.25-level*.24+.56*Math.cos(3*a+.3)+.23*Math.sin(2*a);
 }
 function point(t,r){return [Math.cos(t)*r*1.13,Math.sin(t)*r*.88]}
 function band(parent,material,outer,inner,y,height){
  const shape=new T.Shape(),hole=new T.Path();
  for(let i=0;i<160;i++){
   const t=i*TAU/160;
   const [x,z]=point(t,outer(t)),[u,v]=point(-t,inner(-t));
   const op=i?'lineTo':'moveTo';
   shape[op](x,-z);hole[op](u,-v);
  }
  shape.closePath();hole.closePath();shape.holes.push(hole);
  const geom=new T.ExtrudeGeometry(shape,{depth:height,bevelEnabled:false});
  geom.rotateX(-Math.PI/2);
  const mesh=new T.Mesh(geom,material);mesh.position.y=y;
  mesh.castShadow=material!==gold;mesh.receiveShadow=true;parent.add(mesh);
 }
 const foundation=builder(group);
 band(group,base,t=>curve(t)+.4,()=>.05,-.32,.27);
 band(group,shell,t=>curve(t)+.35,()=>1.05,-.05,.06);
 for(let i=0;i<9;i++)foundation.block(deck,1.05,-.025-i*.037,3.24+i*.145,2.25,.07,.16);
 // A grove visible through the central oculus.
 const crown=new T.IcosahedronGeometry(1,0);
 for(let i=0;i<5;i++){
  const a=i*2.4,x=.52*Math.cos(a),z=.52*Math.sin(a);
  foundation.block(oak,x,1,z,.045,2.5,.045);
  for(let j=0;j<9;j++){
   const leaf=new T.Mesh(crown,leaves);
   leaf.position.set(x+.31*Math.cos(j*4),2.3+.7*Math.sin(j*2+i)+i*.18,z+.3*Math.sin(j*4));
   leaf.scale.set(.32,.48,.3);leaf.castShadow=true;group.add(leaf);
  }
 }
 foundation.finish();
 const levels=[];
 for(let n=0;n<3;n++){
  const floor=new T.Group();group.add(floor);levels.push(floor);
  const {block,finish}=builder(floor),edge=t=>curve(t,n);
  const court=t=>1.08+.13*n+.1*Math.sin(3*t);
  band(floor,deck,edge,court,0,.075);
  band(floor,steel,t=>edge(t)-.06,court,1.13,.055);
  band(floor,rim,t=>edge(t)+.035,court,1.18,.195);
  band(floor,gold,t=>edge(t)-.21,t=>edge(t)-.235,1.123,.022);
  band(floor,shell,t=>edge(t)+.035,t=>edge(t)-.04,1.365,.087);
  band(floor,wall,t=>edge(t)-1.16,t=>edge(t)-1.25,.075,1.06);
  for(let j=0;j<156;j++){
   const t=TAU*j/156,r=edge(t);
   const [x,z]=point(t,r-.69),[u,v]=point(t+.002,edge(t+.002)-.69);
   const angle=Math.atan2(x-u,v-z);
   const screen=Math.cos(t*3+n*1.7)>.04;
   block(steel,x,.598,z,.021,1.06,.027,angle);
   if(j%5===0)block(shell,x,.598,z,.082,1.06,.082,angle);
   if(screen){
    const [fx,fz]=point(t,r-.32);
    block(oak,fx,.6,fz,.18,1.06,.042,angle+.36);
   }else if(j%4!==0){
    block(windowPane,x,.6,z,.034,1.06,.08,angle);
   }
   if(j%3===0){
    const [cx,cz]=point(t,court(t)+.1);
    block(steel,cx,.61,cz,.038,1.08,.038);
   }
   if(j%6===0){
    const [lx,lz]=point(t,r-.97);
    block(gold,lx,1.065,lz,.08,.038,.32,angle);
   }
  }
  if(n===2){
   band(floor,deck,t=>edge(t)-.39,t=>court(t)+.25,1.377,.016);
   for(let j=0;j<90;j++){
    const t=j*TAU/90,[x,z]=point(t,court(t)+.27);
    block(rim,x,1.485,z,.47,.18,.045,-t);
   }
  }
  finish();
 }
 let progress=0,turn=0,tilt=.46,zoom=1,target=0,frame=0,seen=false,drag,mode='orbit';
 let currentTilt=.46,currentTurn=reduced?0:-.34,currentZoom=1,previous=0;
 function resize(){
  const aspect=host.clientWidth/Math.max(host.clientHeight,1);
  const h=Math.max(5.25,6.65/aspect);
  camera.left=-h*aspect;camera.right=h*aspect;camera.top=h;camera.bottom=-h;
  renderer.setSize(host.clientWidth,host.clientHeight,false);draw();
 }
 function draw(){
  const p=progress;
  levels.forEach((level,i)=>level.position.y=i*(1.41+p*1.65));
  const elevation=Math.min(1.569,currentTilt+p*.24),azimuth=.58+currentTurn+p*1.85;
  const focus=1.88+p*1.65;
  camera.position.set(22*Math.sin(azimuth)*Math.cos(elevation),focus+22*Math.sin(elevation),22*Math.cos(azimuth)*Math.cos(elevation));
  camera.lookAt(0,focus,0);camera.zoom=currentZoom/(1+.35*p);camera.updateProjectionMatrix();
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
  turn=0;tilt=mode==='plan'?1.569:.46;zoom=mode==='plan'?.9:1;
  target=mode==='layers'?1:0;
  scroll();schedule();
 };
 const light=tools.querySelector('[data-light]');
 light.onclick=()=>{
  const dusk=light.getAttribute('aria-pressed')==='false';
  light.setAttribute('aria-pressed',String(dusk));light.textContent=dusk?'Daylight':'Dusk';
  key.intensity=dusk?.65:3.6;sky.intensity=dusk?.54:1.6;
  wall.emissiveIntensity=dusk?1.8:.47;back.intensity=dusk?1.5:2.5;
  tools.classList.toggle('night',dusk);schedule();
 };
 renderer.shadowMap.needsUpdate=true;
 host.append(renderer.domElement);resize();host.classList.add('ready');
}
