import { useEffect } from 'react';
import { getGsap } from './gsap';

/** Wheel gestures move one adjacent screen; oversized screens keep native scrolling. */
export function useDesktopPaging() {
 useEffect(()=>{
  const {gsap}=getGsap(),media=gsap.matchMedia();
  media.add('(min-width:1001px) and (prefers-reduced-motion:no-preference)',()=>{
   const html=document.documentElement;html.dataset.desktopPaging='true';
   let tween:ReturnType<typeof gsap.to>|null=null,lastWheel=0,total=0,lastDirection=0;
   let gestureConsumed=false;
   const stop=()=>{tween?.kill();tween=null;total=0;};
   const excluded=(target:EventTarget|null)=>target instanceof Element&&!!target.closest('input,textarea,select,[contenteditable="true"],[role="dialog"],.service-modal-layer,.gallery-category-view');
   const wheel=(event:WheelEvent)=>{
    if(event.ctrlKey||event.metaKey||Math.abs(event.deltaX)>Math.abs(event.deltaY)||excluded(event.target)||document.querySelector('[role="dialog"]')||getComputedStyle(document.body).overflow==='hidden')return;
    const now=performance.now(),direction=Math.sign(event.deltaY);if(!direction)return;
    if(now-lastWheel>180){gestureConsumed=false;total=0;}
    lastWheel=now;
    if(tween||gestureConsumed){event.preventDefault();return;}
    if(direction!==lastDirection)total=0;lastDirection=direction;
    const header=document.getElementById('site-header')?.getBoundingClientRect().bottom??52;
    const available=innerHeight-header;
    const panels=Array.from(document.querySelectorAll<HTMLElement>('.flow-page .flow-panel'));
    const positions=panels.map((panel,index)=>({panel,index,top:Math.max(0,scrollY+panel.getBoundingClientRect().top-header),height:panel.getBoundingClientRect().height}));
    let index=0;positions.forEach((p,i)=>{if(scrollY>=p.top-3)index=i;});
    const current=positions[index];if(!current)return;
    const inside=scrollY-current.top;
    const long=current.height>available+8;
    if(long&&((direction>0&&inside<current.height-available-3)||(direction<0&&inside>3)))return;
    if(index===positions.length-1&&direction>0)return;
    if(scrollY>current.top+current.height-available+12&&index===positions.length-1)return;
    event.preventDefault();total+=Math.abs(event.deltaY)*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1);
    if(total<18)return;
    let next=direction>0?index+1:index-1;
    if(direction<0&&inside>8)next=index;
    const destination=positions[next];if(!destination)return;
    let end=destination.top;
    if(direction<0&&next!==index&&destination.height>available+8)end+=destination.height-available;
    gestureConsumed=true;total=0;
    const state={y:scrollY};
    tween=gsap.to(state,{y:end,duration:1.2,ease:'power2.inOut',onUpdate:()=>window.scrollTo({top:state.y,behavior:'instant' as ScrollBehavior}),onComplete:()=>{tween=null;},onInterrupt:()=>{tween=null;}});
   };
   const interrupt=(event:Event)=>{if(event.type==='keydown'){const key=(event as KeyboardEvent).key;if(!['ArrowDown','ArrowUp','PageDown','PageUp','Home','End','Escape',' '].includes(key))return;}stop();gestureConsumed=false;};
   window.addEventListener('wheel',wheel,{passive:false});
   window.addEventListener('pointerdown',interrupt);window.addEventListener('keydown',interrupt);window.addEventListener('resize',interrupt);
   return()=>{stop();delete html.dataset.desktopPaging;window.removeEventListener('wheel',wheel);window.removeEventListener('pointerdown',interrupt);window.removeEventListener('keydown',interrupt);window.removeEventListener('resize',interrupt);};
  });return()=>media.revert();
 },[]);
}
