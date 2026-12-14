const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const ease=(n:number)=>{const t=clamp(n);return t*t*(3-2*t);};
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
export type FlightLayout={start:number;releaseEnd:number;end:number};
export function flightLayout(heroStart:number,heldHeight:number,servicesTop:number,servicesBottom:number,height:number):FlightLayout{
 const start=heroStart+1;
 // Complete departure while the first screen is still pinned. Its moving top must
 // never pull the departing sphere back upward when the following section changes.
 const hold=Math.max(height*.12,heldHeight-16);
 const releaseEnd=start+Math.max(48,Math.min(height*.36,hold,Math.max(48,servicesTop-heroStart-height*.62)));
 return {start,releaseEnd,end:Math.max(releaseEnd+height*.35,servicesBottom-height*.2)};
}
export function flightPose(scroll:number,layout:FlightLayout,hand:{x:number;y:number;r:number},width:number,height:number,mobile:boolean){
 const departure=ease((scroll-layout.start)/(layout.releaseEnd-layout.start));
 const progress=clamp((scroll-layout.start)/(layout.end-layout.start));
 const radius=mobile?62:112;
 const destinationX=width-(mobile?62:130)-Math.max(18,width*.035)-Math.sin(progress*Math.PI)*width*.035;
 const destinationY=height*(.82+.08*ease((progress-.1)/.9));
 return {x:mix(hand.x,destinationX,departure),y:mix(hand.y,destinationY,departure),r:mix(hand.r,radius,departure),departure,progress};
}
