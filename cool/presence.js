import {team,head} from './directors.js?v=072';
import {meetingsFor} from './board.js';

export function boardCard(state,text,place){
 if(state && state.role!=='house')return '';
 const meetings=state?.history.length?meetingsFor(state):[];
 const last=meetings.at(-1);
 const first=place==='decision'&&!state.history.length;
 const compact=place==='decision'&&!first;
 const title='Vauclair board';
 const faces=team.map(([name,job],i)=>{
  return '<span class="member">'+(text?'':head(i))+'<span><b>'+name+'</b><span>'+job+'</span></span></span>';
 }).join('');
 const record=meetings.map(m=>'<span>'+m.year+' · '+(m.year===2017?'Shared control':'Interview the designer')+' · <b>'+m.status+'</b></span>').join('');
 const rule='To share creative control or interview an outside designer, you need Nora and at least one other director on your side.';
 const info=last?(compact?last.year+' · '+(last.year===2017?'Shared control':'Interview')+' · '+last.status:record):first?rule:compact?'First meeting in 2017':'Your choices influence how these directors will vote in 2017.';
 const action=compact?(last?'Meetings':'Profiles'):last?'View meetings':'Meet the directors';
 return '<button type="button" class="board-card '+(compact?'brief':place)+'" data-board="guide">'+
 '<span class="board-top"><strong>'+title+'</strong><span>'+action+' →</span></span>'+
 '<span class="members">'+faces+'</span><span class="board-info">'+info+'</span></button>';
}

