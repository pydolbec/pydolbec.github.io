import {team,head} from './directors.js';

// In board order: Nora, André, Colette. These are views on the choice just made.
// Only the two proposals handled by boardResult produce binding votes.
const supports=line=>['Supportive',line];
const wary=line=>['Concerned',line];
const against=line=>['Opposed',line];
const neutral=line=>['Neutral',line];
const responses={
 'h-outlets.1':[
  supports('I want to know how many outlet buyers visit a boutique next.'),
  against('Our retailers will ask us to cut their prices next.'),
  wary('Who will finish the coats if the outlets need my cutters?')],
 'h-outlets.2':[
  wary('What can a young shopper buy here with a first paycheque?'),
  supports('I can invite clients back without explaining the discount down the street.'),
  supports('My best cutters can spend the week on fittings again.')],
 'h-outlets.3':[
  supports('We still have a way in for shoppers on a smaller budget.'),
  wary('Our boutique staff keep getting asked to match outlet prices.'),
  neutral('I’ll plan for the same two production runs as last year.')],
 'h-outlet-pressure.1':[
  wary('Will shoppers find the outlet once our name comes off the door?'),
  supports('Now clients can tell which bags we make for the boutiques.'),
  supports('I get a say in the schedule before we accept more orders.')],
 'h-outlet-pressure.2':[
  supports('People spot those initials from the other end of the mall.'),
  against('A retailer can hold up a discount bag at every price negotiation.'),
  wary('The same mark promises the same finish. Do we have time for that?')],
 'h-street-look.1':[
  wary('We wanted skaters to talk about the collection. Now they’re calling us copycats.'),
  against('If clients find the original for less, what are we selling them?'),
  wary('We copied the sleeve. I wish we’d asked why they cut it that way.')],
 'h-street-look.2':[
  supports('He’s introducing us to artists who never took our calls.'),
  wary('When the press interviews him, will anyone remember who made the clothes?'),
  supports('He showed us where the jacket pulls when he skates. We’re recutting the sleeve.')],
 'h-street-look.3':[
  against('I know everyone in the front row. So do their grandparents.'),
  supports('A client can recognize our coat before she sees the label.'),
  wary('My apprentices know that cut by heart. When can they try their own?')],
 'h-monogram.1':[
  against('Our letter is the funniest thing on the skate forums today.'),
  supports('Other labels now know they need permission to use our initials.'),
  neutral('I’ll keep a photograph of the pattern with our original drawings.')],
 'h-monogram.2':[
  supports('A skate shop just asked if we’d like to host an event.'),
  against('How do I sell a client an exclusive pattern she saw on a skateboard?'),
  neutral('I’m curious how they got that print to follow the curve of the board.')],
 'h-monogram.3':[
  wary('Will the people who ride these boards ever get to see our archive?'),
  supports('Now we have a record of who used our pattern and when.'),
  supports('I’d like the makers to show my apprentices how they layered the ink.')],
 'h-generation-gap.1':[
  wary('Our regulars sent the film to each other. How do we reach their children?'),
  supports('Now clients can see what a hand-finished seam costs.'),
  supports('For once the camera stayed on the cutter long enough to see her work.')],
 'h-generation-gap.2':[
  supports('I want to invite his fans to try on the jacket before his next show.'),
  wary('Will they still want the jacket when somebody else wears it?'),
  neutral('Send me a photo of him moving in that jacket. I want to see how it hangs.')],
 'h-generation-gap.3':[
  supports('We can invite those shoppers back and see who actually returns.'),
  wary('If every launch feels like a pop-up, why book a private fitting?'),
  neutral('Send me the sizes people tried on. We can adjust the next samples.')],
 'h-archive.1':[
  supports('The makers brought friends who’d never set foot in Vauclair.'),
  wary('Will visitors understand which designs we actually commissioned?'),
  supports('One maker showed us how she layers colours. We’ll try it on silk.')],
 'h-archive.2':[
  wary('The people most interested in these boards can’t get through the door.'),
  supports('We can study the boards without suggesting we endorsed them.'),
  wary('I can see the paint. I can’t ask a board how the colours stay separate.')],
 'h-paris.1':[
  against('Buyers are leaving our appointments early to catch the independent shows.'),
  supports('An invitation to the Paris schedule still means something.'),
  neutral('Our deadline stays where it was. I’ll keep the fitting dates.')],
 'h-paris.2':[
  supports('The new labels are bringing a younger crowd into our shows.'),
  wary('Now we have to compete for the same hour in a buyer’s day.'),
  supports('I’d like our apprentices to see how those designers build a jacket.')],
 'h-paris.3':[
  wary('Buyers have already made up their minds. We’re still commissioning reports.'),
  supports('I want to know what a Paris spot is worth before we change the rules.'),
  neutral('I’ll send the reviewer our sample deadlines and staffing needs.')],
 'h-sweatshirt.1':[
  supports('She came in for the hoodie. It’s her first time in this shop.'),
  against('Our best client asked if she’ll see our logo on every street corner.'),
  wary('If the hoodies take off, which machines are left for the coats?')],
 'h-sweatshirt.2':[
  supports('That reserve buys me time to build an audience for a partnership.'),
  supports('We can try a new label without putting our main collection on sale.'),
  wary('Money in reserve won’t train a cutter in time for next season.')],
 'h-sweatshirt.3':[
  wary('Better equipment won’t bring new customers through the door on its own.'),
  supports('Clients will pay for a finish they can’t get elsewhere.'),
  supports('When a partner brings us a sample, I’ll have hands free to make it.')],
 'h-committee.1':[
  supports('These designers know people our recruiters have never met.'),
  wary('We’ll have to explain every rejection against the rules we publish.'),
  supports('Someone who makes streetwear can finally judge how well it’s made.')],
 'h-committee.2':[
  wary('Will the buyers who count stay in Paris for a separate show?'),
  supports('New labels meet buyers and we keep our place on the main calendar.'),
  supports('Different show dates give me time to plan for both collections.')],
 'h-committee.3':[
  against('Buyers keep asking us about designers we left off the schedule.'),
  supports('The houses that built the calendar still set its standards.'),
  wary('Who on this committee knows how to judge a skate collection?')],
 'h-official.1':[
  against('Young shoppers want the jacket they saw today. We’re asking them to wait months.'),
  supports('Our clients can plan their fittings around the Paris shows.'),
  supports('I can give each coat the full set of fittings.')],
 'h-official.2':[
  supports('Now I can show retailers how many customers came back.'),
  supports('We sold more at full price. That matters more to me than a queue.'),
  wary('I need the next batch size before I promise anyone a delivery date.')],
 'h-official.3':[
  wary('Other houses get another season to learn what brings shoppers back.'),
  neutral('We haven’t promised retailers a new schedule. Our options stay open.'),
  supports('We can finish the winter samples without changing the rota.')],
 'h-coalition.1':[
  supports('I’ll ask stores which buyers would come back for a second collection.'),
  supports('One season gives us a chance to see whose name sells the clothes.'),
  wary('Even a trial needs fitting dates. When will I see the samples?')],
 'h-coalition.3':[
  wary('The founder may walk away if we can overrule every design.'),
  supports('I’ll expect us to keep that authority when we choose a director.'),
  wary('I need decisions at the cutting table. How often will the board meet?')],
 'h-collab.1':[
  supports('Now we can invite the label’s customers back for our own collection.'),
  supports('We can see what both names are worth before committing to another season.'),
  wary('Two teams have to approve samples on a very short schedule.')],
 'h-collab.2':[
  supports('I finally have an answer when shoppers ask when the label comes back.'),
  wary('A client asked where she could still find a jacket signed by Vauclair alone.'),
  wary('Two collections every season. I need a second cutting schedule.')],
 'h-collab.3':[
  against('Our rival gets the launch and the customers who come with it.'),
  supports('The name on the main line stays ours alone.'),
  neutral('I’ll put the sample makers back on our own winter collection.')],
 'h-bomber.1':[
  wary('A photograph may be all most of our new customers ever see.'),
  supports('A private appointment gives our best clients a reason to come in.'),
  supports('With so few orders, we can fit each jacket to its owner.')],
 'h-bomber.2':[
  supports('People who used to try the jacket on can finally take it home.'),
  against('How do I promise a private client she’ll be the only one wearing it?'),
  wary('How many extra jackets can we finish before the next fitting?')],
 'h-board-review.2':[
  against('We wanted to know why young buyers follow him. We didn’t even ask.'),
  supports('Both candidates know what our private clients expect.'),
  neutral('I’ll bring the two candidates in to meet my cutters.')],
 'h-hire.1':[
  supports('Reporters who never covered menswear are calling for an interview.'),
  wary('His followers know his label. What will they recognize as ours?'),
  wary('Before he changes the shoulder, I want him at a fitting.')],
 'h-hire.2':[
  wary('The cutters know his work. How will a first-time buyer discover it?'),
  supports('I can tell our regular clients their favourite cuts are in good hands.'),
  supports('He knows which cutters to call over when a sleeve won’t sit right.')],
 'h-hire.3':[
  wary('We’ve got the fashion pages. Who will come into the shop on Saturday?'),
  supports('His name can bring clients from other couture houses to our fittings.'),
  wary('I’d like to know how much of our pattern book he plans to keep.')],
 'h-codes.1':[
  wary('We hired him for a new look. What can he actually change?'),
  supports('Clients will recognize the shoulder even with a new name on the invitation.'),
  supports('We can teach him the cut that makes a Vauclair jacket hang properly.')],
 'h-codes.2':[
  supports('That new silhouette gives people a reason to try us again.'),
  wary('A regular client asked if she’d walked into the wrong showroom.'),
  supports('My youngest cutter just taught the whole team a new way to shape a sleeve.')],
 'h-workshop.1':[
  wary('Whose approval do I wait for before I send the photographs?'),
  supports('Neither side can put our name on a design alone.'),
  supports('We can stop a poor cut and he can challenge an old habit.')],
 'h-workshop.2':[
  against('What do I tell his fans if we turn down his boldest work?'),
  supports('The people who know our signature cuts can protect them.'),
  supports('I can send a jacket back if it won’t survive a second fitting.')],
 'h-workshop.3':[
  supports('Now I can promise his followers they’ll see his ideas in the shop.'),
  wary('Who can stop him if our most recognizable details disappear?'),
  wary('I welcome the training. I still want the right to reject a bad cut.')],
 'h-story.1':[
  supports('I’d put his first sketch next to the jacket in our shop window.'),
  wary('Our reputation is starting to depend on one person.'),
  against('My best applicant can’t afford to work an unpaid trial.')],
 'h-story.2':[
  supports('We’ll meet designers who never thought we’d look at their portfolios.'),
  neutral('I’ll judge the programme by the work we see at the interviews.'),
  supports('I can invite a talented cutter who couldn’t afford to work for free.')],
 'h-stake.1':[
  supports('We can introduce the label to every buyer on our list.'),
  supports('We have a say in how the founders spend our investment.'),
  wary('Will their orders take time away from our own fittings?')],
 'h-stake.2':[
  supports('Their customers still know who designed the clothes.'),
  wary('We’re putting up money without a deciding vote on the next collection.'),
  neutral('The founders can still choose who makes their samples.')],
 'h-stake.3':[
  wary('Another investor could introduce those customers to a rival.'),
  supports('We keep the money available for our own collection.'),
  neutral('I’ll leave our production schedule as it stands.')],
 'h-drops.1':[
  supports('Shoppers have a reason to check the store between shows.'),
  wary('How long before a surprise release starts to feel routine?'),
  supports('The time we set aside for coats makes the small batches possible.')],
 'h-drops.2':[
  wary('Where will impatient buyers shop between collections?'),
  supports('We can give the next launch the attention of a Paris show.'),
  supports('Every coat gets the time it needs for hand finishing.')],
 'h-final-rope.1':[
  supports('The artist is sharing the new poster with people we couldn’t reach.'),
  wary('We lost launch weekend. I hope the retailers will give us another date.'),
  supports('That credit tells everyone who works here that a signature matters.')],
 'h-final-rope.2':[
  wary('What do we say when customers ask who drew the image?'),
  supports('We settled the claim and kept the campaign on schedule.'),
  against('If my team drew that image, I’d want their names on it too.')],
 'h-final-rope.3':[
  against('People keep asking us to take the poster down. What do I tell them?'),
  wary('Our lawyers cleared it. Our clients are asking who drew it.'),
  against('How can I ask an artist to trust us with a sketch now?')]
};

