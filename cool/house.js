// Fictional interpretation of the existing cultural-consonance resource.
// Thresholds are game design assumptions, not measurements from Dolbec (2025).
export function houseStanding(r) {
  if(r.co>=9)return {label:'Part of the conversation',detail:'The house connects with the tastes and communities shaping fashion now. The terms of that connection still matter: whose work is visible, and who has the final say?'};
  if(r.co>=6)return {label:'Finding renewed relevance',detail:'A new audience sees something of its world in Vauclair. Keeping that connection alive takes more than a famous name or a successful launch.'};
  if(r.co>=4)return {label:'Relevance still fragile',detail:'Younger shoppers have noticed a few pieces. They still look to other labels for the next trend.'};
  return {label:'Losing cultural relevance',detail:'Vauclair’s name is familiar, but the people shaping taste are looking elsewhere. Prestige and resources alone do not make the house matter to them.'};
}

export function houseEnding(original,state) {
  const r=state.resources,artKey=original.title;
  const endings={
    'A beautiful museum':{
      title:'No longer cool',
      epilogue:'Your regular clients still order coats made to measure. Their children queue for a newer label. Vauclair remains exclusive, but younger buyers look elsewhere for ideas.'
    },
    'Faded house':{
      title:'No longer cool or exclusive',
      epilogue:'A longtime client cancels her fitting. She says Vauclair no longer feels special. Younger shoppers walk past your new campaign without stopping.'
    },
    'Lost luster':{
      title:'Popular, but less exclusive',
      epilogue:'Younger shoppers come back for a second jacket. Upstairs, a longtime client asks for something she won’t see on the street. You’ve widened your audience at the cost of exclusivity.'
    },
    'Subsumed, and stronger':{
      title:'New fans, old rules',
      epilogue:'Young buyers fill the store. Longtime clients book private fittings months ahead. '+(state.flags.atelier_veto?'Colette’s workshop still decides which of the new director’s designs get made.':'Vauclair’s established leadership still decides which designs reach the stores.')
    },
    'Transformed from within':{
      title:state.flags.director_mandate?'A new creative order':'New fans, shared power',
      epilogue:'You’ve brought younger buyers to the show and kept regulars coming back for fittings. '+(state.flags.director_mandate?'The workshop advises the streetwear designer. He makes the final call on each design.':'The director and the workshop must now agree before a jacket goes into production.')
    },
    'Renewed':{
      title:'Back in fashion',
      epilogue:'A mother books a fitting. Her daughter asks for a seat at the show. Under the '+(state.history.some(h=>h.choice==='h-hire.2')?'workshop veteran':'couture designer')+', Vauclair has won younger buyers and kept its prestige.'
    }
  };
  const result=endings[artKey];
  if(!result)throw Error('Unknown house ending: '+artKey);
  const verdict=r.co<6?'Cultural relevance lost. Money and prestige cannot make the next generation care.':r.ex<6?'Cultural relevance renewed. The house’s old exclusivity has weakened.':'Cultural relevance renewed. The house has also preserved its elite standing.';
  return {...original,...result,artKey,verdict,position:r.co<6?'Maison Vauclair · cultural relevance lost':'Maison Vauclair · cultural relevance renewed'};
}
