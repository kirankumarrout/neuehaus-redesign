// Software path for browsers without WebGL 2. Reuse Court Villa's live
// meshes, cameras, animation and materials. Rasterize faces with a depth
// buffer and a separate directional shadow pass.
import * as T from './assets/three.module.min.js';
export function createRenderer(options) {
 const canvas=document.createElement('canvas');
 const gl=canvas.getContext('webgl2',options);
 if(gl) return new T.WebGLRenderer({...options,canvas,context:gl});
 const ctx=canvas.getContext('2d',{alpha:true});
 const saved=new WeakMap(), projection=new T.Matrix4(),transform=new T.Matrix4();
 const lightCamera=new T.OrthographicCamera(-9,9,9,-9,.1,65);
 const shadowProjection=new T.Matrix4(),toShadow=new T.Matrix4();
 const S=640,shadow=new Float32Array(S*S);
 let W=1,H=1,frame,rgba,zbuf,ratio=1,sw,sh,depth,clip,lighting;
 const receiver=new T.Vector3(),sunDir=new T.Vector3();
 const renderer={
  domElement:canvas,shadowMap:{},software:true,clippingPlanes:[],
  setPixelRatio(value){ratio=Math.min(2,value)},
  setSize(w,h){
   if(!w||!h)return;
   const r=Math.min(ratio,Math.sqrt(1450000/(w*h)));
   W=Math.max(1,Math.round(w*r));H=Math.max(1,Math.round(h*r));
   if(canvas.width===W&&canvas.height===H&&frame)return;
   canvas.width=W;canvas.height=H;
   frame=ctx.createImageData(W,H);rgba=frame.data;zbuf=new Float32Array(W*H);
  },
  render(scene,camera){
   if(!frame)return;
   scene.updateMatrixWorld();camera.updateMatrixWorld();
   const light=scene.children.find(o=>o.isDirectionalLight),opaque=[],clear=[],outlines=[];
   lighting=light.intensity/2.85;
   sunDir.copy(light.position).normalize();
   scene.traverseVisible(o=>{
    if(o.isInstancedMesh)(o.material.transparent?clear:opaque).push(o);
    if(o.isLineSegments)outlines.push(o);
   });
   lightCamera.position.copy(sunDir).multiplyScalar(28);
   lightCamera.lookAt(0,1.8,0);lightCamera.updateMatrixWorld();
   shadowProjection.multiplyMatrices(lightCamera.projectionMatrix,lightCamera.matrixWorldInverse);
   projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
   toShadow.copy(projection).invert().premultiply(shadowProjection);
   clip=renderer.clippingPlanes.length>0;
   const shaded=!camera.isPerspectiveCamera&&lighting>.1;
   if(shaded&&renderer.shadowMap.needsUpdate){
    sw=sh=S;depth=shadow;depth.fill(Infinity);
    for(const m of opaque)if(m.castShadow)mesh(m,shadowProjection,true,false);
    renderer.shadowMap.needsUpdate=false;
   }
   sw=W;sh=H;depth=zbuf;depth.fill(Infinity);rgba.fill(0);
   for(const m of opaque)mesh(m,projection,false,shaded&&m.receiveShadow);
   for(const m of clear)mesh(m,projection,false,false);
   ctx.putImageData(frame,0,0);
   for(const lines of outlines){
    const pos=lines.geometry.attributes.position;
    ctx.beginPath();ctx.lineWidth=Math.max(.8,ratio*.63);
    ctx.strokeStyle='rgba(193,226,248,'+lines.material.opacity+')';
    for(let j=0;j<Math.min(pos.count,lines.geometry.drawRange.count);j++){
     receiver.fromBufferAttribute(pos,j).applyMatrix4(projection);
     const x=(receiver.x+1)*W/2,y=(1-receiver.y)*H/2;
     if(j%2)ctx.lineTo(x,y);else ctx.moveTo(x,y);
    }
    ctx.stroke();
   }
  }
 };
 function triangles(obj){
  if(saved.has(obj))return saved.get(obj);
  const geo=obj.geometry,points=geo.attributes.position,indices=geo.index;
  const count=indices?indices.count:points.count;
  const out=new Float32Array(obj.count*count/3*13),m=new T.Matrix4(),c=new T.Color();
  const vertices=Array.from({length:points.count},()=>new T.Vector3());
  const n=new T.Vector3(),ab=new T.Vector3();
  let at=0;
  for(let i=0;i<obj.count;i++){
   obj.getMatrixAt(i,m);
   for(let j=0;j<points.count;j++)vertices[j].fromBufferAttribute(points,j).applyMatrix4(m);
   if(obj.instanceColor)obj.getColorAt(i,c);
   for(let j=0;j<count;j+=3){
    const a=vertices[indices?indices.getX(j):j],b=vertices[indices?indices.getX(j+1):j+1],d=vertices[indices?indices.getX(j+2):j+2];
    n.subVectors(b,a).cross(ab.subVectors(d,a)).normalize();
    a.toArray(out,at);b.toArray(out,at+3);d.toArray(out,at+6);n.toArray(out,at+9);
    out[at+12]=obj.instanceColor?c.getHex():0;at+=13;
   }
  }
  saved.set(obj,out);return out;
 }
 const vertices=Array.from({length:6},()=>new Float64Array(4)),cutPoints=Array.from({length:6},()=>new Float64Array(4));
 function trim(input,num,output,near){
  let len=0;
  for(let i=0;i<num;i++){
   const a=input[i],b=input[(i+1)%num],da=near?a[2]+a[3]:.05-a[2],db=near?b[2]+b[3]:.05-b[2];
   if(da>=0)output[len++].set(a);
   if((da>=0)!==(db>=0)){
    const t=da/(da-db),p=output[len++];
    for(let k=0;k<4;k++)p[k]=a[k]+(b[k]-a[k])*t;
   }
  }
  return len;
 }
 const white=new T.Color();
 function mesh(obj,proj,shadowPass,shaded){
  const data=triangles(obj),m=transform.multiplyMatrices(proj,obj.matrixWorld).elements;
  const material=obj.material,hex=material.color.getHex(),alpha=material.transparent?material.opacity:1;
  const glow=material.emissiveIntensity,emissive=white.copy(material.emissive).convertLinearToSRGB();
  const tint=lighting<.2?.23:.12;
  for(let i=0;i<data.length;i+=13){
   let poly=vertices,N=3,behind=0;
   for(let k=0;k<3;k++){
    const j=i+k*3,p=poly[k];p[0]=data[j];p[1]=data[j+1];p[2]=data[j+2];p[3]=1;
   }
   if(clip){N=trim(vertices,3,cutPoints,false);if(N<3)continue;poly=cutPoints}
   for(let k=0;k<N;k++){
    const p=poly[k],x=p[0],y=p[1],z=p[2];
    p[0]=m[0]*x+m[4]*y+m[8]*z+m[12];p[1]=m[1]*x+m[5]*y+m[9]*z+m[13];
    p[2]=m[2]*x+m[6]*y+m[10]*z+m[14];p[3]=m[3]*x+m[7]*y+m[11]*z+m[15];
    if(p[2]+p[3]<0)behind++;
   }
   if(behind===N)continue;
   if(behind){N=trim(poly,N,cutPoints,true);poly=cutPoints;if(N<3)continue}
   for(let k=0;k<N;k++){
    const p=poly[k];p[0]=(.5+.5*p[0]/p[3])*sw;p[1]=(.5-.5*p[1]/p[3])*sh;p[2]/=p[3];
   }
   const x=data[i+9],y=data[i+10],z=data[i+11];
   const rgb=data[i+12]||hex;
   const direct=Math.max(0,sunDir.x*x+sunDir.y*y+sunDir.z*z);
   const diffuse=(.53+.18*y+direct*.46+Math.max(0,.4*x-.7*z)*.15)*(.26+.74*Math.sqrt(lighting));
   const warm=Math.max(0,1-lighting);
   const r=(rgb>>16)*(diffuse-tint*warm)+emissive.r*glow*110;
   const g=(rgb>>8&255)*diffuse+emissive.g*glow*110;
   const b=(rgb&255)*(diffuse+.08*warm)+emissive.b*glow*110;
   for(let k=1;k<N-1;k++)raster(poly[0],poly[k],poly[k+1],r,g,b,alpha,shadowPass,shaded&&direct>0);
  }
 }
 function raster(a,b,c,r,g,blue,alpha,shadowPass,shaded){
  const x0=a[0],y0=a[1],x1=b[0],y1=b[1],x2=c[0],y2=c[1];
  const dx1=x1-x0,dx2=x2-x0,dy1=y1-y0,dy2=y2-y0,area=dx1*dy2-dx2*dy1;
  if(area>=-.000001)return;
  const yMin=Math.max(0,Math.ceil(Math.min(y0,y1,y2)-.5)),yMax=Math.min(sh-1,Math.floor(Math.max(y0,y1,y2)-.5));
  if(yMin>yMax||Math.max(x0,x1,x2)<0||Math.min(x0,x1,x2)>=sw)return;
  const dz1=b[2]-a[2],dz2=c[2]-a[2],sx=(dy2*dz1-dy1*dz2)/area,sy=(dx1*dz2-dx2*dz1)/area;
  const t=toShadow.elements,inv=1-alpha;
  for(let y=yMin;y<=yMax;y++){
   const v=y+.5,h0=(v>=y0)!==(v>=y1),h1=(v>=y1)!==(v>=y2);
   if(!h0&&!h1)continue;
   const ax=h0?x0+(v-y0)*dx1/dy1:x0+(v-y0)*dx2/dy2;
   const bx=h1?x1+(v-y1)*(x2-x1)/(y2-y1):x0+(v-y0)*dx2/dy2;
   const lo=Math.max(0,Math.ceil(Math.min(ax,bx)-.5)),hi=Math.min(sw-1,Math.floor(Math.max(ax,bx)-.5));
   let dz=a[2]+(lo+.5-x0)*sx+(v-y0)*sy;
   for(let x=lo,idx=y*sw+lo;x<=hi;x++,idx++,dz+=sx){
    if(dz>=depth[idx]||dz< -1||dz>1)continue;
    if(alpha===1)depth[idx]=dz;
    if(shadowPass)continue;
    let intensity=1;
    if(shaded){
     const u=(x+.5)*2/W-1,wy=1-v*2/H;
     const tx=(1+t[0]*u+t[4]*wy+t[8]*dz+t[12])*S*.5;
     const ty=(1-t[1]*u-t[5]*wy-t[9]*dz-t[13])*S*.5;
     const occluder=t[2]*u+t[6]*wy+t[10]*dz+t[14]-.002;
     const j=(tx|0)+(ty|0)*S;
     if(shadow[j]<occluder)intensity=.70;
    }
    const ptr=idx*4;
    if(alpha===1||rgba[ptr+3]===0){
     rgba[ptr]=r*intensity;rgba[ptr+1]=g*intensity;rgba[ptr+2]=blue*intensity;rgba[ptr+3]=255*alpha;
    }else{
     rgba[ptr]=r*alpha+rgba[ptr]*inv;rgba[ptr+1]=g*alpha+rgba[ptr+1]*inv;rgba[ptr+2]=blue*alpha+rgba[ptr+2]*inv;
    }
   }
  }
 }
 return renderer;
}
