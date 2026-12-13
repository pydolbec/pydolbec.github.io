import {consequence,showImpact} from './consequences.js';
import {period} from './reviews.js';
import {votePanel,isMeeting} from './directors.js';
import {story} from './content.js';
import {OTS} from './engine.js';
import {houseChallenge,echo} from './voices.js';
import {streetChallenge} from './street-opening.js';
import {streetChoices,money,obligations,turnText} from './street-finance.js';
import {panels} from './panels.js';
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

export function background(s,other,text){
 const sc=story.scenes[s.current],market=s.market.at(-1);
 const setup=sc.id==='reverse-rope'?(s.flags.cd?'As Vauclair’s menswear director, you approved the disputed shirt. Vauclair pays any settlement and keeps the sales revenue. Only your on-time bonus goes to your studio.':'The retailer expects a delivery from your own label today. A new print run means losing the order. The illustrator will accept a $1,000 fee with or without a public credit.'):
  sc.id==='post'&&s.history.some(h=>h.choice==='night.2')?'Rafi posted a photo of your hoodie. Orders are pouring in.':sc.setup;
 const previous=echo(s,other,text).replace('<details>','<details open>');
 return '<div class="background"><div class="eyebrow">'+s.year+' · '+esc(sc.location)+'</div>'+(setup?'<p>'+esc(sc.id==='h-board-review'?'The menswear director is leaving. Vauclair’s board must approve adding the streetwear designer to the shortlist. The final appointment is yours.':setup)+'</p>':'')+previous+(market?'<h3>The fashion world</h3><p>'+esc(market.event)+'</p>':'')+'<h3>Full conversation</h3>'+panels(sc,s,true)+'</div>';
}
export function page(s,other,text){
 const sc=story.scenes[s.current],choices=OTS.choices(story,s);
 const past=echo(s,other,true).includes('In your other story');
 const stage=panels(sc,s,text,true);
 const open=choices.filter(c=>c.available);
 if(open.length===1)return transition(s,open[0],stage,past);
 const tally=isMeeting(sc.id)?votePanel(s,text):'';
 const options=s.role==='street'?streetChoices(s,choices):'<div class="choices">'+choices.map(c=>'<button data-choice="'+c.id+'" '+(c.available?'':'disabled')+'><span>'+esc(c.l)+'</span>'+(c.available?'':'<small>'+esc(c.unavailableReason)+'</small>')+'</button>').join('')+'</div>';
 return '<section class="paper play'+(tally?' meeting':'')+'"><div class="scene-heading"><div class="scene-title"><time>'+sc.year+'</time><h1>'+esc(tally?(sc.id==='h-coalition'?'Sharing control':'The menswear shortlist'):sc.title)+'</h1></div><div class="scene-meta"><span>'+(tally?'Board meeting':esc(s.name))+' · Decision '+(s.history.filter(h=>!h.transition).length+1)+'</span><button data-context="1">'+(past?'Other story & context':'Context')+'</button></div></div>'+
 houseChallenge(s)+streetChallenge(s)+'<div class="sequence">'+stage+'</div><section class="decisions" aria-label="Your decision">'+tally+(sc.id==='h-outlets'?'<aside class="briefing"><b>Your 2020 goals</b> Win younger buyers and keep Vauclair exclusive. Bring both bars to the gold mark. Green shows each director’s support.</aside>':sc.id==='copy'?'<aside class="briefing"><b>Your audiences</b> Marcus runs a skate shop. Camille buys for a department store. Gold marks show recognition. Tap the bars for details.</aside>':'')+options+'</section><nav class="turn" aria-label="Scene pages" hidden><button data-step="-1">Back</button><span aria-live="polite"></span><button data-step="1">Next</button></nav></section>';
}
// Match dialogue in reading order, including extra lines before or after the art.
// A panel without dialogue can share a text page, so keep its exact return page.
export function readingPosition(root){
 if(!root?.querySelectorAll)return null;
 const play=root.querySelector('.play.paged');
 if(!play)return null;
 const seq=play.querySelector('.sequence');
 const page=Number(play.dataset.step);
 if(seq.hidden)return {decision:true,page};
 const frames=[...seq.querySelectorAll('.street-frame,.text-dialogue .line')];
 const first=frames.find(f=>!f.hidden);
 const words=[...seq.querySelectorAll('p')];
 const index=words.findIndex(p=>p===first||first?.contains(p));
 return {page,index:index<0?words.length-1:index,back:play.dataset.returnPage};
}
export function restorePosition(root,mark){
 if(!mark)return;
 const play=root.querySelector('.play.paged');
 if(!play)return;
 const seq=play.querySelector('.sequence');
 const frames=[...seq.querySelectorAll('.street-frame,.text-dialogue .line')];
 const per=frames.filter(f=>!f.hidden).length;
 if(!per)return;
 const pages=Math.ceil(frames.length/per);
 const line=seq.querySelectorAll('p')[mark.index];
 let index=frames.findIndex(f=>f===line||f.contains(line||null));
 if(index<0)index=line?.closest('.street-callback')===seq.firstElementChild?0:frames.length-1;
 const target=mark.decision?pages:mark.back!==undefined?Math.min(pages-1,Number(mark.back)):Math.floor(index/per);
 play.dataset.step=String(target);
 fitScene(root);
 play.dataset.returnPage=String(mark.page);
}

