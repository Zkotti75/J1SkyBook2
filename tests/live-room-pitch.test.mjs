import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {initialState,logSub,undo,loadState,movePlayer} from '../live-room/model.js';
import {pitchState,setPitch,swapEnds,rotatePoint,validLayout,editorialLayout,resolveLayout,occupants} from '../live-room/pitch.js';
const ids=c=>Array.from({length:20},(_,i)=>`${c}:${i}`),official=Object.fromEntries(['home','away'].map(c=>[c,{starters:ids(c).slice(0,11),bench:ids(c).slice(11),status:'confirmed'}])),rosters=Object.fromEntries(['home','away'].map(c=>[c,ids(c).map(key=>({key}))]));
const layouts=Object.fromEntries(['home','away'].map((c,i)=>[c,editorialLayout(official[c].starters,!!i)]));
test('List defaults; missing or unverified coordinates cannot become an official formation',()=>{
 const s=initialState(official);assert.equal(pitchState(s).view,'list');const first=setPitch(s,{view:'pitch',manual:layouts});assert.equal(pitchState(undo(JSON.parse(JSON.stringify(first)))).view,'list');assert.equal(resolveLayout(s,'home',null),null);
 const l={...structuredClone(layouts.home),kind:'official'};assert.equal(validLayout(l,official.home.starters),false);
 l.source={url:'https://example.org/official',checked_at:'2026-12-19',publisher_type:'official'};l.verification_status='verified';assert.equal(validLayout(l,official.home.starters),true);
 l.slots[0].x=NaN;assert.equal(validLayout(l,official.home.starters),false);
});
test('both axes rotate; two swaps round trip both clubs, ownership and labels stay unchanged',()=>{
 const s=setPitch(initialState(official),{view:'pitch',manual:layouts});const n=swapEnds(s),twice=swapEnds(n);
 for(const c of ['home','away']){const a=occupants(s,c,layouts[c]),b=occupants(n,c,layouts[c]);assert.deepEqual(b,a.map(p=>rotatePoint(p,true)));assert.deepEqual(occupants(twice,c,layouts[c]),a);assert.deepEqual(n.selections[c],s.selections[c]);}
 const rm={player:'home:8',x:38,y:85};assert.deepEqual(rotatePoint(rm,true),{player:'home:8',x:62,y:15});
});
test('substitution after swapping inherits the current exact slot; undo restores incoming/outgoing and then orientation',()=>{
 let s=setPitch(initialState(official),{manual:layouts,view:'pitch'});s=swapEnds(s);const before=occupants(s,'home',layouts.home),out=before[8];
 const n=logSub(s,{club:'home',minute:60,out:out.player,in:'home:11'}),after=occupants(n,'home',layouts.home);
 assert.deepEqual(after[8],{...out,player:'home:11'});assert.deepEqual(n.selections,s.selections);assert.equal(new Set(after.map(p=>p.player)).size,11);
 assert.deepEqual(occupants(undo(n),'home',layouts.home),before);assert.equal(pitchState(undo(undo(n))).ends,false);
 const reload=loadState(JSON.parse(JSON.stringify(n)),official,rosters);assert.deepEqual(occupants(reload,'home',layouts.home),after);
});
test('late official update preserves manual overrides and events; incompatible positional data falls back safely',()=>{
 let s=setPitch(initialState(official),{manual:layouts,view:'pitch'});s=logSub(s,{club:'away',minute:45,out:'away:3',in:'away:11'});
 const newer=structuredClone(official);newer.home.as_of='new';const n=loadState(s,newer,rosters);assert.deepEqual(n.events,s.events);assert.deepEqual(n.pitch,s.pitch);assert.deepEqual(n.selections,s.selections);
 const edited=movePlayer(setPitch(initialState(official),{manual:layouts}),'home','home:11','starters','home:2');assert.equal(resolveLayout(edited,'home',null),null);
 const empty=initialState({home:{starters:[],bench:[]}});assert.equal(resolveLayout(empty,'home',layouts.home),null);
});
test('real match and research-less fixture remain List without fabricated positional data; integration preserves quick-card hooks',()=>{
 const m=JSON.parse(fs.readFileSync('data/matches/2026-12-19-kobe-yokohama-fm.json'));for(const c of [m.home,m.away])assert.ok(!m.teams[c].lineup.pitch_positions);
 const js=fs.readFileSync('live-room/room.js','utf8'),css=fs.readFileSync('live-room/room.css','utf8');assert.match(js,/data-player/);assert.match(js,/\$\{board\(\)\}/);assert.match(css,/min-width:700px/);assert.doesNotMatch(css,/rotate\(180deg\)/);
});
test('official Dec19 formations reconcile exact stable IDs and roster-based groupings are not used as positions',()=>{
 const m=JSON.parse(fs.readFileSync('data/matches/2026-12-19-kobe-yokohama-fm.json')),layouts=JSON.parse(fs.readFileSync('live-room/formations.json')).fixtures['2026-12-19-kobe-yokohama-fm'];
 for(const c of [m.home,m.away]){const ids=m.teams[c].lineup.starters.map(p=>c+':'+p.official_id);assert.equal(validLayout(layouts[c],ids),true);assert.equal(layouts[c].source.url,'https://www.jleague.jp/match/j1/2026/121907/#lineup');assert.match(layouts[c].label,/非即時追蹤/);}
 assert.equal(layouts.kobe.shape,'4-1-2-3');assert.equal(layouts['yokohama-fm'].shape,'3-4-1-2');
 const cb=layouts.kobe.slots.find(s=>s.player==='kobe:1504442'),other=layouts.kobe.slots.find(s=>s.player==='kobe:1101309');assert.equal(cb.x,other.x);assert.notEqual(cb.y,other.y); // 髙橋壱晟 is in official back four despite the roster's broad MF label.
});
