import { OTS } from './engine.js';
import { story } from './content.js';
export const SAVE_PREFIX = 'off-the-street-app-v1-';
export const HOUSE_SAVE_KEY='off-the-street-house-cultural-v3';
export const saveKey=role=>role==='house'?HOUSE_SAVE_KEY:SAVE_PREFIX+role;
const VERSIONS=['0.4.6','0.4.7','0.4.8','0.5.1','0.5.2','0.5.3','0.5.4','0.5.5','0.5.6'];
export function replaySave(record, role) {
  if (!record || !['street','house'].includes(role) || record.role && record.role !== role || !Array.isArray(record.choices) || record.choices.length > 60 || !['scene','after','ending'].includes(record.phase)) throw Error('Invalid saved story');
  if(record.schema!==undefined&&record.schema!==1 || record.version && !VERSIONS.includes(record.version)) throw Error('Unsupported save version');
  if(role==='house'&&record.version&&record.version!=='0.5.6')throw Error('This house story uses the earlier financial rules.');
  const state = OTS.init(story,role,String(record.name || 'Night Shift').slice(0,24));
  for (const choice of record.choices) OTS.choose(story,state,choice);
  if (record.phase === 'after' && !state.history.length || record.phase === 'ending' && !state.finished) throw Error('Invalid saved position');
  if(record.review===true&&record.phase==='after'&&(state.finished||state.history.at(-1).year<=2013&&state.year>2013||state.history.at(-1).year<=2016&&state.year>2016))return {state,phase:'review'};
  return {state,phase:state.finished && record.phase !== 'after' ? 'ending' : record.phase};
}
export function inspectSave(storage,role) {
  const keys=[saveKey(role),...(role==='street'?['0.4.8','0.4.7','0.4.6'].map(v=>'off-the-street-streetwear-'+v):['off-the-street-house-cultural-v2'])];
  let issue=null,exists=false;
  if(role==='house'&&storage.getItem(SAVE_PREFIX+role))issue='Your earlier house story is preserved for the previous release. This edition starts a separate house story with cultural and governance rules.';
  for(const key of keys) {
    try { const raw=storage.getItem(key);if(raw){exists=true;const record=JSON.parse(raw);if(!record.version)throw Error('Missing save version');return {save:replaySave(record,role),issue,exists};} } catch { issue='The saved '+(role==='street'?'streetwear':'house')+' story could not be read. Its data has been kept.'; }
  }
  return {save:null,issue,exists};
}
export function readSave(storage,role){return inspectSave(storage,role).save}
// A tab may only advance the exact snapshot it started from.
export function saveGame(storage,state,phase,expected) {
  if(!state)return;
  const key=saveKey(state.role),raw=storage.getItem(key);
  if(expected!==undefined && raw!==expected)return false;
  if(raw){try{const r=JSON.parse(raw);if(!r.version)throw Error();replaySave(r,state.role)}catch{const backup=key+'-unreadable-backup';if(!storage.getItem(backup))storage.setItem(backup,raw)}}
  const next=JSON.stringify({schema:1,version:'0.5.6',role:state.role,name:state.name,choices:state.history.map(h=>h.choice),phase:phase==='review'?'after':phase,...(phase==='review'?{review:true}:{})});
  if(next!==raw)storage.setItem(key,next);
  return next;
}

// Keep both stories recoverable while the tab remains open even when storage is denied/full.
export function createSessionStorage(getDurable){
  const memory=new Map(),localOnly=new Set();
  let durable=null;
  try{durable=getDurable()}catch{}
  return {
    get sessionOnly(){return !durable||localOnly.size>0},
    getItem(key){
      if(durable&&!localOnly.has(key)){
        try{
          const value=durable.getItem(key);
          if(value===null)memory.delete(key);else memory.set(key,value);
          return value;
        }catch{localOnly.add(key)}
      }
      return memory.get(key)??null;
    },
    setItem(key,value){
      memory.set(key,String(value));
      if(durable&&!localOnly.has(key)){
        try{durable.setItem(key,String(value))}catch{localOnly.add(key)}
      }
    }
  };
}
