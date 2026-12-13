import {houseStanding} from './house.js';
import {story,OPENING_ART} from './content.js';
import {OTS} from './engine.js';
import {recordedAction,outcome,money,turnText} from './street-finance.js';
import {arrangementFor,labelOwnership,designRights,creativeRole} from './strategy-profile.js';

const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const has=(s,id)=>s.history.some(h=>h.choice===id);
const problems={
 'h-outlets':['The name on the bag','Your boutique sells a bag at full price. Down the road, the same initials appear on a bag for half as much.'],
 'h-outlet-pressure':['One name, two prices','A client saw your initials on a half-price tracksuit. How do you persuade her to pay full price for a coat?'],
 'h-street-look':['Who designed the look?','The crowd knows who made that hoodie. If you put one like it on the runway, whose work will they see?'],
 'h-monogram':['A deck with your initials','A skate label used your initials without permission. Should you stop it from selling the boards?'],
 'h-generation-gap':['An empty seat','Your best client came to the show. Her daughter went to a gig. How do you get them both talking about the collection?'],
 'h-archive':['The names on the wall','You bought the skateboards. Should the people who designed them tell their own story in your exhibition?'],
 'h-paris':['A place on the calendar','Should streetwear labels get places on the official Paris Fashion Week schedule?'],
 'h-sweatshirt':['One investment this year','Your best cutters are nearing retirement. Training their replacements would leave no money for the new sweatshirt line.'],
 'h-committee':['Who gets a vote?','Independent shows are drawing buyers. The designers behind them still have no vote on who shows in Paris.'],
 'h-official':['A calendar under pressure','Rivals sell small batches between runway shows. Should Vauclair try it too?'],
 'h-coalition':['Count the votes','Marketing needs one ally. Will the directors trust both teams to approve the work?'],
 'h-collab':['Two names on the label','A pop-up protects the Vauclair name. A permanent line gives new buyers a reason to return. Which matters more?'],
 'h-bomber':['A jacket for whom?','One client wants a private fitting. A queue outside wants a jacket they can take home today.'],
 'h-board-review':['The menswear shortlist','To open the search, you need Marketing and one other director.'],
 'h-hire':['The shortlist','Who can attract new customers without losing the trust of your workshop?'],
 'h-codes':['The line of a shoulder','Which details must survive the director’s first collection?'],
 'h-stake':['A stake in another label','The founders want to sell in your shops. How much of their business do you want to own?'],
 'h-workshop':['Who approves production?','If Colette and the director disagree about a jacket, who decides whether to make it?'],
 'h-story':['Who follows the director?','Your recruiters visit the same three schools. Even the best candidates drop out if they can’t afford an unpaid trial.'],
 'h-drops':['Between runway shows','Can the shop have something new next month while the cutters finish winter coats?'],
 'h-final-rope':['Before the posters go up','The posters go up tomorrow. The illustrator’s name is missing. The retailer wants an answer before tonight’s preview.']
};
export function houseChallenge(s){
 if(s.role!=='house')return '';
 const f=s.flags,[title,detail]=problems[s.current];
 const changes={
  'h-collab':f.joint_mandate?'The board cleared a permanent deal. How long do you want to work together?':f.board_veto?'You kept final approval at Vauclair. Will you offer a single collection on those terms?':f.review_commissioned?'You can negotiate one season. Are the founder’s terms worth signing?':'The board rejected shared control. Is a one-season deal still worth making?',
  'h-bomber':f.shared_outlet_identity?(has(s,'h-sweatshirt.1')&&has(s,'h-collab.2')?'Discount stores sell your logo and the workshop is stretched. Can a $30,000 jacket still feel exclusive?':'Two retailers are ordering less because your logo appears on discount clothes. Can a $30,000 jacket restore their confidence?'):has(s,'h-sweatshirt.1')&&has(s,'h-collab.2')?'Two collections use the same machines. Can the workshop still give a $30,000 jacket the finish clients expect?':'',
  'h-board-review':'Nora’s vote is essential to interview the streetwear designer. André worries about regular clients. Colette wants time to train her team.',
  'h-coalition':'You can offer one season yourself. Should both labels have an equal say if the partnership lasts?',
  'h-workshop':f.codes_lock?'You promised the workshop a say over the cut. Should the cutters decide alone or with the director?':'',
  'h-codes':has(s,'h-sweatshirt.3')?'Your new apprentices can reproduce the old shoulder in a different cut. How much freedom will you give the director?':'',
  'h-drops':has(s,'h-official.2')?'The buyers from your trial left their numbers. What can you offer them between shows?':'',
  'h-hire':f.joint_mandate?'The 2017 vote let you interview the streetwear designer. Who should lead menswear?':has(s,'h-board-review.2')?'You limited the search to established designers. Who gets the job?':f.restricted_mandate?'The board refused to interview the streetwear designer. Which of the two remaining candidates can bring in new buyers?':'The board approved the interview. Who should lead menswear?',
  'h-story':f.open_criteria?'The designers you brought onto the committee know talented students outside your usual three schools. Many can’t afford an unpaid trial.':''
 };
 if(s.current==='h-hire'&&f.separate_showcase&&!has(s,'h-collab.2')){
  changes['h-hire']=f.restricted_mandate?(has(s,'h-board-review.2')?'You limited the shortlist.':'The board blocked the streetwear candidate.')+' The showcase you funded now competes for buyers. Who can win them back?':'Your separate showcase now competes for buyers. The streetwear designer could draw some back this season. Who should lead?';
 }
 if(s.current==='h-final-rope'){
  const risk=has(s,'h-bomber.1')?'Your private clients will go to a rival if the launch slips. A private settlement costs only the preview.':'A settlement costs you tonight’s preview. Adding a credit delays the launch too.';
  changes['h-final-rope']=risk+' What do you owe the illustrator?';
 }
 if(s.current==='h-drops')changes['h-drops']=has(s,'h-hire.2')?'Can you reach customers between seasons without taking time from the apprentices?':'The director wants to show the whole collection in Paris. Should the shops get a few pieces first?';
 if(s.current==='h-stake'&&f.separate_showcase&&!has(s,'h-collab.2'))changes['h-stake']='The rival fashion week has drawn buyers away. Would you settle for a minority stake to get those buyers back?';
 return '<aside class="culture-context" aria-label="Cultural relevance"><div class="eyebrow">The house’s central challenge</div><h2>'+title+'</h2><p>'+(changes[s.current]||detail)+'</p></aside>';
}
const voices={
 'h-outlets':['The boutiques','A client shows her adviser two price tags. “Why pay twice as much here for the same logo?”','A private client books a second fitting. The outlet manager hands back the keys.','A buyer takes the bag off her order sheet. “The outlet down the road already has it.”'],
 'h-outlet-pressure':['The retailers','The store keeps your main collection on display by the entrance.','A retailer removes the bags from the window. “My customers saw that logo at the outlet.”'],
 'h-street-look':['The skate shop','The shop puts the original hoodie in its window next to your runway photo.','The guest asks for a stack of invitations for the skaters who tested the samples.','A regular client orders the coat in two colours.'],
 'h-monogram':['The skate shop','The owner frames your letter above the till.','The next batch sells before the shop opens.','An archivist calls the shop to check the spelling of the maker’s name.'],
 'h-generation-gap':['The campaign desk','Private appointments fill up. The guest list looks familiar.','Fans ask where to find the jacket in the video.','The team leaves with a list of names it can invite back.'],
 'h-archive':['The makers','One maker brings a younger designer to the opening.','A maker asks for a visitor pass to see their own work.'],
 'h-paris':['The buyers','A buyer pencils an unofficial show into the lunch break.','A new label gets its first order on the walk between shows.','The critic asks to interview designers who have never been invited.'],
 'h-sweatshirt':['Next season','The hoodie order takes up the last free cutting table.','Marketing keeps a seat at the table for a label with a small following.','The workshop director circles two apprentices’ names on the rota.'],
 'h-committee':['The applicants','A designer asks to see the reasons for a refusal.','A buyer circles both dates on her calendar. “I can make both shows.”','Three labels share a cab to an independent venue.'],
 'h-official':['The shop floor','A regular puts her name down for the autumn preview.','The shop keeps the names of people who came back twice.','A buyer uses the gap between shows to try a rival label.'],
 'h-collab':['The flagship','A shopper asks where to find the guest label once the pop-up closes.','A buyer asks to be called when the next joint collection arrives.','Your buyer shows you the rival’s ads featuring the label you turned down.'],
 'h-bomber':['The fitting room','The fittings sell out.','A group of friends walks in to try the street line together.'],
 'h-hire':['Inside the workshop','The veteran leaves the welcome lunch early. The cutters ask who will approve changes to their patterns.','The cutters pin up the veteran’s first sketch before lunch.','The new hire asks for more time with the sample makers.'],
 'h-codes':['At the cutting table','The director redraws the shoulder to match Vauclair’s original pattern.','The cutters unpick a sample to test the new line.'],
 'h-workshop':['The next fitting','Two signatures appear on the revised pattern.','The head cutter sends the sleeve back for another fitting.','The director signs the sleeve off. Training starts Monday.'],
 'h-stake':['The founders','The founders send their next budget to your board.','The founders send you the sales figures. They keep next season’s sketches in their studio.','They take their samples to another meeting.'],
 'h-story':['Recruitment','Three magazines want the director on their covers.','The first applicant from a school you’ve never visited sends in her work.'],
 'h-drops':['The workroom','A separate team packs the small release while the cutters finish the coats.','The cutters have the whole season to finish the embroidery.'],
 'h-final-rope':['The illustrator','The artist asks for a copy of the revised proof.','The fee clears. The public credits stay as they were.','The artist posts the date of the original sketch.']
};
export function houseReceipt(s,h){
 let [source,...comments]=voices[h.scene]||['The board'];
 if(h.choice==='h-street-look.3')source='The boutique';
 const f=s.flags;
 const comment=h.scene==='h-coalition'?f.joint_mandate?'You can offer a permanent place on the main line and interview the streetwear designer.':f.review_commissioned?'The founder still has to agree. Nora asks buyers what would bring them back next season.':f.board_veto?'André will remember that promise when you ask him to consider an outside designer.':'You can offer one season. Hiring a streetwear designer to lead menswear will take another vote.':h.scene==='h-board-review'?f.renewed_mandate?'All three portfolios go back on the table.':'HR crosses the independent designer off the shortlist.':comments[Number(h.choice.split('.')[1])-1];
 const delta=h.change?.co||0;
 const level=houseStanding(s.resources).label;
 const direction=delta>0?'rose':delta<0?'fell':'held steady';
 return '<aside class="culture-context" aria-label="Cultural consequence"><strong>'+source+'</strong><p>'+comment+'</p><p>'+(h.carry?.key==='co'&&!s.finished?'':'Cultural relevance '+direction+'. ')+'Current level · '+level+'</p></aside>';
}

