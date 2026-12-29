// Court Villa — a terraced house overlooking a reflecting pool.
import {createRenderer} from './software.js';
import * as T from './assets/three.module.min.js';

export function villa(host, reduced, limited=false) {
 const compact=limited||matchMedia('(max-width:900px), (pointer:coarse)').matches;
 const renderer=createRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 let ceiling=limited?1:compact?1.35:1.65;
 let slowFrames=0;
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
   const vein=Math.abs(Math.sin(x*.041+y*.058+.5*Math.sin(y*.08)+.18*Math.sin(x*.22)));
   const v=type==='marble'?247-87*Math.exp(-vein*16)-8*rand():
    type==='concrete'?188+62*rand():type==='water'?154+60*Math.sin(s*1.4+Math.sin(x*.22))+32*rand():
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
 const screenMat=oak.clone();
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
  for(let j=0;j<19;j++)b(screenMat,x-3+j*.107,1,z+.17,.051,2,.23,-.32);
  b(shell,x-3.21,1,z+.24,.42,2.05,1.08);
  for(let j=0;j<6;j++)b(base,x-3.21,.24+j*.315,z+.785,.42,.008,.01);
  // Upholstered seating, stone tables and pendant lights.
  // Framed relief and reading shelf, visible from the interior camera.
  b(steel,x+.32,1.25,-2.19,1.88,.91,.055);
  b(fabric,x+.32,1.25,-2.15,1.82,.854,.032);
  b(base,x+.05,1.29,-2.123,.53,.51,.03);
  b(oak,x+.45,1.19,-2.106,.47,.47,.03);
  b(steel,x+.83,1.35,-2.115,.085,.44,.025);
  for(let j=0;j<9;j++){
   const height=.12+.08*Math.abs(Math.sin(j*4));
   b([oak,base,fabric,steel][j%4],x+1.8+j*.061,.637+height/2,-2.14,.055,height,.17);
  }
  b(oak,x+.38,.21,-1.18,2.75,.22,1.04);
  for(let j=0;j<3;j++){
   b(fabric,x-.51+j*.89,.4,-1.18,.87,.19,.91);
   b(fabric,x-.51+j*.89,.58,-1.58,.87,.51,.17);
  }
  b(steel,x+.45,.18,-.18,1,.3,.45);
  b(shell,x+.45,.33,-.18,1.48,.07,.62);
  b(base,x+.24,.386,-.22,.33,.032,.22,.12);
  b(fabric,x+.24,.408,-.22,.32,.017,.21,.12);
  b(oak,x+.24,.424,-.22,.33,.016,.22,.12);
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
 for(let j=0;j<17;j++)roof.block(screenMat,2.57,.18,-2.62+j*.25,1.39,.105,.112);
 roof.finish();
 // Derive the drawing directly from the model's instance transforms.
 const edges=new T.EdgesGeometry(boxGeo),line=edges.attributes.position;
 const points=[],v=new T.Vector3(),matrix=new T.Matrix4(),parts=[];
 levels.forEach((level,i)=>{
  for(const mesh of level.children){
   const m=mesh.material;
   const start=mesh===crowns ? .77 : m===pool ? .71 : m===glass ? .61 :
    (m===oak||m===screenMat) ? .51 : m===shell ? .24 : .39;
   parts.push({mesh,start:i===2 ? .71 : start+i*.055});
   if(mesh.geometry!==boxGeo||mesh.count>36)continue;
   for(let j=0;j<mesh.count;j++){
    mesh.getMatrixAt(j,matrix);
    for(let k=0;k<line.count;k++){
     v.fromBufferAttribute(line,k).applyMatrix4(matrix);
     points.push(v.x,v.y+i*2.12,v.z);
    }
   }
  }
 });
 edges.dispose();
 const lines=new T.BufferGeometry();
 lines.setAttribute('position',new T.Float32BufferAttribute(points,3));
 const drawing=new T.LineSegments(lines,new T.LineBasicMaterial({color:0xc2e5ff,transparent:true}));
 scene.add(drawing);
 const structure=new T.Group(),frameMat=mat(0xd1b58d);
 const frameParts=builder(structure);
 for(const x of [-3.6,-1.2,1.2,3.6])for(const z of [-2.32,1.22]){
  frameParts.block(frameMat,x,2.12,z,.115,4.24,.115);
 }
 for(const y of [0,2.12,4.24]){
  for(const z of [-2.32,1.22])frameParts.block(frameMat,0,y,z,8.5,.16,.13);
  for(let j=-5;j<=5;j++)frameParts.block(frameMat,j*.8,y,0,.09,.14,5.15);
 }
 frameParts.finish();scene.add(structure);
 const study=host.closest('.study'),stage=host.closest('.stage'),home=host.parentElement;
 const dialog=document.querySelector('#explorer'),exhibit=dialog.querySelector('.exhibit');
 const replay=stage.querySelector('.replay'),open=stage.querySelector('.expandVilla');
 const label=stage.querySelector('.annotation'),original=label.innerHTML;
 const note=dialog.querySelector('.tourNote'),details=dialog.querySelector('[data-notes]');
 const tour=dialog.querySelector('[data-tour]');
 const controls=[stage,dialog].flatMap(root=>[...root.querySelectorAll('[data-angle]')]);
 const lights=[stage,dialog].map(root=>root.querySelector('[data-light]'));
 const perspective=new T.PerspectiveCamera(70,1,.035,50);
 const clip=[new T.Plane(new T.Vector3(0,0,-1),.05)];
 const stops=[
  ['orbit','Pool edge','The pool meets the outer face of the terrace.',1.15,.08,3.85],
  ['layers','Overhang','The upper terrace shades the glazed living room.',3.5,2.12,1.95],
  ['frame','Frame','Columns and beams trace the two storeys.',-3.6,2.12,1.22],
  ['cut','Section','A cut through the lounge reveals both floors.',.5,1,0],
  ['inside','Living room','Look past the pendants to the seating and timber wall.',1,.67,-1.1],
  ['plan','Sun deck','Two loungers face the open side of the terrace.',3.2,2.55,-.5]
 ];
 const pins=stops.map(([view,title],i)=>{
  const b=document.createElement('button');b.className='pin';b.textContent=i+1;b.hidden=true;
  b.setAttribute('aria-label',title);exhibit.append(b);b.onclick=()=>visit(i);return b;
 });
 const descriptions={orbit:'Drag to orbit. Use + and − to zoom.',inside:'Drag to look around the ground floor.',layers:'The roof and upper floor lift away from the terrace.',frame:'A schematic view of columns and beams.',drawing:'Linework traced from the villa geometry.',cut:'The front half is cut away to reveal the interior.',plan:'A roofless view of the upper storey.'};
 let mode='orbit',turn=0,tilt=.34,zoom=1,spread=0,spin=0,pitch=.34,scale=1,gap=0;
 let raf=0,seen=false,previous=0,drag,step=-1,showPins=false,auto=true;
 let film=!limited&&!reduced&&!document.body.classList.contains('returning')&&scrollY<5;
 let startTime=0,chapter=-1,dirty=true;
 const clamp=T.MathUtils.clamp;
 const smooth=(p,a,b)=>T.MathUtils.smoothstep(p,a,b);
 function resize(){
  const aspect=Math.max(1,host.clientWidth)/Math.max(host.clientHeight,1);
  const pixels=Math.max(1,host.clientWidth*host.clientHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio,ceiling,Math.sqrt((compact?950000:2100000)/pixels)));
  const h=Math.max(4.95,6.84/aspect);
  camera.left=-h*aspect;camera.right=h*aspect;camera.top=h;camera.bottom=-h;
  perspective.aspect=aspect;
  renderer.setSize(host.clientWidth,host.clientHeight,false);schedule();
 }
 function build(p){
  const q=smooth(p,0,.72);
  spin=-.52*(1-q);pitch=.34+1.19*(1-q);scale=.78+.22*q;
  drawing.visible=p<.63;drawing.material.opacity=1-smooth(p,.26,.63);
  lines.setDrawRange(0,2*Math.floor(points.length/6*smooth(p,0,.26)));
  structure.visible=p>.14&&p<.57;structure.scale.y=smooth(p,.14,.38);
  for(const {mesh,start} of parts){
   const amount=smooth(p,start,start+.18);
   mesh.visible=amount>0;mesh.scale.y=Math.max(.001,amount);
  }
  const index=[.16,.3,.51,.75,.92].filter(t=>t<=p).length;
  if(index!==chapter){
   chapter=index;
   label.textContent=['01 / Drawing','02 / Structure','03 / Volume','04 / Materials','05 / Landscape','06 / Court Villa'][index];
  }
  key.intensity=.6+2.25*smooth(p,.55,1);
  dirty=true;
 }
 function finish(){
  if(!film)return;
  build(1);film=false;label.innerHTML=original;replay.textContent='Replay build';
  scroll();schedule();
 }
 // The pool is horizontal at y=.057. Mirror the orthographic view in that plane.
 // Cache the low-resolution reflection between camera or lighting changes.
 const mirror=camera.clone(),reflection=new T.WebGLRenderTarget(compact?256:512,compact?256:512);
 const waterPlane=[new T.Plane(new T.Vector3(0,1,0),-.058)];
 const reflected={value:0},phase={value:0};
 pool.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{poolImage:{value:reflection.texture},strength:reflected,ripple:phase});
  shader.vertexShader='varying vec4 poolPosition;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\npoolPosition=gl_Position;');
  shader.fragmentShader='uniform sampler2D poolImage; uniform float strength,ripple; varying vec4 poolPosition;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 coords=poolPosition.xy/poolPosition.w*.5+.5;
   coords.y=1.-coords.y+.003*sin(coords.y*395.+ripple+sin(coords.x*61.));
   vec4 mirrorSample=texture2D(poolImage,coords);
   outgoingLight=mix(outgoingLight,mirrorSample.rgb,strength*mirrorSample.a*step(.85,normal.y+0.0));
   #include <opaque_fragment>`);
 };
 const waterParts=parts.filter(({mesh})=>mesh.material===pool);
 let lastView='';
 function reflect(){
  reflected.value=0;
  if(renderer.software||film||!group.visible||!['orbit','layers'].includes(mode)||pitch>1.1)return;
  reflected.value=.42;
  const view=[spin,pitch,scale,gap,camera.right].join('/');
  if(!dirty&&view===lastView)return;
  lastView=view;
  mirror.copy(camera);mirror.position.y=.114-camera.position.y;
  mirror.lookAt(0,.114-(1.82+gap*1.6),0);
  waterParts.forEach(({mesh})=>mesh.visible=false);
  renderer.clippingPlanes=waterPlane;renderer.setRenderTarget(reflection);
  renderer.render(scene,mirror);
  renderer.setRenderTarget(null);renderer.clippingPlanes=[];
  waterParts.forEach(({mesh})=>mesh.visible=true);
 }
 function draw(){
  levels.forEach((level,i)=>level.position.y=i*(2.12+gap*1.6));
  const focus=1.82+gap*1.6;
  const az=.52+spin,el=pitch+gap*.22;
  camera.position.set(22*Math.sin(az)*Math.cos(el),focus+22*Math.sin(el),22*Math.cos(az)*Math.cos(el));
  camera.lookAt(0,focus,0);camera.zoom=scale/(1+.48*gap);camera.updateProjectionMatrix();
  perspective.position.set(1.02,1.16,.96);
  perspective.rotation.set(pitch-.34,-spin,0,'YXZ');
  perspective.zoom=scale;perspective.updateProjectionMatrix();
  const active=mode==='inside'?perspective:camera;
  reflect();
  if(dirty){renderer.shadowMap.needsUpdate=true;dirty=false}
  renderer.render(scene,active);
  const anchors=mode==='orbit'?[0,1,2]:stops.map(([view],i)=>view===mode?i:-1);
  pins.forEach((pin,i)=>{
   pin.hidden=!showPins||!anchors.includes(i);
   if(pin.hidden)return;
   const [,,,x,y,z]=stops[i];
   v.set(x,y+(mode==='layers'?gap*1.6:0),z).project(active);
   pin.hidden=Math.abs(v.x)>.94||Math.abs(v.y)>.93||Math.abs(v.z)>1;
   pin.style.left=(v.x+1)*50+'%';pin.style.top=(1-v.y)*50+'%';
  });
 }
 function tick(time){
  raf=0;
  if(!seen||document.hidden)return;
  const elapsed=time-previous;
  if(!reduced&&elapsed>32&&elapsed<120)slowFrames++;
  else slowFrames=0;
  if(slowFrames>=8&&ceiling>.9){
   ceiling=Math.max(.9,ceiling-.25);slowFrames=0;resize();
  }
  if(film){
   previous=time;
   if(!startTime)startTime=time;
   const p=(time-startTime)/4600;
   if(p<1){build(p);draw();schedule();return}
   finish();
  }
  const rate=reduced||drag?1:1-Math.exp(-Math.min(64,time-previous)/145);
  previous=time;
  const ease=(a,b)=>Math.abs(a-b)<.0008?b:a+(b-a)*rate;
  spin=ease(spin,turn);pitch=ease(pitch,tilt);scale=ease(scale,zoom);
  if(gap!==spread)dirty=true;
  gap=ease(gap,spread);
  const moving=key.position.distanceToSquared(sun)>.001;
  if(moving){
   key.position.lerp(sun,rate);key.color.lerp(tint,rate);
   if(key.position.distanceToSquared(sun)<=.001){key.position.copy(sun);key.color.copy(tint)}
   dirty=true;
  }
  draw();
  if(moving||spin!==turn||pitch!==tilt||scale!==zoom||gap!==spread)schedule();
 }
 // Keep decorative movement limited to visible exploration, independent of camera input.
 let ambientTimer;
 function ambient(){
  clearInterval(ambientTimer);
  if(renderer.software||reduced||limited||!seen||document.hidden||!dialog.open)return;
  ambientTimer=setInterval(()=>{
   if(!group.visible||mode==='plan')return;
   const t=performance.now()*.001;
   phase.value=t*2.4;waves.offset.y=(t*.028)%1;
   crowns.position.x=.019*Math.sin(t*1.5);crowns.rotation.z=.004*Math.sin(t*.94);
   schedule();
  },66);
 }
 function schedule(){if(!raf&&seen)raf=requestAnimationFrame(tick)}
 function scroll(){
  if(dialog.open||reduced||!auto)return;
  const rect=study.getBoundingClientRect();
  const travel=rect.height-stage.offsetHeight;
  const p=travel>1?clamp(-rect.top/travel,0,1):0;
  if(p>.01&&film)finish();
  // Ease the floors apart, pause at the section, then settle into the garden view.
  spread=smooth(p,.03,.45)*(1-smooth(p,.55,.97));
  turn=.98*smooth(p,0,1);tilt=.34+.1*p;zoom=1-.05*p;
  stage.style.setProperty('--travel',p);
  schedule();
 }
 function switchView(next){
  finish();auto=false;mode=next;
  controls.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.angle===mode)));
  renderer.clippingPlanes=mode==='cut'?clip:[];
  drawing.visible=mode==='drawing';structure.visible=mode==='frame';
  group.visible=!drawing.visible&&!structure.visible;
  dialog.classList.toggle('blue',drawing.visible);
  levels[2].visible=mode!=='plan';
  turn=({plan:-.52,cut:-.52,drawing:-.22,layers:.31,inside:0})[mode]??0;
  tilt=({plan:1.569,cut:.04,drawing:.58,inside:.16})[mode]??.34;
  zoom=({plan:.85,cut:1.09,inside:.82})[mode]??1;
  spread=mode==='layers'?1:0;
  note.textContent=descriptions[mode];dirty=true;schedule();
 }
 function endTour(){step=-1;tour.textContent='Start tour'}
 function visit(i){
  step=i;
  const [view,title,body]=stops[i];switchView(view);
  const name=document.createElement('strong');name.textContent=(i+1)+' / '+stops.length+'   '+title;
  note.replaceChildren(name,body);
  tour.textContent=i===stops.length-1?'Finish tour':'Next stop →';
 }
 // Position, colour, illuminance and room brightness for each sun study.
 const times={
  Morning:[9,6,7,0xffe2b2,2.3,1.05,1.15,.48,.26,'#46505a'],
  Afternoon:[-9,10,7,0xfff1d9,2.85,1.15,1.05,.56,.22,'#47453e'],
  'Golden hour':[-12,3,4,0xffad59,3.3,.64,.85,.36,.56,'#72472e'],
  Twilight:[-7,2,-9,0xe19879,.55,.32,.65,.14,1.12,'#39354f'],
  Night:[6,10,-6,0x9fbfff,.27,.16,.35,.055,1.48,'#192941']
 };
 const [timePicker,facade,screenPicker]=dialog.querySelectorAll('[data-finish]');
 const sun=key.position.clone(),tint=key.color.clone();
 const lamps=levels.slice(0,2).map(level=>{
  const lamp=new T.PointLight(0xffb35a,0,5);
  lamp.position.set(1,1.36,-.55);level.add(lamp);return lamp;
 });
 const marble=surface('marble'),concrete=surface('concrete');
 function finishes(){
  const [color,map,roughness]={
   Travertine:[0xede2cc,stone,.72],Marble:[0xf6f6fa,marble,.19],Concrete:[0x969894,concrete,.95]
  }[facade.value];
  shell.color.set(color);shell.map=shell.bumpMap=map;shell.roughness=roughness;
  const [tone,metal,finish,opacity]={
   Oak:[0xac6e40,0,.72,1],Walnut:[0x532d20,0,.5,1],Brass:[0xe4ad55,.78,.24,1],Glass:[0x89c1d3,.36,.08,.32]
  }[screenPicker.value];
  screenMat.color.set(tone);screenMat.metalness=metal;screenMat.roughness=finish;
  screenMat.map=metal?null:grain;screenMat.opacity=opacity;
  screenMat.transparent=opacity<1;screenMat.depthWrite=opacity===1;screenMat.needsUpdate=true;
  parts.forEach(({mesh})=>{if(mesh.material===screenMat)mesh.castShadow=opacity===1});
  dirty=true;schedule();
 }
 function lighting(name){
  const [x,y,z,color,power,ambient,rim,reflection,glow,background]=times[name];
  timePicker.value=name;sun.set(x,y,z);tint.set(color);
  const dusk=name==='Twilight'||name==='Night';
  lights.forEach(b=>{b.setAttribute('aria-pressed',String(dusk));b.textContent=dusk?'Daylight':'Dusk'});
  key.intensity=power;sky.intensity=ambient;back.intensity=rim;scene.environmentIntensity=reflection;
  wall.emissiveIntensity=glow;gold.emissiveIntensity=glow*2+1;
  lamps.forEach(lamp=>lamp.intensity=Math.max(0,glow-.23)*2.2);
  stage.classList.toggle('night',dusk);dialog.style.setProperty('--sky',background);
  dirty=true;schedule();
 }
 function adjust(){
  if(mode==='drawing'||mode==='frame'){endTour();switchView('orbit')}
  lighting(timePicker.value);finishes();
 }
 timePicker.onchange=facade.onchange=screenPicker.onchange=adjust;
 function markers(on){
  showPins=on;details.setAttribute('aria-pressed',String(on));schedule();
 }
 function reset(){endTour();switchView('orbit');facade.selectedIndex=screenPicker.selectedIndex=0;finishes();lighting("Afternoon");markers(false)}
 function magnify(delta){finish();auto=false;zoom=clamp(zoom*Math.exp(delta),.62,mode==='inside'?1.7:2.6);schedule()}
 controls.forEach(b=>b.onclick=()=>{endTour();switchView(b.dataset.angle)});
 lights.forEach(b=>b.onclick=()=>{finish();lighting(b.getAttribute('aria-pressed')==='false'?'Twilight':'Afternoon')});
 dialog.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>magnify(+b.dataset.zoom*.2));
 dialog.querySelector('[data-reset]').onclick=reset;
 details.onclick=()=>{
  if(!showPins&&mode==='drawing'){endTour();switchView('orbit')}
  markers(!showPins);
 };
 tour.onclick=()=>step===stops.length-1?reset():visit(step+1);
 open.onclick=()=>{
  finish();dialog.showModal();exhibit.prepend(host);
  switchView(mode);resize();ambient();host.focus({preventScroll:true});
 };
 dialog.onclose=()=>{
  ambient();home.insertBefore(host,label);reset();resize();open.focus({preventScroll:true});
 };
 replay.onclick=()=>{
  if(film){finish();return}
  reset();film=true;chapter=-1;startTime=0;replay.textContent='Skip build';schedule();
 };
 host.addEventListener('wheel',e=>{
  if(!dialog.open||e.ctrlKey)return;
  e.preventDefault();magnify(clamp(-e.deltaY*.002,-.22,.22));
 },{passive:false});
 let distance=0;
 const separation=touches=>Math.hypot(touches[0].clientX-touches[1].clientX,touches[0].clientY-touches[1].clientY);
 host.addEventListener('touchstart',e=>{
  if(dialog.open&&e.touches.length===2){drag=null;distance=separation(e.touches)}
 },{passive:true});
 host.addEventListener('touchmove',e=>{
  if(!distance||!dialog.open||e.touches.length!==2)return;
  const next=separation(e.touches);
  if(next>0){magnify(Math.log(next/distance));distance=next}
 },{passive:true});
 for(const event of ['touchend','touchcancel'])host.addEventListener(event,()=>distance=0);
 host.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary)return;
  finish();auto=false;turn=spin;tilt=pitch;spread=gap;drag=[e.clientX,e.clientY];host.setPointerCapture(e.pointerId);
 });
 host.addEventListener('pointermove',e=>{
  if(!drag||!e.isPrimary)return;
  turn-=(e.clientX-drag[0])*.01;
  if(dialog.open||e.pointerType==='mouse')tilt=clamp(tilt+(e.clientY-drag[1])*.005,mode==='inside'?-.65:.04,1.32);
  drag=[e.clientX,e.clientY];schedule();
 });
 host.addEventListener('lostpointercapture',()=>drag=null);
 host.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','+','=','-','0'].includes(e.key))return;
  e.preventDefault();finish();auto=false;
  if(e.key==='0')reset();
  else if(e.key.startsWith('Arrow'))turn+=e.key==='ArrowRight'?.22:-.22;
  else magnify(e.key==='-'?-.2:.2);
  schedule();
 });
 new ResizeObserver(resize).observe(host);
 new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;ambient();if(seen){scroll();schedule()}}).observe(host);
 addEventListener('scroll',scroll,{passive:true});
 document.addEventListener('visibilitychange',()=>{ambient();schedule()});
 drawing.visible=structure.visible=false;
 open.disabled=false;replay.hidden=false;replay.textContent=film?'Skip build':'Replay build';
 host.append(renderer.domElement);resize();
 if(film)build(0);
 draw();host.classList.add('ready');
}
