const SCENE_ENVIRONMENTS = {
 copy:'studio',make:'studio',mood:'home',night:'venue',shelf:'showroom',post:'home',
 paris:'showroom',name:'home',couture:'showroom',collab:'showroom',bomber:'showroom',
 offer:'office',heritage:'atelier',story:'home',stake:'office',forward:'home',
 'h-outlets':'office','h-street-look':'atelier','h-monogram':'office',
 'h-generation-gap':'office','h-paris':'office','h-sweatshirt':'office',
 'h-official':'office','h-collab':'office','h-bomber':'showroom','h-hire':'office',
 'h-codes':'atelier','h-story':'office','h-stake':'office','h-drops':'office',
 'public-echo':'studio','legal-reply':'office','club-night':'venue','tour-merch':'venue',
 'flash-rights':'community','local-capacity':'studio','italian-terms':'atelier',
 'off-calendar':'community','outside-deal':'home','crew-credit':'home',
 'funding-crisis':'home','no-offer':'showroom','reverse-rope':'home',
 'access-rope':'community','h-outlet-pressure':'office','h-archive':'atelier',
 'h-committee':'office','h-coalition':'office','h-workshop':'atelier',
 'h-final-rope':'office','quiet-season':'home','partner-terms':'home',
 'showroom-selection':'community','h-board-review':'office','partner-counter':'home'
};
function homeEnvironment(s){
 if(!s)return 'studio';
 const f=s.flags;
 if(s.role==='house'||f.cd)return 'atelier';
 // Pausing the label does not erase the person's practice or imply luxury.
 if(f.paused_label)return 'studio';
 if(f.sold)return 'showroom';
 if(f.shared_showroom||f.collective_credit||f.shared_credit||f.quiet_community||f.collective_access)return 'community';
 if(f.retail_alliance||s.history.some(h=>h.choice==='forward.3'))return 'showroom';
 return 'studio';
}
function environmentFor(s,scene){
 const key=scene?SCENE_ENVIRONMENTS[scene.id]:null;
 return !key||key==='home'?homeEnvironment(s):key;
}

export {environmentFor};