// A previous decision may change what a particular director notices.
export function reactions(s){
 const h=s.history.at(-1), lines=responses[h.choice]?.slice();
 if(!lines)throw Error('Missing board responses for '+h.choice);
 const has=id=>s.history.some(step=>step.choice===id);
 switch(h.choice){
  case 'h-monogram.1':
   if(has('h-street-look.1'))lines[0]=against('We borrowed a skate label’s look last year. Now we’re sending legal letters to skaters.');
   break;
  case 'h-monogram.2':
   if(has('h-street-look.2'))lines[1]=wary('We paid a skate designer last year. Will buyers think we approved these boards too?');
   break;
  case 'h-archive.1':
   if(has('h-street-look.1'))lines[0]=supports('After that hoodie dispute, I’m glad the makers get to tell their own story.');
   break;
  case 'h-committee.2':
   if(has('h-sweatshirt.3'))lines[2]=supports('With the shows on separate dates, I can train the apprentices between them.');
   break;
  case 'h-collab.1':
   if(s.flags.review_commissioned)lines[0]=supports('For the study you requested, I’ll track who returns after the pop-ups close.');
   if(s.flags.board_veto)lines[1]=supports('Both names go on the tag. Our board still has the final say.');
   break;
  case 'h-collab.2':
   if(has('h-sweatshirt.1'))lines[2]=wary('The hoodies already tie up our machines. Where will we make the partner’s line?');
   else if(has('h-sweatshirt.3'))lines[2]=supports('The apprentices we trained can now take on the partner’s samples.');
   break;
  case 'h-bomber.1':
   if(h.carry?.items.some(item=>item.points<0))lines[2]=wary('At that price I want time to check every seam. We’re already rushing.');
   if(s.flags.shared_outlet_identity)lines[1]=wary('How do I defend $30,000 when our initials are on discount racks?');
   break;
  case 'h-hire.1':
   if(s.flags.renewed_mandate)lines[2]=supports('We got the training and design reviews I asked for. Let’s get him to a fitting.');
   break;
  case 'h-codes.2':
   if(has('h-sweatshirt.3'))lines[2]=supports('The apprentices we trained are already adapting our old pattern to the new cut.');
   break;
  case 'h-drops.1':
   if(has('h-official.2'))lines[0]=supports('One customer from the trial brought friends. Can we get them back for the coats?');
   break;
  case 'h-story.2':
   if(h.carry?.items.some(item=>item.label==='Committee seats'))lines[0]=supports('A designer we put on the committee introduced me to a whole class of students.');
   break;
  case 'h-final-rope.1':
   if(has('h-story.2'))lines[2]=supports('Our scholarship applicants can see that we credit the artist who made the work.');
   break;
  case 'h-final-rope.3':
   if(has('h-story.2'))lines[2]=against('What do I tell a scholarship applicant who asks if we’ll put their name on their work?');
   break;
 }
 return lines;
}
export function boardResponse(s,text){
 const lines=reactions(s);
 const note=s.history.length===1?'<small>These are opinions. You can call a vote later.</small>':'';
 return '<aside class="responses" aria-label="Director reactions"><h2>The board reacts'+note+'</h2>'+team.map(([name,job],i)=>{
  const [tone,line]=lines[i];
  return '<div class="opinion" data-tone="'+tone+'">'+(text?'':head(i))+'<div><div class="who"><b>'+name+' · '+job+'</b><span>'+tone+'</span></div><p>“'+line+'”</p></div></div>';
 }).join('')+'</aside>';
}

