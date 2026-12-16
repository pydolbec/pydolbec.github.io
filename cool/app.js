import {aboutGame} from './about.js';
import {boardCard} from './presence.js';
import {boardBook,boardHeader} from './board.js';
import {feedback,receiptDetail} from './aftermath.js';
import {review,period,completed,pastReview} from './reviews.js';
import {customerQuotes,farewell} from './customers.js';
import {audience,audienceDetail} from './street-finance.js';
import {gauges,mandate} from './chair.js';
import {hearing} from './directors.js';
import {page,background,fitScene,readingPosition,restorePosition} from './reader.js';
import {houseChallenge,houseReceipt,interlude,streetAfter,bothSides,echo,coda,relationships,rewind,compare,closingStory} from './voices.js';
import {money,signedMoney,streetChoices,receipt,retrospective,obligations,lines,recordedAction,outcome,turnText} from './street-finance.js';
import {streetChallenge} from './street-opening.js';
import {historyWithScores} from './conclusion-model.js';
import {explanationHTML,mountEndingMap} from './conclusions.js';
import {houseStanding} from './house.js';
import {OTS} from './engine.js';
import {story,OPENING_ART,ACT_ONE_ART,STREET_ART,HOUSE_ART,HOUSE_END_ART} from './content.js';
import {environmentFor} from './environments.js';
import {saveKey,readSave,inspectSave,saveGame,createSessionStorage} from './saves.js';
import {panels} from './panels.js';
import {imageSize} from './images.js';

const main=document.getElementById('main'),stamp=document.getElementById('stamp'),dialog=document.getElementById('dialog');
let state=null,phase='intro',textMode=false,returnFocus=null;
const storage=createSessionStorage(()=>window.localStorage);
textMode=storage.getItem('ots-text-view')==='true';
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));


let branch=null,expectedSave,pendingStart,opening;
function resumeRole(role){
 const snapshot=storage.getItem(saveKey(role)),old=saved(role);
 if(!old)return false;
 expectedSave=snapshot;state=old.state;phase=old.phase;render();return true;
}
const opposite=role=>role==='street'?'house':'street';
function banner(){
 if(!branch)return '';
 const {original,index}=branch,h=original.history[index];
 return '<section class="replay-note"><div><strong>Original · '+h.year+'</strong><p>'+esc(recordedAction(original,h))+'</p></div><button data-return="1">Return to original</button></section>';
}
function fork(index){
 const original=branch?.original||state, next=rewind(original,index);
 branch={original,index};state=next;scene();
}
function actions(){
 if(branch)return '<div class="choices"><button data-return="1">Return to original</button><button data-fork="'+branch.index+'">Try that decision again</button></div>';
 const other=opposite(state.role),old=saved(other);
 return '<div class="end-actions"><button data-replay="1">Replay from a decision</button><p>Your saved ending stays here. Play another route and compare the two.</p><h2>Now sit on the other side of the table</h2><p>Play the decade as '+(other==='street'?'the street designer':'the chair of Maison Vauclair')+'. Look for decisions from this story as you go.</p><button data-switch="'+other+'">'+(old?(old.state.finished?'View the other ending':'Resume the other story'):other==='street'?'Build a streetwear label':'Take the chair at Vauclair')+'</button></div>';
}
function switchSide(role){
 if(resumeRole(role))return;
 pendingStart=storage.getItem(saveKey(role));
 if(role==='street'){openDialog('Name your streetwear label','<label for="other-name">Label name</label><input id="other-name" maxlength="24" value="Night Shift"><div class="dialog-actions"><button data-new-label="1">Begin in 2010</button></div>');return}
 start(role,undefined,pendingStart);
}

