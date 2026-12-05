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
