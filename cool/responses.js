import {team,head} from './directors.js';

// In board order: Nora, André, Colette. These are views on the choice just made.
// Only the two proposals handled by boardResult produce binding votes.
const supports=line=>['Supportive',line];
const wary=line=>['Concerned',line];
const against=line=>['Opposed',line];
const neutral=line=>['Neutral',line];
const responses={
 'h-outlets.1':[
  supports('Will outlet shoppers visit our boutiques next?'),
  against('Retailers will demand the same discounts.'),
  wary('Who’ll finish the coats?')],
 'h-outlets.2':[
  wary('What can a first paycheque buy here now?'),
  supports('I can defend our prices again.'),
  supports('My best cutters are back on fittings.')],
 'h-outlets.3':[
  supports('First-time buyers still have a way in.'),
  wary('Boutique shoppers keep asking for outlet prices.'),
  neutral('I’ll keep both production runs on the calendar.')],
 'h-outlet-pressure.1':[
  wary('Will shoppers find the renamed outlets?'),
  supports('Clients can tell the bags apart.'),
  supports('I can finally protect our fitting dates.')],
 'h-outlet-pressure.2':[
  supports('You can spot those initials across the mall.'),
  against('Every retailer now has grounds for a discount.'),
  wary('Same initials, same finish. Can we deliver?')],
 'h-street-look.1':[
  wary('Skaters are calling us copycats.'),
  against('Why pay us more for someone else’s design?'),
  wary('I’d like to ask the designer how that sleeve lets skaters move.')],
 'h-street-look.2':[
  supports('Artists who ignored my calls are calling back.'),
  wary('Whose name will make the headlines?'),
  supports('He showed us where the sleeve catches when he skates.')],
 'h-street-look.3':[
  against('I know everyone here. So do their grandparents.'),
  supports('You’d know that coat anywhere.'),
  wary('When can my apprentices try their own cut?')],
 'h-monogram.1':[
  against('Our letter’s a joke on the skate forums.'),
  supports('Other labels know to ask permission now.'),
  neutral('I’ll file the photo with our drawings.')],
 'h-monogram.2':[
  supports('A skate shop wants to host an event.'),
  against('An exclusive pattern on a skateboard?'),
  neutral('How did they print around that curve?')],
 'h-monogram.3':[
  wary('Will skaters ever see the archive?'),
  supports('We can document who used our pattern.'),
  supports('I’d love to learn how they layered that ink.')],
 'h-generation-gap.1':[
  wary('Our regulars loved it. What about their children?'),
  supports('Clients can see why hand finishing costs more.'),
  supports('You gave the cutter time to show her work.')],
 'h-generation-gap.2':[
  supports('Let’s invite his fans in before the concert.'),
  wary('Will they want the jacket without him?'),
  neutral('I’d like to see how it moves onstage.')],
 'h-generation-gap.3':[
  supports('Now I can track who comes back.'),
  wary('Will pop-up shoppers book private fittings?'),
  neutral('Which sizes did people try?')],
 'h-archive.1':[
  supports('The makers brought a whole new crowd.'),
  wary('Can visitors tell which designs we commissioned?'),
  supports('One maker taught us to layer colours.')],
 'h-archive.2':[
  wary('The skaters can’t get in.'),
  supports('We can study the boards privately.'),
  wary('A photograph can’t teach me that printing technique.')],
 'h-paris.1':[
  against('Buyers leave our fittings early for independent shows.'),
  supports('A Paris invitation still means something.'),
  neutral('I’ll keep our fitting dates.')],
 'h-paris.2':[
  supports('Younger buyers are coming to both shows.'),
  wary('We’re competing for the same buyers’ time.'),
  supports('I’m taking my apprentices to see those jackets.')],
 'h-paris.3':[
  wary('Buyers are moving faster than our committee.'),
  supports('I want evidence before we change the rules.'),
  neutral('I’ll send the reviewer our deadlines.')],
 'h-sweatshirt.1':[
  supports('That hoodie brought her in for the first time.'),
  against('Our best client dreads seeing that logo everywhere.'),
  wary('Which machines are left for coats?')],
 'h-sweatshirt.2':[
  supports('That money buys time to find an audience.'),
  supports('We can finance a trial without discounting clothes.'),
  wary('Who’s going to train the extra cutters?')],
 'h-sweatshirt.3':[
  wary('Who’ll bring the new shoppers in?'),
  supports('Clients pay for a finish like ours.'),
  supports('Now I can train a second team.')],
 'h-committee.1':[
  supports('These designers know people our recruiters miss.'),
  wary('Can we justify every rejection in public?'),
  supports('A skate designer can judge a skate collection.')],
 'h-committee.2':[
  wary('What if buyers start choosing their show over ours?'),
  supports('We keep our place on the calendar.'),
  supports('With the shows on different days, we have time for a final fitting.')],
 'h-committee.3':[
  against('Buyers keep asking about designers we excluded.'),
  supports('The established houses still set the standards.'),
  wary('Who here understands skatewear?')],
 'h-official.1':[
  against('Younger buyers won’t wait six months.'),
  supports('Clients can plan around the Paris shows.'),
  supports('Every coat gets a full fitting.')],
 'h-official.2':[
  supports('I can show retailers who came back.'),
  supports('More full-price sales. That’s what matters.'),
  wary('What size is the next batch?')],
 'h-official.3':[
  wary('Our competitors get another season to experiment.'),
  neutral('We’ve made no promises to retailers.'),
  supports('My team can finish the winter samples.')],
 'h-coalition.1':[
  supports('I’ll ask stores who’d buy a second collection.'),
  supports('One season should tell us whose name sells.'),
  wary('Even a trial needs fitting dates.')],
 'h-coalition.3':[
  wary('Will the founder accept our veto?'),
  supports('Let’s keep that authority when we hire.'),
  wary('Can the board decide quickly enough for fittings?')],
 'h-collab.1':[
  supports('Let’s invite their customers back for our collection.'),
  supports('We can test both names together.'),
  wary('How many samples can we remake before the pop-up opens?')],
 'h-collab.2':[
  supports('Now I can tell shoppers when they’ll be back.'),
  wary('Where can clients find a jacket signed only by us?'),
  wary('I need a second cutting schedule.')],
 'h-collab.3':[
  against('Our rival gets to meet those young buyers first.'),
  supports('The main line stays ours.'),
  neutral('I’ll put the sample makers back on coats.')],
 'h-bomber.1':[
  wary('Most young buyers will only see photographs.'),
  supports('Now I can offer clients a private fitting.'),
  supports('We can fit each jacket individually.')],
 'h-bomber.2':[
  supports('Those kids can finally afford the jacket.'),
  against('Three identical jackets on the same street?'),
  wary('How many can we finish before fittings?')],
 'h-board-review.2':[
  against('We never even asked why young buyers follow him.'),
  supports('Both candidates know our clients.'),
  neutral('I’ll introduce both to my cutters.')],
 'h-hire.1':[
  supports('Even the music press wants interviews.'),
  wary('Will his fans recognize anything of ours?'),
  wary('I want him at a fitting first.')],
 'h-hire.2':[
  wary('Our clients know his work. How will we introduce him to younger buyers?'),
  supports('Our regulars are in good hands.'),
  supports('He knows exactly who can fix that sleeve.')],
 'h-hire.3':[
  wary('Will fashion coverage bring anyone into the shop?'),
  supports('His clients may follow him here.'),
  wary('How much of our pattern book will survive?')],
 'h-codes.1':[
  wary('What can he actually change?'),
  supports('Clients will recognize that shoulder.'),
  supports('Let’s teach him how our jackets hang.')],
 'h-codes.2':[
  supports('A reason to try us again.'),
  wary('One client thought she’d entered the wrong showroom.'),
  supports('Our youngest cutter found a way to use the old stitch on the new shoulder.')],
 'h-workshop.1':[
  wary('Will both teams agree on a design in time for the campaign shoot?'),
  supports('Neither side can sign off alone.'),
  supports('We can challenge each other at fittings.')],
 'h-workshop.2':[
  against('What if we reject his boldest work?'),
  supports('Colette can stop a jacket that looks nothing like Vauclair.'),
  supports('I can send a badly cut jacket back.')],
 'h-workshop.3':[
  supports('His fans will see his ideas in stores.'),
  wary('Who can protect our signature details?'),
  wary('Training helps. I still want a say on the final cut.')],
 'h-story.1':[
  supports('I’d put his first sketch in the window.'),
  wary('Our reputation rests on one person.'),
  against('My best applicant can’t afford an unpaid trial.')],
 'h-story.2':[
  supports('We’ll see portfolios we’d have missed.'),
  neutral('I’ll judge the work at interviews.'),
  supports('I know a cutter who needs that funding.')],
 'h-stake.1':[
  supports('I’ll introduce them to our buyers.'),
  supports('We can oversee the spending.'),
  wary('Will their orders disrupt our fittings?')],
 'h-stake.2':[
  supports('Their customers still recognize the founders’ work.'),
  wary('Our money, their decision. What protects us?'),
  neutral('They can still choose their own cutters.')],
 'h-stake.3':[
  wary('What if a rival invests instead?'),
  supports('We can invest in our own line.'),
  neutral('Our production schedule stands.')],
 'h-drops.1':[
  supports('Shoppers will check back between shows.'),
  wary('If we release something every month, will anyone wait for the show?'),
  supports('We’ve kept the fitting dates for coats.')],
 'h-drops.2':[
  wary('Where will impatient buyers go?'),
  supports('Paris still gets the big launch.'),
  supports('Every coat gets hand-finished.')],
 'h-final-rope.1':[
  supports('The illustrator is sharing the new poster.'),
  wary('Our rival got the preview we spent months arranging.'),
  supports('My apprentices noticed you put the artist’s name on the poster.')],
 'h-final-rope.2':[
  wary('Who do we say drew it?'),
  supports('We kept launch day, even if we lost the preview.'),
  against('My team would want credit too.')],
 'h-final-rope.3':[
  against('Customers want the poster taken down.'),
  wary('The preview sold out. The artist’s claim still worries me.'),
  against('Who’ll trust us with a sketch now?')]
};

