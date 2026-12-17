const clamp=(n:number)=>Math.max(0,Math.min(1,n));
const ease=(n:number)=>{const t=clamp(n);return t*t*(3-2*t);};
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
/** A reversible passage through the clear right gutter of the desktop biography. */
export function aboutFlightPose(pose:{x:number;y:number;r:number},bounds:{right:number;top:number;bottom:number;width:number},width:number,height:number){
 if(width<=1000)return pose;
 const weight=ease((height*1.2-bounds.top)/(height*.35))*ease((bounds.bottom+height*.2)/(height*.3));
 const radius=Math.min(48,Math.max(28,bounds.width*.023));
 return {x:mix(pose.x,bounds.right-radius-10,weight),y:mix(pose.y,height*.87,weight),r:mix(pose.r,radius,weight)};
}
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
