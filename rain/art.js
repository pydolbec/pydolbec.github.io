let show=false;
function shelter(q){
 // Project the edges of the three-dimensional shade in side view.
 const cap=capPolygon(q,'side');
 const raw=cap.map(([x,y])=>({x:W/2+x*scale,y:floor+y*scale,end:W/2+(x+y*q.u/q.v)*scale}));
 let l=raw.reduce((a,b)=>a.end<b.end?a:b),r=raw.reduce((a,b)=>a.end>b.end?a:b);
 const left=raw.indexOf(l),right=raw.indexOf(r);
 g.save();g.beginPath();g.moveTo(l.end,floor);
 for(let j=left;;j=(j+1)%raw.length){g.lineTo(raw[j].x,raw[j].y);if(j===right)break}
 g.lineTo(r.end,floor);g.closePath();g.fillStyle='#ffdb4d33';g.fill();
 g.strokeStyle='#ffeb96';g.setLineDash([4,3]);g.stroke();g.restore()
}
function poly(points,c){
 let ys=points.filter((_,i)=>i%2),n=points.length;
 for(let y=Math.ceil(Math.min(...ys));y<=Math.max(...ys);y++){
   let xs=[];
   for(let i=0;i<n;i+=2){
     let j=(i+2)%n,h=points[i+1],k=points[j+1];
     if((y<h)!=(y<k))xs.push(Math.round(points[i]+(points[j]-points[i])*(y-h)/(k-h)))
   }
   xs.sort((a,b)=>a-b);for(let i=0;i<xs.length;i+=2)box(xs[i],y,xs[i+1]-xs[i]+1,1,c)
 }
}
const ink='#091526',gold='#ffbf19',sun='#ffe365',ochre='#db7710',shade='#984111';
function person(p,q){
 g.save();g.translate(Math.floor(W/2),floor);
 let stride=p.walk?Math.sin(dist*PI/64):0;
 oval(0,1,36,4,'#0717299e');
 for(let i=0;i<65;i++)box(-14+rand()*24,4+rand()*38,rand()*9,1,pick(['#09193272','#05192785','#ffa62332']))
 function leg(k){
  let x=Math.round(k*6+k*stride*24),h=Math.round(k===1?Math.max(0,Math.cos(dist*PI/64)*7):Math.max(0,-Math.cos(dist*PI/64)*7));if(!p.walk)h=0;
  let knee=Math.round((x-3)*.46+h*1.3);
  line(-10,-77,knee-9,-47,ink,17);line(knee-9,-47,x-9,-17-h,ink,14);
  line(-8,-75,knee-7,-45,k===1?'#263e58':'#18283f',13);
  line(knee-7,-44,x-7,-16-h,k===1?'#24374c':'#12223a',10);
  line(knee+2,-41,x+2,-13-h,'#416078',2);line(-9,-70,knee-8,-44,'#131f36',3);
  line(knee-5,-39,knee+4,-41,'#0e1e36',2);
  box(x-9,-15-h,14,4,'#172339');box(x-8,-12-h,13,3,'#577789');
  g.save();g.translate(x,-h);poly([-9,-11,4,-11,8,-7,15,-5,16,-1,14,0,-10,0],ink);
  box(-9,-3,24,2,'#c2c6b6');box(-8,-10,10,5,'#613834');box(2,-7,6,3,'#92512b');box(7,-6,6,2,'#b26b40');box(2,-9,4,1,'#e8b767');g.restore()
 }
 g.save();g.scale(1,(p.stature-90)/85);leg(-1);leg(1);g.restore();
 const shift=Math.round((175-p.stature)*scale/100);g.translate(0,shift);
 // Coat, hood and knapsack
 poly([-13,-128,8,-128,13,-118,15,-89,19,-72,12,-70,-21,-70,-18,-99],ink);
 poly([-12,-126,7,-126,11,-117,12,-91,16,-74,6,-72,-19,-73,-16,-99],gold);
 poly([-13,-121,-5,-114,4,-101,-3,-86,-6,-73,-19,-73],ochre);
 line(9,-116,11,-78,'#fff487',2);line(-17,-77,14,-77,'#f59a0d',2);
 line(-1,-91,6,-94,shade,2);line(-1,-89,6,-92,sun);
 poly([-15,-121,-23,-118,-27,-108,-27,-88,-21,-84,-12,-85,-8,-114],ink);
 box(-24,-111,11,23,'#204053');box(-23,-114,10,6,'#355c69');box(-26,-105,8,14,ink);box(-25,-104,6,11,'#335469');box(-26,-101,7,2,'#ca7540');box(-24,-103,2,5,'#efaa50');
 let X=Math.round(q.cx*scale),Y=-Math.round(q.cz*scale)-shift,sx=Math.round(q.gx*scale),sy=-129;
 if(p.open){
   let ex=sx-Math.round(23*Math.tan(q.t));
   line(X-1,Y,sx-1,sy,ink,4);line(sx-1,sy,ex-1,sy+23,ink,4);line(X,Y,sx,sy,'#a3b1ba',1);line(sx,sy,ex,sy+23,'#9ba6ac');
   box(ex,sy+22,9,4,ink);box(ex+6,sy+17,4,7,ink);
 }
 if(p.open&&p.side){
   const curve=capPolygon(q,'side',96).flatMap(([x,y])=>[x*scale,y*scale-shift]);
   poly(curve,'#ffbe0a');
   for(let j=0;j<curve.length;j+=2)line(curve[j],curve[j+1],curve[(j+2)%curve.length],curve[(j+3)%curve.length],ink,1);
   line(X,Y,X-4,Y+5,'#ffde69',2);
 }else if(p.open){
  // Dome panels are rasterized in the canopy's tilted local coordinates.
  const R=Math.round(q.r*scale),D=q.depth*scale,c=Math.cos(q.t),s=Math.sin(q.t);
  function point(x,y){return [X+x*c-y*s,Y+x*s+y*c]}
  function seg(x,y,u,v,col,w=1){line(...point(x,y),...point(u,v),col,w)}
  seg(0,-5,0,3,ink,3);
  for(let i=-2;i<=2;i++)seg(0,D*.57,i*R*.48,D-1,'#112032',1);
  for(let j=-R;j<=R;j++){
   let top=D*(j/R)**2,edge=D-2*Math.abs(Math.sin(j/R*PI*2));
   let f=Math.abs(j)/R,base=j<0?(f>.54?'#ed9009':'#ffbf0a'):(f>.54?'#ffbe09':'#ffda25');
   seg(j,top,j,edge,ink,2);seg(j,top+1,j,edge-2,base,2);
   if(top<edge-3)seg(j,top+1,j,top+2,sun,2);
   if(top<edge-4)seg(j,edge-3,j,edge-2,'#f9a00c',1)
  }
  for(let k of [-1,0,1])for(let v=0;v<1;v+=.02){
    let j=k*R*.51*Math.sin(v*PI/2);seg(j,D*v,j,D*v+1,k?'#d67e04':'#ed9f07')
  }
  for(let i=-2;i<=2;i++)seg(i*R*.5,D,i*R*.5,D+1,ink,2);
  seed=9271+Math.floor(tNow*14);
  for(let j=0;j<15;j++){
    let x=(rand()-.5)*R*1.94,y=D*(x/R)**2;
    if(rand()<Math.min(.6,p.rate*.06))seg(x,y-2,x+rand()*4-2,y-2-rand()*3,'#d3f6ffcf')
  }
 }
 // Profile, ear and hair
 poly([-10,-145,9,-151,14,-146,14,-140,17,-136,15,-134,14,-128,10,-125,6,-125,6,-119,-6,-119,-6,-131],ink);
 poly([-7,-142,8,-149,13,-145,13,-139,15,-136,13,-135,12,-128,5,-127,3,-123,-4,-124,-4,-139],'#e59459');
 box(5,-144,7,13,'#ffc080');box(9,-140,2,4,ink);box(11,-134,3,1,'#9c4e3b');
 poly([-12,-133,-16,-138,-15,-144,-17,-145,-14,-152,-10,-153,-9,-157,-5,-157,-3,-160,5,-160,10,-157,13,-157,17,-152,15,-148,11,-146,6,-146,4,-142,2,-140,1,-134,-7,-130],ink);
 box(-10,-153,9,4,'#24334a');box(-5,-157,10,3,'#32405a');box(5,-154,5,3,'#202e43');box(-14,-148,4,7,'#243047');box(-3,-140,5,6,'#ffb678');box(-3,-139,2,3,'#c76d45');
 poly([-18,-128,-10,-133,0,-131,6,-127,8,-119,-11,-114,-22,-117],ink);
 poly([-17,-127,-10,-131,0,-129,5,-126,6,-121,-11,-116,-20,-119],gold);
 line(-17,-126,-10,-130,sun,2);line(-16,-120,3,-124,ochre,3);line(-8,-117,-1,-121,ink,3);
 let hx=p.open?sx:3,hy=p.open?-127:-89;
 line(-11,-113,-11,-99,ink,13);line(-10,-112,-10,-99,'#f39710',9);
 line(-12,-99,hx-6,hy+1,ink,13);line(-10,-97,hx-4,hy+3,'#ef900d',9);
 line(-5,-93,hx+2,hy+4,gold,5);
 line(-4,-92,hx+5,hy+6,sun,2);line(-9,-112,-3,-116,sun,2);box(-11,-111,8,2,ochre);
 box(hx-4,hy+3,11,4,shade);box(hx-3,hy+3,11,2,sun);box(hx-3,hy-5,10,9,ink);box(hx-2,hy-4,8,7,'#fba565');box(hx-1,hy-4,6,2,'#ffd296');box(hx+2,hy,4,1,'#bb6744');
 g.translate(0,-shift);seed=100+Math.floor(tNow*10);
 // These are actual first contacts on the body grid.
 for(let n=0;n<Math.min(q.impacts.length,14);n++){
   const [x,z]=q.impacts[Math.floor(rand()*q.impacts.length)];
   box(x*scale,-z*scale,2,2,'#62dcff');dot(x*scale+1,-z*scale,'#effaff');
 }
 g.restore()
}
function drizzle(p,q,near){
 let dx=-Math.sin(q.a),dy=Math.cos(q.a),s=q.t;
 let n=W*(.36+Math.sqrt(p.rate)*.5)*Math.sqrt(2/q.drop)*(near?.2:1);
 let X=W/2+q.cx*scale,Y=floor-q.cz*scale;
 let R=q.r*scale,D=q.depth*scale;
 let c=Math.cos(s),v=Math.sin(s);
 
 for(let i=0;i<n;i++){
   let speed=(near?1:.54)*(.67+rand()*.46)*scale;
   let x=(rand()*(W+64)-(first?0:q.u)*tNow*speed%(W+64)+W+64)%(W+64)-32;
   let y=(rand()*350+tNow*q.v*speed)%350-20;
   let len=(2+rand()*5)*Math.sqrt(q.drop/2)*(near?1.65:1)*Math.min(2,Math.hypot(q.v,q.u)/6);
   if(p.open&&!first){
     let X0=(x-W/2)/scale,Z0=(floor-y)/scale;
     if(Rain.intercept(q,q.ray,X0,0,Z0)){if(near||i%8)continue}
   }
   if(first){
     let f=(x-W/2)/W,flow=q.u*.048;
     x=W/2+(x-W/2)*(1+flow*(y-145)/200);y+=Math.abs(f)*q.u*2;
     line(x,y,x+(f*flow-q.cross/q.v)*len,y+len*(1+flow*(y-150)/120),near?'#e2fbff9d':'#b5e1ff54')
   } else line(x,y,x+dx*len,y+dy*len,near?'#e1faffac':'#b2e3ff4b')
 }
}
function povArt(p,q){
 if(!p.open)return;
 let x=W*(.62+q.ny*.26), r=W*.75, y=Math.max(14,80+(q.t*108)-(p.height-35)*1.5+(p.width-110)*.45);
 let hub=y-66-(p.height-35)*1.4;
 let a=x+(.1+Math.tan(q.t)*.18)*W;
 line(x-5,hub,a-5,343,ink,12);line(x-3,hub,a-3,343,'#526177',7);line(x-1,hub,a-1,343,'#95a6ae',2);
 for(let j=0;j<W;j++){
 let u=(j-W/2)/r,t=(u+1)*3.4,edge=y+55*u*u+12*(1-Math.abs(Math.sin(t*PI)));
 box(j,0,1,Math.max(0,edge+3),ink);box(j,0,1,Math.max(0,edge),['#c4780b','#e6970a','#ffbd12','#f7a808','#d77b07','#f1a209','#eb9600'][Math.floor(t)]||gold);
 if(edge>0)box(j,edge-4,1,3,sun)
 }
 for(let i=0;i<=7;i++){
   let u=i/3.4-1,X=W/2+r*u,Y=y+55*u*u+12;
   line(x,hub,X,Y,'#663b18',3);
   line(x,hub+31,x+(X-x)*.51,hub+(Y-hub)*.51,ink,2);
   line(X,Y,X,Y+4,ink,3)
 }
 box(x-9,hub+17,22,14,ink);
 let b=x+(a-x)*((267-hub)/(343-hub));
 g.save();g.translate(Math.round(b),265);
 poly([-13,38,22,4,41,8,110,95,-2,95],ink);poly([-8,40,24,9,38,12,103,95,4,95],gold);
 poly([-8,40,7,29,34,95,6,95],ochre);line(38,16,92,93,sun,5);
 poly([-27,-20,-18,-33,10,-33,33,-13,36,14,6,41,-25,21],ink);
 poly([-22,-18,-16,-29,8,-29,29,-10,32,12,4,34,-21,19],'#d57940');
 for(let i=0;i<4;i++){box(-24,-23+i*12,26,11,'#a05232');box(-22,-24+i*12,23,9,'#f59855');box(-21,-24+i*12,16,2,'#ffce84')}
 line(13,-19,-4,-5,'#923c2b',16);line(12,-21,-5,-8,'#ffc07b',14);g.restore()
}
let buffer=layer(640);
function paint(p,q){
 if(aerial)return overhead(p,q);
 let w=Math.max(240,Math.round(world.clientWidth/world.clientHeight*360));
 if(w!==W){W=w;buffer.width=W}
 g=buffer.getContext('2d');seed=533;
 drawLayer(city,first?166:dist*.08);drawLayer(scene,first?162:dist);
 if(first){g.drawImage(buffer,0,30+Math.sin(dist*PI/32)*2,W,277,0,0,W,360)}
 drizzle(p,q,false);
 seed=123+Math.floor(tNow*14);
 for(let i=0;i<W*(.035+Math.sqrt(p.rate)*.025);i++){
   let x=rand()*W,y=283+rand()*76;
   if(!first&&p.open&&Math.abs(y-floor)<8){if(Rain.intercept(q,q.ray,(x-W/2)/scale,0,0))continue}
   box(x,y,rand()*5+1,1,'#bceaff73');dot(x+1,y-1,'#addefdae');if(rand()<.45)dot(x+3,y-2,'#d3edffb5')
 }
 if(!first&&p.open&&show)shelter(q);
 seed=8812;drizzle(p,q,true);
 if(first){povArt(p,q);if(q.impacts.some(([x,z])=>z>q.gz+.08)){seed=643;for(let i=0;i<Math.min(30,q.zones[0]*2);i++){let x=rand()*W,y=rand()*300+18+(tNow*5+rand()*10)%18;oval(x,y,3,4,'#8fe0ff66');box(x-1,y-2,2,1,'#ebffffd9')}}}else person(p,q);
 grad(298,360,['#06172900','#05132635','#031124c9'],W);
 grad(0,75,['#03122584','#03122500'],W);
 let dpr=Math.min(2,window.devicePixelRatio||1),dw=Math.round(world.clientWidth*dpr),dh=Math.round(world.clientHeight*dpr);
 if(world.width!==dw||world.height!==dh){world.width=dw;world.height=dh}
 screen.imageSmoothingEnabled=false;screen.drawImage(buffer,0,0,dw,dh)
}
