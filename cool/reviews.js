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
// Both the review and its Journal entry read the completed history.
export function finalDecision(s){
 const id=s.history.at(-1).choice,r=s.resources,f=s.flags;
 const did=id=>s.history.some(h=>h.choice===id);
 if(s.role==='house'){
  const action={
   'h-final-rope.1':did('h-bomber.1')?'You delayed the posters to pay and credit the illustrator. Your private clients went to a rival’s preview.':'You delayed the posters to pay and credit the illustrator. A rival got the preview. Your clients kept their fittings.',
   'h-final-rope.2':'You paid the illustrator privately. The preview fell through, but the posters went up on time.',
   'h-final-rope.3':'Your preview sold out. With no settlement, young buyers shared the illustrator’s sketch beside your poster.'
  }[id];
  const change=s.history.at(-1).change;
  const result=r.co>=6&&r.ex>=6?
    (f.joint_council?'Young buyers returned to a house where the workshop and director now share approval.':
     f.director_mandate?'You gave the director room to experiment and kept both generations buying.':
     f.atelier_veto||(!f.hired&&f.board_veto)?'You reached younger buyers while keeping final approval with the house.':
     'You won younger buyers and kept Vauclair exclusive.'):
    r.co>=6?(r.ex===5&&change.ex<0?'Losing those fittings cost you the exclusivity you needed. Young buyers stayed.':'You reached young buyers at the cost of some exclusivity.'):
    r.ex>=6?(r.co===5&&change.co<0?'The dispute cost you the young buyers you needed. Vauclair kept its prestige.':'Vauclair kept its prestige. Younger buyers still looked elsewhere.'):
    'Vauclair lost prestige and struggled to attract younger buyers.';
  return [action,result];
 }
 const where=f.cd?'Vauclair’s':'your label’s';
 const first=did('copy.1')?'In 2010 you posted two photos to defend your print.':did('copy.2')?'In 2010 you paid a lawyer to defend your print.':'In 2010 you answered Vauclair with a new print.';
 const action={
  'reverse-rope.1':first+(f.cd?' You delayed Vauclair’s launch to credit the illustrator and gave up your bonus.':' You paid the illustrator. The delay to print their name cost you an order.'),
  'reverse-rope.2':first+(f.cd?' Vauclair settled privately. You kept the bonus. The illustrator’s name stayed off the shirts.':' The order covered the private settlement. The illustrator’s name stayed off the shirts.'),
  'reverse-rope.3':first+' You launched '+where+' shirt without settling. This time the illustrator’s supporters shared the pictures.',
  'access-rope.1':f.showroom_gatekeeping?'You reserved the racks for established labels, then introduced Lina to Camille.':'You once needed a buyer to take your call. This time you introduced Lina to Camille.',
  'access-rope.2':f.showroom_gatekeeping?'Your sales rule kept newcomers off the racks. You helped Lina rent a room for a show.':'Once you needed a place to show your clothes. You split the rent so Lina could show hers.',
  'access-rope.3':f.showroom_gatekeeping?'You reserved the racks for proven sellers. When Lina asked for help, you chose a paying job.':'Years ago you waited for a buyer to call. You took the commission and left Lina waiting.'
 }[id];
 if(f.cd){
  const kept=did('heritage.1'),tried=s.history.some(h=>h.scene==='heritage'&&h.effects.au>0);
  const design=kept?'You kept the signature shoulder.':tried?'The cutters tried your looser shoulder.':'The cutters resisted your looser shoulder.';
  const press=did('story.1')?' The article left out your collaborators.':did('story.2')?' You named the committee members who gave you a chance.':' You brought two scholarship recipients to the interview.';
  const draw=did('showroom-selection.3')?' A buyer challenged the showroom draw.':'';
  return [action,design+press+draw+(r.au>=2?' You earned the workshop’s trust to try new ideas.':' The workshop still decides which changes last.')];
 }
 if(f.sold)return [action,'Selling 51% gave the new board the last word on your next collection.'];
 if(f.paused_label)return [action,'Commissions kept the studio open while your own label stayed on hold.'];
 const strong=r.cr>=6, press=r.cm>=6;
 const result=strong&&press?(r.cr+r.cm>=18?'Regulars and fashion buyers now seek out your label by name.':'You kept your regulars and won over fashion buyers.') : strong?'Your regulars stayed. Fashion buyers still hesitate.':press?'You won over fashion buyers and lost touch with your original crowd.':'You still need a stronger following in the shops and among fashion buyers.';
 return [action,streetTurningPoint(s)||result];
}

