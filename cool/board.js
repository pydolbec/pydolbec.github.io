import {story,HOUSE_ART} from './content.js';
import {OTS} from './engine.js';
import {reactions} from './responses.js';
import {team,head,isMeeting,positions,directorGuide} from './directors.js';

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
   if(!entry)outcome='You haven’t called a vote. These are the directors’ concerns.';
   else if(entry.choice==='h-coalition.1')outcome='You authorized talks for one season and asked for a study of demand. The directors gave their views on shared control, but you didn’t put it to a vote.';
   else if(entry.choice==='h-coalition.3')outcome='You reserved final approval for the board. You didn’t ask the directors to share control with the label.';
   else if(entry.choice==='h-board-review.2')outcome='You limited the search to established designers. The board didn’t need to vote on adding the streetwear designer.';
   else if(hiring)outcome=votes.passed?'The board allowed you to interview the independent designer. The appointment was still your decision.':'The board limited the shortlist to the workshop veteran and the couture designer.';
   else outcome=votes.passed?'Both teams could approve designs. This vote also let you interview the streetwear designer, so no separate hiring vote was needed.':'The board allowed talks for one season only. Adding the streetwear designer to the shortlist would require another vote.';
   meetings.push({year:then.year,subject:hiring?'Interview the streetwear designer':'Share creative control',status,outcome,positions:positions(then),proposed});
  }
  if(entry)OTS.choose(story,then,entry.choice);
 }
 return meetings;
}
function minutes(m,text){
 const rows=m.positions.map(({name,job,yes,why},i)=>
  '<div>'+(text?'':'<span class="portrait portrait-'+i+'" aria-hidden="true"><img src="'+HOUSE_ART['h-coalition'].src+'" alt=""></span>')+
  '<p><b>'+name+' · '+job+(m.proposed?' <span class="stance '+(yes?'for':'against')+'">'+(yes?'Yes':'No')+'</span>':'')+'</b>“'+why+'”</p></div>').join('');
 return '<section class="minutes"><h3>'+m.year+' · '+m.subject+'</h3><p class="board-outcome"><b>'+m.status+'</b> '+m.outcome+'</p>'+
 '<p class="rule">Approval requires Nora (Marketing) plus André (Strategy) or Colette (Workshop).</p><div class="roster">'+rows+'</div></section>';
}
export function boardBook(state,text,view){
 const meetings=meetingsFor(state),last=meetings.at(-1),record=supportRecord(state);
 const selected=view||String(last?.year||'guide');
 const ticket=(id,label)=>'<button data-minutes="'+id+'" aria-pressed="'+(String(id)===selected)+'">'+label+'</button>';
 const switcher=record[0].entries.length||meetings.length?'<div class="board-tabs" role="group" aria-label="Board records">'+ticket('support','Board support')+ticket('guide','Directors')+meetings.map(m=>ticket(m.year,m.year+(m.year===2017?' · Partnership':' · Hiring'))).join('')+'</div>':'';
 const chosen=meetings.find(m=>String(m.year)===selected);
 const intro=directorGuide(state,text)+(last?'':'<p class="rule">Your first meeting is in 2017. Until then, your choices shape the directors’ positions. Come back here to see each meeting as you reach it.</p>');
 return '<div class="board-book">'+switcher+(selected==='support'&&record[0].entries.length?supportView(record,text):chosen?minutes(chosen,text):intro)+'</div>';
}

// Use the reactions actually shown at the time, before later agreements can change the dialogue.
const tones=['Supportive','Neutral','Concerned','Opposed'];
export function supportRecord(state){
 const record=team.map(([name,job])=>({name,job,entries:[],counts:{Supportive:0,Neutral:0,Concerned:0,Opposed:0}}));
 if(state?.role!=='house')return record;
 const then=OTS.init(story,'house');
 for(const entry of state.history){
  OTS.choose(story,then,entry.choice);
  if(entry.choice==='h-coalition.2'||entry.choice==='h-board-review.1')continue;
  reactions(then).forEach(([tone,line],i)=>{
   record[i].entries.push({year:entry.year,label:entry.label,tone,line});
   record[i].counts[tone]++;
  });
 }
 return record;
}
const breakdown=r=>tones.filter(t=>r.counts[t]).map(t=>r.counts[t]+' '+t.toLowerCase()).join(', ');
function track(r){
 return '<span class="sentiment" aria-hidden="true">'+tones.filter(t=>r.counts[t]).map(t=>'<i data-voice="'+t+'" style="flex:'+r.counts[t]+'"></i>').join('')+'</span>';
}
export function boardHeader(s,text){
 const rows=supportRecord(s);
 return '<span class="board-label">Board<span> support</span></span>'+rows.map((r,i)=>{
  const n=r.entries.length;
  const tip=r.name+' · '+r.job+' · '+(n?breakdown(r):'No decisions yet');
  return '<span class="director-meter" title="'+tip+'" aria-label="'+tip+'">'+(text?'':head(i))+'<span class="director-track"><span><b>'+r.name+'</b><span class="support-count">'+(n?r.counts.Supportive+'/'+n:'—')+'</span></span>'+track(r)+'</span></span>';
 }).join('')+'<span class="board-open" aria-hidden="true">›</span>';
}
function supportView(record,text){
 const total=record[0].entries.length;
 const backing=record[0].entries.map((_,i)=>record.filter(r=>r.entries[i].tone==='Supportive').length);
 const majority=backing.filter(n=>n>=2).length;
 const all=backing.filter(n=>n===3).length;
 const opening=['No director backed','One director backed','Two directors backed','All three directors backed'];
 const heading=total===1?opening[record.filter(r=>r.counts.Supportive).length]+' your first decision':
  'At least two directors backed '+majority+' of '+total+' decisions';
 const consensus=total===1?'':all?'All three backed '+all+' of them. ':'No decision had unanimous support. ';
 return '<section class="support-view"><h3>'+heading+'</h3><p class="rule">'+consensus+'Green shows each director’s support. Formal votes are separate and depend on the proposal.</p><div class="director-list">'+
 record.map((r,i)=>{
  const entries=r.entries.slice().reverse();
  const recent=entries.find(x=>x.tone==='Opposed'||x.tone==='Concerned')||entries[0];
  const sample=recent.tone==='Opposed'||recent.tone==='Concerned'?'Last concern':'Latest reaction';
  const row=e=>'<li><b>'+e.year+' · '+e.label+'</b><div><span data-voice="'+e.tone+'">'+e.tone+'</span> “'+e.line+'”</div></li>';
  return '<article class="director-notes"><div><h4>'+(text?'':head(i))+'<span>'+r.name+' · '+r.job+'<small>Supported '+r.counts.Supportive+' of '+total+'</small></span></h4>'+track(r)+
   '<div class="voice-key">'+tones.map(t=>'<span data-voice="'+t+'">'+t+' <b>'+r.counts[t]+'</b></span>').join('')+'</div>'+
   '<p><b>'+sample+' · '+recent.year+'</b> '+recent.label+'<br>“'+recent.line+'”</p>'+
   (entries.length>1?'<details><summary>All reactions from '+r.name+'</summary><ol>'+entries.map(row).join('')+'</ol></details>':'')+'</div></article>';
 }).join('')+'</div></section>';
}
