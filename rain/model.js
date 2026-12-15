// World coordinates are metres. Forward is +x, across the body is y, up is z.
const H=1.75, gripX=.29, rad=Math.PI/180;
const defaults={height:35,width:110,tilt:6,wind:12,rate:6,size:2,speed:0,walk:0,minutes:10,open:true,back:false};
function conditions(p){
  let v=p.speed||9.65-10.3*Math.exp(-.6*p.size), u=((p.back?-p.wind:p.wind)+p.walk)/3.6;
  let a=Math.atan2(u,v), t=p.tilt*rad, gap=p.height/100, r=p.width/200;
  return {v,u,a,t,r,depth:r*.34,cx:gripX+(gap+.33)*Math.tan(t),cz:H+gap};
}
// Each part is an ellipsoid [zone, x, y, z, x radius, y radius, z radius].
const parts=[
 [0,.02,0,1.626,.119,.099,.124],[0,.092,0,1.585,.06,.077,.068],
 [1,0,0,1.465,.083,.08,.1],[1,-.018,0,1.283,.153,.225,.241],
 [1,-.029,0,1.075,.149,.197,.227],[1,-.032,0,.934,.155,.194,.124],
 ...[-1,1].flatMap(k=>[
 [1,-.02,k*.206,1.324,.082,.066,.164],[1,.016,k*.217,1.207,.088,.056,.117],
 [1,.14,k*.153,1.263,.114,.055,.111],[1,.238,k*.087,1.345,.081,.075,.106],[1,gripX,k*.035,1.41,.051,.052,.066],
 [2,k*.035-.025,k*.095,.724,.105,.095,.234],[2,k*.054-.024,k*.094,.504,.088,.082,.107],
 [2,k*.063-.028,k*.098,.305,.085,.081,.227],[2,k*.068-.03,k*.099,.136,.074,.073,.109],
 [3,k*.068+.015,k*.10,.062,.137,.08,.062],[3,k*.068-.028,k*.10,.105,.078,.076,.062]
 ])
];
let projection;
function body(a,step=.005){
 if(projection && projection.a===a && projection.step===step)return projection;
 // Cast a grid perpendicular to the drop trajectories. Keep only the first hit.
 let si=Math.sin(a),co=Math.cos(a),cols=[],mid=Math.ceil(2/step);
 for(let row=0;row<Math.round(.6/step);row++){
   let y=-.3+step*(row+.5), zbuf=new Float64Array(2*mid+1).fill(-Infinity),zone=new Uint8Array(zbuf.length);
   for(const [id,x0,y0,z0,rx,ry,rz] of parts){
     let w=1-((y-y0)/ry)**2;if(w<=0)continue;
     let b0=z0*si-x0*co, s0=x0*si+z0*co;
     let ixx=1/(rx*rx),izz=1/(rz*rz),A=si*si*ixx+co*co*izz,B=si*co*(izz-ixx),C=co*co*ixx+si*si*izz;
     let span=Math.sqrt(w/(C-B*B/A));
     for(let j=Math.ceil((b0-span)/step+mid);j<=(b0+span)/step+mid;j++){
       let d=(j-mid)*step-b0, disc=B*B*d*d-A*(C*d*d-w);
       if(disc<0)continue;
       let s=s0+(-B*d+Math.sqrt(disc))/A;
       if(s>zbuf[j]){zbuf[j]=s;zone[j]=id}
     }
   }
   let hits=[];
   for(let j=0;j<zbuf.length;j++)if(isFinite(zbuf[j]))hits.push({b:(j-mid)*step,s:zbuf[j],id:zone[j]});
   if(hits.length)cols.push({y,hits});
 }
 return projection={a,cols,step};
}
// b is the signed transverse coordinate of a ray, s increases toward the sky.
// The largest valid intersection is the first canopy contact along the fall.
function canopy(q){
 let {a,t,r,depth,cx,cz}=q,si=Math.sin(a),co=Math.cos(a),bc=cz*si-cx*co,sc=cx*si+cz*co;
 const f=Math.sin(a-t),g=Math.cos(a-t),k=depth/(r*r),A=k*f*f;
 return function hit(b,y){
    if(Math.abs(y)>r)return -Infinity;
    let d=b-bc,l=-g*d,B=g+2*k*f*l,C=f*d+k*(y*y+l*l),det=B*B-4*A*C;
    if(det<0)return -Infinity;
    const root=Math.sqrt(det);
    // Stable quadratic solution even when shaft and rain are nearly parallel.
    let v=B>=0?-2*C/(B+root):(-B+root)/(2*A);
    if((l+f*v)**2+y*y<=r*r+1e-12)return v+sc;
    if(A>0){
      v=B>=0?(-B-root)/(2*A):-2*C/(B-root);
      if((l+f*v)**2+y*y<=r*r+1e-12)return v+sc;
    }
    return -Infinity;
 }
}
// Projection of a slice through the tilted dome onto z=0 along the rain vector.
// An interior extremum can form the edge in near-horizontal rain.
function shadowSlice(q,y){
 const {cx,cz,r,t,depth}=q,m=q.u/q.v,c=Math.cos(t),s=Math.sin(t);
 if(Math.abs(y)>r)return null;
 const k=(m*c-s)*depth/(r*r),linear=c+m*s,D=Math.sqrt(r*r-y*y);
 const x=l=>cx-m*cz+linear*l+k*(l*l+y*y);
 let left=x(-D),right=x(D),v=k===0?Infinity:-linear/(2*k);
 let low=Math.min(left,right),high=Math.max(left,right);
 if(Math.abs(v)<D){low=Math.min(low,x(v));high=Math.max(high,x(v))}
 return [low,high]
}
function estimate(p,step=.005,record=false){
 const q=conditions(p),{cols}=body(q.a,step),co=Math.cos(q.a),cap=canopy(q);
 const wet=[0,0,0,0],paths=[],impacts=[];
 let total=0;
 for(let {y,hits} of cols){
   let start=null,prev=null,last=null;
   for(let {id,b,s} of hits){
     total++;
     const covered=p.open&&cap(b,y)>=s;
     if(!covered)wet[id]++;
     if(!record)continue;
     if(!covered&&impacts.length<1500&&total%13===0){
       impacts.push([s*Math.sin(q.a)-b*co,s*co+b*Math.sin(q.a),y]);
     }
     if(covered!==last || b-prev>1.5*step){
       if(last!==null)paths.push([-(prev+step/2)/co,-(start-step/2)/co,y,last]);
       start=b;last=covered;
     }
     prev=b;
   }
   if(record&&last!==null)paths.push([-(prev+step/2)/co,-(start-step/2)/co,y,last]);
 }
 // Horizontal rainfall accumulates in mm, i.e. L/m². Ray cells on the
 // normal plane occupy step² / cos(a) m² on horizontal ground.
 const count=wet.reduce((a,b)=>a+b,0),factor=p.rate*1000*p.minutes/60*step*step/co;
 return {...q,blocked:1-count/total,water:count*factor,without:total*factor,zones:wet.map(n=>n*factor),paths,step,impacts};
}
// Evaluate all 64 heights for each whole degree without tracing each drop 64 times.
// In shaft coordinates, moving the hub changes only its axial distance from
// the fixed grip. Each upstream ray intersects an interval of those distances.
function positions(q){
 const {cols}=body(q.a),r=q.r,k=q.depth/(r*r),rows=[];
 let peak=0,total=0;
 for(let col of cols)total+=col.hits.length;
 const gripB=1.42*Math.sin(q.a)-gripX*Math.cos(q.a),gripS=gripX*Math.sin(q.a)+1.42*Math.cos(q.a);
 for(let angle=-30;angle<=30;angle++){
   let t=angle*rad,f=Math.sin(q.a-t),g=Math.cos(q.a-t),c=Math.cos(t),diff=new Int32Array(65);
   for(let {y,hits} of cols){
     let maxL=Math.sqrt(r*r-y*y);
     for(let {b,s} of hits){
       let l=-g*(b-gripB)+f*(s-gripS),n=f*(b-gripB)+g*(s-gripS);
       let lo,hi;
       if(Math.abs(f)<1e-10){
         if(Math.abs(l)>maxL)continue;
         lo=n+k*(l*l+y*y);hi=Infinity;
       }else{
         let start=Math.max(0,((f>0?-maxL:maxL)-l)/f),end=((f>0?maxL:-maxL)-l)/f;
         if(end<start)continue;
         let first=n+g*start+k*(y*y+(l+f*start)**2),last=n+g*end+k*r*r;
         lo=Math.min(first,last);hi=Math.max(first,last);
         let root=-(g+2*k*l*f)/(2*k*f*f);
         if(root>start&&root<end)lo=n+g*root+k*(y*y+(l+f*root)**2);
       }
       const min=Math.max(0,Math.ceil(lo*c*100-45-1e-8)),max=Math.min(63,Math.floor(hi*c*100-45+1e-8));
       if(min<=max){diff[min]++;diff[max+1]--}
     }
   }
   let row=[],count=0;
   for(let i=0;i<64;i++){count+=diff[i];row.push(1-(total-count)/total);peak=Math.max(peak,row[i])}
   rows.push(row)
 }
 return {rows,peak}
}
if(typeof module!=='undefined')module.exports={defaults,estimate,conditions,positions,shadowSlice,canopy,body,gripX,parts};
globalThis.rainReference={parts,defaults};
