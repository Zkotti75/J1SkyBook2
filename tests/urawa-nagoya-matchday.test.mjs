import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {MATCH_PAGES,renderMatchPage} from '../match.js';
const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url)));const d=read('data/matches/2026-12-05-urawa-nagoya.json'),home=read('data/clubs/urawa.json'),away=read('data/clubs/nagoya.json');
test('Dec5 official squads retain all 40 card links without regressing the nine-section layout or treating Kaneko as absent',()=>{
 assert.deepEqual(MATCH_PAGES.map(p=>p.id),['info','availability','rotation','comparison','logs','preview','quotes','analytics','players']);
 assert.equal(d.match_info.officials.roles.length,6);assert.equal(d.match_info.officials.roles[0].name_ja,'御厨 貴文');
 const html=renderMatchPage({home,away,dossier:d,date:d.date,page:'rotation'});
 for(const [slug,club]of [['urawa',home],['nagoya',away]]){
  const t=d.teams[slug],selected=[...t.lineup.starters,...t.lineup.bench];assert.equal(t.lineup.starters.length,11);assert.equal(t.lineup.bench.length,9);assert.equal(new Set(selected.map(p=>p.number)).size,20);
  for(const p of selected){assert.equal(club.players.find(c=>c.number===p.number).id,p.player_id);assert.ok(html.includes('#/club/'+slug+'/player/'+p.number));}
  for(const key of ['minutes','prior_minutes'])assert.equal(t.workload.minutes.reduce((n,p)=>n+p[key],0),990);
  assert.ok(t.workload.minutes_note.includes('U21'));assert.deepEqual(t.workload_absences.confirmed_rest,[]);
 }
 assert.ok(d.teams.urawa.lineup.bench.some(p=>p.number==='7'));assert.ok(!d.teams.urawa.workload_absences.unexplained.some(p=>p.number==='7'));
 const risk=d.teams.urawa.yellow_risk.find(p=>p.number==='3');assert.equal(risk.effective_yellows,3);assert.equal(risk.competition,'J1');assert.ok(risk.text.includes('聯賽盃'));
 const info=renderMatchPage({home,away,dossier:d,date:d.date,page:'info'}),stories=renderMatchPage({home,away,dossier:d,date:d.date,page:'availability'});assert.ok(!info.includes('<h3>開波講稿</h3>'));assert.ok(stories.includes('<h3>開波講稿</h3>'));assert.ok(stories.includes('本季常規J1累積3黃')); 
});
test('Dec5 final sweep renders sourced analytics and U21 load without stale research templates or false certainty',()=>{
 const ctx={home,away,dossier:d,date:d.date};
 for(const page of MATCH_PAGES.map(p=>p.id)){
  const html=renderMatchPage({...ctx,page});
  assert.ok(!/待賽前核實|待Football LAB統計核對|等待本場戰術研究|尚未收錄本場焦點球員|尚未取得可核對訪問/.test(html),page);
 }
 const info=renderMatchPage({...ctx,page:'info'});assert.ok(info.includes('16.7°C'));assert.ok(info.includes('並非開賽時球場實測'));assert.ok(info.includes('6場完整主吹樣本'));assert.ok(info.includes('15次黃牌'));assert.ok(info.includes('透明次級統計'));assert.ok(info.includes('45+1'));
 const analytics=renderMatchPage({...ctx,page:'analytics'});for(const v of ['1.391','1.480','1.260','1.276','15.4','13.5'])assert.ok(analytics.includes(v));
 const rotation=renderMatchPage({...ctx,page:'rotation'});assert.ok(rotation.includes('另11月29日U21踢足90分鐘'));assert.ok(rotation.includes('U21額外負荷'));assert.ok(rotation.includes('球會未有公布本場缺席原因'));
 const availability=renderMatchPage({...ctx,page:'availability'});assert.ok(availability.includes('左脛骨內踝疲勞性骨折'));assert.ok(availability.includes('未公布復出日期'));
 assert.equal(d.teams.nagoya.team_metrics.set_pieces.find(r=>r.label==='死球配合入球').value,5);
 const semis=d.teams.urawa.game_log.filter(r=>r.competition.startsWith('聯賽盃 四強'));assert.deepEqual(semis.map(r=>r.opponent),['町田澤維亞','町田澤維亞']);assert.deepEqual(semis.map(r=>r.venue),['主','客']);
 // Honest registration/biography limitations remain; compact mode only omits empty templates.
 assert.ok(renderMatchPage({...ctx,page:'players'}).includes('人物研究未完成'));
 const legacy=structuredClone(d);delete legacy.presentation;assert.ok(renderMatchPage({...ctx,dossier:legacy,page:'info'}).includes('待賽前核實'));
});
