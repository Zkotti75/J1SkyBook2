import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
// Minimal DOM boundary: tests real app event handlers, data loading and hash routes.
const index=JSON.parse(await readFile(new URL('../data/matches/index.json',import.meta.url),'utf8'));
const featured=index.featured;const route=page=>`#/match/${featured.home}/${featured.away}/${featured.date}/${page}`;
const elements = new Map();
function element(selector) {
  if (!elements.has(selector)) elements.set(selector, {
    value:'', innerHTML:'', textContent:'', hidden:false, listeners:{}, attributes:{},
    classList:{ values:new Set(), toggle(k,on){on ? this.values.add(k) : this.values.delete(k);} },
    setAttribute(k,v){this.attributes[k]=v;}, addEventListener(k,f){this.listeners[k]=f;}, focus(){},
  });
  return elements.get(selector);
}
const events = new Map();
globalThis.document = {querySelector:element,documentElement:{style:{setProperty(){}}},title:''};
globalThis.addEventListener = (type, fn) => events.set(type,fn);
let hash = '';
globalThis.location = { get hash(){return hash;}, set hash(value){if(value===hash)return;hash=value;queueMicrotask(()=>events.get('hashchange')?.());},replace(value){this.hash=value;} };
globalThis.fetch = async path => {
  const body = await readFile(new URL(`../${path}`, import.meta.url),'utf8');
  return {ok:true,json:async()=>JSON.parse(body)};
};
const settled = () => new Promise(r=>setTimeout(r,80));
const click = selector => element(selector).listeners.click({target:{closest:()=>null}});
await import('../app.js');
await settled();
test('fresh opening defaults to match information with match menu and new title', () => {
  assert.equal(hash,route('info'));
  assert.equal(element('#match-nav').hidden,false);
  const ids=[...element('#match-nav').innerHTML.matchAll(/data-match-page="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(ids.slice(0,9),['info','availability','rotation','comparison','logs','preview','quotes','analytics','players']);
  assert.equal(element('.sidebar-tools').hidden,true);
  assert.ok(element('#detail').innerHTML.includes('本場研究'));
  assert.ok(document.title.includes('TVB 體育組天書系列'));
});
test('team button restores roster and player deep links; centre restores match', async () => {
  click('#home-button'); await settled();
  assert.equal(hash,'#/club/'+featured.home);
  assert.equal(element('#match-nav').hidden,true);
  assert.equal(element('.sidebar-tools').hidden,false);
  assert.ok(element('#roster-list').innerHTML.includes('roster-item'));
  location.hash='#/club/cerezo-osaka/player/1'; await settled();
  assert.ok(element('#detail').innerHTML.includes('上林豪'));
  click('#match-button'); await settled();
  assert.equal(element('#match-nav').hidden,false);
});
test('match pages preserve the assignment; selecting another team opens its club', async () => {
  element('#match-nav').listeners.click({target:{closest:()=>({dataset:{matchPage:'quotes'}})}});
  await settled();
  assert.equal(hash,route('quotes'));
  assert.ok(!element('#detail').innerHTML.includes('type="date"'));
  element('#away-team').value='fc-tokyo'; element('#away-team').listeners.change();
  await settled();
  assert.equal(hash,'#/club/fc-tokyo');
  click('#match-button'); await settled();
  assert.equal(hash,route('quotes'));
  assert.equal(element('#home-team').value,featured.home);
  assert.equal(element('#away-team').value,featured.away);
  assert.ok(element('#detail').innerHTML.includes('主教練訪問'));
});
test('legacy arbitrary match links canonicalize to the featured fixture', async () => {
  location.hash='#/match/cerezo-osaka/urawa/2026-10-06/preview'; await settled();
  assert.equal(hash,route('preview'));
  assert.ok(element('#detail').innerHTML.includes('戰術分析'));
});
test('identical team selection is corrected and browser back restores menu', async () => {
  element('#away-team').value='cerezo-osaka'; element('#away-team').listeners.change();
  await settled();
  assert.notEqual(element('#home-team').value,element('#away-team').value);
  location.hash='#/club/urawa/player/1'; await settled();
  assert.equal(element('#match-nav').hidden,true);
  assert.ok(element('#detail').innerHTML.includes('西川周作'));
  location.hash='#/match/kashima/cerezo-osaka/2026-10-31/comparison'; await settled();
  assert.equal(element('#match-nav').hidden,false);
  assert.equal(element('#roster-list').hidden,true);
});
test('upcoming assignments switch while completed links return to the current fixture',async()=>{
 location.hash='#/match/machida/hiroshima/2026-11-08/preview';await settled();
 assert.equal(hash,route('preview'));
 assert.ok(element('#detail').innerHTML.includes('戰術分析'));
 location.hash='#/match/fc-tokyo/kashima/2026-11-07/quotes';await settled();
 assert.equal(hash,route('quotes'));
 assert.ok(element('#detail').innerHTML.includes('主教練訪問'));
 location.hash='#/match/machida/gamba-osaka/2026-11-01/quotes';await settled();
 assert.equal(hash,route('quotes'));
});
test('header dropdown contains only upcoming assignments and keeps the selected section',async()=>{
 const select=element('#match-selector');
 assert.ok(!select.innerHTML.includes('11-07'));assert.ok(!select.innerHTML.includes('11-11'));assert.ok(!select.innerHTML.includes('11-15'));assert.ok(!select.innerHTML.includes('11-21'));assert.ok(!select.innerHTML.includes('11-25'));assert.ok(select.innerHTML.includes(featured.date.slice(5)));if(featured.date>'2026-11-28')assert.ok(!select.innerHTML.includes('11-28'));assert.ok(!select.innerHTML.includes('11-08'));
 assert.ok(!select.innerHTML.includes('10-31'));assert.ok(!select.innerHTML.includes('11-01'));
 assert.ok(!element('#match-nav').innerHTML.includes('<a class="match-nav-item"'));
 select.value=route('comparison');select.listeners.change();await settled();
 assert.equal(hash,route('quotes'));
});

test('unnumbered official registrants have distinct permanent deep links without invented shirts',async()=>{
 location.hash='#/club/kawasaki/registration/1657710';await settled();
 assert.ok(element('#detail').innerHTML.includes('小村 風人'));
 assert.ok(element('#detail').innerHTML.includes('一隊背號未公布'));
 assert.ok(element('#detail').innerHTML.includes('待逐項核實'));
 assert.ok(!element('#shirt-grid').innerHTML.includes('null'));
 location.hash='#/club/kawasaki/registration/1657712';await settled();
 assert.ok(element('#detail').innerHTML.includes('青木 馨'));
});

test('league assignments retain the separate cup tab and allow its deep link',async()=>{
 location.hash=route('cup');await settled();
 assert.equal(hash,route('cup'));
 assert.ok(element('#match-nav').innerHTML.includes('盃賽專區'));
 assert.ok(element('#detail').innerHTML.includes('全部 52 場'));
});
test('today optional extended opening deep link stays selected and is the final menu tab',async()=>{
 location.hash=route('extended-opening');await settled();assert.equal(hash,route('extended-opening'));const ids=[...element('#match-nav').innerHTML.matchAll(/data-match-page="([^"]+)"/g)].map(m=>m[1]);assert.deepEqual(ids.slice(-2),['cup','extended-opening']);assert.ok(element('#detail').innerHTML.includes('開賽廣告加長版'));const f=index.fixtures.find(f=>f.date===featured.date&&f.home===featured.home&&f.away===featured.away);const current=JSON.parse(await readFile(new URL('../data/matches/'+f.file,import.meta.url),'utf8'));assert.ok(element('#detail').innerHTML.includes(current.match_info.extended_opening_broadcast.paragraphs[0]));
});


test('all 40 selected cards render identity/editorial separation, career and dated pre-air stats through app routing',async()=>{
 const d=JSON.parse(await readFile(new URL('../data/matches/2026-12-05-urawa-nagoya.json',import.meta.url),'utf8'));
 for(const [slug,t] of Object.entries(d.teams))for(const p of [...t.lineup.starters,...t.lineup.bench]){location.hash='#/club/'+slug+'/player/'+p.number;await settled();const html=element('#detail').innerHTML;assert.ok(html.includes('身份資料已核對'),slug+' '+p.number);assert.ok(html.includes('人物傳記未完成'));assert.ok(html.includes('生涯履歷（逐季）'));assert.ok(html.includes('2026-11-30'));}
});
test('new unnumbered cards resolve to distinct identity cards without implying complete biography',async()=>{for(const slug of ['urawa','nagoya']){const club=JSON.parse(await readFile(new URL('../data/clubs/'+slug+'.json',import.meta.url),'utf8'));for(const p of club.registered_youth){location.hash='#/club/'+slug+'/registration/'+p.official_player_id;await settled();assert.ok(element('#detail').innerHTML.includes(p.name_ja));assert.ok(element('#detail').innerHTML.includes('人物傳記未完成'));}}});
test('extended opening topic navigation scrolls without changing match hash',async()=>{location.hash=route('extended-opening');await settled();let prevented=false,target;document.getElementById=id=>({scrollIntoView:()=>{target=id;}});element('#detail').listeners.click({preventDefault(){prevented=true;},target:{closest:()=>({dataset:{openingTopic:'opening-topic-8'}})}});assert.equal(target,'opening-topic-8');assert.ok(prevented);assert.equal(hash,route('extended-opening'));});

test('structured researched player honours render year, award and context instead of object coercion',async()=>{const c=JSON.parse(await readFile(new URL('../data/clubs/machida.json',import.meta.url),'utf8'));const affected=c.players.filter(p=>p.honors?.some(h=>h&&typeof h==='object'));assert.equal(affected.length,13);for(const p of affected){location.hash='#/club/machida/player/'+p.number;await settled();const html=element('#detail').innerHTML;assert.ok(!html.includes('[object Object]'),p.number);for(const h of p.honors){if(typeof h==='object'){assert.ok(html.includes(String(h.year)),p.number);assert.ok(html.includes(h.title),p.number);}}}location.hash='#/club/kashima/player/1';await settled();assert.ok(!element('#detail').innerHTML.includes('[object Object]'));});
