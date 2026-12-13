import {story} from './content.js';
import {OTS} from './engine.js';
import {money} from './street-finance.js';
import {positions,team,head} from './directors.js';

const years=['2010–2013','2014–2016','2017–2020'];
const alt=[
 'A designer lifts a screen from a freshly printed tee.',
 'Two generations pass the doors of the Vauclair boutique.',
 'A designer holds a finished work jacket up to the studio light.',
 'Nora sets out place cards before a Paris runway show.',
 'Friends take a photograph together outside a streetwear event.',
 'A finished coat on a dress form in the quiet Vauclair workshop.'
];
export function plate(n,label=alt[n],reaction=false){
 const src=reaction?'./assets/react70.webp':'./assets/reviews70.webp';
 return '<div class="plate" role="img" aria-label="'+label+'" style="--pos-x:'+(-100*(n%2))+'%;--pos-y:'+(-100*Math.floor(n/2))+'%"><img src="'+src+'" alt="" aria-hidden="true"></div>';
}
export function period(s){
 const h=s.history.at(-1);
 if(!h)return -1;
 if(s.finished)return 2;
 if(h.year<=2013&&s.year>2013)return 0;
 if(h.year<=2016&&s.year>2016)return 1;
 return -1;
}
export function completed(s){
 return years.filter((_,i)=>i===2?s.finished:s.year>[2013,2016][i]);
}
// Reconstruct the period at its actual closing decision. Later events must not rewrite it.
export function pastReview(s,index){
 const at=OTS.init(story,s.role,s.name);
 for(const h of s.history){
  OTS.choose(story,at,h.choice);
  if(period(at)===index)return review(at,true,true);
 }
 return '';
}
export function reviewCopy(s){
 const index=period(s),f=s.flags,pick=id=>s.history.some(h=>h.choice===id);
 const take=(id,...options)=>options[Number(s.history.find(h=>h.scene===id)?.choice.split('.')[1])-1];
 if(s.role==='house'){
  if(index===0)return [
   f.archive_dialogue?'Skaters open Vauclair exhibition':pick('h-outlets.2')?'Vauclair closes its outlets':f.segmented_outlets?'New name for Vauclair outlets':'One logo, two price tags',
   pick('h-outlets.2')?'You closed the outlets. Private clients came back for fittings, and Colette could concentrate on the main collection.':f.segmented_outlets?'Giving the outlets a different name helped boutique clients tell the two lines apart. Colette can commit her team to the main collection.':'You kept one name for both lines. Every boutique buyer now knows where to find a cheaper bag with the same initials.',
   take('h-generation-gap','Your film about craftsmanship filled the appointment book with familiar names. Nora still needs a way to reach their children.','The rapper’s fans shared the campaign. Nora needs to find out how many will buy the clothes.','Nora collected names at the pop-ups. Now she can track who returns.'),
   'Paris is debating who deserves a runway slot. Should the people setting the trends get to show alongside you?'];
  if(index===1){
   const [n,a,c]=positions(s);
   return [f.open_criteria?'Street designers win a vote':f.separate_showcase?'Independent labels plan their own fashion week':'Paris keeps its committee closed',
    take('h-sweatshirt','You put hoodies in the boutiques. Younger shoppers came in, but some longtime clients questioned the change.','You set aside handbag and perfume profits. Nora can afford a slow launch.','Your new machines and apprentices give Colette room for another collection.'),
    take('h-committee','Independent labels now help choose who shows in Paris. They can introduce you to designers your recruiters miss.','Your separate show protects your slot. As its designers plan their own fashion week, a partnership could keep buyers close.','You kept the committee closed. Buyers began finding designers outside the official shows.'),
    'Tomorrow the board meets. '+(n.yes?'Nora sees demand. ':'Nora doubts enough buyers will come. ')+(a.yes?'André trusts the house’s reputation. ':'André fears losing exclusivity. ')+(c.yes?'Colette can take on the work.':'Colette’s workshop is full.')];
  }
  return ['How you led Vauclair',...assessments(s).map(item=>item.line)];
 }
 if(index===0)return [pick('shelf.2')?'Pop-up draws a crowd':pick('shelf.1')?'Small batches sell out online':'Department store stocks the label',
  take('night','Your club nights put the shirts on a dance floor every week.','Rafi’s fans took the tour shirts home. '+(f.rafi_partner?'You and Rafi now share rights to the next collection.':'The fee left you in control of the designs.'),'Working with Ines brought people from the tattoo studio to the label.')+' '+take('shelf','You sold small runs directly online.','The crowd at your pop-up caught a retailer’s eye.','The store put you in casualwear, one floor away from the buyers you wanted.'),
  take('post','The last twelve hoodies went to customers. The fashion desk still hasn’t seen a sample.','A critic wants to see the next collection. The samples cost you twelve possible sales.','You paid for more hoodies so you could serve customers and send samples to the press.'),
  'You have '+money(s.resources.$)+'. '+(s.resources.$>=5?'A runway slot costs $5,000. A showroom costs $2,000. How much will you risk in Paris?':s.resources.$>=2?'The runway costs $5,000. You can still meet buyers in a $2,000 showroom or sell from home.':'Even the $2,000 showroom is out of reach. You’ll sell from home during Fashion Week.')];
 if(index===1)return [f.credible_runway?'Paris show brings in orders':pick('paris.2')?'Three boutiques place orders':f.maya_departed?'Maya leaves the label':'Who takes you seriously?',
  pick('paris.1')?(f.credible_runway?'Your following helped the Paris show turn into orders. The $3,000 in orders covered part of the $5,000 show.':'The Paris show cost $5,000. A bad review reached your original crowd, and no orders followed.'):pick('paris.2')?'Three boutiques ordered at the Paris showroom. Their $2,000 payment covered the showroom booking and travel.':'You stayed home and sold online. You kept your regulars close, but missed the Paris buyers.',
  f.maya_departed?'You bought Maya’s rights to the designs. She left the label.':f.shared_credit?'Maya stayed because you agreed to choose designs together. That promise matters if another company makes an offer.':f.collective_credit?'The crew now shares the design rights. You’ll need their agreement to include that work in a deal.':pick('italian-terms.2')?'The distributor funded production. It can now charge for permission to sell through another company.':take('name','Your picture ran beside the clothes. Editors now know whom to call.','An editor at your exhibition asked to see the collection.','You kept the crew’s signature on the collection even when editors asked for one name.'),
  s.current==='collab'?'Your work reached fashion buyers without losing its street following. Vauclair wants six pieces. What rights would you share?':s.resources.cr<7?'Vauclair wanted a label with a larger street following. You’ll have to finance the next collection without its deal.':'You have a street following. Vauclair still wants more evidence from the fashion industry before offering a deal.'];
 return ['Who controls the work?',
  f.cd?'You took the Vauclair job. '+(pick('heritage.1')?'The house kept its familiar cut.':s.history.find(h=>h.scene==='heritage').effects.au>0?'The cutters agreed to try your looser shoulder.':'The workshop kept its original shoulder despite your request.'):
  f.sold?'You sold 51% of the label. The buyer now controls the business.':f.paused_label?'You paused regular production. Commissions kept the studio going.':
  pick('stake.2')||pick('stake.3')?'You kept design approval. Your earlier promises to collaborators still apply.':pick('stake.4')?'You turned down investment. Future collections depend on sales.':f.rights_preserved?'Your partners kept their vote over the shared designs. You couldn’t sell control of the label.':pick('collab.1')||pick('collab.4')?'You shared a collection with Vauclair. The house could decide whether it would run again.':pick('collab.2')&&f.collab?'You won a continuing place for both names on the main collection.':'You kept the label in your hands. There was no sale to finance the next collection.',
  f.commissioning_authority?take('reverse-rope','When the illustrator challenged you, you delayed the launch to pay them and print their name.','You paid for the drawing privately. Only the label’s name went on the shirts.','You launched without a settlement. Your audience saw the drawing beside the finished print.'):take('access-rope','You introduced the designer to Camille. She’ll decide whether to order after seeing the samples.','You split the rent so a new designer could show her first collection.','You finished a paying job. The designer who asked for an introduction went home without one.'),
  'The label closes the decade with '+money(s.resources.$)+' available.'+(s.finance.advanceDue?' Future sales must repay the distributor '+money(s.finance.advanceDue)+'.':'')+(s.finance.supplierDue?' Your suppliers are still owed '+money(s.finance.supplierDue)+'.':'')];
}
// Keep the decision behind each judgement with its line so replays can check attribution.
export function assessments(s){
 const choices=new Set(s.history.map(h=>h.choice));
 const young=s.resources.co>=6,rare=s.resources.ex>=6;
 function recall(options){
  const [choice,line]=options.find(([key])=>choices.has(key));
  return {choice,line};
 }
 const nora=recall([
  ['h-collab.2',young?'You made the partnership permanent. The label’s customers came back with friends.':'You kept the partnership going. I wish we’d reached more young buyers beyond that label.'],
  ['h-story.2',young?'You reached young buyers, then offered them a way into the business through scholarships.':'The scholarships opened our doors to students. I still need a reason for young shoppers to visit.'],
  ['h-drops.1',young?'Your surprise releases gave young shoppers a reason to visit between shows.':'The surprise releases sold well. We still haven’t won enough young buyers.'],
  ['h-collab.1',young?'Some pop-up shoppers followed the other label. You still built a young audience of our own.':'You ended the partnership after one season. Some shoppers left with the label.'],
  ['h-collab.3',young?'You let a rival sign the label. I doubted you, but young buyers found us anyway.':'You passed on the partnership. I watched a rival win the young buyers we wanted.']
 ]);
 const andre=recall([
  ['h-outlet-pressure.2',rare?'I fought you on keeping our initials in outlets. You kept the boutiques desirable anyway.':'You kept our initials on outlet bags. Clients still ask why they should pay full price.'],
  ['h-bomber.2',rare?'I worried about the cheaper bomber. You proved we could sell more and still feel exclusive.':'You made the bomber affordable. Try promising a client she’ll be the only one wearing it.'],
  [(!rare||choices.has('h-outlets.3'))&&'h-bomber.1',rare?'You reserved the bomber for private fittings. That’s the attention our best clients remember.':'You reserved the $30,000 bomber for private fittings. One rare piece couldn’t protect the whole house.'],
  ['h-outlets.2',rare?'Closing the outlets took nerve. It gave me a reason to invite private clients back.':'Closing the outlets brought clients back. We didn’t give them enough reasons to stay.'],
  ['h-outlet-pressure.1',rare?'Giving the outlets their own name protected what our clients pay for.':'You separated the outlet brand. That alone couldn’t keep Vauclair exclusive.']
 ]);
 const colette=recall([
  ['h-workshop.1',choices.has('h-codes.1')?'You promised us a voice on signature cuts. Giving us an equal vote kept that promise.':'You made the director and the cutters decide together. I’d work for you again.'],
  ['h-workshop.2','You trusted us to reject a design. That matters most when a deadline is close.'],
  ['h-workshop.3','You paid for our training. I wish you’d trusted us with a vote on the clothes too.'],
  ['h-final-rope.3',choices.has('h-street-look.1')?'First the hoodie, then the illustrator’s sketch. I wanted you to stand up for the makers.':'You ran the poster over the artist’s objection. My cutters wonder whose work you’ll defend.'],
  ['h-final-rope.2','You paid the illustrator privately. I wanted my apprentices to see the artist’s name in print.'],
  ['h-hire.2','Promoting one of our own showed every apprentice where a lifetime at the cutting table could lead.'],
  ['h-final-rope.1','You delayed a launch to credit the illustrator. That told my team you value the people behind the work.']
 ]);
 // Give the last event that crossed a goal priority over a retrospective guess.
 const last=s.history.at(-1);
 const crossed=(k)=>(s.resources[k]>=6)!==(s.resources[k]-last.change[k]>=6);
 if(crossed('ex')){
  andre.choice=last.choice;andre.line='Our private clients went to the rival preview when we delayed. We lost their bookings.';
 }
 if(crossed('co')&&!crossed('ex')){
  nora.choice=last.choice;
  nora.line=young?'The makers we worked with shared the corrected poster. That brought young buyers back.':
   choices.has('h-monogram.1')?'We defended our initials and ignored the artist’s claim. The skaters called us out and buyers walked.':
   choices.has('h-street-look.1')?'First the hoodie, then the poster. Young buyers saw a pattern and left.':'Young buyers walked away when we ran the poster over the artist’s objection.';
 }
 if(colette.choice===nora.choice||colette.choice===andre.choice){
  colette.choice=choices.has('h-hire.2')?'h-hire.2':'h-hire.3';
  colette.line=choices.has('h-hire.2')?'The apprentices saw one of our own take the top job. They talk about staying now.':'The couture director came to the cutting table to see how we finish a coat. I appreciated that.';
 }
 return [nora,andre,colette];
}
function closingReview(s,copy,text,inJournal){
 const [title,...lines]=copy;
 const art=text?'':plate(5);
 const chair=s.flags.joint_mandate?'You won approval to share control in 2017.':s.flags.renewed_mandate?'You won approval in 2018 to interview the streetwear designer.':s.history.some(h=>h.choice==='h-board-review.2')?'You limited the search to established designers.':'The board refused to interview the streetwear designer.';
 const hire=s.flags.hired?'You hired the streetwear designer.':s.history.some(h=>h.choice==='h-hire.2')?'You promoted the workshop veteran.':'You recruited the couture designer.';
 const voices=lines.map((line,i)=>'<div class="judgement">'+(text?'':head(i))+'<div><b>'+team[i][0]+' · '+team[i][1]+'</b><p>“'+line+'”</p></div></div>').join('');
 return '<section class="'+(inJournal?'archived':'paper')+' period-page close-review'+(art?' with-art':'')+'"><div class="closing-art">'+art+'<p>'+chair+' '+hire+'</p></div><div class="report-copy"><div class="eyebrow">2017–2020 · Board review · 3 of 3</div><h1>'+title+'</h1>'+voices+(inJournal?'':'<button data-continue-review>See your ending →</button>')+'</div></section>';
}
export function crewMemories(s){
 const f=s.flags,did=id=>s.history.some(h=>h.choice===id);
 const rows=[
  ['Maya',f.maya_departed?'Maya left after you paid her for the designs. You kept the rights.':
    f.shared_credit?(f.partner_consent?'I sold my rights to the prints. You kept my name on them.':'You asked me which designs to print. I could finally say no.'):
    f.collective_credit?'I kept the first tag with all our names on it.':
    f.crew_credit?'I still have the article that named the whole crew.':'Remember hanging those first forty shirts up to dry? We ran out of room.'],
  ['Luc',did('make.1')?'When you moved production to Italy, I gave your Friday slot to another label.':
    f.local_invest?'The apprentice you paid to train runs my second shift now.':
    f.split_production?'Other shops took the extra orders. I still got to make the pieces people knew you for.':
    f.limited_capacity?'I had to tell shops they’d get fewer shirts. You kept every order here.':'I remember fitting your orders in between the bigger jobs.']
 ];
 if(did('night.2'))rows.push(['Rafi',f.rafi_fee?'You paid me up front. Every shirt we sold earned me a little more.':
   f.partner_consent?'I sold you my share of the designs. My name stayed on the shirts.':
   f.rafi_partner?'We split the designs fifty-fifty. Even a big buyer had to ask us both.':'We sold the last shirt before I even got onstage.']);
 return rows;
}
function crewReview(s,a,c,text,inJournal){
 const art=text?'':plate(4);
 const notes=crewMemories(s).map(([who,line])=>{
  const left=who==='Maya'&&s.flags.maya_departed;
  return '<div class="judgement"><div><b>'+who+'</b><p>'+(left?line:'“'+line+'”')+'</p></div></div>';
 }).join('');
 return '<section class="'+(inJournal?'archived':'paper')+' period-page close-review crew-review'+(art?' with-art':'')+'"><div class="closing-art">'+art+'<p>'+a+' '+c+'</p></div><div class="report-copy"><div class="eyebrow">2017–2020 · Label review · 3 of 3</div><h1>The people behind the label</h1>'+notes+(inJournal?'':'<button data-continue-review>See your ending →</button>')+'</div></section>';
}
export function review(s,text,inJournal=false){
 const i=period(s),[title,a,b,c]=reviewCopy(s);
 const home=s.role==='house',r=s.resources;
 if(!home&&i===2)return crewReview(s,a,c,text,inJournal);
 if(home&&i===2)return closingReview(s,[title,a,b,c],text,inJournal);
 const assessment=home?(r.co>=6?(r.ex>=6?'You’re reaching younger buyers and keeping the house exclusive.':'You’re reaching younger buyers, but the house feels less exclusive.'):(r.ex>=6?'The house remains exclusive. Younger buyers are still looking elsewhere.':'You’re losing the appeal of exclusivity without securing a younger audience.')):'';
 const line=(label,value)=>'<p><strong>'+label+'</strong> '+value+'</p>';
 const body=home?line('Your decisions',a+' '+b)+line('Where you stand',assessment):'<p>'+a+'</p><p>'+b+'</p>';
 const art=text?'':plate(i*2+(s.role==='house'?1:0));
 return '<section class="'+(inJournal?'archived':'paper')+' period-page'+(art?' with-art':'')+'">'+art+'<div class="report-copy"><div class="eyebrow">'+years[i]+' · '+(s.role==='house'?'Chair’s review':'Label review')+' · '+(i+1)+' of 3</div><h1>'+title+'</h1>'+body+'<aside><b>'+(i===2?'At the close of 2020':home?'Your next decision':'Looking ahead')+'</b>'+c+'</aside>'+(inJournal?'':'<button data-continue-review>'+(s.finished?'See your ending':'Continue to '+s.year)+' →</button>')+'</div></section>';
}

