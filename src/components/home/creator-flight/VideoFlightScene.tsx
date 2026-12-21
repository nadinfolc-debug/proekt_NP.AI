import {useEffect,useRef,useState} from "react";
import {createPortal} from "react-dom";
import {asset} from "../../../lib/asset";
import {getGsap} from '../../../lib/gsap';
import {aboutFlightPose,flightLayout,flightPose} from './flight-motion';
import "./video-flight.css";
import { createAboutOrbit } from './about-orbit';
import { createFaqOrbit } from './faq-orbit';
import { createReviewsOrbit } from './reviews-orbit';
import { createContactOrbit } from './contact-orbit';

type Track={width:number;height:number;duration:number;samples:number[][]};
type Tracks={desktop:Track;mobile:Track};
const rootPath="media/creator-flight/";
const mediaRevision="?v=creator-stream-2";
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
const smooth=(a:number,b:number,x:number)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
function anchor(track:Track,time:number){
 const t=time%track.duration,list=track.samples;
 let i=0;while(i<list.length-2&&list[i+1][0]<t)i++;
 const a=list[i],b=list[Math.min(i+1,list.length-1)],k=clamp((t-a[0])/Math.max(.001,b[0]-a[0]));
 return {x:mix(a[1],b[1],k),y:mix(a[2],b[2],k),r:mix(a[3],b[3],k)};
}

