import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {matchPages,MATCH_PAGES,matchRoute,parseMatchRoute,renderMatchPage} from '../match.js';
const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url)));const d=read('data/matches/2026-12-05-urawa-nagoya.json'),index=read('data/matches/index.json'),home=read('data/clubs/urawa.json'),away=read('data/clubs/nagoya.json');
test('extended opening is an optional final tab after the unchanged nine core pages and cup, including index-driven navigation',()=>{
 const expected=[...MATCH_PAGES.map(p=>p.id),'cup','extended-opening'];assert.equal(MATCH_PAGES.length,9);assert.deepEqual(matchPages(d).map(p=>p.id),expected);assert.deepEqual(matchPages(index.fixtures.find(f=>f.file==='2026-12-05-urawa-nagoya.json')).map(p=>p.id),expected);
 const legacy=structuredClone(d);delete legacy.match_info.extended_opening_broadcast;assert.deepEqual(matchPages(legacy).map(p=>p.id),expected.slice(0,-1));assert.equal(parseMatchRoute(matchRoute(d.home,d.away,d.date,'extended-opening')).page,'extended-opening');
 const html=renderMatchPage({home,away,dossier:d,date:d.date,page:'extended-opening'});assert.ok(html.includes('<h3>開賽廣告加長版</h3>'));assert.ok(html.includes('id="extended-opening-broadcast"'));assert.ok(html.includes('font-size:1.1em'));assert.ok(!html.includes('id="opening-broadcast"'));
 assert.ok(renderMatchPage({home,away,dossier:d,date:d.date,page:'availability'}).includes('id="opening-broadcast"'));
});
test('spoken copy retains actual starters, Kaneko bench, correct analytics direction and no preparation-status prose',()=>{
 const b=d.match_info.extended_opening_broadcast,copy=b.paragraphs.join('');assert.ok(copy.length>=1500&&copy.length<=2000);assert.equal(b.estimated_duration_minutes,5);
 for(const t of Object.values(d.teams))for(const p of t.lineup.starters)assert.ok(copy.includes(p.text.replace(/^#\d+\s*/,'')),p.text);
 assert.match(copy,/七號金子拓郎今場先列後備/);assert.ok(!/保沙|關根|伊藤|天書|SkyBook|待核|準備狀態|驗證狀態/.test(copy));assert.ok(copy.includes('浦和每場預期失球係一點二六'));assert.ok(copy.includes('名古屋每場預期入球一點四八'));assert.ok(copy.includes('最後浦和加時贏二比一'));assert.ok(b.sources.every(s=>s.url.startsWith('https://')&&s.accessed_at));
 const escaped=structuredClone(d);escaped.match_info.extended_opening_broadcast.paragraphs=['<script>bad</script>'];assert.ok(!renderMatchPage({home,away,dossier:escaped,date:d.date,page:'extended-opening'}).includes('<script>bad'));
});

test('tablet topic subtitles are separate from unchanged spoken copy and preserve SPA navigation',()=>{const b=d.match_info.extended_opening_broadcast,html=renderMatchPage({home,away,dossier:d,date:d.date,page:'extended-opening'});assert.equal(b.topic_titles.length,b.paragraphs.length);for(const [i,p] of b.paragraphs.entries()){assert.ok(html.includes('<p>'+p+'</p>'));assert.ok(html.includes('data-opening-topic="opening-topic-'+(i+1)+'"'));assert.ok(html.includes('<strong>'+b.topic_titles[i]+'</strong>'));}assert.ok(html.includes('題目提示・毋須讀出'));const styles=fs.readFileSync(new URL('../styles.css',import.meta.url),'utf8');assert.match(styles,/max-width:1100px/);assert.match(styles,/margin-bottom:2.8rem/);});
