import {team,head} from './directors.js';
import {meetingsFor} from './board.js';

export function boardCard(state,text,place){
 if(state && state.role!=='house')return '';
 const meetings=state?.history.length?meetingsFor(state):[];
 const last=meetings.at(-1);
 if(place==='ending')return '<button type="button" class="meeting-link" data-board="guide">Board record · '+meetings.map(m=>m.year+' '+m.status).join(' · ')+' →</button>';
 const title='Vauclair board';
 const faces=team.map(([name,job],i)=>{
  return '<span class="member">'+(text?'':head(i))+'<span><b>'+name+'</b><span>'+job+'</span></span></span>';
 }).join('');
 const record=meetings.map(m=>'<span>'+m.year+' · '+(m.year===2017?'Shared control':'Interview the designer')+' · <b>'+m.status+'</b></span>').join('');
 const info=last?record:'Nora wants new buyers. André protects prestige. Colette needs time to make the clothes.';
 const action=last?'View meetings':'Meet the directors';
 return '<button type="button" class="board-card '+place+'" data-board="guide">'+
 '<span class="board-top"><strong>'+title+'</strong><span>'+action+' →</span></span>'+
 '<span class="members">'+faces+'</span><span class="board-info">'+info+'</span></button>';
}

