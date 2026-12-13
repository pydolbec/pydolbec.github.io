import {jointAuthority} from './mandate.js';
import {customerQuotes,shopTalk} from './customers.js';
import {OTS} from './engine.js';
import {story} from './content.js';
import {consequence,showImpact} from './consequences.js';
import {interlude,houseReceipt,streetAfter} from './voices.js';
import {movement,boardResult} from './chair.js';
import {boardResponse} from './responses.js';
import {period,plate} from './reviews.js';
import {money,signedMoney,outcome,turnText,receipt,recordedAction} from './street-finance.js';

const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const reactions={
 'h-sweatshirt.1':[0,'A young shopper holds up a hoodie as a couture client watches.'],
 'shelf.2':[1,'A queue stretches down the street outside the pop-up.','A customer','We came for the DJ. Where do we buy those shirts?','A retail buyer','Could your team do this in our store next spring?'],
 'h-sweatshirt.3':[2,'The head cutter guides an apprentice at a new sewing machine.'],
 'post.1':[3,'The studio crew wraps the last hoodie in brown paper.','Studio assistant','That’s the last parcel. What do we send the critic?','You','A photo. We’ve sold the one in their size.']
};
const existing={
 'paris.2':['A buyer','I’ll take a small run. Payment on delivery.'],
 'h-bomber.1':['Client adviser','She wants a private fitting. She asked who else has seen the jacket.'],
 'offer.1':['The chair','The keys are yours. I need to see the first sketches on Monday.'],
 'offer.2':['You','I’d rather sign the next collection with my own label.'],
 'h-hire.1':['The new director','Where do I pick up the keys to the workshop?'],
 'stake.1':['The buyer','We have the deciding vote now.'],
 'h-stake.1':['A founder','We used to approve our own budgets. Now we have to call Paris.']
};
const quote=([who,line])=>'<p><b>'+who+'</b> “'+line+'”</p>';
function illustration(s,h,text){
 const shot=reactions[h.choice];
 if(s.role==='house'){
  if(text)return '';
  const image=shot?plate(shot[0],shot[1],true):interlude(s,h,false);
  return image?'<figure class="house-still">'+image+'</figure>':'';
 }
 if(shot)return '<figure class="reaction">'+(text?'':plate(shot[0],shot[1],true))+'<figcaption>'+quote(shot.slice(2,4))+quote(shot.slice(4))+'</figcaption></figure>';
 const img=interlude(s,h,text),speech=h.choice==='paris.1'?(s.flags.credible_runway?['A buyer','Can you bring the collection to my shop tomorrow?']:['Show producer','The critics left before I could introduce you. No one placed an order.']):existing[h.choice];
 if(!img&&!speech)return '';
 return '<figure class="reaction">'+img+(speech?'<figcaption>'+quote(speech)+'</figcaption>':'')+'</figure>';
}
export function receiptDetail(s,text=false){
 const h=s.history.at(-1);
 const art=s.role==='house'?illustration(s,h,text):'';
 const guest=s.role==='house'&&existing[h.choice]?quote(existing[h.choice]):'';
 return '<div class="account">'+art+guest+(s.role==='street'?'<h3>Why it happened</h3><p>'+esc(consequence(s,h).why)+'</p>':'')+'<p>'+turnText(s,h)+'</p>'+streetAfter(s,h)+(s.role==='house'?houseReceipt(s,h):receipt(s,h))+'</div>';
}
export function feedback(s,text){
 const h=s.history.at(-1),home=s.role==='house';
 const art=illustration(s,h,text);
 const parts=consequence(s,h);
 let happened=h.carry?.now||outcome(s,h);
 if(h.choice==='h-sweatshirt.1')happened='The new line makes a profit. A private client asks why there’s a hoodie next to a handmade gown.';
 if(h.choice==='h-sweatshirt.3')happened='The workshop takes delivery of two machines. The first apprentices start on Monday.';
 
 if(h.choice==='post.1')happened='All twelve hoodies sell before the fashion desk gets a sample.';
 
 const why=parts.why,what=parts.impact;
 const concise={
 'story.1':'The magazine gives you all the credit. A cutter leaves it on your desk. “Did you make the jacket alone, too?”',
 'story.2':'The reporter asks who gave you a chance. You name the committee members who put you on the couture calendar.',
 'story.3':'You pay for two scholarships. The article opens with a photograph of the two designers at their first fitting.',
 'h-outlets.2':'Private clients book fittings again. Younger shoppers still walk past.',
 'h-outlet-pressure.2':'The same initials now appear on full-price bags and discounted ones. Outlet sales hold up.',
 'h-committee.1':'Streetwear designers gain a vote. The committee has to publish its selection rules.',
 'h-sweatshirt.2':'You put the profits from bags and perfume into a partnership fund.',
 'h-stake.1':'The founders bring their next budget to Vauclair.',
 'h-collab.2':'The permanent line goes ahead. Both names appear on every collection.',
 'shelf.2':'The queue wraps around the block.',
 'shelf.3':'The store pays you and hangs the shirts between two mall brands in casualwear.',
 'copy.3':'The new shirts sell out by Sunday. An old customer writes, “Glad you’re still doing your thing.”',
 'tour-merch.1':'Rafi hands you the mic. “Meet my partner. We each own half the designs for the next tour.”',
 'tour-merch.2':'Rafi checks the deal. “A fee now and a cut of sales? Fine. The drawings are yours.”',
 ...((s.resources.cr-(h.effects.cr||0)>4&&h.choice.startsWith('local-capacity.'))?{
 'local-capacity.1':'Luc unpacks the new press. “Give me a week to teach the apprentice.”',
 'local-capacity.2':'Luc sets the first jacket aside. “I’ll make these. Send the extra orders across town.”',
 'local-capacity.3':'Luc calls the last shop on the list. “I can give you six shirts this week. You ordered twelve.”'}:{}),
 'name.1':'Maya opens the magazine to your portrait. “Where’s the rest of the crew?”',
 'post.2':'Two critics reply after the samples arrive.',
 'post.3':'Orders keep coming in. The press samples are on their way.',
 'bomber.2':'The jackets sell out. Some regulars can’t afford the resale prices.',
 'stake.1':'The sale closes. The buyer takes a 51% stake.',
 'stake.2':'The luxury group buys a minority share. Its buyer sends over a list of changes for the stores.',
 'stake.3':'The music and tech investors take a share. “Show us the piece no store would have ordered.”',
 'partner-terms.2':'Your lawyer draws a line through the shared pieces on the inventory. Your partners keep their rights.',
 'partner-counter.1':'You hand back a shorter list. Only your own designs are on it.',
 'forward.1':'Lina and a second designer get scholarships. You set aside Friday mornings to go through their sketches.',
 'forward.2':'You take the commission. Lina tucks her sketchbook under her arm. “I’ll find someone else to teach me.”',
 'showroom-selection.3':'The last name comes out of the hat. One of last year’s biggest sellers has to give up a rack.',
 'public-echo.3':'The magazine posts the file. By Sunday, strangers are sending Maya pictures of shirts they printed at home.',
 'bomber.3':'A regular brings in the receipt from the first run. The price still matches.',
 'name.3':'The editor prints every name. Back at the studio, you sign a joint ownership agreement with the crew.',
 'h-outlets.3':'You leave the outlet leases in place. A client brings a discount bag to her fitting and asks for a price match.',
 'h-outlets.1':'Twenty new outlets open. The boutique gets its first call asking when the new bags will be marked down.',
 'h-outlet-pressure.1':'Colette signs off on the new outlet name. For the first time, her cutters have a vote on the main collection.',
 'h-generation-gap.1':'Private clients ask to see the workshop in the film. One younger viewer tags a friend. “Your grandmother would love this.”',
 'h-hire.1':'The new director’s phone rings through the first fitting. Every editor in Paris wants the first interview.',
 'h-codes.1':'Colette puts the old pattern back on the cutting table. She secures a say in any future changes to the cut.',
 'h-workshop.1':'Training starts on Monday. The order form now has two signature lines, one for Colette and one for the director.',
 'h-workshop.2':'Colette sends the first sample back. The director can propose another cut, but the workshop has the last word.',
 'stake.4':'You turn down the offer to open three stores.',
 'crew-credit.1':'Maya pulls her chair back to the table. “Then let’s pick the next print together.”',
 'crew-credit.2':'Maya takes the payment and packs her things. “You can keep the designs.”',
 'crew-credit.3':'Everyone signs the ownership agreement. Maya passes the tags around. “Check the spelling before we print.”',
 'offer.1':'You sign on as Vauclair’s menswear director. '+(s.flags.rights_ringfenced?'Your shared designs stay out of the contract. ':'')+'You put $5,000 of your pay into the studio. Launch on time and you’ll earn a $1,000 bonus.',
 'funding-crisis.1':'You cut the collection and keep $2,000 in the business for now.'
 };
 if(concise[h.choice]&&!h.carry&&!['h-board-review','h-coalition'].includes(h.scene))happened=concise[h.choice];
 if(home){
  const vote=h.choice==='h-coalition.2'||h.choice==='h-board-review.1';
  const side=vote?boardResult(s,text):boardResponse(s,text);
  const next=period(s)!==-1?'Review '+['2010–13','2014–16','2017–20'][period(s)]:'Next scene';
  const key=h.scene==='h-hire'||h.scene==='h-codes';
  let impact=h.carry?why:key?what:'';
  if(h.scene==='h-hire'&&s.flags.separate_showcase&&(s.flags.hired||s.history.some(x=>x.choice==='h-collab.2')))impact='';
  const veteran=s.history.some(x=>x.choice==='h-hire.2');
  if(h.choice==='h-drops.1')happened=veteran?'The smaller items sell between shows. The apprentices still train on Fridays.':'Shops sell the smaller items early. The director saves the coats for Paris.';
  if(h.choice==='h-drops.2')happened=veteran?'The apprentices finish their first coats. Shops wait until next season for new pieces.':'The couture director unveils the full collection in Paris. Shops waited all season for it.';
  if(h.scene==='h-workshop'&&s.flags.board_veto)impact=(impact?impact+' ':'')+'This replaces the board’s 2017 veto over designs.';
  if(h.choice==='h-story.2')happened='Students from new schools can now apply for funding.';
  if(h.scene==='h-hire'&&!s.flags.hired)impact=s.flags.board_veto?'Under your 2017 rule, the board must approve the new director’s designs.':'You left final design approval with the new director.';
  if((h.scene==='h-hire'||h.scene==='h-workshop')&&jointAuthority(s)){
   impact=h.scene==='h-hire'&&s.flags.hired?'Your partner still has a vote on the joint line.':jointAuthority(s);
  }
  if(h.carry && ['h-story','h-drops'].includes(h.scene)){
   const notes={
    '2016 trial':'Buyers from the 2016 trial came back.',
    '2017 pop-ups':'Some 2017 pop-up buyers now shop only with the other label.',
    '2017 partnership':'The 2017 partnership still brings in new shoppers.',
    'Committee seats':'Designers on your committee spread the word.'
   };
   impact='Earlier choices · '+h.carry.items.map(item=>notes[item.label]||item.text).join(' ');
  }
  return '<section class="paper effect chair-effect paired"><div class="effect-body"><div class="eyebrow">'+h.year+' · '+esc(h.scene==='h-board-review'?'The menswear shortlist':story.scenes[h.scene].title)+'</div><h1>'+esc(recordedAction(s,h))+'</h1>'+
   art+'<div class="effect-item"><p>'+esc(happened)+'</p></div>'+ (impact?'<p class="echo-line">'+esc(impact)+'</p>':'')+movement(h)+
   '<div class="effect-controls"><button data-receipt="1">'+(h.carry?'See the earlier decisions':'Decision details')+'</button><button data-next>'+next+' →</button></div></div>'+side+'</section>';
 }
 const voices=shopTalk(s);
 const heard=voices.length>0;
 const picture=heard&&!text?(reactions[h.choice]?plate(reactions[h.choice][0],reactions[h.choice][1],true):interlude(s,h,false)):'';
 const side=heard?'<div class="from-shops">'+(picture?'<figure class="reaction">'+picture+'</figure>':'')+customerQuotes(voices,text)+'</div>':art;
 const short={
  'make.1':'Your deposit secures a place at the Italian factory. The first samples arrive.',
  'make.2':'Luc delivers the shirts on Friday. The fashion desk doesn’t reply.',
  'make.3':'The higher price catches a buyer’s attention. You earn more per shirt.',
  'shelf.1':'Each small batch sells out online within minutes.',
  'post.2':'Two critics reply to your samples.',
  'paris.1':s.flags.credible_runway?'A fashion daily praises the show. Two buyers place orders after the fittings.':'A critic calls the collection a copy of the big houses. Regulars share the review.',
  'bomber.1':'The higher price helps pay for another run, but costs you regular customers.',
  'bomber.2':'The jackets sell out. Resellers keep the extra money.',
  'bomber.3':'Your regulars can still afford the jacket. Vauclair sells the mink version.',
  'couture.2':'Two critics disagree about the hoodie. Both stay to see the rest.',

 };
 if(heard&&!h.carry&&short[h.choice])happened=short[h.choice];
 if(h.choice==='post.3'&&s.history.some(e=>e.choice==='make.1'))happened='The press samples go out today. Customers join the waiting list for next month’s delivery from Italy.';

 // Explain a condition when earlier choices changed the result. Keep other background in details.
 const explain=h.carry||['paris.1','collab.2','heritage.2'].includes(h.choice)||
  (h.choice==='partner-terms.1'&&s.flags.partner_refused)||(h.choice==='post.1'&&h.effects.cr===3);
 // Give the second paragraph to a new consequence the player can act on.
 const more=showImpact(h)||(h.choice==='showroom-selection.3'&&s.flags.cd);
 const subject=h.choice==='showroom-selection.3'&&s.flags.cd?'your role at Vauclair':h.scene==='reverse-rope'?'the illustrator':s.flags.cd&&['offer','heritage','story'].includes(h.scene)?'your role at Vauclair':h.scene==='access-rope'?'Lina':h.scene==='showroom-selection'?'the showroom':'your label';
 const f=h.finance,d=f?f.after-f.before:0;
 const past=f?.entries.filter(e=>e.kind==='repayment'||(h.scene==='name'&&e.amount>0))||[];
 const cash=f?'<div class="delta" aria-label="Financial consequence"><b>'+(d?'Budget '+signedMoney(d):'Budget unchanged')+'</b> · Available now '+money(f.after)+(past.length?'<small>'+past.map(e=>e.reason+' '+signedMoney(e.amount)).join(' · ')+'</small>':'')+'</div>':'';
 const scope=h.carry?'How earlier choices mattered':'Why it happened';
 const next=period(s)!==-1?'Review '+['2010–13','2014–16','2017–20'][period(s)]:'Next scene';
 return '<section class="paper effect'+(side?' paired':'')+(heard?' with-shops':'')+'"><div class="effect-body"><div class="eyebrow">'+h.year+' · '+esc(h.scene==='h-board-review'?'The menswear shortlist':story.scenes[h.scene].title)+'</div><h1>'+esc(recordedAction(s,h))+'</h1>'+
 '<div class="effect-item"><h2>What happened</h2><p>'+esc(happened)+'</p></div>'+
 (explain?'<div class="effect-item"><h2>'+scope+'</h2><p>'+esc(why)+'</p></div>':'')+
 '<aside class="effect-impact">'+(more?'<h2>What this means for '+subject+'</h2><p>'+esc(what)+'</p>':'')+cash+'</aside>'+
 '<div class="effect-controls"><button data-receipt="1">'+'Decision details'+'</button><button data-next>'+next+' →</button></div></div>'+side+'</section>';
}

