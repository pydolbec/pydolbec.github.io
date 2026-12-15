const $=id=>document.getElementById(id);
let p={...Rain.initial},q,sky,summary,optimal,table,bestChoice,undo=null,goal='mean',weatherKey='',chartKey='',windIndex=0,dropIndex=0,cycling=false,nextWind=0,job=null,timer,scheduled;
const ranges=[
 ['canopy','height','Height above head',12,75,1,'cm'],
 ['canopy','width','Canopy diameter',70,160,5,'cm'],
 ['canopy','tilt','Tilt',-30,30,1,'°'],
 ['canopy','side','Sideways tilt',-30,30,1,'°'],
 ['weather','rate','Rainfall',.5,50,.5,'mm/h'],
 ['weather','wind','Wind speed',0,40,1,'km/h'],
 ['gusts','gust','Speed variation',0,20,1,'km/h'],
 ['gusts','spread','Direction variation',0,90,5,'°'],
 ['single','size','Drop diameter',.6,5,.1,'mm'],
 ['single','speed','Fall speed',1,12,.1,'m/s'],
 ['pace','walk','Walking speed',0,8,.5,'km/h'],
 ['bodySettings','stature','Body height',150,205,1,'cm'],
 ['bodySettings','shoulders','Shoulder width',40,64,1,'cm'],
 ['bodySettings','reach','Grip ahead of centre',29,42,1,'cm']
];
const presets=[
 [12,6,'steady',5,20,0],[0,6,'steady',0,0,0],[5,1,'drizzle',2,15,0],[12,35,'storm',7,25,0],
 [35,12,'steady',10,30,0],[13,6,'steady',4,20,90],[12,6,'single',0,0,0]
];
const compass=a=>['right','bottom right','bottom','bottom left','left','top left','top','top right'][Math.round(a/45)%8];
const direction=a=>a%45===0?compass(a):a+'°';
const sideText=a=>a===0?'Centred':Math.abs(a)+'° '+(a>0?'bottom':'top');
const windText=w=>w.speed?w.speed+' km/h · '+direction(w.angle):'Calm';
function requestUpdate(){if(!scheduled)scheduled=requestAnimationFrame(()=>{scheduled=0;update()})}
function inputs(){
 for(let [id,name,label,lo,hi,step,unit] of ranges){
 let block=document.createElement('div');
 let extra=name==='side'?'<button id="aim" title="Set sideways tilt toward the central wind">Aim</button>':name==='speed'?'<button id="auto" title="Calculate fall speed from drop diameter">Auto</button>':'';
 block.innerHTML='<div class="row"><label for="'+name+'">'+label+'</label>'+extra+'<output id="'+name+'Value" for="'+name+'"></output></div><input type="range" id="'+name+'" min="'+lo+'" max="'+hi+'" step="'+step+'">';
 $(id).appendChild(block);
 if(name==='tilt'){
  block.insertAdjacentHTML('beforeend','<div class="lean"><button id="left">Left</button><button id="straight">Upright</button><button id="right">Right</button></div>');
  for(const [key,d] of [['left',-1],['straight',0],['right',1]]){
   $(key).onclick=()=>{p.tilt=d*(Math.abs(p.tilt)||10);if(!d)p.side=0;update()}
  }
 }
 $(name).oninput=e=>{p[name]=Number(e.target.value);requestUpdate()}
 }
}
inputs();
function fill(el,v){el.value=v;el.style.setProperty('--fill',100*(el.value-el.min)/(el.max-el.min)+'%')}
function water(v){
 if(v>=1000)return (v/1000).toFixed(2)+' L';
 if(v>0&&v<.1)return '<0.1 mL';
 return (v===0||v>=100?v.toFixed(0):v.toFixed(1))+' mL'
}
function pct(b){return b>0&&b<.005?'<1%':b>=.995&&b<1?'>99%':Math.round(100*b)+'%'}
function tiltText(t){return t===0?'Centred':Math.abs(t)+'° '+(t>0?'right':'left')}
function detailed(b){return b===1?'100%':b>0&&b<.0005?'<0.1%':b>=.9995?'>99.9%':(b*100).toFixed(1)+'%'}
function initSamples(){
 windIndex=sky.groups.findIndex(w=>w.speed===p.wind&&(!p.wind||w.angle===p.bearing));
 if(windIndex<0)windIndex=0;
 dropIndex=Math.floor(sky.drops.length/2);
 $('whichDrop').replaceChildren(...sky.drops.map((d,i)=>new Option(d.d.toFixed(2)+' mm',i)));
 $('whichWind').replaceChildren(...sky.groups.map((w,i)=>new Option(windText(w),i)));
 $('whichWind').disabled=sky.groups.length===1;$('whichDrop').disabled=sky.drops.length===1;
 $('cycle').disabled=sky.groups.length===1;
 if(sky.groups.length===1)cycling=false;
 nextWind=tNow+2.5;
 let bars=$('bars');bars.replaceChildren();
 for(const d of sky.drops){
   let b=document.createElement('button');

   b.onclick=()=>{dropIndex=sky.drops.indexOf(d);refreshSample()};bars.append(b)
 }
}
function refreshSample(){
 q=sampleView(p,summary,sky,windIndex,dropIndex);
 $('whichDrop').value=dropIndex;$('whichWind').value=windIndex;
 $('cycle').setAttribute('aria-pressed',cycling);$('cycle').textContent=cycling?'Stop':'Cycle';
 [...$('bars').children].forEach((el,i)=>el.classList.toggle('chosen',i===dropIndex));
 $('diamLabel').textContent=q.drop.toFixed(2)+' mm · '+q.v.toFixed(1)+' m/s · '+detailed(summary.bySize[dropIndex])+' blocked';
 $('motion').textContent=windText(q.wind);
 $('angle').textContent=aerial?'Sample · '+pct(q.sample)+' blocked':Math.round(Math.acos(q.ray.dz)/rad)+'° from vertical';
 $('shelter').hidden=aerial||first||!p.open;$('shelter').textContent=show?'Hide shelter':'Show shelter';$('shelter').setAttribute('aria-pressed',show);
 [...$('matrix').children].forEach((row,i)=>row.classList.toggle('viewing',windIndex===i));
 paint(p,q);measure()
}
function update(){
 let next=[p.profile,p.profile==='single'?p.size+':'+p.speed:p.rate,p.wind,p.bearing,p.gust,p.spread,p.walk,p.stature,p.shoulders,p.reach].join('/');
 if(next!==weatherKey){weatherKey=next;sky=Rain.prepare(p);initSamples()}
 let floorHeight=Rain.lowest(p,Rain.geometry(p));
 if(p.height<floorHeight)p.height=floorHeight;
 $('heightNote').hidden=floorHeight<=12;
 $('heightNote').textContent='Minimum clearance for this position is '+floorHeight+' cm.';
 $('height').min=$('bigHeight').min=floorHeight;
 if(undo&&undo.to!==[p.height,p.tilt,p.open,p.width,p.side,next].join())undo=null;
 ['left','straight','right'].forEach((name,i)=>{$(name).setAttribute('aria-pressed',Math.sign(p.tilt)===i-1&&(!p.side||p.tilt!==0));$(name).disabled=!p.open});
 $('stage').classList.toggle('mapping',aerial);
 $('opacity').disabled=!p.open;$('aim').disabled=!p.open;
 $('opacity').setAttribute('aria-pressed',canopyVisible&&p.open);
 world.setAttribute('aria-label',aerial?'Aerial rain sample, person facing right':first?'View from under the umbrella':'Side view facing right');
 $('tilt').setAttribute('aria-valuetext',tiltText(p.tilt));$('side').setAttribute('aria-valuetext',sideText(p.side));
 for(let [id,name,label,lo,hi,step,unit] of ranges){
  let value=name==='speed'?p.speed||Rain.fall(p.size):p[name];fill($(name),value);
  $(name+'Value').textContent=name==='tilt'?tiltText(value):name==='side'?sideText(value):(name==='gust'||name==='spread'?'±':'')+(step===.1?value.toFixed(1):value)+(unit==='°'?'':' ')+unit;
  $(name).disabled=id==='canopy'&&!p.open
 }
 $('open').checked=p.open;$('onoff').textContent=p.open?'Open':'Closed';$('canopy').classList.toggle('disabled',!p.open);
 $('profile').value=p.profile;$('bearing').value=p.bearing;$('single').hidden=p.profile!=='single';$('distribution').hidden=p.profile==='single';
 $('auto').setAttribute('aria-pressed',!p.speed);$('auto').textContent=p.speed?'Manual':'Auto';
 let preset=presets.findIndex(([w,r,d,g,s,b])=>w===p.wind&&r===p.rate&&d===p.profile&&g===p.gust&&s===p.spread&&b===p.bearing&&(d!=='single'||(!p.speed&&p.size===2)));
 if(preset===6&&['walk','height','width','tilt','side','reach','stature','shoulders','open','minutes'].some(k=>p[k]!==Rain.initial[k]))preset=-1;
 $('preset').selectedIndex=preset<0?presets.length:preset;
 summary=Rain.rate(p,sky);
 const v=summary;
 [...$('bars').children].forEach((b,i)=>{
   const d=sky.drops[i];
   b.style.setProperty('--portion',v.bySize[i]*100+'%');
   b.title=d.d.toFixed(2)+' mm · '+detailed(v.bySize[i])+' blocked · '+(100*d.w).toFixed(1)+'% of rainwater';
   b.setAttribute('aria-label',b.title)
 });
 $('spanLabel').innerHTML='<span>'+sky.drops[0].d.toFixed(2)+' mm</span><span>'+sky.drops.at(-1).d.toFixed(2)+' mm</span>';
 $('minutes').value=p.minutes;$('score').textContent=pct(v.blocked);
 $('ring').style.setProperty('--pct',v.blocked*100+'%');
 $('water').textContent=water(v.water);$('state').textContent=v.water===0?'Dry':v.water<1?'Trace':v.water<20?'Damp':v.water<100?'Wet':'Very wet';
 $('state').classList.toggle('dry',!v.water);
 $('zones').replaceChildren();
 ['Head','Torso','Legs','Feet'].forEach((label,i)=>{
  let d=document.createElement('div');d.className='zone';
  d.innerHTML='<span>'+label+'</span><div class="rail"><i style="width:'+(v.water?v.zones[i]/v.water*100:0)+'%"></i></div><b></b>';
  d.lastElementChild.textContent=v.zones[i]?water(v.zones[i]):'Dry';$('zones').append(d)
 });
 $('comparison').textContent='Over '+p.minutes+' min, roughly '+water(v.without)+' would hit you without cover. Your current setup stops '+water(v.without-v.water)+' of it.';
 fill($('bigHeight'),p.height);$('bigOutput').textContent=p.height+' cm';$('bigHeight').disabled=!p.open;
 scenarioList();refreshSample();scheduleChart(next+'|'+p.side+'|'+p.width);
 $('trial').querySelector('button').disabled=!!p.walk;
 $('trialNote').textContent=p.walk?'Set walking speed to zero for this test.':'Current model prediction with umbrella open · '+detailed(p.open?v.blocked:Rain.rate({...p,open:true},sky).blocked);
}
function scenarioList(){
 let {stats,worst,max,blocked}=summary;
 $('variation').textContent=worst===max?pct(worst):pct(worst)+' – '+pct(max);
 $('rangeLink').firstElementChild.textContent=stats.length===1?'Steady wind':'Across '+stats.length+' winds';
 let bar=$('rangeTrack');bar.style.setProperty('--lo',worst*100+'%');bar.style.setProperty('--hi',max*100+'%');bar.style.setProperty('--mid',blocked*100+'%');
 const volumes=stats.map(w=>w.miss*p.rate*1000*p.minutes/60);
 $('exposure').textContent=(stats.length===1?'At this wind, ': 'If each wind lasted the full '+p.minutes+' min, ')+(stats.length===1?water(volumes[0]):water(Math.min(...volumes))+' to '+water(Math.max(...volumes)))+' would reach you.';
 $('matrix').replaceChildren();
 stats.forEach((w,i)=>{
   let b=document.createElement('button');b.innerHTML='<span>'+windText(w)+'</span><div class="rail"><i style="width:'+w.blocked*100+'%"></i></div><b></b>';
   b.lastElementChild.textContent=detailed(w.blocked);b.title='Scenario weight '+(100*w.weight)+'% · '+water(volumes[i]);
   b.onclick=()=>{cycling=false;windIndex=i;refreshSample();$('stage').scrollIntoView({block:'start'})};$('matrix').appendChild(b)
 });
}
function measure(){
 let el=$('measure');el.hidden=first||aerial||!p.open;el.firstElementChild.textContent=p.height+' cm';
 let x=Math.min(-.24,q.cx-q.r*Math.cos(q.t)-q.depth*Math.sin(q.t)-.14);
 let pos=Math.max(70,world.clientWidth*(.5+x*scale/W));
 el.style.left=pos+'px';el.style.top=(floor-q.cz*scale)/3.6+'%';el.style.height=p.height*.01*scale/3.6+'%';
}
function scheduleChart(key){
 if(key===chartKey){if(table)compare();return}
 chartKey=key;table=null;
 if(job){job.terminate();job=null}clearTimeout(timer);
 $('apply').disabled=$('best').disabled=true;$('apply').textContent='Testing…';$('potential').textContent='Comparing positions';$('recommend').textContent='Checking the selected winds and drop sizes';
 $('finding').textContent='Calculating protection…';$('chart').style.opacity='.3';
 const done=data=>{if(key!==chartKey)return;table=data;$('chart').style.opacity=1;compare()};
 timer=setTimeout(()=>{
   const fallback=()=>{if(key===chartKey)done(Rain.chart(p,sky))};
   try{
     const worker=job=new Worker('optimizer.js?v=3');
     worker.onmessage=e=>{if(job!==worker)return;worker.terminate();job=null;done(e.data)};
     worker.onerror=()=>{if(job!==worker)return;worker.terminate();job=null;fallback()};
     worker.postMessage(p)
   }catch{fallback()}
 },95)
}
function compare(){
 if(!table)return;
 let rows=goal==='mean'?table.rows:table.low,alt=goal==='mean'?table.low:table.rows;
 let rank=-1,tie=-1,nearest=Infinity;const curve=rows[p.tilt+30];optimal=p.height;
 for(let t=-30;t<=30;t++)for(let h=table.limits[t+30];h<=75;h++){
   let d=Math.abs(t-p.tilt)*2+Math.abs(h-p.height),v=rows[t+30][h-12],a=alt[t+30][h-12];
   if(v>rank+1e-10||(Math.abs(v-rank)<1e-10&&(a>tie+1e-10||(Math.abs(a-tie)<1e-10&&d<nearest)))){
     bestChoice={height:h,tilt:t};rank=v;tie=a;nearest=d
   }
   if(t===p.tilt&&curve[h-12]>curve[optimal-12]+1e-10)optimal=h
 }
 const metric=goal==='mean'?'average':'worst wind';
 const atBest=p.open&&nearest===0;
 $('best').disabled=!p.open||optimal===p.height;
 $('finding').textContent='At this tilt, '+optimal+' cm gives '+detailed(curve[optimal-12])+' protection ('+metric+'). '+(p.side?'Sideways tilt stays at '+sideText(p.side).toLowerCase()+' of the map.':'The comparison keeps the umbrella centred sideways.');
 $('potential').textContent=(atBest?'In use':goal==='mean'?'Best average':'Best in worst wind')+' · '+detailed(rank)+' blocked';
 $('recommend').textContent=bestChoice.height+' cm · '+tiltText(bestChoice.tilt)+' · '+detailed(tie)+(goal==='mean'?' worst':' avg.');
 $('apply').textContent=undo?'Undo':atBest?'In use':'Try best';
 $('apply').disabled=atBest&&!undo;
 drawPlot()
}

