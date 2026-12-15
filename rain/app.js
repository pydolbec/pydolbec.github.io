const $=id=>document.getElementById(id);
let p={...defaults},q,optimal,curve=[],key="",table,bestChoice,undo=null;
const ranges=[
 ['canopy','height','Height above head',12,75,1,'cm'],
 ['canopy','width','Canopy diameter',70,160,5,'cm'],
 ['canopy','tilt','Tilt',-30,30,1,'°'],
 ['weather','wind','Wind',0,40,1,'km/h'],
 ['weather','rate','Rainfall',.5,50,.5,'mm/h'],
 ['weather','size','Drop diameter',.6,5,.1,'mm'],
 ['weather','speed','Fall speed',1,12,.1,'m/s'],
 ['pace','walk','Walking speed',0,8,.5,'km/h']
];
const presets=[[12,6,2],[0,6,2],[5,1,.7],[12,35,3.5],[35,12,1.8]];
for(let [id,name,label,lo,hi,step,unit] of ranges){
 let block=document.createElement('div');
 block.innerHTML='<div class="row"><label for="'+name+'">'+label+'</label>'+(name==='wind'?'<button id="direction" title="Reverse the wind direction">Headwind</button>':name==='speed'?'<button id="auto" title="Calculate fall speed from drop diameter">Auto</button>':'')+'<output id="'+name+'Value" for="'+name+'"></output></div><input type="range" id="'+name+'" min="'+lo+'" max="'+hi+'" step="'+step+'">';
 $(id).appendChild(block);
 if(name==='tilt'){
  block.insertAdjacentHTML('beforeend','<div class="lean"><button id="left">Left</button><button id="straight">Upright</button><button id="right">Right</button></div>');
  for(const [key,d] of [['left',-1],['straight',0],['right',1]]){
   $(key).onclick=()=>{p.tilt=d*(Math.abs(p.tilt)||10);update()}
  }
 }
 $(name).oninput=e=>{p[name]=Number(e.target.value);update()}
}
function fill(el,v){el.value=v;el.style.setProperty('--fill',100*(el.value-el.min)/(el.max-el.min)+'%')}
function water(v){
 if(v>=1000)return (v/1000).toFixed(2)+' L';
 if(v>0&&v<.1)return '<0.1 mL';
 return (v===0||v>=100?v.toFixed(0):v.toFixed(1))+' mL'
}
function pct(b){return b>0&&b<.005?'<1%':b>=.995&&b<1?'>99%':Math.round(100*b)+'%'}
function update(){
 q=estimate(p,.005,true);
 if(undo&&(undo.to!==[p.height,p.tilt,p.open,p.width,q.a].join()))undo=null;
 ['left','straight','right'].forEach((name,i)=>{$(name).setAttribute('aria-pressed',Math.sign(p.tilt)===i-1);$(name).disabled=!p.open});
 $('stage').classList.toggle('mapping',aerial);
 $('opacity').disabled=!p.open;
 $('opacity').setAttribute('aria-pressed',canopyVisible&&p.open);
 world.setAttribute('aria-label',aerial?'Aerial map showing the rain striking the ground, the sheltered area and the person facing right':first?'View from under the umbrella':'Side view facing right');
 $('tilt').setAttribute('aria-valuetext',tiltText(p.tilt));
 for(let [id,name,label,lo,hi,step,unit] of ranges){
  let value=name==='speed'?q.v:p[name];fill($(name),value);
  $(name+'Value').textContent=name==='tilt'?tiltText(value):(step===.1?value.toFixed(1):value)+' '+unit;
  $(name).disabled=id==='canopy'&&!p.open
 }
 $('open').checked=p.open;$('onoff').textContent=p.open?'Open':'Closed';
 $('canopy').classList.toggle('disabled',!p.open);
 $('direction').textContent=p.back?'Tailwind':'Headwind';$('direction').setAttribute('aria-label','Switch to '+(p.back?'headwind':'tailwind'));
 $('auto').setAttribute('aria-pressed',!p.speed);$('auto').textContent=p.speed?'Manual':'Auto';
 let preset=presets.findIndex(([w,r,d])=>w===p.wind&&r===p.rate&&d===p.size);
 $('preset').selectedIndex=p.back||p.speed||preset<0?5:preset;
 $('minutes').value=p.minutes;$('score').textContent=pct(q.blocked);
 $('ring').style.setProperty('--pct',q.blocked*100+'%');
 $('water').textContent=water(q.water);$('state').textContent=q.water===0?'Dry':q.water<1?'Trace':q.water<20?'Damp':q.water<100?'Wet':'Very wet';
 $('state').classList.toggle('dry',!q.water);
 $('zones').replaceChildren();
 ['Head','Torso','Legs','Feet'].forEach((label,i)=>{
  let d=document.createElement('div');d.className='zone';
  d.innerHTML='<span>'+label+'</span><div class="rail"><i style="width:'+(q.water?q.zones[i]/q.water*100:0)+'%"></i></div><b></b>';
  d.lastElementChild.textContent=q.zones[i]?water(q.zones[i]):'Dry';$('zones').append(d)
 });
 $('shelter').hidden=aerial||first||!p.open; $('shelter').textContent=show?'Hide shelter':'Show shelter';$('shelter').setAttribute('aria-pressed',show);
 $('motion').textContent=p.wind?p.wind+' km/h '+(p.back?'tailwind':'headwind'):'Calm air';
 $('angle').textContent=aerial?(Math.abs(q.u)<.001?'Vertical rain':Math.round(Math.abs(q.a)/rad)+'° from '+(q.u>0?'right':'left')):'Rain angle '+Math.round(Math.abs(q.a)/rad)+'°';
 $('comparison').textContent='Over '+p.minutes+' min, roughly '+water(q.without)+' would hit you without cover. Your current setup stops '+water(q.without-q.water)+' of it.';
 fill($('bigHeight'),p.height);$('bigOutput').textContent=p.height+' cm';$('bigHeight').disabled=!p.open;
 paint(p,q);measure();compare()
}
function measure(){
 let el=$('measure');el.hidden=first||aerial||!p.open;el.firstElementChild.textContent=p.height+' cm';
 let x=Math.min(-.24,q.cx-q.r*Math.cos(q.t)-q.depth*Math.sin(q.t)-.14);
 let pos=Math.max(70,world.clientWidth*(.5+x*scale/W));
 el.style.left=pos+'px';el.style.top=(floor-q.cz*scale)/3.6+'%';el.style.height=p.height*.01*scale/3.6+'%';
}
function tiltText(t){return t===0?'Upright':Math.abs(t)+'° '+(t>0?'right':'left')}
function detailed(b){return b===1?'100%':b>0&&b<.0005?'<0.1%':b>=.9995?'>99.9%':(b*100).toFixed(1)+'%'}
function compare(){
 let next=[p.width,q.a].join(',');
 if(next!==key){key=next;table=positions(q)}
 let nearest=Infinity,winning=table.rows.map(row=>row.reduce((n,v)=>n+(v===table.peak),0));
 curve=table.rows[p.tilt+30];optimal=p.height;
 for(let t=-30;t<=30;t++)for(let h=12;h<=75;h++){
  let dist=(64-winning[t+30])*10000+Math.abs(t-p.tilt)*100+Math.abs(h-p.height);
  if(table.rows[t+30][h-12]===table.peak&&dist<nearest){nearest=dist;bestChoice={height:h,tilt:t}}
  if(t===p.tilt&&curve[h-12]>curve[optimal-12])optimal=h
 }
 let v=curve[optimal-12],gain=(v-q.blocked)*q.without;
 $('best').disabled=!p.open||gain<1e-8;
 $('finding').textContent=!p.open?'Open the umbrella to try a position.':v===Math.min(...curve)?'Every height blocks '+detailed(v)+' at this tilt. Select a point to change both settings.':gain<1e-8?'This height gives the best protection at this tilt. Select a point to try another position.':'At this tilt, '+optimal+' cm blocks '+detailed(v)+'. That keeps an extra '+water(gain)+' off you in '+p.minutes+' min.';
 let atBest=p.open&&q.blocked===table.peak;
 if(atBest)bestChoice={tilt:p.tilt,height:p.height};
 $('potential').textContent=(atBest?'Best position · ':'Best available · ')+detailed(table.peak)+' blocked';
 $('recommend').textContent=bestChoice.height+' cm · '+tiltText(bestChoice.tilt)+(atBest?'': ' · '+water((table.peak-q.blocked)*q.without)+' less');
 $('apply').textContent=undo?'Undo':atBest?'In use':'Try best';
 $('apply').disabled=atBest&&!undo;
 drawPlot()
}
function drawPlot(){
 const chart=$('chart'),ctx=chart.getContext('2d'),w=chart.width=chart.clientWidth*2,h=chart.height=chart.clientHeight*2;
 const ramp=[[33,55,84],[48,99,152],[66,154,196],[83,207,180],[191,248,199]];
 for(let i=0;i<61;i++)for(let j=0;j<64;j++){
  let d=4*table.rows[60-i][j],idx=Math.min(3,Math.floor(d));
  ctx.fillStyle='rgb('+ramp[idx].map((v,k)=>Math.round(v+(ramp[idx+1][k]-v)*(d-idx))).join(',')+')';
  ctx.fillRect(Math.floor(j*w/64),Math.floor(i*h/61),Math.ceil(w/64)+1,Math.ceil(h/61)+1)
 }
 ctx.fillStyle='#ffffff77';ctx.fillRect(0,h/2,w,2);
 for(let b of [bestChoice,p]){
  let x=Math.max(12,Math.min(w-12,(b.height-11.5)*w/64)),y=Math.max(12,Math.min(h-12,(30.5-b.tilt)*h/61));
  ctx.beginPath();
  if(b===p)ctx.arc(x,y,9,0,Math.PI*2);else for(let i=0;i<4;i++)ctx.lineTo(x+12*Math.sin(i*Math.PI/2),y+12*Math.cos(i*Math.PI/2));
  ctx.closePath();ctx.fillStyle=b===p?'white':'#ffce35';ctx.fill();ctx.strokeStyle='#0e2033';ctx.lineWidth=4;ctx.stroke();
 }
}
$('apply').onclick=()=>{
 if(undo){Object.assign(p,undo.before);undo=null}
 else{undo={before:{height:p.height,tilt:p.tilt,open:p.open},to:[bestChoice.height,bestChoice.tilt,true,p.width,q.a].join()};Object.assign(p,bestChoice,{open:true})}
 update()
};
function plotPoint(e){
 let r=$('chart').getBoundingClientRect(),height=12+Math.min(63,Math.max(0,Math.floor((e.clientX-r.left)*64/r.width))),tilt=30-Math.min(60,Math.max(0,Math.floor((e.clientY-r.top)*61/r.height)));
 $('chart').title=height+' cm · '+tiltText(tilt)+' · '+detailed(table.rows[tilt+30][height-12])+' blocked';
 if(e.buttons===1||e.type==='pointerdown'){Object.assign(p,{height,tilt,open:true});update()}
}
$('chart').onpointerdown=e=>{$('chart').setPointerCapture(e.pointerId);plotPoint(e)};
$('chart').onpointermove=plotPoint;
$('opacity').onclick=()=>{canopyVisible=!canopyVisible;update()};
$('minutes').onchange=e=>{p.minutes=+e.target.value;update()};
$('auto').onclick=()=>{p.speed=p.speed?0:Math.round(q.v*10)/10;update()};
$('open').onchange=e=>{p.open=e.target.checked;update()};
$('direction').onclick=()=>{p.back=!p.back;update()};
$('preset').onchange=e=>{[p.wind,p.rate,p.size]=presets[e.target.selectedIndex];p.back=false;p.speed=0;update()};
$('best').onclick=()=>{p.height=optimal;update()};
$('explain').onclick=()=>$('about').showModal();$('dismiss').onclick=()=>$('about').close();
$('about').onclick=e=>{if(e.target===$('about')&&(e.offsetX<0||e.offsetX>$('about').clientWidth||e.offsetY<0||e.offsetY>$('about').clientHeight))$('about').close()};
function view(v){aerial=v==='aerial';first=v===true;$('aerial').setAttribute('aria-pressed',aerial);$('pov').setAttribute('aria-pressed',first);$('sideView').setAttribute('aria-pressed',!aerial&&!first);update()}
$('aerial').onclick=()=>view('aerial');$('sideView').onclick=()=>view(false);$('pov').onclick=()=>view(true);
function icon(id,ref,label){$(id).querySelector('use').setAttribute('href','#'+ref);$(id).setAttribute('aria-label',label);$(id).title=label}
function pause(v){paused=v;icon('freeze',v?'play':'pause',v?'Play animation':'Pause animation')}
$('freeze').onclick=()=>pause(!paused);
$('resetAll').onclick=()=>{p={...defaults};tNow=0;dist=0;show=false;canopyVisible=true;undo=null;pause(false);view('aerial')};
$('shelter').onclick=()=>{show=!show;update()};
$('enlarge').onclick=()=>{let on=document.body.classList.toggle('full');icon('enlarge',on?'shrink':'expand',on?'Exit expanded view':'Expand view');paint(p,q);measure()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('full'))$('enlarge').click()});
$('bigHeight').oninput=e=>{p.height=+e.target.value;update()};
let drag=null;
world.onpointerdown=e=>{if(!p.open)return;drag={start:e.clientY,x:e.clientX,h:p.height,t:p.tilt,axis:null};world.setPointerCapture(e.pointerId)};
world.onpointermove=e=>{
 if(!drag)return;
 let dx=e.clientX-drag.x,dy=drag.start-e.clientY;
 if(!drag.axis){if(Math.max(Math.abs(dx),Math.abs(dy))<4)return;drag.axis=Math.abs(dx)>Math.abs(dy)?'x':'y'}
 if(drag.axis==='x')p.tilt=Math.max(-30,Math.min(30,Math.round(drag.t+dx*85/world.clientWidth)));
 else p.height=Math.max(12,Math.min(75,Math.round(drag.h+dy*(aerial?110:36000/scale)/world.clientHeight)));
 update()
};
world.onlostpointercapture=()=>drag=null;
let last=0;
function frame(now){
 requestAnimationFrame(frame);
 if(now-last<1000/40)return;
 let dt=Math.min((now-last)/1000,.06);last=now;
 if(paused||document.hidden||$('about').open)return;
 tNow+=dt;dist+=dt*p.walk/3.6*scale;paint(p,q)
}
new ResizeObserver(()=>{paint(p,q);measure();drawPlot()}).observe(world);
pause(matchMedia('(prefers-reduced-motion: reduce)').matches);update();requestAnimationFrame(frame);
