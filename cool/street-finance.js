import {customers,face,assessment,shopTalk} from './customers.js';
import {OTS} from './engine.js';
import {story} from './content.js';

export const money=n=>'$'+(Math.abs(n)*1000).toLocaleString('en-CA');
export const signedMoney=n=>(n<0?'−':n>0?'+':'')+money(n);
const escape=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const sources={
 'copy.2':'Lawyer’s fee','copy.3':'Tee sales after costs','public-echo.3':'Artwork preparation','legal-reply.1':'Negotiation fees',
 'make.1':'Samples and deposit','make.2':'Local sales after costs','make.3':'Higher-priced sales after costs',
 'mood.1':'Artist and photo shoot','night.1':'Door receipts after costs','night.2':'Tour sales after costs',
 'club-night.2':'Sponsorship after costs','tour-merch.1':'Your share of sales','tour-merch.2':'Rafi’s fee','flash-rights.1':'Artist fees',
 'shelf.1':'Online sales after costs','shelf.2':'Costs left after sales','shelf.3':'Store orders after costs',
 'post.1':'Hoodie sales after costs','post.2':'Samples and shipping','post.3':'Extra stock and samples',
 'paris.1':'Show and travel','paris.2':'Booking and travel','paris.3':'Online sales after costs','name.2':'Exhibition costs',
 'italian-terms.1':'Small order surcharge','italian-terms.2':'Distributor funding','italian-terms.3':'Production savings',
 'local-capacity.1':'Equipment and training','local-capacity.2':'Second factory setup','local-capacity.3':'Sales after costs',
 'crew-credit.2':'Maya’s fee','couture.1':'Show costs','couture.3':'Materials and finishing',
 'off-calendar.1':'Your share of the rent','off-calendar.2':'Online sales after costs',
 'collab.1':'Your share of sales','collab.2':'Sales if accepted','collab.4':'Sales after the fee',
 'outside-deal.1':'Shared showroom costs','outside-deal.2':'Paid design work','outside-deal.3':'Sales after costs',
 'bomber.1':'Extra sales margin','bomber.2':'Original sales after costs',
 'funding-crisis.1':'Bills postponed','funding-crisis.2':'Repayable advance','funding-crisis.3':'Paid design work',
 'partner-terms.1':'Cost of the design rights if accepted','offer.1':'Director’s pay added to budget',
 'quiet-season.1':'Paid design work','quiet-season.2':'Samples and meetings','quiet-season.3':'Workshop costs',
 'no-offer.1':'Shop sales after costs','no-offer.2':'Paid design work','no-offer.3':'Collection costs',
 'stake.1':'Sale of control','stake.2':'Minority investment','stake.3':'Investor capital',
 'story.3':'Scholarships','forward.1':'Scholarships and mentoring','forward.2':'Paid commissions','forward.3':'Team costs',
 'showroom-selection.1':'Jury and reserved places','showroom-selection.2':'Your share of showroom orders',
 'reverse-rope.1':'Illustrator’s fee','reverse-rope.2':'Order covers the settlement','reverse-rope.3':'Order after legal costs',
 'access-rope.2':'Your share of the rent','access-rope.3':'Paid commissions'
};

const dueNow=s=>['reverse-rope','access-rope'].includes(s.current);
function parisPayment(s){
 if(s.current!=='name')return 0;
 if(!s.history.length)return 0;
 const test=structuredClone(s);
 // Use a cash-neutral choice to read the game's settlement, independent of the gallery fee.
 OTS.choose(story,test,'name.1');
 return test.resources.$-s.resources.$;
}
function terms(s,c){
 switch(c.id){
 case 'paris.1':return s.resources.cr<5?'Too few local buyers to secure orders.':'Orders could pay +$3,000 next turn.';
 case 'paris.2':return 'Orders pay +$2,000 next turn.';
 case 'funding-crisis.1':return 'Due at the final decision.';
 case 'funding-crisis.2':return 'Repaid from future sales.';
 case 'italian-terms.2':return '';
 case 'collab.4':return '$1,000 fee due up front. Included here.';
 case 'bomber.2':return 'Resellers keep any markup.';
 case 'reverse-rope.1':return s.flags.cd?'No launch bonus.':'The retailer cancels its order.';
 case 'reverse-rope.2':return s.flags.cd?'Vauclair pays the artist.':'The $1,000 order covers the fee.';
 case 'stake.4':return 'No new shareholders.';
 case 'forward.3':return 'Requires $6,000 on hand before hiring.';
 default:return '';
 }
}

