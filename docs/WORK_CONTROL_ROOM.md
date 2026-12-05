# SkyBook ChatGPT Work control room

## Normal operation

The published `origin/main` revision is the shared editorial baseline after fetching. Inspect other worktrees, open branches and uncommitted changes before editing rules or integrating club work. The Nishikawa benchmark is the `西川周作` entry in `data/clubs/urawa.json`; the written specification and acceptance checklist live in `docs/PLAYER_RESEARCH_PLAYBOOK.md`, with the executable gate in `scripts/research-quality.mjs`.

1. Open the SkyBook project and repository.
2. Ask: `Use $skybook-player-research and start the next SkyBook batch.`
3. The Work chat reads the queue, starts one batch, researches only those players, validates, commits, and stops.
4. Review the completion report. Then start another batch in the same chat or a new project chat.

## Useful commands

```bash
npm run research:summary
npm run research:next
npm run research:next -- --club=shimizu
npm run research:start -- --batch=shimizu-01
npm run research:validate -- --batch=shimizu-01
npm run research:complete -- --batch=shimizu-01
npm run research:fail -- --batch=shimizu-01 --note="Missing independent tactical sources"
npm run research:handoff -- --batch=shimizu-01
```

## Parallel Work chats

Run at most two or three research chats at once. Give each a different club and a separate Git worktree/branch. Do not run two batches for the same club simultaneously.

The progress index is normally read-only. Each club has its own mutable progress file, so independent club batches do not edit the same queue file.

## Definitions

- A roster file existing does not mean a club is complete.
- A batch is complete only when every named player passes `research:validate`.
- A club is complete only when all of its player batches are completed and full-club strict validation passes.
- Player status tags, portraits and residual coverage gaps are later scheduled stages.
- On changing the standard, run completed-batch validation again, log named remediation for failures, and retain the separate status-tag stage. A passing structural gate still needs editorial source review.
- The 2026-09-27 youth-range change applies retrospectively. `docs/YOUTH_RANGE_REMEDIATION.md` lists affected previously verified cards by club and batch; club chats own their JSON/progress edits. Keep these previously completed batches under review until their compressed rows pass validation. Do not merge professional or mixed registration rows.

## Mandatory final pre-air workflow (2026-12-05)

User authorization separates official appointment verification from historical referee card/penalty research. Identify the referee as early as official sources permit; then research history with competition, cutoff, sample, counting convention and direct sources. A not-yet-started match is no reason to delay those already historical figures. Explain partial samples and genuine source restrictions rather than manufacturing completeness.

Before a final match release: fetch current main, preserve other work, inspect the nine current sections through the user entry point, validate selected-player links and dated sources, resolve stale pending/TBD templates, and retain meaningful unknowns. Save the per-section human review and source limits in `preair_readiness`; run `npm run match:ready -- --file=data/matches/<file>.json` and `npm test`; publish conflict-safely, verify Pages and actual live content. Future preparation dossiers may remain non-final; do not use that distinction to avoid the mandatory final review before air.

`npm test` now runs the readiness gate for every explicitly final dossier. `npm run match:readiness -- --audit-all [--json]` audits archives without editing or pretending they meet the new schema. Historical findings and named remediation: `docs/MATCH_PREAIR_AUDIT_20261205.md`. Club queues and biography standards are unaffected; no batch status is changed by this audit. The workflow implementation lives in the separate `workflow/20261205-preair-gate` worktree/branch after the Dec 5 live match release.

The final review record also stores `reviewed_content_sha256` (dossier excluding `preair_readiness`) and `reviewed_renderer_sha256` (`match.js`). Read the values with `node scripts/match-readiness.mjs --file=data/matches/<file>.json --fingerprint` only after completing the manual review. These hashes do not verify facts; they invalidate stale completion records after an edit. Never refresh a fingerprint merely to make the gate green.

## 兩階段球員卡 QA（2026-12-05，Scott明確授權）

1. **賽前1–2天初審**：fresh fetch main、獨立分支／worktree及球會互斥；核兩會完整現行名單，含青年、Type 2、特別指定、轉會、借用與新加入者。官方公開列名與一隊登錄類型／本場資格分開；不能由背號、年齡或名單存在推定資格。以官方player ID對照，無背號者用 `registration/<official_id>`，不編中文名。逐張按西川周作標準審實質人物傳記、來源日期、身高體重、逐季職業生涯／借用、當季出場數字、個人成就、戰術及人物材料；不得只檢查卡存在。保留原有有來源研究，具名列補修，不自動領取無關批次。
2. **賽日複審**：重新查完整登錄及晚加入者，核官方11人正選及全後備、號碼與身份；逐人從實際比賽頁點開永久卡，查畫面身份、傳記、身高體重、當季統計及來源截點。初審不能代替賽日複審。記錄 route、查閱時間、card／club JSON SHA256及 `app.js` 渲染器SHA256、實見身份／生涯／統計；CI不代替人工來源或瀏覽器核對。
3. **分開結論**：identity checked ≠ editorial complete。`verification_status=verified` 舊標籤不豁免完整研究。薄卡、空生涯、過時球會快照、缺青年／call-up或選拔者卡及統計overlay與卡不一致均列問題。相同賽季／賽事／截點才直接比較數字；不同截點明示並覆核，不混合百年構想、常規J1、U21及盃賽。未知保留null及具體原因，不猜借用性質、醫療原因或選拔。
4. `npm run cards:qa -- --file=data/matches/<file>.json` 是嚴格兩階段門檻，非全數達標必須exit 1；`--audit` 只讀報告。`npm run match:ready -- --file=...` 的final門檻納入卡QA及球會／球員渲染器指紋，不能以舊九節完成記錄代替。`preliminary` 須有真實提前1–2天時間、全名單reviewed_player_ids、人工source_audit_note及club_data_sha256；`matchday.rendered_cards` 須逐人有實頁證據，變更後失效。
5. 部分有來源改善可正常驗證／發佈，但必須明示 `preair_readiness.stage=review_required`、`player_card_qa.status=needs_remediation` 和具名報告；不得宣稱最終ready、倒填初審時間、削弱全傳記要求或篡改批次完成記錄。CI允許誠實補修發佈，拒絕不合格的final聲明。現有歷史頁只讀審核，保留原完成記錄作歷史，不把新標準套成當日已完成。
6. 發佈前 `npm test`；改標準須 `npm run match:readiness -- --audit-all`，逐頁／逐卡記具名補修、來源限制及截點。成功Pages及實際入口覆核後才回報live；不另建排程。

### 加長開場稿・永久平板呈現標準

保留每段連續口語文字及次序；每段另加簡明**繁體中文粗體主題小標**，註明毋須讀出。資料用 `extended_opening_broadcast.topic_titles` 與 `paragraphs` 一對一，題目不寫入口語正文。提供本頁題目跳轉、獨立段落和舒適垂直留白，600–1100px平板檢查閱讀及跳轉。維持由頭讀到底的敘述連貫，保留02短稿及所有既有分頁，只有有加長稿的比賽出現最後附加tab。
