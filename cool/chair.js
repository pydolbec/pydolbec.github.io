import {story} from './content.js';
import {head,team} from './directors.js';
import {meetingsFor} from './board.js';

const dimensions=[['co','Cultural relevance','Relevance'],['ex','Exclusivity','Exclusivity']];
const level=(key,n)=>n>=9?(key==='co'?'In demand':'Rare'):n>=6?'Strong':n>=4?'Fragile':'Low';
export function gauges(s){
 return dimensions.map(([key,label,short])=>{
  const n=s.resources[key],status=level(key,n);
  return '<span class="gauge" title="'+label+' · '+status+'. Reach the gold mark to meet your goal."><span><b>'+short+'</b><em>'+status+'</em></span><i aria-hidden="true"><i style="width:'+n/story.max*100+'%"></i></i></span>';
 }).join('');
}
export function movement(h){
 const changes=dimensions.map(([key,label])=>{
  const d=h.change[key];
  return d?'<span class="'+(d>0?'gain':'loss')+'">'+label+' '+(d>0?'↑':'↓')+'</span>':'';
 }).join('');
 return '<div class="movement" aria-label="Change in both audiences">'+(changes||'<span>Relevance and exclusivity held steady</span>')+'</div>';
}
export function mandate(s){
 if(s.role!=='house')return '';
 const r=s.resources,f=s.flags;
 const power=f.joint_council?'The director and workshop decide together.':f.director_mandate?'The director has the final say.':f.atelier_veto?'The workshop can veto design changes.':r.ct-(s.history.at(-1)?.effects.ct||0)>=3?'Vauclair’s existing leadership decides.':'The new menswear director has more freedom.';
 return '<section class="mandate"><h2>Your ten-year mandate</h2><dl><dt>Attract younger buyers</dt><dd>'+(r.co>=6?'Achieved':'Fell short')+'</dd><dt>Keep Vauclair exclusive</dt><dd>'+(r.ex>=6?'Achieved':'Fell short')+'</dd></dl><div><b>Creative control</b> · '+power+'</div></section>';
}
export function boardResult(s,text){
 const m=meetingsFor(s).at(-1);
 if(!m?.proposed)return '';
 return '<aside class="meet-first roll-call"><h2>'+m.subject+' · '+m.status+'</h2><div class="roster">'+m.positions.map(({name,job,yes,why},i)=>'<div>'+(text?'':head(i))+'<p><b>'+name+' · '+job+' <span class="stance '+(yes?'for':'against')+'">'+(yes?'Yes':'No')+'</span></b>“'+why+'”</p></div>').join('')+'</div></aside>';
}
// Directors respond to what the player did. A response is not a ballot.
const voices={
 'h-outlet-pressure.1':[1,'Now our boutique clients can tell at a glance which bags we make for the outlets.'],
 'h-outlet-pressure.2':[1,'How do I defend our boutique price when the bag across town carries the same initials?'],
 'h-street-look.1':[2,'My cutters can copy a sleeve from a photo. I’d rather ask the skaters why they cut it that way.'],
 'h-street-look.2':[2,'He showed us where the jacket pulls when he skates. We’re cutting the sleeve again.'],
 'h-street-look.3':[2,'My apprentices know how to make that coat now. When do they get to try a cut of their own?'],
 'h-monogram.1':[1,'That letter protects our initials. I doubt the skaters will take our next call.'],
 'h-monogram.2':[1,'What do I tell a client who paid for an exclusive pattern and just saw it on a skateboard?'],
 'h-monogram.3':[1,'A board in our archive tells future designers where the idea came from. Whose name goes on the label?'],
 'h-archive.1':[2,'One of the makers showed my apprentices how she layers the colours. They want to try it on silk.'],
 'h-archive.2':[2,'I can see the layers of paint. I’d like to ask the makers how they keep the colours from bleeding.'],
 'h-generation-gap.1':[0,'I recognize the names in the appointment book. I want to see their children here too.'],
 'h-generation-gap.2':[0,'His fans shared the campaign. Now I want to see how many come into the shop.'],
 'h-generation-gap.3':[0,'We have their email addresses. Let’s see who comes back for the next collection.'],
 'h-paris.1':[1,'We kept our place on the calendar. The buyers are slipping out between shows.'],
 'h-paris.2':[1,'We used to be the reason buyers came to Paris. Now we have to earn a spot in their day.'],
 'h-paris.3':[1,'The review can tell us who gets left out. The same committee still chooses the shows.'],
 'h-sweatshirt.2':[0,'That reserve buys me time to build an audience. I still need buyers.'],
 'h-committee.1':[1,'Next year, a designer we once turned away could help decide who gets a show in Paris.'],
 'h-committee.2':[2,'A separate show gives me time to plan. We can take on another collection.'],
 'h-committee.3':[1,'We still decide who gets a slot. We can’t decide which shows the buyers attend.'],
 'h-official.1':[0,'Our regulars know when to come back. What do I tell someone who wants the jacket today?'],
 'h-official.2':[0,'I’ll keep the names of the shoppers who came back for a second release.'],
 'h-official.3':[0,'Other houses are learning what sells while we wait.'],
 'h-coalition.1':[1,'Ask Nora how many of those shoppers would come back for Vauclair alone.'],
 'h-coalition.3':[1,'When we choose our next director, I’ll expect Vauclair to keep that same authority.'],
 'h-collab.1':[0,'When the pop-ups close, what will bring those shoppers back?'],
 'h-collab.2':[2,'Two collections every season. I need to plan the cutting schedule now.'],
 'h-collab.3':[0,'Our rival gets the launch and the audience that comes with it.'],
 'h-bomber.2':[1,'If anyone can buy the jacket, why would our best clients book a private fitting?'],
 'h-board-review.2':[2,'I’ll bring the veteran and the couture designer in to meet my team.'],
 'h-hire.2':[0,'Our workshop knows the new director. How do I introduce the work to people who’ve never shopped here?'],
 'h-hire.3':[0,'We’ve got the fashion pages. I want to know who comes through the doors on Saturday.'],
 'h-codes.1':[2,'The shoulder is the first thing our clients check in the mirror.'],
 'h-codes.2':[2,'Let’s put the new cut on a client before we decide what survives.'],
 'h-stake.2':[1,'We can introduce the founders to our clients. They still decide what to make.'],
 'h-stake.3':[1,'We kept our money. If a rival buys in, they’ll get the first look at the next collection.'],
 'h-story.1':[0,'Who gets a first interview here next year?'],
 'h-story.2':[0,'I’ll send our recruiters to the schools we used to pass over.'],
 'h-drops.1':[2,'As long as nobody takes my cutters off the winter coats, we can do both.'],
 'h-drops.2':[2,'We can finish every seam by hand. Can our customers wait until next season?'],
 'h-final-rope.1':[1,'We gave up our launch date. Now the artist can stand beside us when the campaign opens.'],
 'h-final-rope.2':[1,'We settled the fee. Anyone looking at the poster still sees only our name.'],
 'h-final-rope.3':[1,'Our lawyers cleared the poster. Clients are asking me why the two drawings look so alike.']
};
// Link the director’s response to a decision already made, including after resume.
function reaction(s,h){
 const chose=id=>s.history.some(step=>step.choice===id);
 if(h.choice==='h-monogram.1'&&chose('h-street-look.1'))return [1,'We borrowed a skate label’s look last year. Now our lawyers are telling them to leave our initials alone.'];
 if(h.choice==='h-monogram.2'&&chose('h-street-look.2'))return [1,'We paid a skate designer last year. What if buyers think we signed off on these boards too?'];
 if(h.choice==='h-committee.2'&&chose('h-sweatshirt.3'))return [1,'The new labels have a show of their own. Our committee still decides who gets on the main calendar.'];
 if(h.choice==='h-committee.1'&&chose('h-sweatshirt.1'))return [2,'Our cutters are learning to make streetwear. Now someone on the committee understands how much work goes into a hoodie.'];
 if(h.choice==='h-committee.3'&&chose('h-sweatshirt.1'))return [2,'You’ve asked us to make hoodies. Why shut streetwear designers out of the committee?'];
 if(h.choice==='h-final-rope.1'&&chose('h-story.2'))return [2,'If we want those students to trust us with their sketches, they need to see the artist’s name.'];
 if(h.choice==='h-final-rope.3'&&chose('h-story.2'))return [2,'What do I tell a scholarship applicant who asks whether we’ll put their name on their work?'];
 return voices[h.choice];
}
export function reply(s,h,text){
 const v=reaction(s,h);if(!v)return '';
 const [i,line]=v,[name,job]=team[i];
 return '<aside class="director-reply">'+(text?'':head(i))+'<div><b>'+name+' · '+job+'</b><p>“'+line+'”</p></div></aside>';
}

