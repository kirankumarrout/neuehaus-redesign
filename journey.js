/* Scroll-scrubbed visual sequence from the client-supplied design reference. */
function createDesignJourney(){
 const section=document.querySelector('.design-journey');if(!section)return ()=>{};
 const video=section.querySelector('video'),label=section.querySelector('.journey-label'),counter=section.querySelector('.journey-count'),meter=section.querySelector('.journey-meter i');
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),abort=new AbortController();
 const chapters=[[0,'Form & light'],[.17,'Bold'],[.48,'Confident'],[.64,'Quiet'],[.81,'Engineering as Foundation'],[.92,'Detail as Discipline']];
 const stage=section.querySelector('.journey-stage');const seekFPS=matchMedia('(max-width: 800px)').matches||navigator.connection?.saveData?24:30;
 const events={signal:abort.signal};
 let frame=0,near=false,previous=-1,last=0,position=0,target=0,dirty=true;
 function schedule(){
  if(near&&!frame&&!motion.matches&&!document.hidden)frame=requestAnimationFrame(draw);
 }
 function measure(){dirty=true;schedule()}
 function draw(time){
  frame=0;
  if(!near||motion.matches||document.hidden)return;
  if(dirty){
   const rect=section.getBoundingClientRect();
   target=Math.max(0,Math.min(1,-rect.top/Math.max(1,rect.height-stage.offsetHeight)));
   dirty=false;
  }
  const dt=Math.min(80,time-last);
  last=time;
  position+=(target-position)*(1-Math.exp(-dt/48));
  if(Math.abs(target-position)<.0005)position=target;
  const index=chapters.findLastIndex(([start])=>position>=start);
  if(index!==previous){
   previous=index;
   label.textContent=chapters[index][1];
   counter.textContent=`0${index+1} / 06`;
   section.classList.toggle('journey-light',index>=3);
   label.animate?.([{opacity:.4,transform:'translateY(5px)'},{opacity:1,transform:'none'}],260);
  }
  meter.style.transform=`scaleX(${position})`;
  // Keep just one seek in flight. Drop obsolete frames during a fast swipe.
  if(video.readyState>=1&&Number.isFinite(video.duration)&&video.duration>1/30&&!video.seeking){
   const desired=Math.min(video.duration-1/30,Math.round(position*video.duration*seekFPS)/seekFPS);
   if(Math.abs(desired-video.currentTime)>.016)video.currentTime=desired;
  }
  if(position!==target)schedule();
 }
 function activate(){
  if(!near||motion.matches)return;
  if(!video.hasAttribute('src')){
   video.preload='auto';
   video.src=matchMedia('(max-width: 800px)').matches||navigator.connection?.saveData?video.dataset.small:video.dataset.src;
  }
  measure();
 }
 for(const event of ['loadedmetadata','seeked'])video.addEventListener(event,schedule,events);
 video.addEventListener('error',()=>{
  section.classList.add('journey-failed');
  section.querySelector('.journey-error').hidden=false;
 },events);
 addEventListener('scroll',measure,{passive:true,...events});
 addEventListener('resize',measure,events);
 document.addEventListener('visibilitychange',measure,events);
 motion.addEventListener('change',activate,events);
 const observer=new IntersectionObserver(([entry])=>{
  near=entry.isIntersecting;
  if(near)activate();
 },{rootMargin:'240px 0px'});
 observer.observe(section);
 return ()=>{cancelAnimationFrame(frame);abort.abort();observer.disconnect();video.removeAttribute('src');video.load()};
}
