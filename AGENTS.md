# SkyBook Work instructions

Use `$skybook-player-research` for player-card research, batch execution, audits, queue changes, and handoffs. Use the 2026/27 J.League booklet skill separately for A5 DOCX production and print-layout QA.

## Source of truth

- `origin/main` after a fresh fetch is the published baseline. Compare local worktrees, unmerged branches and working changes before editing shared rules. Use a dedicated branch/worktree for control-room edits and rebase on the current published main before publication.
- Read `data/research-progress.json` and the target file in `data/research-progress/` before choosing work.
- Read `docs/PLAYER_RESEARCH_PLAYBOOK.md` before researching and `docs/WORK_CONTROL_ROOM.md` before changing workflow state.
- Treat `data/clubs/<slug>.json` as the portal data source. Conversation history is not a completion record.

## Research rules

- Current official club pages and the current J.League club/player roster are authoritative for identity, current registration, number, position, vitals, prior affiliation and portrait. The J.League roster's small player headshot is acceptable; a larger individual-page image is optional.
- Transfermarkt player profiles and 24live player pages are acceptable sources for preferred foot. Cite the exact player page and check identity before copying the value.
- Commentary biography must be based mainly on outside sources. A verified card requires at least two distinct non-current-club domains.
- Consult the player's Wikipedia article for career-route research: Japanese players use Japanese Wikipedia first, then English, then Traditional Chinese; players of other nationalities use their home-country language edition first (for example, Portuguese for Brazil), then Japanese, English and Traditional Chinese. Record the exact article URL and access date; cross-check disputed statistics and current facts against competition and official records.
- List every sourced school/youth team. When its years or statistics are unavailable, use one named youth/school row with `season`, `appearances` and `goals` set to null; this alone never invalidates a card. Keep professional seasons dated individually, including loans and mid-season moves. Never accept an undated professional row, `加入前` summary, or generic position prose as a completed profile.
- Compress consecutive, documented years at the same junior, youth, high-school or university team into one dated range row when season appearances/goals are unavailable. Preserve each year's sourced achievement with its year in the row notes. Keep different teams in separate rows. Once the player has professional or mixed professional registration, retain individual season and club rows; never compress a professional spell.
- For preferred foot, search the player's name with “preferred foot” and check a named Transfermarkt or other approved player page. Tactical observations may use any credible internet source if the observation is specific to the player and its URL is recorded.
- Baidu Baike is an acceptable outside career source; record the exact player page and corroborate current or disputed claims when possible. For the current season, consult the J.League Data Site with its update date. Non-league match statistics may stay blank when reliable figures cannot be found; missing cup totals alone do not invalidate a card.
- Soccerway player pages are acceptable dated career-statistics sources. Check their update date, competition, and whether totals include cup or promotion matches before reconciling with Transfermarkt or J.League figures. Date injury notes to the actual club announcement; a past injury does not establish current availability.
- Gekisaka (ゲキサカ) is an approved Japanese football reporting source for transfer news, player interviews, career turning points and match context. For transfers, pair contemporary reporting with the club announcement where available.
- Preferred news/interview outlets include Yahoo Sports/SportsNavi, Soccer Digest Web, Football Zone, Soccer King, Gekisaka and El Golazo. Follow the preferred-outlets table in `docs/PLAYER_RESEARCH_PLAYBOOK.md`: use free full text first, attribute syndicated articles to their original outlet, and treat paid El Golazo editions as optional (no automatic purchase or subscription). This preference does not add a per-card acceptance requirement.
- Match the source standard to the claim: identity/vitals, analytics, match and career statistics, and dated career progression need reliable official or transparent statistical records. For anecdotes, news, and possible explanations, attributable independent reporting or informed fan analysis is acceptable. Put a short source note immediately after the claim (date, author or outlet, and site), preserve the exact URL in `sources`, and label opinion, speculation and uncertainty. Never turn an observer's proposed cause into a confirmed medical or selection fact. The source note must name the site actually carrying the claim.
- Write Traditional Chinese with Hong Kong football terminology. Preserve source URLs and dates. Never invent missing facts.
- Treat player display names supplied by the user from the TVB/J1 commentary master spreadsheet as authoritative. If a display name is absent or uncertain, ask the user instead of transliterating it.
- Status-tag remediation is a separate queued stage; transient match status belongs in `match_week`.
- Any new control-room requirement must update the playbook and applicable validation check, audit previously completed cards, and create named remediation for failures before treating them as compliant. Preserve existing sourced research.

