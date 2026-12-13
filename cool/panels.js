import {speaker,isMeeting,positions} from './directors.js';
import {OTS} from './engine.js';
import {story,OPENING_ART,ACT_ONE_ART,STREET_ART,HOUSE_ART} from './content.js';
import {imageSize} from './images.js';
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function words(lines){return lines.map(([who,say])=>`<p>${who==='CAPTION'?'':`<span class="street-speaker">${esc(who)}</span>`}<span>${esc(say)}</span></p>`).join('')}
export function panels(sc,state,textMode=false,compact=false){
 let lines=OTS.dialogue(story,state);
 if(state.role==='street'&&['shelf','showroom-selection','no-offer'].includes(sc.id)){
  lines=lines.map(([w,t])=>[w==='BUYER'?'Camille · Buyer':w,t]);
 }
 if(state.role==='house'){
  if(isMeeting(sc.id)&&!compact){
   const [n,a,c]=positions(state);
   lines=lines.slice(0,-4).concat([n,a,c].map(v=>[v.job.toUpperCase()+' DIRECTOR',v.why]),[['YOU','If I call a vote, I need Nora and one other director.']]);
  }
  lines=lines.map(([w,t])=>[speaker(w),t]);
 }
 if(compact&&['h-board-review','h-coalition'].includes(sc.id))lines=lines.slice(0,sc.dialogue.length);
 if(compact&&sc.id==='h-hire'&&sc.memory)lines=lines.slice(0,sc.dialogue.length+1);
 if(compact&&textMode)lines=lines.map(([w,t])=>[w==='CAPTION'?'':w,t]);
 if(textMode)return `<section class="text-dialogue" aria-label="Scene dialogue">${lines.map(([w,t])=>`<p class="line"><b>${esc(w)}</b><span>${esc(t)}</span></p>`).join('')}</section>`;
 const sheet=HOUSE_ART[sc.id]||STREET_ART.scenes[sc.id];
 const variant=(sc.variants||[]).find(v=>OTS.matches(state,v.when));
 const lead=variant?.prepend&&!variant.replace?lines.slice(0,1):[];
 const count=variant?.replace?variant.replace.length:sc.dialogue.length;
 const body=lines.slice(lead.length,lead.length+count),tail=lines.slice(lead.length+count);
 let arts;
 if(sheet){
   const order=sc.id==='h-coalition'?[0,2,1,3]:sheet.order||sheet.alts.map((_,i)=>i);
   arts=order.map(i=>{
     const panel=sheet.panels?.[i];
     if(panel&&OTS.matches(state,panel.when))return {src:panel.src,alt:panel.alt};
     return {alt:sc.id==='h-coalition'&&i===1?'André reviews the sales figures.':sheet.alts[i],src:sheet.src,sheet:true,col:i%2,row:Math.floor(i/2),ratio:sheet.ratio||1.5};
   });
 }
 else if(sc.id==='copy')arts=OPENING_ART.map((src,i)=>({src,alt:['Two designers printing shirts in their basement studio','Designer looking at a laptop in surprise','Original drying shirt beside the Paris runway photograph','Designer and Maya contemplating what to do'][i]}));
 else arts=(ACT_ONE_ART[sc.id]||[]).map(p=>({src:p.src,alt:p.alt||p.shot||sc.title}));
 if(!arts.length)return `<section class="text-dialogue">${words(lines)}</section>`;
 const layout=sheet?.captionLayout;
 const frames=layout&&OTS.matches(state,layout.when)?layout.frames:null;
 const groups=arts.map(()=>[]);
 body.forEach((l,i)=>{
   const target=frames?.[i]??Math.min(arts.length-1,Math.floor(i*arts.length/Math.max(arts.length,body.length)));
   groups[target].push(l);
 });
 const callbacks=ls=>ls.length?`<div class="street-callback">${words(ls)}</div>`:'';
 return callbacks(lead)+`<div class="street-page" aria-label="${esc(sc.title)} illustrated scene">${arts.map((a,i)=>`<figure class="street-frame">${a.sheet?`<div class="street-art" role="img" aria-label="${esc(a.alt)}" style="--col:${a.col};--row:${a.row};aspect-ratio:${a.ratio}"><img src="${a.src}" alt="" aria-hidden="true" ${imageSize(a.src)} decoding="async"></div>`:`<img class="standalone" src="${a.src}" alt="${esc(a.alt)}" ${imageSize(a.src)} decoding="async">`}${groups[i].length?`<figcaption>${words(groups[i])}</figcaption>`:''}</figure>`).join('')}</div>`+callbacks(tail);
}
