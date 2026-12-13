export const meetingOptions={
 'h-coalition.1':{l:'Try one season and ask Nora to study demand',o:'You chose a one-season trial without a vote. The founder still has to agree. Nora will study demand before the hiring decision.'},
 'h-coalition.2':{l:'Call a vote to share creative control',o:'The board approved shared control. You can offer a permanent partnership and interview the streetwear designer for menswear without another vote.'},
 'h-coalition.3':{l:'Keep final approval with Vauclair’s board',o:'You chose to give the board final approval over designs. You can offer one season only. No vote was needed.'},
 'h-board-review.1':{l:'Call a vote to interview the streetwear designer'},
 'h-board-review.2':{l:'Keep the shortlist to established designers',o:'You ruled out an outside candidate without calling a vote. The workshop veteran and the couture designer are still in the running.'}
};
const picked=(s,id)=>s.history.some(h=>h.choice===id);
export function hireOutcome(s){
 if(!s.flags.restricted_mandate)return 'The couture star makes the fashion pages. Young buyers ask why you passed over the streetwear designer.';
 return picked(s,'h-board-review.2')?'The couture star makes the fashion pages. Young buyers ask why you ruled out the streetwear designer before interviews.':'The couture star makes the fashion pages. Young buyers wanted the streetwear designer, but the board blocked his interview.';
}
export function lockReason(s,id){
 if(id==='h-collab.2')return s.flags.review_commissioned?'You chose to test one season first.':s.flags.board_veto?'You kept final approval at Vauclair. The label wants equal say.':'The board rejected shared control. You can still offer one season.';
 if(id==='h-hire.1')return picked(s,'h-board-review.2')?'You limited the shortlist to established designers.':'The board rejected your request to interview him.';
}
export function rivalWeek(s){
 return s.current==='h-stake'&&s.flags.separate_showcase&&!picked(s,'h-collab.2');
}
const investment={
 'h-stake.1':{l:'Buy control and keep your own show',o:'You control the budget. The founders sell in your stores and decline the joint preview.'},
 'h-stake.2':{l:'Buy a minority stake and hold the joint preview',o:'You buy a minority stake. The founders host a preview of both collections between shows.'},
 'h-stake.3':{l:'Pass on the deal and skip the preview',o:'The founders keep the label and look for another investor. They show their collection on their own.'}
};
export function terms(s,id){
 return rivalWeek(s)?investment[id]:meetingOptions[id];
}
export function houseLines(s,lines){
 if(rivalWeek(s))return [
  ['INVESTMENT DIRECTOR','Three buyers cancelled. The showcase we funded now runs a fashion week on the same dates as ours.'],
  ['YOU','The founders want our investment. Could they bring those buyers to see us too?'],
  ['INVESTMENT DIRECTOR','They’ll host a joint preview between shows if we let them keep creative control.']
 ];
 const chosen=picked(s,'h-board-review.2');
 if(s.current==='h-hire'&&s.flags.restricted_mandate){
  return [['HR DIRECTOR',chosen?'You asked for two candidates from established fashion houses. Here are their portfolios.':'The board turned down your request. We have two candidates left.'],...lines.slice(1,4),['HR DIRECTOR',chosen?'I’ll let the independent designer know you decided against an interview.':'I’ll tell the independent designer why the board declined the interview.']];
 }
 if(s.current==='h-hire')return lines.map(([who,words])=>[who,words.replace('The board has agreed that we can hire this designer.','Last year’s agreement let us interview him. The appointment is yours.').replace('The board has approved an outsider and funded workshop support.','The board let us interview him and agreed to train the workshop team.')]);
 if(s.current==='h-collab'&&s.flags.board_veto)return lines.map(([who,words])=>[who,words.startsWith('The board must approve')?'You gave our board the final say. Will the founder accept that for one season?':words]);
 return lines;
}

