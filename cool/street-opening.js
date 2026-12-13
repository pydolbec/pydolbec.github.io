import {streetMemory} from './voices.js';
import {story} from './content.js';

// One short, in-world prompt per decision. No additional scores or rules.
const challenges = {
  copy: ['Make a name of your own', 'Vauclair put your print on its runway. How will you get people to recognize your work?'],
  'public-echo': ['A name in print', 'A magazine wants to know who made the shirt. Your crew did the work together. Whose name will readers remember?'],
  'legal-reply': ['The cost of a claim', 'How will you defend your print when Vauclair is challenging your right to use your own logo?'],
  make: ['A price your crowd can pay', 'Can you impress buyers and keep your shirts affordable?'],
  mood: ['A look of your own', 'What would make someone recognize one of your pieces from across the street?'],
  night: ['Beyond the shop', 'Which collaboration will bring new people to the label?'],
  'club-night': ['A bigger room', 'Is a bigger room worth putting a sponsor’s name on your club night?'],
  'tour-merch': ['After the tour', 'Rafi helped sell the shirts. What share of the next collection should be his?'],
  'flash-rights': ['Permission to print', 'Three artists drew the design on your sample. You have permission from none of them.'],
  shelf: ['Beyond the basement', 'Does a place in casualwear help your label reach the people you want?'],
  post: ['Twelve hoodies left', 'Who gets the last twelve hoodies? Another batch would cost you money set aside for Paris.'],
  paris: ['Six minutes in Paris', 'Is the publicity of a runway show worth $3,000 more than meeting buyers in a showroom?'],
  name: ['One face on the cover', 'A solo cover could get buyers interested. How will the people who designed the collection with you feel?'],
  'italian-terms': ['The price of a smaller run', 'Would you let a distributor decide where you sell if it paid for production?'],
  'local-capacity': ['A thousand orders', 'Luc can make three hundred pieces. What part of the work should stay in his shop?'],
  'crew-credit': ['Maya’s place in the label', 'Maya helped design the collection. Who should own it and decide where it goes next?'],
  couture: ['Sweatshirts at couture week', 'Do you show the handwork couture buyers expect or put everyday clothes on the runway?'],
  'off-calendar': ['A show of your own', 'Can four independent labels reach buyers without a place on the official schedule?'],
  collab: ['One season at Vauclair', 'Would you risk the one-season offer by asking Vauclair to put both names on every collection?'],
  'outside-deal': ['A season without Vauclair', 'With the house looking elsewhere, where will the next season’s work come from?'],
  bomber: ['The price of a familiar jacket', 'Vauclair can charge thirty thousand for a bomber. Who could still buy yours if you raised the price?'],
  'funding-crisis': ['Friday’s payroll', 'Your team needs paying on Friday. How will you cover wages until customers pay next month?'],
  'partner-terms': ['A second signature', 'Could you sell control of the label or take a job at Vauclair without giving away your partners’ designs?'],
  'partner-counter': ['The limits of the deal', 'Will you negotiate for your own designs or keep the collection together and limit what you can sell?'],
  offer: ['Your name or theirs', 'Would you trade time in your own studio for the chance to lead Vauclair menswear?'],
  'quiet-season': ['Two orders today', 'What can keep the studio open while you find out who still wants the clothes?'],
  'no-offer': ['A future beyond Vauclair', 'How much of the next season can you afford to spend building your own label?'],
  heritage: ['Inside Vauclair', 'How far can you change the cut of a jacket before clients stop recognizing the house?'],
  stake: ['Who controls the label?', 'How much say would you give an investor in exchange for the money to grow?'],
  story: ['The people behind the headline', 'The reporter has eight hundred words for your rise to Vauclair. Who else deserves space in that story?'],
  forward: ['A first job in fashion', 'A young designer brings a sketchbook to your studio. The time you spend helping her would cost you a commission.'],
  'showroom-selection': ['A first meeting with a buyer', 'The biggest sellers can cover the rent. For a label without a sales record, this may be the only chance to meet a buyer.'],
  'reverse-rope': ['An illustrator’s claim', 'An illustrator recognizes their drawing on your label’s new shirt. You remember seeing your print on Vauclair’s runway.'],
  'access-rope': ['An introduction', 'You know how long the wait for a buyer can be. How much of your time can you give the next designer?']
};

function promptFor({current, resources, flags}) {
  if (current === 'reverse-rope' && flags.cd)
    return ['An illustrator’s claim', 'An illustrator recognizes their drawing on a shirt you approved for Vauclair menswear. Ten years ago, you were the one asking for credit.'];
  if (current === 'local-capacity' && resources.cr <= 4)
    return ['An idle press', 'With orders this thin, how much work can you promise Luc next season?'];
  if (current === 'shelf' && resources.cr >= story.threshold)
    return ['A following of your own', 'Your crowd already knows where to find you. How much does a place in a luxury store matter now?'];
  if (current === 'collab' && resources.$ <= 2)
    return ['A tight season', 'Cash is running low. What terms can you afford to hold out for with Vauclair?'];
  if (current === 'no-offer' && flags.paused_label)
    return ['Work between collections', 'You paused production to pay the bills. A buyer has another paid project for you while the label is on hold.'];
  if (current === 'forward' && flags.paused_label)
    return ['A different kind of studio', 'Your label is on hold. What can you offer a new designer while you’re working on commissions?'];
  if (current === 'forward' && flags.shared_showroom)
    return ['A place in the showroom', 'You helped open a shared showroom. What help can you offer a designer starting out now?'];
  if (current === 'access-rope' && flags.paused_label)
    return ['An old contact', 'Your label is on hold. Who might still take your call on another designer’s behalf?'];
  if (current === 'access-rope' && resources.cm <= 3)
    return ['A local connection', 'You’re still waiting for an invitation yourself. Who in your own scene could help this designer?'];
  return challenges[current];
}

export function streetChallenge(s) {
  if (s?.role !== 'street' || s.finished || !s.current) return '';
  const closed=s.flags.paused_label||s.history.some(h=>h.scene==='no-offer');
  const rights=s.current==='collab'&&s.flags.collective_credit&&!s.flags.exclusive_distribution?['Shared ownership','The crew agreed to one season only. Is it worth putting both names on six pieces?']:closed&&s.current==='partner-terms'?['Selling the label','A buyer may want control of the label. Which designs can you sell without your partners’ permission?']:null;
  const [title, detail] =rights||( s.current==='offer'&&s.flags.rights_preserved?['An earlier promise','You promised to keep the shared work independent. What does that promise cost you?']:streetMemory(s)||promptFor(s));
  return `<aside class="culture-context street-challenge" aria-label="The label’s central challenge"><div class="eyebrow">The label’s central challenge</div><h2>${title}</h2><p>${detail}</p></aside>`;
}
