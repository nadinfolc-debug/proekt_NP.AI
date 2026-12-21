
type Point={x:number;y:number;r:number};
/** The drawn About route, evaluated against stable section and portrait bounds. */
export function createAboutOrbit(){
 let phase=0,lastTime=0;
 return {
 update(root:HTMLElement,base:Point,now:number,width:number,height:number){
  const bounds=root.getBoundingClientRect(),header=document.getElementById('site-header')?.getBoundingClientRect().bottom??52;
  const target=Math.max(0,Math.min(1,(height-bounds.top)/(height-header)));
  const dt=lastTime?Math.min(.05,(now-lastTime)/1000):0;lastTime=now;
  const duration=2.3/.7/.75;
  phase+=Math.max(-dt/duration,Math.min(dt/duration,target-phase));
  if(Math.abs(phase-target)<.0001)phase=target;
  const portrait=root.querySelector<HTMLImageElement>('.about-chair-portrait img');
  const pr=portrait?.getBoundingClientRect();
  const services=document.querySelector<HTMLElement>('.liquid-services');
  const radius=Math.min(112,Math.max(72,(services?.getBoundingClientRect().height??772)*.145));
  if(!pr||phase===0||bounds.bottom<header)return {pose:base,behind:false};
  const upper=Math.max(header+radius+24,bounds.top+bounds.height*.17);
  const left=Math.max(32+radius,pr.left-radius-24);
  const lower=Math.min(height-radius-32,bounds.bottom-radius-32);
  const endX=Math.min(width-radius-32,pr.right+radius*.35);
  const endY=Math.min(height-radius-32,bounds.top+bounds.height*.79);
  const points=[{x:width*.86,y:Math.max(header+radius+16,bounds.top+radius)},
   {x:width*.68,y:upper},{x:pr.left+pr.width*.55,y:upper},
   {x:left,y:upper+radius},{x:left,y:lower-radius},
   {x:pr.left+pr.width*.45,y:lower},{x:endX,y:lower},{x:endX,y:endY}];
  const t=phase*phase*(3-2*phase),scaled=t*(points.length-1);
  const i=Math.min(points.length-2,Math.floor(scaled)),k=scaled-i;
  const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(points.length-1,i+2)];
  const curve=(key:'x'|'y')=>.5*(2*b[key]+(-a[key]+c[key])*k+(2*a[key]-5*b[key]+4*c[key]-d[key])*k*k+(-a[key]+3*b[key]-3*c[key]+d[key])*k*k*k);
  const p={x:phase===1?endX:curve('x'),y:phase===1?endY:curve('y'),r:radius};
  p.x=Math.max(32+radius,Math.min(width-32-radius,p.x));
  p.y=Math.max(header+radius+16,Math.min(height-radius-32,p.y));
  return {pose:p,behind:false,portrait};
 },dispose(){}
 };
}

