import {jointAuthority} from './mandate.js';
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
 const power=jointAuthority(s)||(
  f.joint_council?'The director and workshop decide together.':f.director_mandate?'The director has the final say.':f.atelier_veto?'The workshop can veto design changes.':f.board_veto?'You kept final approval with the board.':'The menswear director approves the designs.');
 return '<section class="mandate"><h2>Your ten-year mandate</h2><dl><dt>Attract younger buyers</dt><dd>'+(r.co>=6?'Achieved':'Fell short')+'</dd><dt>Keep Vauclair exclusive</dt><dd>'+(r.ex>=6?'Achieved':'Fell short')+'</dd></dl><div><b>Creative control</b> · '+power+'</div></section>';
}
export function boardResult(s,text){
 const m=meetingsFor(s).at(-1);
 if(!m?.proposed)return '';
 const votes=m.positions.filter(p=>p.yes).length;
 const tally='· '+votes+' yes, '+(3-votes)+' no';
 return '<aside class="meet-first roll-call"><h2>'+m.subject+' · '+m.status+' '+tally+'</h2><div class="roster">'+m.positions.map(({name,job,yes,why},i)=>'<div>'+(text?'':head(i))+'<p><b>'+name+' · '+job+' <span class="stance '+(yes?'for':'against')+'">'+(yes?'Yes':'No')+'</span></b>“'+why+'”</p></div>').join('')+'</div></aside>';
}
