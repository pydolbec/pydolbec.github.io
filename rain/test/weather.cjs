// Run with node test/weather.cjs. These checks test the model, not field accuracy.
const assert=require('node:assert/strict');
const R=require('../weather.js'),old=require('../model.js');
const initial=R.initial;
const single={...initial,profile:'single',gust:0,spread:0};
function close(a,b,eps=1e-9){assert.ok(Math.abs(a-b)<eps,a+' vs '+b)}
const total=(items,key)=>items.reduce((s,x)=>s+x[key],0);
const calc=(p,step,n)=>R.rate(p,R.prepare(p,step,n));
for(let profile of ['drizzle','steady','storm'])for(let rate of [.5,6,50]){
 const mix=R.spectrum({...initial,profile,rate});
 close(total(mix,'w'),1);
 assert.equal(mix.length,11);
 mix.forEach(({d,w,v},i)=>{assert.ok(w>0&&d>=.1&&d<=5.8&&v>0&&v<10);if(i)assert.ok(d>mix[i-1].d&&v>mix[i-1].v)})
}
for(let back of [false,true])for(let wind of [0,8,12,35]){
 const p={...single,wind,back,bearing:back?180:0};
 close(calc(p).blocked,old.estimate(p).blocked)
}
close(calc(single).blocked,.868270415);
close(calc({...single,wind:4,walk:4,bearing:180}).blocked,1);
close(calc({...single,rate:12}).water,2*calc(single).water);
close(calc({...single,minutes:30}).water,3*calc(single).water);
close(calc({...single,wind:0,tilt:0}).blocked,1);
close(calc({...initial,open:false}).blocked,0);
for(let p of [initial,{...initial,wind:2,gust:12,walk:6,bearing:315,spread:70,side:22,stature:205,reach:42,shoulders:64,width:75},
 {...initial,wind:40,profile:'drizzle',spread:90,gust:20,side:-30,bearing:270,stature:150,shoulders:40},
 {...single,wind:13,bearing:90,side:28},{...single,wind:0,tilt:0}]){
 const sky=R.prepare(p),chart=R.chart(p,sky);
 close(total(sky.groups,'weight'),1);
 for(let tilt of [-30,-16,0,6,23,30])for(let height of [12,35,75]){
   let i=tilt+30;
   if(height<chart.limits[i])continue;
   const v=R.rate({...p,tilt,height},sky);
   close(v.zones.reduce((a,b)=>a+b),v.water);
   close(v.without*(1-v.blocked),v.water);
   assert.ok(v.worst<=v.blocked+1e-10&&v.max>=v.blocked-1e-10);
   close(chart.rows[i][height-12],v.blocked);
   close(chart.low[i][height-12],v.worst)
 }
}
let ref=R.prepare(initial,.005,41),normal=R.prepare(initial);
for(let p of [initial,{...initial,tilt:30,height:12}]){
 const v=R.rate(p,normal),r=R.rate(p,ref);
 console.log('Height, tilt, mean, worst, volume, refined mean',p.height,p.tilt,v.blocked,v.worst,v.water,r.blocked);
 close(v.blocked,r.blocked,.001);
 close(v.worst,r.worst,.002);
 close(v.water,r.water,1)
}
const cross={...single,bearing:90,tilt:0};
assert.ok(calc({...cross,side:25}).blocked>calc({...cross,side:-25}).blocked);
assert.ok(calc({...cross,bearing:270,side:-25}).blocked>calc({...cross,bearing:270,side:25}).blocked);
console.log('Weather, geometry, first-hit and optimization checks passed.');
