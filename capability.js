// Keep the hardware check off the main thread. Only a boolean leaves this worker.
let manual=true;
try{
 const gl=new OffscreenCanvas(1,1).getContext('webgl2',{failIfMajorPerformanceCaveat:true,powerPreference:'low-power'});
 if(gl){
  const info=gl.getExtension('WEBGL_debug_renderer_info');
  manual=!!(info&&/software|swiftshader|llvmpipe|softpipe/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
 }
}catch{}
postMessage(manual);