function locked(s,c){
 const cost=Math.max(0,-(c.e.$||0)),required=Math.max(cost,c.requires?.min?.$||0);
 const shortage=required-s.resources.$,reasons=[];
 if(cost)reasons.push(money(cost)+(c.reactions?' needed to make the offer':' required'));
 if(shortage>0)reasons.push('Short by '+money(shortage)+(required>cost?' for the '+money(required)+' minimum':''));
 if(c.id==='forward.3'){
   reasons[0]='Team costs '+money(cost);
   if(s.flags.paused_label||s.flags.sold)reasons.push('You need control of an active label.');
   if(s.resources.cr<6||s.resources.cm<6)reasons.push(s.resources.cr<6&&s.resources.cm<6?'You need more street and fashion recognition.':s.resources.cr<6?'You need more street recognition.':'You need more fashion recognition.');
 }else if(c.requires&&!OTS.matches(s,c.requires)&&!(shortage>0&&c.id==='collab.4'))reasons.push(c.reason);
 return reasons.filter(Boolean).join(' · ')||c.unavailableReason;
}

// Never expose the result of a negotiation before the player commits.
export function quote(s,c){
 if(s.role!=='street')return null;
 if(!c.available)return {locked:locked(s,c)};
 const before=s.resources.$,source=s.flags.cd&&s.current==='reverse-rope'?c.finance.reason:sources[c.id];
 if(c.id==='collab.2'||c.id==='partner-terms.1'){
   const amount=c.ok?.$??c.e.$;
   return {source,conditional:true,amount,balances:[before+amount,before]};
 }
 // Project an isolated copy through the same ledger used for a real choice.
 const projected=structuredClone(s);
 OTS.choose(story,projected,c.id);
 const f=projected.history.at(-1).finance,amount=c.e.$||0;
 const adjustments=f.entries.slice(amount?1:0);
 return {source,amount,adjustments,balances:[f.after],detail:terms(s,c),outstanding:projected.finance};
}

