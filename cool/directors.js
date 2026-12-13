import {OTS} from './engine.js';
import {HOUSE_ART} from './content.js';

export const team=[
 ['Nora','Marketing','Can I show the stores that new customers will buy the clothes?'],
 ['André','Strategy','What will our private clients still come to us for?'],
 ['Colette','Workshop','Who will cut the samples while we finish the orders we already have?']
];
const speakerNames=Object.fromEntries(team.map(([name,job])=>[job.toUpperCase()+' DIRECTOR',name+' · '+job]));
export const speaker=label=>speakerNames[label]||label;
export const isMeeting=id=>id==='h-coalition'||id==='h-board-review';
export const head=i=>'<span class="portrait portrait-'+i+'" aria-hidden="true"><img alt="" src="'+HOUSE_ART['h-coalition'].src+'"></span>';
const picked=(s,k)=>s.history.some(h=>h.choice===k);
export function directors(s,textMode,first=false){
 const lines=first ? [
 'I need to know who will buy their first Vauclair piece.',
 picked(s,'h-outlets.2')?'Now our boutique clients have a reason to pay full price.':'What do I tell a client who saw our initials at half price?',
 picked(s,'h-outlets.2')?'Closing the outlets frees my cutters for the main collection.':'I want a clear line between the discount range and our work.'
 ]:team.map(t=>t[2]);
 return '<div class="roster">'+team.map(([name,job],i)=>'<div>'+(textMode?'':head(i))+'<p><b>'+name+' · '+job+'</b>“'+lines[i]+'”</p></div>').join('')+'</div>';
}
export function directorGuide(s,textMode){
 return '<p>You chair Vauclair. Most decisions are yours. You need the board’s approval to share control of the main collection or interview a director from outside high fashion.</p>'+directors(s,textMode)+'<p><b>How a proposal passes</b></p><p>Nora must back it because she has to show stores there is demand. You also need André or Colette. Your earlier decisions shape all three votes.</p>';
}
// Explain the vote returned by the engine, including the two different uses of a market review.
export function positions(s){
 const v=OTS.boardVotes(s),f=s.flags,r=s.resources;
 const sales=v.marketing ?
  r.co>=5?(picked(s,'h-collab.1')?'The pop-ups went well. I’d like to meet the designer.':picked(s,'h-sweatshirt.1')?'The hoodies brought young buyers into our shops.':picked(s,'h-generation-gap.3')?'We can reach the people who signed up at the pop-ups.':'Our stores see enough demand from new buyers.'): 
  picked(s,'h-sweatshirt.2')?'You saved the perfume and handbag profits. We can afford a slow start.':'The study you ordered shows enough demand to take a chance.'
  :f.review_commissioned?'Even after the study, I can’t promise the stores enough buyers.':picked(s,'h-sweatshirt.2')?'The money you set aside helps. We still have too few buyers.':'Too few new customers are coming to our stores.';
 const strategy=v.strategy ?
  f.review_commissioned&&r.co>=6?'The study you ordered gives me confidence in this audience.':'Clients still seek us out for pieces they can’t find elsewhere.'
  :f.board_veto?'You kept final approval with us. I need stronger demand to give it up.':f.shared_outlet_identity&&r.ex<6?'We sell our initials at a discount. Clients question our prices.':'Clients say our clothes no longer feel exclusive enough.';
 const craft=!v.atelier?'My cutters are fully booked. We can’t take on more work.':
  picked(s,'h-sweatshirt.3')?'The apprentices you trained can help us make the samples.':
  picked(s,'h-outlets.2')?'You closed the outlets. My team can focus on the main line.':
  f.segmented_outlets?'Separating the outlet line protected my team’s time.':
  f.separate_showcase?'The separate showcase gives us room to plan the work.':'Our regular clients value the time we spend on each piece. I can make room.';
 return team.map(([name,job],i)=>({name,job,yes:[v.marketing,v.strategy,v.atelier][i],why:[sales,strategy,craft][i]}));
}
export function votePanel(s,text){
 const v=OTS.boardVotes(s),hire=s.current==='h-board-review';
 const subject=hire?'Interview the streetwear designer':'Share creative control';
 const verdict=v.passed?'You have the votes':v.marketing?'One more vote needed':'Marketing’s vote is required';
 return '<section class="tally vote-panel" aria-label="Board vote"><div class="vote-heading"><b>Vote · '+subject+'</b><button data-board="votes">Hear the directors</button></div><p class="vote-rule">You need Marketing and either Strategy or the Workshop.</p><div class="ballots">'+positions(s).map(({name,job,yes,why},i)=>
  '<div class="ballot '+(yes?'supports':'opposes')+'">'+(text?'':head(i))+'<div><span><span class="vote-name">'+name+' · </span>'+job+' <b>'+(yes?'Yes':'No')+'</b></span><small>'+why+'</small></div></div>').join('')+'</div><div class="verdict">'+verdict+'</div></section>';
}
export function hearing(s,text){
 return '<p>'+(s.current==='h-coalition'?'Only the proposal to share creative control requires a vote. You can authorize one season yourself.':'You need permission to interview a candidate from outside high fashion. Choosing the director comes later.')+'</p><div class="roster">'+positions(s).map(({name,job,yes,why},i)=>'<div>'+(text?'':head(i))+'<p><b>'+name+' · '+job+' · '+(yes?'Yes':'No')+'</b>“'+why+'”</p></div>').join('')+'</div><p>Marketing must support the proposal, along with Strategy or the Workshop.</p>';
}

