const {defaults:p,estimate:e}=require('../model.js');const assert=require('node:assert');
function equal(a,b){assert(Math.abs(a-b)<1e-7)}
equal(e({...p,wind:0}).blocked,1);
equal(e({...p,wind:5,walk:5,back:true}).blocked,1);
equal(e({...p,open:false}).blocked,0);
equal(e({...p,rate:12}).water,2*e(p).water);
equal(e({...p,minutes:30}).water,3*e(p).water);
equal(e({...p,rate:12}).blocked,e(p).blocked);
assert(e({...p,size:.6}).v<e({...p,size:3}).v);
assert(e({...p,height:12}).blocked>e({...p,height:75}).blocked);
for(let tilt of [-30,-15,0,15,30])for(let wind of [0,8,40])for(let width of [70,110,160])for(let size of [.6,2,5])for(let height of [12,35,75])for(let back of [true,false]){
 let r=e({...p,height,wind,size,tilt,back,width});assert(r.blocked>=0&&r.blocked<=1);equal(r.zones.reduce((a,b)=>a+b),r.water);equal(r.without*(1-r.blocked),r.water);
}
console.log("All passed");
const {conditions,positions,shadowSlice,canopy}=require('../model.js');
// Straight-down rain gives an upright disk of exactly the canopy diameter.
// With steady wind and no tilt the projected rim translates by vx/vz * rim height.
for(const wind of [0,10,20]){
 let q=conditions({...p,wind,tilt:0}),x=q.cx-(q.cz-q.depth)*q.u/q.v;
 const [a,b]=shadowSlice(q,0);equal(a,x-q.r);equal(b,x+q.r);
 let area=0;
 for(let j=0;j<4000;j++){
   let [l,r]=shadowSlice(q,q.r*((j+.5)/2000-1));area+=(r-l)*q.r/2000;
 }
 assert(Math.abs(area-Math.PI*q.r*q.r)<.00001)
}
// An independent calculation for the straight-down outline of a tilted canopy.
for(let tilt of [-30,-10,10,30]){
 let q=conditions({...p,wind:0,tilt}),[low,high]=shadowSlice(q,0);
 equal((low+high)/2,q.cx-q.depth*Math.sin(q.t));
 equal(high-low,2*q.r*Math.cos(q.t));
}
// All 3904 slider combinations at the initial weather against full first-contact tracing.
// Challenging additional cases include near-grazing trajectories and reversed wind.
for(let cfg of [{},{wind:0},{wind:40,walk:8,speed:1},{wind:30,back:true,size:.6},{wind:8,walk:8,back:true,width:80},{wind:16,back:true,width:160}]){
 let s={...p,...cfg},q=conditions(s),co=Math.cos(q.a),hit=canopy(q),{rows}=positions(q);
 for(let i=0;i<61;i+=cfg.wind===undefined?1:5){
  for(let j=0;j<64;j+=cfg.wind===undefined?1:7)equal(rows[i][j],e({...s,tilt:i-30,height:12+j}).blocked)
 }
 for(let tilt of [-30,0,30]){
   q=conditions({...s,tilt});hit=canopy(q);
   for(let j=0;j<40;j++){
    let y=q.r*((j+.5)/20-1),[l,r]=shadowSlice(q,y);
    for(let x of [l+.00001,(l+r)/2,r-.00001])assert(isFinite(hit(-x*co,y)));
    for(let x of [l-.00001,r+.00001])assert(!isFinite(hit(-x*co,y)));
   }
 }
}
for(let cfg of [{},{tilt:30,height:75},{wind:24,height:60,tilt:23},{wind:12,back:true,tilt:-23},{wind:0,tilt:0}]){
 let s={...p,...cfg},r=e(s),fine=e(s,.00125);
 console.log('Blocked % at 5 mm and 1.25 mm:',r.blocked*100,fine.blocked*100);
 assert(Math.abs(r.blocked-fine.blocked)<.003);
 let recorded=e(s,.005,true), uncovered=0,all=0;
 for(let [l,h,y,covered] of recorded.paths){all+=(h-l)*recorded.step;if(!covered)uncovered+=(h-l)*recorded.step}
 equal(uncovered/all,1-r.blocked);equal(uncovered*p.rate*1000*p.minutes/60,r.water);
}
console.log('Analytical projection, first collision, resolution and volume checks passed');
// Clearance of a 5 mm radius shaft from the modeled head, measured in its
// normal direction. The ellipsoid support function gives a conservative bound.
const {gripX,parts}=require('../model.js');
for(let angle=-30;angle<=30;angle++){
 const t=angle*Math.PI/180;
 for(let [id,x,y,z,rx,ry,rz] of parts)if(id===0){
    const distance=(gripX-x)*Math.cos(t)+(z-1.42)*Math.sin(t);
    assert(distance-Math.hypot(rx*Math.cos(t),rz*Math.sin(t))>.005)
 }
}
const checkBest={...p,tilt:30};
equal(e(checkBest).blocked,1);equal(e(checkBest,.00125).blocked,1)
