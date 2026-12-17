import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {transform} from 'esbuild';
const {code}=await transform(readFileSync('src/components/home/creator-flight/flight-motion.ts','utf8'),{loader:'ts',format:'esm'});
const {aboutFlightPose}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
for(const [w,h] of [[1024,768],[1366,768],[1920,1080]]){
 const width=w-15,sectionHeight=width*941/1672,base={x:w-170,y:h*.9,r:112};
 const bounds=top=>({right:width,top,bottom:top+sectionHeight,width});
 assert.deepEqual(aboutFlightPose(base,bounds(h*1.3),w,h),base,'Original path before entry');
 assert.deepEqual(aboutFlightPose(base,bounds(-sectionHeight-h*.3),w,h),base,'Original path after exit');
 const dock=aboutFlightPose(base,bounds(64),w,h);
 assert.ok(dock.x-dock.r>width*.93,'Sphere clears the entire text/stats/button column');
 assert.ok(dock.x+dock.r<width,'Sphere remains inside the viewport');
 let previous;
 for(let top=h*1.3;top>-sectionHeight-h*.3;top-=.5){
  const pose=aboutFlightPose(base,bounds(top),w,h);
  assert.ok(Number.isFinite(pose.x+pose.y+pose.r));
  if(previous)assert.ok(Math.hypot(pose.x-previous.x,pose.y-previous.y,pose.r-previous.r)<2,'No position or size jumps');
  previous=pose;
 }
 console.log(`PASS ${w}x${h}: clear content corridor, continuous entry/exit, unchanged outside section`);
}
const mobile={x:300,y:700,r:62};
assert.deepEqual(aboutFlightPose(mobile,{right:390,width:390,top:64,bottom:1000},390,844),mobile);
console.log('PASS mobile path unchanged');
