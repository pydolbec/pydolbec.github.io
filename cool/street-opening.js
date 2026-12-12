import {streetMemory} from './voices.js';
import {story} from './content.js';

// One short, in-world prompt per decision. No additional scores or rules.
const challenges = {
  copy: ['Make a name of your own', 'Paris has seen the drawing. How do you get people to remember the name on the label?'],
  'public-echo': ['A name in print', 'Whose names should the magazine print alongside the story of your shirt?'],
  'legal-reply': ['The cost of a claim', 'How much money can you spend fighting Vauclair and still make your next collection?'],
  make: ['A price your crowd can pay', 'Can you impress buyers and keep your shirts affordable?'],
  mood: ['A look of your own', 'What would make someone recognize one of your pieces from across the street?'],
  night: ['Beyond the shop', 'Which collaboration will bring new people to the label?'],
  'club-night': ['A bigger room', 'Whose music gets played when a sponsor pays for the night?'],
  'tour-merch': ['After the tour', 'Rafi helped sell the shirts. What share of the next collection should be his?'],
  'flash-rights': ['Permission to print', 'Several artists had a hand in the drawing. What would make the next shirt yours to sell?'],
  shelf: ['Beyond the basement', 'Does a place in casualwear help your label reach the people you want?'],
  post: ['Twelve hoodies left', 'How many orders can you fill and still get a hoodie to the critics?'],
  paris: ['Six minutes in Paris', 'What would a runway show buy you that a private meeting couldn’t?'],
  name: ['One face on the cover', 'If the magazine puts your name on the cover, who gets credit for the rest of the work?'],
  'italian-terms': ['The price of a smaller run', 'Would you let a distributor decide where you sell if it paid for production?'],
  'local-capacity': ['A thousand orders', 'Luc can make three hundred pieces. What part of the work should stay in his shop?'],
  'crew-credit': ['Maya’s place in the label', 'When the next collection takes shape, which decisions will Maya get to make?'],
  couture: ['Sweatshirts at couture week', 'What do you want a couture audience to see in the clothes your crowd wears every day?'],
  'off-calendar': ['A show of your own', 'How much could four labels do together while they wait for an invitation?'],
  collab: ['One season at Vauclair', 'When the last piece sells, what will people remember about your label?'],
  'outside-deal': ['A season without Vauclair', 'With the house looking elsewhere, where will the next season’s work come from?'],
  bomber: ['The price of a familiar jacket', 'Vauclair can charge thirty thousand for a bomber. Who could still buy yours if you raised the price?'],
  'funding-crisis': ['Friday’s payroll', 'The money arrives next month. What can you promise today to keep the crew paid?'],
  'partner-terms': ['A second signature', 'Which designs are yours to offer, and which need someone else’s agreement?'],
  'partner-counter': ['The limits of the deal', 'Is the offer still worth taking if the work you share stays out of it?'],
  offer: ['Your name or theirs', 'Vauclair can give you a team and a budget. How much room will that leave for your own label?'],
  'quiet-season': ['Two orders today', 'What can keep the studio open while you find out who still wants the clothes?'],
  'no-offer': ['A future beyond Vauclair', 'How much of the next season can you afford to spend building your own label?'],
  heritage: ['Inside Vauclair', 'How far can you change the cut of a jacket before clients stop recognizing the house?'],
  stake: ['Three stores and a vote', 'Three stores would put your clothes in front of new buyers. How much of the label would you give up, if any?'],
  story: ['The people behind the headline', 'The reporter wants a story about your success. Who else should get a chance to tell theirs?'],
  forward: ['On the other side of the rope', 'How much time or money can you spare for a new designer?'],
  'showroom-selection': ['Twelve places for twenty-seven labels', 'Established labels bring buyers to the showroom. How many places should you save for newcomers?'],
  'reverse-rope': ['The other side of a claim', 'You once saw your print on another runway. What do you owe this artist?'],
  'access-rope': ['An introduction', 'You know how long the wait for a buyer can be. How much of your time can you give the next designer?']
};

function promptFor({current, resources, flags}) {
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
  const [title, detail] = s.current==='offer'&&s.flags.rights_preserved?['An earlier promise','You promised to keep the shared work independent. What does that promise cost you?']:streetMemory(s)||promptFor(s);
  return `<aside class="culture-context street-challenge" aria-label="The label’s central challenge"><div class="eyebrow">The label’s central challenge</div><h2>${title}</h2><p>${detail}</p></aside>`;
}
