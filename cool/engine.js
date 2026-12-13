import {houseLines,lockReason,terms,hireOutcome,rivalWeek,headline} from './mandate.js';
/* Off the Street next: deterministic authored-scene engine, prototype 0.4. */
import {houseEnding} from './house.js';
const OTS = (() => {
 function init(story,role,name='Night Shift') {
  if(!story.slots[role]) throw Error('Unknown role');
  const s={...(role==='street'?{finance:{supplierDue:0,advanceDue:0}}:{}),role,name:role==='house'?'Maison Vauclair':name,resources:{...story.initial[role]},flags:{},history:[],cursor:-1,current:null,year:2010,market:[],finished:false};
  return next(story,s);
 }
 function boardVotes(s){
  const picked=id=>s.history.some(h=>h.choice===id), f=s.flags,r=s.resources;
  // Named positions reflect past actions. No extra player-facing scores.
  const marketing=r.co>=5 || (picked('h-sweatshirt.2')&&r.co>=4) || (f.review_commissioned&&r.co>=4&&s.current==='h-board-review');
  const strategy=(!f.board_veto&&r.ex>=6)||(f.review_commissioned&&r.co>=6);
  const atelier=(picked('h-sweatshirt.3')||picked('h-outlets.2')||f.segmented_outlets||f.separate_showcase||r.ex>=7);
  return {marketing,strategy,atelier,passed:marketing&&(strategy||atelier)};
 }
 function matches(s,c={}) {
  return (c.voteFails===undefined||c.voteFails===!boardVotes(s).passed)&&(!c.picked||c.picked.every(id=>s.history.some(x=>x.choice===id)))&&(!c.flags||c.flags.every(f=>s.flags[f]))&&(!c.notFlags||c.notFlags.every(f=>!s.flags[f]))&&(!c.min||Object.entries(c.min).every(([k,n])=>(s.resources[k]??0)>=n))&&(!c.max||Object.entries(c.max).every(([k,n])=>(s.resources[k]??0)<=n))&&(!c.any||c.any.some(x=>matches(s,x)));
 }
 function tick(story,s,y){ for(const [yr,event] of Object.entries(story.market)) if(+yr<=y&&!s.market.some(x=>x.year===+yr))s.market.push({year:+yr,event,original:event});s.year=y;
  const current=s.market.at(-1);
  if(current){const news=headline(s,s.finished&&s.role==='street'?ending(story,s).title:null);s.market[s.market.length-1]={...current,event:news||current.original};} }
 function next(story,s){
  const slots=story.slots[s.role];
  for(let i=s.cursor+1;i<slots.length;i++) {
   const o=slots[i].find(x=>matches(s,x.when));
   if(o){s.cursor=i;s.current=o.scene;tick(story,s,story.scenes[o.scene].year);return s;}
  }
  s.cursor=slots.length;s.current=null;s.finished=true;tick(story,s,2020);return s;
 }
 function choices(story,s){
  const cs=story.scenes[s.current].choices;
  return cs.filter(c=>!c.fallback&&(!c.visibleWhen||matches(s,c.visibleWhen))).map(c=>{
   // The house pays expenses and keeps the orders. Only pay earned by the director enters the studio.
   if(s.current==='reverse-rope'&&s.flags.cd){
    const delay=c.id==='reverse-rope.1';
    const o=delay?'The illustrator’s name goes on Vauclair’s shirts. The house pays the fee. The delay costs Vauclair the order and you the bonus.':
     c.id==='reverse-rope.2'?'Vauclair settles privately. The artist’s name stays off Vauclair’s shirts. You ship on time and put your $1,000 bonus into the studio.':
     'Vauclair’s shirts ship on time without a settlement. You earn the $1,000 bonus. Supporters share the original drawing online.';
    c={...c,o,e:{...c.e,$:delay?0:1},finance:{kind:'contribution',reason:'On-time launch bonus'}};
   }
   const reasons=[];if(s.role==='street'&&s.resources.$+(c.e.$||0)<0)reasons.push('You don’t have enough money for this.');
   if(c.requires&&!matches(s,c.requires))reasons.push((s.role==='house'&&lockReason(s,c.id))||c.reason||'You need their agreement first.');
   return {...c,...(s.role==='house'?terms(s,c.id):null),available:!reasons.length,unavailableReason:reasons.join(' ')};
  });
 }
 function dialogue(story,s){
  const sc=story.scenes[s.current];const v=(sc.variants||[]).find(v=>matches(s,v.when));let lines=[...(v?.prepend?[v.prepend]:[]),...(v?.replace||sc.dialogue)];
  if(s.flags.maya_departed&&sc.year>=2015&&sc.id!=='crew-credit')lines=lines.map(([who,say])=>[who==='MAYA'?'STUDIO MANAGER':who,say]);
  if(s.role==='house'&&sc.memory){
   const remembered=sc.memory.filter(group=>group.some(v=>matches(s,v.when))).map(group=>group.find(v=>matches(s,v.when)).line);
   lines=[...lines,...remembered];
  }
  if(sc.id==='h-coalition'||sc.id==='h-board-review'){
   const v=boardVotes(s);lines=[...lines,
    ['MARKETING DIRECTOR',v.marketing?(s.resources.co===4&&s.history.some(h=>h.choice==='h-sweatshirt.2')?'The accessories business can cover a slow opening. I can take a chance on this audience. Yes.':s.flags.review_commissioned&&s.resources.co<5?'The review gives me enough evidence of demand. I vote yes.':'I can show our stores that buyers want these clothes. I vote yes.'):'I’m not convinced enough customers will buy the collection. I vote no.'],
    ['STRATEGY DIRECTOR',v.strategy?(s.flags.review_commissioned&&s.resources.co>=6?'The review shows a connection with the new audience. I support giving the teams more freedom.':'The house still feels exclusive, and the board has not insisted on the final say. I support the proposal.'):(s.flags.board_veto?'The board kept the final say. I need stronger evidence of demand before I give that up.':'Our clients say Vauclair feels less exclusive. I need proof that we’re winning new buyers before I give up control.')],
    ['WORKSHOP DIRECTOR',v.atelier?'My team will have what it needs to make the clothes. I vote yes.':'My cutters have no time for the extra work. I vote no.'],
    ['YOU','We need Marketing and one more vote, from Strategy or the Workshop.']];
  }
  return s.role==='house'?houseLines(s,lines):lines;
 }
 function choose(story,s,id){
  if(s.finished)throw Error('Game is over'); const sc=story.scenes[s.current];const available=choices(story,s).filter(x=>x.available),c=available.find(x=>x.id===id); if(!c)throw Error('Choice unavailable: '+id);
  const reaction=(c.reactions||[]).find(v=>matches(s,v.when));
  const e={...(reaction?reaction.effects:c.e)};let outcome=reaction?reaction.outcome:c.o;
  if(c.bonus&&s.flags[c.bonus]){e.cr=(e.cr||0)+1;outcome+=' People remember the shirts from Rafi’s tour.';}
  if(!reaction&&c.f)s.flags[c.f]=true;for(const f of (reaction?reaction.grant:c.grant)||[])s.flags[f]=true;
  if(c.test&&!reaction){if(matches(s,c.test)){for(const [k,n] of Object.entries(c.ok||{}))e[k]=(e[k]||0)+n;if(c.okf)s.flags[c.okf]=true;outcome+=' They agree. They know your customers will show up.';}else outcome+=' They say no. They are not sure your label will draw a crowd yet.';}
  if(id==='paris.1'){if(s.resources.cr>=5){e.cm++;s.flags.credible_runway=true;outcome='A fashion daily calls it one of the best shows of the week. Your phone rings: two buyers want to see the collection.';}else{e.cr=-1;e.cm=0;outcome='A critic calls the work a copy of the big houses. People from the old crowd share the review. It is not the attention you wanted.';}}
  let carry;
  if(s.role==='house'){
   const did=k=>s.history.some(h=>h.choice===k);
   // Creative decisions follow explicit agreements. Ownership of a second business stays separate.
   delete e.ct;
   function earlier(key,points,label,text){
    carry??={key,base:e[key]||0,before:s.resources[key],now:outcome,items:[]};
    carry.items.push({points,label,text});e[key]=(e[key]||0)+points;
    outcome+=' '+text;
   }
   if(id==='h-hire.3')outcome=hireOutcome(s);
   // The rival calendar affects attendance after the last eligibility check, including the 2019 investment.
   if(sc.id==='h-hire'&&s.flags.separate_showcase&&(id==='h-hire.1'||did('h-collab.2'))){
    outcome+=id==='h-hire.1'?' The streetwear director brings buyers from the separate showcase to your show.':' Your permanent partner brings buyers from the separate showcase to your show.';
   }
   if(rivalWeek(s)){
    earlier('co',id==='h-stake.2'?-1:-3,'Rival calendar',id==='h-stake.2'?'Two of the three buyers come to the preview. Only one stays at the rival fashion week all day.':'All three buyers spend the day at the rival fashion week. None sees Vauclair’s collection.');
   }
   // An invitation can be lost. Keeping one cannot rebuild an entire client base.
   if(sc.id==='h-final-rope'){
    e.ex=id==='h-final-rope.1'&&did('h-bomber.1')?-1:0;
    if(id==='h-final-rope.1'){
     e.co=0;
     outcome=did('h-bomber.1')?'You pay and credit the illustrator. Clients who booked private bomber fittings go to a rival’s preview instead.':'You pay and credit the illustrator. A rival takes the preview, but your regular clients keep their fittings.';
    }
    if(id==='h-final-rope.3')outcome='The preview sells out. Your regulars stay, but young buyers share the illustrator’s sketch beside your poster.';
   }
   if(id==='h-final-rope.1'&&(s.flags.archive_dialogue||did('h-street-look.2')))
    earlier('co',1,'Public credit',s.flags.archive_dialogue?'The skateboard makers you credited share the corrected poster.':'The skate designer you paid speaks up for you.');
   if(id==='h-final-rope.3'){
    if(did('h-monogram.1'))earlier('co',-1,'Double standard','Skaters repost your demand that they stop using Vauclair’s initials. They ask why the artist deserves less protection.');
    else if(did('h-street-look.1'))earlier('co',-1,'Hoodie dispute','Skaters post the old hoodie comparison alongside the poppy. A second dispute costs you their trust.');
   }
   if(id==='h-sweatshirt.1'&&(did('h-street-look.2')||s.flags.archive_dialogue))earlier('co',1,'Guest designers','Designers you worked with bring their own customers to the launch.');
   if(id==='h-bomber.1'&&s.flags.shared_outlet_identity)earlier('ex',-1,'Outlet logo','Two retailers cut orders over your discount logo.');
   if(id==='h-bomber.1'&&did('h-sweatshirt.1')&&did('h-collab.2'))earlier('ex',-1,'Workshop capacity','With two lines on the same machines, the cutters skip a finishing step.');
   if(id==='h-drops.1'&&did('h-official.2'))earlier('co',1,'2016 trial','Customers from your trial bring friends to the first release.');
   if(sc.id==='h-story'||sc.id==='h-drops'){
    if(did('h-collab.1'))earlier('co',-2,'2017 pop-ups','Some customers from the pop-ups now shop only with the other label.');
    if(did('h-collab.2'))earlier('co',1,'2017 partnership','Customers return for the joint collection and bring friends.');
   }
   if(id==='h-codes.2'&&did('h-sweatshirt.3')){
    outcome='The director tries a new cut. The new pattern changes the shape of the jacket.';
    earlier('ex',1,'Apprentice training','The apprentices you trained preserve the shoulder detail your clients recognize.');
   }
   if(id==='h-story.2'&&s.flags.open_criteria)earlier('co',1,'Committee seats','Designers on the committee share the scholarship call with their own networks.');
   if(carry)carry.after=Math.max(0,Math.min(story.max,carry.before+e[carry.key]));
   if(reaction&&(sc.id==='h-coalition'||sc.id==='h-board-review')){
    const v=boardVotes(s);
    if(!v.marketing&&v.strategy&&v.atelier){
     outcome='André and Colette voted yes. Nora voted no. Without Marketing’s support, the proposal fails. '+(sc.id==='h-board-review'?'Only the workshop veteran and couture designer remain.':'You can still offer one season. Nora won’t conduct a study.');
    }else outcome+=v.marketing?' Marketing voted yes, but neither André nor Colette backed Nora.':' Marketing voted no. Nora’s support was required.';
   }
  }
  if(s.role==='house'&&c.memory){for(const group of c.memory){const v=group.find(v=>matches(s,v.when));if(v)outcome+=' '+v.text;}}
  // The financial ledger separates cash source, timing and outstanding commitments.
  let finance;
  if(s.role==='street'){
  const before=s.resources.$, entries=[], delta=e.$||0;
  const kind=c.finance?.kind||'operations';
  if(delta)entries.push({amount:delta,kind,reason:c.finance?.reason||'Decision cash movement'});
  else if(reaction)entries.push({amount:0,kind:'operations',reason:'Agreement refused; no payment made'});
  if(id==='funding-crisis.1')s.finance.supplierDue+=2;
  if(id==='funding-crisis.2')s.finance.advanceDue+=4;
  function receipt(amount,reason){e.$=(e.$||0)+amount;entries.push({amount,kind:'operations',reason});}
  if(sc.id==='name'){
   if(s.flags.credible_runway)receipt(3,'Payment after costs from orders won at the Paris runway');
   else if(s.history.some(h=>h.choice==='paris.2'))receipt(2,'Payment after costs from the three Paris showroom orders');
  }
  const eligible=entries.filter(x=>x.kind==='operations'&&x.amount>0).reduce((a,x)=>a+x.amount,0);
  const recoup=Math.min(eligible,s.finance.advanceDue,Math.max(0,before+(e.$||0)));
  if(recoup){e.$=(e.$||0)-recoup;s.finance.advanceDue-=recoup;entries.push({amount:-recoup,kind:'repayment',reason:'Part of sales income repays the distributor’s advance'});}
  // Both routes always have a final decision; deferred supplier bills fall due here.
  if(sc.year===2020&&['reverse-rope','access-rope'].includes(sc.id)&&s.finance.supplierDue){
   const paid=Math.min(s.finance.supplierDue,Math.max(0,before+(e.$||0)));
   s.finance.supplierDue-=paid;e.$=(e.$||0)-paid;
   if(paid)entries.push({amount:-paid,kind:'repayment',reason:'Deferred supplier bills fall due'});
  }
  finance={before,after:before+(e.$||0),entries};
  }
  const {co,ex}=s.resources;
  for(const [k,n] of Object.entries(e)){let v=(s.resources[k]??0)+n;s.resources[k]=['cr','cm','ex','co'].includes(k)?Math.max(0,Math.min(story.max,v)):v;}
  if(s.resources.$<0)throw Error('Negative cash');
  s.history.push({year:sc.year,scene:sc.id,choice:id,label:c.l,tag:c.tg,outcome,effects:e,...(s.role==="house"?{change:{co:s.resources.co-co,ex:s.resources.ex-ex}}:{}),...(available.length===1?{transition:true}:{}),...(carry?{carry}:{}),...(finance?{finance}:{})});
  return next(story,s);
 }
 function ending(story,s){const r=s.resources,f=s.flags;let title,position;
  if(s.role==='street'){
   if(f.cd){title=r.au>=2?'You changed the house':'Inside the house';position='Artistic director';}
   else if(f.sold){title='Cashed out';position='The buyer owns 51% of your label';}
   else if(f.paused_label){title='A different kind of career';position='Paid design work with your label on hold';}
   else if(r.cm>=6&&r.cr>=6){title=r.cm+r.cr>=18?'A house of your own':'Luxury streetwear, on your terms';position='Independent luxury streetwear';}
   else if(r.cr>=6){title='Still streetwear';position='Independent streetwear';}
   else if(r.cm>=6){title='Fashion without a home';position='Recognized by some fashion buyers and critics';}
   else{title='Lost in between';position='Your own label, with few fans in either audience';}
  }else{
   if(r.co>=6&&r.ex>=6){
    const boardDecides=!f.hired&&f.board_veto;
    title=f.joint_council||f.director_mandate?'Transformed from within':f.atelier_veto||boardDecides?'Subsumed, and stronger':'Renewed';
   }
   else if(r.co>=6)title='Lost luster';else if(r.ex>=6)title='A beautiful museum';else title='Faded house';position='Maison Vauclair';
  }
  const changes=[];
  if(f.shared_showroom||f.collective_access)changes.push('You helped pay for a space where independent designers can show buyers their work.');
  if(f.shared_credit||f.collective_credit)changes.push(f.collective_credit?'You shared ownership of the designs with the crew.':'You and Maya agreed to approve designs together.');
  if(f.maya_departed)changes.push('Maya stepped away after the dispute over design credit.');
  if(f.local_invest)changes.push('Luc trained an apprentice and can now fill larger orders.');
  if(f.rights_preserved)changes.push('Your earlier agreements still protected your partners’ work, so you could not accept some outside deals.');
  if(f.rights_ringfenced)changes.push('Your partners kept their shared designs and their say in the work.');
  if(f.partner_refused)changes.push('A partner turned down your buyout. You had to respect what you had promised them.');
  if(f.partner_consent)changes.push('Your partners sold you their rights to the shared designs and kept their credits.');
  if(f.rotating_jury||f.showroom_lottery)changes.push('Your showroom used new selection rules to give more designers a chance to meet buyers.');
  if(f.showroom_gatekeeping)changes.push('Your showroom favored established sellers to cover its costs. Some new designers were left outside.');
  if(f.restricted_mandate)changes.push(s.history.some(h=>h.choice==='h-board-review.2')?'You limited interviews to established fashion designers.':'The board refused to interview the streetwear designer.');
  if(f.renewed_mandate)changes.push('The board let you consider a streetwear designer for the job. The workshop gained a seat at design reviews.');
  if(f.distributor_exception)changes.push('You paid the distributor for permission to sell one collection through Vauclair.');
  if(f.shared_redress||f.house_redress)changes.push('You delayed the launch to credit and pay the illustrator.');
  if(f.defend_graphic||f.house_defend)changes.push('You went ahead without a settlement after the illustrator accused you of copying a drawing.');
  if(f.open_criteria)changes.push('You gave streetwear designers a vote on who gets to show at fashion week.');
  
  if(s.role==='house'&&f.hired&&r.ex<6)changes.push('Your new designer brought a new audience, but longtime clients no longer see the house as equally exclusive.');
  if(s.role==='street'&&!f.cd&&!f.sold&&r.cm>=6&&r.cr>=6&&!f.paused_label)changes.push('You earned recognition across the streetwear and fashion worlds without needing an appointment at Vauclair.');
  if(s.role==='house'){
   const chosen=id=>s.history.some(h=>h.choice===id);
   if(chosen('h-collab.1'))changes.push('The joint collection ended after one season in the pop-up shops.');
   if(chosen('h-collab.2'))changes.push('Streetwear became part of the main collection, with both creative teams sharing decisions.');
   if(chosen('h-collab.3'))changes.push('You declined the deal. A rival signed the label and attracted younger buyers.');
   if(f.hired){
    changes.push(f.joint_council?'The workshop team and the new designer now decide together which clothes to produce.':f.director_mandate?'The new director approves the designs. Vauclair paid to train the workshop team.':f.atelier_veto?'The workshop team has the final say on the clothes.':'The new designer joined, but the house’s existing leaders still set the rules.');
    if(chosen('h-story.2'))changes.push('You funded scholarships and invited students from more schools to apply.');
   }else if(chosen('h-stake.1'))changes.push('The house purchased majority control of an independent label. Its founders now answer to the house.');
   else if(chosen('h-stake.2'))changes.push('The house bought a smaller stake in the label; its founders kept creative control.');
   if(f.house_private)changes.push('You paid the illustrator privately. Only Vauclair got public credit for the drawing.');
  }
  if(!changes.length)changes.push('You changed your own position. The rules for other designers largely stayed the same.');
  const epilogues={
  "You changed the house": "An apprentice picks up the chalk. Last year she would have waited for permission. Today the workshop director holds the sleeve still while she draws.",
  "Inside the house": "Your name is on the office door. A jacket comes back from the workshop with a note pinned to the sleeve. “We’ve put the old shoulder back.”",
  "Cashed out": "Three stores open in a week. You walk into the first one looking for the shirt you sketched last winter. The new board cut it from the line.",
  "A different kind of career": "You spot your jacket in a shop window. Somebody else’s name is sewn into the collar. Your phone rings. A second client wants a coat.",
  "A house of your own": "A Paris buyer asks for the first appointment of the season. You check the book. Saturday morning still belongs to the people who bought your first shirts.",
  "Luxury streetwear, on your terms": "You fold the magazine open to your shirt. Across the street, a regular is wearing it. You head back to the studio to choose the next print.",
  "Still streetwear": "The shop sells the last shirt before lunch. A department store sends back your samples, still folded the way you packed them.",
  "Fashion without a home": "You pin a glowing review above the packing table. A week later the boxes underneath it are still sealed. Even your regulars have stopped calling.",
  "Lost in between": "You put a new shirt in the window. An old customer walks past. A buyer asks who wears the label these days. You start to answer, then stop.",
  "Subsumed, and stronger": "The board meets after a good season. Orders are strong, the private-client book is healthy, and the press wants to see what the house does next. Finance puts a new partnership proposal on the table. The question of who signs the agreement still belongs largely to Vauclair.",
  "Transformed from within": "A collection review runs late. Someone proposes changing an archive pattern; the workshop explains how it might be done. A newer member of the team argues for a different approach and is still in the room when the decision is made. Buyers are waiting downstairs. The house has a future, and more people have a stake in shaping it.",
  "Renewed": "The flagship fills with two generations of customers. In the private showroom, a client orders a coat; downstairs, a younger buyer tries on a jacket. Marketing brings the figures upstairs. The chair opens the next collection meeting with the usual people at the table.",
  "Lost luster": "The new line draws a crowd. In the private showroom, the client adviser flips through an appointment book with conspicuous gaps. Some of the house’s old customers have moved on. Finance wants to build on the new demand; the workshop asks what the name should stand for next.",
  "A beautiful museum": "Visitors queue to see a retrospective of Vauclair’s extraordinary coats. In the workroom, the next collection is beautifully made. Across the city, young shoppers wait for a different label. Marketing brings another weak demand forecast to the board. The craft survives, but its audience has narrowed.",
  "Faded house": "The flagship opens to a quiet morning. The archive remains full of remarkable work, but the next collection struggles to find buyers. Finance and the workshop meet to decide what can be sustained. The house must find a reason for customers to return."
};
  if(title==='Inside the house'&&s.history.some(h=>h.choice==='heritage.1'))
   epilogues[title]='You kept the signature shoulder for your first collection. When you ask to try a new cut next season, the workshop director hands you the same pattern. “Our clients will expect this one.”';
  const result={title,position,epilogue:epilogues[title],changes,resources:{...r},market:s.market.at(-1).event};
  return s.role==='house'?houseEnding(result,s):result;
 }
 return {init,matches,choices,dialogue,choose,ending,boardVotes};
})();

export { OTS };