function change(value,label){
 const kind=value>0?'gain':value<0?'cost':'same';
 return '<span class="cash-change '+kind+'"><b>'+signedMoney(value)+'</b> '+escape(label)+'</span>';
}
function entryName(x,id){
 if(x.kind==='repayment')return x.reason.includes('advance')?'Advance repayment':'Supplier payment';
 if(id.startsWith('reverse-rope.')&&x.kind==='contribution')return x.reason;
 if(id.startsWith('name.')&&x.amount>0)return 'Paris orders';
 if(x.amount===0)return 'Offer declined';
 if(id==='collab.2')return 'Joint collection sales';
 if(id==='partner-terms.1')return 'Rights purchased';
 return sources[id]||x.reason;
}
function preview(s,c,q,neutral){
 if(q.locked)return '<small class="cash-locked">'+escape(q.locked)+'</small>';
 if(neutral)return '';
 if(q.conditional)return '<small class="cash-preview">'+change(q.amount,q.source)+'<span>Budget if accepted '+money(q.balances[0])+'</span><span>If declined, keep '+money(q.balances[1])+'</span></small>';
 const chunks=[];
 if(q.amount)chunks.push(change(q.amount,q.source));
 else if(!q.adjustments.length)chunks.push('<span class="cash-change same">No budget change</span>');
 else chunks.push('<span>No direct cost or income</span>');
 for(const x of q.adjustments)chunks.push(change(x.amount,entryName(x,c.id)));
 if(q.detail)chunks.push('<span>'+escape(q.detail)+'</span>');
 if(q.outstanding.supplierDue&&dueNow(s))chunks.push('<span>Still owed to suppliers '+money(q.outstanding.supplierDue)+'</span>');
 if(q.amount||q.adjustments.length)chunks.push('<span class="cash-after">Budget after '+money(q.balances[0])+'</span>');
 return '<small class="cash-preview">'+chunks.join('')+'</small>';
}
export function streetChoices(s,choices){
 const quoted=choices.map(c=>quote(s,c)),available=quoted.filter(q=>!q.locked);
 const neutral=available.every(q=>!q.conditional&&!q.amount&&!q.adjustments.length);
 const notes=[];
 const due=parisPayment(s);
 if(due)notes.push('Paris orders pay '+money(due)+' after this decision.');
 if(s.finance.supplierDue)notes.push('' + money(s.finance.supplierDue)+(dueNow(s)?' due to suppliers now. Any shortfall stays due.':' due to suppliers at the final decision.'));
 if(s.finance.advanceDue)notes.push('Distributor still owed '+money(s.finance.advanceDue)+' from future sales.');
 
 
 const notice='<div class="cash-now"><strong class="balance-copy">'+money(s.resources.$)+' available</strong>'+notes.map(x=>'<p>'+x+'</p>').join('')+'</div>';
 return notice+'<div class="choices cash-choices">'+choices.map((c,i)=>'<button data-choice="'+c.id+'" '+(c.available?'':'disabled')+'><span>'+escape(action(s,c.id,c.l))+'</span>'+preview(s,c,quoted[i],neutral)+'</button>').join('')+'</div>';
}


export function obligations(s){
 const f=s.finance;
 if(!f)return '';
 return (f.supplierDue?'<p class="pending">Suppliers are owed <b>'+money(f.supplierDue)+'</b>'+(s.finished?' after the final payment.':' at the final decision.')+'</p>':'')+
 (f.advanceDue?'<p class="pending">The distributor can still collect <b>'+money(f.advanceDue)+'</b> from future sales.</p>':'');
}
export function lines(h){
 return h.finance.entries.map(x=>'<p>'+escape(entryName(x,h.choice))+' <b>'+signedMoney(x.amount)+'</b></p>').join('');
}
export function receipt(s,h){
 const f=h.finance,d=f.after-f.before;
 let extra='';
 if(h.scene==='paris'){
  const due=parisPayment(s);
  if(due)extra='<p class="pending">Paris orders pay <b>'+money(due)+'</b> after your next decision.</p>';
  else if(h.choice==='paris.1')extra='<p>The show brought in no orders.</p>';
 }
 if(h.choice==='collab.2'&&!d)extra='<p>The house declined, so there are no proceeds from the deal.</p>';
 if(h.choice==='funding-crisis.2')extra='<p>Only later sales count toward repayment. If sales fall short, the remaining claim carries beyond the final decision.</p>';
 if(h.choice==='funding-crisis.1')extra='<p>Postponing bills frees up cash today. The bills remain yours to pay.</p>';
 return '<aside class="finance-note cash-receipt" aria-label="Financial consequence"><strong>'+(d?'Budget '+signedMoney(d):'Budget unchanged')+'</strong><p class="before">Starting balance <b>'+money(f.before)+'</b></p>'+lines(h)+'<p>Available now <b>'+money(f.after)+'</b></p>'+extra+obligations(s)+'</aside>';
}
export function retrospective(s){
 const sums={};
 for(const h of s.history)for(const e of h.finance.entries){
  const k=e.kind==='repayment'?(e.reason.includes('advance')?'advancePaid':'supplierPaid'):e.kind;
  sums[k]=(sums[k]||0)+e.amount;
 }
 const categories={operations:'Sales and other operating income less costs',contribution:'Pay added to the label',capital:'Investment and ownership sales','production-funding':'Distributor production funding',advance:'Advance received',advancePaid:'Sales used to repay the advance',deferral:'Cash freed by delaying supplier bills',supplierPaid:'Deferred bills paid'};
 const cash=s.resources.$,claims=s.finance;
 const summary=Object.entries(categories).filter(([k])=>k in sums).map(([k,label])=>'<p>'+label+' <b>'+signedMoney(sums[k])+'</b></p>').join('');
 return '<section class="finance-note" aria-label="Financial retrospective"><h2>Financial position</h2><p><strong>'+money(cash)+' in the label budget</strong></p>'+obligations(s)+
 (claims.advanceDue?'<p>The distributor will collect the remaining advance from future sales. You can still spend the full budget shown above.</p>':'')+
 '<p>Opening budget <b>'+money(story.initial.street.$)+'</b></p>'+summary+
 '<p class="note">This tracks cash available for the decisions in the game. Your personal wealth, the value of the business and total profit are separate. All amounts are fictional.</p><details><summary>How your budget changed</summary><ol>'+
 s.history.filter(h=>h.finance.entries.length).map(h=>'<li>'+h.year+' · '+escape(recordedAction(s,h))+lines(h)+'<p>Balance '+money(h.finance.after)+'</p></li>').join('')+'</ol></details></section>';
}

