/* Shared architectural concept renderer. Inspired by the portfolio's vocabulary;
   not a surveyed BIM model of The Affluence. Three.js is vendored locally. */
function createBuildingScene(host){
 let api=null,dead=false;const state={active:true,paused:matchMedia('(prefers-reduced-motion: reduce)').matches,roof:0,warm:0,wire:false,yaw:0,zoom:1,tilt:.47,orbit:true};
 const abort=new AbortController();
 const control={
  zoom(delta){state.zoom=Math.min(1.6,Math.max(.85,state.zoom+delta));api?.refresh()},
  view(index){
   const [yaw,tilt]=[[0,.47],[Math.atan2(.53,.68)-.23,.065],[-.3,1.26],[.94,.16]][index];
   Object.assign(state,{yaw,tilt,orbit:index===0,zoom:index===3?1.08:1});
   api?.stop();api?.refresh();
  },
  setActive(v){state.active=v;api?.refresh()},setPaused(v){state.paused=v;api?.refresh()},setRoof(v){state.roof=v;api?.refresh()},setWarm(v){state.warm=v;api?.refresh()},setWireframe(v){state.wire=v;api?.wire(v)},rotate(v){state.yaw+=v;api?.refresh()},reset(){Object.assign(state,{roof:0,warm:0,wire:false,yaw:0,zoom:1,tilt:.47,orbit:true});api?.stop();api?.wire(false);api?.refresh()},destroy(){dead=true;abort.abort();api?.destroy()}};
 const fallback=host.querySelector('.building-fallback');
 import('./assets/three.module.min.js').then(T=>{
 if(dead)return;
 let renderer;try{renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})}catch{host.classList.add('model-unavailable');return}
 const compact=matchMedia('(max-width: 800px)').matches;const economy=compact||navigator.connection?.saveData||(navigator.hardwareConcurrency||8)<=4;renderer.setPixelRatio(Math.min(devicePixelRatio||1,economy?1:1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;renderer.outputColorSpace=T.SRGBColorSpace;host.append(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,.1,100);camera.position.set(10,8,12);camera.lookAt(0,1.4,0);
 const world=new T.Group(),roofGroup=new T.Group(),upperGroup=new T.Group();scene.add(world);world.add(roofGroup,upperGroup);
 const sky=new T.HemisphereLight(0xeaf2ff,0x76745b,2.4);scene.add(sky);
 const sun=new T.DirectionalLight(0xfff1dd,3.5);sun.position.set(-6,10,7);sun.castShadow=true;sun.shadow.mapSize.set(economy?512:1024,economy?512:1024);Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:.5,far:30});sun.shadow.radius=3;sun.shadow.normalBias=.025;sun.shadow.bias=-.0002;scene.add(sun);
 const fill=new T.DirectionalLight(0xe0ebff,1);fill.position.set(7,5,-4);scene.add(fill);
 let seed=42;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 function texture(base,grain){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,256,256);for(let i=0;i<12000;i++){g.fillStyle=`rgba(70,61,42,${random()*.09})`;g.fillRect(random()*256,random()*256,grain?1+random()*8:1,1)}if(grain){g.strokeStyle='#9f967a25';for(let i=0;i<20;i++){g.beginPath();g.moveTo(0,i*14);g.bezierCurveTo(70,i*14-5,170,i*14+6,256,i*14);g.stroke()}}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,2);return t}
 const stoneMap=texture('#e2dbc8',true),paveMap=texture('#aaa798',false),woodMap=texture('#716047',true);
 const stone=new T.MeshStandardMaterial({map:stoneMap,roughness:.82}),trim=new T.MeshStandardMaterial({color:0xf0ebdc,roughness:.7}),paving=new T.MeshStandardMaterial({map:paveMap,roughness:.94}),wood=new T.MeshStandardMaterial({map:woodMap,roughness:.7}),metal=new T.MeshStandardMaterial({color:0x323a39,roughness:.3,metalness:.75}),glass=new T.MeshPhysicalMaterial({color:0x344b58,roughness:.12,metalness:.32,clearcoat:1,clearcoatRoughness:.08}),grass=new T.MeshStandardMaterial({color:0x78864b,roughness:1}),leaf=new T.MeshStandardMaterial({color:0x52683a,roughness:.9,side:T.DoubleSide}),dark=new T.MeshStandardMaterial({color:0x222722,roughness:.8});
 // A sky gradient and a dark tree line reflected in the glazing.
 const pane=document.createElement('canvas');pane.width=128;pane.height=256;
 const ctx=pane.getContext('2d'),skyline=ctx.createLinearGradient(0,0,0,256);
 for(const [stop,color] of [[0,'#aab8b9'],[.54,'#687677'],[.7,'#293533'],[1,'#514942']])skyline.addColorStop(stop,color);
 ctx.fillStyle=skyline;ctx.fillRect(0,0,128,256);
 for(let i=0;i<128;i++){
  ctx.fillStyle='#1b272866';ctx.fillRect(i,156+Math.sin(i*.08)*12+random()*12,1,30);
  if(i<24||i>104){ctx.fillStyle='rgba(225,207,175,'+(.19+.12*Math.cos(i))+')';ctx.fillRect(i,0,1,256)}
 }
 glass.map=new T.CanvasTexture(pane);glass.map.colorSpace=T.SRGBColorSpace;
 glass.color.set(0xffffff);glass.metalness=.16;
 const brass=new T.MeshStandardMaterial({color:0xb79866,roughness:.38,metalness:.35});
 const lantern=new T.MeshStandardMaterial({color:0xd7c096,emissive:0xffb15a,emissiveIntensity:0});
 glass.emissiveMap=glass.map;glass.emissive.set(0xffa34b);glass.emissiveIntensity=0;
 const materials=[lantern,brass,stone,trim,paving,wood,metal,glass,grass,leaf,dark];
 const envScene=new T.Scene();envScene.background=new T.Color(0x9da9b0);
 const panels=[];for(const [x,y,z,w,h,color] of [[-5,5,3,6,4,0xfff3df],[5,3,-4,4,5,0xd6e7ff],[0,7,0,8,5,0xffffff]]){const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color,side:T.DoubleSide}));panel.position.set(x,y,z);panel.lookAt(0,0,0);envScene.add(panel);panels.push(panel)}
 const pmrem=new T.PMREMGenerator(renderer);const environment=pmrem.fromScene(envScene,.08,.1,100,{size:economy?64:128});scene.environment=environment.texture;pmrem.dispose();panels.forEach(p=>{p.geometry.dispose();p.material.dispose()});
 glass.envMapIntensity=1.1;metal.envMapIntensity=.8;
 function box(x,y,z,w,h,d,mat=stone,parent=(y>=1.93&&y<3.78?upperGroup:world)){const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),mat);mesh.position.set(x,y+h/2,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh}
 // Pool House. Slabs and partitions are separate from the removable canopy.
 // Seamless ripple normal map for the long reflecting pool.
 const size=128,pixels=new Uint8Array(size*size*4);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const u=x/size*Math.PI*2,v=y/size*Math.PI*2;
  const wave=6*v+Math.sin(u*3+Math.sin(v*2));
  const dx=12*Math.cos(wave)*Math.cos(3*u+Math.sin(v*2))+5*Math.sin(u*7+v*9);
  const dy=28*Math.cos(wave)+12*Math.cos(11*v-2*u)+8*Math.sin(17*v+5*u);
  pixels.set([128+dx,128+dy,252,255],(y*size+x)*4);
 }
 const ripples=new T.DataTexture(pixels,size,size);
 ripples.wrapS=ripples.wrapT=T.RepeatWrapping;
 ripples.repeat.set(3,1);ripples.magFilter=ripples.minFilter=T.LinearFilter;ripples.needsUpdate=true;
 const water=new T.MeshPhysicalMaterial({color:0x28787c,roughness:.09,clearcoat:.64,metalness:.31,normalMap:ripples,envMapIntensity:1.55});
 const linen=new T.MeshStandardMaterial({color:0xd7b99a,roughness:.95});
 const shrub=new T.MeshStandardMaterial({color:0x87935d,roughness:1});
 materials.push(water,linen,shrub);
 glass.transparent=true;glass.opacity=.49;glass.depthWrite=false;glass.side=T.DoubleSide;
 box(0,-.25,0,9.6,.16,7.8,metal);
 box(0,-.09,0,9.6,.09,7.8,paving);
 box(0,0,-.96,9.56,.06,5.84,grass);
 // Travertine terrace, coping, water and arrival steps.
 box(0,.06,-.71,7.9,.19,4.92,stone);
 box(-1.04,.02,2.76,5.74,.18,2.12,trim);
 box(-1.04,.2,2.76,5.48,.018,1.87,water);
 // Flush stone coping and shadow joints around the terrace.
 for(const z of [1.79,3.73])box(-1.04,.2,z,5.74,.042,.105,stone);
 for(const x of [-3.84,1.76])box(x,.2,2.76,.105,.042,1.88,stone);
 for(let i=0;i<9;i++)box(-3.61+i*.64,.242,3.73,.009,.002,.105,paving);
 for(let j=0;j<5;j++)box(2.91,.008,1.98+j*.408,1.87,.24-j*.045,.388,stone);
 for(let j=0;j<32;j++)box(-.05+j*.12,.25,1.08,.11,.026,1.32,wood);
 function glazing(x,y,z,width,height,n,side=false){
  const run=(offset,base,w,h,d,mat)=>side?
   box(x,base,z+offset,d,h,w,mat):box(x+offset,base,z,w,h,d,mat);
  for(let i=0;i<n;i++)run((i+.5)*width/n-width/2,y,width/n-.028,height,.018,glass);
  for(let i=0;i<=n;i++)run(i*width/n-width/2,y,.038,height,.065,metal);
  for(const base of [y,y+height-.04])run(0,base,width,.04,.07,metal);
 }
 // Open living level with a solid stair core and screened entrance.
 box(-.1,.25,-2.65,6.9,1.69,.17,stone);
 box(-3.5,.25,-1.1,.16,1.69,3.18,stone);
 box(1.8,.25,-1.17,.13,1.69,3.08,wood);
 glazing(-.85,.25,.42,5.3,1.68,6);
 glazing(3.33,.25,-1.16,3.02,1.68,4,true);
 box(2.61,.25,-.08,1.46,1.7,.14,wood);
 box(2.87,.8,.01,.035,.68,.04,brass);
 for(let j=0;j<11;j++)box(1.33+j*.061,.25,.57,.03,1.7,.22,wood);
 for(const x of [-3.54,3.4])box(x,.25,1.14,.1,1.72,.11,metal);
 for(let i=0;i<7;i++)box(-2.9+i*.75,.25,-2.42,.66,.8,.41,wood);
 box(-.65,1.05,-2.42,5.22,.04,.46,trim);
 box(-1.28,.25,-1.62,2.25,.37,.66,linen);
 box(-1.28,.62,-1.88,2.25,.24,.15,linen);
 box(-1.31,.25,-.62,1.13,.22,.52,wood);
 // Deep cantilever, timber soffit and staggered upper suite.
 box(.04,1.93,-.54,7.94,.08,4.3,wood);
 box(.04,2.01,-.54,8.03,.21,4.4,trim);
 box(-.12,2.22,-2.43,6.98,1.56,.15,stone);
 box(-3.55,2.22,-.87,.17,1.56,3.2,trim);
 box(-1.12,2.22,-.89,.14,1.56,3.16,stone);
 box(1.63,2.22,-1.48,.13,1.56,1.9,wood);
 box(2.47,2.22,-.51,1.78,1.56,.12,wood);
 glazing(-.08,2.22,.64,6.96,1.56,8);
 glazing(3.42,2.22,-.84,3,1.56,4,true);
 for(const x of [-2.36,.18]){
  box(x,2.22,-1.42,1.66,.22,1.76,wood);
  box(x,2.44,-1.42,1.62,.16,1.74,trim);
  for(const offset of [-.4,.4])box(x+offset,2.6,-2,.62,.11,.29,linen);
 }
 for(let i=0;i<22;i++)box(-3.52+i*.119,2.22,.92,.057,1.6,.36,wood);
 for(let i=0;i<9;i++)box(3.62,2.22,-2.22+i*.14,.27,1.6,.061,wood);
 box(-3.74,2.22,-.44,.38,1.62,4.23,trim);
 box(3.82,2.22,-.44,.32,1.62,4.23,trim);
 box(1.3,2.22,1.53,4.65,.52,.026,glass);
 box(1.3,2.74,1.53,4.65,.025,.045,metal);
 for(const x of [-1,.15,1.32,2.48,3.62])box(x,2.22,1.53,.022,.52,.045,metal);
 box(0,3.78,-.48,7.95,.068,4.19,wood,roofGroup);
 box(0,3.848,-.48,8.04,.195,4.32,trim,roofGroup);
 box(-.39,4.043,-.81,6.94,.07,3.04,paving,roofGroup);
 // A shaded roof terrace, carried with the removable roof.
 for(const x of [-3.32,-.49])for(const z of [-1.99,.85]){
  box(x,4.11,z,.065,1.05,.065,metal,roofGroup);
 }
 for(const x of [-3.32,-.49])box(x,5.12,-.57,.08,.1,3.1,metal,roofGroup);
 for(let i=0;i<21;i++){
  const blade=box(-3.38+i*.147,5.21,-.57,.065,.11,3.18,wood,roofGroup);
  blade.rotation.z=.35;
 }
 box(-1.9,4.11,-1.64,2.55,.27,.48,wood,roofGroup);
 box(-1.9,4.38,-1.64,2.5,.09,.48,linen,roofGroup);
 box(-1.9,4.11,-.66,1.05,.23,.51,stone,roofGroup);
 // Glazed edge protection, bronze cap and planted parapet.
 for(const z of [-2.5,1.55]){
  box(0,4.1,z,7.8,.48,.025,glass,roofGroup);
  box(0,4.58,z,7.88,.022,.035,brass,roofGroup);
 }
 for(const x of [-3.9,3.9]){
  box(x,4.1,-.48,.025,.48,4.06,glass,roofGroup);
  box(x,4.58,-.48,.035,.022,4.06,brass,roofGroup);
 }
 box(2.24,4.1,.95,2.91,.27,.4,stone,roofGroup);
 for(let i=0;i<22;i++){
  const plant=new T.Mesh(new T.IcosahedronGeometry(.14+random()*.085,0),i%3?leaf:shrub);
  plant.position.set(.91+i*.126,4.4,.95);roofGroup.add(plant);
 }
 for(const z of [-2.57,1.62])box(0,4.04,z,7.99,.09,.072,trim,roofGroup);
 for(const x of [-3.97,3.97])box(x,4.04,-.48,.07,.09,4.26,trim,roofGroup);
 for(let j=0;j<9;j++){
  box(-3.36+j*.82,1.9,1.28,.11,.03,.11,lantern);
  box(-3.36+j*.82,3.75,1.28,.11,.03,.11,lantern,roofGroup);
 }
 // Planters, garden trees and poolside recliners.
 for(const x of [-2.87,-1.91]){
  box(x,.25,1.1,.64,.12,1.12,wood);
  box(x,.37,1.1,.6,.08,1.12,trim);
  box(x,.49,.77,.6,.09,.5,linen).rotation.x=.51;
 }
 function canopy(x,y,z,r,mat){
  const m=new T.Mesh(new T.SphereGeometry(r,8,6),mat);
  m.position.set(x,y,z);m.scale.y=.8;world.add(m);
 }
 function tree(x,z,h){
  box(x,.06,z,.082,h,.082,wood);
  for(let j=0;j<28;j++){
   const a=j*2.4,r=random()*.58;
   canopy(x+Math.sin(a)*r,h+random()*.73-r*.43,z+r*Math.cos(a),.17+random()*.27,j%4?leaf:shrub);
  }
 }
 tree(-4.2,1.22,2.07);tree(4.17,-2.18,2.74);tree(-4.06,-2.36,3.2);
 for(const sign of [-1,1]){
  box(sign*4.34,.008,1.77,.77,.12,4.06,grass);
  for(let i=0;i<28;i++)canopy(sign*(4.19+random()*.31),.23,3.6-i*.14,.15+random()*.16,i%3?leaf:shrub);
  for(const z of [1.9,3.29]){
   box(sign*4.02,.12,z,.081,.44,.08,metal);
   box(sign*4.02,.56,z,.081,.12,.08,lantern);
  }
 }
 // Batch static parts by finish, keeping the lifting roof independent.
 function batch(parent){
  const groups=new Map();
  for(const mesh of [...parent.children]){
   if(!mesh.isMesh)continue;
   mesh.updateMatrix();
   const geometry=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone();
   geometry.applyMatrix4(mesh.matrix);
   if(!groups.has(mesh.material))groups.set(mesh.material,{position:[],normal:[],uv:[]});
   const attrs=groups.get(mesh.material);
   for(const name of Object.keys(attrs))attrs[name].push(...geometry.attributes[name].array);
   parent.remove(mesh);geometry.dispose();mesh.geometry.dispose();
  }
  for(const [finish,attrs] of groups){
   const geometry=new T.BufferGeometry();
   for(const [name,values] of Object.entries(attrs))geometry.setAttribute(name,new T.Float32BufferAttribute(values,name==='uv'?2:3));
   const mesh=new T.Mesh(geometry,finish);
   mesh.castShadow=finish!==glass;mesh.receiveShadow=true;parent.add(mesh);
  }
 }
 batch(world);batch(upperGroup);batch(roofGroup);
 const ground=new T.Mesh(new T.PlaneGeometry(35,35),new T.ShadowMaterial({opacity:.18}));ground.rotation.x=-Math.PI/2;ground.position.y=-.26;ground.receiveShadow=true;scene.add(ground);
 let distance=20,tilt=.47,zoom=1;
 let dragY=0;
 let frame=0,last=0,phase=0,yaw=state.yaw,roof=0,warm=0,inView=true,drag=null,velocity=0;
 const amber=new T.Color(0xffb86d);
 let shadowAngle=Infinity,shadowRoof=-1,shadowWarm=-1;
 function tick(t){
  frame=0;
  if(dead||!state.active||!inView||document.hidden)return;
  if(!state.paused&&last&&drag===null&&t-last<(economy?32:16)){refresh();return}const dt=Math.min((t-last)/1000||.016,.05);last=t;
  if(!state.paused){
   phase+=dt;
   ripples.offset.set(phase*.021,phase*.044);
   if(drag===null){state.yaw+=velocity*dt*60;velocity*=Math.exp(-6*dt)}
  }
  const ease=state.paused?1:1-Math.exp(-(drag===null?8:22)*dt);
  yaw+=(state.yaw-yaw)*ease;roof+=(state.roof-roof)*ease;warm+=(state.warm-warm)*ease;
  tilt+=(state.tilt-tilt)*ease;zoom+=(state.zoom-zoom)*ease;
  const radius=distance*(1+.19*roof)/zoom,horizontal=radius*Math.cos(tilt);
  camera.position.set(horizontal*.615,1.7+radius*Math.sin(tilt),horizontal*.789);
  camera.lookAt(0,2.02+roof*.72,0);
  world.rotation.y=yaw+.23+(state.orbit?Math.sin(phase*.25)*.09:0);
  upperGroup.position.y=roof*.85;roofGroup.position.y=roof*2.45;
  sun.color.set(0xfff1dd).lerp(amber,warm*.85);
  sun.position.set(-6+warm*4,10-warm*6,7);sky.intensity=2.15-warm*1.51;
  scene.environmentIntensity=1-.68*warm;
  sun.intensity=3.5-2.8*warm;fill.intensity=1-.54*warm;
  glass.emissiveIntensity=warm*3.1;lantern.emissiveIntensity=warm*4.5;
  if(Math.abs(shadowAngle-world.rotation.y)>.012||Math.abs(shadowRoof-roof)>.015||Math.abs(shadowWarm-warm)>.015){
   renderer.shadowMap.needsUpdate=true;
   shadowAngle=world.rotation.y;shadowRoof=roof;shadowWarm=warm;
  }
  renderer.render(scene,camera);
  if(!state.paused&&(state.orbit||Math.abs(velocity)>.0001||
    Math.abs(state.yaw-yaw)+Math.abs(state.zoom-zoom)+Math.abs(state.tilt-tilt)+
    Math.abs(state.warm-warm)+Math.abs(state.roof-roof)>.0001))refresh();
 }
 function refresh(){if(!frame&&!dead&&state.active&&inView&&!document.hidden)frame=requestAnimationFrame(tick)}
 const resize=()=>{const r=host.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height);camera.aspect=r.width/r.height;distance=Math.max(19.5,21.4/camera.aspect);camera.updateProjectionMatrix();refresh()};
 const observer=new ResizeObserver(resize);observer.observe(host);const visibility=new IntersectionObserver(es=>{inView=es[0].isIntersecting;if(!inView){cancelAnimationFrame(frame);frame=0;last=0}else refresh()});visibility.observe(host);
 const options={signal:abort.signal};host.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag=e.clientX;dragY=e.clientY;velocity=0;host.setPointerCapture(e.pointerId);host.classList.add('dragging')},options);host.addEventListener('pointermove',e=>{if(drag===null)return;const delta=(e.clientX-drag)*.008;velocity=Math.max(-.045,Math.min(.045,delta*.45));state.yaw+=delta;
 if(e.pointerType==='mouse')state.tilt=T.MathUtils.clamp(state.tilt+(e.clientY-dragY)*.004,.05,1.35);
 dragY=e.clientY;drag=e.clientX;refresh()},options);const release=()=>{drag=null;refresh();host.classList.remove('dragging')};for(const name of ['pointerup','pointercancel','lostpointercapture'])host.addEventListener(name,release,options);host.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();control.rotate(e.key==='ArrowLeft'?-.2:.2)}},options);document.addEventListener('visibilitychange',refresh,options);
 api={refresh,stop(){velocity=phase=0},wire(v){materials.forEach(m=>m.wireframe=v);refresh()},destroy(){cancelAnimationFrame(frame);observer.disconnect();visibility.disconnect();const geometries=new Set(),mats=new Set();scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>mats.add(m))});geometries.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());[glass.map,stoneMap,paveMap,woodMap,ripples].forEach(t=>t.dispose());environment.dispose();renderer.dispose();renderer.domElement.remove()}};
 if(fallback)fallback.hidden=true;host.classList.add('model-ready');resize();api.wire(state.wire);
 }).catch(()=>{if(!dead)host.classList.add('model-unavailable')});
 return control;
}
