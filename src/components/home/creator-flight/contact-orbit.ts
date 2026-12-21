type Pose={x:number;y:number;r:number};
export function createContactOrbit(){
 let phase=0,last=0;
 return (root:HTMLElement,base:Pose,now:number,w:number,h:number)=>{
  const r=root.getBoundingClientRect(),header=document.getElementById('site-header')?.getBoundingClientRect().bottom??52;
  const goal=Math.max(0,Math.min(1,(h-r.top)/(h-header)));
  const dt=last?Math.min(.05,(now-last)/1000):0;last=now;
  phase+=Math.max(-dt/(2.3/.7/.75),Math.min(dt/(2.3/.7/.75),goal-phase));
  if(Math.abs(phase-goal)<.0001)phase=goal;
  const form=root.querySelector<HTMLElement>('.cta-form')?.getBoundingClientRect();
  const button=root.querySelector<HTMLElement>('.cta-submit')?.getBoundingClientRect();
  if(!form||!button||phase===0||r.bottom<header)return {pose:base,alpha:1,active:false};
  const services=document.querySelector<HTMLElement>('.liquid-services');
  const radius=Math.min(112,Math.max(72,(services?.getBoundingClientRect().height??772)*.145));
  const left=Math.max(32+radius,form.left-radius-24),top=Math.max(header+radius+16,r.top+radius+16);
  const bottom=Math.min(h-radius-32,form.bottom+radius+16);
  const endX=button.left+button.width/2,endY=button.top+button.height/2;
  const points=[{x:w*.87,y:top},{x:w*.68,y:top+radius*.2},{x:form.left+form.width*.25,y:top},{x:left,y:top+radius},{x:left,y:form.top+form.height*.65},{x:left+radius,y:bottom},{x:endX-radius,y:bottom},{x:endX,y:endY}];
  const travel=Math.min(1,phase/.82),t=travel*travel*(3-2*travel),q=t*(points.length-1),i=Math.min(points.length-2,Math.floor(q)),k=q-i;
  const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(points.length-1,i+2)];
  const curve=(key:'x'|'y')=>.5*(2*b[key]+(-a[key]+c[key])*k+(2*a[key]-5*b[key]+4*c[key]-d[key])*k*k+(-a[key]+3*b[key]-3*c[key]+d[key])*k*k*k);
  const fade=Math.max(0,Math.min(1,(phase-.86)/.14));
  return {pose:{x:travel===1?endX:curve('x'),y:travel===1?endY:curve('y'),r:radius},alpha:1-fade*fade*(3-2*fade),active:true};
 };
}
