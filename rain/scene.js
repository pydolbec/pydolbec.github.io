// Pixel artwork, drawn in depth layers at a fixed vertical resolution.
const world=document.querySelector('#world'),screen=world.getContext('2d'),PI=Math.PI;
const tile=1080,floor=306,scale=91;
let W=640,g,seed=111,tNow=0,dist=0,first=false,paused=false;
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const pick=arr=>arr[Math.floor(rand()*arr.length)];
function layer(w=tile,h=360){let c=document.createElement('canvas');c.width=w;c.height=h;g=c.getContext('2d');return c}
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function dot(x,y,c){box(x,y,1,1,c)}
function line(x,y,X,Y,c,w=1){
 let n=Math.ceil(Math.max(Math.abs(Y-y),Math.abs(X-x)))||1;
 for(let i=0;i<=n;i++)box(x+(X-x)*i/n,y+(Y-y)*i/n,w,w,c)
}
function grad(y,Y,colors,w=tile){
 let a=g.createLinearGradient(0,y,0,Y);colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));box(0,y,w,Y-y,a)
}
function glow(x,y,r,c){
 let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,c.slice(0,7)+'00');box(x-r,y-r,2*r,2*r,a)
}
function oval(x,y,w,h,c){
 for(let j=-h;j<=h;j++){let a=w*Math.sqrt(1-(j/h)**2);box(x-a,y+j,2*a+1,1,c)}
}
const city=layer();
grad(0,237,['#142a45','#264964','#46758c','#81adb3','#c0d2c6']);
for(let i=0;i<380;i++){
 let x=rand()*tile,y=rand()*130-15,r=rand()*54;
 oval(x,y,18+r,r*.25+1,pick(['#6393ab0b','#14304e0b','#bdcbd609','#233e5a0e']))
}
glow(531,183,164,'#9be3ef4a');
function tower(x,y,w,base,tone,lit,style){
 let side=Math.floor(w*.24);
 box(x,y,w,base-y,tone);box(x,y,side,base-y,'#0a20442b');box(x+side,y,w-side,1,'#addbef38');
 if(style===1){box(x+2,y-4,w-5,5,tone);box(x+6,y-7,5,6,tone);line(x+7,y-18,x+7,y-6,tone);dot(x+7,y-18,'#ff8074')}
 if(style===2)for(let i=2;i<w-1;i+=5)box(x+i,y+1,1,base-y-1,'#8edbf024')
 if(style===3){box(x+2,y-6,w-4,6,tone);box(x+w/2-5,y-12,10,6,tone);box(x+w/2-2,y-18,4,7,tone);line(x+w/2,y-35,x+w/2,y-17,tone);box(x+w/2,y-35,1,2,'#ff9388');glow(x+w/2,y-35,5,'#ff47478f');box(x+5,y-5,w-10,1,'#ffdfa3')}
 let pitch=style===2?5:4;
 for(let j=y+4;j<base-3;j+=4){
   let warm=rand()>.72;
   for(let i=x+2;i<x+w-2;i+=pitch){
    if(rand()<lit)box(i,j,pitch-2,rand()<.6?1:2,warm||rand()<.25?pick(['#ffe4a6','#ffc581','#ebae77','#ffdf998f']):pick(['#a6e2ee90','#75acc376','#bbf3ff9f','#a2d6df72']));
    else if(rand()<.65)box(i,j,pitch-2,2,'#061c361f')
   }
 }
}
for(let tier=0;tier<3;tier++){
 let x=-4;
 while(x<tile){
   let w=Math.floor(12+rand()*(tier*6+17)),peak=1-.63*Math.exp(-(((x-532)/94)**2)),h=rand()*[118,97,49][tier]*peak+18;
   tower(x,Math.floor(228-h),w,230,pick([['#537f93','#638b9e','#568296'],['#335b76','#39647e','#395e76'],['#213f59','#244967','#2a5168']][tier]),[.13,.23,.32][tier],Math.floor(rand()*3));
   x+=w-2;
 }
 if(tier===1){tower(401,101,30,229,'#315473',.32,2);tower(641,85,25,229,'#2a4867',.34,3);tower(667,126,17,229,'#2a526b',.27,2);tower(335,83,24,229,'#345774',.3,1)}
 grad(115,231,['#87b4c300','#7db3cc17','#94c4d03a'])
}
box(0,226,tile,6,'#1a3e54');
for(let i=0;i<290;i++){let x=rand()*tile;box(x,227,1+rand()*4,1,pick(['#ffce81','#ffc36c','#a6cdde']));glow(x,227,6,'#ff964330')}
grad(231,285,['#427287','#346078','#1a3e55']);
for(let i=0;i<5700;i++)box(rand()*tile,231+rand()*55,rand()*11,1,pick(['#8ac6d63f','#10253a4d','#c3eff734','#132a4a4d']))
for(let i=0;i<93;i++){
 let x=rand()*tile;
 for(let j=0;j<24;j++){let y=rand()**2*50;box(x+(rand()-.5)*(y*.2+5),231+y,rand()*6,1,pick(['#ffc4718b','#fff19d4f','#ffb86150']))}
}
const scene=layer();
grad(273,360,['#28455a','#456278','#243e56','#112940']);
for(let i=0;i<4000;i++)box(rand()*tile,274+rand()*87,1+rand()*12,1,pick(['#8cd4e524','#4586a42f','#08183426','#001e3819']))
for(let i=0;i<60;i++){
 let x=rand()*tile,y=304+rand()*60,w=5+rand()*45;
 for(let j=0;j<15;j++)box(x+rand()*w,y+rand()*6,rand()*w,1,pick(['#5c9bbb5a','#7eb3d042','#0e223437']))
}
for(let y of [282,298,322,353]){box(0,y,tile,1,'#0a203885');box(0,y+1,tile,1,'#7ebdda3f')}
for(let x=0;x<tile;x+=91){line(x,283,x-38,359,'#0b263e69');line(x+1,283,x-37,359,'#9abacc2b')}
for(let x=0;x<tile;x+=12){box(x,245,2,30,'#142c40');box(x,277,1,15,'#142c403d')}
for(let x=0;x<tile;x+=60){
 box(x-1,242,5,35,'#091d31');box(x-2,241,7,3,'#0e2237');box(x-1,241,5,1,'#59768a');box(x-3,274,9,4,'#10253a')
}
for(let y of [246,267]){box(0,y,tile,3,'#0b1d30');box(0,y,tile,1,'#5a7786')}
function reflect(x,y,w,color){
 for(let i=0;i<400;i++){
  let h=rand()*70,dx=(rand()+rand()-1)*(w+h*.42);
  box(x+dx,y+h,1+rand()*9,1,pick(color));
 }
}
function leaves(x,y,r,colors){
 for(let k=0;k<100;k++){
 let a=rand()*6.28,d=Math.sqrt(rand())*r,s=rand()*4+1;
 let X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d*.62,c=pick(colors);
 box(X,Y,s*1.6,s,c);box(X-1,Y+1,2*s,s*.5,c);dot(X+3,Y-2,c);
 }
}
function tree(x,side){
 let wood='#081b2c',blue=['#102b3d','#102639','#0a2437','#16394a'],dark=['#081928','#0b2130','#061827','#0a1c2c'];
 box(x-7,71,17,214,wood);box(x-3,65,4,211,'#122839');
 for(let i=0;i<10;i++)line(x+i-4,244,x+i*3-12,285,wood,4)
 for(let n=0;n<19;n++){
   let y=rand()*120+54,a=rand()-.38,b=x+side*(25+rand()*117)*Math.sign(a);
   line(x,y+63,(x+b)*.5,y+27,wood,6);line((x+b)*.5,y+27,b,y,wood,3);
   leaves(b,y,15+rand()*22,blue);leaves(b-side*7,y-9,rand()*31+24,dark)
 }
 for(let n=0;n<44;n++){
   let b=rand()*210,y=rand()*78-b*.19;
   leaves(x+side*b,y,21+rand()*28,blue);leaves(x+side*b,y-12,27+rand()*22,dark)
 }
}
tree(257,1);tree(814,-1);tree(82,1);tree(970,-1);
function shrub(x,w){
 for(let i=x;i<x+w;i+=8){leaves(i,268-rand()*14,17,['#112f38','#153d43','#1c5053','#18434c']);leaves(i,277,15,['#082331','#0c2936','#071e2d'])}
 box(x-16,280,w+32,6,'#0b1b2b');box(x-17,280,w+33,1,'#486478')
}
shrub(18,162);shrub(189,128);shrub(782,246);
function bench(x){
 for(let k=0;k<2;k++){box(x+9+k*71,245,4,44,'#09192a');box(x+7+k*71,289,9,2,'#071a28');box(x+9+k*71,291,5,14,'#07152660')}
 for(let k=0;k<3;k++){
 box(x,248+k*7,95,6,'#182333');box(x,248+k*7,94,1,'#956c51');box(x,249+k*7,94,2,'#674942')}
 box(x-2,270,99,6,'#0d1b2b');box(x-2,270,99,2,'#a57550');box(x-2,272,99,1,'#453236')
 for(let k=0;k<2;k++){box(x+2+k*88,265,3,7,'#101d2d');box(x+2+k*88,265,5,1,'#dda364')}
}
bench(677);bench(59);
function lamp(x,y){
 reflect(x,281,19,['#ffb45350','#f29e495a','#ffec9367','#ffc04970']);
 glow(x,308,40,'#ff9f343f');glow(x,y,95,'#ffae493e');
 box(x-2,y+8,5,280-y,'#081a2b');box(x-2,y+12,1,255-y,'#a57248');box(x-4,252,9,29,'#0b1a28');box(x-6,273,13,11,'#0b1a28');box(x-8,283,17,3,'#07182a');
 for(let h of [19,24,30])box(x-4,y+h,9,3,'#142031');
 box(x-1,y-25,3,12,'#0b1a29');oval(x,y-23,2,2,'#0a1929');
 for(let i=0;i<10;i++)box(x-2-i,y-18+i,5+2*i,1,'#102032');
 box(x-13,y-10,27,3,'#071626');box(x-10,y-7,21,19,'#141c24');
 for(let i=-6;i<=10;i++){let w=8-Math.floor((i+6)/6);box(x-w,y+i,2*w+1,1,'#ffcc63');box(x-w+2,y+i,2*w-3,1,'#fff5b5')}
 box(x-8,y+11,17,4,'#0b1928');box(x-5,y+15,11,3,'#121c24');
 glow(x,y,49,'#ff981a88');glow(x,y,26,'#ffc139ac');glow(x,y,15,'#fff3afeb');box(x-3,y-5,7,13,'#fffbd2')
}
lamp(357,115);lamp(880,133);lamp(116,116);
for(let i=0;i<170;i++){let x=rand()*tile,y=280+rand()*77;if(Math.abs(x-540)>112)box(x,y,rand()*3+1,1,pick(['#b87a39','#a3522a','#efac52','#e69449','#152c34']))}
function drawLayer(c,shift){let dx=Math.round(W/2-tile/2-shift%tile);while(dx>0)dx-=tile;for(;dx<W;dx+=tile)g.drawImage(c,dx,0)}
