import {jointAuthority} from './mandate.js';
import {OTS} from './engine.js';
import {story} from './content.js';

export const strategies={
  "house": [
    [
      "Keep projects separate",
      "Keep projects separate",
      "comp",
      "Work together on a short collection or separate project, without changing the main collection."
    ],
    [
      "Keep it exclusive",
      "Keep products exclusive",
      "excl",
      "Restrict access to the shows or protect the rarity of Vauclair products and its logo."
    ],
    [
      "Welcome newcomers",
      "Welcome new designers",
      "defer",
      "Give independent designers a place in a show, paid work, training or a say in decisions."
    ],
    [
      "Keep house traditions",
      "Keep house traditions",
      "legacy",
      "Require new work to follow the house’s established designs and ways of making clothes."
    ],
    [
      "Limit input",
      "Limit new designers’ creative input",
      "token",
      "Keep approval with the board or workshop, or feature the designer’s background more than their work."
    ],
    [
      "Buy control",
      "Buy control of a label",
      "control",
      "Buy most of another label so the house can direct its business."
    ]
  ],
  "street": [
    [
      "Meet fashion standards",
      "Meet high-fashion standards",
      "weave",
      "Use the quality, production and presentation that high-fashion buyers expect."
    ],
    [
      "Show your artistry",
      "Show your artistry",
      "logic",
      "Give the work a clear creative idea and a recognizable point of view."
    ],
    [
      "Rethink products",
      "Rethink everyday products",
      "reconf",
      "Turn familiar products and commercial images into something people see as creative work."
    ],
    [
      "Keep street ties",
      "Keep your street ties",
      "roots",
      "Stay connected to the people and places that first gave your label meaning."
    ],
    [
      "Build cultural ties",
      "Connect through music and culture",
      "fields",
      "Build connections through music, skateboarding and other cultures beyond fashion."
    ],
    [
      "Find new channels",
      "Find new ways to reach people",
      "alt",
      "Reach fans through musicians, social media and people outside traditional fashion media."
    ]
  ]
};
// Each axis records only actions that demonstrate the named strategy.
// Financing, legal responses and routine operations can matter without moving a dot.
export const strategyChoices={
 street:[
  'make.1 post.2 post.3 paris.1 paris.2 couture.3 italian-terms.1 quiet-season.2',
  'mood.1 name.2 flash-rights.2 couture.3',
  'mood.2 mood.3 couture.1 couture.2 heritage.2',
  'make.2 name.3 public-echo.1 club-night.1 local-capacity.1 local-capacity.2 local-capacity.3 crew-credit.1 crew-credit.3 quiet-season.3 forward.1',
  'night.1 night.2 night.3 tour-merch.1 tour-merch.2 flash-rights.1 flash-rights.2 club-night.1 club-night.2 shelf.2 stake.3',
  'shelf.1 shelf.2 post.1 paris.3 off-calendar.1 off-calendar.2 outside-deal.1 no-offer.1 quiet-season.3'
 ],
 house:[
  'h-committee.2 h-collab.1',
  'h-outlets.2 h-outlet-pressure.1 h-street-look.3 h-monogram.1 h-paris.1 h-bomber.1 h-committee.3',
  'h-street-look.2 h-archive.1 h-paris.2 h-committee.1 h-collab.2 h-hire.1 h-workshop.1 h-workshop.3 h-story.2',
  'h-street-look.3 h-generation-gap.1 h-sweatshirt.3 h-official.1 h-hire.2 h-codes.1 h-workshop.2 h-drops.2',
  'h-coalition.3 h-codes.1 h-workshop.2 h-story.1',
  'h-stake.1'
 ]
};
const indexed=Object.fromEntries(Object.entries(strategyChoices).map(([role,axes])=>[role,axes.map(ids=>new Set(ids.split(' ')))]));
export function countsFor(state){
 return indexed[state.role].map(ids=>state.history.filter(h=>!h.transition&&ids.has(h.choice)).length);
}
// Shares in the company and rights to a design are separate agreements.
export function labelOwnership(s){
 const deal=s.history.find(h=>h.scene==='stake')?.choice;
 switch(deal){
  case 'stake.1':return 'The buyer owns 51% of the label and controls the business.';
  case 'stake.2':return 'You keep a majority stake. An investor owns a minority share.';
  case 'stake.3':return 'You share ownership with music and tech investors.';
  case 'stake.4':return 'You retain full ownership of the label.';
  default:return 'You keep the label. No outside investor takes a share.';
 }
}
export function designRights(s){
 const f=s.flags;
 if(f.partner_consent)return 'You bought the agreed design rights. Your partners keep their credits.';
 if(f.rights_ringfenced)return 'Shared designs stay outside the deal. Your partners keep their rights.';
 if(f.rights_preserved)return 'Your partners keep their rights and their vote on shared work.';
 if(f.rafi_partner||f.shared_credit||f.collective_credit)return 'Your partners still have a say over the work you share.';
 return 'You control your own designs.';
}
export function creativeRole(s){
 if(s.flags.cd)return s.resources.au>=2?'You design for the house with greater freedom to make creative decisions.':'You design for the house, but it limits your creative decisions.';
 if(s.flags.sold)return 'The new board approves the next collection.';
 if(s.flags.paused_label)return 'The label is on hold while you take paid commissions.';
 return 'You keep creative control of the label.';
}
// The strategy examples use a stable comparison key. Include contract details only in player-facing summaries.
export function arrangementFor(s,forDisplay=false){
 if(s.role==='street')return labelOwnership(s)+' '+creativeRole(s);
 const joint=forDisplay?jointAuthority(s):'';
 if(s.flags.hired&&joint)return joint;
 if(s.flags.hired)return s.flags.joint_council?'The new designer and workshop team decide together.':s.flags.director_mandate?'The new designer has the final say on the clothes.':s.flags.atelier_veto?'The workshop team has the final say on the new designer’s work.':'The new designer joins the house, but its existing leaders still set the rules.';
 const leader=(s.history.some(h=>h.choice==='h-hire.2')?'A longtime workshop designer leads menswear.':'A designer from established high fashion leads menswear.')+(joint?' '+joint:s.flags.board_veto?' The board approves designs.':' The director approves designs.');
 if(s.history.some(h=>h.choice==='h-stake.1'))return leader+' The house also owns most of another label and controls its business.';
 if(s.history.some(h=>h.choice==='h-stake.2'))return leader+' The house also buys a smaller stake in another label; its founders keep creative control.';
 return leader+' The house does not buy into another label.';
}
export function pathForState(s){if(!s.finished)throw Error('A complete path is required');return {role:s.role,title:OTS.ending(story,s).title,counts:countsFor(s),arrangement:arrangementFor(s),choices:s.history.map(h=>h.choice)}}
export function replayPath(role,choices){const s=OTS.init(story,role);for(const id of choices)OTS.choose(story,s,id);if(!s.finished)throw Error('Incomplete path');return s}