export function action(s,id,base){
 const picked=k=>s.history.some(h=>h.choice===k);
 if(id==='partner-terms.3'||id==='partner-counter.2'){
  const index=s.history.findIndex(x=>x.choice===id);
  const prior=index<0?s.history:s.history.slice(0,index);
  return prior.some(h=>h.scene==='no-offer'||h.choice==='funding-crisis.3')?'Keep joint ownership and rule out a takeover':'Keep joint ownership. Rule out a takeover or the Vauclair job';
 }
 if(id==='off-calendar.2'&&s.flags.exclusive_distribution)return 'Join the online sale through your distributor';
 if(id==='offer.2'&&s.flags.rights_preserved)return 'Honour the agreement and stay independent';
 if(id==='outside-deal.1'&&picked('off-calendar.1'))return 'Expand your shared showroom to include more labels';
 if(id==='no-offer.2'&&picked('funding-crisis.3'))return 'Take another paid job while the label is on hold';
 return base;
}
export function recordedAction(s,h){
 if(h.transition){
  const event={'collab.3':'The distributor’s fee puts the deal out of reach','paris.3':'The budget only covers selling from home','no-offer.2':'Paid work continues while the label is on hold','offer.2':'The shared rights agreement rules out the job'};
  if(event[h.choice])return event[h.choice];
 }
 return action(s,h.choice,h.label);
}
export function outcome(s,h){
 if(h.choice==='off-calendar.2'&&s.flags.exclusive_distribution)return 'All four labels promote the sale online. Your distributor handles orders for your collection.';
 if(h.choice==='paris.1'&&s.flags.credible_runway)return 'A fashion daily praises the show. Two buyers place orders after the fittings.';
 if(h.choice==='collab.1')return h.outcome+((s.flags.rafi_partner||s.flags.shared_credit||s.flags.collective_credit)?' Another season would need your partners’ approval.':' You and Vauclair would both have to agree to another season.');
 if(h.choice==='showroom-selection.3'&&s.flags.cd)return h.outcome+' Vauclair asks to review your next design after a buyer complains about the draw.';
 // The distributor deal precedes any buyout. Keep its account accurate in the Journal.
 const f=s.flags;
 if(h.choice==='collab.4'&&(f.rafi_partner||f.shared_credit||f.collective_credit))return h.outcome+' Your partners keep their rights to the shared designs.';
 if(h.choice==='stake.1'||h.choice==='stake.2'){
  if(f.rights_ringfenced)return h.outcome+' The shared designs stay outside the sale. Your partners keep their rights.';
  if(f.partner_consent)return h.outcome+' The designers who sold you their rights still get credit for their work.';
  if(f.rafi_partner||f.shared_credit||f.collective_credit)return h.outcome+' Your partners still have a say in the shared designs.';
 }
 if(h.choice==='collab.2')return s.flags.collab?'Vauclair agrees. Both names will appear on the main collection every season.':'Vauclair turns down the permanent deal and withdraws the one-season offer.';
 if(h.choice==='heritage.2')return (h.effects.au||0)>0?'The cutters agree to try a looser shoulder.':'The workshop director rejects the looser cut and asks you to keep the original shoulder.';
 if(h.choice==='offer.2'&&s.flags.rights_preserved)return 'The chair puts the contract away. Your partners keep their rights and the label remains independent.';
 if(h.choice==='club-night.1')return 'New DJs get their first gig. Ticket sales just cover the cost of the night.';
 if(h.choice==='bomber.2')return 'The jackets sell out. Resellers keep the extra money when they sell them at prices some regulars can’t afford.';
 if(h.choice==='no-offer.2'&&s.flags.paused_label)return 'The new job covers another month in the studio. Without regular releases, some buyers and customers lose interest.';
 if(h.choice==='outside-deal.1'&&s.history.some(x=>x.choice==='off-calendar.1'))return 'You rent more space so other labels can join your showroom. Buyers can now see more collections in a single visit.';
 if(h.scene==='local-capacity'){
   const index=s.history.findIndex(x=>x.choice===h.choice);
   let cr=story.initial.street.cr;
   for(const step of s.history.slice(0,index))cr=Math.min(story.max,Math.max(0,cr+(step.effects.cr||0)));
   if(cr<=4)return ({
    'local-capacity.1':'The new press arrives. Luc starts training the apprentice while you look for orders.',
    'local-capacity.2':'You pay to set up a second supplier for future orders. Luc keeps the signature pieces.',
    'local-capacity.3':'Luc fills the few orders on hand. The small run leaves some cash for next month.'
   })[h.choice];
 }
 return h.outcome;
}

