// Fictional interpretation of the existing cultural-consonance resource.
// Thresholds are game design assumptions, not measurements from Dolbec (2025).
export function houseStanding(r) {
  if(r.co>=9)return {label:'Part of the conversation',detail:'The house connects with the tastes and communities shaping fashion now. The terms of that connection still matter: whose work is visible, and who has the final say?'};
  if(r.co>=6)return {label:'Finding renewed relevance',detail:'A new audience sees something of its world in Vauclair. Keeping that connection alive takes more than a famous name or a successful launch.'};
  if(r.co>=4)return {label:'Relevance still fragile',detail:'There are signs of a connection with a changing audience, but the house has not yet secured a place in its cultural world.'};
  return {label:'Losing cultural relevance',detail:'Vauclair’s name is familiar, but the people shaping taste are looking elsewhere. Prestige and resources alone do not make the house matter to them.'};
}

export function houseEnding(original,state) {
  const r=state.resources,artKey=original.title;
  const endings={
    'A beautiful museum':{
      title:'No longer cool',
      epilogue:'The exhibition of Vauclair’s past collections sells out. Clients still order your classic coats. Their children line up for a label that held its first show last year.'
    },
    'Faded house':{
      title:'No longer cool or exclusive',
      epilogue:'Your campaign fills the city. A client spots her bag on a discount rack and cancels her fitting. The students at the bus stop walk past the posters without looking up.'
    },
    'Lost luster':{
      title:'Popular, but less exclusive',
      epilogue:'Two friends come into the flagship wearing pieces from your last collection. They each buy a jacket. Upstairs, a longtime client asks her adviser for something she won’t see on the street.'
    },
    'Subsumed, and stronger':{
      title:'New fans, old rules',
      epilogue:'Young buyers crowd the preview. Private fittings are booked through June. '+(state.flags.atelier_veto?'The workshop can send a design back, even when the director wants it in the shops.':'Vauclair’s established leadership still decides which designs reach the stores.')
    },
    'Transformed from within':{
      title:state.flags.director_mandate?'A new creative order':'New fans, shared power',
      epilogue:'Your regular clients return for fittings and younger buyers stay for the show. '+(state.flags.director_mandate?'The cutters bring the jacket to the new director for final approval.':'The director and the workshop both have to approve the new jacket.')
    },
    'Renewed':{
      title:'Back in fashion',
      epilogue:'A mother books a fitting. Her daughter asks for a seat at the show. At the studio, the new head of menswear opens the review with a full order book.'
    }
  };
  const result=endings[artKey];
  if(!result)throw Error('Unknown house ending: '+artKey);
  const verdict=r.co<6?'Cultural relevance lost. Money and prestige cannot make the next generation care.':r.ex<6?'Cultural relevance renewed. The house’s old exclusivity has weakened.':'Cultural relevance renewed. The house has also preserved its elite standing.';
  return {...original,...result,artKey,verdict,position:r.co<6?'Maison Vauclair · cultural relevance lost':'Maison Vauclair · cultural relevance renewed'};
}
