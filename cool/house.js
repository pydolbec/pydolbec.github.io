// Fictional interpretation of the existing cultural-consonance resource.
// Thresholds are game design assumptions, not measurements from Dolbec (2025).
export function houseStanding(r) {
  if(r.co>=9)return {label:'In demand',detail:'The house connects with the tastes and communities shaping fashion now. The terms of that connection still matter: whose work is visible, and who has the final say?'};
  if(r.co>=6)return {label:'Strong',detail:'A new audience sees something of its world in Vauclair. Keeping that connection alive takes more than a famous name or a successful launch.'};
  if(r.co>=4)return {label:'Fragile',detail:'Younger shoppers have noticed a few pieces. They still look to other labels for the next trend.'};
  return {label:'Low',detail:'Vauclair’s name is familiar, but the people shaping taste are looking elsewhere. Prestige and resources alone do not make the house matter to them.'};
}

export function houseEnding(original,state) {
  const r=state.resources,artKey=original.title;
  const endings={
    'A beautiful museum':{
      title:'No longer cool',
      epilogue:'Colette has six months of private fittings booked. A client brings her daughter, who spends the appointment in the queue for a new label across the street.'
    },
    'Faded house':{
      title:'No longer cool or exclusive',
      epilogue:'A longtime client cancels her fitting. “Everyone has that coat.” Downstairs, two students cut through the empty shop on their way to a launch next door.'
    },
    'Lost luster':{
      title:'Popular, but less exclusive',
      epilogue:'Nora calls upstairs for more jackets. The last one is on a private client. She looks down at the queue and slips it off. “Do you have anything just for me?”'
    },
    'Subsumed, and stronger':{
      title:'New fans, old rules',
      epilogue:'Young buyers crowd the shop. Upstairs, a new jacket waits on a stand. '+(state.flags.atelier_veto?'The director reaches for the order book. Colette shakes her head. “One more fitting.” He puts it down.':'The director loves it. The board sends it back. “Keep the old collar.” The cutters reach for last year’s pattern.')
    },
    'Transformed from within':{
      title:state.flags.director_mandate?'A new creative order':'New fans, shared power',
      epilogue:state.flags.director_mandate?'Colette studies the jacket. “We would never have made this ten years ago.” She suggests a narrower sleeve. The director keeps it wide and signs the production order. Outside, customers are already waiting.':'The director brings a sketch to the workshop. Colette changes the shoulder. He changes the sleeve. They both sign the pattern. By the time the jacket reaches the runway, neither remembers who drew it first.'
    },
    'Renewed':{
      title:'Back in fashion',
      epilogue:'A mother books her usual fitting. Her daughter points to the jacket the '+(state.history.some(h=>h.choice==='h-hire.2')?'workshop veteran':'couture designer')+' sent down the runway. “Can you fit us both?” Colette pulls up a second chair.'
    }
  };
  const result=endings[artKey];
  if(!result)throw Error('Unknown house ending: '+artKey);
  const verdict=r.co<6?'Cultural relevance lost. Money and prestige cannot make the next generation care.':r.ex<6?'Cultural relevance renewed. The house’s old exclusivity has weakened.':'Cultural relevance renewed. The house has also preserved its elite standing.';
  return {...original,...result,artKey,verdict,position:r.co<6?'Maison Vauclair · cultural relevance lost':'Maison Vauclair · cultural relevance renewed'};
}
