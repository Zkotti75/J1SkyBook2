import fs from 'node:fs';
import {auditPlayerCards,digest,playerRendererFingerprint} from './player-card-qa.mjs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { MATCH_PAGES, matchPages, renderMatchPage, validDate } from '../match.js';

// A structural/editorial readiness gate, not independent verification of source claims.
const staleTemplate = /待賽前核實|等待本場戰術研究|待Football LAB統計核對|尚未收錄本場焦點球員|尚未取得可核對訪問|賽日球場實測待公布|本場正式名單尚未公布|本場輪換待名單確認|正選及後備.*待公布|\b(?:TBD|TBC)\b/giu;
const datedSources = sources => sources?.some(s => /^https:\/\//.test(s.url || '') && validDate(s.accessed_at));
const nonnegative = value => Number.isFinite(value) && value >= 0;
const normalName = value => String(value || '').replace(/[\s　]/gu, '');
const visibleText = html => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');

export function readinessFingerprint(dossier,clubs) {
 const {preair_readiness,...content}=dossier;
 const data=clubs||[dossier.home,dossier.away].map(slug=>JSON.parse(fs.readFileSync(new URL('../data/clubs/'+slug+'.json',import.meta.url))));
 return {club_data_sha256:Object.fromEntries(data.map(c=>[c.team.slug,digest(c)])),player_renderer_sha256:playerRendererFingerprint(),content_sha256:createHash('sha256').update(JSON.stringify(content)).digest('hex'),renderer_sha256:createHash('sha256').update(fs.readFileSync(new URL('../match.js',import.meta.url))).digest('hex')};
}

export function auditMatchReadiness({ dossier: d, home, away }, { final = false, playerQA = false } = {}) {
 const findings = [];
 const add = (code, detail, section = null) => findings.push({ code, section, detail });
 const pages = MATCH_PAGES.map(page => {
  const html = renderMatchPage({ dossier:d, home, away, date:d.date, page:page.id });
  const placeholders = [...visibleText(html).matchAll(staleTemplate)].map(m=>m[0]);
  if(placeholders.length) add('STALE_TEMPLATE', [...new Set(placeholders)].join('、'), page.id);
  return {id:page.id, placeholders:placeholders.length};
 });
 for(const page of matchPages(d).filter(p=>!MATCH_PAGES.some(core=>core.id===p.id))) {
  const html=renderMatchPage({dossier:d,home,away,date:d.date,page:page.id});
  if(staleTemplate.test(visibleText(html)))add('STALE_TEMPLATE','附加分頁仍有通用待核模板',page.id);
  staleTemplate.lastIndex=0;
 }

 const o=d.match_info?.officials, assigned=o?.roles?.find(r=>r.id==='referee')?.name_ja || d.match_info?.referee;
 const appointmentConfirmed=o?.status==='confirmed' && datedSources(o.sources) && o.sources.some(s=>/^https:\/\/(?:www\.)?(?:jleague\.jp|data\.j-league\.or\.jp)\//.test(s.url||''));
 if(!appointmentConfirmed)add('OFFICIAL_APPOINTMENT','六名球證委任未有完整官方來源及確認狀態','info');
 if(appointmentConfirmed && (!o.roles || new Set(o.roles.filter(r=>r.name_ja&&(o.status==='confirmed'||r.status==='confirmed')).map(r=>r.id)).size!==6))add('OFFICIAL_APPOINTMENT','已稱確認但六個職務未完整','info');
 // Assignment and past disciplinary statistics are deliberately independent.
 // Once the referee is identified, kickoff/lineup/appointment status cannot defer history research.
 const r=d.match_info?.referee_statistics;
 if(assigned) {
  if(!r) add('REFEREE_HISTORY_SCOPE',d.match_info?.referee_tendencies?.length?'已有文字統計；欠可檢查的結構化賽事／樣本／截點，需來源覆核':'主球證已識別；尚欠有來源的歷史判罰統計','info');
  else {
   if(normalName(r.referee_name_ja)!==normalName(assigned))add('REFEREE_IDENTITY','歷史統計未與獲委任主球證姓名對上','info');
   if(!r.competition || !validDate(r.as_of) || r.as_of>d.date || !Number.isInteger(r.complete_match_sample) || r.complete_match_sample<1 || !datedSources(r.sources) || !r.counting_note)add('REFEREE_HISTORY_SCOPE','須列賽事、正整數樣本、賽前截點、計牌口徑及有日期來源','info');
   if(!nonnegative(r.yellow_card_events)||!nonnegative(r.dismissals))add('REFEREE_CARDS','黃牌事件及被逐人數缺數值；未知不可填0','info');
   if(nonnegative(r.first_yellows)&&nonnegative(r.second_yellows)&&r.first_yellows+r.second_yellows!==r.yellow_card_events)add('REFEREE_CARDS','首黃＋第2黃不等於黃牌事件','info');
   if(nonnegative(r.straight_reds)&&nonnegative(r.second_yellows)&&r.straight_reds+r.second_yellows!==r.dismissals)add('REFEREE_CARDS','直接紅牌＋兩黃一紅不等於被逐人數','info');
   const pkKnown=nonnegative(r.penalties_awarded_secondary)&&r.penalties_source_role;
   const pkLimited=r.penalties?.value===null && r.penalties?.status==='not_publicly_available' && r.penalties?.reason && datedSources(r.penalties?.searched_sources);
   if(!pkKnown&&!pkLimited)add('REFEREE_PENALTIES','須列判給12碼數值及來源角色，或具體公開來源限制與已查來源；不可留通用待核字句','info');
  }
 }
 const selection={};
 for(const club of [home,away]){
  const slug=club.team.slug,t=d.teams?.[slug]||{},l=t.lineup||{},selected=[...(l.starters||[]),...(l.bench||[])].filter(p=>p.number!=null);
  selection[slug]={starters:l.starters?.filter(p=>p.number!=null).length||0,bench:l.bench?.filter(p=>p.number!=null).length||0,linked:0};
  if(selection[slug].starters!==11 || !selection[slug].bench)add('OFFICIAL_SELECTION',`${slug}：正選／完整後備尚未確認`,'rotation');
  const nums=selected.map(p=>String(p.number));if(new Set(nums).size!==nums.length)add('DUPLICATE_SELECTION',slug,'rotation');
  for(const p of selected){const card=club.players?.find(c=>String(c.number)===String(p.number));if(card&&(!p.player_id||card.id===p.player_id))selection[slug].linked++;else add('SELECTED_CARD',`${slug} #${p.number} 缺卡或身份ID不合`,'rotation');}
  if(!datedSources(l.sources) && !selected.every(p=>datedSources(p.sources)))add('SELECTION_SOURCE',`${slug}：選拔須有官方直接來源及查閱日`,'rotation');
 }
 if(final||d.player_card_qa||playerQA){
  const snapshot=d.player_card_qa?.registration_snapshot;
  let registration;try{registration=snapshot?JSON.parse(fs.readFileSync(new URL('../'+snapshot,import.meta.url))):null;}catch{}
  const qa=auditPlayerCards({dossier:d,home,away},registration);
  for(const f of qa.findings)add(f.code,f.detail,'players');
 }
 if(final){
  const record=d.preair_readiness, fingerprint=readinessFingerprint(d,[home,away]);
  if(JSON.stringify(record?.reviewed_club_data_sha256)!==JSON.stringify(fingerprint.club_data_sha256)||record?.reviewed_player_renderer_sha256!==fingerprint.player_renderer_sha256)add('REVIEW_CHANGED_PLAYER_DATA','球會資料或球員渲染器已變更／未記錄指紋；須重查實頁');
  if(record?.reviewed_content_sha256!==fingerprint.content_sha256 || record?.reviewed_renderer_sha256!==fingerprint.renderer_sha256)add('REVIEW_CHANGED_CONTENT','資料或版面程式已變更／未記錄指紋；須重新逐節及實頁檢查，不能沿用舊完成記錄');
  if(record?.stage!=='final' || !Number.isFinite(Date.parse(record.checked_at)))add('FINAL_REVIEW_RECORD','欠最後賽前核對時間及final記錄');
  for(const p of MATCH_PAGES)if(!record?.sections?.some(s=>s.id===p.id && s.reviewed===true && s.note))add('NINE_SECTION_REVIEW',`欠${p.id}逐節人工內容／來源檢查`,p.id);
  if(!record?.live_entry_url || !Number.isFinite(Date.parse(record.live_checked_at)))add('LIVE_REVIEW','欠實際入口／九節實頁核對時間；CI不能代替瀏覽器驗證');
 }
 return {match:`${d.date} ${d.home}–${d.away}`,stage:d.preair_readiness?.stage||'legacy/unrecorded',appointment:{identified:assigned||null,confirmed:Boolean(appointmentConfirmed)},history:{structured:Boolean(r),legacy_claims:d.match_info?.referee_tendencies?.length||0},selection,pages,findings,status:findings.length?'REVIEW':'PASS'};
}
export function loadMatch(file,root=process.cwd()) {
 const read=p=>JSON.parse(fs.readFileSync(path.resolve(root,p),'utf8'));
 const dossier=read(file);return {dossier,home:read(`data/clubs/${dossier.home}.json`),away:read(`data/clubs/${dossier.away}.json`)};
}
if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2),all=args.includes('--audit-all'),final=args.includes('--final'),file=args.find(a=>a.startsWith('--file='))?.slice(7);
 const files=file?[file]:fs.readdirSync('data/matches').filter(f=>f.endsWith('.json')&&f!=='index.json').map(f=>'data/matches/'+f);
 if(args.includes('--fingerprint')){if(!file)throw Error('--fingerprint requires --file=...');console.log(JSON.stringify(readinessFingerprint(loadMatch(file).dossier),null,2));process.exit(0);}
 const results=files.map(f=>{const ctx=loadMatch(f);return {file:f,...auditMatchReadiness(ctx,{final:final||ctx.dossier.preair_readiness?.stage==='final',playerQA:all})};});
 const output=all?results:results.filter(r=>file||['final','review_required'].includes(r.stage));
 if(args.includes('--json'))console.log(JSON.stringify(output,null,2));
 else for(const r of output){console.log(`${r.status} ${r.match}: ${r.pages.length} sections; ${r.findings.length} findings`);for(const f of r.findings)console.log(`  ${f.code}${f.section?' ['+f.section+']':''}: ${f.detail}`);}
 // Historical audit is read-only review; it never silently rewrites archive or verification state.
 if(!all && output.some(r=>r.findings.length&&(final||file||r.stage==='final')))process.exitCode=1;
}