export function fitScene(root,move=0){
 if(!root?.querySelectorAll||typeof window.innerWidth!=='number')return;
 const play=root.querySelector('.play');if(!play)return;
 if(move)delete play.dataset.returnPage;
 const seq=play.querySelector('.sequence'),dec=play.querySelector('.decisions'),nav=play.querySelector('.turn');
 const frames=[...seq.querySelectorAll('.street-frame,.text-dialogue .line')];
 const horizontal=window.innerHeight<=540&&window.innerWidth<=1060&&window.innerWidth>window.innerHeight;
 const narrow=window.innerWidth<940||horizontal;
 const per=narrow?(horizontal||window.innerWidth<620?1:2):frames.length;
 const prior=Number(play.dataset.per||per);
 const step=Number(play.dataset.step||0);
 // Retain the first visible panel, or the choice page, across rotation.
 const index=(prior===per?step:seq.hidden?Math.ceil(frames.length/per):Math.floor(step*prior/per))+move;
 if(prior!==per)delete play.dataset.returnPage;
 play.dataset.per=String(per);
 play.classList.remove('short','paged','compact','spread');
 nav.hidden=true;seq.hidden=dec.hidden=false;
 for(const f of frames)f.hidden=false;
 if(!narrow&&play.querySelector('.street-page')){play.dataset.step='0';layoutSpread(play);return}
 const tall=()=>play.getBoundingClientRect().bottom>window.innerHeight-9;
 if(!narrow&&tall())play.classList.add('short');
 if(!narrow&&tall())play.classList.add('compact');
 if(!narrow&&!tall()){play.dataset.step='0';return}

 const pages=Math.max(1,Math.ceil(frames.length/per)),at=Math.min(pages,Math.max(0,index));
 play.classList.add('paged');play.dataset.step=at;nav.hidden=false;
 seq.hidden=at===pages;dec.hidden=!seq.hidden;
 for(const [i,f] of frames.entries())f.hidden=Math.floor(i/per)!==at;
 const prev=nav.querySelector('[data-step="-1"]'),next=nav.querySelector('[data-step="1"]');
 prev.disabled=!at;next.hidden=at===pages;
 next.textContent=at+1===pages?(play.classList.contains('passage')?'See outcome →':'See choices →'):'Next →';
 prev.textContent=at===pages?'← Scene':'← Back';
 nav.querySelector('span').textContent=at===pages?(play.classList.contains('passage')?'What happens next':'Your decision'):(at+1)+' / '+pages;
 if(narrow&&tall())play.classList.add('short');
 if(narrow&&tall())play.classList.add('compact');
 if(move){if(at===pages){dec.tabIndex=-1;dec.focus({preventScroll:true});}
 else if(!at||document.activeElement?.closest('.decisions'))next.focus({preventScroll:true});
 window.scrollTo({top:0,behavior:'instant'});}
}