const art={
 doors:['./assets/doors1.webp','./assets/doors2.webp','./assets/doors3.webp','./assets/doors4.webp'],
 portrait:['./assets/portrait1.webp','./assets/portrait2.webp','./assets/portrait3.webp','./assets/portrait4.webp'],
 poppy:['./assets/poppy1.webp','./assets/poppy2.webp','./assets/poppy3.webp','./assets/poppy4.webp'],
 decade:['./assets/decade1.webp','./assets/decade2.webp','./assets/decade3.webp','./assets/decade4.webp']
};
function picture(group,n,alt,mode){
 return mode?'':'<img class="still" src="'+art[group][n]+'" width="744" height="496" alt="'+esc(alt)+'">';
}
export function interlude(s,h,mode){
 if(mode)return '';
 const shot=(group,index,alt)=>picture(group,index,alt,false);
 if(h.scene==='paris'&&h.choice!=='paris.3')return shot('decade',0,'On the train into Paris, the paint-spattered overshirt hangs next to your suitcase.');
 if(h.choice==='h-bomber.1')return shot('decade',1,'A designer in a work shirt stops outside the window displaying the mink bomber.');
 if(h.scene==='offer'||h.choice==='h-hire.1'||h.choice==='stake.1'&&!s.history.some(x=>x.scene==='offer')||h.choice==='h-stake.1')return shot('decade',2,'A contract on the table between the street designer and the house.');
 if(h.scene==='h-workshop'&&!has(s,'h-sweatshirt.3')||h.choice==='h-sweatshirt.3')return shot('poppy',3,'The head cutter and two assistants test a draped dress in the Paris workshop.');
 if(h.scene==='forward'||h.scene==='story'){
  if(s.flags.paused_label||s.resources.$<=2&&!s.flags.cd&&!s.flags.sold)return shot('doors',3,'Working late at a single desk. Your first overshirt hangs from a rail.');
  if(s.flags.cd||s.flags.sold||s.resources.$>=12&&s.resources.cm>=6)return shot('portrait',3,'A team packs orders beneath a rail of paint-spattered jackets.');
  return shot('decade',3,'The original overshirt hangs on the studio wall above the cutting tables.');
 }
 return '';
}
const matches={
 'h-outlets':['copy'],'h-street-look':['make'],'h-monogram':['legal-reply','public-echo','copy'],'h-paris':['paris'],'h-committee':['off-calendar','couture'],'h-sweatshirt':['post'],'h-collab':['collab','outside-deal'],'h-bomber':['bomber'],'h-hire':['offer','no-offer','quiet-season'],'h-codes':['heritage'],'h-stake':['stake'],'h-workshop':['crew-credit','partner-terms'],'h-story':['story','forward'],'h-final-rope':['reverse-rope','access-rope'],
 copy:['h-outlets'],make:['h-street-look'],paris:['h-paris'],post:['h-sweatshirt'],couture:['h-committee'],'off-calendar':['h-committee'],collab:['h-collab'],'outside-deal':['h-collab'],bomber:['h-bomber'],offer:['h-hire'],'no-offer':['h-hire'],'quiet-season':['h-hire'],heritage:['h-codes','h-workshop'],stake:['h-stake'],story:['h-story'],forward:['h-story','h-drops'],'reverse-rope':['h-final-rope'],'access-rope':['h-final-rope']
};
export function echo(s,other,mode){
 const scene=s.current, opening=scene==='h-outlets';
 const h=other?.finished&&other.role!==s.role&&matches[scene]?.map(k=>other.history.find(h=>h.scene===k)).find(Boolean);
 const image=opening&&!mode?'<img class="echo-print" alt="The graphic at the centre of the dispute in 2010" src="'+OPENING_ART[2]+'">':'';
 const start=opening?'A basement label has spotted a drawing almost identical to its own on your runway. The press office clips the two images together. The first item on the board’s agenda is the price of the monogram.':'';
 if(!h&&!opening)return '';
 return '<div class="echo">'+image+'<div>'+(start?'<p>'+start+'</p>':'')+(h?'<details><summary>In your other story · '+esc(other.name)+' · '+h.year+'</summary><strong>'+esc(recordedAction(other,h))+'</strong><p>'+turnText(other,h)+'</p><small>This time you decide for '+esc(s.name)+'. The two histories can diverge.</small></details>':'')+'</div></div>';
}
export function streetMemory(s){
 if(s.role!=='street')return null;
 const f=s.flags, did=k=>has(s,k);
 switch(s.current){
  case 'post':return did('make.1')?['No rush order','Luc gave your Friday slot to another label. The Italian factory can make more hoodies next month. You have twelve until then.']:did('make.3')?['The regulars still remember','Some regulars couldn’t afford your new shirts. Now they and the fashion desk want the same twelve hoodies.']:['A box for Friday','Luc can set up the press again on Friday. Which orders should he fill first?'];
  case 'paris':
   if(s.resources.$>=5&&s.resources.cr<5)return ['An empty front row','Maya asks, “If we spend $5,000 on the show, who’s going to fill the room? Our local crowd is still small.”'];
   if(f.rafi_partner)return ['Two names on the ticket','Rafi wants both your names in the programme. Can you afford to show the tour collection in Paris?'];break;
  case 'local-capacity':
   if(s.resources.cr<=4)return ['A quiet month','Maya wants room to grow. Luc needs enough orders to pay his printers. How much work can you promise him?'];
   return f.rafi_partner?['One press, three promises','Maya wants to fill the order. Rafi needs tour shirts. Luc can print only 300 pieces. Whose work stays here?']:['A thousand orders','Maya wants to ship all thousand. Luc wants to keep his printers working. Can you do both?'];
  case 'collab':if(f.exclusive_distribution&&s.resources.$<1)return ['An exclusive contract','You can’t cover the distributor’s fee. How will you keep your label visible after you turn Vauclair down?'];
   if(f.exclusive_distribution)return ['A call before you sign','The distributor controls sales. Will a single season pay enough to cover the fee for an exception?'];
   if(f.rafi_partner)return ['Rafi wants a seat','“You can offer them a season. You can’t give them my half of the tour line forever.” What can you sign?'];
   if(f.shared_credit)return ['Two signatures','Maya agreed to one season only. Is it worth working with Vauclair if your name comes off the label next season?'];
   if(!f.collective_credit&&s.resources.cr<8)return ['One season or more?','Vauclair doubts your customers will come back every season. Will you risk the one-season offer by asking for more?'];break;
  case 'outside-deal':if(did('off-calendar.1'))return ['A bigger showroom','You rented a showroom together last year. Should you pay for more space or use the money for your own label?'];if(f.local_invest)return ['A second pair of hands','Luc’s apprentice can now fill a repeat order. Where will the next one come from?'];break;
  case 'bomber':if(did('make.3'))return ['Another price rise','Your regulars remember the price of your shirts. Who gets the extra money if demand for the jacket soars?'];break;
  case 'partner-terms':if(f.rafi_partner)return ['Rafi’s half','Rafi co-owns the tour designs. Would you leave them out of a deal or ask to buy his share?'];break;
  case 'stake':
   if(f.rafi_partner&&f.rights_ringfenced)return ['Keep the tour line separate','Rafi kept his half of the tour designs. You can sell a stake in the label without selling his work.'];
   if(f.rights_ringfenced)return ['An exception in writing','You kept the shared designs out of the sale. How much of the business would you sell?'];break;
  case 'forward':if(f.sold)return ['A promise you can keep','The new board controls hiring. Can you pay for training or do you need the commission?'];if(f.advance&&s.finance.advanceDue)return ['A deadline set by the distributor','The distributor has first claim on future sales and wants a release date. How much time can you set aside for someone else?'];if(f.self_funded)return ['Working from sales','You turned down the investors. Can you help Lina while you fund your next collection?'];break;
  case 'access-rope':if(f.showroom_gatekeeping)return ['No space in the showroom','You gave priority to labels that brought buyers. Lina has no buyers yet. What can you offer her now?'];break;
 }
 return null;
}


