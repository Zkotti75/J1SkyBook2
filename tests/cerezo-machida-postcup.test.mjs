import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import{renderMatchPage}from'../match.js';
const read=p=>JSON.parse(fs.readFileSync(p)),d=read('data/matches/2026-12-12-cerezo-osaka-machida.json'),home=read('data/clubs/cerezo-osaka.json'),away=read('data/clubs/machida.json');
test('post-cup workload reconciles all prior selected identities with substitutions including substituted substitute',()=>{
 for(const club of[home,away]){let t=d.teams[club.team.slug],x=t.recent_actual_xi;assert.equal(x.date,'2026-12-09');assert.equal(x.players.length,11);assert.equal(x.bench.length,8);for(const p of [...x.players,...x.bench])assert.ok(club.players.some(c=>c.official_player_id===p.official_id&&c.number===p.number));assert.equal(t.workload.match_date,'2026-12-09');assert.equal(t.workload.competition,'天皇盃');assert.equal(t.workload.minutes.reduce((n,p)=>n+p.minutes,0),990);assert.equal(t.workload.minutes.reduce((n,p)=>n+p.prior_minutes,0),990);assert.deepEqual(t.lineup.starters,[]);}
 const minutes=(s,n)=>d.teams[s].workload.minutes.find(p=>p.number===n).minutes;assert.equal(minutes(d.home,'9'),15);assert.equal(minutes(d.home,'42'),69);assert.equal(minutes(d.home,'66'),90);assert.equal(minutes(d.away,'14'),45);assert.equal(minutes(d.away,'4'),3);
});
test('separate discipline, availability and cup facts are actually rendered without inventing absence causes',()=>{
 const h=renderMatchPage({dossier:d,home,away,date:d.date,page:'availability'}),cup=renderMatchPage({dossier:d,home,away,date:d.date,page:'cup'});assert.ok(h.includes('大畑步夢'));assert.ok(h.includes('12月12日J1'));assert.ok(h.includes('原因未有可採正式說明'));assert.ok(h.includes('六連戰第六場'));assert.ok(cup.includes('櫻花作客鹿島0–2'));assert.ok(cup.includes('町田主場3–2東京綠茵'));assert.ok(d.coverage_gaps.some(t=>t.includes('12月11日')));
});
test('every displayed metric uses own club and December7 sample; old numeric claims removed',()=>{
 for(const[s,t]of Object.entries(d.teams)){for(const rows of Object.values(t.team_metrics))for(const r of rows){assert.equal(r.as_of,'2026-12-07');assert.ok(r.sources[0].url.endsWith(s===d.home?'/c-os':'/mcd'));assert.ok(r.sample.includes(s===d.home?'18場':'17場'));}assert.ok(!JSON.stringify(t.analytics).includes('11月30日'));}
 assert.equal(d.teams[d.home].team_metrics.attack.find(r=>r.label==='射門').value,'13.2');assert.equal(d.teams[d.away].team_metrics.attack.find(r=>r.label==='射門').value,'14.1');const html=renderMatchPage({dossier:d,home,away,date:d.date,page:'analytics'});assert.ok(!html.includes('1.176'));assert.ok(!html.includes('1.607'));
});
test('honest current preliminary audit keeps actual DOB blocker and independent referee check',()=>{
 const m=home.players.find(p=>p.number==='40');assert.equal(m.verification_status,'research_incomplete');assert.equal(m.dob,'2008-08-14');assert.ok(m.vitals_audit.dob_source_difference.includes('2008-08-13'));assert.ok(m.tactical_traits.length>=3);assert.ok(m.career.some(r=>r.season==='2024-2025'));assert.equal(d.player_card_qa.preliminary.status,'needs_remediation');assert.equal(d.player_card_qa.matchday.status,'not_yet_due');assert.deepEqual(d.match_info.officials.roles,[]);assert.ok(d.match_info.officials.note.includes('不等開波'));assert.ok(d.match_info.weather.text.includes('不是14:00球場實測'));
});

test('weather forecast is visible in the actual Info renderer, not merely present in raw data',()=>{const h=renderMatchPage({dossier:d,home,away,date:d.date,page:'info'});assert.ok(h.includes('最高16°C'));assert.ok(h.includes('不是14:00球場實測'));assert.ok(h.includes('全日區域預報'));});
