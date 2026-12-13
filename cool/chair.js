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
 'h-outlet-pressure.1':[2,'Now my cutters can give the main collection their full attention.'],
 'h-outlet-pressure.2':[1,'How do I defend our boutique price when the bag across town carries the same initials?'],
 'h-street-look.1':[0,'The editors loved the show. The skaters are passing around a photo of the original.'],
 'h-street-look.2':[0,'He’s introducing us to people who never took our calls.'],
 'h-street-look.3':[1,'Our clients recognized every cut. How many of their children came to see it?'],
 'h-monogram.1':[1,'That letter protects our initials. I doubt the skaters will take our next call.'],
 'h-monogram.2':[0,'They’re wearing our initials without us paying for a campaign.'],
 'h-monogram.3':[2,'We bought the boards. Did anyone invite the people who made them?'],
 'h-archive.1':[0,'The makers brought their friends. Some had never set foot in Vauclair.'],
 'h-archive.2':[2,'Who will tell us how the boards were made if we keep them locked away?'],
 'h-generation-gap.1':[0,'I recognize the names in the appointment book. I want to see their children here too.'],
 'h-generation-gap.2':[0,'His fans shared the campaign. Now I want to see how many come into the shop.'],
 'h-generation-gap.3':[0,'We have their email addresses. Let’s see who comes back for the next collection.'],
 'h-paris.1':[1,'We kept our place on the calendar. The buyers are slipping out between shows.'],
 'h-paris.2':[0,'Next season we’ll be competing for the very same buyers.'],
 'h-paris.3':[1,'The review can tell us who gets left out. The same committee still chooses the shows.'],
 'h-sweatshirt.2':[0,'That reserve buys me time to build an audience. I still need buyers.'],
 'h-committee.1':[0,'The new members know designers our recruiters have never met.'],
 'h-committee.2':[2,'A separate show gives me time to plan. We can take on another collection.'],
 'h-committee.3':[0,'Buyers are finding new talent at shows we left off the calendar.'],
 'h-official.1':[1,'Our private clients can plan their visits. What about the people who want new clothes every week?'],
 'h-official.2':[0,'I’ll keep the names of the shoppers who came back for a second release.'],
 'h-official.3':[0,'Other houses are learning what sells while we wait.'],
 'h-coalition.1':[0,'I’ll ask our stores how many shoppers would come back for another collection.'],
 'h-coalition.3':[1,'When we choose our next director, I’ll expect Vauclair to keep that same authority.'],
 'h-collab.1':[0,'When the pop-ups close, what will bring those shoppers back?'],
 'h-collab.2':[2,'Two collections every season. I need to plan the cutting schedule now.'],
 'h-collab.3':[0,'Our rival gets the launch and the audience that comes with it.'],
 'h-bomber.2':[1,'If anyone can buy the jacket, why would our best clients book a private fitting?'],
 'h-board-review.2':[2,'I’ll bring the veteran and the couture designer in to meet my team.'],
 'h-hire.2':[2,'The cutters trust one of their own. Now we need to get the new collection noticed.'],
 'h-hire.3':[1,'The press knows the name. Will our regulars recognize the clothes?'],
 'h-codes.1':[2,'The shoulder is the first thing our clients check in the mirror.'],
 'h-codes.2':[2,'Let’s put the new cut on a client before we decide what survives.'],
 'h-stake.2':[1,'We can introduce the founders to our clients. They still decide what to make.'],
 'h-stake.3':[0,'We kept the money. Someone else may get the first look at their next collection.'],
 'h-story.1':[0,'Who gets a first interview here next year?'],
 'h-story.2':[0,'I’ll send our recruiters to the schools we used to pass over.'],
 'h-drops.1':[2,'As long as nobody takes my cutters off the winter coats, we can do both.'],
 'h-drops.2':[2,'We can finish every seam by hand. Can our customers wait until next season?'],
 'h-final-rope.1':[0,'Now everyone who sees the poster can find the artist.'],
 'h-final-rope.2':[1,'We settled the fee. Anyone looking at the poster still sees only our name.'],
 'h-final-rope.3':[0,'Customers can compare the two drawings for themselves now.']
};
export function reply(h,text){
 const v=voices[h.choice];if(!v)return '';
 const [i,line]=v,[name,job]=team[i];
 return '<aside class="director-reply">'+(text?'':head(i))+'<div><b>'+name+' · '+job+'</b><p>“'+line+'”</p></div></aside>';
}