const last={
 'access-rope.1':['doors','A buyer calls back','Lina shows a visitor the jacket she made.','Camille calls after the fitting. “Does Lina make anything else in that cut?” You give her Lina’s number.'],
 'access-rope.2':['doors','A place to show her collection','Designers pin sketches to the wall above a shared cutting table.','You help Lina rent a space for a group show. By Friday, more designers have applied than the room can fit. She asks you, “How do we decide who gets to show their work?”'],
 'access-rope.3':['doors','A show across town','Lina leaves with her portfolio as you return to a commission.','You finish the drawings for your paying client. A month later, you spot Lina’s jacket in a photo from a local show. She found another way to get her work seen.'],
 'reverse-rope.1':['portrait','The illustrator’s name on every shirt','You and the artist check a new tag beside the screen press.','The illustrator checks the spelling of their name on the first tag. A shop owner sees the credit and calls the illustrator to commission a new drawing.'],
 'reverse-rope.2':['portrait','A fee without a credit','An agreement changes hands across a desk beside the disputed portrait.','You pay the illustrator on Friday. On Saturday a customer asks who drew the face on the shirt. The shop assistant turns the tag over twice. The illustrator’s name is nowhere on it.'],
 'reverse-rope.3':['portrait','The illustrator goes public','The illustrator watches people photograph the display of printed shirts.','The illustrator posts a photo of the original sketch beside your shirt. A shop that stocks the shirt calls you. “Who did you hire to draw this?”'],
 'h-final-rope.1':['poppy','A credit on the campaign','The illustrator checks the poppy artwork beside the stopped press.','You delay the launch by a weekend to add the illustrator’s name to the posters. A week later, a Vauclair client calls to ask if the illustrator takes commissions.'],
 'h-final-rope.2':['poppy','Who gets credit in the archive?','The executive passes a settlement envelope across the desk.','The fee comes through. When a student asks who drew the poppy, the archivist finds only Vauclair’s name. The illustrator has no public credit to show the next client.'],
 'h-final-rope.3':['poppy','The disputed poppy','An artist holds the poppy sketch up to a full-size campaign poster.','At the preview, a guest holds the sketch beside your poster. The illustrator sends both pictures to the press. Vauclair has paid no fee and printed no credit.']
};
export function coda(s,mode){
 const id=s.history.at(-1).choice,[group,title,alt,line]=last[id];
 const access=group==='doors';
 const first=access?0:2;
 const then=access?'You and Maya printed forty shirts in a basement. You needed someone to introduce you to buyers.':
  s.role==='house'?'Two designers in a basement saw their print on Vauclair’s runway. Neither had been asked.':
  has(s,'copy.1')?'You posted your shirt beside a photo from Vauclair’s runway. People shared the comparison across the forums.':
  has(s,'copy.2')?'You had a lawyer write to Vauclair about your print. The house denied copying it.':
  'When Vauclair used your print, you answered with a new shirt. It sold out by Sunday.';
 const after=access?followUp(s,id):has(s,'forward.3')?({
  'reverse-rope.1':'Lina pins the new tag above the drawing table.',
  'reverse-rope.2':'Lina asks, “How will the next client find the illustrator?”',
  'reverse-rope.3':'Lina brings you her own prints. “Can we check the credits on mine?”'
 })[id]:'';
 const caption=access?'You and Maya print the first shirts in the basement.':'The basement print beside a photograph of the same design on Vauclair’s runway.';
 const opening=mode?'':'<img class="then-print" src="'+OPENING_ART[first]+'" alt="'+caption+'">';
 const closing=picture(group,Number(id.split('.')[1])-1,alt,mode);
 const frame=(year,img,copy)=>'<figure>'+img+'<figcaption><b>'+year+'</b> '+copy+'</figcaption></figure>';
 return '<section class="coda decade-pair"><h2>'+title+'</h2>'+frame(2010,opening,then)+frame(2020,closing,(s.flags.cd?line.replace('You pay the illustrator','Vauclair pays the illustrator'):line)+(after?' '+after:''))+'</section>';
}
export function people(s){
 const f=s.flags,r=s.resources,did=k=>has(s,k);
 if(s.role==='house')return {
 'Established clients':(r.ex>=6?'Private clients still book fittings.':'Some private clients have moved on.')+(f.shared_outlet_identity?' Two retailers question why the same logo appears on discount clothes.':f.segmented_outlets?' The outlets now sell under a different name.':' Vauclair retired the discount line.'),
 'New customers':(did('h-collab.2')?'The partner’s buyers return for each joint collection. ':did('h-collab.1')?'Some pop-up buyers now follow the other label elsewhere. ':'')+(r.co>=6?'Young buyers bring friends to the flagship.':'Young buyers still spend more time elsewhere.')+(f.open_criteria?' Street designers hold a committee seat.':f.separate_showcase?' The separate show has a following of its own.':' The committee still controls admission.'),
 'Workshop':(did('h-sweatshirt.3')?'The apprentices can handle the hardest cuts.':did('h-collab.2')&&did('h-sweatshirt.1')?'Two lines still compete for the same machines.':'The senior cutters still handle the difficult pieces.')+(f.atelier_veto?' They can stop a design.':f.joint_council?' They share approval with the director.':f.director_mandate?' They train for the director’s new cuts.':did('h-hire.2')?' One of their own now leads menswear.':'')
 };
 const result={
 'Maya':f.maya_departed?'Maya left after the dispute over credit.':f.shared_credit?(f.partner_consent?'Maya sold her rights and kept credit.':'Maya shares the credit and a vote on the work.') :f.collective_credit?(f.partner_consent?'The crew sold its rights and kept credit for the designs.':'The crew shares ownership of the designs.'):f.crew_credit?'The first magazine article named the whole crew.':'Maya was there for the first forty shirts.',
 'Luc':did('make.1')?'Luc gave the regular slot to another label when you moved production to Italy.':f.local_invest?'The apprentice now runs a second shift with Luc.':f.split_production?'Luc handles signature pieces. A second supplier takes the overflow.':'Orders have to fit around the capacity of Luc’s press.',
 'Regulars':(r.cr>=6?'The old crowd still follows your work.':'Fewer of the original crowd keep up with your work.')+(did('bomber.1')&&did('make.3')?' Two price rises put the line beyond some of them.':did('bomber.1')||did('make.3')?' Some stopped buying after the price rise.':did('bomber.2')?' Some missed out and faced resale prices.':'')
 };
 if(f.rafi_partner||f.rafi_fee)result.Rafi=f.rafi_fee?'Rafi was paid up front and shares sales.':f.partner_consent?'Rafi sold his share of the designs and retained credit.':'Rafi still owns his half of the tour designs.';
 if(f.exclusive_distribution||f.advance)result.Distributor=[f.exclusive_distribution?(f.distributor_exception?'One exception was granted. Other sales still go through the distributor.':'The distributor still controls where the line sells.'):'',s.finance.advanceDue?'The distributor sets release dates and can still collect '+money(s.finance.advanceDue)+' from future sales.':f.advance?'The advance has been repaid.':''].filter(Boolean).join(' ');
 return result;
}
export function relationships(s){
 return '<details class="relationships"><summary>'+(s.role==='house'?'Clients, new buyers and the workshop':'Who stayed with you?')+'</summary>'+Object.entries(people(s)).map(([k,v])=>'<p><strong>'+k+'</strong> · '+esc(v)+'</p>').join('')+'</details>';
}
export function rewind(original,index){
 if(!original.finished||!Number.isInteger(index)||index<0||index>=original.history.length)throw Error('Choose a decision from a completed story.');
 const s=OTS.init(story,original.role,original.name);
 for(const h of original.history.slice(0,index))OTS.choose(story,s,h.choice);
 return s;
}
// Describe the financing decision without changing the career classification.
export function closingStory(s,ending){
 if(s.role!=='street')return ending.epilogue;
 // When the player made an ownership decision, let it finish the scene.
 const investment=s.history.find(h=>h.scene==='stake');
 const lead=investment&&ending.title==='Luxury streetwear, on your terms'
  ? 'You fold the magazine open to your shirt. Across the street, a regular is wearing it.'
  : ending.epilogue;
 const lines=[lead];
 if(s.flags.self_funded)lines.push('You turned down the investors. Sales fund the next collection.');
 else if(has(s,'stake.2')||has(s,'stake.3')){
  const deal=has(s,'stake.2')?'An investor owns a minority share.':'Music and tech investors own a share.';
  lines.push(deal+((s.flags.rights_preserved||s.flags.rights_ringfenced)?' You approve your own designs. Your partners still vote on shared work.':' You still approve designs.'));
 }
 const {supplierDue,advanceDue}=s.finance;
 if(supplierDue)lines.push('On Monday a supplier calls. “When can you pay the last '+money(supplierDue)+'?”');
 if(advanceDue)lines.push('The distributor gets the next '+money(advanceDue)+' from sales.');
 return lines.join(' ');
}
export function compare(before,after,index){
 const details=s=>({'Ending':OTS.ending(story,s).title,'First decision replayed':recordedAction(s,s.history[index]),...(s.role==='street'?{'Label ownership':labelOwnership(s),'Creative control':creativeRole(s),'Design rights':designRights(s),'Label budget':money(s.resources.$),'Unpaid supplier bills':money(s.finance.supplierDue),'Distributor advance outstanding':money(s.finance.advanceDue),'Street recognition':s.resources.cr,'Fashion recognition':s.resources.cm,'Creative freedom':s.resources.au}:{'Who decides':arrangementFor(s,true),'Cultural relevance':s.resources.co,'Exclusivity':s.resources.ex}),...people(s),'Last decision':recordedAction(s,s.history.at(-1))});
 const a=details(before),b=details(after);
 const showFinance=before.role==='street'&&[before,after].some(s=>s.finance.supplierDue||s.finance.advanceDue);
 const diff=[...new Set([...Object.keys(a),...Object.keys(b)])].filter(k=>{
  if(k==='Last decision'&&index===before.history.length-1&&index===after.history.length-1)return false;
  if(before.role==='street'&&a['Label ownership']!==b['Label ownership']&&(k==='Creative control'||k==='Design rights'))return true;
  if(showFinance&&(k==='Label budget'||(['Unpaid supplier bills','Distributor advance outstanding'].includes(k)&&(a[k]!==money(0)||b[k]!==money(0)))))return true;
  return a[k]!==b[k]||k==='Ending'||k==='First decision replayed';
 });
 const changed=after.history.filter(h=>!before.history.some(old=>old.choice===h.choice&&!!old.transition===!!h.transition)),omitted=before.history.filter(h=>!after.history.some(x=>x.scene===h.scene));
 const events=changed.filter(h=>h.transition).length,decisions=changed.length-events;
 const counts=[decisions+' different or new decision'+(decisions===1?'':'s'),events?events+' automatic event'+(events===1?'':'s'):'',omitted.length+' scene'+(omitted.length===1?'':'s')+' left out of this run'].filter(Boolean).join(' · ');
 const entry=(s,h)=>h?(h.transition?'Automatic event · ':'')+recordedAction(s,h):'Skipped';
 const row=(k,v)=>'<div><strong>'+esc(k)+'</strong><p>'+esc(v??'No agreement')+'</p></div>';
 return '<section class="comparison"><div class="eyebrow">Your two runs · '+story.scenes[before.history[index].scene].year+'</div><h2>What changed?</h2><p>'+counts+'</p>'+diff.map(k=>'<section><h3>'+k+'</h3><div class="compare-row">'+row('Original',a[k])+row('Replay',b[k])+'</div></section>').join('')+'<details><summary>Compare the routes</summary>'+[...changed,...omitted].map(h=>{const old=before.history.find(x=>x.scene===h.scene),now=after.history.find(x=>x.scene===h.scene);return '<h3>'+esc(story.scenes[h.scene].title)+'</h3><div class="compare-row">'+row('Original',entry(before,old))+row('Replay',entry(after,now))+'</div>'}).join('')+'</details></section>';
}