## Batch rules

- Publish completed, validated changes to `main` so GitHub Pages updates the website after each batch or correction. The user has authorized live publishing of ongoing SkyBook work. Check the Pages deployment result and provide the website URL for review. A completed player batch can go live while other batches remain open; retain accurate per-card and queue verification states.
- Work on exactly one assigned batch. Do not continue into the next batch automatically.
- Run `npm run research:next` to see the next unclaimed batch.
- Run `npm run research:start -- --batch=<id>` before editing.
- Run `npm run research:validate -- --batch=<id>` and `npm test` before completion.
- Run `npm run research:complete -- --batch=<id>` only after the batch validator passes.
- Use the batch ID in the commit subject.
- Full-club strict validation is the final club gate after every player-research batch for that club is completed.

## Parallel Work chats

- Parallel chats must use different club files and separate branches/worktrees.
- Refresh shared rules from published `main` before each new batch. Do not edit a club file while another chat owns that club; integrate and validate its work first.
- Do not run two active batches for the same club.
- Mutable progress is stored per club to reduce cross-chat conflicts. The control-room index is read-only during ordinary batch work.
- Preserve unrelated user changes and never overwrite another active batch.

## Match-day final readiness (2026-12-05, user-authorized)

- Referee appointment and historical disciplinary statistics are independent checks. As soon as the named referee is identified, prepare yellow-card events, red-card/dismissal breakdown and penalties with competition, sample size, cutoff, counting rules and exact dated sources. Do not defer historical research until kickoff, or treat confirmation of six officials as statistical completion. Separate second yellows, direct reds, player/staff cards, partial assignments, awarded penalties and shootouts. Label secondary penalty sources and genuine public-data limits.
- Before calling a broadcast dossier final, inspect all nine current sections through the actual user entry point. Resolve stale TBD/pending templates from authoritative sources; omit nonessential empty frames. Preserve concrete limits such as 球會未有公布原因 and incomplete biography labels. Never convert unknown values to zero or change a player research status to pass readiness.
- Record `preair_readiness` with nine section IDs, review notes, check time, live entry/check time and source limits. Run `npm run match:ready -- --file=data/matches/<file>.json`, then `npm test`. Pages uses the same npm test gate. A declared final dossier cannot pass with stale templates, missing selected cards, or missing scoped referee history. The gate checks structure, not the truth of a citation; manual source and live verification remain mandatory.
- Run `npm run match:readiness -- --audit-all` when changing this standard. Keep named historical remediation in `docs/MATCH_PREAIR_AUDIT_20261205.md`; do not rewrite archives, club queues or biography verification merely to remove findings. These match-readiness requirements do not change the permanent player-card acceptance standard.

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

## 日本球員全名編輯規則（2026-12-14，Scott明確授權）

SkyBook自行撰寫的每次日本球員姓名提述，均用已核實的完整姓名，依日本姓先名後次序；重複出現亦不可只寫姓氏。適用於標題、主題小標、要點、圖說、報告、短開場稿及加長口述稿，保留TVB已批准字形。引用原文保持逐字不改，但引述歸屬使用完整姓名。以當前官方身份對照既有核准名稱，不自行創作譯名，也不把同姓球員合併。當前草稿及往後dossier須在發佈前逐段覆核；不因此批改歷史頁或永久球員卡名稱。此為內容編輯規則，不改renderer／QA指紋。
