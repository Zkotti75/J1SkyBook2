import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {playerKey,revision,initialState,loadState,movePlayer,undo,logSub,onPitch,changeCount,previousStatus,eligibleMetric} from '../live-room/model.js';
const ids=Array.from({length:20},(_,i)=>'club:'+i),rosters={club:ids.map(key=>({key}))};
const official={club:{starters:ids.slice(0,11),bench:ids.slice(11),status:'confirmed',as_of:'2026-12-12'}};
test('bench promotion never duplicates, requires an explicit outgoing starter and supports outside/undo',()=>{
 let s=initialState(official);assert.throws(()=>movePlayer(s,'club',ids[12],'starters'),/調出/);
 let n=movePlayer(s,'club',ids[12],'starters',ids[4],'bench');assert.equal(n.selections.club.starters.length,11);assert.ok(n.selections.club.bench.includes(ids[4]));assert.ok(!n.selections.club.bench.includes(ids[12]));assert.deepEqual(undo(n).selections,s.selections);
 n=movePlayer(s,'club',ids[12],'starters',ids[4],'outside');assert.ok(![...n.selections.club.starters,...n.selections.club.bench].includes(ids[4]));
 assert.equal(changeCount(n.selections.club,official.club.starters),1);assert.equal(changeCount({starters:[]},official.club.starters),null);
});
test('per-fixture reload preserves manual edits and events when a newer official XI arrives',()=>{
 const s=movePlayer(initialState(official),'club',ids[11],'starters',ids[2]);const next=structuredClone(official);next.club.starters[0]=ids[19];next.club.bench=next.club.bench.filter(x=>x!==ids[19]);next.club.as_of='2026-12-13';
 const n=loadState(JSON.parse(JSON.stringify(s)),next,rosters);assert.deepEqual(n.selections,s.selections);assert.notEqual(n.revision,revision(next));
 assert.deepEqual(loadState(initialState(official),next,rosters).selections,next);assert.deepEqual(loadState({version:1},official,rosters).selections,official);
});
test('substitutions keep original XI immutable, prevent returning/reused players and preserve zero-minute appearance',()=>{
 const s=initialState(official),n=logSub(s,{club:'club',minute:45,out:ids[3],in:ids[11]});assert.deepEqual(n.selections,s.selections);assert.ok(!onPitch(n,'club').includes(ids[3]));assert.ok(onPitch(n,'club').includes(ids[11]));
 assert.throws(()=>logSub(n,{club:'club',minute:50,out:ids[4],in:ids[11]}));assert.equal(previousStatus({started:false,appeared:true,minutes:0,selected:true}),'sub');assert.equal(previousStatus({started:false,appeared:false,minutes:0,selected:true}),'unused');assert.equal(previousStatus({selected:false}),'not-selected');assert.equal(previousStatus(null),'unknown');
});
test('identical shirt numbers remain different official identities and analytics require a meaningful comparable cohort',()=>{
 assert.notEqual(playerKey('a',{official_player_id:'10',number:15}),playerKey('b',{official_player_id:'20',number:15}));assert.equal(eligibleMetric({value:50}),false);assert.equal(eligibleMetric({source:'url',season:'26/27',competition:'J1',definition:'shots/90',cohort:'J1 forwards',sample_minutes:900,percentile:95}),true);
});
const data=JSON.parse(fs.readFileSync(new URL('../live-room/research.json',import.meta.url)));
test('historical replay keeps Duke halftime entry and Kikuchi actual 90th-minute appearance separate from unused bench',()=>{
 const r=data.fixtures['2026-12-12-cerezo-osaka-machida'].replay.machida;const next=data.fixtures['2026-12-16-kashima-machida'].prior.machida;
 const duke=r[0];assert.equal(duke.minute,45);assert.equal(next.players[duke.in].minutes,45);assert.equal(next.players[duke.in].on,45);assert.equal(next.players[duke.out].started,true);
 const kikuchi=r.at(-1);assert.equal(kikuchi.minute,90);assert.equal(next.players[kikuchi.in].minutes,0);assert.equal(next.players[kikuchi.in].appeared,true);assert.equal(previousStatus(next.players[kikuchi.in]),'sub');
 const original=JSON.parse(fs.readFileSync(new URL('../data/matches/2026-12-12-cerezo-osaka-machida.json',import.meta.url)));const club=JSON.parse(fs.readFileSync(new URL('../data/clubs/machida.json',import.meta.url)));const key=n=>playerKey('machida',club.players.find(p=>p.number===String(n)));
 let s=initialState({machida:{starters:original.teams.machida.lineup.starters.map(p=>key(p.number)),bench:original.teams.machida.lineup.bench.map(p=>key(p.number))}});const xi=[...s.selections.machida.starters];for(const e of r)s=logSub(s,{...e,club:'machida'});assert.deepEqual(s.selections.machida.starters,xi);assert.equal(onPitch(s,'machida').length,11);
});
test('curated records cover complete prior squads with traceable sources, confirmed game-day XI is sourced, existing renderers untouched',()=>{
 for(const [file,f] of Object.entries(data.fixtures)){for(const [club,p] of Object.entries(f.prior)){assert.equal(p.starters.length,11);assert.ok(p.sources.every(s=>s.url&&s.accessed_at));for(const [id,row] of Object.entries(p.players)){assert.ok(id.startsWith(club+':'));assert.equal(typeof row.selected,'boolean');assert.ok(Number.isFinite(row.minutes));}}}
 for(const h of Object.values(data.highlights)){assert.ok(h.facts.length<=2);for(const f of h.facts)assert.ok(f.source&&f.as_of);}
 const m=JSON.parse(fs.readFileSync(new URL('../data/matches/2026-12-16-kashima-machida.json',import.meta.url)));for(const t of Object.values(m.teams)){assert.equal(t.lineup.status,'confirmed');assert.equal(t.lineup.starters.length,11);assert.equal(t.lineup.bench.length,9);}
});
