type Pose={x:number;y:number;r:number};
export function createReviewsOrbit(){
 let phase=0,last=0;
 return (root:HTMLElement,base:Pose,now:number,w:number,h:number):Pose=>{
  const r=root.getBoundingClientRect(),header=document.getElementById('site-header')?.getBoundingClientRect().bottom??52;
  const goal=Math.max(0,Math.min(1,(h-r.top)/(h-header)));
  const dt=last?Math.min(.05,(now-last)/1000):0;last=now;
  phase+=Math.max(-dt/(2.3/.7/.75),Math.min(dt/(2.3/.7/.75),goal-phase));
  if(Math.abs(phase-goal)<.0001)phase=goal;
  if(phase===0||r.bottom<header)return base;
  const services=document.querySelector<HTMLElement>('.liquid-services');
  const radius=Math.min(112,Math.max(72,(services?.getBoundingClientRect().height??772)*.145));
  const right=Math.min(w,r.right)-32-radius,top=Math.max(header+radius+16,r.top+radius+16);
  const endY=Math.min(h,r.bottom)-32-radius;
  const left=Math.max(r.left+32+radius,32+radius);
  const points=[{x:right,y:top},{x:w*.72,y:top+radius*.3},{x:w*.32,y:top+radius*.2},{x:left+radius*.5,y:top+radius},{x:left,y:top+(endY-top)*.55},{x:left+radius,y:endY-radius*.2},{x:w*.5,y:endY},{x:right,y:endY}];
  const t=phase*phase*(3-2*phase),q=t*(points.length-1),i=Math.min(points.length-2,Math.floor(q)),k=q-i;
  const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(points.length-1,i+2)];
  const curve=(key:'x'|'y')=>.5*(2*b[key]+(-a[key]+c[key])*k+(2*a[key]-5*b[key]+4*c[key]-d[key])*k*k+(-a[key]+3*b[key]-3*c[key]+d[key])*k*k*k);
  return {x:phase===1?right:curve('x'),y:phase===1?endY:curve('y'),r:radius};
 };
}

