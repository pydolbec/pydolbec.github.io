import {jointAuthority} from './mandate.js';
import {OTS} from './engine.js';
import {story} from './content.js';

export const explanations={
  "Lost in between": {
    "text": "Few of your original customers still follow the label. Buyers have yet to pick it up regularly. There is no dependable audience for the next run."
  },
  "Still streetwear": {
    "text": "You have a crowd that turns up when you release something. The fashion buyers who could put you in other shops still hesitate."
  },
  "Fashion without a home": {
    "text": "Buyers and critics recognize the work. Fewer people from the original scene recognize themselves in it."
  },
  "A house of your own": {
    "text": "Fashion buyers now place orders with you, and your original customers still buy your clothes. You kept control of the label."
  },
  "Luxury streetwear, on your terms": {
    "text": "You earned a place with fashion buyers while keeping your street following. You still decide what carries your name."
  },
  "A different kind of career": {
    "text": "Paid work covered the bills when regular production stopped. The label is on hold and your design skills still earn a living."
  },
  "Cashed out": {
    "text": "The sale put money into the business. The majority owner now has the votes to direct it, even when the clothes still carry your name."
  },
  "Inside the house": {
    "text": "You accepted the appointment. By the last fitting, the house held enough authority to narrow the range of designs you could take into production."
  },
  "You changed the house": {
    "text": "You accepted the job and kept enough creative freedom to change how the collection is made. The next director will have more freedom to try new designs."
  },
  "No longer cool": {
    "text": "The private fitting book still has names in it. The next generation knows the logo and looks elsewhere for new ideas."
  },
  "No longer cool or exclusive": {
    "text": "Vauclair lost some of the distinction its clients paid for. The new audience still had little reason to come back."
  },
  "Popular, but less exclusive": {
    "text": "You gave a younger audience a reason to visit. Some private clients stopped seeing a Vauclair piece as something few other people could own."
  },
  "New fans, old rules": {
    "text": "The collection drew younger buyers and kept its prestige. Vauclair’s established leadership still decides which designs the house will approve."
  },
  "A new creative order": {
      "text": "You kept both audiences and chose the streetwear designer to sign off on menswear for Vauclair. The workshop advises him."
    },
  "New fans, shared power": {
    "text": "Existing clients and new buyers both found something to wear. The new director and the workshop must both approve every design."
  },
  "Back in fashion": {
    "text": "Both audiences came back. The house renewed the collection under an established leader."
  }
};
// Replay only alternatives that were available with this player's own agreements and budget.
function finalChoice(s,before,h){
 const title=OTS.ending(story,s).title, r=s.resources;
 const options=OTS.choices(story,before).filter(c=>c.available&&c.id!==h.choice);
 const keys=s.role==='house'?['co','ex']:['cr','cm'];
 const names={co:'cultural relevance',ex:'exclusivity',cr:'street recognition',cm:'fashion recognition'};
 const alternatives=[];
 for(const option of options){
  const other=structuredClone(before);
  OTS.choose(story,other,option.id);
  const alternative=OTS.ending(story,other).title;
  if(alternative===title)continue;
  const a=other.resources;
  const crossed=keys.filter(k=>(r[k]>=6)!==(a[k]>=6));
  const difference=crossed.length?crossed.map(k=>names[k]+' would have been '+a[k]+' instead of '+r[k]).join(' and '):
   'your combined recognition would have been '+(a.cr+a.cm)+' instead of '+(r.cr+r.cm);
  const distance=keys.reduce((n,k)=>n+Math.abs(r[k]-a[k]),0);
  const text='You chose “'+h.label+'”. With “'+option.l+'”, '+difference+'. That would have led to “'+alternative+'”.';
  alternatives.push({choice:option.id,title:alternative,distance,text});
 }
 return alternatives.sort((a,b)=>a.distance-b.distance)[0];
}
function relevance(s,before,after,h){
 const f=s.flags,r=s.resources,a=before.resources,b=after.resources;
 if(s.role==='street'){
  if(f.cd)return h.choice==='offer.1'||h.scene==='heritage'?100:Math.abs(b.au-a.au);
  if(f.sold||f.paused_label){
   const key=f.sold?'sold':'paused_label';
   if(!before.flags[key]&&after.flags[key])return 100;
  }
 }else if(r.co>=6&&r.ex>=6){
  if(f.hired&&['joint_council','director_mandate','atelier_veto'].some(k=>!before.flags[k]&&after.flags[k]))return 100;
  if(!f.hired&&f.board_veto&&h.choice==='h-coalition.3')return 100;
  if(h.scene==='h-hire')return 80;
 }
 const keys=s.role==='house'?['co','ex']:['cr','cm'];
 let score=0;
 for(const k of keys){
  const toward=(b[k]-a[k])*(r[k]>=6?1:-1);
  if(toward>0)score+=toward;
  if((a[k]>=6)!==(b[k]>=6)&&(b[k]>=6)===(r[k]>=6))score+=10;
 }
 if(s.role==='street'&&r.cr>=6&&r.cm>=6&&
    (a.cr+a.cm>=18)!==(b.cr+b.cm>=18)&&(b.cr+b.cm>=18)===(r.cr+r.cm>=18))score+=15;
 return score;
}
export function historyWithScores(s,examples=false){
 const role=s.role,keys=role==='house'?['co','ex','ct']:['cm','cr','au'];
 const steps=[];const replay=OTS.init(story,role,s.name);
 for(const h of s.history){const before=structuredClone(replay);OTS.choose(story,replay,h.choice);
  const alternative=examples&&replay.finished&&!h.transition?finalChoice(s,before,h):undefined;
  const weight=alternative?200:relevance(s,before,replay,h);
  const changes=(role==='house'?keys:[...keys,'st','$']).filter(k=>replay.resources[k]!==before.resources[k]).map(k=>{
   const label={co:'Cultural relevance',ex:'Exclusivity',ct:'Control',cm:'Fashion recognition',cr:'Street recognition',au:'Creative freedom',st:'Status', '$':'Budget'}[k];
   const format=n=>k==='$'?'$'+(n*1000).toLocaleString('en-US'):n;
   return label+' '+format(before.resources[k])+' → '+format(replay.resources[k]);
  });
  steps.push({...h,changes,weight,alternative,index:steps.length});
 }
 return steps;
}
export function evidenceFor(s){
 return historyWithScores(s,true).filter(h=>!h.transition).toSorted((a,b)=>b.weight-a.weight||b.index-a.index).slice(0,2).toSorted((a,b)=>a.index-b.index);
}

