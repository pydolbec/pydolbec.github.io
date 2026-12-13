// Each row follows the authored options for one scene. First the reason, then the consequence.
const notes={
'h-outlets':[
'The same initials now appear in twenty more discount shops.|André will have a harder time defending boutique prices.',
'Clients can no longer find the same initials at half price.|Colette will back a future partnership because her cutters have time for it.',
'Keeping two price levels leaves clients comparing the same initials.|André still has to explain the difference to full-price clients.'],
'h-outlet-pressure':[
'A different name tells shoppers which line they’re buying.|Colette will back a partnership that protects the main line.',
'Using the same mark makes a discount bag easy to recognize.|Retailers can use the lower price to challenge your next luxury launch.'],
'h-street-look':[
'The design appeared on your runway without the skaters who developed the look.|Editors know your version. Skaters know who made it first.',
'Paying the designer brought their collaborators into your studio.|Those introductions can bring buyers to a later streetwear launch.',
'Familiar cuts give existing clients a reason to return.|Your team still needs a way to reach their children.'],
'h-monogram':[
'The warning gives the skate shop a story to tell about the house.|You defend the mark at the cost of some goodwill among skaters.',
'Skaters can buy the design on their own terms.|More people wear the mark and you have less say over where it appears.',
'The boards are now part of your archive.|You can invite their makers to tell the story or have your staff interpret it.'],
'h-archive':[
'The makers chose what visitors would see and whose name went on each piece.|Their networks can bring customers to a later launch.',
'Buying the objects gave your team access to the designs alone.|The house decides what to show. The artists still own their work.'],
'h-generation-gap':[
'The film celebrates details your existing clients already value.|Nora still needs evidence that younger shoppers will buy.',
'The musician’s fans have a reason to share the campaign.|Nora has their attention. Orders will tell her whether it lasts.',
'Meeting shoppers in person gave the team a way to reach them again.|Nora can invite those shoppers to a second event.'],
'h-paris':[
'An invitation remains scarce when established houses control the calendar.|André protects the prestige of a slot while buyers look elsewhere for new talent.',
'An official slot puts independent labels in front of visiting buyers.|Vauclair must now compete with them for the same buyers’ time.',
'You asked someone outside the committee to examine the process.|The review can expose barriers. It gives applicants no vote yet.'],
'h-sweatshirt':[
'The pieces cost less to make than a tailored coat and appeal to new buyers.|If a partnership becomes permanent, both lines will need the same machines.',
'The reserve can cover costs if the first collection sells slowly.|Nora can take a chance on a smaller audience if there is some demand.',
'Training another pair of hands gives the senior cutters time to teach their techniques.|Colette will back shared production. The new cutters can also preserve the house’s signature shoulder.'],
'h-committee':[
'Applicants now help decide the entry rules.|These designers can introduce scholarship candidates outside the usual schools.',
'A separate show gives new labels space without changing who selects the main lineup.|Colette can plan for a partnership. The separate calendar could grow into a rival event.',
'The same people still control access to the official shows.|The committee keeps its authority while buyers make their own discoveries.'],
'h-official':[
'Clients can plan their fittings, but new buyers have to wait between shows.|Nora has less evidence that the house understands younger buyers.',
'The shop recorded repeat visits during the trial.|You can invite those customers back if you test surprise releases later.',
'Your team has no new sales figures between collections.|Rival houses get a season’s head start testing demand.'],
'h-coalition':[
'You can approve a trial on your own. You also asked Nora to study demand.|The label’s founder still has to agree. You’ll have fresh evidence for the hiring vote.',
'Nora and at least one other director agreed to share design approval.|You can offer a permanent partnership and interview the streetwear designer without another vote.',
'You kept the final decision with the board.|André will resist giving up that authority at the hiring vote.'],
'h-collab':[
'The agreement ends after a single collection.|You get one season to turn the label’s customers into returning clients.',
'Both teams can approve pieces for every season.|The label’s customers have a reason to return. Your cutters have a second line to make.',
'You left the label free to sign with a rival.|You keep control over the collection and lose a route to the label’s audience.'],
'h-bomber':[
'Private fittings and a limited supply keep the jacket scarce.|André has a new reason for clients to make a private appointment.',
'The lower price puts the jacket within reach of more buyers.|Nora gains new customers. Private clients see more people wearing their jacket.'],
'h-board-review':[
'Nora and a second director agreed to interview the streetwear designer.|The streetwear designer joins the shortlist. You still choose who gets the job.',
'You restricted the shortlist to established fashion careers.|You can hire the workshop veteran or the couture designer.'],
'h-hire':[
'The new director brings a following from outside the house.|Colette and the new director will need to agree on how much of the old cut to keep.',
'The cutters already know the new director’s work.|You protect the house style and still need a way to attract younger buyers.',
'The appointment draws attention from the fashion press.|You can still work with independent designers through an investment.'],
'h-codes':[
'The old pattern limits what the director can change.|Colette can defend the familiar silhouette in the next fitting.',
'The director and cutters can try a new shape for the jacket.|The next question is who can reject a design at the final fitting.'],
'h-workshop':[
'Both teams have to approve a revised pattern.|Neither side can make the other accept a cut.',
'The workshop has the last word at fittings.|The director needs Colette’s agreement to change a signature detail.',
'You gave the director the last word and paid to teach the new techniques.|Colette can advise on the cut. The director can overrule her.'],
'h-story':[
'The campaign gives journalists a single career to follow.|Designers looking for a first job still have to find their own way in.',
'Scholarships help students afford a trial at Vauclair.|Recruiters have a reason to visit schools outside their usual circuit.'],
'h-stake':[
'The size of your stake gives you the deciding vote.|The founders now have to bring major business decisions to you.',
'The founders can accept your money without giving up their vote.|You can introduce their clothes to your clients. The founders decide what comes next.',
'The founders can keep looking for another investor.|You retain your funds and have no say in their label.'],
'h-drops':[
'A separate team handles the short runs.|The workshop can finish the winter pieces while shops offer something new.',
'The entire team stays on the seasonal collection.|Clients get the traditional finish. They wait until the next season to buy.'],
'h-final-rope':[
'You stopped production long enough to change the poster and pay the artist.|People can now trace the image to the person who drew it.',
'The fee settles the claim in time for launch, but the preview falls through.|The illustrator earns a fee. Only Vauclair receives public credit.',
'Defending the print kept the exclusive preview. The artist still disputes the credit.|The illustrator’s post gives customers a second version of the story.'],
copy:[
'Posting the two images gave people a way to check who printed it first.|A magazine wants the story. You get to decide whose names it prints.',
'Challenging Vauclair gave its lawyers a reason to examine your own logo.|You now have two claims to resolve and less cash to spend on them.',
'Your regulars were ready to buy another design.|You have money for production. The question of who drew the first print stays open.'],
'public-echo':[
'You gave the journalist every name behind the print.|The crew can point to a public record of its work.',
'You gave the reporter one person to follow.|The magazine’s readers may assume you designed the shirt alone.',
'Anyone can now reproduce the drawing.|A fan can now wear your print without ever visiting your shop.'],
'legal-reply':[
'Both sides had something to lose by pressing their claims.|You can use your logo again. The original complaint ends here.',
'The artists’ group can help you answer the claim.|You can keep challenging the house without doing all the work alone.',
'Withdrawing the shirt limits what you have to spend on the dispute.|You need another design for the next run.'],
make:[
'The deposit secured a place at the Italian factory.|You will have to negotiate the size and cost of the next order.',
'Working with Luc keeps your selling price within reach.|If orders grow, the number of shirts he can print will matter.',
'The new price attracts buyers who use price as a sign of quality.|Regulars want to know what changed apart from the price.'],
mood:[
'The artist connects the clothes to a scene the editor already follows.|The collection can reach readers who follow art as well as fashion.',
'People recognize the original equipment in your design.|Customers can explain the idea to each other without a fashion review.',
'Putting an ordinary tool on a pedestal made the critic question what belongs there.|Fashion editors are now debating whether your wrench belongs in a jewellery case.'],
night:[
'People see the same shirts every week on the dance floor.|You now have a regular night where a sponsor could reach them.',
'Rafi’s audience can take a piece of the show home.|Before another run you need to settle who owns the designs.',
'Your first sample uses a drawing from the studio.|You need permission to use the original or a new design of your own.'],
'club-night':[
'Keeping the room small limits the ticket money.|You can give another new DJ a chance without consulting a sponsor.',
'The larger room puts the sponsor in front of a bigger crowd.|You can pay performers and have to share the publicity.'],
'tour-merch':[
'You and Rafi split ownership of the next tour collection.|You’ll need his agreement to include the shared designs in a future deal.',
'The fee compensates Rafi without transferring the designs.|Rafi gets paid whenever a shirt sells. You can reuse the drawing without another negotiation.'],
'flash-rights':[
'The artists get a share every time the licensed print sells.|You can put the original on a shirt under those terms.',
'Starting again leaves the first drawing with the artists.|Your collection can go ahead without licensing that drawing.'],
shelf:[
'Small runs let you sell directly whenever a batch is ready.|You set your own release dates and see who comes back.',
'The DJ and tattoo artist brought their own crowds to the same room.|Camille asks about hosting you next spring.',
'The store gets to choose where the clothes hang.|Store customers can find you, but luxury buyers may walk right past.'],
post:[
'You sent the remaining stock to paying customers.|A critic will have to judge the hoodie from a photograph.',
'You set aside stock that could have sold this week.|A critic now wants to see the next collection.',
'Paying for a second run let you serve buyers and the press.|You have less money available for Paris.'],
paris:[
'The audience you built at home gave buyers confidence in the show.|You’ll receive $3,000 from the orders after your next decision.',
'The showroom gave buyers time to look closely and write orders.|The boutiques will pay you $2,000 after your next decision.',
'You avoided the cost of travelling and sold directly to customers.|You can pay for samples now. You’ll have to find another way to get them in front of Paris buyers.'],
name:[
'An editor can now attach one face to the label.|Maya’s contribution is harder for readers to see.',
'The gallery introduced the work to editors outside the usual sales meetings.|You have a press contact who knows your paintings as well as your clothes.',
'You agreed to own the designs together.|The crew will sign for one season. You’ll need their consent for a longer deal.'],
'local-capacity':[
'The new equipment needs a trained operator.|Luc can take more orders once the apprentice is ready.',
'You split the work across two suppliers.|Luc can keep making your signature pieces.',
'You capped orders at the size of Luc’s workshop.|Future growth depends on how much he can print.'],
'italian-terms':[
'The factory charges more to make fewer pieces.|You risk less on unsold stock. Each shirt has to earn back more of the factory bill.',
'The distributor paid for the run in exchange for exclusive sales rights.|A deal with Vauclair will need the distributor’s permission.',
'Removing handwork makes a short run cheaper to produce.|Buyers will see a simpler version of the sample.'],
'crew-credit':[
'You gave Maya a vote on which designs go into production.|You’ll need Maya’s agreement before you can sell the shared designs.',
'Your payment settles the question of who owns the designs.|You can sell the designs she helped make. She won’t be there to design the next collection.',
'The crew now owns the work together.|A future buyer will need more than your signature to acquire those designs.'],
couture:[
'Showing workwear inside the store lets people compare the two floors.|The collection gets critics talking about who decides what counts as fashion.',
'The contrast between the hoodie and the presentation drew critics in.|Even the sceptics saw the rest of the collection.',
'Hand finishing is a sign of skill that fashion critics recognize.|You gain attention from the press while some regulars question the change.'],
'off-calendar':[
'Sharing rent made a room during fashion week affordable.|Other labels now want you to help decide who gets a rack.',
'The labels pooled their audiences online.|Customers can buy without waiting for the official show.',
'You left the decision with the people who issue invitations.|The Paris committee still decides when you can show.'],
collab:[
'The deal covers six pieces for a single season.|Another season would take a new agreement.',
'Your street following is strong enough for Vauclair to count on repeat orders.|Both names will stay on the clothes after the first season.',
'You kept the collection out of the house.|Vauclair’s customers will see the other label’s work in its shops.',
'Your distributor controls outside sales under the production agreement.|You’ll need fresh permission to sell through Vauclair next season.'],
'outside-deal':[
'The labels share the cost of bringing buyers into one room.|You can decide how the space is divided next season.',
'Another brand is paying for hours you could spend on your own pieces.|Your bills are covered, but your own buyers hear from you less often.',
'Customers finance each new run when they buy the last one.|Growth depends on how quickly each collection sells.'],
bomber:[
'A higher margin leaves more money from each sale.|Some of the people who wore the first jackets can’t afford this one.',
'Limited stock gives resellers a chance to charge more.|You control the first price. Resellers set the next one.',
'You kept the jacket within reach of your usual customers.|The next person through your door can buy the jacket at the same price as the first.'],
'funding-crisis':[
'Your suppliers agreed to wait for their money.|The $2,000 bill falls due at your final decision in 2020.',
'The distributor paid your bills in return for control over timing.|Future sales go toward the advance before you can use them.',
'Paid commissions cover bills while production stops.|A job at Vauclair is off the table while the label is on hold.'],
'partner-terms':[
'The payment transfers the rights to the shared pieces.|You can include the designs in a deal and must still credit the makers.',
'The agreement separates your own work from the shared collection.|You can now sell control of the label without transferring the shared designs.',
'Your partners still have a vote over the shared work.|You can’t hand over control or take the Vauclair job.'],
'partner-counter':[
'You narrowed the deal to designs that belong to you.|Your partners keep their say over the pieces you made together.',
'Your partners want to keep approving the work you made together.|Selling control and taking the Vauclair job are off the table.'],
offer:[
'The house wants the audience you built and the fashion credibility you earned.|Your label stays yours. At Vauclair, even a new shoulder line will need the cutters’ support.',
'You chose to keep your time for the label.|Your existing agreements still determine which designs you control.'],
'quiet-season':[
'The commission pays for work that carries a client’s name.|You have another month in the studio and no new orders of your own.',
'You paid for samples before buyers committed to the collection.|Until a buyer orders, you have to cover the cost of the samples yourself.',
'Local makers came to work with you as well as to shop.|You can keep making pieces on a small scale.'],
'no-offer':[
'The independent shops can take small quantities.|You can pay the printer without waiting for a department store order.',
'Commissions take time away from your own releases.|You can pay the rent. The next time buyers call, you may have nothing new to show.',
'You paid for a new collection before knowing what would sell.|More people see your work and you have less cash to cover a slow season.'],
stake:[
'A majority stake gives the buyer control over the business.|The new board can reject designs you want to produce.',
'The investor bought less than half of the company.|You can turn down the group’s suggestions. Earlier agreements still apply.',
'Your new partners have a financial stake in the collection.|You gave up $1,000 in funding to choose what to make before showing samples to buyers.',
'You kept ownership by declining outside money.|Your next run depends on cash and sales.'],
heritage:[
'The workshop kept the shape that buyers recognize.|Your influence is harder to see in the finished jacket.',
'The workshop trusts that your customers will follow you to Vauclair.|You can adapt a cut that Vauclair’s clients have recognized for twenty years.'],
story:[
'The article overlooks the people who helped you.|The cutters want to review your changes before you make them.',
'You explained who chooses the designers for the Paris shows.|The workshop trusts you to give collaborators credit and gives you more room to experiment.',
'You used the interview to introduce two new designers.|The cutters trust you to make room for other people’s ideas. They let you take the lead at the next fitting.'],
forward:[
'You paid for training and offered your time.|When the course ends, both will need someone willing to give them a first job.',
'The client’s deadline takes the hours you would have spent teaching.|The fee covers studio time. The young designer leaves without a mentor.',
'You hired other people to develop the prints.|With a team you can develop more prints. You also decide which newcomers get their first work into shops.'],
'showroom-selection':[
'Reserved spaces protect newcomers from being crowded out.|Newcomers can show their work before they have a sales record.',
'Established sellers bring in enough orders to pay you a commission.|New designers need a sales record before they can get a rack.',
'A draw takes the choice out of the founders’ hands.|Lesser-known labels have the same chance of getting a rack as the best sellers.'],
'reverse-rope':[
'The retailer needed the shirts before the new print run could be ready.|A customer who likes the drawing can now find the artist and commission work directly.',
'The private payment settles the fee alone.|The launch stays on schedule and the illustrator remains unnamed.',
'The legal review allowed the launch without an agreement.|Customers can now compare the artist’s drawing with your print.'],
'access-rope':[
'You shared a contact you had to earn yourself.|She can show her clothes directly to a buyer. An order still depends on the samples.',
'Splitting the rent lowers the cost of a first show.|She can show buyers her work without an invitation.',
'You kept the appointment that pays for your time.|The designer will have to find another way to reach the buyers.']
};
export function consequence(s,h){
 const [key,i]=h.choice.split('.');
 let [why,impact]=notes[key][Number(i)-1].split('|');
 const f=s.flags,has=id=>s.history.some(x=>x.choice===id);
 if(h.choice==='h-coalition.2'&&!f.joint_mandate) [why,impact]=['Shared approval needs Marketing and one more director.','You can negotiate for one season. Interviewing the streetwear designer will take another vote.'];
 if(h.choice==='h-board-review.1'&&!f.renewed_mandate) [why,impact]=['An open search requires Marketing and a second director.','Only the workshop veteran and the couture designer remain eligible.'];
 if(h.choice==='h-hire.1') why=f.joint_mandate?'Your 2017 agreement already gave you authority to interview the streetwear designer.':'The board’s hiring vote put the independent designer on your shortlist.';
 if(h.choice==='h-collab.2')why='The board agreed to shared control before you met the founder.';
 if(h.choice==='paris.1'&&!f.credible_runway)[why,impact]=['The label hadn’t built enough street recognition to persuade the critics.','The runway brings no orders to pay for the next collection.'];
 if(h.choice==='post.1'&&h.effects.cr===3)why='People recognized your label from Rafi’s tour. They passed the photograph along.';
 if(h.choice==='collab.2'&&!f.collab)[why,impact]=['The house isn’t confident enough of your following to commit every season.','There is no deal and no payment from Vauclair.'];
 if(h.choice==='heritage.2'&&!(h.effects.au>0))[why,impact]=['The workshop doubts enough customers will follow you to the house.','The workshop can still overrule you on the shape of a jacket.'];
 if(h.choice==='partner-terms.1'&&f.partner_refused)[why,impact]=[f.rafi_partner?'You and Rafi agreed to share the tour designs. He still wants a vote.':'You asked the first magazine to feature you alone. After the solo cover, Maya stayed because you promised to share decisions.','You can exclude the shared work or walk away from the deal.'];
 if(h.choice==='offer.2'&&f.rights_preserved)why='You agreed to let your partners keep their vote on the shared designs.';
 if(h.choice==='bomber.1'&&has('make.3'))why='You already raised the price of the local tees. Regulars now face another increase.';
 if(h.scene==='name'&&h.finance?.entries.some(e=>e.amount>0))why+=' The money coming in is from your earlier Paris '+(has('paris.2')?'showroom':'runway')+' orders.';
 if(['partner-terms.3','partner-counter.2'].includes(h.choice)){
  const closed=s.flags.paused_label||s.history.slice(0,s.history.indexOf(h)).some(x=>x.scene==='no-offer');
  impact=closed?'You can sell a minority share. You can’t sell control of the label.':'You can sell a minority share. A takeover or a move to Vauclair would break the agreement.';
 }
 if(h.choice==='funding-crisis.3'&&s.history.some(x=>x.scene==='no-offer'))impact='You’ll be paid for client work while your own collection is on hold.';
 if(h.choice==='partner-terms.2'||h.choice==='partner-counter.1'){
  const closed=f.paused_label||s.history.slice(0,s.history.indexOf(h)).some(x=>x.scene==='no-offer');
  impact=closed?'You can sell control of the label without transferring the shared designs.':'You can take a Vauclair job or sell control of the label without handing over the shared designs.';
 }
 if(h.carry){
  const reasons={
   'Guest designers':has('h-street-look.2')?'The skate designer you hired in 2011 brought customers to the launch.':'The makers you invited to curate the archive brought their own customers.',
   'Outlet logo':'When you kept the same logo at the outlets, two retailers began questioning your prices. They cut their orders.',
   'Workshop capacity':'You added hoodies and then a permanent partnership. With both lines on the same machines, the cutters skipped a finishing step.',
   '2016 trial':'The shop kept names from your 2016 trial. Those buyers came back with friends.',
   '2017 pop-ups':'The pop-ups ended after one season in 2017. Some customers now buy only from the other label.',
   '2017 partnership':'You agreed to a permanent joint line in 2017. Customers now return with friends.',
   'Apprentice training':'The apprentices you trained in 2015 knew how to keep the familiar shoulder detail in a new cut.',
   'Committee seats':'Designers you gave a vote on the committee shared the scholarship call with their networks.'
  };
  why=h.carry.items.map(item=>reasons[item.label]||item.text).join(' ');
 }
 if(h.scene==='reverse-rope'&&f.cd)why=h.choice==='reverse-rope.1'?'Vauclair covers the reprint and the fee. Your bonus depended on meeting the delivery date.':'Vauclair keeps the sales revenue and covers its own costs. Your studio receives your bonus for meeting the deadline.';
 if(h.choice==='showroom-selection.3'&&f.cd)impact='The draw leaves a buyer’s favourite label off the list. Vauclair asks to review your next design before you send it to production.';
 return {why,impact};
}


const followUp=new Set([
 'name.3','story.1','story.2','story.3','copy.1','copy.2','make.1','make.2','night.3','post.2','post.3','paris.1','paris.2',
 'local-capacity.3','italian-terms.2','italian-terms.3','crew-credit.1','crew-credit.3',
 'funding-crisis.1','funding-crisis.2','funding-crisis.3','partner-terms.1','partner-terms.2',
 'partner-counter.1','partner-counter.2','offer.1','quiet-season.2','stake.1','stake.4',
 'access-rope.1','reverse-rope.1'
]);
export function showImpact(h){
 return followUp.has(h.choice)||(h.choice==='heritage.2'&&!(h.effects.au>0));
}
