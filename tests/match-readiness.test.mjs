import test from 'node:test';
import assert from 'node:assert/strict';
import {auditMatchReadiness,loadMatch} from '../scripts/match-readiness.mjs';
const ctx=loadMatch('data/matches/2026-12-05-urawa-nagoya.json');
const clone=()=>structuredClone(ctx);
test('final readiness checks all nine sections with separate referee assignment and history',()=>{
 const r=auditMatchReadiness(ctx,{final:true});assert.equal(r.status,'REVIEW');assert.ok(r.findings.some(f=>f.code==='SELECTED_EDITORIAL'));assert.equal(r.pages.length,9);assert.equal(r.appointment.confirmed,true);assert.equal(r.history.structured,true);assert.equal(Object.values(r.selection).reduce((n,r)=>n+r.linked,0),40);
});
test('a named referee triggers history research before kickoff even if appointment is not fully confirmed',()=>{
 const c=clone();c.dossier.match_info.officials.status='partially_confirmed';delete c.dossier.match_info.referee_statistics;const r=auditMatchReadiness(c);assert.ok(r.findings.some(f=>f.code==='REFEREE_HISTORY_SCOPE'));assert.ok(r.findings.some(f=>f.code==='OFFICIAL_APPOINTMENT'));
});
test('penalty zero needs a source role; public unavailability needs explicit reason and searched sources',()=>{
 const c=clone(),r=c.dossier.match_info.referee_statistics;r.penalties_awarded_secondary=0;assert.ok(!auditMatchReadiness(c).findings.some(f=>f.code==='REFEREE_PENALTIES'));delete r.penalties_source_role;assert.ok(auditMatchReadiness(c).findings.some(f=>f.code==='REFEREE_PENALTIES'));r.penalties={value:null,status:'not_publicly_available',reason:'官方記錄沒有判給12碼總欄，次級資料無法完整覆核。',searched_sources:r.sources};assert.ok(!auditMatchReadiness(c).findings.some(f=>f.code==='REFEREE_PENALTIES'));
});
test('source identity, sample, card counting and cutoff cannot be replaced by an appointment confirmation',()=>{
 const c=clone(),r=c.dossier.match_info.referee_statistics;r.referee_name_ja='另一人';r.complete_match_sample=0;r.as_of='2027-01-01';r.yellow_card_events=14;const codes=auditMatchReadiness(c).findings.map(f=>f.code);for(const code of ['REFEREE_IDENTITY','REFEREE_HISTORY_SCOPE','REFEREE_CARDS'])assert.ok(codes.includes(code));
});
test('stale public placeholders and an omitted section review block final readiness; meaningful limits remain',()=>{
 const c=clone();c.dossier.match_info.weather.text='賽日球場實測待公布';c.dossier.preair_readiness.sections=c.dossier.preair_readiness.sections.filter(s=>s.id!=='analytics');const r=auditMatchReadiness(c,{final:true});assert.ok(r.findings.some(f=>f.code==='STALE_TEMPLATE'&&f.section==='info'));assert.ok(r.findings.some(f=>f.code==='NINE_SECTION_REVIEW'&&f.section==='analytics'));assert.ok(!auditMatchReadiness(ctx,{final:true}).findings.some(f=>f.code==='STALE_TEMPLATE'));
});
test('missing selected cards are blockers and audit does not mutate biography or selection status',()=>{
 const c=clone(),before=JSON.stringify(c);auditMatchReadiness(c,{final:true});assert.equal(JSON.stringify(c),before);c.away.players=c.away.players.filter(p=>p.number!=='37');assert.ok(auditMatchReadiness(c).findings.some(f=>f.code==='SELECTED_CARD'&&f.detail.includes('#37')));
});
test('legacy per-selection sources and global confirmed appointments are inspected before reporting missing data',()=>{
 const c=clone();for(const t of Object.values(c.dossier.teams))delete t.lineup.sources;for(const r of c.dossier.match_info.officials.roles)delete r.status;const r=auditMatchReadiness(c,{final:true});assert.ok(!r.findings.some(f=>['SELECTION_SOURCE','OFFICIAL_APPOINTMENT'].includes(f.code)));
});
test('a later data edit invalidates final review even when its old nine-section checklist is retained',()=>{
 const c=clone();c.dossier.teams.nagoya.team_metrics.attack[0].value='9.999';assert.ok(auditMatchReadiness(c,{final:true}).findings.some(f=>f.code==='REVIEW_CHANGED_CONTENT'));
});
