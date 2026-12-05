import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {evaluatePlayerCard,isDate} from './research-quality.mjs';
export const digest = data => createHash('sha256').update(typeof data==='string'?data:JSON.stringify(data)).digest('hex');
export const playerRendererFingerprint = () => digest(fs.readFileSync(new URL('../app.js',import.meta.url),'utf8'));
export const playerRoute = (slug,p) => `#/club/${slug}/${p.number==null?'registration/'+p.official_player_id:'player/'+p.number}`;
const official = sources => sources?.some(s=>/^https:\/\/(?:www\.)?(?:jleague.jp|data.j-league.or.jp|urawa-reds.co.jp|nagoya-grampus.jp)\//.test(s.url||'')&&isDate(s.accessed_at));
export function auditPlayerCards({dossier:d,home,away}, snapshot, {rendererSha=playerRendererFingerprint()}={}) {
 const findings=[],clubs={}, add=(code,detail)=>findings.push({code,detail});
 const qa=d.player_card_qa||{}, preliminary=qa.preliminary||{}, matchday=qa.matchday||{};
 const days=(Date.parse(d.date+'T00:00:00Z')-Date.parse(String(preliminary.checked_at||'').slice(0,10)+'T00:00:00Z'))/86400000;
 if(preliminary.status!=='complete'||![1,2].includes(days))add('PRELIMINARY_STAGE','須有實際賽前1–2天完整名單／逐卡審核；事後審核不能補填為完成');
 if(matchday.status!=='complete'||String(matchday.checked_at||'').slice(0,10)!==d.date)add('MATCHDAY_STAGE','須有賽日登錄／正式選拔／逐卡實頁覆核完成記錄');
 if(snapshot?.checked_at!==d.date)add('REGISTRATION_FRESHNESS','欠賽日官方完整列名快照');
 for(const club of [home,away]) {
  const slug=club.team.slug, cards=[...(club.players||[]),...(club.registered_youth||[])], reg=snapshot?.clubs?.[slug], roster=reg?.players||[], clubSha=digest(club);
  if(qa.preliminary?.club_data_sha256?.[slug]!==clubSha)add('PRELIMINARY_DATA_CHANGED',slug+'：全名單卡資料與初審指紋不同，須重新覆核／記錄變更');
  if(!roster.length||!official(reg?.sources))add('REGISTRATION_SOURCE',slug+'：欠完整官方列名來源');
  const ids=roster.map(p=>p.official_id);
  if(!ids.every(id=>preliminary.reviewed_player_ids?.includes(id))||!preliminary.source_audit_note)add('PRELIMINARY_SOURCE_REVIEW',slug+'：欠全名單逐卡來源人工核對記錄');if(new Set(ids).size!==ids.length)add('DUPLICATE_REGISTRATION',slug);
  const records=roster.map(r=>{
   const p=cards.find(p=>p.official_player_id===r.official_id), issues=[];
   if(!p){issues.push('MISSING_CARD');return {official_id:r.official_id,name:r.name_ja,identity:false,editorial:false,issues};}
   const identity=Boolean(p.id&&p.name_ja&&p.dob&&p.position&&p.height&&p.weight&&String(p.number??'')===String(r.number??'')&&official(p.vitals_audit?.sources)&&isDate(p.vitals_audit?.checked_at));
   if(!identity)issues.push('IDENTITY_OR_VITALS');
   if(!isDate(p.vitals_audit?.checked_at)||p.vitals_audit.checked_at>d.date||Date.parse(d.date)-Date.parse(p.vitals_audit.checked_at)>2*86400000)issues.push('VITALS_RECHECK');
   const evaluated=evaluatePlayerCard(p,slug);
   if(!evaluated.ok)issues.push(...evaluated.issues);
   const current=(p.season_stats||[]).find(s=>s.season==='2026/27'&&s.competition==='J1');
   // A frozen pre-match sample is legitimate, but must be explicit and cannot imply current totals.
   if(p.number!=null&&(!current||!isDate(current.as_of)||current.as_of>d.date||!current.sources?.length))issues.push('DATED_SEASON_STATS');
   const usage=d.teams?.[slug]?.season_usage?.find(u=>String(u.number)===String(p.number));
   if(usage&&current){
    const cutoff=d.teams[slug].season_usage_as_of||d.teams[slug].season_usage_source?.as_of||null;
    if(cutoff&&current.as_of<cutoff)issues.push('STALE_SEASON_SNAPSHOT');
    if(!cutoff)issues.push('OVERLAY_CUTOFF_REVIEW');
    if(current.as_of===cutoff){for(const k of ['appearances','goals','minutes','starts'])if(usage[k]!=null&&current[k]!=null&&usage[k]!==current[k])issues.push('OVERLAY_MISMATCH:'+k);}
    else if(!qa.stat_cutoff_note)issues.push('OVERLAY_CUTOFF_REVIEW');
   }
   const row={official_id:r.official_id,number:p.number,name:p.name_zh||p.name_ja,route:playerRoute(slug,p),identity,editorial:evaluated.ok,issues,card_sha256:digest(p)};
   return row;
  });
  for(const p of cards)if(!ids.includes(p.official_player_id))add('STALE_OR_UNRECONCILED_CARD',`${slug} ${p.name_ja||p.id}：現行列表外，須核離隊／轉會而非刪卡`);
  const l=d.teams?.[slug]?.lineup||{},selected=[...(l.starters||[]),...(l.bench||[])].filter(p=>p.number!=null), selectedRecords=selected.map(s=>records.find(r=>String(r.number)===String(s.number)));
  if(l.starters?.length!==11||!l.bench?.length)add('OFFICIAL_SELECTION',slug+'：欠正式正選／完整後備');
  for(let i=0;i<selected.length;i++){
   const r=selectedRecords[i],p=selected[i];
   if(!r?.identity)add('SELECTED_IDENTITY',`${slug} #${p.number}`);
   if(!r?.editorial)add('SELECTED_EDITORIAL',`${slug} #${p.number}：身份／連結不等於完整傳記`);
   const live=matchday.rendered_cards?.find(e=>e.slug===slug&&String(e.number)===String(p.number));
   if(!live||live.route!==r?.route||live.card_sha256!==r?.card_sha256||live.club_sha256!==clubSha||live.player_renderer_sha256!==rendererSha||String(live.checked_at||'').slice(0,10)!==d.date||!live.identity_visible||!live.career_visible||!live.stats_visible)add('SELECTED_LIVE_RENDER',`${slug} #${p.number}：欠當日匹配資料／渲染指紋的實頁覆核`);
  }
  clubs[slug]={registered:roster.length,numbered:roster.filter(r=>r.number!=null).length,identity_checked:records.filter(r=>r.identity).length,editorial_complete:records.filter(r=>r.editorial).length,selected:selected.length,selected_identity_checked:selectedRecords.filter(r=>r?.identity).length,selected_editorial_complete:selectedRecords.filter(r=>r?.editorial).length,club_sha256:clubSha,records};
  if(records.some(r=>r.issues.length))add('SQUAD_CARD_QUALITY',`${slug}：全名單仍有具名研究／時效缺口，見逐卡報告`);
 }
 return {status:findings.length?'REVIEW':'PASS',clubs,player_renderer_sha256:rendererSha,findings};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const file=process.argv.find(a=>a.startsWith('--file='))?.slice(7);if(!file)throw Error('--file required');
 const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),d=read(file),ctx={dossier:d,home:read('data/clubs/'+d.home+'.json'),away:read('data/clubs/'+d.away+'.json')};
 const result=auditPlayerCards(ctx,d.player_card_qa?.registration_snapshot?read(d.player_card_qa.registration_snapshot):null);console.log(JSON.stringify(result,null,2));if(!process.argv.includes('--audit')&&result.status!=='PASS')process.exitCode=1;
}
