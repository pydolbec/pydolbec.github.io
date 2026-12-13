import {jointAuthority} from './mandate.js';
import {pathForState} from './strategy-profile.js';
import {library,moveStrategy,differences,maxima} from './strategy-explorer.js';
import {story} from './content.js';
import {OTS} from './engine.js';
import {money} from './street-finance.js';

// Prefer legal one-step variations. If none changes the ending, compare
// complete routes, with the fewest added, changed or missed scenes first.
export function nearby(original){return comparisons(original).preferred}
export function comparisons(original){
 const options=singleChanges(original);
 return {...options,preferred:options.earlier||options.final||fallback(original)};
}
function singleChanges(original){

 const earlier=[],last=[];

 const role=original.role;
 // A decision can change the ending without changing a strategy count.
 // Try each legal substitution, keeping every subsequent action identical.
 const state=OTS.init(story,role);

 for(const [i,id] of original.choices.entries()){
  for(const o of OTS.choices(story,state)){
   if(!o.available||o.id===id)continue;
   const fork=structuredClone(state);
   OTS.choose(story,fork,o.id);
   let j=i+1;
   for(;j<original.choices.length;j++){
    const next=original.choices[j];
    if(fork.finished||fork.current!==next.split('.')[0]||!OTS.choices(story,fork).some(c=>c.id===next&&c.available))break;
    OTS.choose(story,fork,next);
   }
   if(!fork.finished||j!==original.choices.length||OTS.ending(story,fork).title===original.title)continue;
   const p=pathForState(fork);
   const distance=p.counts.reduce((n,v,k)=>n+Math.abs(v-original.counts[k]),0);
   const hit=role==='house'&&fork.resources.co>=6&&fork.resources.ex>=6;
   const priority=(distance===0?20:distance)+(role==='house'&&!hit?50:0);
   (i===original.choices.length-1?last:earlier).push({p,priority});
  }
  OTS.choose(story,state,id);
 }
 const final=last.sort((a,b)=>a.priority-b.priority)[0]?.p;
 // Prefer a route to the same ending that preserves the player's last choice.
 const rank=c=>c.priority-(final&&c.p.title===final.title?8:0);
 return {earlier:earlier.sort((a,b)=>rank(a)-rank(b))[0]?.p,final};
}
function fallback(original){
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
 if(s.flags.cd)return [[r.au,'creative freedom'],[money(r.$),'left']];
 return s.role==='street'?[[r.cr+r.cm,'recognition points'],[money(r.$),'left']]:[[r.co,'cultural relevance'],[r.ex,'exclusivity']];
}
const callbacks={
 'Double standard':'Skaters recall your legal threat',
 'Hoodie dispute':'Skaters recall the copied hoodie',
 'Public credit':'Past collaborators speak up for you',
 'Rival calendar':'Buyers attend the rival show',
 'Guest designers':'Designers bring their own buyers',
 'Outlet logo':'Retailers cut orders over the logo',
 'Workshop capacity':'The workshop rushes the finish',
 '2016 trial':'Trial customers return',
 '2017 pop-ups':'Buyers follow your former partner',
 '2017 partnership':'Your partner brings buyers back',
 'Apprentice training':'Apprentices preserve the cut',
 'Committee seats':'The committee recruits new applicants'
};
const signed=n=>(n>0?'+':'')+n;
export function effect(s,h){
 if(!h)return '';
 const parts=[];
 if(s.role==='street'){
  for(const [key,name] of [['cr','Streetwear'],['cm','Fashion']]){
   let before=story.initial.street[key];
   for(const row of s.history){
    const after=Math.max(0,Math.min(story.max,before+(row.effects[key]||0)));
    if(row.choice===h.choice){
     if(after!==before)parts.push(name+' '+signed(after-before));
     break;
    }
    before=after;
   }
  }
  if(h.effects.au)parts.push('Creative freedom '+signed(h.effects.au));
  const ownership={'stake.1':'Buyer owns 51%','stake.2':'You keep a majority','stake.3':'Shared ownership','stake.4':'You keep 100%'};
  if(ownership[h.choice])parts.push(ownership[h.choice]);
  const rights={'name.3':'Crew shares ownership','crew-credit.1':'Maya shares approval','crew-credit.3':'Crew shares ownership','tour-merch.1':'Rafi owns half the tour designs',
   'partner-terms.1':s.flags.partner_refused?'Partners declined the buyout':'You bought the design rights',
   'partner-terms.2':'Shared designs excluded','partner-counter.1':'Shared designs excluded','partner-counter.2':'Partners keep their vote','partner-terms.3':'Partners keep their vote'};
  if(rights[h.choice])parts.push(rights[h.choice]);
  const cash=h.finance?.after-h.finance?.before;
  if(cash)parts.push((cash>0?'+':'−')+money(Math.abs(cash))+' net');
  else if(h.finance?.entries.some(e=>e.amount))parts.push('$0 net');
  if(h.finance?.entries.some(e=>e.reason.startsWith('Payment after costs from')))parts.push('Includes earlier orders');
  if(h.finance?.entries.some(e=>e.kind==='repayment'))parts.push('After repayment');
  if(h.choice==='funding-crisis.1')parts.push('$2,000 due later');
  if(h.choice==='funding-crisis.2')parts.push('$4,000 to repay');
  return parts.join(' · ')||'No immediate point or cash change';
 }
 for(const [key,name] of [['co','Relevance'],['ex','Exclusivity']]){
  if(h.change[key])parts.push(name+' '+signed(h.change[key]));
 }
 const terms={'h-stake.1':'Vauclair controls the label','h-stake.2':'Founders keep control','h-stake.3':'No investment','h-workshop.1':'Shared approval','h-workshop.2':'Workshop veto','h-workshop.3':'Director approves','h-coalition.3':'Board approves designs','h-coalition.1':'One season authorized · Demand study requested',
  'h-coalition.2':s.flags.joint_mandate?'Shared control approved':'Shared control rejected',
  'h-board-review.1':s.flags.renewed_mandate?'Interview approved':'Interview rejected',
  'h-board-review.2':'Interview ruled out','h-outlet-pressure.1':'Workshop votes on collection plans'};
 if(terms[h.choice])parts.push(terms[h.choice]);
 if(h.carry){
  if(!h.change[h.carry.key])parts.push(h.carry.key==='co'?'Relevance unchanged':'Exclusivity unchanged');
  parts.push(...h.carry.items.map(x=>x.label==='Rival calendar'&&h.choice==='h-stake.2'?'Two buyers return for the joint preview':callbacks[x.label]||x.text));
 }
 return parts.join(' · ')||'No immediate score change';
}
export function reason(a,b,edits){
 const r=b.resources,f=b.flags,old=a.resources;
 const title=OTS.ending(story,b).title;
 const same=title===OTS.ending(story,a).title;
 if(!edits.length)return 'You’re looking at the original decisions. Drag a dot or browse the endings to compare another path.';
 const prefix=same?'Same ending. ':'';
 if(b.role==='house'){
  if(!same&&edits.length===1&&edits[0].scene==='h-final-rope'){
   const action={'h-final-rope.1':'Paying and crediting the illustrator','h-final-rope.2':'Settling privately','h-final-rope.3':'Launching without a settlement'}[edits[0].to];
   const delta=[['co','relevance'],['ex','exclusivity']].filter(([k])=>r[k]!==old[k]).map(([k,label])=>label+' from '+old[k]+' to '+r[k]).join(' and ');
   return action+' changes '+delta+'. Vauclair needs at least 6 in each.';
  }
  if(r.co<6||r.ex<6)return prefix+'Vauclair needs 6 points each in cultural relevance and exclusivity. '+(r.co<6&&r.ex<6?'Both fall short.':r.co<6?'The house keeps its prestige but loses younger buyers.':'Younger buyers come back, but the house loses some of its exclusivity.');
  const rule='Both scores reach at least 6. ';
  if(jointAuthority(b))return prefix+rule+jointAuthority(b);
  if(f.joint_council)return prefix+rule+'The director and workshop now share the final vote on designs.';
  if(f.director_mandate)return prefix+rule+'You give the new director final approval over the clothes.';
  if(f.atelier_veto)return prefix+rule+'The workshop can still block the new director’s designs.';
  return prefix+rule+(f.board_veto?'You kept design approval with the board in 2017.':'You left the new menswear director free to approve designs.');
 }
 if(f.cd&&a.flags.cd&&!same)return 'Your creative freedom changes from '+old.au+' to '+r.au+'. You need 2 to change how Vauclair works.';
 if(f.cd)return prefix+'You take the menswear job at Vauclair. '+(r.au>=2?'You have enough creative freedom to change how the house works.':'With fewer than 2 creative freedom points, you have to work within the house’s rules.');
 if(f.sold)return prefix+'You sell 51% of your label. The buyer gains control, regardless of how many recognition points you earn.';
 if(f.paused_label)return prefix+'You put production on hold to pay the bills. Your income now comes from design commissions.';
 if(r.cr<6||r.cm<6)return prefix+'It takes 6 recognition points to establish a following in each audience. '+(r.cr<6&&r.cm<6?'Neither audience reaches 6.':r.cm<6?'Only your streetwear following reaches 6.':'Only high fashion reaches 6.');
 const total=r.cr+r.cm;
 if(edits.length===1&&edits[0].to==='shelf.2'&&old.cr+1===r.cr&&old.cm+1===r.cm&&total>=18&&old.cr+old.cm<18)
  return 'The pop-up draws a crowd and catches a luxury buyer’s eye. You gain a point in streetwear and another in high fashion. That brings you from '+(total-2)+' to '+total+' points, enough for this ending.';
 if(!same&&!a.flags.cd&&!a.flags.paused_label&&!a.flags.sold){
  const diff=[['cr','Streetwear'],['cm','High fashion']].filter(([k])=>r[k]!==old[k]).map(([k,label])=>label+' recognition goes from '+old[k]+' to '+r[k]+'. ').join('');
  return diff+'Your total goes from '+(old.cr+old.cm)+' to '+total+'. You need 6 in each audience and 18 overall for your own house.';
 }
 return prefix+'You keep control and earn '+r.cr+' points in streetwear and '+r.cm+' in high fashion. '+(total>=18?'That meets both requirements for your own house, 6 in each and 18 in total.':'You reach 6 in each audience but fall short of the 18 total needed for your own house.');
}

