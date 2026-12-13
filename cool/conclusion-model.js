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
    "text": "The collection drew younger buyers and kept its prestige. Vauclair’s established leadership kept the final say."
  },
  "A new creative order": {
      "text": "You kept both audiences and gave the streetwear designer final approval over menswear. The workshop advises him."
    },
  "New fans, shared power": {
    "text": "Existing clients and new buyers both found something to wear. The new director and the workshop must both approve every design."
  },
  "Back in fashion": {
    "text": "Both audiences came back. The house renewed the collection under an established leader."
  }
};
export function historyWithScores(s){
 const role=s.role,keys=role==='house'?['co','ex','ct']:['cm','cr','au'];
 const steps=[];const replay=OTS.init(story,role,s.name);
 for(const h of s.history){const before=structuredClone(replay);OTS.choose(story,replay,h.choice);
  const decisive=['cd','sold','paused_label','joint_council','director_mandate','atelier_veto'].some(k=>!!before.flags[k]!==!!replay.flags[k]);
  const weight=keys.reduce((sum,k)=>sum+Math.abs((replay.resources[k]||0)-(before.resources[k]||0)),0)+(decisive?20:0);
  const changes=(role==='house'?keys:[...keys,'st','$']).filter(k=>replay.resources[k]!==before.resources[k]).map(k=>{
   const label={co:'Cultural relevance',ex:'Exclusivity',ct:'Control',cm:'Fashion recognition',cr:'Street recognition',au:'Creative freedom',st:'Status', '$':'Budget'}[k];
   const format=n=>k==='$'?'$'+(n*1000).toLocaleString('en-US'):n;
   return label+' '+format(before.resources[k])+' → '+format(replay.resources[k]);
  });
  steps.push({...h,changes,weight,index:steps.length});
 }
 return steps;
}
export function evidenceFor(s){
 return historyWithScores(s).filter(h=>!h.transition).toSorted((a,b)=>b.weight-a.weight||b.index-a.index).slice(0,2).toSorted((a,b)=>a.index-b.index);
}

export function endingReason(s){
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
 if(f.joint_council)return scores+'You gave the workshop and the new director a joint vote on designs.';
 if(f.director_mandate)return scores+'You gave the new menswear director final approval over designs.';
 if(f.atelier_veto)return scores+'You gave the workshop the right to block the director’s designs.';
 const control=r.ct-(s.history.find(h=>h.scene==='h-final-rope')?.effects.ct||0);
 return scores+'You chose an established designer. Before the final campaign, the house had '+control+' control points. At 3 or more, the existing leadership keeps the final say. Below 3, the new head of menswear has more room to lead.';
}
