export const meetingOptions={
 'h-coalition.1':{l:'Negotiate one season and ask Nora to study demand',o:'You can offer one season without a vote. The founder still has to agree. Nora will study demand before the hiring decision.'},
 'h-coalition.2':{l:'Call a vote to share creative control',o:'The board approved shared control. You can offer a permanent partnership and interview the streetwear designer for menswear without another vote.'},
 'h-coalition.3':{l:'Keep final approval with Vauclair’s board',o:'You chose to give the board final approval over designs. You can offer one season only. No vote was needed.'},
 'h-board-review.1':{l:'Call a vote to interview the streetwear designer'},
 'h-board-review.2':{l:'Keep the shortlist to established designers',o:'You ruled out the streetwear designer without calling a vote. You can still hire the workshop veteran or the couture designer.'}
};
const picked=(s,id)=>s.history.some(h=>h.choice===id);
export function hireOutcome(s){
 if(!s.flags.restricted_mandate)return 'The couture star makes the fashion pages. Young buyers ask why you passed over the streetwear designer.';
 return picked(s,'h-board-review.2')?'The couture star makes the fashion pages. Young buyers ask why you ruled out the streetwear designer before interviews.':'The couture star makes the fashion pages. Young buyers wanted the streetwear designer, but the board blocked his interview.';
}
export function lockReason(s,id){
 if(id==='h-collab.2')return s.flags.review_commissioned?'You authorized talks for one season only.':s.flags.board_veto?'You kept final approval at Vauclair. The label wants equal say.':'The board rejected shared control. You can still offer one season.';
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
export function jointLine(s){return picked(s,'h-collab.2')}
export function jointAuthority(s){
 if(!jointLine(s))return '';
 const f=s.flags;
 const signer=f.joint_council?'The workshop and director sign together for Vauclair.':f.atelier_veto?'The workshop signs for Vauclair.':'The director signs for Vauclair.';
 return signer+' Your partner must also approve the joint line.';
}
export function houseLines(s,lines){
 if(s.current==='h-workshop'&&jointLine(s))return lines.map(([who,say])=>[who,who==='YOU'?'Our partner still signs off on the joint line. Who signs for Vauclair? One of you, or both?':say]);
 if(s.current==='h-workshop'&&s.flags.board_veto)return lines.map(([who,say])=>[who,who==='YOU'?'The board can give up its veto. If we pay for training, could you sign together? Or should one of you decide?':say]);
 const veteran=picked(s,'h-hire.2');
 if(s.current==='h-drops')return [
  lines[0],
  ['YOU',veteran?'Our new director trained half the cutters here. Can he spare them between shows?':'Our new director wanted to show all the pieces together in Paris. Has he changed his mind?'],
  [veteran?'WORKSHOP VETERAN':'COUTURE DIRECTOR',veteran?'Every Friday I teach apprentices to embroider these coats. Which lesson do I cancel?':'You hired me to create a collection people dream about. Now you want it gone in twelve minutes?'],
  ['YOU',veteran?'Could we release small pieces early and protect the training days?':'What if we release small pieces early and save the coats for Paris?'],...lines.slice(4)
 ];
 if(s.current==='h-stake'&&!rivalWeek(s))return [...lines.slice(0,3),
  [veteran?'WORKSHOP VETERAN':'COUTURE DIRECTOR',veteran?'If we take over, will our cutters have to fill their orders too?':'Their customers know the founders by name. How many will stay if we take over?']
 ];
 if(rivalWeek(s))return [
  ['INVESTMENT DIRECTOR','Three buyers cancelled to attend the rival fashion week. The label we want to invest in is showing there.'],
  ['YOU','Could the founders bring those buyers to see our collection too?'],
  ['INVESTMENT DIRECTOR','They’ll host a joint preview between shows if we let them keep creative control.']
 ];
 const chosen=picked(s,'h-board-review.2');
 if(s.current==='h-hire'&&s.flags.restricted_mandate){
  return [['HR DIRECTOR',chosen?'You asked for two candidates. Here are the portfolios of our workshop veteran and the couture designer.':'The board turned down your request. We have two candidates left.'],...lines.slice(1,4),['HR DIRECTOR',chosen?'I’ll let the independent designer know you decided against an interview.':'I’ll tell the independent designer why the board declined the interview.']];
 }
 if(s.current==='h-hire')return lines.map(([who,words])=>[who,words.replace('The board has agreed that we can hire this designer.','Last year’s vote let us interview the streetwear designer. The appointment is yours.').replace('The board has approved an outsider and funded workshop support.','The board approved his interview and agreed to train the workshop team.')]);
 if(s.current==='h-collab'&&s.flags.board_veto)return lines.map(([who,words])=>[who,words.startsWith('The board must approve')?'You gave our board the final say. Will the founder accept that for one season?':words]);
 return lines;
}


// Headlines report events already present in this story. They never predict a later choice.
const closingNews={
 'A house of your own':'Ten years on, the label draws fashion buyers and longtime fans to its latest collection',
 'Luxury streetwear, on your terms':'Independent label wins orders from fashion buyers and keeps its original following',
 'Still streetwear':'Ten years after the first run, regulars still turn up for new releases',
 'Fashion without a home':'Critics praise the latest collection as early fans drift away',
 'Lost in between':'Independent label struggles to find steady demand for its next collection',
 'Cashed out':'Majority owner now has the deciding vote on the label’s future',
 'A different kind of career':'Designer takes on paid commissions as the label stays on hold',
 'Inside the house':'Vauclair keeps a tight rein on its menswear director’s next collection',
 'You changed the house':'Vauclair gives its menswear team more room to experiment with the house style'
};
export function headline(s,endingTitle){
 if(endingTitle)return closingNews[endingTitle];
 if(s.current==='reverse-rope')return s.flags.cd?'Illustrator challenges Vauclair over a print on its new shirt':'Illustrator questions the use of a drawing on an independent label’s shirt';
 if(s.current==='access-rope')return 'A new generation of designers looks for a first meeting with fashion buyers';
 const f=s.flags,has=id=>picked(s,id);
 if(s.role==='house'){
  if(f.house_redress)return 'Vauclair reprints the poppy campaign with the illustrator’s name';
  if(f.house_private)return 'Vauclair launches on time. The artist behind the poppy goes unnamed';
  if(f.house_defend)return 'Illustrator challenges Vauclair as private preview sells out';
  if(has('h-stake.1'))return 'Vauclair takes control of an independent label. Founders report to a new board';
  if(has('h-stake.2'))return 'Independent label secures Vauclair funding and keeps creative control';
  if(f.joint_council)return 'Vauclair gives cutters and director an equal vote on designs';
  if(f.director_mandate)return 'New menswear director wins final say over Vauclair designs';
  if(f.atelier_veto)return 'Vauclair workshop wins power to reject new designs';
  if(f.hired)return 'Streetwear founder takes the top menswear job at Vauclair';
  if(has('h-hire.2'))return 'Vauclair promotes a workshop veteran to lead menswear';
  if(has('h-hire.3'))return 'Couture star takes charge of Vauclair menswear';
  if(has('h-collab.2'))return 'Vauclair gives an independent label a permanent place on its main line';
  if(has('h-collab.1'))return 'Two names on one collection as Vauclair opens pop-ups';
  if(f.open_criteria)return 'Streetwear designers win a vote on the Paris show calendar';
  if(f.separate_showcase)return s.year>=2018?'Vauclair-backed showcase launches a rival fashion week':'Independent labels plan their own fashion week with Vauclair backing';
  if(f.closed_criteria)return 'Paris committee keeps its seats as buyers head to independent shows';
  if(f.archive_dialogue)return 'Skateboard makers tell their own story at Vauclair';
  if(has('h-outlets.2'))return 'Vauclair closes its outlets and retires its discount line';
 }else{
  if(f.shared_redress)return 'Illustrator gets a credit on every shirt after launch delay';
  if(f.defend_graphic)return 'Illustrator posts original sketch beside the disputed shirt';
  if(f.sold)return 'A new majority owner takes control of the label';
  if(f.cd)return 'A designer who started with forty shirts now leads Vauclair menswear';
  if(f.paused_label)return 'Independent label pauses production as studio takes on commissions';
  if(f.shared_showroom)return 'Independent labels pool their money to meet buyers on their own terms';
  if(f.collab)return 'Vauclair puts an independent label’s name alongside its own';
  if(f.local_invest)return 'Local print shop takes on an apprentice to fill larger orders';
  if(f.credible_runway)return 'Two Paris buyers request a closer look after an independent runway show';
  if(has('paris.2'))return 'Three boutiques order from an independent Paris showroom';
  if(has('shelf.2'))return 'A queue outside a pop-up catches a retailer’s eye';
  if(f.rafi_partner)return 'Rafi and a local label agree to share rights to their next collection';
  if(has('copy.1'))return 'Basement print appears on a Paris runway. Vauclair declines to comment';
 }
 return '';
}