// Reflect on the two independent histories without implying that one caused the other.
export function discussionQuestion(street,a,b){
 const x=a.choice,y=b.choice;
 switch(b.scene){
  case 'h-outlets':{
   const start={'copy.1':'The studio took the dispute public.','copy.2':'The studio paid for a lawyer.','copy.3':'The studio put a new shirt on sale.'}[x];
   const question={'h-outlets.1':'Why might twenty new outlets matter more to the board than the designer’s claim?','h-outlets.2':'Vauclair protected its own name by closing outlets. What protection could the studio afford?','h-outlets.3':'What did each side risk by carrying on with business as usual?'}[y];
   return start+' '+(y==='h-outlets.3'&&x!=='copy.3'?'While Vauclair kept its outlet business running, who bore the cost of the dispute?':question);
  }
  case 'h-paris':{
   if(a.transition&&x==='paris.3')return 'The label couldn’t afford a trip to Paris. Who gets left out when showing a collection costs thousands of dollars?';
   const route={'paris.1':'The label paid for a runway show.','paris.2':'The label went straight to buyers in a showroom.','paris.3':'The label sold online from home.'}[x];
   return route+' '+({'h-paris.1':'How much power did Vauclair have when it lobbied to keep the calendar closed?','h-paris.2':'What would an official place on the calendar add to that choice?','h-paris.3':'Who could afford to wait for the committee’s review?'}[y]);
  }
  case 'h-collab':{
   const declined=y==='h-collab.3',permanent=y==='h-collab.2';
   if(a.scene==='outside-deal'){
    if(x==='outside-deal.1'&&declined)return 'Vauclair walked away. The independent labels shared a showroom. Who needed whom more?';
    const route={'outside-deal.1':'The labels shared a showroom.','outside-deal.2':'The designer found paid work with another brand.','outside-deal.3':'The designer kept selling small collections.'}[x];
    return route+' '+(declined?'What did each side give up by going its own way?':permanent?'What would the designer gain or lose by joining Vauclair’s main collection?':'Would a season in the pop-ups have been worth changing course?');
   }
   if(a.transition&&x==='collab.3')return 'The distributor’s fee put the deal out of reach. What could Vauclair have offered to make it possible?';
   if(x==='collab.3')return declined?'Both sides walked away. Were they protecting the same thing?':permanent?'The designer walked away. How much independence was a permanent place on the main line worth?':'The designer walked away. What would have made one season worth the trouble?';
   if(declined)return ({'collab.1':'The designer accepted one season in one story. Why did Vauclair let a rival have it in the other?','collab.2':'The designer wanted a permanent place. What did the chair risk by walking away?','collab.4':'The designer paid to clear a contract hurdle. How much should a label spend before a house commits?'})[x];
   if(x==='collab.2')return !street.flags.collab?(permanent?'Why might a permanent deal look attractive from the chair’s office yet fall through for this designer?':'The designer wanted a permanent place. What made the chair stop at one season?'):(permanent?'Both sides chose a permanent line. Whose approval would matter at the next fitting?':'Why did the designer want both names to stay on the tag longer than the chair did?');
   if(x==='collab.4')return 'The designer paid for a distribution exception. Who should carry that cost in a '+(permanent?'longer partnership?':'one-season deal?');
   return permanent?'Would a permanent place have been worth giving Vauclair more influence over the label?':'Both sides chose one season. Who kept the customers after the pop-ups closed?';
  }
  case 'h-bomber':{
   const house=y==='h-bomber.1'?'Vauclair reserved its jacket for private fittings.':'Vauclair priced its jacket for younger buyers.';
   return house+' '+({'bomber.1':'Whose customers did the designer risk losing by raising the price?','bomber.2':'When the limited run sold out, who set the price that fans actually paid?','bomber.3':'Who could still buy the street label’s jacket at its original price?'}[x]);
  }
  case 'h-hire':{
   const chair={'h-hire.1':'The chair chose a streetwear designer.','h-hire.2':'The chair promoted a workshop veteran.','h-hire.3':'The chair recruited a couture designer.'}[y];
   if(a.scene==='offer'){
    if(x==='offer.1')return y==='h-hire.1'?'Both sides chose the appointment. Which decisions did each expect the designer to control?':chair+' What did the streetwear designer bring to the same job in the other story?';
    if(street.flags.rights_preserved)return chair+' Could the designer have taken the job while keeping the promises made to partners?';
    return chair+' What was the designer free to do by turning down the job?';
   }
   if(a.transition&&street.flags.paused_label)return chair+' With the label on hold, how could the designer’s paid work influence a future shortlist?';
   const path={'quiet-season.1':'take paid work to cover rent','quiet-season.2':'spend money on another season of samples','quiet-season.3':'bring local makers back into the studio','no-offer.1':'sell through independent shops','no-offer.2':'take paid work and scale back the label','no-offer.3':'risk savings on another collection'}[x];
   return chair+' How might the designer’s decision to '+path+' affect the next shortlist?';
  }
  case 'h-workshop':
  case 'h-stake':{
   const chair={'h-workshop.1':'Both teams got a vote.','h-workshop.2':'The workshop got final approval.','h-workshop.3':'The director got final approval.','h-stake.1':'Vauclair bought control.','h-stake.2':'Vauclair left the founders in control.','h-stake.3':'Vauclair passed on the investment.'}[y];
   if(a.scene==='heritage'){
    const design=x==='heritage.1'?'keep the signature cut':'change the signature cut';
    return chair+(b.scene==='h-workshop'?' Who could challenge the designer’s decision to '+design+' under those rules?':' How much power would a stake in a label give the chair compared with the director’s freedom to '+design+'?');
   }
   if(x==='stake.4'&&y==='h-stake.3')return 'Neither side chose a deal. Who could better afford to wait another season?';
   if(x==='stake.1'&&y==='h-stake.1')return 'Both sides accepted a takeover. Who would have the last word on the next collection?';
   return chair+' '+({'stake.1':'After selling 51%, which decisions could the designer still protect?','stake.2':'How much influence could a minority investor have without approving designs?','stake.3':'The designer brought in music and tech investors. Who could say no to a change of direction in each studio?','stake.4':'The designer kept the whole label. Who had more freedom to take a creative risk?'})[x];
  }
  case 'h-final-rope':
   if(a.scene==='reverse-rope'){
    if(x.split('.')[1]===y.split('.')[1])return ({'reverse-rope.1':'Both sides paid and credited the artist. Which could better absorb the delay?','reverse-rope.2':'Both settlements stayed private. Whose name will the next designer find in the archive?','reverse-rope.3':'Both went ahead despite the claim. Who had more to lose when the pictures circulated?'})[x];
    return y==='h-final-rope.1'||x==='reverse-rope.1'?'Only one side put the artist’s name on the work. What made the delay worth it there?':'One side paid privately and one went ahead without settling. What did the artist gain in each case?';
   }
   const response={'h-final-rope.1':'Vauclair delayed the launch to credit and pay the artist.','h-final-rope.2':'Vauclair paid the artist privately.','h-final-rope.3':'Vauclair went ahead without a settlement.'}[y];
   return response+' '+({'access-rope.1':'You introduced a new designer to someone in the industry. Which decision made it easier for a newcomer to get paid work?','access-rope.2':'The designer helped pay for a group show. Who covered the cost of helping new artists in each story?','access-rope.3':'The designer chose a paying client. Who paid a price for meeting a deadline in each story?'})[x];

 }
}