// One source per line. The running total reflects the game's score limits.
export function turnText(s,h){
 const carry=h.carry;
 const signed=n=>n>0?'+'+n:n===0?'0':'−'+Math.abs(n);
 if(carry){
  const stat=carry.key==='co'?'Cultural relevance':'Exclusivity';
  if(s.role==='house'&&!s.finished){
   const direction=n=>n>0?'rose':n<0?'fell':'held steady';
   return escape(carry.now)+'<span class="turn-effect"><b>Earlier decisions</b></span>'+carry.items.map(i=>'<span class="turn-effect"><b>'+escape(i.label)+'</b> · '+escape(i.text)+'</span>').join('')+'<span class="turn-effect"><b>'+stat+' '+direction(carry.after-carry.before)+' overall.</b></span>';
  }
  const projected=carry.before+h.effects[carry.key];
  const detail=carry.items.map(i=>escape(i.label)+' '+signed(i.points)).join(' · ');
  return escape(carry.now)+'<span class="turn-effect"><b>'+stat+' from this choice '+signed(carry.base)+'</b></span><span class="turn-effect"><b>Earlier decisions</b> · '+detail+'<br>'+carry.items.map(i=>escape(i.text)).join(' ')+'</span><span class="turn-effect"><b>'+stat+' overall '+carry.before+' → '+carry.after+'</b>'+(projected===carry.after?'':carry.after===0?' (minimum 0)':' (maximum '+story.max+')')+'</span>';
 }
 let text=escape(outcome(s,h));
 if(h.choice==='post.1'&&h.effects.cr===3)text=escape(story.scenes.post.choices[0].o)+'<span class="turn-effect"><b>Street recognition</b> · Hoodie sale +2 · Earlier tour with Rafi +1 · Maximum '+story.max+'</span>';
 const entries=h.finance?.entries||[];
 const earlier=entries.filter(e=>e.kind==='repayment'||(h.scene==='name'&&e.amount>0));
 if(earlier.length){
  const now=entries.filter(e=>!earlier.includes(e)).reduce((n,e)=>n+e.amount,0);
  text+='<span class="turn-effect"><b>This choice</b> '+signedMoney(now)+' · <b>From earlier decisions</b> '+earlier.map(e=>escape(entryName(e,h.choice))+' '+signedMoney(e.amount)).join(' · ')+'</span>';
 }
 return text;
}

