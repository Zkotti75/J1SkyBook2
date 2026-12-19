// Pure, fixture-local state. Official identities are scoped to a club, never a global shirt number.
export const playerKey=(club,p)=>`${club}:${p.official_player_id || p.official_id || p.id}`;
export const revision=official=>JSON.stringify(official);
export function cleanSelection(selection,allowed){
 const seen=new Set();const take=xs=>(xs||[]).filter(id=>allowed.has(id)&&!seen.has(id)&&(seen.add(id),true));
 return {...selection,starters:take(selection?.starters).slice(0,11),bench:take(selection?.bench)};
}
export function initialState(official){return {version:1,revision:revision(official),manual:false,selections:structuredClone(official),events:[],history:[]};}
export function loadState(saved,official,rosters){
 let s=saved?.version===1&&saved.selections&&typeof saved.selections==='object'?structuredClone(saved):initialState(official);
 if(!s.manual&&!s.events?.length&&s.revision!==revision(official)){const pitch=s.pitch;s=initialState(official);if(pitch)s.pitch=pitch;}
 for(const club of Object.keys(official))s.selections[club]=cleanSelection(s.selections?.[club],new Set(rosters[club].map(p=>p.key)));
 s.events=Array.isArray(s.events)?s.events:[];s.history=Array.isArray(s.history)?s.history.slice(-30):[];return s;
}
export function checkpoint(s){const n=structuredClone(s);n.history=[...(s.history||[]),{selections:s.selections,events:s.events,manual:s.manual,revision:s.revision,pitch:s.pitch||{view:'list',ends:false,manual:{}}}].slice(-30);return n;}
export function movePlayer(s,club,id,zone,replace=null,removed='bench'){
 if(zone==='starters'&&s.selections[club].starters.includes(id))return s;
 const n=checkpoint(s),t=n.selections[club];
 if(!['starters','bench','outside'].includes(zone))throw Error('名單區域不正確');
 if(zone==='starters'&&!t.starters.includes(id)&&t.starters.length>=11&&!t.starters.includes(replace))throw Error('請選擇要調出的正選');
 t.starters=t.starters.filter(x=>x!==id);t.bench=t.bench.filter(x=>x!==id);
 if(zone==='starters'&&replace&&replace!==id){t.starters=t.starters.filter(x=>x!==replace);t.bench=t.bench.filter(x=>x!==replace);if(removed==='bench')t.bench.push(replace);}
 if(zone!=='outside')t[zone].push(id);
 n.manual=true;return n;
}
export function undo(s){if(!s.history?.length)return s;const n=structuredClone(s),last=n.history.pop();Object.assign(n,last,{pitch:last.pitch||{view:'list',ends:false,manual:{}}});return n;}
export function onPitch(s,club){let ids=[...s.selections[club].starters];for(const e of s.events.filter(e=>e.club===club)){ids=ids.filter(x=>x!==e.out);ids.push(e.in);}return ids;}
export function logSub(s,event){
 const pitch=onPitch(s,event.club),sel=s.selections[event.club];
 if(!/^\d{1,3}(\+\d{1,2})?$/.test(String(event.minute)))throw Error('請輸入分鐘，例如45或90+2');
 if(event.in===event.out||!pitch.includes(event.out)||pitch.includes(event.in)||!sel.bench.includes(event.in)||s.events.some(e=>e.club===event.club&&e.out===event.in))throw Error('換人必須由場上球員換入尚未用過的後備');
 const n=checkpoint(s);n.events.push({...event,kind:'manual'});n.manual=true;return n;
}
export const changeCount=(sel,previous)=>previous?.length===11&&sel.starters.length===11?sel.starters.filter(id=>!previous.includes(id)).length:null;
export function previousStatus(p){if(!p)return 'unknown';if(p.started)return 'starter';if(p.appeared)return 'sub';if(p.selected===true)return 'unused';if(p.selected===false)return 'not-selected';return 'unknown';}
export function eligibleMetric(m){return !!(m&&m.source&&m.season&&m.competition&&m.definition&&m.cohort&&m.sample_minutes>=900&&Number.isFinite(m.percentile)&&m.percentile>=0&&m.percentile<=100);}
