import {library,maxima,representatives} from './strategy-library.js';
export {library,maxima,representatives};
export function selectEnding(current,title){
 const role=current.role,index=representatives[role][title];if(index===undefined)throw Error('Unknown ending');
 const example=library[role][index];
 // Changing endings must visibly change the map even after a user explored a
// different path that happens to share its six mechanism counts.
 return example.counts.some((v,i)=>v!==current.counts[i])?example:library[role].find(p=>p.title===title&&p.counts.some((v,i)=>v!==current.counts[i]))||example;
}
import {OTS} from './engine.js';
import {story} from './content.js';
import {strategyChoices,pathForState} from './strategy-profile.js';

const scene=id=>id.split('.')[0];
export function differences(a,b,original,alternative){
 // A forced event and a voluntary answer can share an ID. Preserve the
 // strategy search metric when matching examples without played histories.
 const switched=new Set();
 if(original&&alternative){
  const automatic=new Set(original.history.filter(h=>h.transition).map(h=>h.choice));
  for(const h of alternative.history)if(automatic.has(h.choice)!==!!h.transition)switched.add(h.scene);
 }
 const old=new Map(a.choices.map(id=>[scene(id),id])),now=new Map(b.choices.map(id=>[scene(id),id]));
 // A scene may be scheduled in different slots on different paths.
 // Keep the recorded order and insert alternative-only scenes immediately
 // before the next shared scene. Replay must start at the real divergence.
 const order=[...old.keys()],extra=[];
 for(const k of now.keys()){
  if(!old.has(k))extra.push(k);
  else if(extra.length)order.splice(order.indexOf(k),0,...extra.splice(0));
 }
 return order.concat(extra).filter(k=>old.get(k)!==now.get(k)||switched.has(k)).map(k=>({scene:k,from:old.get(k),to:now.get(k)}));
}
// Try changing one action while keeping the player's remaining choices intact.
// A cheaper option may remove a later crisis, or change who can be hired.
function neighbours(current,axis,sign){
 const relevant=new Set(strategyChoices[current.role][axis].split(' '));
 let best=null,weight=Infinity;
 const trace=current.choices,s=OTS.init(story,current.role);
 for(let i=0;i<trace.length;i++){
  const original=trace[i];
  if(relevant.has(original)===(sign<0)){
   for(const alt of OTS.choices(story,s)){
    if(!alt.available||relevant.has(alt.id)!==(sign>0))continue;
    const fork={...s,history:s.history.slice(),flags:{...s.flags},resources:{...s.resources},market:s.market.slice(),...(s.finance?{finance:{...s.finance}}:{})};
    OTS.choose(story,fork,alt.id);
    // If a branch opens or closes, keep every original decision still on offer.
    // Fill newly required scenes from available actions, preferring a small change.
    while(!fork.finished){
     const options=OTS.choices(story,fork).filter(c=>c.available);
     let choice=options.find(c=>trace.includes(c.id));
     if(!choice){
      const cost=c=>Number(relevant.has(c.id))*50+Object.values(c.e).reduce((v,x)=>v+Math.abs(x),0)-Math.max(0,c.e.$||0);
      choice=options.reduce((a,b)=>cost(a)<=cost(b)?a:b);
     }
     OTS.choose(story,fork,choice.id);
    }
    const p=pathForState(fork);
    if(p.counts[axis]!==current.counts[axis]+sign)continue;
    const cost=(differences(current,p).length-1)*100+p.counts.reduce((n,v,k)=>n+(k===axis?0:Math.abs(v-current.counts[k])),0)+Number(p.arrangement!==current.arrangement);
    if(cost<weight){best=p;weight=cost;if(!cost)return best}
   }
  }
  OTS.choose(story,s,original);
 }
 return best;
}
export function moveStrategy(current,axis,target){
 const role=current.role;if(!Number.isInteger(axis)||axis<0||axis>5)throw Error('Unknown strategy');
 target=Math.max(0,Math.min(strategyChoices[role][axis].split(' ').length,Math.round(target)));
 const sign=Math.sign(target-current.counts[axis]);if(!sign)return current;
 let near=current;
 while(near.counts[axis]!==target){
  const next=neighbours(near,axis,sign);if(!next)break;
  near=next;
 }
 if(near.counts[axis]===target&&differences(current,near).length===1)return near;
 const prior=new Map(current.choices.map(id=>[scene(id),id]));
 function score(p){
  let edits=prior.size;
  for(const id of p.choices){const old=prior.get(scene(id));if(!old)edits++;else if(old===id)edits--}
  return Math.abs(p.counts[axis]-target)*10000+edits*100+p.counts.reduce((n,v,i)=>n+Math.abs(v-current.counts[i]),0)+Number(p.arrangement!==current.arrangement);
 }
 let best=near,value=best===current?Infinity:score(best);
 for(const p of library[role]){
  if(Math.sign(p.counts[axis]-current.counts[axis])!==sign||Math.abs(p.counts[axis]-target)*10000>=value)continue;
  const cost=score(p);if(cost<value){best=p;value=cost}
 }
 return best;
}