// Use the widest full pair of panels that leaves the decision column and captions readable.
function layoutSpread(play){
 const comic=play.querySelector('.street-page');
 play.classList.add('spread');
 const inset=window.innerHeight<=700?4:8;
 const tall=()=>play.getBoundingClientRect().bottom>window.innerHeight-inset;
 for(const style of ['regular','short','compact']){
  if(style!=='regular')play.classList.add(style);
  const available=window.innerHeight-comic.getBoundingClientRect().top-inset-parseFloat(getComputedStyle(play).paddingBottom);
  const max=Math.floor(Math.min(play.clientWidth*.666,available*1.5));
  const limit=style==='regular'?1.22:style==='short'?1.15:1.00;
  const min=Math.min(max,Math.floor(Math.min(play.clientWidth*.55,available*limit)));
  let width=max;
  for(let attempt=0;attempt<14;attempt++){
   play.style.setProperty('--comic-width',width+'px');
   if(!tall())return;
   if(width<=min)break;
   const excess=comic.getBoundingClientRect().height-available;
   width=Math.max(min,width-Math.max(3,Math.ceil(excess>0?excess*1.48:play.clientWidth*.018)));
  }
 }
}


function transition(s,c,stage,past){
 const projected=structuredClone(s);
 OTS.choose(story,projected,c.id);
 const h=projected.history.at(-1),f=h.finance;
 const why={
 'post':'You can’t afford more hoodies or shipping samples. The last twelve go to customers.',
 'paris':'The trip to Paris is beyond your budget. You sell online from home during Fashion Week.',
 'couture':'You can’t afford to stage a show or make couture pieces. You use everyday clothes to poke fun at luxury.',
 'collab':'Your distributor requires a fee you can’t pay. You turn down Vauclair’s offer.',
 'offer':'You promised your partners to keep the collection together. That rules out the Vauclair job.',
 'forward':'There isn’t enough money for scholarships or a new team. You take paid work instead.',
 'tour-merch':'You can’t afford Rafi’s upfront fee. You agree to share the collection and its sales.',
 'flash-rights':'You can’t pay to use the old drawing. You and Ines make a new one together.',
 'local-capacity':'You can’t afford new equipment or another supplier. Luc takes the orders he can fill.',
 'no-offer':'You paused production to pay the bills. A buyer offers you another paid design job.',
 'reverse-rope':s.flags.cd?'There’s no money for a settlement. Vauclair’s menswear launch goes ahead after a legal review.':'There’s no money for a settlement. Your label launches the shirt after a legal review.',
 'quiet-season':'You can’t afford a new collection or a workshop. You take a paid project to cover rent.'
 }[s.current]||'Your earlier agreements leave one way forward.';
 const cash=f?'<p><b>Budget '+money(f.before)+' → '+money(f.after)+'</b></p>':'';
 return '<section class="paper play passage"><div class="scene-heading"><div class="scene-title"><time>'+h.year+'</time><h1>'+esc(story.scenes[s.current].title)+'</h1></div><div class="scene-meta"><span>'+esc(s.name)+' · Scene '+(s.history.length+1)+'</span><button data-context="1">'+(past?'Other story & context':'Context')+'</button></div></div><aside class="culture-context"><p>'+esc(why)+'</p></aside><div class="sequence">'+stage+'</div><section class="decisions" aria-label="What happens next"><p><b>What happened</b> '+turnText(projected,h)+'</p>'+(showImpact(h)?'<p><b>What this means for your label</b> '+esc(consequence(projected,h).impact)+'</p>':'')+cash+obligations(projected)+'<div class="choices"><button data-transition="'+c.id+'">'+(period(projected)>=0?'Review the period →':'Continue →')+'</button></div></section><nav class="turn" aria-label="Scene pages" hidden><button data-step="-1">Back</button><span aria-live="polite"></span><button data-step="1">Next →</button></nav></section>';
}

