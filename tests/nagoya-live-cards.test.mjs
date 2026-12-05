import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
const read=p=>JSON.parse(fs.readFileSync(p));const club=read('data/clubs/nagoya.json'),match=read('data/matches/2026-12-05-urawa-nagoya.json');
test('all 20 selected Nagoya cards have sourced dated careers and reconciled season details, without claiming a completed biography',()=>{
 const selected=[...match.teams.nagoya.lineup.starters,...match.teams.nagoya.lineup.bench];assert.equal(selected.length,20);
 for(const s of selected){const p=club.players.find(p=>p.number===s.number);assert.ok(p.career.length>=5,p.name_zh);assert.ok(p.official_player_id);assert.ok(p.birthplace&&p.height&&p.weight);assert.equal(p.career_audit.reviewed_at,'2026-12-05');assert.ok(p.milestones.some(m=>m.includes('完整獨立人物傳記')));for(const r of p.career){assert.match(r.season,/^\d{4}/);assert.ok(r.sources?.some(s=>s.url.includes('/player/'+p.official_player_id+'/')));}
 const stat=p.season_stats.find(r=>r.season==='2026/27'&&r.competition==='J1');assert.ok(Number.isFinite(stat.minutes));assert.ok(Number.isFinite(stat.starts));assert.equal(stat.as_of,'2026-11-30');assert.ok(stat.sources.some(s=>s.url==='https://www.football-lab.jp/nago'));}
 const taka=club.players.find(p=>p.number==='31');assert.ok(taka.career.some(r=>r.season==='2023'&&r.team.includes('柏')));assert.ok(taka.career.some(r=>r.season==='2024'&&r.team.includes('コルトレイク')));assert.ok(taka.career.some(r=>r.season==='2025'&&r.team.includes('札幌')));
 const schmidt=club.players.find(p=>p.number==='1');assert.ok(schmidt.career.some(r=>r.season==='2016'&&r.team.includes('松本')));assert.ok(schmidt.career.some(r=>r.team.includes('ゲント')));
 const kubo=club.players.find(p=>p.number==='37').season_stats.find(s=>s.season==='2026/27'&&s.competition==='J1');assert.equal(kubo.appearances,0);assert.equal(kubo.minutes,0);
});