function selectGoal(value){
 goal=value;undo=null;
 for(let id of ['mean','robust'])$(id).setAttribute('aria-pressed',id===goal);
 compare()
}
for(let id of ['mean','robust'])$(id).onclick=()=>selectGoal(id);
$('whichDrop').onchange=e=>{dropIndex=+e.target.value;refreshSample()};
$('whichWind').onchange=e=>{cycling=false;windIndex=+e.target.value;refreshSample()};
$('cycle').onclick=()=>{cycling=!cycling;nextWind=tNow+2.5;if(cycling){pause(false);windIndex=(windIndex+1)%sky.groups.length}refreshSample()};
$('rangeLink').onclick=()=>$('scenarios').scrollIntoView({block:'center'});
$('worst').onclick=()=>{cycling=false;windIndex=summary.stats.findIndex(w=>w.blocked===summary.worst);refreshSample();$('stage').scrollIntoView({block:'start'})};
$('aim').onclick=()=>{p.side=Math.max(-30,Math.min(30,Math.round(Math.atan2(p.wind*Math.sin(p.bearing*rad)/3.6,sky.drops[sky.drops.length>>1].v)/rad)));update()};
$('bearing').onchange=e=>{p.bearing=+e.target.value;update()};
$('profile').onchange=e=>{p.profile=e.target.value;update()};
$('preset').onchange=e=>{
 let i=e.target.selectedIndex;
 if(i===6){p={...Rain.initial};cycling=false;weatherKey='';selectGoal('mean')}
 [p.wind,p.rate,p.profile,p.gust,p.spread,p.bearing]=presets[i];
 p.speed=0;p.size=2;update()
};
const storeName='raincheck.trials.v3';
let trials=[];
try{const saved=JSON.parse(localStorage.getItem(storeName));if(Array.isArray(saved))trials=saved.filter(t=>t&&Number.isFinite(t.measured)&&Number.isFinite(t.predicted))}catch{}
function renderTrials(save=false){
 let last=trials.at(-1),n=trials.length;
 $('download').disabled=$('removeLast').disabled=!n;
 $('observations').textContent=n?'Last trial · '+last.measured.toFixed(1)+'% measured, '+last.predicted.toFixed(1)+'% predicted. Mean absolute error across '+n+(n===1?' trial':' trials')+' · '+(trials.reduce((s,t)=>s+Math.abs(t.measured-t.predicted),0)/n).toFixed(1)+' percentage points.':'No trials recorded yet.';
 if(save)try{localStorage.setItem(storeName,JSON.stringify(trials))}catch{$('observations').textContent+=' Storage unavailable. Download to keep a copy.'}
}
$('trial').onsubmit=e=>{
 e.preventDefault();if(p.walk)return;
 const bare=$('bare').valueAsNumber,held=$('held').valueAsNumber;
 if(!(bare>0&&held>=0&&Number.isFinite(held/bare)))return;
 const predicted=100*(p.open?summary:Rain.rate({...p,open:true},sky)).blocked;
 const {back,open,...settings}=p;
 trials.push({time:new Date().toISOString(),bare_g:bare,held_g:held,measured:100*(1-held/bare),predicted,...settings});
 renderTrials(true);e.target.reset()
};
$('removeLast').onclick=()=>{trials.pop();renderTrials(true)};
$('download').onclick=()=>{
 if(!trials.length)return;
 const keys=Object.keys(trials[0]),rows=[keys,...trials.map(t=>keys.map(k=>t[k]))];
 const url=URL.createObjectURL(new Blob([rows.map(r=>r.join(',')).join('\r\n')],{type:'text/csv'}));
 const link=document.createElement('a');link.href=url;link.download='raincheck-trials.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
};
renderTrials();
function drawPlot(){
 if(!table)return;
 const rows=goal==='mean'?table.rows:table.low;
 const chart=$('chart'),ctx=chart.getContext('2d'),w=chart.width=chart.clientWidth*2,h=chart.height=chart.clientHeight*2;
 const ramp=[[33,55,84],[48,99,152],[66,154,196],[83,207,180],[191,248,199]];
 for(let i=0;i<61;i++)for(let j=0;j<64;j++){
  let d=4*Math.min(1,Math.max(0,rows[60-i][j])),idx=Math.min(3,Math.floor(d));
  ctx.fillStyle=j+12<table.limits[60-i]?'#cbd2db':'rgb('+ramp[idx].map((v,k)=>Math.round(v+(ramp[idx+1][k]-v)*(d-idx))).join(',')+')';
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
 else{undo={before:{height:p.height,tilt:p.tilt,open:p.open},to:[bestChoice.height,bestChoice.tilt,true,p.width,p.side,weatherKey].join()};Object.assign(p,bestChoice,{open:true})}
 update()
};
function plotPoint(e){
 if(!table)return;
 let r=$('chart').getBoundingClientRect(),height=12+Math.min(63,Math.max(0,Math.floor((e.clientX-r.left)*64/r.width))),tilt=30-Math.min(60,Math.max(0,Math.floor((e.clientY-r.top)*61/r.height)));
 $('chart').title=height+' cm · '+tiltText(tilt)+' · '+(height<table.limits[tilt+30]?'Too low':detailed(table.rows[tilt+30][height-12])+' avg. · '+detailed(table.low[tilt+30][height-12])+' worst');
 if(e.buttons===1||e.type==='pointerdown'){Object.assign(p,{height,tilt,open:true});requestUpdate()}
}
$('chart').onpointerdown=e=>{$('chart').setPointerCapture(e.pointerId);plotPoint(e)};
$('chart').onpointermove=plotPoint;
$('opacity').onclick=()=>{canopyVisible=!canopyVisible;update()};
$('minutes').onchange=e=>{p.minutes=+e.target.value;update()};
$('auto').onclick=()=>{p.speed=p.speed?0:Math.round(Rain.fall(p.size)*10)/10;update()};
$('open').onchange=e=>{p.open=e.target.checked;update()};
$('best').onclick=()=>{p.height=optimal;update()};
$('explain').onclick=()=>$('about').showModal();$('dismiss').onclick=()=>$('about').close();
$('about').onclick=e=>{if(e.target===$('about')&&(e.offsetX<0||e.offsetX>$('about').clientWidth||e.offsetY<0||e.offsetY>$('about').clientHeight))$('about').close()};
function view(v){aerial=v==='aerial';first=v===true;$('aerial').setAttribute('aria-pressed',aerial);$('pov').setAttribute('aria-pressed',first);$('sideView').setAttribute('aria-pressed',!aerial&&!first);update()}
$('aerial').onclick=()=>view('aerial');$('sideView').onclick=()=>view(false);$('pov').onclick=()=>view(true);
function icon(id,ref,label){$(id).querySelector('use').setAttribute('href','#'+ref);$(id).setAttribute('aria-label',label);$(id).title=label}
function pause(v){paused=v;icon('freeze',v?'play':'pause',v?'Play animation':'Pause animation')}
$('freeze').onclick=()=>pause(!paused);
$('resetAll').onclick=()=>{p={...Rain.initial};cycling=false;weatherKey='';selectGoal('mean');tNow=0;dist=0;show=false;canopyVisible=true;undo=null;pause(false);view('aerial')};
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
 requestUpdate()
};
world.onlostpointercapture=()=>drag=null;
let last=0;
function frame(now){
 requestAnimationFrame(frame);
 if(now-last<1000/40)return;
 let dt=Math.min((now-last)/1000,.06);last=now;
 if(paused||document.hidden||$('about').open)return;
 tNow+=dt;
 if(cycling&&tNow>=nextWind){windIndex=(windIndex+1)%sky.groups.length;nextWind=tNow+2.5;refreshSample()}
 dist+=dt*p.walk/3.6*scale;paint(p,q)
}
new ResizeObserver(()=>{paint(p,q);measure();drawPlot()}).observe(world);
pause(matchMedia('(prefers-reduced-motion: reduce)').matches);update();requestAnimationFrame(frame);
