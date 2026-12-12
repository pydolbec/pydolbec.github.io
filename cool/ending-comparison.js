import {library,moveStrategy,differences,maxima} from './strategy-explorer.js';
import {story} from './content.js';
import {OTS} from './engine.js';
import {money} from './street-finance.js';

// Prefer legal one-step variations. If none changes the ending, compare
// complete routes, with the fewest added, changed or missed scenes first.
export function nearby(original){
 const role=original.role;
 let best,score=Infinity;
 function consider(p){
  if(p.title===original.title)return;
  const distance=p.counts.reduce((n,v,i)=>n+Math.abs(v-original.counts[i]),0);
  const cost=differences(original,p).length*100+distance;
  if(cost<score){score=cost;best=p}
 }
 for(let i=0;i<6;i++){
  for(const d of [1,-1]){
   const target=original.counts[i]+d;
   if(target<0||target>Math.max(original.counts[i],maxima[role][i]))continue;
   consider(moveStrategy(original,i,target));
   if(score===101)return best;
  }
 }
 if(score>=200)library[role].forEach(consider);
 return best;
}
export function summaryStats(s){
 const r=s.resources;
 return s.role==='street'?[[r.cr+r.cm,'recognition points'],[money(r.$),'left']]:[[r.co,'cultural relevance'],[r.ex,'exclusivity']];
}
export function effect(s,h){
 if(!h)return '';
 if(s.role==='street'){
  if(!h.finance)return '';
  const value=h.finance.after-h.finance.before;
  const entries=h.finance.entries;
  if(entries.length>1||entries.some(e=>e.kind==='repayment'||e.reason.startsWith('Payment after costs from'))){
   const parts=entries.filter(e=>e.amount).map(e=>(e.kind==='repayment'?'Repay ':e.reason.startsWith('Payment after costs from')?'Prior orders +':e.amount<0?'Spend ':'Receive ')+money(e.amount));
   if(parts.length)return parts.join(' · ');
  }
  return value===0?'No budget change':(h.choice==='shelf.1'?'Earn ':value>0?'Gain ':'Spend ')+money(value);
 }
 const labels={co:'Relevance',ex:'Exclusivity',ct:'Control'};
 const delta={...h.effects};
 if(h.carry)delta[h.carry.key]=h.carry.base;
 const parts=Object.keys(labels).filter(k=>delta[k]).map(k=>labels[k]+' '+(delta[k]>0?'+':'')+delta[k]);
 if(h.carry)for(const item of h.carry.items)parts.push(item.label+' '+(item.points>0?'+':'')+item.points);
 return parts.join(' · ')||'No score change';
}
export function reason(a,b,edits){
 const r=b.resources,f=b.flags,old=a.resources;
 const title=OTS.ending(story,b).title;
 const same=title===OTS.ending(story,a).title;
 if(!edits.length)return 'You’re looking at the original decisions. Drag a dot or browse the endings to compare another path.';
 const prefix=same?'Same ending. ':'';
 if(b.role==='house'){
  if(r.co<6||r.ex<6)return prefix+'Vauclair needs 6 points each in cultural relevance and exclusivity. '+(r.co<6&&r.ex<6?'Both fall short.':r.co<6?'The house keeps its prestige but loses younger buyers.':'Younger buyers come back, but the house loses some of its exclusivity.');
  const rule='Both scores reach at least 6. ';
  if(f.joint_council)return prefix+rule+'The director and workshop now share the final vote on designs.';
  if(f.director_mandate)return prefix+rule+'You give the new director final approval over the clothes.';
  if(f.atelier_veto)return prefix+rule+'The workshop can still block the new director’s designs.';
  const control=r.ct-(b.history.find(h=>h.scene==='h-final-rope')?.effects.ct||0);
  return prefix+rule+'With '+control+' control points before the final campaign, '+(control>=3?'Vauclair’s leadership keeps the final say.':'the new head of menswear has room to lead.');
 }
 if(f.cd)return prefix+'You take the menswear job at Vauclair. '+(r.au>=2?'You have enough creative freedom to change how the house works.':'With fewer than 2 creative freedom points, you have to work within the house’s rules.');
 if(f.sold)return prefix+'You sell 51% of your label. The buyer gains control, regardless of how many recognition points you earn.';
 if(f.paused_label)return prefix+'You put production on hold to pay the bills. Your income now comes from design commissions.';
 if(r.cr<6||r.cm<6)return prefix+'It takes 6 recognition points to establish a following in each audience. '+(r.cr<6&&r.cm<6?'Neither audience reaches 6.':r.cm<6?'Only your streetwear following reaches 6.':'Only high fashion reaches 6.');
 const total=r.cr+r.cm;
 if(edits.length===1&&edits[0].to==='shelf.2'&&old.cr+1===r.cr&&old.cm+1===r.cm&&total>=18&&old.cr+old.cm<18)
  return 'The pop-up draws a crowd and catches a luxury buyer’s eye. You gain a point in streetwear and another in high fashion. That brings you from '+(total-2)+' to '+total+' points, enough for this ending.';
 return prefix+'You keep control and earn '+r.cr+' points in streetwear and '+r.cm+' in high fashion. '+(total>=18?'That meets both requirements for your own house, 6 in each and 18 in total.':'You reach 6 in each audience but fall short of the 18 total needed for your own house.');
}

