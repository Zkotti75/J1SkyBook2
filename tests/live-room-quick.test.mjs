import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {previousStatus,eligibleMetric} from '../live-room/model.js';
const source=fs.readFileSync(new URL('../live-room/room.js',import.meta.url),'utf8');
const quick=source.slice(source.indexOf('function quick(id){'),source.indexOf("\n$('#close-quick')"));
const fixture={file:'2026-12-19-kobe-yokohama-fm.json',date:'2026-12-19'};
const base=JSON.parse(fs.readFileSync(new URL('../data/clubs/kobe.json',import.meta.url))).players[0];
function render(record){
 const p={...base,team_slug:'kobe',season_stats:[{season:'2026/27',competition:'J1',as_of:'2026-12-14',appearances:19,goals:0,minutes:1710},{season:'2026/27',competition:'J1',as_of:'2026-12-20',appearances:999,goals:999,minutes:999}],season_stats_history:[]};
 const nodes={'#quick-body':{innerHTML:''},'#quick':{showModal(){this.open=true;}}};
 const context={people:{'kobe:1503034':p},fixture,match:{as_of:'2026-12-17'},research:{fixtures:record?{[fixture.file.replace('.json','')]:record}:{},highlights:{}},$:s=>nodes[s],esc:v=>String(v??''),previousStatus,eligibleMetric,statusText:{unknown:'公開紀錄不足，身份未明',unused:'未用後備'}};
 vm.runInNewContext(quick+"\nquick('kobe:1503034');",context);
 assert.equal(nodes['#quick'].open,true);
 assert.ok(nodes['#quick-body'].innerHTML.includes(p.name_ja));
 assert.ok(nodes['#quick-body'].innerHTML.includes('2026-12-14'));
 assert.ok(!nodes['#quick-body'].innerHTML.includes('999'));
 return nodes['#quick-body'].innerHTML;
}
test('actual quick-card path opens for the December 19 fixture without a research record and excludes later stats',()=>{
 assert.match(render(undefined),/沒有足夠公開紀錄/);
});
test('actual quick-card path accepts the exact December 19 fixture key, optional prior data and explicit season cutoff',()=>{
 assert.match(render({season_cutoff:'2026-12-17',prior:{}}),/沒有足夠公開紀錄/);
 assert.match(render({season_cutoff:'2026-12-17'}),/沒有足夠公開紀錄/);
});

const curated=JSON.parse(fs.readFileSync(new URL('../live-room/research.json',import.meta.url))).fixtures['2026-12-19-kobe-yokohama-fm'];
test('exact curated December19 record opens the real Kobe keeper quick card with his verified previous unused-bench role',()=>{assert.match(render(curated),/未用後備/);assert.match(render(curated),/2026-12-12/);});
