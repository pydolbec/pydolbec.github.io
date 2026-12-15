// A scene displays one actual component of the water-weighted estimate.
function sampleView(p,stats,sky,wi,di){
 const wind=sky.groups[wi],ray=wind.rays[di],v=ray.drop.v,u=wind.u,cross=wind.cross;
 const {dx,dy,dz,ex,ey,step,xyz,count}=ray;
 const paths=[],impacts=[];
 let prev=Infinity,lastY=Infinity,lastCovered,miss=0;
 for(let i=0;i<count;i++){
   const x=xyz[i*3],y=xyz[i*3+1],z=xyz[i*3+2];
   const along=x*ex+y*ey-z*Math.hypot(dx,dy)/dz,across=y*ex-x*ey;
   const covered=p.open&&Rain.intercept(stats,ray,x,y,z);
   if(!covered){miss++;if(i%7===0)impacts.push([x,z,y])}
   if(lastCovered!==covered||Math.abs(lastY-across)>step/2||Math.abs(along-prev)>step*1.5/dz){
     paths.push([along-step*.5/dz,along+step*.5/dz,across,covered])
   }else paths[paths.length-1][1]=along+step*.5/dz;
   lastCovered=covered;lastY=across;prev=along
 }
 return {...stats,u,v,cross,ray,ex,ey,a:Math.atan2(u,v),step,paths,impacts,sample:1-miss/count,drop:ray.drop.d,wind}
}
// Silhouette of a convex cap along the chosen projection. For a support
// direction we maximize a linear functional over the finite paraboloid.
function capPolygon(g,projection,res=200){
 const pts=[];
 for(let i=0;i<res;i++){
   let a=i*2*Math.PI/res,l=Math.cos(a),m=Math.sin(a);
   let [x,y,z]=projection==='ground'?[l,m,-(l*g.u+m*g.cross)/g.v]:projection==='side'?[l,0,-m]:[l,m,0];
   let n=x*g.nx+y*g.ny+z*g.nz;
   x-=n*g.nx;y-=n*g.ny;z-=n*g.nz;
   let d=Math.hypot(x,y,z),r=n<=0?g.r:Math.min(g.r,d/(2*g.k*n)),mult=d?r/d:0,deep=g.k*r*r;
   let X=g.cx+mult*x-deep*g.nx,Y=g.cy+mult*y-deep*g.ny,Z=g.cz+mult*z-deep*g.nz;
   pts.push(projection==='ground'?[X-Z*g.u/g.v,Y-Z*g.cross/g.v]:projection==='side'?[X,-Z]:[X,Y])
 }
 return pts
}