function saved(role){return storage?readSave(storage,role):null}
function persist(){
 if(!branch&&state){
  const next=saveGame(storage,state,phase,expectedSave);
  if(next===false){
   intro();
   openDialog('Your story changed in another tab','<p>The newer save is safe. Close this message and choose Continue to pick up where the other tab left off.</p>');
   return false;
  }
  expectedSave=next;
 }
 document.getElementById('save-status').textContent=branch?'Replay · original kept':storage.sessionOnly?'Session only — keep this tab open':state?'Saved in this browser':'Two perspectives. Your own path.'}
function sync(){
 document.body.dataset.phase=phase;document.body.dataset.textView=String(textMode);document.body.dataset.role=state?.role||'';
 const scene=phase==='after'||phase==='review'?story.scenes[state.history.at(-1).scene]:state?.current?story.scenes[state.current]:null;
 document.body.dataset.environment=environmentFor(state,scene);
 document.getElementById('board').hidden=state?.role!=='house';
 const house=state?.role==='house';
 document.getElementById('budget-head').hidden=!state||house;
 const pulse=document.getElementById('house-pulse');
 pulse.hidden=!state;
 pulse.innerHTML=house?gauges(state):state?audience(state,true,textMode):'';
 document.getElementById('board').innerHTML=house?boardHeader(state,textMode):'Board';
 document.getElementById('journal').hidden=!state;
 document.getElementById('reading').setAttribute('aria-pressed',String(textMode));document.getElementById('reading').textContent=textMode?'Comic view':'Text view';document.getElementById('save-status').hidden=!storage.sessionOnly;document.getElementById('journal').textContent='Journal';
 if(state){document.getElementById('budget-label').textContent=state.role==='house'?'Cultural relevance':'Budget';document.getElementById('budget-value').textContent=state.role==='house'?(phase==='ending'?(state.resources.co<6?'No longer cool':'Culturally relevant'):houseStanding(state.resources).label):money(state.resources.$)}
 stamp.textContent=scene?.year||'2010–2020';
}
function finishRender(){if(persist()===false)return false;sync();fitSheet();const h=main.querySelector('h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}window.scrollTo({top:0,behavior:'instant'})}
function intro(){
 branch=null;state=null;opening=null;phase='intro';
 const street=saved('street'),house=saved('house');
 const issues=['street','house'].map(role=>inspectSave(storage,role).issue).filter(Boolean);
 const resume=(s,role)=>s?`<button class="secondary" data-resume="${role}">Continue ${role==='street'?esc(s.state.name):'Maison Vauclair'}<small>${s.state.finished?'2020 · Your ending':s.state.year+' · '+s.state.history.length+' scene'+(s.state.history.length===1?'':'s')+' completed'}</small></button>`:'';
 main.innerHTML=`<section class="paper welcome-page">
 <div class="intro-layout">
  <div class="intro-copy">
   <div class="eyebrow">An interactive story · 2010–2020</div>
   <h1>Who gets to shape high fashion?</h1>
   <p>Two friends are printing T-shirts in a basement when they spot their design on a Paris runway. Maison Vauclair, a luxury fashion house, used it without asking.</p>
   <p>The designers want to break into high fashion. Vauclair wants their young fans.</p>
  </div>
  <img class="intro-art" src="${OPENING_ART[2]}" ${imageSize(OPENING_ART[2])} alt="A T-shirt hanging in the studio and a Paris runway look on a laptop bear the same portrait.">
 </div>
 <div class="intro-game"><p><strong>Choose a side.</strong> Spend a decade deciding who gets credit, who gets paid and who controls the designs.</p></div>
 ${issues.map(message=>`<p class="save-warning" role="status">${esc(message)}</p>`).join('')}<aside class="phone-tip"><svg viewBox="0 0 32 32" width="28" height="28" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><rect x="3" y="12" width="26" height="16" rx="3"/><path d="M24 12v16M5 9Q13 -2 24 8M24 2v6h-6"/></svg><span><strong>Turn your phone sideways</strong> to see the artwork and dialogue side by side.</span></aside><div class="role-grid"><section class="role-card"><h2 class="eyebrow">The streetwear designer</h2><p>You and Maya have $6,000, 40 shirts and rent to pay. Can you win over Paris without losing your first fans?</p><label for="name">Name your streetwear label</label><input id="name" value="${esc(street?.state.name||'Night Shift')}" maxlength="24" autocomplete="off"><button data-start="street">Start your label</button>${resume(street,'street')}</section><section class="role-card"><h2 class="eyebrow">The chair of Maison Vauclair</h2><p>Your clients buy couture. Their children buy hoodies at skate shops. Can you attract younger buyers and keep Vauclair exclusive?</p>${boardCard(house?.state,textMode,'welcome')}<button data-start="house">Lead Vauclair</button>${resume(house,'house')}</section></div><div class="intro-foot">
 <p>Play both roles to see how much power comes with a name on the label.</p>
 <div class="intro-links"><span><strong>10–15 minutes per story.</strong> Each story saves separately.</span><a href="./endings.html">Explore endings · spoilers</a></div>
 </div></section>`;
 finishRender();
}



function scene(){
 if(state.finished)return ending();
 phase='scene';
 main.innerHTML=banner()+page(state,saved(opposite(state.role))?.state,textMode);
 finishRender();fitScene(main);
}

function after(){
 phase='after';main.innerHTML=banner()+feedback(state,textMode);finishRender();
}
function reviewPage(){
 phase='review';main.innerHTML=banner()+review(state,textMode);finishRender();
}
function onward(){if(period(state)>=0)reviewPage();else scene()}
function render(){if(phase==='setup')return setup();if(!state)return intro();if(phase==='after')return after();if(phase==='review')return reviewPage();if(state.finished)return ending();scene()}
function openDialog(title,body){returnFocus=document.activeElement;dialog.scrollTop=0;dialog.innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${esc(title)}</h2><button class="dialog-close" data-close>Close</button></div>${body}`;dialog.showModal();dialog.querySelector('[data-close]').focus()}
function closeDialog(){dialog.close();returnFocus?.focus()}
function recap(show){
 main.querySelector('.recap-book').hidden=!show;
 main.querySelector('.ending-explorer').hidden=show;
 document.getElementById('map-recap').textContent=show?'Explore endings':'Story recap';
 window.scrollTo({top:0,behavior:'instant'});
}
document.getElementById('map-recap').addEventListener('click',()=>recap(main.querySelector('.recap-book').hidden));
document.getElementById('map-back').addEventListener('click',()=>main.querySelector('.ending-lead [data-section=last]').click());
function boardState(){return state?.role==='house'?state:saved('house')?.state}
function openBoard(view){openDialog('Vauclair board',boardBook(boardState(),textMode,view))}
document.getElementById('house-pulse').addEventListener('click',e=>{
 if(state?.role==='street'&&e.target.closest('.fan-button'))openDialog('Your audiences',audienceDetail(state,textMode));
});
document.getElementById('board').addEventListener('click',()=>openBoard(state.history.length?'support':'guide'));
function journal(){const canFork=state.finished&&!branch;openDialog('Decision journal',`<p>${esc(state.name)} · ${state.history.length} scene${state.history.length===1?'':'s'} · ${state.role==='house'?'<span class="journal-gauges">'+gauges(state)+'</span>':money(state.resources.$)+' available</p><p class="street-audiences">'+audience(state,false,textMode)}</p>${canFork?'<p>Choose a starting point. The original stays saved. Your replay lasts until you leave it or reload.</p>':''}${state.role==='house'?'<button class="journal-board" data-board-record="1">View board</button>':''}${obligations(state)}${completed(state).length?'<div class="journal-buttons">Reviews '+completed(state).map((name,i)=>'<button data-archive="'+i+'">'+name+'</button>').join('')+'</div><div class="journal-reviews" aria-live="polite"></div>':''}${state.history.length?state.history.map(h=>`<article class="journal-entry"><div class="eyebrow">${h.year} · ${esc(h.scene==='h-board-review'?'The menswear shortlist':story.scenes[h.scene].title)}</div><h3>${h.transition?"Story event":"Decision"} · ${esc(recordedAction(state,h))}</h3><p>${turnText(state,h)}</p>${h.finance?`<p class="journal-balance">${signedMoney(h.finance.after-h.finance.before)} · ${money(h.finance.after)} remaining</p>${lines(h)}`:''}${canFork&&!h.transition?'<button data-fork="'+state.history.indexOf(h)+'">Replay from here</button>':''}</article>`).join(''):'<p>Your first decision is still ahead of you.</p>'}`)}
// Keep the opening outside the decision history and leave any prior save intact until play begins.
function start(role,name,snapshot){
 expectedSave=snapshot;branch=null;state=null;
 opening={role,name:name||'Night Shift'};phase='setup';setup();
}
function setup(){
 const street=opening.role==='street';
 const art=street?ACT_ONE_ART.mood[3]:ACT_ONE_ART['h-street-look'][1];
 main.innerHTML=`<section class="paper story-opening">
  ${textMode?'':`<img src="${art.src}" ${imageSize(art.src)} alt="${esc(art.alt)}">`}
  <div>
   <div class="eyebrow">2010 &middot; ${street?'Basement studio':'Paris, Vauclair headquarters'}</div>
   ${street?`<h1>Forty shirts a week</h1>
   <p>You and your friend Maya run <strong>${esc(opening.name)}</strong> out of a basement. Local skaters can spot your T-shirts from across the street. Fashion buyers in Paris have never heard of you.</p>
   <p>You dream of showing a collection in Paris. For now, you and Maya watch the runway shows on a laptop while the ink dries.</p>
   <p>Tonight, a model walks out at Maison Vauclair wearing a print you and Maya made last summer.</p>`:
   `<h1>The Vauclair name</h1>
   <p>You chair <strong>Maison Vauclair</strong>, a 160-year-old Paris fashion house. Your clients still come for private fittings. Their children queue for a small streetwear label’s T-shirts.</p>
   <p>To win them over, your team copied one of the label’s prints for the runway. The designers have noticed.</p>
   <p>Your outlets make good money selling bags with the Vauclair logo at half price. Your finance director wants twenty more outlets. How exclusive can Vauclair stay?</p>`}
   <button data-begin="${opening.role}">${street?'Turn to Maya':'Meet the finance director'} &rarr;</button>
  </div>
 </section>`;
 finishRender();
 document.body.dataset.environment=street?'studio':'office';
}
function requestStart(role){pendingStart=storage.getItem(saveKey(role));const name=document.getElementById('name').value.trim().slice(0,24)||'Night Shift';if(inspectSave(storage,role).exists){openDialog('Start a new story?',`<p>This replaces the saved ${role==='street'?'streetwear':'house'} story in this browser. The other role’s story stays saved.</p><div class="dialog-actions"><button data-confirm-start="${role}" data-name="${esc(name)}">Start a new story</button><button data-close>Keep my saved story</button></div>`)}else start(role,name,pendingStart)}
main.addEventListener('click',event=>{
 const b=event.target.closest('button');if(!b||b.disabled||(event.detail>1&&!b.dataset.step))return;
 try{
  if(b.dataset.showMap){recap(false);return}
  if(b.dataset.section){
   const dest=b.dataset.section;if(dest==='more')recap(!!branch);
   for(const [k,cls] of Object.entries({lead:'ending-lead',last:'last-page',more:'more-page'}))main.querySelector('.'+cls).hidden=k!==dest;
   fitSheet();main.querySelector('.'+({lead:'ending-lead',last:'last-page',more:'more-page'})[dest]+' button')?.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
  }else if(b.dataset.board==='votes')openDialog('What the directors think',hearing(state,textMode));
  else if(b.dataset.board==='guide')openBoard();
  else if(b.dataset.receipt)openDialog(state.role==='house'?'The response at Vauclair':'Decision and budget',receiptDetail(state,textMode));
  else if(b.hasAttribute('data-continue-review')&&phase==='review')scene();
  else if(b.dataset.context)openDialog(story.scenes[state.current].title,background(state,saved(opposite(state.role))?.state,textMode));
  else if(b.dataset.step)fitScene(main,Number(b.dataset.step));
  else if(b.dataset.replay)journal();
  else if(b.dataset.return&&branch){state=branch.original;branch=null;ending()}
  else if(b.dataset.fork!==undefined)fork(Number(b.dataset.fork));
  else if(b.dataset.switch)switchSide(b.dataset.switch);
  else if(b.dataset.start)requestStart(b.dataset.start);
  else if(phase==='setup'&&b.dataset.begin===opening.role){
   state=OTS.init(story,opening.role,opening.name);opening=null;scene();
  }
  else if(b.dataset.resume){resumeRole(b.dataset.resume)}
  else if(b.dataset.transition&&phase==='scene'){
   const available=OTS.choices(story,state).filter(c=>c.available);
   if(available.length!==1||available[0].id!==b.dataset.transition)return;
   const candidate=structuredClone(state);OTS.choose(story,candidate,b.dataset.transition);state=candidate;onward()
  }
  else if(b.dataset.choice&&phase==='scene'){const candidate=structuredClone(state);OTS.choose(story,candidate,b.dataset.choice);state=candidate;after()}
  else if(b.hasAttribute('data-next')&&phase==='after')onward();
 }catch(error){openDialog('The next step could not be completed',`<p>Your current story remains in this tab. Close this message to try again, or return to the front page.</p><p class="note">${esc(error.message)}</p>`)}
});
dialog.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.minutes){
 const view=b.dataset.minutes;
 dialog.querySelector('.board-book').outerHTML=boardBook(boardState(),textMode,view);
 dialog.querySelector('[data-minutes][aria-pressed=true]').focus({preventScroll:true});
 dialog.scrollTop=0;
 return;
}if(b.dataset.boardRecord){closeDialog();openBoard();return}
if(b.dataset.archive!==undefined){dialog.querySelector('.journal-reviews').innerHTML=pastReview(state,Number(b.dataset.archive));dialog.querySelector('.journal-reviews').scrollIntoView({block:'nearest'});return}if(b.dataset.fork!==undefined){closeDialog();fork(Number(b.dataset.fork))}else if(b.dataset.newLabel){const name=document.getElementById('other-name').value.trim().slice(0,24);closeDialog();start('street',name,pendingStart)}else if(b.dataset.confirmStart){const role=b.dataset.confirmStart,name=b.dataset.name;closeDialog();start(role,name,pendingStart)}else if(b.hasAttribute('data-close'))closeDialog()});
document.getElementById('home').addEventListener('click',event=>{
 if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 event.preventDefault();
 if(phase==='intro')window.scrollTo({top:0,behavior:'instant'});
 else intro();
});
document.getElementById('journal').addEventListener('click',journal);
document.getElementById('about').addEventListener('click',()=>openDialog('About the game',aboutGame));
document.getElementById('reading').addEventListener('click',()=>{
 const mark=readingPosition(main);
 textMode=!textMode;
 try{storage?.setItem('ots-text-view',String(textMode))}catch{}
 if(phase==='ending'){
  // Leave the current page, open details, replay and interactive strategy map mounted.
  const lead=main.querySelector('.ending-lead');
  if(textMode)lead.querySelector('.ending-art')?.remove();
  else lead.insertAdjacentHTML('beforeend',streetEndingArt(OTS.ending(story,state)));
  main.querySelector('.last-page .coda').outerHTML=coda(state,textMode);
  sync();
  if(main.querySelector('.more-page').hidden)fitSheet();
  return;
 }
 render();restorePosition(main,mark);
});
main.addEventListener('error',event=>{
 const img=event.target;if(!(img instanceof HTMLImageElement)||img.dataset.failed)return;
 img.dataset.failed='true';img.hidden=true;const label=document.createElement('p');label.className='art-status';label.textContent='Illustration unavailable. The story continues below.';
 const frame=img.closest('.street-art');if(frame){frame.classList.add('art-unavailable');frame.append(label)}else img.after(label);
},true);
// Every transition is already saved. A departing stale tab must not rewrite a newer save.





function streetEndingArt(e){if(textMode)return '';const art=state.role==='street'?STREET_ART.endings[e.title]:HOUSE_END_ART[e.artKey||e.title];return art?`<img class="ending-art" src="${art.src}" ${imageSize(art.src)} alt="${esc(art.alt)}">`:''}
function ending(){phase='ending';const e=OTS.ending(story,state);stamp.textContent='2020';main.innerHTML=`<section class="paper finale"><div class="ending-lead"><div><div class="eyebrow">2020 · Your ending</div><h1>${esc(e.title)}</h1><p><strong>${esc(e.position)}</strong></p><p>${esc(closingStory(state,e))}</p>${customerQuotes(farewell(state,e.title),textMode,true)}${mandate(state)}${boardCard(state,textMode,'ending')}<button data-section="last">After your last decision →</button></div>${streetEndingArt(e)}</div><div class="last-page" hidden>${coda(state,textMode)}<div class="end-nav"><button data-section="lead">← Ending</button><button data-section="more">Compare &amp; replay →</button></div></div><div class="more-page" hidden><details class="ending-explorer" open><summary>Explore other strategy mixes and endings</summary><div id="ending-map"></div></details><section class="recap-book" hidden><button class="back-link" data-show-map="1">← Explore endings</button>${branch?compare(branch.original,state,branch.index):''}${bothSides(state,saved(opposite(state.role))?.state)}${actions()}${explanationHTML(state)}${relationships(state)}<details><summary>Agreements and consequences</summary>${e.changes.map(x=>`<p>${esc(x)}</p>`).join('')}</details>${state.role==='street'?retrospective(state):''}<p class="event">${esc(e.market)}</p><details><summary>All your decisions and their effects</summary><p>Each line shows what changed that turn. A change can also come from an earlier decision, such as a payment arriving or a past partnership bringing buyers back.</p><p>${esc(Object.entries(e.resources).filter(([k])=>k!=="ct").map(([k,v])=>({cr:'Street recognition',cm:'Fashion recognition',st:'Status',au:'Creative freedom',ex:'Exclusivity',co:'Cultural relevance',ct:'Control','$':'Budget'}[k]||k)+': '+(k==='$'?money(v):v)).join(' · '))}</p><ol class="log">${historyWithScores(state).map(h=>`<li><b>${h.year} · ${h.transition?"Story event · ":""}${esc(recordedAction(state,h))}</b><br>${turnText(state,h)}${h.changes.length?`<br><strong>${esc(h.changes.join(" · "))}</strong>`:""}</li>`).join('')}</ol>${state.role==='house'?'<p>When new designers joined the house, who kept the final say?</p>':''}</details></section></div></section>`;if(finishRender()===false)return;stamp.textContent='2020';mountEndingMap(document.getElementById('ending-map'),branch?.original||state,{played:branch?state:null});if(branch&&typeof window.innerWidth==='number')main.querySelector('[data-section=more]').click()}

function fitSheet(){
 if(typeof window.innerWidth!=='number'||phase==='scene')return;
 const sheet=main.querySelector('.paper');if(!sheet)return;
 sheet.classList.remove('trim','mini');
 if(sheet.getBoundingClientRect().bottom>window.innerHeight-9)sheet.classList.add('trim');
 if(sheet.getBoundingClientRect().bottom>window.innerHeight-9)sheet.classList.add('mini');
}
let refresh;
window.addEventListener('resize',()=>{clearTimeout(refresh);refresh=setTimeout(()=>phase==='scene'?fitScene(main):fitSheet(),90)});
intro();
