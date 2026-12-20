import { useEffect } from 'react';
import { getGsap } from '../../lib/gsap';
import './liquid-orbit-energy.css';
export function useOrbitEnergy() {
 useEffect(()=>{
  const root=document.querySelector<HTMLElement>('.liquid-services');
  if(!root)return;
  const {gsap}=getGsap();const media=gsap.matchMedia();
  media.add('(min-width:1001px) and (prefers-reduced-motion:no-preference)',()=>{
   const lines=Array.from(root.querySelectorAll<HTMLElement>('.services-orbit-lines span'));
   const icons=Array.from(root.querySelectorAll<HTMLElement>('.service-exhibit'));
   const dots=lines.map(line=>{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.classList.add('orbit-energy');svg.innerHTML='<circle cx="12" cy="12" r="3" fill="#F4F1F8"/><circle cx="8" cy="12" r="2" fill="#D4D5E1" opacity=".65"/><circle cx="4" cy="12" r="1.5" fill="#B5A4F5" opacity=".3"/>';line.append(svg);return svg;});
   let elapsed=0;const fade={value:0};let active=false;
   const tick=(_time:number,delta:number)=>{
    
    elapsed+=Math.min(delta,64)/1000;
    const bounds=root.getBoundingClientRect();const header=document.getElementById('site-header')?.getBoundingClientRect().bottom??52;
    const docked=Math.abs(bounds.top-header)<24&&bounds.bottom>innerHeight*.8;
    if(docked!==active){active=docked;gsap.to(fade,{value:active?1:0,duration:.8,overwrite:true});}
    const points=dots.map((dot,i)=>{
     const a=elapsed/(10+i*3)*Math.PI*2*(i===1?-1:1)+i*2;
     dot.style.left=`${50+50*Math.cos(a)}%`;dot.style.top=`${50+50*Math.sin(a)}%`;
     dot.style.opacity=String(fade.value);dot.style.rotate=`${a*180/Math.PI+90}deg`;
     const r=dot.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};
    });
    icons.forEach(icon=>{const r=icon.getBoundingClientRect();const distance=Math.min(...points.map(p=>Math.hypot(p.x-r.left-r.width/2,p.y-r.top-r.height/2)));icon.style.setProperty('--energy',String(Math.max(0,1-distance/110)*fade.value));});
    root.style.setProperty('--orbit-bob',`${Math.sin(elapsed*Math.PI/3)*6*fade.value}px`);
    root.style.setProperty('--orbit-breath',String((.15+.1*Math.sin(elapsed*Math.PI/3))*fade.value));
   };
   const observer=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){active=false;gsap.ticker.add(tick);}else{active=false;fade.value=0;gsap.ticker.remove(tick);root.style.setProperty('--orbit-bob','0px');dots.forEach(dot=>dot.style.opacity='0');icons.forEach(icon=>icon.style.setProperty('--energy','0'));} });observer.observe(root);
   return()=>{observer.disconnect();gsap.ticker.remove(tick);gsap.killTweensOf(fade);dots.forEach(dot=>dot.remove());icons.forEach(icon=>icon.style.removeProperty('--energy'));root.style.removeProperty('--orbit-bob');root.style.removeProperty('--orbit-breath');};
  });return()=>media.revert();
 },[]);
}


