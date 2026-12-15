// Relative rain transport and first-contact integration. Axes in metres:
// +x is forward (screen right), +y is toward the bottom of the aerial view.
const Rain=(()=>{
 const {parts,defaults}=typeof module==='object'?require('./model.js'):globalThis.rainReference;
 const rad=Math.PI/180;
 const initial={...defaults,profile:'steady',gust:5,spread:20,bearing:0,side:0,stature:175,shoulders:54,reach:29};
 function fall(d){
   const atlas=x=>9.65-10.3*Math.exp(-.6*x);
   if(d>=.6)return atlas(d);
   const v=[0,.27,.72,1.17,1.62,2.06,atlas(.6)],i=Math.floor(d*10);
   return v[i]+(d*10-i)*(v[i+1]-v[i]);
 }
 // Marshall–Palmer and Joss et al. exponential number spectra, in mm.
 // Integrate flux over 0.01 mm intervals, then condense into quantile bins,
 // placing extra bins in the tails. Normalization enforces the selected rate.
 function spectrum(p,count=11){
   if(p.profile==='single')return [{d:p.size,v:p.speed||fall(p.size),w:1}];
   let lambda=({steady:4.1,drizzle:5.7,storm:3})[p.profile]*p.rate**(-.21);
   let bins=[],raw=[],sum=0;
   for(let i=10;i<580;i++){
     const d=(i+.5)/100,v=fall(d),weight=Math.exp(-lambda*d)*d**3*v;
     raw.push([d,v,weight]);sum+=weight
   }
   let j=0,res=0;
   for(let i=0;i<count;i++){
     const w=(Math.cos(Math.PI*i/count)-Math.cos(Math.PI*(i+1)/count))/2;
     let need=w*sum,diam=0,drift=0;
     while(need>1e-15&&j<raw.length){
       const [d,v,f]=raw[j],take=Math.min(need,f-res);
       diam+=d*take;drift+=take/v;res+=take;need-=take;
       if(res>=f-1e-16){j++;res=0}
     }
     bins.push({d:diam/(w*sum),v:w*sum/drift,w})
   }
   return bins;
 }
 function winds(p){
   const levels=x=>x?[[-x,.25],[0,.5],[x,.25]]:[[0,1]];
   let group=[];
   for(let [dv,ws] of levels(p.gust))for(let [da,wa] of levels(p.spread)){
     let speed=Math.max(0,p.wind+dv),angle=speed?(p.bearing+da+360)%360:0;
     let prior=group.find(z=>z.speed===speed&&z.angle===angle);
     if(prior){prior.weight+=ws*wa;continue}
     group.push({speed,angle,weight:ws*wa,u:(p.walk+speed*Math.cos(angle*rad))/3.6,cross:speed*Math.sin(angle*rad)/3.6})
   }
   return group
 }
 function anatomy(p){
   const height=p.stature/100,dx=p.reach/100-.29,dy=p.shoulders/54,dz=height-1.75;
   return parts.map(([id,x,y,z,a,b,c])=>{
     if(id===0)return [id,x,y,z+dz,a,b,c];
     if(id===1){
       const arm=x>.1?Math.min(1,(x-.035)/.255):0;
       return [id,x+dx*arm,y*dy,z+dz,a+(x>.1&&x<.28?dx*.23:0),b*dy,c];
     }
     if(id===2){const scale=(.934+dz-.105)/.829;z=.105+(z-.105)*scale;c*=scale}
     return [id,x,y*dy,z,a,b*dy,c]
   })
 }
 function geometry(p){
   const gx=p.reach/100,gz=p.stature/100-.33,az=p.tilt*rad,side=p.side*rad;
   let tx=Math.tan(az),ty=Math.tan(side),nz=1/Math.hypot(1,tx,ty);
   let delta=.33+p.height/100,r=p.width/200;
   return {gx,gz,r,depth:.34*r,k:.34/r,nx:tx*nz,ny:ty*nz,nz,cx:gx+tx*delta,cy:ty*delta,cz:gz+delta,t:az,side};
 }
 // Guard against the dome intersecting the head or shoulders. The minimum
 // axial height at a body point is n.P + k |P_perp|². Bound its maximum
 // on each ellipsoid with the linear term and a radius-squared remainder.
 function lowest(p,g){
   let bound=0;
   for(let [id,x,y,z,a,b,c] of anatomy(p)){
     if(id>1)continue;
     x-=g.gx;z-=g.gz;
     const t=g.nx*x+g.ny*y+g.nz*z,L2=Math.max(0,x*x+y*y+z*z-t*t),maxR=Math.max(a,b,c);
     if(Math.sqrt(L2)>g.r+maxR)continue;
     const m=1-2*g.k*t;
     const cap=t+g.k*L2+Math.hypot(a*(m*g.nx+2*g.k*x),b*(m*g.ny+2*g.k*y),c*(m*g.nz+2*g.k*z))+g.k*maxR*maxR;
     bound=Math.max(bound,Math.min(cap,t+Math.hypot(a*g.nx,b*g.ny,c*g.nz)+g.depth));
   }
   return Math.max(12,Math.ceil((bound*g.nz-.33)*100-1e-8));
 }
 function project(shapes,wind,drop,step){
   const u=wind.u,v=drop.v,w=wind.cross,horiz=Math.hypot(u,w),speed=Math.hypot(horiz,v);
   let ex=horiz?u/horiz:1,ey=horiz?w/horiz:0,si=horiz/speed,co=v/speed;
   // Orthonormal basis B=(co*ex,co*ey,-si), T=(-ey,ex,0), D=upstream.
   const dx=si*ex,dy=si*ey,dz=co;
   const mid=Math.ceil(2.25/step),stride=2*mid+1,half=Math.ceil(.56/step),len=stride*half*2;
   let depth=new Float64Array(len).fill(-Infinity),zone=new Uint8Array(len);
   let lo=mid*2,hi=0;
   for(let [id,x,y,z,a,b,c] of shapes){
     const xb=(x*ex+y*ey)*co-z*si,yt=-x*ey+y*ex,ds=x*dx+y*dy+z*dz;
     const aa=1/(a*a),bb=1/(b*b),cc=1/(c*c);
     const A=aa*dx*dx+bb*dy*dy+cc*dz*dz;
     const spanB=Math.hypot(a*ex*co,b*ey*co,c*si),spanT=Math.hypot(a*ey,b*ex);
     const first=Math.ceil((xb-spanB)/step)+mid,last=Math.floor((xb+spanB)/step)+mid;
     lo=Math.min(lo,first);hi=Math.max(hi,last);
     for(let ti=Math.ceil((yt-spanT)/step+half-.5);ti<=(yt+spanT)/step+half-.5;ti++){
       const tv=(ti+.5-half)*step-yt;
       for(let bi=first;bi<=last;bi++){
         const off=(bi-mid)*step-xb,ox=off*co*ex-tv*ey,oy=off*co*ey+tv*ex,oz=-si*off;
         const B=dx*ox*aa+dy*oy*bb+dz*oz*cc,C=aa*ox*ox+bb*oy*oy+cc*oz*oz-1;
         let disc=B*B-A*C;if(disc<0)continue;
         let s=ds+(Math.sqrt(disc)-B)/A,i=ti*stride+bi;
         if(s>depth[i]){depth[i]=s;zone[i]=id}
       }
     }
   }
   let count=0;
   for(let ti=0;ti<2*half;ti++)for(let j=lo;j<=hi;j++)if(depth[ti*stride+j]>-Infinity)count++;
   let xyz=new Float64Array(3*count),ids=new Uint8Array(count),n=0;
   for(let ti=0;ti<2*half;ti++){
     let tv=(ti+.5-half)*step;
     for(let j=lo;j<=hi;j++){
       let i=ti*stride+j,s=depth[i];if(s===-Infinity)continue;
       const b=(j-mid)*step,r=b*co+s*si;
       xyz[3*n]=ex*r-ey*tv;xyz[3*n+1]=ey*r+ex*tv;xyz[3*n+2]=co*s-b*si;
       ids[n++]=zone[i]
     }
   }
   return {dx,dy,dz,xyz,ids,count,cell:step*step/co*drop.w,drop,ex,ey,step}
 }
 function prepare(p,step=p.profile==='single'?.005:.01,num=11){
   const shapes=anatomy(p),drops=spectrum(p,num),groups=winds(p),all=[];
   for(const wind of groups){
     wind.rays=[];wind.area=0;
     for(const drop of drops){
       const ray=project(shapes,wind,drop,step);
       wind.rays.push(ray);wind.area+=ray.cell*ray.count;all.push(ray)
     }
   }
   return {drops,groups,all,step}
 }
 // Test both upstream roots for a canopy intercept within the rim.
 function intercept(g,ray,x,y,z){
   x-=g.cx;y-=g.cy;z-=g.cz;
   const v=ray.dx*g.nx+ray.dy*g.ny+ray.dz*g.nz;
   let d=x*g.nx+y*g.ny+z*g.nz,l=x*ray.dx+y*ray.dy+z*ray.dz;
   const A=g.k*Math.max(0,1-v*v),B=v+2*g.k*(l-d*v),C=d+g.k*(x*x+y*y+z*z-d*d),det=B*B-4*A*C;
   if(det<0)return false;
   let root=Math.sqrt(det),t=B>=0?-2*C/(B+root):(-B+root)/(2*A);
   if(t>=0&&d+t*v>=-g.depth-1e-10)return true;
   if(A<1e-14)return false;
   t=B>=0?(-B-root)/(2*A):-2*C/(B-root);
   return t>=0&&d+t*v>=-g.depth-1e-10
 }
 function rate(p,sky){
   const sizes=sky.drops.map(()=>({area:0,wet:0}));
   let g=geometry(p),zones=[0,0,0,0],wet=0,area=0,stats=[];
   for(const wind of sky.groups){
     let miss=0;
     for(const [index,ray] of wind.rays.entries()){
       let {xyz,cell,count,ids}=ray,counts=[0,0,0,0];
       for(let i=0;i<count;i++){
         let j=3*i;
         if(!p.open||!intercept(g,ray,xyz[j],xyz[j+1],xyz[j+2]))counts[ids[i]]++
       }
       sizes[index].area+=wind.weight*cell*count;
       for(let i=0;i<4;i++){let a=cell*counts[i];sizes[index].wet+=wind.weight*a;miss+=a;zones[i]+=a*wind.weight}
     }
     wet+=wind.weight*miss;area+=wind.weight*wind.area;
     stats.push({angle:wind.angle,speed:wind.speed,weight:wind.weight,miss,area:wind.area,blocked:p.open?Math.max(0,1-miss/wind.area):0})
   }
   let f=p.rate*1000*p.minutes/60;
   return {...g,stats,bySize:sizes.map(x=>p.open?Math.max(0,1-x.wet/x.area):0),blocked:p.open?Math.max(0,1-wet/area):0,worst:Math.min(...stats.map(a=>a.blocked)),max:Math.max(...stats.map(a=>a.blocked)),zones:zones.map(x=>x*f),water:wet*f,without:area*f};
 }
 // Compute an interval of hub heights for each ray at fixed shaft direction.
 // Min/max of the axial quadratic over the upstream segment inside the rim.
 function sweep(g,ray,diff){
   const {nx,ny,nz,k,r,gx,gz}=g,{dx,dy,dz,xyz}=ray;
   const dot=nx*dx+ny*dy+nz*dz,f=Math.sqrt(Math.max(0,1-dot*dot)),v=dot;
   const ax=(dx-dot*nx)/f,ay=(dy-dot*ny)/f,az=(dz-dot*nz)/f;
   for(let j=0;j<xyz.length;j+=3){
     let x=xyz[j]-gx,y=xyz[j+1],z=xyz[j+2]-gz,n=x*nx+y*ny+z*nz;
     let radial=x*x+y*y+z*z-n*n,lo,hi;
     if(f<1e-7){
       if(radial>r*r)continue;
       lo=n+k*radial;hi=Infinity;
     }else{
       let l=x*ax+y*ay+z*az,yy=radial-l*l;
       if(yy>r*r)continue;
       let maxL=Math.sqrt(r*r-yy);
       if(l>maxL)continue;
       let start=Math.max(0,(-maxL-l)/f),end=(maxL-l)/f;
       let a=n+v*start+k*(yy+(l+f*start)**2),b=n+v*end+k*r*r;
       lo=Math.min(a,b);hi=Math.max(a,b);
       let root=-(v+2*k*l*f)/(2*k*f*f);
       if(root>start&&root<end)lo=n+v*root+k*(yy+(l+f*root)**2)
     }
     let left=Math.max(0,Math.ceil(lo*nz*100-45-1e-8)),right=Math.min(63,Math.floor(hi*nz*100-45+1e-8));
     if(left<=right){diff[left]++;diff[right+1]--}
   }
 }
 function chart(p,sky){
   let rows=[],low=[],limits=[],den=sky.groups.reduce((s,w)=>s+w.area*w.weight,0);
   for(let tilt=-30;tilt<=30;tilt++){
     let g=geometry({...p,tilt}),mean=new Float64Array(64),worst=new Float64Array(64).fill(1);
     limits.push(lowest(p,g));
     for(let w of sky.groups){
       let row=new Float64Array(64),diff=new Int32Array(65);
       for(let ray of w.rays){
         diff.fill(0);sweep(g,ray,diff);
         let hits=0;for(let h=0;h<64;h++)row[h]+=(hits+=diff[h])*ray.cell
       }
       for(let h=0;h<64;h++){
         mean[h]+=row[h]*w.weight/den;worst[h]=Math.min(worst[h],row[h]/w.area)
       }
     }
     for(let h=0;h<64;h++)if(mean[h]>1-1e-12)mean[h]=1;
     rows.push(mean);low.push(worst)
   }
   return {rows,low,limits};
 }
 return {initial,fall,spectrum,winds,geometry,lowest,anatomy,project,prepare,rate,intercept,chart}
})();
if(typeof module!=='undefined')module.exports=Rain;
