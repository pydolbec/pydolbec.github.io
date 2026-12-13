import {story,HOUSE_ART} from './content.js';
import {OTS} from './engine.js';
import {isMeeting,positions,directorGuide} from './directors.js';

// Each position belongs to the moment before the chair acted. Later choices may change all three.
export function meetingsFor(state){
 const meetings=[];
 if(state?.role!=='house')return meetings;
 const then=OTS.init(story,'house');
 for(const entry of [...state.history,null]){
  if(isMeeting(then.current)){
   const hiring=then.current==='h-board-review';
   const proposed=entry?.choice===(hiring?'h-board-review.1':'h-coalition.2');
   const votes=OTS.boardVotes(then);
   const status=!entry?'Current proposal':!proposed?'No vote called':votes.passed?'Approved':'Rejected';
   let outcome;
   if(!entry)outcome=votes.passed?'You have the votes if you put this proposal forward.':votes.marketing?'Nora needs a second director to back the proposal.':'The proposal needs Nora’s support to pass.';
   else if(entry.choice==='h-coalition.1')outcome='You authorized talks for one season and asked for a study of demand. The directors gave their views on shared control, but you didn’t put it to a vote.';
   else if(entry.choice==='h-coalition.3')outcome='You reserved final approval for the board. You didn’t ask the directors to share control with the label.';
   else if(entry.choice==='h-board-review.2')outcome='You limited the search to established designers. The board didn’t need to vote on an outsider.';
   else if(hiring)outcome=votes.passed?'The board allowed you to interview the independent designer. The appointment was still your decision.':'The board limited the shortlist to the workshop veteran and the couture designer.';
   else outcome=votes.passed?'Both teams could approve designs. This vote also let you interview an outsider for menswear, so no separate hiring vote was needed.':'The board allowed talks for one season only. An outside hire would require a second meeting.';
   meetings.push({year:then.year,subject:hiring?'Interview the streetwear designer':'Share creative control',status,outcome,positions:positions(then),proposed});
  }
  if(entry)OTS.choose(story,then,entry.choice);
 }
 return meetings;
}
function minutes(m,text){
 const rows=m.positions.map(({name,job,yes,why},i)=>
  '<div>'+(text?'':'<span class="portrait portrait-'+i+'" aria-hidden="true"><img src="'+HOUSE_ART['h-coalition'].src+'" alt=""></span>')+
  '<p><b>'+name+' · '+job+' <span class="stance '+(yes?'for':'against')+'">'+(m.proposed?(yes?'Yes':'No'):(yes?'In favour':'Against'))+'</span></b>“'+why+'”</p></div>').join('');
 return '<section class="minutes"><h3>'+m.year+' · '+m.subject+'</h3><p class="board-outcome"><b>'+m.status+'</b> '+m.outcome+'</p>'+
 '<p class="rule">Approval requires Nora (Marketing) plus André (Strategy) or Colette (Workshop).</p><div class="roster">'+rows+'</div></section>';
}
export function boardBook(state,text,view){
 const meetings=meetingsFor(state),last=meetings.at(-1);
 const selected=view||String(last?.year||'guide');
 const ticket=(id,label)=>'<button data-minutes="'+id+'" aria-pressed="'+(String(id)===selected)+'">'+label+'</button>';
 const switcher=meetings.length?'<div class="board-tabs" role="group" aria-label="Board records">'+ticket('guide','Directors')+meetings.map(m=>ticket(m.year,m.year+(m.year===2017?' · Partnership':' · Hiring'))).join('')+'</div>':'';
 const chosen=meetings.find(m=>String(m.year)===selected);
 const intro=directorGuide(state,text)+(last?'':'<p class="rule">Your first meeting is in 2017. Until then, your choices shape the directors’ positions. Come back here to see each meeting as you reach it.</p>');
 return '<div class="board-book">'+switcher+(chosen?minutes(chosen,text):intro)+'</div>';
}
