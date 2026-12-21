type Point={x:number;y:number;r:number};
export function createAboutOrbit(){
 let enteredAt=0,wasInside=false,last:Point|null=null;
 const trail=document.createElement('canvas');trail.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:23';document.body.append(trail);
 const context=trail.getContext('2d');const samples:Array<{x:number;y:number;t:number}>=[];
 return {
 update(root:HTMLElement,base:Point,now:number,width:number,height:number){
  const bounds=root.getBoundingClientRect(),header=document.getElementById('site-header')?.getBoundingClientRect().bottom??52;
  const inside=bounds.top<height*.7&&bounds.bottom>height*.65;
  if(inside&&!wasInside){enteredAt=now;last={...base};}wasInside=inside;
  const stats=Array.from(root.querySelectorAll<HTMLElement>('.about-bio-stats li'));
  stats.forEach(item=>item.style.setProperty('--sphere-light','0'));
  if(trail.width!==width||trail.height!==height){trail.width=width;trail.height=height;}context?.clearRect(0,0,width,height);
  if(!inside||!last){samples.length=0;return {pose:base,behind:false};}
  const portrait=root.querySelector<HTMLImageElement>('.about-chair-portrait img');const pr=portrait?.getBoundingClientRect();
  const rects=stats.map(item=>item.getBoundingClientRect());if(!pr||rects.length<3)return {pose:base,behind:false};
  const elapsed=(now-enteredAt)/1000,t=Math.min(1,elapsed/5);
  const radius=Math.min(38,base.r),bottom=Math.min(height-radius-40,bounds.bottom-radius-40);
  const points=[last,{x:pr.right+radius+12,y:pr.bottom-pr.height*.26,r:radius},{x:pr.left-radius-12,y:pr.bottom-pr.height*.2,r:radius*.78},{x:pr.right+radius+12,y:pr.bottom-radius,r:radius},...rects.map(r=>({x:r.left+r.width/2,y:r.bottom+radius+10,r:radius})),{x:width-radius-40,y:bottom,r:radius*.8}];
  let p:Point;let behind=false;
  if(elapsed>=3&&elapsed<4.2){const a=(elapsed-3)/1.2*Math.PI*2;const r=rects[2];p={x:r.left+r.width/2+Math.sin(a)*38,y:Math.min(bottom,r.bottom+radius+32)+Math.sin(a*2)*15,r:radius};}
  else {const q=elapsed<1.5?elapsed/1.5*3:elapsed<3?3+(elapsed-1.5)/1.5*3:6+Math.min(1,(elapsed-4.2)/.8);const i=Math.min(points.length-2,Math.max(0,Math.floor(q))),k=Math.max(0,Math.min(1,q-i)),e=k*k*(3-2*k),a=points[i],b=points[i+1];p={x:a.x+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e,r:a.r+(b.r-a.r)*e};behind=elapsed>.5&&elapsed<1.15;}
  p.x=Math.max(32+p.r,Math.min(width-32-p.r,p.x));p.y=Math.max(header+32+p.r,Math.min(height-32-p.r,p.y));
  if(t===1)p.y+=Math.sin(now/1100)*4;
  rects.forEach((r,i)=>{const d=Math.hypot(p.x-r.left-r.width/2,p.y-r.bottom);stats[i].style.setProperty('--sphere-light',String(Math.max(0,1-d/140)));});
  if(elapsed>=3&&elapsed<4.2)samples.push({x:p.x,y:p.y,t:now});while(samples.length&&now-samples[0].t>800)samples.shift();
  if(context)for(let i=1;i<samples.length;i++){const a=samples[i-1],b=samples[i];context.beginPath();context.moveTo(a.x,a.y);context.lineTo(b.x,b.y);context.strokeStyle=`rgba(212,213,225,${.45*(1-(now-b.t)/800)})`;context.lineWidth=1.2;context.stroke();}
  return {pose:p,behind,portrait};
 },dispose(){trail.remove();document.querySelectorAll<HTMLElement>('.about-bio-stats li').forEach(item=>item.style.removeProperty('--sphere-light'));}
 };
}