// Only attribute an ending to a decision if the replacement and every later choice remain legal.
export function directorDecisions(s){
 if(!s.flags.cd||!s.finished)return [];
 const rows=[],before=OTS.init(story,s.role,s.name),actual=OTS.ending(story,s).title;
 for(const [i,h] of s.history.entries()){
  const start=before.resources.au;
  if(h.scene==='story'||h.scene==='showroom-selection'){
   let alternative;
   for(const c of OTS.choices(story,before)){
    if(!c.available||c.id===h.choice)continue;
    const fork=structuredClone(before);
    OTS.choose(story,fork,c.id);
    let legal=true;
    for(const step of s.history.slice(i+1)){
     if(fork.finished||fork.current!==step.scene||!OTS.choices(story,fork).some(o=>o.id===step.choice&&o.available)){legal=false;break}
     OTS.choose(story,fork,step.choice);
    }
    if(!legal||!fork.finished)continue;
    const title=OTS.ending(story,fork).title;
    if(title!==actual){alternative={id:c.id,label:c.l,title,score:fork.resources.au};break}
   }
   OTS.choose(story,before,h.choice);
   const end=before.resources.au;
   if(start!==end||alternative){
    const label=h.scene==='story'?'The interview':'The showroom';
    const result=start===end?'Creative freedom stayed at '+end+'.':'Creative freedom went from '+start+' to '+end+'.';
    const text='You chose “'+h.label+'”. '+result+(alternative?' With “'+alternative.label+'” and the same later choices, you would have finished at '+alternative.score+' and reached “'+alternative.title+'”.':'');
    rows.push({id:h.choice,label,text,alternative});
   }
  }else OTS.choose(story,before,h.choice);
 }
 return rows;
}
export function endingReason(s,includeAuthority=true){
 const r=s.resources,f=s.flags;
 if(s.role==='street'){
  if(f.cd)return 'You took the menswear job. Your creative freedom ended at '+r.au+'. With 2 or more points you can change how Vauclair works. Below 2, the house sets tighter limits.';
  if(f.sold)return 'You sold 51% of the label. That gave the buyer control, whatever your standing with customers or critics.';
  if(f.paused_label)return 'When the bills came due, you paused production to take paid work. Your customer following could not restart the label on its own.';
  const scores='You finished with '+r.cr+' points for street recognition and '+r.cm+' for fashion recognition, for a total of '+(r.cr+r.cm)+'. ';
  return scores+(r.cr>=6&&r.cm>=6?'With an active label under your control, you need at least 6 in each and 18 in total for “A house of your own”. A lower total with both at 6 or above gives you “Luxury streetwear, on your terms”.':'For an active label you control, 6 points means you have an established following in that audience. '+(r.cr>=6?'Only your street following reached 6.':r.cm>=6?'Only fashion recognition reached 6.':'Neither audience reached 6.'));
 }
 const scores='Cultural relevance finished at '+r.co+' and exclusivity at '+r.ex+'. Each needs 6 for Vauclair to keep both audiences. ';
 if(r.co<6||r.ex<6)return scores+(r.co<6&&r.ex<6?'Both fell short.':r.co<6?'Only exclusivity reached 6.':'Only cultural relevance reached 6.');
 if(jointAuthority(s))return includeAuthority?scores+jointAuthority(s):scores.trim();
 if(f.joint_council)return scores+'You gave the workshop and the new director a joint vote on designs.';
 if(f.director_mandate)return scores+'You gave the new menswear director final approval over designs.';
 if(f.atelier_veto)return scores+'You gave the workshop the right to block the director’s designs.';
 return scores+(f.board_veto?'In 2017 you reserved final approval for the board. Your menswear director still needs its consent.':'You appointed an established designer without reserving final approval for the board. The director approves the designs.');
}