// Check actual alternatives, including their costs and availability, before crediting a turning point.
function streetTurningPoint(s){
 const prior=OTS.init(story,s.role,s.name);
 for(const h of s.history.slice(0,-1))OTS.choose(story,prior,h.choice);
 const id=s.history.at(-1).choice,title=OTS.ending(story,s).title;
 for(const c of OTS.choices(story,prior)){
  if(!c.available||c.id===id)continue;
  const alternative=JSON.parse(JSON.stringify(prior));
  OTS.choose(story,alternative,c.id);
  if(OTS.ending(story,alternative).title===title)continue;
  const won=s.resources.cr>alternative.resources.cr;
  const crossed=(s.resources.cr>=6)!==(alternative.resources.cr>=6);
  if(crossed)return won?'That choice secured the backing you needed from your regulars. '+(s.resources.cm>=6?'Fashion buyers backed you too.':'Fashion buyers still hesitate.'):
    (s.resources.cm>=6?'Fashion buyers backed you. ':'')+(id==='reverse-rope.3'?'The dispute cost you the street support you needed.':'You finished just short of the street support you needed.');
  return won?'With fashion buyers already behind you, the backing of your regulars put you among the leading labels.':'Both audiences backed you. You fell just short of the street support that would put you among the leading labels.';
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
  take('night','Your club nights put the shirts on a dance floor every week.','Rafi’s fans took the tour shirts home. '+(f.rafi_partner?'You and Rafi now own the next tour designs together.':'The fee left you in control of the designs.'),'Working with Ines brought people from the tattoo studio to the label.')+' '+take('shelf','You sold small runs directly online.','The crowd at your pop-up caught a retailer’s eye.','The store put you in casualwear, one floor away from the buyers you wanted.'),
  take('post','The last twelve hoodies went to customers. The fashion desk still hasn’t seen a sample.','A critic wants to see the next collection. The samples cost you twelve possible sales.','You paid for more hoodies so you could serve customers and send samples to the press.'),
  'You have '+money(s.resources.$)+'. '+(s.resources.$>=5?'A runway slot costs $5,000. A showroom costs $2,000. How much will you risk in Paris?':s.resources.$>=2?'The runway costs $5,000. You can still meet buyers in a $2,000 showroom or sell from home.':'Even the $2,000 showroom is out of reach. You’ll sell from home during Fashion Week.')];
 if(index===1)return [f.credible_runway?'Paris show brings in orders':pick('paris.2')?'Three boutiques place orders':f.maya_departed?'Maya leaves the label':'Who takes you seriously?',
  pick('paris.1')?(f.credible_runway?'Your following helped the Paris show turn into orders. The $3,000 in orders covered part of the $5,000 show.':'The Paris show cost $5,000. A bad review reached your original crowd, and no orders followed.'):pick('paris.2')?'Three boutiques ordered at the Paris showroom. Their $2,000 payment covered the showroom booking and travel.':'You stayed home and sold online. You kept your regulars close, but missed the Paris buyers.',
  f.maya_departed?'You bought Maya’s rights to the designs. She left the label.':f.shared_credit?'Maya stayed because you agreed to choose designs together. That promise matters if another company makes an offer.':f.collective_credit?'The crew now shares the design rights. You’ll need their agreement to include that work in a deal.':pick('italian-terms.2')?'The distributor funded production. It can now charge for permission to sell through another company.':take('name','Your picture ran beside the clothes. Editors now know whom to call.','An editor at your exhibition asked to see the collection.','You kept the crew’s signature on the collection even when editors asked for one name.'),
  s.current==='collab'?'Your work reached fashion buyers without losing its street following. Vauclair wants six pieces. What rights would you share?':s.resources.cr<7?'Vauclair wanted a label with a larger street following. You’ll have to finance the next collection without its deal.':'You have a street following. '+(s.resources.cm<6?'Vauclair still wants more evidence from the fashion industry before offering a deal.':'Vauclair wanted to see a successful Paris runway show, orders from a Paris showroom or a collection at couture week.')];
 const [action,result]=finalDecision(s);
 return ['Who controls the work?',action,result,
  'Studio budget · '+money(s.resources.$)+' available.'+(s.finance.advanceDue?' Future sales must repay the distributor '+money(s.finance.advanceDue)+'.':'')+(s.finance.supplierDue?' Your suppliers are still owed '+money(s.finance.supplierDue)+'.':'')];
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
  ['h-workshop.3',choices.has('h-outlet-pressure.1')?'We still vote on plans for the collection. I wish we could stop a design at the final fitting.':'You paid for our training. I wish you’d trusted us with a vote on the clothes too.'],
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
 const [action,result]=finalDecision(s);
 const hire=s.flags.hired?'You hired the streetwear designer.':s.history.some(h=>h.choice==='h-hire.2')?'You promoted the workshop veteran.':'You recruited the couture designer.';
 const voices=lines.map((line,i)=>'<div class="judgement">'+(text?'':head(i))+'<div><b>'+team[i][0]+' · '+team[i][1]+'</b><p>“'+line+'”</p></div></div>').join('');
 return '<section class="'+(inJournal?'archived':'paper')+' period-page close-review'+(art?' with-art':'')+'"><div class="closing-art">'+art+'<p>'+hire+' '+action+' '+result+'</p></div><div class="report-copy"><div class="eyebrow">2017–2020 · Board review · 3 of 3</div><h1>'+title+'</h1>'+voices+(inJournal?'':'<button data-continue-review>See your ending →</button>')+'</div></section>';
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
 if(!home&&i===2)return crewReview(s,a+' '+b,c,text,inJournal);
 if(home&&i===2)return closingReview(s,[title,a,b,c],text,inJournal);
 const assessment=home?(r.co>=6?(r.ex>=6?'You’re reaching younger buyers and keeping the house exclusive.':'You’re reaching younger buyers, but the house feels less exclusive.'):(r.ex>=6?'The house remains exclusive. Younger buyers are still looking elsewhere.':'You’re losing the appeal of exclusivity without securing a younger audience.')):'';
 const line=(label,value)=>'<p><strong>'+label+'</strong> '+value+'</p>';
 const body=home?line('Your decisions',a+' '+b)+line('Where you stand',assessment):'<p>'+a+'</p><p>'+b+'</p>';
 const art=text?'':plate(i*2+(s.role==='house'?1:0));
 return '<section class="'+(inJournal?'archived':'paper')+' period-page'+(art?' with-art':'')+'">'+art+'<div class="report-copy"><div class="eyebrow">'+years[i]+' · '+(s.role==='house'?'Chair’s review':'Label review')+' · '+(i+1)+' of 3</div><h1>'+title+'</h1>'+body+'<aside><b>'+(i===2?'At the close of 2020':home?'Your next decision':'Looking ahead')+'</b>'+c+'</aside>'+(inJournal?'':'<button data-continue-review>'+(s.finished?'See your ending':'Continue to '+s.year)+' →</button>')+'</div></section>';
}