// A previous decision may change what a particular director notices.
export function reactions(s){
 const h=s.history.at(-1), lines=responses[h.choice]?.slice();
 if(!lines)throw Error('Missing board responses for '+h.choice);
 const has=id=>s.history.some(step=>step.choice===id);
 switch(h.choice){
  case 'h-street-look.2':
   if(has('h-outlets.2'))lines[0]=supports('After closing the outlets, we needed another way to meet young buyers.');
   break;
  case 'h-monogram.1':
   if(has('h-street-look.1')){
    lines[0]=against('We copied a hoodie. Now we’re threatening skaters for copying us.');
    lines[2]=wary('I remember the sleeve we borrowed.');
   }
   break;
  case 'h-monogram.2':
   if(has('h-street-look.2'))lines[1]=wary('We paid a skater last year. Will buyers think we commissioned these?');
   break;
  case 'h-monogram.3':
   if(has('h-street-look.2'))lines[2]=supports('Let’s ask our skate designer to introduce the makers.');
   break;
  case 'h-generation-gap.1':
   if(has('h-street-look.3'))lines[2]=supports('Now everyone can see how we cut that runway coat.');
   break;
  case 'h-generation-gap.3':
   if(has('h-outlets.2'))lines[0]=supports('The outlets are gone. These pop-ups give us another way in.');
   break;
  case 'h-archive.1':
   if(has('h-street-look.1'))lines[0]=supports('After the hoodie dispute, I’m glad the makers speak for themselves.');
   if(has('h-street-look.2'))lines[1]=supports('First the skate designer, now the makers. Clear credit builds trust.');
   break;
  case 'h-archive.2':
   if(has('h-street-look.2'))lines[2]=wary('Our skate designer taught us more than these boards ever could.');
   break;
  case 'h-paris.2':
   if(has('h-street-look.2'))lines[0]=supports('We invited one skate designer in. Now a whole generation can show.');
   break;
  case 'h-sweatshirt.1':
   if(s.flags.archive_dialogue)lines[0]=supports('The skateboard makers brought their customers to the launch.');
   else if(has('h-street-look.2'))lines[0]=supports('Our first skate designer brought shoppers today.');
   break;
  case 'h-sweatshirt.3':
   if(has('h-generation-gap.1'))lines[2]=supports('Now I can teach the techniques we filmed.');
   break;
  case 'h-committee.1':
   if(has('h-paris.2'))lines[1]=supports('We opened the calendar. Publishing the rules protects our credibility.');
   if(has('h-paris.1'))lines[0]=supports('We fought to keep them out. Today they get a vote.');
   break;
  case 'h-committee.2':
   if(has('h-sweatshirt.3'))lines[2]=supports('I can train our new apprentices between shows.');
   break;
  case 'h-committee.3':
   if(has('h-paris.2'))lines[0]=against('We invited them to show. Why can’t they help choose?');
   break;
  case 'h-official.1':
   if(has('h-generation-gap.3'))lines[0]=against('Our pop-up shoppers gave us their emails. What can I send them now?');
   break;
  case 'h-official.2':
   if(has('h-generation-gap.3'))lines[0]=supports('We can finally check those pop-up names against repeat orders.');
   if(has('h-sweatshirt.3'))lines[2]=supports('Those new machines can handle small batches.');
   break;
  case 'h-coalition.1':
   if(has('h-official.2'))lines[0]=supports('I’ll compare repeat orders with our small-release trial.');
   break;
  case 'h-coalition.3':
   if(has('h-committee.1'))lines[0]=wary('We gave designers a vote in Paris. Here we can overrule them.');
   break;
  case 'h-collab.1':
   if(s.flags.review_commissioned)lines[0]=supports('I’ll track who returns for the study you requested.');
   if(s.flags.board_veto)lines[1]=supports('Both names are on the tag. We still decide.');
   if(has('h-sweatshirt.3'))lines[2]=supports('Our new apprentices can help with the samples.');
   else if(s.flags.board_veto)lines[2]=wary('If the board rejects a sample, who tells the designer?');
   break;
  case 'h-collab.2':
   if(has('h-sweatshirt.1'))lines[2]=wary('The hoodies already tie up our machines.');
   else if(has('h-sweatshirt.3'))lines[2]=supports('Our apprentices can make the partner’s samples.');
   break;
  case 'h-collab.3':
   if(s.flags.joint_mandate)lines[0]=against('We won permission to share control. Why walk away?');
   else if(has('h-sweatshirt.2'))lines[0]=against('We saved the perfume profits for exactly this chance.');
   break;
  case 'h-bomber.1':
   if(h.carry?.items.some(item=>item.label==='Workshop capacity'))lines[2]=against('Hoodies and the joint line cost us a finishing step.');
   if(s.flags.shared_outlet_identity)lines[1]=wary('How do I defend $30,000 with our initials on discount bags?');
   break;
  case 'h-bomber.2':
   if(has('h-sweatshirt.1'))lines[1]=against('First the hoodie, now this. What stays rare?');
   break;
  case 'h-board-review.2':
   if(s.flags.review_commissioned)lines[0]=against('You asked me to study demand. Why rule him out before an interview?');
   break;
  case 'h-hire.1':
   if(s.flags.renewed_mandate)lines[2]=supports('You secured training and design reviews. Bring him to a fitting.');
   if(has('h-street-look.2'))lines[0]=supports('First we hired a skate designer. Now streetwear leads menswear.');
   break;
  case 'h-hire.2':
   if(s.flags.renewed_mandate||s.flags.joint_mandate)lines[0]=wary('We opened the search, then hired from inside. How do I explain that?');
   if(has('h-sweatshirt.3'))lines[2]=supports('Our apprentices already know their new director.');
   break;
  case 'h-hire.3':
   if(has('h-board-review.2'))lines[0]=wary('You limited the search. Will young buyers give him a chance?');
   else if(s.flags.restricted_mandate)lines[0]=wary('I wish the board had let us interview the streetwear designer.');
   else if(has('h-committee.1'))lines[0]=wary('Street designers help pick our shows. When will one lead a collection?');
   break;
  case 'h-codes.1':
   if(has('h-street-look.3'))lines[1]=supports('You kept that classic runway cut alive. So will he.');
   break;
  case 'h-codes.2':
   if(has('h-sweatshirt.3'))lines[2]=supports('Our apprentices kept the shoulder detail clients recognize.');
   break;
  case 'h-workshop.1':
   if(has('h-codes.1'))lines[2]=supports('You promised us a say over those cuts. You kept your word.');
   break;
  case 'h-workshop.2':
   if(has('h-codes.1'))lines[2]=supports('You promised us a say over signature cuts. Now we can protect them.');
   if(has('h-codes.2'))lines[0]=against('We let him reinvent the shoulder. Now we can block his next idea.');
   break;
  case 'h-workshop.3':
   if(s.flags.renewed_mandate)lines[2]=wary('We secured design reviews. Will he listen when we disagree?');
   break;
  case 'h-story.1':
   if(has('h-committee.1'))lines[2]=against('We opened the committee. Unpaid trials still shut young cutters out.');
   break;
  case 'h-story.2':
   if(s.flags.open_criteria){
    lines[0]=supports('Our new committee members shared the scholarship call.');
    lines[1]=supports('Opening the Paris committee helped us find talent here.');
   }
   break;
  case 'h-stake.1':
   if(has('h-collab.2'))lines[1]=supports('We share power on the joint line. Here we control the budget.');
   break;
  case 'h-stake.2':
   if(has('h-street-look.2'))lines[0]=supports('Like that first skate designer, these founders keep their own voice.');
   break;
  case 'h-drops.1':
   if(has('h-official.2'))lines[0]=supports('Our trial customers brought friends. Will they come back for coats?');
   else if(has('h-official.1'))lines[0]=supports('We defended the seasonal calendar. I’m glad we’re experimenting now.');
   break;
  case 'h-drops.2':
   if(has('h-official.2'))lines[0]=wary('Our trial cut markdowns. Why abandon small releases?');
   break;
  case 'h-final-rope.1':
   if(has('h-story.2'))lines[2]=supports('Our scholarship applicants can see that we credit artists.');
   if(has('h-street-look.1'))lines[1]=supports('After that hoodie dispute, proper credit is worth the delay.');
   break;
  case 'h-final-rope.2':
   if(has('h-archive.1'))lines[2]=against('We named the skateboard makers. Why hide the illustrator?');
   break;
  case 'h-final-rope.3':
   if(has('h-story.2'))lines[2]=against('What do I tell our scholarship applicants about credit?');
   if(has('h-street-look.1'))lines[1]=against('Another copying dispute. Did we learn nothing from that hoodie?');
   else if(has('h-monogram.1'))lines[1]=against('We threatened skaters over our initials. Why ignore this artist’s claim?');
   break;
 }
 if(h.scene==='h-stake'&&s.flags.separate_showcase&&h.carry)lines[1]=h.choice==='h-stake.2'?supports('Two buyers came back because the founders invited them.'):wary('Three empty seats. Next year we need to check their dates first.');
 if(h.scene==='h-hire'&&s.flags.separate_showcase&&(s.flags.hired||has('h-collab.2'))){
  lines[0]=supports(h.choice==='h-hire.1'?'He knows the buyers who go to the showcase.':'Our partner can introduce him to the showcase crowd.');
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

