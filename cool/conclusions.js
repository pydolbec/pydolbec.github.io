import {recordedAction,money,turnText} from './street-finance.js';
import {OTS} from './engine.js';
import {story,HOUSE_END_ART,STREET_ART} from './content.js';
import {explanations,evidenceFor,endingReason,directorDecisions} from './conclusion-model.js';
import {arrangementFor,strategies,pathForState,replayPath,strategyChoices} from './strategy-profile.js';
import {library,maxima,representatives,selectEnding,moveStrategy,differences} from './strategy-explorer.js';
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mounted=new WeakMap();
export function explanationHTML(state){
 const e=OTS.ending(story,state),guide=explanations[e.title],evidence=evidenceFor(state),alternative=evidence.find(h=>h.alternative)?.alternative;
 return `<section class="ending-explanation" aria-label="Why you reached this ending"><div class="eyebrow">What your choices changed</div><h2>Why you ended up here</h2><p>${esc(guide.text)}</p><p>${esc(endingReason(state))}</p>${directorDecisions(state).map(d=>`<p class="director-decision"><strong>${esc(d.label)}</strong><br>${esc(d.text)}</p>`).join('')}${alternative?`<p class="turning-point"><strong>Your final choice</strong><br>${esc(alternative.text)}</p>`:''}${evidence.length?`<details><summary>Two examples from your ${state.history.length} scenes</summary><p>The game uses your whole story to determine the ending. Here are two examples. Open “All your decisions and their effects” below to see the rest.</p>${evidence.map(h=>`<article><h3>${esc(recordedAction(state,h))}</h3><p>${turnText(state,h)}</p>${h.changes.length?`<p><strong>${esc(h.changes.join(" · "))}</strong></p>`:""}</article>`).join('')}</details>`:''}</section>`;
}
import {comparisons,summaryStats,effect,reason} from './ending-comparison.js';
const icons={next:'M4 12h16m-7-7 7 7-7 7',down:'M6 9l6 6 6-6',again:'M3 10a9 9 0 1 1 1 7M3 4v6h6',book:'M12 6Q8 3 2 5v14Q7 17 12 20Q17 17 22 19V5Q16 3 12 6v14',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'};
const icon=k=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="${icons[k]}"/></svg>`;
const pt=(i,r)=>[295+Math.sin(i*Math.PI/3)*r,147-Math.cos(i*Math.PI/3)*r];
const points=r=>r.map((v,i)=>pt(i,v).join(',')).join(' ');
function figure(defs,max){
 const ticks=Array.from({length:120},(_,i)=>{
  const t=i*Math.PI/60,len=i%5?2:6;
  return `M${295+119*Math.sin(t)} ${147-119*Math.cos(t)}l${Math.sin(t)*len} ${-Math.cos(t)*len}`;
 });
 return `<svg class="hy-chart" viewBox="0 -11 590 318" role="group" aria-label="Strategy comparison">
 <title>Each dot counts choices using one strategy. Drag it or use the arrow keys.</title>
 <path d="${ticks.join(' ')}" stroke="#efd9a966"/>
 ${[23,45.5,68,90.5,113].map(r=>`<polygon points="${points(defs.map(()=>r))}" stroke="#b3c9b887" fill="none" stroke-dasharray="${r===113?'none':'3 3'}"/>`).join('')}
 ${defs.map((d,i)=>`<path d="M295 147L${pt(i,113).join(' ')}" stroke="#bbd8c870"/>`).join('')}
 <polygon class="hy-shape" fill="#fcc7713b" stroke="#ffca78" stroke-width="3"/>
 <path class="hy-previous" fill="none" stroke="#fff1d3" stroke-width="2.5" stroke-dasharray="5 4"/>
 ${defs.map(([name,label],i)=>{
   const x=[295,418,418,295,172,172][i],y=[9,90,214,303,214,90][i];
   // A single text anchor keeps both vertical labels and their counts
   // centred on the spoke, independent of the font, language or viewport.
   const vertical=i===0||i===3;
   const axis=vertical
    ? `<text class="hy-pole" x="${x}" y="${y}"><tspan class="hy-name">${esc(name)}</tspan><tspan dx="12" data-count="${i}"></tspan></text>`
    : `<text class="hy-wide" x="${x}" y="${y}">${esc(name)}</text>
       <text class="hy-small" x="${x}" y="${y-10}">${esc(name.split(' ').slice(0,-1).join(' '))}<tspan x="${x}" dy="24">${esc(name.split(' ').at(-1))}</tspan></text><text x="${x}" y="${y+25}" data-count="${i}"></text>`;
   return `<g class="hy-label" data-axis="${i}" text-anchor="${['middle','start','start','middle','end','end'][i]}">${axis}</g>
   <circle data-old="${i}" r="5.5" stroke="#fff0d1" fill="#153831" stroke-width="2"/>`;
 }).join('')}
 ${defs.map(([,label],i)=>`<g data-dot="${i}"><circle class="hy-halo" r="22" fill="#ffeab222" stroke="#ffca78aa"/><circle data-spoke="${i}" class="radar-point" tabindex="0" r="14" role="slider" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="${max[i]}"/><text y="6" text-anchor="middle"></text></g>`).join('')}
 </svg>`;
}
function hero(s,label,alt){
 const e=OTS.ending(story,s),art=s.role==='street'?STREET_ART.endings[e.title]:HOUSE_END_ART[e.artKey||e.title];
 return `<div class="hy-card ${alt?'hy-right':'hy-left'}"><img data-art="${esc(e.title)}" alt="${esc(art.alt)}" src="${art.src}"><span class="hy-pill">${label}</span><h2 ${alt?'data-explore-title':''}>${esc(e.title)}</h2><div class="hy-stats">${summaryStats(s).map(([v,k])=>`<span><b>${v}</b> ${k}</span>`).join('')}</div></div>`;
}
export function mountEndingMap(root,actual,{hasActual=true,played=null}={}){
 mounted.get(root)?.abort();
 const events=new AbortController();mounted.set(root,events);
 const on=(el,k,fn)=>el.addEventListener(k,fn,{signal:events.signal});
 const role=actual.role,defs=strategies[role],ends=Object.keys(representatives[role]);
 const initial=hasActual?pathForState(actual):library[role][representatives[role][role==='house'?'New fans, old rules':'Luxury streetwear, on your terms']];
 const original=hasActual?actual:replayPath(role,initial.choices);
 const max=maxima[role].map((n,i)=>Math.max(n,initial.counts[i]));
 const base=hasActual?'Your ending':'Starting example';
 const options=comparisons(initial),both=options.earlier&&options.final;
 let current=played?pathForState(played):options.preferred,alternative,active=Math.max(0,current.counts.findIndex((n,i)=>n!==initial.counts[i])),edits=[],drag=null,warning='';
 const q=sel=>root.querySelector(sel);
 root.innerHTML=`<section class="strategy-board hybrid" aria-label="Compare endings">
 <div class="hy-duo" aria-live="polite">${hero(original,base,false)}<div data-right></div><span class="hy-move">${icon('next')}</span></div>
 <div class="hy-mobile"><button data-page="tools" aria-pressed="true">Strategy</button><button data-page="result" aria-pressed="false">Changes</button></div><div class="hy-grid"><div class="hy-tools">
 <div class="hy-row"><h2>${hasActual?'Explore your strategy':'Explore strategies'}</h2><button data-profile-reset>${icon('again')} ${hasActual?'Reset to my story':'Reset example'}</button></div>
 <div class="hy-info"><span>Drag a numbered dot to try a different mix of choices.</span> <button data-open="guide">Use sliders</button></div>
 ${figure(defs,max)}
 <div class="hy-legend"><span>${hasActual?'Your story':'Starting example'}</span><span data-legend>Alternative</span></div>
 </div>
 <section class="hy-result" aria-label="What changed">
 <div class="hy-row comparison-row"><div class="compare-steps" role="group" aria-label="Change one decision" ${both?'':'hidden'}><button data-compare-step="earlier" aria-label="Change an earlier decision">Earlier decision</button><button data-compare-step="final" aria-label="Change the final decision">Final decision</button></div><div data-delta class="hy-tag" role="status"></div>
 <label class="hy-browse">${icon('grid')} Browse ${ends.length} endings ${icon('down')}<select id="strategy-ending" aria-label="Explore an ending">${ends.map(t=>`<option>${esc(t)}</option>`).join('')}</select></label></div>
 <div data-pair></div><div class="hy-why" data-why></div>
 <div class="hy-row hy-bottom"><button data-open="history">${icon('book')} All decisions</button><span data-replay-action></span></div>
 </section></div>
 <dialog class="hy-dialog" aria-labelledby="hy-heading">
 <div class="hy-row hy-heading"><h2 id="hy-heading">Explore</h2><button data-dismiss>Close ×</button></div>
 <div class="hy-tabs"><button data-open="history">Decisions</button><button data-open="guide">Strategies</button><button data-open="ending">Endings</button></div>
 <div class="hy-scroll">
 <div data-panel="history"></div>
 <div data-panel="guide"><div data-guide></div><div class="strategy-sliders">${defs.map(([,label],i)=>`<label for="strategy-${i}">${esc(label)}<output id="level-${i}"></output><input type="range" id="strategy-${i}" data-level="${i}" min="0" max="${max[i]}" step="1" aria-describedby="level-${i}"></label>`).join('')}</div><div data-counted></div><p>Each axis counts decisions, with a different scale based on the examples. A choice can count toward two strategies or affect the ending without moving a dot. Changing one strategy can open or close other options.</p></div>
 <div data-panel="ending"></div></div></dialog></section>`;
 const svg=q('.hy-chart'),selector=q('#strategy-ending'),modal=q('.hy-dialog');
 const at=(s,id)=>s.history.find(h=>h.choice===id);
 function choice(s,id){
  if(!id)return '<em>Scene skipped</em>';
  const h=at(s,id),impact=effect(s,h);
  return `<strong>${h.transition?'Automatic event · ':''}${esc(recordedAction(s,h))}</strong>${impact?`<div class="hy-money">${esc(impact)}</div>`:''}`;
 }
 function pair(e){
  return `<div class="hy-pair"><div><span>${e.from&&at(original,e.from)?.transition?'Story event':hasActual?'You chose':'Starting choice'}</span>${choice(original,e.from)}</div>${icon('next')}<div><span>${e.to&&at(alternative,e.to)?.transition?'Story event':'Alternative'}</span>${choice(alternative,e.to)}</div></div>`;
 }
 function plot(){
  const radii=p=>p.counts.map((v,i)=>23+90*v/max[i]);
  const before=radii(initial),now=radii(current);
  q('.hy-shape').setAttribute('points',points(now));
  const lines=[];
  now.forEach((v,i)=>{
   const next=(i+1)%6;
   if(v!==before[i]||now[next]!==before[next])lines.push('M'+pt(i,before[i]).join(' ')+'L'+pt(next,before[next]).join(' '));
   const dot=q('[data-dot="'+i+'"]'),old=q('[data-old="'+i+'"]'),count=current.counts[i];
   dot.setAttribute('transform','translate('+pt(i,v).join(' ')+')');
   dot.classList.toggle('changed',v!==before[i]);
   dot.querySelector('text').textContent=count;
   const slider=dot.querySelector('.radar-point');
   slider.setAttribute('aria-valuenow',count);slider.setAttribute('aria-valuemax',max[i]);
   slider.setAttribute('aria-valuetext',count+(count===1?' choice':' choices'));
   old.setAttribute('cx',pt(i,before[i])[0]);old.setAttribute('cy',pt(i,before[i])[1]);
   old.setAttribute('visibility',v===before[i]?'hidden':'visible');
   q('[data-axis="'+i+'"]').classList.toggle('changed',v!==before[i]);
   const extra=q('[data-count="'+i+'"]');
   const changed=initial.counts[i]!==count;
   extra.textContent=changed?initial.counts[i]+' → '+count+(i===0||i===3?'':count===1?' choice':' choices'):'';

   q('#strategy-'+i).max=max[i];q('#strategy-'+i).value=count;
   q('#level-'+i).textContent=initial.counts[i]+' → '+count;
  });
  q('.hy-previous').setAttribute('d',lines.join(' '));
 }

 function details(){
  const title=current.title;
  const ids=new Set(strategyChoices[role][active].split(' '));
  const counted=alternative.history.filter(h=>!h.transition&&ids.has(h.choice));
  q('[data-guide]').innerHTML=`<strong>${esc(defs[active][1])}</strong><p>${esc(defs[active][3])}</p><div role="status">${esc(warning||title)} · ${edits.length} changed scenes</div>`;
  q('[data-counted]').innerHTML=`<h3>What counts toward this strategy</h3>${counted.length?'<ul>'+counted.map(h=>'<li>'+esc(recordedAction(alternative,h))+'</li>').join('')+'</ul>':'No decisions in this path use this strategy.'}`;
  q('[data-panel="ending"]').innerHTML=`<h3>${base} · ${esc(initial.title)}</h3><p>${esc(endingReason(original,false))}</p><p>${esc(arrangementFor(original,true))}</p><h3>Alternative · ${esc(title)}</h3><p>${esc(explanations[title].text)}</p><p>${esc(endingReason(alternative,false))}</p><p>${esc(arrangementFor(alternative,true))}</p><button data-another>Another example of this ending</button>`;
  const list=s=>s.history.map(h=>`<li><strong>${h.year} · ${h.transition?'Automatic event · ':''}${esc(recordedAction(s,h))}</strong><p>${turnText(s,h)}</p></li>`).join('');
  q('[data-panel="history"]').innerHTML=`<h3>${edits.length===1?'One decision changed':edits.length+' scenes changed'}</h3><p>${hasActual?'Exploring leaves your saved story untouched. ':''}${edits.length>1?'An earlier decision can change which scenes follow. These differences belong to the same path.':''}</p>${edits.map(e=>`<article><h4>${story.scenes[e.scene].year} · ${esc(story.scenes[e.scene].title)}</h4>${pair(e)}</article>`).join('')}<details ${!edits.length?'open':''}><summary>${hasActual?'Your story':'Starting example'} · All scenes</summary><ol>${list(original)}</ol></details>${edits.length?'<details><summary>Alternative · All scenes</summary><ol>'+list(alternative)+'</ol></details>':''}`;
 }
 function open(tab){
  details();
  q('#hy-heading').textContent={history:'Compare decisions',guide:'Adjust your strategy',ending:'Why these endings?'}[tab];
  for(const el of root.querySelectorAll('[data-panel]'))el.hidden=el.dataset.panel!==tab;
  for(const el of root.querySelectorAll('.hy-tabs button'))el.setAttribute('aria-pressed',String(el.dataset.open===tab));
  if(!modal.open)modal.showModal();
  q('.hy-scroll').scrollTop=0;
 }
 function paint(){
  current.counts.forEach((v,i)=>max[i]=Math.max(max[i],v));
  alternative=replayPath(role,current.choices);
  edits=differences(initial,current,original,alternative);
  const first=edits[0],multi=edits.length>1;
  const label=!first?base:played&&current.choices.join()===played.history.map(h=>h.choice).join()?'Your replay':initial.title===current.title?'Same ending':'Alternative ending';
  q('[data-right]').innerHTML=hero(alternative,label,true);
  q('[data-legend]').textContent=label==='Your replay'?'Your replay':'Alternative';
  q('[data-page="result"]').textContent='Changes ('+edits.length+')';
  selector.value=current.title;
  for(const button of root.querySelectorAll('[data-compare-step]')){
   button.setAttribute('aria-pressed',String(current===options[button.dataset.compareStep]));
  }
  q('.comparison-row').classList.toggle('with-steps',!!both);
  q('[data-delta]').textContent=!first?'Original choices':multi?edits.length+' scenes changed':story.scenes[first.scene].year+'  /  One decision changed';
  q('[data-pair]').innerHTML=first?(multi?`<div class="hy-row hy-first">First change · ${story.scenes[first.scene].year}<button data-open="history">See all ${edits.length} changes</button></div>`:'')+pair(first):`<h3>${esc(initial.title)}</h3>${esc(explanations[initial.title].text)}`;
  q('.hy-info span').textContent=edits.length&&current.counts.every((n,i)=>n===initial.counts[i])?'The dots overlap. These choices have the same strategy counts.':'Drag a numbered dot to try a different mix of choices.';
  q('[data-why]').textContent=warning||reason(original,alternative,edits);
  const replayAt=original.history.findIndex(h=>h.choice===first?.from&&!h.transition);
  q('[data-replay-action]').innerHTML=played?'<button data-return="1">Return to original</button>':!hasActual||!first||replayAt<0?'<button data-another>Try another path</button>':`<button data-fork="${replayAt}">Replay from ${original.history[replayAt].year} ${icon('next')}</button>`;
  plot();
  if(modal.open)details();
 }
 function change(i,target){
  active=i;
  const next=moveStrategy(current,i,target);
  warning=next.counts[i]===target?'':'That combination is unavailable. Showing the closest example for this strategy.';
  current=next;paint();
 }
 on(selector,'change',()=>{
  current=selectEnding(current,selector.value);warning='';paint();
 });
 on(root,'input',e=>{if(e.target.matches('[data-level]'))change(+e.target.dataset.level,+e.target.value)});
 on(root,'click',e=>{
  const axis=e.target.closest('[data-axis]');
  if(axis){active=+axis.dataset.axis;open('guide');return}
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.page){
   q('.hy-grid').classList.toggle('show-result',b.dataset.page==='result');
   for(const el of root.querySelectorAll('[data-page]'))el.setAttribute('aria-pressed',String(el===b));
   return;
  }
  if(b.dataset.open){open(b.dataset.open);return}
  if(b.hasAttribute('data-dismiss')){modal.close();return}
  if(b.dataset.compareStep){
   current=options[b.dataset.compareStep];active=Math.max(0,current.counts.findIndex((v,i)=>v!==initial.counts[i]));
  }else if(b.hasAttribute('data-profile-reset'))current=initial;
  else if(b.hasAttribute('data-another')){
   const examples=library[role].filter(p=>p.title===current.title);
   const index=examples.findIndex(p=>p.choices.join()===current.choices.join());
   current=examples[(index+1)%examples.length];if(modal.open)modal.close();
  }else return;
  warning='';paint();
 });
 on(svg,'keydown',e=>{
  const dot=e.target.closest('.radar-point');if(!dot)return;
  const i=+dot.dataset.spoke,d=['ArrowRight','ArrowUp'].includes(e.key)?1:['ArrowLeft','ArrowDown'].includes(e.key)?-1:0;
  if(e.key==='Enter'||e.key===' '){e.preventDefault();active=i;open('guide');return}
  if(d||['Home','End'].includes(e.key)){
   e.preventDefault();change(i,e.key==='Home'?0:e.key==='End'?max[i]:Math.max(0,Math.min(max[i],current.counts[i]+d)));
  }
 });
 on(svg,'pointerdown',e=>{
  const hit=e.target.closest('[data-dot]');if(!hit||e.button!==0)return;
  e.preventDefault();active=+hit.dataset.dot;
  drag={id:e.pointerId,startX:e.clientX,startY:e.clientY,moved:false};
  svg.setPointerCapture(e.pointerId);hit.querySelector('.radar-point').focus({preventScroll:true});
 });
 on(svg,'pointermove',e=>{
  if(drag?.id!==e.pointerId)return;
  if(!drag.moved&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<5)return;
  drag.moved=true;
  const a=active*Math.PI/3,p=svg.createSVGPoint();
  p.x=e.clientX;p.y=e.clientY;
  const {x,y}=p.matrixTransform(svg.getScreenCTM().inverse());
  const n=Math.round(((x-295)*Math.sin(a)-(y-147)*Math.cos(a)-23)/90*max[active]);
  const target=Math.max(0,Math.min(max[active],n));
  if(target!==current.counts[active]&&target!==drag.target)change(active,target);
  drag.target=target;
 });
 on(svg,'pointerup',e=>{
  if(drag?.id!==e.pointerId)return;
  const tap=!drag.moved;drag=null;if(tap)open('guide');
 });
 on(svg,'pointercancel',()=>drag=null);on(svg,'lostpointercapture',()=>drag=null);
 paint();return {snapshot:()=>structuredClone(current)};
}