// Keep the underlying point totals for the debrief. The labels reflect current audiences.

const audiences=[['cr','Streetwear','Skaters, musicians and the shops that stock your clothes.'],['cm','Fashion','The buyers, critics and fashion houses who notice your work.']];
const standing=(key,n)=>key==='cr'
 ? n>=9?'Influential':n>=6?'Established':n>=5?'Growing':'Emerging'
 : n>=9?'In demand':n>=6?'Recognized':n>=4?'Getting noticed':'Overlooked';

// Measure the net shift, including delayed consequences and caps, by replaying each choice.
export function audienceHistory(s){
 const then=OTS.init(story,'street',s.name);
 return s.history.map(h=>{
  const {cr,cm}=then.resources;
  OTS.choose(story,then,h.choice);
  return {year:h.year,label:recordedAction(then,h),voices:shopTalk(then),cr:then.resources.cr-cr,cm:then.resources.cm-cm};
 });
}
function fanBar(key,label,n,d){
 const status=standing(key,n),arrow=d>0?'↑':d<0?'↓':'';
 const movement=d>0?'rose':d<0?'fell':'held steady';
 return '<span class="gauge fan-gauge" title="'+label+' · '+status+'. Open to see what changed." aria-label="'+label+' · '+status+' · recognition '+movement+'"><span><b>'+label+(arrow?' <span class="shift '+(d>0?'up':'down')+'">'+arrow+'</span>':'')+'</b><em>'+status+'</em></span><i aria-hidden="true"><i style="width:'+n/story.max*100+'%"></i></i></span>';
}
export function audience(s,interactive=false,text=false){
 const last=audienceHistory(s).at(-1);
 const bars=audiences.map(([key,label])=>'<span class="fan-person" title="'+customers[key].name+' · '+customers[key].job+'">'+face(key,text)+fanBar(key,label,s.resources[key],last?.[key])+'</span>').join('');
 return interactive?'<button type="button" class="fan-button" aria-haspopup="dialog">'+bars+'<span class="fan-open" aria-hidden="true">›</span></button>':bars;
}
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');

export function audienceDetail(s,text=false){
 const history=audienceHistory(s).reverse();
 return '<div class="audience-view"><p>The gold mark shows when an audience recognizes your label. The arrows show the latest change. Marcus and Camille give you their own take.</p><div class="shop-pair">'+
 audiences.map(([key,label,who])=>{
  const steps=history.filter(h=>h[key]);
  const talks=history.flatMap(h=>h.voices.filter(v=>v.key===key).map(v=>({...v,label:h.label,year:h.year})));
  const person=customers[key];
  const line=h=>'<li><span class="'+(h[key]>0?'rising':'falling')+'">'+(h[key]>0?'↑ Grew':'↓ Fell')+'</span> <b>'+h.year+'</b> · '+safe(h.label)+'</li>';
  const remark=v=>'<p><b>'+v.year+' · '+safe(v.label)+'</b><br>“'+v.line+'”</p>';
  const top=steps.slice().sort((a,b)=>Math.abs(b[key])-Math.abs(a[key])).slice(0,2);
  return '<section><div class="audience-level">'+fanBar(key,label,s.resources[key],history[0]?.[key])+'</div>'+
    '<div class="shop-profile">'+face(key,text)+'<div><b>'+person.name+' · '+person.job+'</b><p>“'+assessment(s,key)+'”</p></div></div>'+
    (talks.length?'<h3>Latest reaction</h3>'+remark(talks[0]):'<p>'+who+'</p>')+
    (top.length?'<h3>Biggest changes in recognition</h3><ol>'+top.map(line).join('')+'</ol>':'<p>No change in recognition yet.</p>')+
    (steps.length>2?'<details><summary>All changes in recognition</summary><ol>'+steps.map(line).join('')+'</ol></details>':'')+
    (talks.length>1?'<details><summary>Earlier reactions from '+person.name+'</summary>'+talks.slice(1).map(remark).join('')+'</details>':'')+'</section>';
 }).join('')+'</div></div>';
}