export function bothSides(s,other){
 if(!other?.finished||s.role===other.role)return '';
 const street=s.role==='street'?s:other,house=s.role==='house'?s:other;
 const pairs=[
  ['The 2010 graphic',['copy'],['h-outlets']],
  ['Paris',['paris'],['h-paris']],
  ['The collection',['collab','outside-deal'],['h-collab']],
  ['The bomber',['bomber'],['h-bomber']],
  ['The appointment',['offer','quiet-season','no-offer'],['h-hire']],
  ['Who can say no?',['heritage','stake'],['h-workshop','h-stake']],
  ['The next designer',['reverse-rope','access-rope'],['h-final-rope']]
 ];
 const item=(state,h)=>'<div><strong>'+esc(state.name)+' · '+h.year+(h.transition?' · Story event':'')+'</strong><p>'+esc(recordedAction(state,h))+'</p><small>'+turnText(state,h)+'</small></div>';
 const rows=pairs.map(([title,left,right])=>{
  const a=street.history.find(h=>left.includes(h.scene)),b=house.history.find(h=>right.includes(h.scene));
  if(!a||!b)return '';
  return '<h3>'+title+'</h3><div class="compare-row">'+item(street,a)+item(house,b)+'</div><p>'+esc(discussionQuestion(street,a,b))+'</p>';
 }).join('');
 return '<details class="comparison"><summary>Compare both sides of the table</summary><p>Two versions of the same decade. You made each decision independently.</p>'+rows+'</details>';
}
function followUp(s,id){
 const f=s.flags;
 if(id==='access-rope.1'){
  if(f.local_invest)return 'Luc’s apprentice helps Lina finish the next sample.';
  if(f.rafi_partner)return 'Rafi asks to try on her jacket for his next tour.';
  if(f.maya_departed)return 'You almost call Maya for help. Since she left the label, you’ve had to find other contacts.';
  if(has(s,'paris.1'))return 'You remember getting a runway slot in Paris because another label dropped out.';
 }
 if(id==='access-rope.2'){
  if(f.rotating_jury)return 'You suggest asking the jury from your showroom to review the applications.';
  if(f.showroom_lottery)return 'You explain how you chose labels for your showroom by drawing names at random.';
  if(f.showroom_gatekeeping)return 'You used to give showroom space to labels that already had buyers. She wants to give newcomers a chance.';
  if(f.local_invest)return 'Luc’s apprentice offers to help the designers get ready for the show.';
 }
 if(id==='access-rope.3'&&f.maya_departed)return 'Maya shares the photo of the jacket with her followers.';
 if(id==='access-rope.3'&&has(s,'forward.1'))return 'The other designer you mentored organized the show.';
 if(f.shared_showroom)return 'You remember how many designers had to wait for a place in your own showroom.';
 return '';
}
export function streetAfter(s,h){
 if(s.role!=='street')return '';
 const f=s.flags, did=k=>has(s,k);
 let line='';
 if(h.scene==='post'){
  if(did('make.1'))line=h.choice==='post.3'?'The Italian factory can make the extras next month. This week’s customers go on a waiting list.':'Luc’s press is booked through the weekend. Nobody can replace the twelve hoodies overnight.';
  else if(did('make.3')&&h.choice==='post.1')line='A regular who skipped the last tee forwards the link to a collector. The order goes to a new address.';
  else if(h.choice==='post.3')line='Luc keeps the Friday slot open. You can pack the second batch before the weekend.';
 }
 if(h.scene==='name'&&f.rafi_partner)line='Rafi asks to see the tour artwork before the new labels go to print. His name stays beside yours on the contract.';
 if(h.scene==='forward'&&f.advance&&s.finance.advanceDue)line='The distributor moves the next release up a week. The samples have to be ready tonight.';
 if(h.scene==='story'&&f.advance&&s.finance.advanceDue)line='Your distributor wants a release the same week you have fittings at Vauclair.';
 if(h.scene==='bomber'&&h.choice==='bomber.1'&&did('make.3'))line='This is the second increase. The group that bought your first shirts starts a thread about where else to shop.';
 return line?'<p class="echo">'+esc(line)+'</p>':'';
}

