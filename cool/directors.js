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
 return '<p>You chair Vauclair. Most decisions are yours. You can recruit from other fashion houses. At Vauclair, sharing control or adding the streetwear designer to the shortlist requires a vote.</p>'+directors(s,textMode)+'<p><b>How a proposal passes</b></p><p>Nora must back it because she has to show stores there is demand. You also need André or Colette. Your earlier decisions shape all three votes.</p>';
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
  :f.board_veto?'The board still has final approval. I doubt he’d take the job on those terms.':f.shared_outlet_identity&&r.ex<6?'We sell our initials at a discount. Clients question our prices.':'Clients say our clothes no longer feel exclusive enough.';
 const craft=!v.atelier?'My cutters are fully booked. We can’t take on more work.':
  picked(s,'h-sweatshirt.3')?'The apprentices you trained can help us make the samples.':
  picked(s,'h-outlets.2')?'You closed the outlets. My team can focus on the main line.':
  f.segmented_outlets?'Separating the outlet line protected my team’s time.':
  f.separate_showcase?'The separate showcase gives us room to plan the work.':'Our regular clients value the time we spend on each piece. I can make room.';
 return team.map(([name,job],i)=>({name,job,yes:[v.marketing,v.strategy,v.atelier][i],why:[sales,strategy,craft][i]}));
}
export function votePanel(s){
 const hire=s.current==='h-board-review';
 const rule=hire?'Approval adds the streetwear designer to the shortlist. Colette gets training for her team and a seat at design reviews. You choose whom to hire.':'Approval lets you offer a permanent deal and interview the streetwear designer next year. If the vote fails, you can still offer one season.';
 return '<section class="tally vote-panel" aria-label="Before the vote"><div class="vote-heading"><b>What a vote changes</b><button data-board="votes">Hear the directors →</button></div><p class="vote-rule">'+rule+'</p><p class="vote-rule"><b>You need Nora and one other director, either André or Colette.</b></p></section>';
}
export function hearing(s,text){
 const hire=s.current==='h-board-review', r=s.resources,f=s.flags;
 const evidence=positions(s);
 // Trace a position to a real earlier decision, without predicting a ballot.
 const last=(key,sign)=>s.history.findLast(h=>Math.sign(h.change?.[key])===sign);
 const trace=(key,yes)=>{
  const prior=last(key,yes?1:-1);
  if(!prior)return '';
  return prior.year+' · '+prior.label;
 };
 const sources=[
  f.review_commissioned&&hire&&r.co<5&&!picked(s,'h-sweatshirt.2')?'2017 · Study of demand':
   picked(s,'h-sweatshirt.2')&&r.co<5?'2015 · Partnership fund':
   picked(s,'h-collab.1')&&r.co>=5?'2017 · One-season partnership':
   picked(s,'h-sweatshirt.1')&&r.co>=5?'2015 · Luxury hoodies':
   picked(s,'h-generation-gap.3')&&r.co>=5?'2013 · Pop-up campaign':trace('co',evidence[0].yes),
  f.board_veto?'2017 · Board veto':f.review_commissioned&&r.co>=6?'2017 · Study of demand':f.shared_outlet_identity&&r.ex<6?'Outlet monogram':trace('ex',evidence[1].yes),
  picked(s,'h-sweatshirt.3')?'2015 · Apprentice training':picked(s,'h-outlets.2')?'2010 · Outlet closures':f.segmented_outlets?'Separate outlet brand':f.separate_showcase?'2015 · Separate showcase':evidence[2].yes?'Private fittings':'Workshop capacity'
 ];
 return '<p>' + (hire?'What shaped the shortlist debate':'Why the directors might share control')+'</p><div class="roster">'+evidence.map(({name,job,why},i)=>'<div>'+(text?'':head(i))+'<p><b>'+name+' · '+job+'</b>'+(sources[i]?'<em>'+sources[i]+'</em><br>':'')+'“'+why+'”</p></div>').join('')+'</div>';
}
