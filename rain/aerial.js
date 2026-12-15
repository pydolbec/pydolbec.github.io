let aerial=true,canopyVisible=true;
const plotBody=document.createElement("canvas"),bodyCtx=plotBody.getContext("2d");
const mapBase=document.createElement('canvas'),mapCtx=mapBase.getContext('2d');
let lastMap,groundKey='',scaleMap,x0,y0,ratio,groundBands;
function mapPath(pen,points,fill,stroke,w=1){
 pen.beginPath();for(let [x,y] of points)pen.lineTo(x,y);pen.closePath();
 if(fill){pen.fillStyle=fill;pen.fill()}
 if(stroke){pen.strokeStyle=stroke;pen.lineWidth=w;pen.stroke()}
}
function personAbove(c,p){
 // Vector artwork is in metres, centered on the body axis and facing +x.
 c.save();c.scale(.01,.01*p.shoulders/54);c.lineCap='round';c.lineJoin='round';
 function el(x,y,rx,ry,color,line='#101d2e',w=1.3,angle=0){
   c.beginPath();c.ellipse(x,y,rx,ry,angle,0,2*PI);c.fillStyle=color;c.fill();
   if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke()}
 }
 function stroke(pts,color,w){
  c.beginPath();for(let [x,y] of pts)c.lineTo(x,y);c.strokeStyle=color;c.lineWidth=w;c.stroke()
 }
 el(-1,1,19,26,'#05162688',null);
 for(let k of [-1,1]){
  let x=k*6.8+1.5;
  el(x,k*10,13.7,8,'#d1e5eb');el(x,k*10,12.7,7,'#713632');
  el(x+7,k*10,5,6,'#a65b3d',null);
  for(let j=0;j<3;j++)stroke([[x+j*1.9,k*10-3],[x+j*1.9,k*10+3]],'#ffe0aa',.9)
  el(x-4,k*10,8.5,8,'#273851')
 }
 el(-4,0,14,23,'#dd7210');
 for(let k of [-1,1]){
  c.save();c.scale(1,k);
  const reach=p.reach-29;let sleeve=[[-4,18],[2,21],[14+reach*.41,17],[23+reach*.83,9],[26+reach,6]];
  stroke(sleeve,'#172439',13);stroke(sleeve,'#cf670c',11);stroke(sleeve.map(([x,y])=>[x,y-1.5]),'#ffb414',8);
  stroke([[7,21],[14+reach*.41,18],[21+reach*.75,12]],'#ffe585',1.6);
  el(0,20,8.5,6.5,'#ffbb16',null);
  stroke([[-6,20],[-3,23],[2,24]],'#ffe380',1.5);
  c.translate(reach,0);stroke([[21,5],[29,10]],'#833b18',2.1);
  el(29,3.5,5,4.6,'#ffc07c');
  stroke([[30,2],[32,3]],'#ad5532',.9);
  c.restore()
 }
 el(-7,0,11.5,17,'#f79212');el(-7,0,9.5,15.8,'#ffcf21',null);
 el(5,0,9,8,'#fcaf67');el(14,0,2.2,2.1,'#ffcb91','#3c2730',.8);
 el(1,-9,2.8,1.7,'#ffa363');el(1,9,2.8,1.7,'#ffa363');
 el(.4,0,12.2,10.1,'#172032','#091729',1.4);
 mapPath(c,[[0,-9],[7,-10],[11,-7],[14,-7],[12,-3],[15,1],[12,2],[13,6],[7,8],[3,8]],'#142238');
 stroke([[-8,4],[-9,-1],[-6,-6],[0,-7],[4,-6]],'#35465f',2.3);
 stroke([[-4,-1],[-1,-3],[5,-3]],'#293952',2);
 c.restore()
}
function canopyAbove(c,q){
 // The entire rim lies below the hub, so its projected centre shifts with tilt.
 const co=q.nz,si=Math.hypot(q.nx,q.ny),hub=q.cx,center=hub-q.nx*q.depth,R=q.r;
 const ang=Math.atan2(q.ny,q.nx),C=Math.cos(ang),S=Math.sin(ang);
 const pen=(x,y)=>[hub+C*(x*co-si*q.k*(x*x+y*y))-S*y,q.cy+S*(x*co-si*q.k*(x*x+y*y))+C*y];
 const at=(a,r)=>pen(Math.cos(a)*r,Math.sin(a)*r);
 c.save();c.lineWidth=2/scaleMap;
 c.beginPath();c.moveTo(q.gx,0);c.lineTo(hub,q.cy);c.strokeStyle='#3e2914';c.lineWidth=5/scaleMap;c.stroke();c.lineWidth=2/scaleMap;c.strokeStyle='#ffd761';c.stroke();
 for(let i=0;i<8;i++){
   let a=(i+.5)*PI/4,b=a+PI/4,pts=[];
   for(let j=0;j<15;j++)pts.push(at(a,R*j/15));
   for(let j=0;j<=24;j++)pts.push(at(a+(b-a)*j/24,R));
   for(let j=14;j>=0;j--)pts.push(at(b,R*j/15));
   mapPath(c,pts,i%2?'#ffbd002b':'#ffdf5920');
   c.beginPath();for(let j=0;j<=24;j++)c.lineTo(...at(a,R*j/24));
   c.strokeStyle='#ffe58ab5';c.lineWidth=1.3/scaleMap;c.stroke();
   c.beginPath();c.arc(...at(a,R),2.8/scaleMap,0,PI*2);c.fillStyle='#ffdc69';c.fill();
 }
 c.beginPath();c.ellipse(center,q.cy-q.ny*q.depth,R*co,R,ang,0,2*PI);c.lineWidth=4/scaleMap;c.strokeStyle='#3328186b';c.stroke();c.strokeStyle='#ffda58';c.lineWidth=2.4/scaleMap;c.stroke();
 c.beginPath();c.arc(hub,q.cy,5/scaleMap,0,2*PI);c.fillStyle='#ffcf39';c.strokeStyle='#422f20';c.lineWidth=1.7/scaleMap;c.fill();c.stroke();
 c.restore()
}
function makeGround(p,q,w,h,full){
 const c=mapCtx;
 mapBase.width=world.width;mapBase.height=world.height;
 c.setTransform(ratio,0,0,ratio,0,0);
 let lower=full?76:0;
 x0=w/2;y0=(h-lower)*.52;
 const pts=capPolygon(q,'ground'),cap=capPolygon(q,'air');
 let reach=1.36,span=.6;
 const include=(x,y)=>{reach=Math.max(reach,Math.abs(x));span=Math.max(span,Math.abs(y))};
 if(p.open)for(let [x,y] of pts.concat(cap))include(x,y);
 for(let [a,b,y] of q.paths)for(let x of [a,b])include(x*q.ex-y*q.ey,x*q.ey+y*q.ex);
 scaleMap=Math.min((h-lower)*.57,(h-lower)*.323/span,w*.465/reach);
 let S=scaleMap;
 const wash=c.createRadialGradient(x0,y0,0,x0,y0,Math.hypot(w,h)*.55);
 wash.addColorStop(0,'#315976');wash.addColorStop(.6,'#1a3c59');wash.addColorStop(1,'#0b233a');c.fillStyle=wash;c.fillRect(0,0,w,h);
 seed=92817;
 for(let j=0;j<2600;j++){
   c.fillStyle=rand()>.5?'#0a132918':'#ffffff0a';c.fillRect(rand()*w,rand()*h,1+rand()*5,1+rand()*1.4)
 }
 let tileSize=.5;
 while(tileSize*S<50)tileSize*=2;
 let pitch=tileSize*S;
 for(let i=-Math.ceil(x0/pitch);i<=x0/pitch;i++){
   for(let j=-Math.ceil(y0/pitch);j<=(h-y0)/pitch;j++){
    let x=x0+pitch*(i-.5),y=y0+pitch*(j-.5);
    c.fillStyle=rand()>.56?'#edfaff05':'#081b380a';c.fillRect(x,y,pitch,pitch);
    c.strokeStyle='#142f465c';c.lineWidth=1.1;c.strokeRect(x,y,pitch,pitch);
    c.strokeStyle='#82bce42a';c.lineWidth=.7;c.strokeRect(x+1,y+1,pitch-2,pitch-2);
    c.fillStyle='#9dccea66';c.fillRect(x-2,y,5,1);c.fillRect(x,y-2,1,5)
   }
 }
 c.save();c.translate(x0,y0);c.scale(S,S);
 if(p.open){
   mapPath(c,pts,'#13c59668','#0a313f91',5/S);
   mapPath(c,pts,null,'#72f9cd',2/S)
 }
 c.transform(q.ex,q.ey,-q.ey,q.ex,0,0);groundBands=new Map();
 c.beginPath();
 for(let [a,b,y,covered] of q.paths){
   let band=Math.floor(y/q.step);if(!groundBands.has(band))groundBands.set(band,[]);groundBands.get(band).push([a,b,covered]);
   if(!covered)c.rect(a,y-q.step*.5,b-a,q.step);
 }
 c.fillStyle='#ff7566';c.fill();
 c.restore();
 // Stroke the union of projected body cells. A thin outline shows the full
 // catchment independently of which part is shielded by the umbrella.
 plotBody.width=mapBase.width;plotBody.height=mapBase.height;
 let a=bodyCtx;
 a.setTransform(ratio,0,0,ratio,0,0);a.translate(x0,y0);a.scale(S,S);a.transform(q.ex,q.ey,-q.ey,q.ex,0,0);
 a.strokeStyle='#f5fdff';a.lineWidth=3.4/S;a.lineJoin='round';
 for(let [l,r,y] of q.paths)a.strokeRect(l,y-q.step/2,r-l,q.step);
 a.globalCompositeOperation='destination-out';a.fillStyle='black';a.beginPath();
 for(let [l,r,y] of q.paths)a.rect(l,y-q.step/2,r-l,q.step);
 a.fill();
 a.globalCompositeOperation='source-over';
 for(let covered of [true,false]){
   a.beginPath();
   for(let [l,r,y,yes] of q.paths)if(yes===covered)a.rect(l,y-q.step/2,r-l,q.step);
   a.fillStyle=covered?'#65f2ce44':'#ff514d96';a.fill();
 }
 
 c.save();c.fillStyle='#e9f6ff';c.font='500 '+(w<500?11:13)+'px Arial';c.textAlign='center';let by=h-lower-(w<500?49:65),bx=(w<500?15:23);
 let bar=tileSize*S;if(bar>w*.16){bar*=.5;tileSize*=.5}
 c.fillRect(bx,by,bar,1.6);c.fillRect(bx,by-4,1.6,6);c.fillRect(bx+bar-1.6,by-4,1.6,6);
 c.fillText(tileSize<1?(tileSize*100)+' cm':tileSize+' m',bx+bar*.5,by-9);
 c.restore();
 let veil=c.createLinearGradient(0,0,0,h-lower);
 veil.addColorStop(0,'#03142480');veil.addColorStop(.21,'#03142400');veil.addColorStop(.77,'#03142400');veil.addColorStop(1,'#031424b0');
 c.fillStyle=veil;c.fillRect(0,0,w,h-lower)
}
function overhead(p,q){
 const c=screen,w=world.clientWidth,h=world.clientHeight;
 if(!w||!h)return;
 ratio=Math.min(2,devicePixelRatio||1);
 let dw=Math.round(w*ratio),dh=Math.round(h*ratio),full=document.body.classList.contains('full');
 if(world.width!==dw||world.height!==dh){world.width=dw;world.height=dh}
 const key=[w,h,full,ratio].join('/');
 if(lastMap!==q||key!==groundKey){
   makeGround(p,q,w,h,full);lastMap=q;groundKey=key;
 }
 c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(mapBase,0,0);
 c.scale(ratio,ratio);
 const S=scaleMap;
 // A regular random sample of direct impacts per horizontal area. Previous
 // impacts advect past the observer if the person is walking.
 let drops=p.rate*1e-3/3600/(PI/6*(q.drop*.001)**3);
 let raw=drops*.44*(w*h/S**2);
 let n=Math.min(w*h/690,Math.max(24,raw<40?raw:40+Math.sqrt(raw-40)*6)),walk=p.walk/3.6;
 for(let i=0;i<n;i++){
   let epoch=tNow/.44+i*.61803399,age=epoch%1;
   seed=(Math.imul(i+70,1323211)+Math.imul(Math.floor(epoch),186137))>>>0;
   seed=Math.imul(seed^(seed>>>16),0x7feb352d);
   seed=Math.imul(seed^(seed>>>15),0x846ca68b);
   seed=(seed^(seed>>>16))>>>0;
   let x=(rand()*w-x0)/S, y=(rand()*h-y0)/S;
   if(p.open&&Rain.intercept(q,q.ray,x,y,0))continue;
   const bands=groundBands.get(Math.floor((y*q.ex-x*q.ey)/q.step));
   if(bands&&bands.some(([l,r])=>x*q.ex+y*q.ey>=l&&x*q.ex+y*q.ey<=r))continue;
   let px=x0+S*(x-age*.44*walk),py=y0+S*y;
   let r=Math.max(.8,(.004+age*.037)*Math.min(S,330)*Math.sqrt(q.drop/2));
   c.strokeStyle='rgba(144,216,255,'+(.72*(1-age))+')';c.lineWidth=1.1;
   c.beginPath();c.arc(px,py,r,0,PI*2);c.stroke();
   if(age<.43){c.fillStyle='#d6f6ffce';c.fillRect(px-1,py-1,2,2)}
   else{c.beginPath();c.arc(px,py,.51*r,0,PI*2);c.stroke()}
 }
 c.translate(x0,y0);c.scale(S,S);
 personAbove(c,p);
 c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(plotBody,0,0);c.restore();
 if(p.open&&canopyVisible)canopyAbove(c,q);
 c.restore()
}