/** Only composites the supplied films. No generated models, geometry or trails. */
export default function VideoFlightScene({paused}:{paused:boolean}){
 const [mobile,setMobile]=useState(()=>typeof window!=="undefined"&&matchMedia("(max-width:860px)").matches);
 const [vertical,setVertical]=useState(()=>typeof window!=="undefined"&&matchMedia("(max-aspect-ratio:1/1)").matches);
 const [reduced,setReduced]=useState(()=>typeof window!=="undefined"&&matchMedia("(prefers-reduced-motion:reduce)").matches);
 const layer=useRef<HTMLDivElement>(null),raw=useRef<HTMLVideoElement>(null),orb=useRef<HTMLCanvasElement>(null);
 const pausedRef=useRef(paused);pausedRef.current=paused;
 const name=vertical?"mobile":"desktop";
 useEffect(()=>{
  const size=matchMedia("(max-width:860px)"),format=matchMedia("(max-aspect-ratio:1/1)"),motion=matchMedia("(prefers-reduced-motion:reduce)");
  const resize=()=>{setMobile(size.matches);setVertical(format.matches);},reduce=()=>setReduced(motion.matches);
  size.addEventListener("change",resize);format.addEventListener("change",resize);motion.addEventListener("change",reduce);
  return()=>{size.removeEventListener("change",resize);format.removeEventListener("change",resize);motion.removeEventListener("change",reduce);};
 },[]);
 useEffect(()=>{
  if(!layer.current||!raw.current)return;
  const wrapper=layer.current,bg=raw.current,hero=wrapper.closest<HTMLElement>(".hero")!;
  hero.dataset.videoFlight="true";
  wrapper.dataset.ready="false";
  let disposed=false,raf=0,last=0,lastDraw=0,targetScroll=scrollY;
  let bufferedOnce=false;
  const webm=!!bg.canPlayType('video/webm; codecs="vp9"');
  const mobileVideo=window.innerWidth<=1000;
  bg.muted=true;bg.defaultMuted=true;bg.playsInline=true;
  bg.setAttribute('muted','');bg.setAttribute('playsinline','');bg.setAttribute('webkit-playsinline','');
  bg.autoplay=!reduced;
  bg.src=asset(mobileVideo?`${rootPath}mobile-medium.mp4`:`${rootPath}${name}-balanced.${webm?'webm':'mp4'}`)+mediaRevision;
  const backgroundFallback=()=>{if(bg.currentSrc.includes('.webm')){bg.src=asset(`${rootPath}${name}-balanced.mp4`)+mediaRevision;bg.load();}};
  bg.addEventListener("error",backgroundFallback);
  if(!reduced)bg.load();
  // Phones use only the native video decoder: no tracking fetch, second video,
  // canvas alpha decoding or perpetual layout/animation loop.
  if(mobileVideo){
   let visible=true;
   const sync=()=>{
    if(!visible||document.hidden||pausedRef.current||reduced||document.body.style.overflow==='hidden')bg.pause();
    else void bg.play().catch(()=>{});
   };
   const playing=()=>{wrapper.dataset.ready='true';};
   const view=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:.05});view.observe(hero);
   const menu=new MutationObserver(sync);menu.observe(document.body,{attributes:true,attributeFilter:['style']});
   bg.addEventListener('loadeddata',sync);bg.addEventListener('playing',playing);
   document.addEventListener('visibilitychange',sync);
   window.addEventListener('touchstart',sync,{passive:true});
   if(orb.current)orb.current.style.opacity='0';
   return()=>{view.disconnect();menu.disconnect();bg.pause();bg.removeEventListener('loadeddata',sync);bg.removeEventListener('playing',playing);bg.removeEventListener('error',backgroundFallback);document.removeEventListener('visibilitychange',sync);window.removeEventListener('touchstart',sync);};
  }
  let tracks:Tracks|null=null,wasPaused=true,sourcePacked=false,alphaChecked=false,sourceAssigned=false;
  const isolated=document.createElement("video");
  const supportsAlpha=!!isolated.canPlayType('video/webm; codecs="vp9"');
  sourcePacked=!supportsAlpha;
  isolated.loop=true;isolated.muted=true;isolated.playsInline=true;isolated.preload=reduced?"none":"auto";
  isolated.setAttribute("playsinline","");
  const size=mobileVideo?128:256;
  const probe=document.createElement("canvas");probe.width=probe.height=1;
  const probeContext=probe.getContext("2d",{willReadFrequently:true})!;
  const packed=document.createElement("canvas");packed.width=size*2;packed.height=size;
  const packedContext=packed.getContext("2d",{willReadFrequently:true})!;
  const decoded=document.createElement("canvas");decoded.width=decoded.height=size;
  const decodedContext=decoded.getContext("2d")!;
  const decodedPixels=decodedContext.createImageData(size,size);
  const ctx=orb.current?.getContext("2d");
  if(orb.current){orb.current.width=orb.current.height=size;}
  let currentScroll=scrollY,layoutDirty=true;
  const aboutOrbit=createAboutOrbit();
  const faqOrbit=createFaqOrbit();
  const reviewsOrbit=createReviewsOrbit();
  const contactOrbit=createContactOrbit();
  let projectAlpha=1;
  let orbitProgress=0;
  const slot=hero.parentElement!,services=document.querySelector<HTMLElement>('.liquid-services'),about=document.querySelector<HTMLElement>('.flow-about');
  let layout=flightLayout(0,innerHeight*.38,innerHeight,innerHeight*2,innerHeight);
  const invalidate=()=>{layoutDirty=true;};
  const observer=new ResizeObserver(invalidate);observer.observe(slot);observer.observe(hero);if(services)observer.observe(services);
  window.addEventListener('resize',invalidate);document.fonts?.addEventListener('loadingdone',invalidate);
  const {ScrollTrigger}=getGsap();ScrollTrigger.addEventListener('refresh',invalidate);
  const videos=[bg,isolated];
  const playPending=new WeakSet<HTMLVideoElement>();
  const play=(v:HTMLVideoElement)=>{if(v.paused&&!playPending.has(v)){playPending.add(v);void v.play().catch(()=>{}).finally(()=>playPending.delete(v));}};
  const startMobile=()=>{if(mobileVideo&&!reduced&&!pausedRef.current)play(bg);};
  bg.addEventListener('loadeddata',startMobile);bg.addEventListener('canplay',startMobile);
  window.addEventListener('pointerdown',startMobile,{passive:true});
  window.addEventListener('touchstart',startMobile,{passive:true});
  const loadOrb=()=>{
   if(disposed||reduced||sourceAssigned||(!bufferedOnce&&hero.getBoundingClientRect().bottom>0))return;
   sourceAssigned=true;
   isolated.src=asset(rootPath+(sourcePacked?"sphere-packed-lite.mp4":"sphere-alpha-lite.webm"))+mediaRevision;
   isolated.load();
  };
  const ready=()=>{wrapper.dataset.ready="true";};bg.addEventListener("playing",ready);
  const fallback=()=>{if(sourcePacked)return;sourcePacked=true;alphaChecked=true;sourceAssigned=false;loadOrb();};
  isolated.addEventListener("error",fallback);
  void fetch(asset(rootPath+"tracks.json")).then(r=>{if(!r.ok)throw new Error("tracks unavailable");return r.json();}).then((value:Tracks)=>{if(!disposed)tracks=value;}).catch(()=>{wrapper.dataset.flightError="tracking-unavailable";});
  const scroll=()=>{targetScroll=scrollY;if(targetScroll>.5)loadOrb();};window.addEventListener("scroll",scroll,{passive:true});
  const visibility=()=>{if(document.hidden){videos.forEach(v=>v.pause());cancelAnimationFrame(raf);raf=0;last=0;}else if(!raf)raf=requestAnimationFrame(tick);};
  document.addEventListener("visibilitychange",visibility);
  function isolatedFrame():CanvasImageSource{
   if(!sourcePacked)return isolated;
   packedContext.drawImage(isolated,0,0,isolated.videoWidth,isolated.videoHeight,0,0,size*2,size);
   const src=packedContext.getImageData(0,0,size*2,size).data,out=decodedPixels;
   for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const s=(y*size*2+x)*4,d=(y*size+x)*4;
    out.data[d]=src[s];out.data[d+1]=src[s+1];out.data[d+2]=src[s+2];out.data[d+3]=src[s+size*4];
   }
   decodedContext.putImageData(out,0,0);return decoded;
  }
  function tick(now:number){
   raf=0;if(disposed||document.hidden)return;
   // Native video plays independently; mobile canvas/layout work needs only 20fps.
   if(mobileVideo&&last&&now-last<50){raf=requestAnimationFrame(tick);return;}
   const dt=last?Math.min((now-last)/1000,.05):.016;last=now;
   const bounds=hero.getBoundingClientRect(),h=innerHeight,w=innerWidth;
   const backgroundVisible=bounds.bottom>0&&bounds.top<h;
   // Download the short loop once before playback: no repeated network stalls mid-film.
   if(!bufferedOnce&&Number.isFinite(bg.duration)&&bg.duration>0){
    for(let i=0;i<bg.buffered.length;i++)if(bg.buffered.start(i)<.1&&bg.buffered.end(i)>=bg.duration-.1)bufferedOnce=true;
   }
   if(bufferedOnce)loadOrb();
   if(layoutDirty){
    const slotBounds=slot.getBoundingClientRect(),serviceBounds=services?.getBoundingClientRect();
    layout=flightLayout(slotBounds.top+scrollY,slot.offsetHeight-hero.offsetHeight,serviceBounds?serviceBounds.top+scrollY:h,serviceBounds?serviceBounds.bottom+scrollY:h*2,h);
    layoutDirty=false;
   }
   currentScroll=mix(currentScroll,targetScroll,1-Math.exp(-dt*8));
   if(Math.abs(currentScroll-targetScroll)<.05)currentScroll=targetScroll;
   const travel=Math.max(0,currentScroll-layout.start);
   const contact=document.getElementById("discuss"),contactTop=contact?.getBoundingClientRect().top??h*10;
   const orbVisible=travel>.5&&(w>1000?contactTop> -h:contactTop>h*.15);
   if(mobileVideo&&!orbVisible&&orb.current)orb.current.style.opacity='0';
   if(orbVisible)loadOrb();
   const shouldPause=pausedRef.current||reduced;
   if(shouldPause){if(!wasPaused)videos.forEach(v=>v.pause());}
   else{if(backgroundVisible&&(w<=1000?bg.readyState>=2:bufferedOnce)){play(bg);}else{bg.pause();}if(orbVisible&&sourceAssigned){play(isolated);}else{isolated.pause();}}
   wasPaused=shouldPause;
   if(!reduced&&tracks&&ctx&&orb.current&&(!mobileVideo||orbVisible)){
    const track=tracks[name],a=anchor(track,bg.currentTime);
    const scale=Math.max(bounds.width/track.width,bounds.height/track.height);
    // Match the top-aligned cover crop, preserving her head without letterboxing.
    const left=bounds.left+(bounds.width-track.width*scale)/2,top=bounds.top;
    const handX=left+a.x*track.width*scale,handY=top+a.y*track.height*scale,handR=a.r*track.width*scale*1.16;
    const pose=flightPose(currentScroll,layout,{x:handX,y:handY,r:handR},w,h,mobile);
    let currentX=pose.x,currentY=pose.y,currentR=pose.r;
    // Dock the existing travelling canvas in the desktop services orbit only.
    // Outside this section the original flight pose is unchanged.
    const orbit=services?.querySelector<HTMLElement>('.services-orbit-center');
    if(w>1000&&services&&orbit){
     const serviceBounds=services.getBoundingClientRect(),center=orbit.getBoundingClientRect();
     const scrollLag=scrollY-currentScroll;
     const orbitWeight=smooth(h*.85,h*.15,serviceBounds.top+scrollLag)*smooth(h*.05,h*.6,serviceBounds.bottom+scrollLag);
     currentX=mix(currentX,center.left,orbitWeight);
     currentY=mix(currentY,center.top+scrollLag,orbitWeight);
     currentR=mix(currentR,Math.min(112,Math.max(72,serviceBounds.height*.145)),orbitWeight);
    }
    let projectWeight=0;
    if(w>1000&&services){
     const projects=document.querySelector<HTMLElement>('.liquid-projects');
     const center=services.querySelector<HTMLElement>('.services-orbit-center');
     if(projects&&center){
      const pr=projects.getBoundingClientRect(),sr=services.getBoundingClientRect();
      const lag=scrollY-currentScroll,header=document.getElementById('site-header')?.getBoundingClientRect().bottom??52;
      const progress=smooth(h,header,pr.top+lag);
      orbitProgress+=Math.max(-dt/(2.3/.7/.75),Math.min(dt/(2.3/.7/.75),progress-orbitProgress));
      if(Math.abs(orbitProgress-progress)<.0001)orbitProgress=progress;
      const exit=about?smooth(h*.85,h*.15,about.getBoundingClientRect().top+lag):0;
      projectWeight=progress*(1-exit);
      if((progress>0||orbitProgress>0)&&exit<1){
       const baseR=Math.min(112,Math.max(72,sr.height*.145));
       const endR=baseR,endX=Math.min(w,pr.right)-32-endR;
       const endY=Math.min(h,pr.bottom+lag)-40-endR;
       const flightR=baseR;
       // Stable section-relative waypoints; carousel springs must never steer the orb.
       const left=pr.left+32+flightR;
       const top=Math.max(header+flightR+16,pr.top+lag+flightR+16);
       const bottom=Math.min(h-flightR-40,pr.bottom+lag-flightR-40);
       const startY=top;
       const points=[{x:w*.58,y:startY},{x:w*.42,y:top+flightR*.35},{x:left+flightR,y:top+flightR*.7},{x:left,y:mix(top,bottom,.55)},{x:left+flightR*.6,y:bottom-flightR*.2},{x:w*.48,y:bottom},{x:endX,y:endY}];
       const t=orbitProgress*orbitProgress*(3-2*orbitProgress);
       const segment=Math.min(points.length-2,Math.floor(t*(points.length-1)));
       const k=t*(points.length-1)-segment;
       const a=points[Math.max(0,segment-1)],b=points[segment],c=points[segment+1],d=points[Math.min(points.length-1,segment+2)];
       const curve=(v:'x'|'y')=>.5*((2*b[v])+(-a[v]+c[v])*k+(2*a[v]-5*b[v]+4*c[v]-d[v])*k*k+(-a[v]+3*b[v]-3*c[v]+d[v])*k*k*k);
       const x=orbitProgress===1?endX:curve('x'),y=orbitProgress===1?endY:curve('y');
       currentX=mix(currentX,x,1-exit);currentY=mix(currentY,y,1-exit);
       currentR=mix(currentR,baseR,1-exit);
       const hidden=!!projects.querySelector('.gallery-category-view')||!!document.querySelector('[role="dialog"]');
       projectAlpha=mix(projectAlpha,hidden?0:1,1-Math.exp(-dt*7));
      }
     }
    }
    let occlusion:ReturnType<typeof aboutOrbit.update>|null=null;
    if(w>1000&&about&&about.getBoundingClientRect().top<innerHeight*.7){
     const rect=about.getBoundingClientRect(),lag=scrollY-currentScroll;
     const passage=aboutFlightPose({x:currentX,y:currentY,r:currentR},{right:rect.right,top:rect.top+lag,bottom:rect.bottom+lag,width:rect.width},w,h);
     currentX=passage.x;currentY=passage.y;currentR=passage.r;
     occlusion=aboutOrbit.update(about,{x:currentX,y:currentY,r:currentR},now,w,h);
     currentX=occlusion.pose.x;currentY=occlusion.pose.y;currentR=occlusion.pose.r;
    }
    const faq=document.querySelector<HTMLElement>('.flow-faq');
    if(w>1000&&faq){
     const next=faqOrbit(faq,{x:currentX,y:currentY,r:currentR},now,w,h);
     currentX=next.x;currentY=next.y;currentR=next.r;
    }
    const reviews=document.querySelector<HTMLElement>('.flow-reviews');
    if(w>1000&&reviews){
     const next=reviewsOrbit(reviews,{x:currentX,y:currentY,r:currentR},now,w,h);
     currentX=next.x;currentY=next.y;currentR=next.r;
    }
    const finale=w>1000&&contact?contactOrbit(contact,{x:currentX,y:currentY,r:currentR},now,w,h):null;
    if(finale?.active){currentX=finale.pose.x;currentY=finale.pose.y;currentR=finale.pose.r;}
    // The original sphere stays in her hands. A separate glass sphere emerges on scroll.
    const separation=Math.hypot(currentX-handX,currentY-handY)/Math.max(1,handR,currentR);
    const handoff=isolated.readyState>=2?smooth(.15,.85,separation)*smooth(0,.18,pose.departure):0;
    const fadeBeforeForm=finale?.active?finale.alpha:smooth(h*.15,h*.85,contactTop);
    orb.current.style.opacity=String(handoff*fadeBeforeForm*mix(1,projectAlpha,projectWeight));
    orb.current.style.width=orb.current.style.height=`${currentR*2}px`;
    orb.current.style.transform=`translate3d(${currentX-currentR}px,${currentY-currentR}px,0)`;
    wrapper.dataset.flight=pose.progress.toFixed(4);wrapper.dataset.handoff=handoff.toFixed(3);wrapper.dataset.orbMode=sourcePacked?"packed":"alpha";
    if(now-lastDraw>=1000/30-1&&handoff>.001){
     lastDraw=now;ctx.clearRect(0,0,size,size);ctx.globalCompositeOperation="source-over";
     if(!alphaChecked&&!sourcePacked){probeContext.clearRect(0,0,1,1);probeContext.drawImage(isolated,0,0,1,1,0,0,1,1);alphaChecked=true;if(probeContext.getImageData(0,0,1,1).data[3]>32)fallback();}
     if(isolated.readyState>=2)ctx.drawImage(isolatedFrame(),0,0,size,size);
     if(occlusion?.behind&&occlusion.portrait?.complete){const r=occlusion.portrait.getBoundingClientRect();ctx.globalCompositeOperation='destination-out';ctx.drawImage(occlusion.portrait,(r.left-currentX+currentR)/currentR/2*size,(r.top-currentY+currentR)/currentR/2*size,r.width/currentR/2*size,r.height/currentR/2*size);}
     ctx.globalAlpha=1;ctx.globalCompositeOperation="source-over";
    }
   }
   raf=requestAnimationFrame(tick);
  }
  if(!reduced){videos.forEach(v=>{v.muted=true;v.playsInline=true;});raf=requestAnimationFrame(tick);}else{videos.forEach(v=>v.pause());wrapper.dataset.ready="false";}
  return()=>{bg.removeEventListener("loadeddata",startMobile);bg.removeEventListener("canplay",startMobile);window.removeEventListener("pointerdown",startMobile);window.removeEventListener("touchstart",startMobile);aboutOrbit.dispose();disposed=true;cancelAnimationFrame(raf);observer.disconnect();window.removeEventListener('resize',invalidate);document.fonts?.removeEventListener('loadingdone',invalidate);ScrollTrigger.removeEventListener('refresh',invalidate);window.removeEventListener("scroll",scroll);document.removeEventListener("visibilitychange",visibility);bg.removeEventListener("playing",ready);bg.removeEventListener("error",backgroundFallback);isolated.removeEventListener("error",fallback);videos.forEach(v=>v.pause());isolated.removeAttribute("src");isolated.load();delete hero.dataset.videoFlight;};
 },[mobile,vertical,reduced]);
 return <>
  <div ref={layer} className="video-flight" aria-hidden="true" data-ready="false" data-background="original">
   {!import.meta.env.SSR&&<video ref={raw} className="flight-background flight-background--original" poster={asset(`${rootPath}${name}-poster.webp`)} muted playsInline loop preload={reduced?"none":"auto"}/>}
   <picture className="flight-still"><source media="(max-aspect-ratio:1/1)" srcSet={asset(`${rootPath}mobile-poster.webp`)}/><img src={asset(`${rootPath}desktop-poster.webp`)} width={1278} height={720} fetchPriority="high" alt=""/></picture>
  </div>
  {!import.meta.env.SSR&&!reduced?createPortal(<canvas ref={orb} className="flight-orb" aria-hidden="true"/>,document.body):null}
 </>;
}


