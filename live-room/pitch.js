// Coordinates are canonical, independent of screen orientation and shirt numbers.
import {checkpoint} from './model.js?v=20261219-pitch';
export const rotatePoint=(p,ends=false)=>({...p,x:ends?100-p.x:p.x,y:ends?100-p.y:p.y});
export function pitchState(s){return s.pitch||{view:'list',ends:false,manual:{}};}
export function setPitch(s,patch){const n=checkpoint(s);n.pitch={...pitchState(s),...patch};return n;}
export const swapEnds=s=>setPitch(s,{ends:!pitchState(s).ends});
export function validLayout(layout,starters){
 return !!(layout&&['official','editorial'].includes(layout.kind)&&layout.label&&
 (layout.kind!=='official'||(layout.verification_status==='verified'&&layout.source?.publisher_type==='official'&&/^https:\/\//.test(layout.source?.url||'')&&layout.source?.checked_at))&&
 starters.length===11&&layout.slots?.length===11&&new Set(layout.slots.map(p=>p.player)).size===11&&
 new Set(layout.slots.map(p=>`${p.x}:${p.y}`)).size===11&&
 layout.slots.every(p=>starters.includes(p.player)&&Number.isFinite(p.x)&&p.x>=5&&p.x<=95&&Number.isFinite(p.y)&&p.y>=5&&p.y<=95));
}
export function occupants(s,club,layout){
 if(!validLayout(layout,s.selections[club].starters))return null;
 const slots=structuredClone(layout.slots);
 for(const e of s.events.filter(e=>e.club===club)){
  const slot=slots.find(p=>p.player===e.out);if(!slot||slots.some(p=>p.player===e.in))return null;
  slot.player=e.in;
 }
 return slots.map(p=>rotatePoint(p,pitchState(s).ends));
}
// Explicit opt-in schematic: array order is NOT evidence of any player's actual role.
export function editorialLayout(starters,away=false){
 const points=[[7,50],[19,15],[19,38],[19,62],[19,85],[31,15],[31,38],[31,62],[31,85],[44,33],[44,67]];
 return {kind:'editorial',label:'手動示意格位・不是官方陣式或實際位置',slots:starters.map((player,i)=>({player,...rotatePoint({x:points[i][0],y:points[i][1]},away)}))};
}
export function resolveLayout(s,club,officialLayout){const manual=pitchState(s).manual?.[club];return validLayout(manual,s.selections[club].starters)?manual:validLayout(officialLayout,s.selections[club].starters)?officialLayout:null;}
