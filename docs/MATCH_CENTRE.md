# Current final pre-air standard — 2026-12-05

The older dated notes below are historical snapshots. The user’s current nine-section order is: `info`, `availability`, `rotation`, `comparison`, `logs`, `preview`, `quotes`, `analytics`, `players`; optional `cup` is retained. Do not restore older ordering or move the user’s current opening script placement.

1. Verify the fixture, broadcast/kickoff distinction, official starters/full bench, selected identities and real card links. Registration, selection, actual appearance and full biography verification remain separate.
2. Verify the six official appointments. Independently, once the referee is named, research historical yellows, second yellows/dismissals, direct reds and awarded penalties. Store `match_info.referee_statistics`: `referee_name_ja`, `competition`, `as_of`, `complete_match_sample`, `yellow_card_events`, `dismissals`, `counting_note`, dated `sources`, and a sourced penalty value/role or explicit `penalties:{value:null,status:not_publicly_available,reason,searched_sources}`. Current secondary totals use `penalties_awarded_secondary` and `penalties_source_role`. Do not mix spring/regular season, cups, staff cards, shootouts or partial referee assignments. A complete-match sample may exclude a transparently identified mid-match handover; never call it the full season without checking.
3. Manually open all nine sections at the real user entry point. Check current officials/weather, availability, first-team plus U21 workload, form/fixtures, complete same-cutoff standings, tactics, dated interviews, distinct team analytics and player links/labels. Source/read cutoff and facts versus analysis must be clear. Fill supported facts; omit nonessential empty templates. Concrete limitations (e.g. 球會未有公布本場缺席原因) and honest research-incomplete labels stay visible. A test pass is not proof that a source supports a claim.
4. Record `preair_readiness:{stage:final,checked_at,sections:[{id,reviewed:true,note}],live_entry_url,live_checked_at,live_verified_commit,source_limits}` after actual source/live review. Run `npm run match:ready -- --file=data/matches/<file>.json` then `npm test`; the existing Pages npm-test job enforces marked-final dossiers. Historical audit uses `npm run match:readiness -- --audit-all --json` and never rewrites archives. See `docs/MATCH_PREAIR_AUDIT_20261205.md` for the initial named backlog.
5. Publish non-force against freshly fetched main, confirm the production Pages job, compare live JSON and verify the actual rendered pages. Record which release was observed. A later data or renderer edit requires another final review; do not merely copy the old review timestamp.

`presentation.omit_empty_research` is an opt-in renderer setting for genuinely empty optional frames. It does not remove source limitations, missing-card warnings, unknown research values or biography labels. Unmarked historical dossiers retain their existing presentation.

---

# 比賽資料介面

網站名稱：**TVB 體育組天書系列 / 日職 J1 天書 2026/27**。

首次開啟（沒有既有球員深層連結）進入兩軍比較。中央「比賽資料」返回比賽模式；兩個球隊按鈕保留球員目錄。比賽模式左側按順序顯示：兩軍比較、賽前深度分析、賽前聲音、焦點球員、全季賽程與戰績、聯賽榜、對賽歷史與故事線、戰術對位、即場速覽。

比賽中心只維護下一場評述任務。目前為2026-10-21川崎主場對神戶，第一輪資料核對至2026-10-18。選擇其他球隊會開啟球隊資料，中央按鈕返回固定任務；舊有任意對賽網址也回到固定任務，同時保留所選分頁。日期為唯讀。

本場資料以來源及各自截點標示，正選、傷停與賽後訪問不會自動更新；保留未確認項目。歷史研究檔不套用到新對手。

## 比賽研究檔

`data/matches/index.json` 的 featured 指定唯一當前任務 `{home,away,date}`；fixtures 每項包含 `home`、`away`、`date`（YYYY-MM-DD）、`file`（本目錄內 JSON 檔名）。頁面按主隊、客隊、日期三項完全配對讀取；不得把其他球隊或日期的內容套用於本場。更換評述任務時，研究新的檔案並更新featured。

研究檔的頂層同樣包含 `home`、`away`、`date`、`as_of`，以及：

- `teams`：以 club slug 為 key。各隊可包含 `style`、`form`、`scorers`、`assists`、`transfers`、`suspensions`、`injuries`、`yellow_risk`、`storylines`（claim 陣列），並可有`analytics`及本場已核對`stats`，優先於館藏快覽。
- `formation`：隊伍內的 `{shape, label, as_of, players:[{number,name}], sources}`。players 由前鋒線至後防線，再到門將排列。陣式必須是10名外場球員；label 清楚指明已用、常用或預測陣式。未有來源時保持空白；介面的圖形示意不代表球隊實際陣式。
- `preview`：`cues`（claim 陣列）、`sections:[{title,paragraphs}]`（paragraphs 是 claim 陣列）。
- `quotes:[{topic,home,away}]`：quote 物件含 `speaker,role,published_at,outlet,url,quote_ja,quote_zh,paraphrase_zh`。保留原句才可用引號；否则用摘要。兩隊各自填 `previous_match_date`；介面只顯示該日期之後、比賽日期或之前的發言；同日明確標為`context:post_match`的賽後訪問也可展示。按相同主題對照，沒有配對者留白。
- `players_to_watch`：隊伍內的 `stars`、`foreign`、`youth` 陣列，項目含 `player_id` 或 `number`，以及 `description,stats,analytics`（claim 陣列）。挑选與本場有關且有來源的焦點，沒有材料就留白。
- `game_log`：隊伍內全部本季比賽 `{date,date_display,sort_date,round,competition,venue,opponent,score,source}`。未踢比賽 score 為 null，場地 venue 寫主／客。sort_date用於排序；日期範圍時date可為null，date_display保留來源範圍，不推定實際日。本場日期突出。
- `standings`：`{as_of,sources,rows}`。rows 包含 `rank,slug,name_zh,played,wins,draws,losses,goals_for,goals_against,goal_difference,points`，按官方排名排列；必須同一截點的完整榜。
- `head_to_head`：claim 陣列。
- `tactical_matchups:[{topic,home,away}]`：home/away 是 claim。
- `match_info`：`{kickoff_hkt,stadium,referee,lineups_as_of,sources}`。
- `lineup`：隊伍內 `{starters,bench,cues}`（claim 陣列），只有官方公布才使用「官方正選」。

claim 使用 `{text,kind,as_of,sources:[{label,url,published_at,accessed_at}]}`。kind 為 fact（已核實）、reported（媒體報道）、opinion（作者觀點）或 analysis（天書分析）。每项具體主張附其直接來源，禁止把記者意見、球迷猜測或過往傷患當作本場事實。優先日本體育媒體的具體報道、操練觀察及訪問，官方記錄用於賽果、傷停與紀律。

檢查：`node --check app.js`、`node --check match.js`、`node --test tests/match.test.mjs`、`npm test`。

本場驗證：16個測試檢查固定任務導航、舊連結轉向、9頁渲染、來源與日期、38輪完整性、聯賽賽果與積分／得失球對帳、訪問時間窗及未賽留白。

## 2026-10-12任務輪換

已切換18日町田對福岡；保留千葉對長崎原研究檔及驗證。第9節榜與賽果已更新，Football LAB進階數據保留第8節截點。近期聲音按事件整理，正選、黃牌臨界及最新復出未確認。兩隊皆有周中賽事；38輪聯賽已完整，町田非聯賽逐場記錄尚待補齊。21日川崎對神戶是下一個評述任務，待18日準備後建立獨立研究檔。

10月16日覆核：加入15日町田ACL Two及14日福岡聯賽盃賽果，更新恢復時間與近期訪問。quotes事件可附videos原片連結，沒有逐字稿時不補寫摘要；未標採訪日的本場訪問以date_basis:accessed明示覆核日。10月10日舊訪問保存在quote_archive，近期聲音依上仗日期過濾。町田#5中文名依用戶改為迪沙域。

## 2026-10-18任務輪換

featured切換21日川崎對神戶；町田對福岡研究檔及既有驗證保留。新檔含11節前瞻、12則近期訪問摘要、38輪聯賽及已確定成年隊盃賽、完整第10節榜。2027日期範圍按官方保留；首9輪進階統計明示10月12日截點。未公布的本場正選及球證留空。

本場青年焦點可含match_profile（官方日文姓名、位置、官方URL），只在永久目錄未有該人且description附來源時展示獨立本場研究卡；不產生失效的永久球員連結，亦不宣稱完成另一研究室的球員批次。岩本悠庵使用此機制。

### 24 October 2026 assignment

Featured dossier: `data/matches/2026-10-24-kashima-kashiwa.json` (Kashima–Kashiwa, 15:00 JST / 14:00 HKT). Wednesday's Kawasaki–Kobe dossier remains archived unchanged. Sunday Kawasaki–Okayama is the next confirmed assignment, outside this preparation scope.

The 21 October evening sweep verifies Kyoto 2–2 Kashima and FC Tokyo 0–0 Kashiwa. Both clubs have 11 completed league games. The league table is one SportsNavi snapshot with some clubs still on 10 games; it is explicitly not a completed-round table. Formation/CBP/assist baselines remain Football LAB's 19 October update through ten rounds. Official schedules provide all 38 league rounds plus confirmed cups, with 2027 date windows retained.

`workload` records each player's first-ten-round starts, 17 October nominal minutes, and 21 October nominal minutes. Halftime changes count as 45; stoppage time is excluded. Rotation is six starting changes for Kashima and four for Kashiwa. This is not a medical assessment.

The official 21 October post-match interview slots were empty at the cutoff. `quote_events` remains empty until current-window comments are published; `quote_background` displays older 17/18 October material separately, dated and side by side. Never move background comments into the current interview window. Recheck post-match comments, Friday training and previews, goalkeeper clearance, current suspensions, three-yellow counts, official lineups, six officials, and match-day weather before kickoff. Player-card completion status and club research queues are unchanged.

### 25 Oct 2026 — Kawasaki v Okayama preparation

Featured assignment switched to Kawasaki–Okayama, 16:00 JST / 15:00 HKT at Uvance Todoroki. Both clubs' eleven completed league games reconcile with their official totals; the dossier contains all 38 league fixtures and scheduled cups, two-match workload comparisons (five Kawasaki changes versus two Okayama changes), current squad audits (38/36 numbered players, no missing cards), medical/disciplinary checks and twenty dated interview excerpts. Okayama's free club and J.League post-match comments supplement Kawasaki's official interviews and Brodersen's 23 October preview interview. Statistical analysis and the independent tactical author's opinions are labelled separately.

Official 25 October squads, six officials, weather and any further medical/preview news remain match-day checks. Miyamoto's earlier four-yellow suspension was served; do not turn his cumulative total into a new ban. Archived Saturday and Wednesday dossiers remain intact. Workload headings now accommodate clubs whose penultimate games fell on different dates.

### 31 October / 1 November — first sweep, 25 October

Three confirmed assignments now have independent preparation dossiers and navigation links: Kashima–Cerezo (14:00 HKT), Yokohama FM–Kawasaki (12:00 HKT), Machida–Gamba (15:00 HKT). The first sweep records round-12 results, Kashima's two medical follow-ups, recent coach/player comments and intervening cup workload. These are explicitly incomplete research pages, not final previews. No old fixture's lineups, officials, discipline or statistical totals were copied forward. New interviews use independent team columns, coach before players and category/date order; archive event views remain accessible in their source files. Result tables now display explicit win/draw/loss labels.

Pending: full nine-section renderer migration, Football LAB round-12/basic/advanced/player tables and ranks, complete schedules and standings, stadium/travel/milestones, additional recent interviews, and post-midweek selection/medical checks. Preserve source URLs in data while displaying plain date/outlet on new interview cards.

### Nine-section commentary layout

Navigation now follows: information, interviews, results comparison, availability, team analytics, formation/rotation, player analytics, match analysis, and table/full logs. Fresh opening uses `info`; existing bookmarked legacy `live`, `officials`, `history`, `tactics`, and `standings` routes continue rendering. Three-match dropdown retains the current section.

Every page has a collapsible quick-read panel with selection status, officials, injury headlines and section shortcuts. Independent interview columns show coaches before players, category before descending date, only within the recent interview window. Date/outlet appear as plain text; source URLs remain in JSON.

Research fields supported by the layout: `match_info.stadium_facts`, `events`, `visitor_travel`, `referee_tendencies` (dated claims); team `milestones`, `home_away_record`, `bench_options`, `goalkeeper_analysis`; dossier `head_to_head_results` (game-log rows), `opening_checks` and `scenarios.leading/trailing/level` (claims). `team_metrics` groups: basic, attack, build_up, defence, set_pieces, timing, goalkeeping. `player_metrics` and `usage_metrics` use the same rows: label, value, rank (optional), unit, sample, as_of, interpretation, sources. Never populate missing ranks or current stats from old club snapshots. Full logs show explicit win/draw/loss with notes; recent/future slices take at most five matches, future notes calculate intervening clear days only for exact dates. Head-to-head entries are stored newest first and limited to five.

This implementation completes the layout; expanded Football LAB research and missing fixture/stadium data remain a separate content task and are shown as pending. Archived dossier content remains intact.

## 2026-10-31 用戶補充：下場及往後每次更新的完成要求

「本場速讀」只顯示於01比賽相關資料；02–09及舊有分頁不重複顯示。

每場更新逐項核實以下內容，不能把空框、待核實提示、來源連結或「稍後補」當作資料已完成。保留來源、日期、賽事範圍與統計截點；找不到的項目須明列缺口及已查來源，不得捏造。未完成項目不得在交接聲稱整場已完成。

- 03 球隊成績比較：兩隊各自最近五場實際賽果（日期、賽事、對手、主客、比分、勝和負）；未來五場實際賽程（日期或官方日期範圍、賽事、對手、主客）；主客場走勢及勝和負／得失球；最近五次交手列表及對賽總紀錄，清楚界定統計範圍。不能只寫近期表現摘要。
- 04 轉會／傷患／停賽：逐人列累積黃牌實際張數、所屬賽事、截至日期、停賽門檻及距停賽差額；不同賽事分列，不從聯賽總數猜測盃賽。缺乏可靠記錄時寫未核實，不以「沒有風險」代替。
- 05 球隊統計分析：Football LAB可取得的基本與進階數據並排比較，列聯賽排名、截點、定義及單位；包括攻守、射門／轉化、xG／失球、進攻路徑、控球、死球、門將與CBP等來源實際提供項目。衍生數據列明算法；不能只列xG或留下整頁空白。
- 06 陣式／輪換：兩隊前兩場正式比賽逐人分鐘表（先發／後備及換入換出），對照本場與上場輪換、球季使用率、常用陣式及近期變化。註明是否含補時；未公布本場名單不可當已確認。
- 07 球員統計分析／資訊：兩隊球員實際基本與進階數字、出場／正選／分鐘、入球／助攻及有來源的每90分鐘數據；標明樣本與截點。加入核心、近期表現者、外援及青年焦點與具體媒體描述，不用泛泛位置介紹填空。
- 08 比賽分析：整合已核實的近況、數據、訪問、傷停、陣式、輪換與疲勞，分析關鍵對位、攻守與死球、可觀察的開局訊號、領先／落後時調整及後備影響。明確區分事實、媒體觀點與天書推論，不只重複故事線。
- 09 聯賽榜／全季賽程：同一截點完整聯賽榜；兩隊全季正式比賽紀錄及已公布賽程，已賽逐場比分和清楚勝／和／負，未賽日期不冒充賽果，區分聯賽與盃賽。

下一場起交接須逐節列出完成／部分／未核實，以及具體待補項目。這份清單記錄需求，並不代表既有研究檔已補完；下一次研究必須核對畫面實際可見內容，而不僅是JSON已有欄位。

來源顯示規則：賽事頁面只顯示來源名稱及日期，不提供外部資料連結（包括逐場賽果的來源箭嘴）；原始URL繼續保存在研究JSON供覆核。球隊、球員與分頁的內部導航保留。

## 2026-10-31 直播閱讀介面修訂

- 不渲染資料來源連結或獨立來源清單；研究JSON保留原始URL。訪問的日期與媒體名稱保留。
- 左右資料欄採球隊主色淡底與色條，並於各欄內重複置頂隊名及主客標記；同色系球隊不只依靠顏色辨認。
- 07不顯示整塊「球員基本／進階統計」，保留關鍵球員、外援、青年球員研究及球員卡導航。
- 04黃牌區只列已核實有效累積3張、再領黃即停賽者；不以賽季單黃牌場數等同有效累積。未知者不補成名單。
- 左側分頁標題與副標題加大，維持清楚換行及手機橫向導航。


## 2026-11-05：每次賽事掃描先核對Gmail評述編排

每次賽事頁面掃描（初次準備、跟進掃描及比賽日最後掃描），一併搜尋用戶Gmail中Carlos Fung／TVB發出的最新每週評述編排及其後更改通知。讀取完整編排中「史葛」所在行，確認日期、場次、播出時間及「＋」旁的共同評述者。以最新可核實修訂為準；不把舊場拍檔沿用到新場。將確認的場次及拍檔更新至賽事頁面，並保留電郵日期／主旨作內部核對記錄，不公開電郵地址或原文。此為用戶授權的排期讀取，並不授權寄信。

拍檔簡稱：高＝高志超；江＝江忠德；富＝黃耀富；范＝范俊業；鍾＝鍾志光；貝＝貝可泓；偉文＝李偉文；崔＝崔錦棠；廸＝潘文廸；亨利＝鄭少偉；ELSON＝何俊然。若「冼」與史葛配搭，先向用戶確認全名；其他未能辨認的簡稱亦不可自行猜測。若Gmail未能讀取或排期未有本場，明示未核實並保留既有已確認資料，不宣稱完成核對。

## 2026-11-06：FC東京–鹿島，Gmail排期覆核及賽前掃描

11月7日FC東京–鹿島（15:00 JST／14:00 HKT；播出13:55 HKT）設為featured，拍檔黃耀富；11月8日町田–廣島拍檔高志超。排期依11月2日「6-8/11 講波ROSTER」電郵核對，11月5日另一封「11-15/11 J LEAGUE講波ROSTER」屬下一週；未見本週修訂。不要把另一週編排誤當本週改動。不將電郵地址或完整原文放入賽事JSON。

用戶要求移除已完成場次：`index.json.fixtures`只保留未完成任務，舊研究JSON仍保留供內部覆核；新開頁預設7日東京–鹿島，8日任務仍可選。這不是刪除球隊全季戰績中的已賽記錄。

7日研究檔核對兩隊各13輪聯賽、同截點20隊榜、38輪聯賽全季表及已公布一隊盃賽。Football LAB採11月2日更新；J.League個人頁11月6日覆核，按本會日期／對手／賽果過濾加盟前賽事，特別避免把大森渚生的水戶紀錄加到鹿島。32名東京＋38名鹿島有號碼現役球員全部已有卡；荒木#71舊將卡保留離隊狀態，不算現役。球員季內數據／CBP刷新不等同重做傳記，不改已完成研究批次的驗證狀態。

傷情更正：本間至恩、橋本健人31日已復出；施亞拉及樋口亦已有正式上陣。三黃臨界：東京佐藤恵允、鹿島三竿及鈴木優磨。高宇洋季內3黃含單場兩黃一紅，不能當作有效累積3黃。官方逐人分鐘按90分鐘口徑，半場換人算45；東京25／31日、鹿島31日／4日均各對帳990分鐘。鹿島周三較聯賽換8名正選，東京上仗換1名。

畫面覆核：01基本資料、城市預報、球場／活動／遠征資料已補；02有16則訪問，必須用`interview_layout: team_columns`；03完整近期／未來／主客與近5次交手及總紀錄；04醫療／登錄／紀律；05基本、進階、風格、死球與近兩場半場時段；06陣式、兩場分鐘與季內使用率；07具體球員焦點（不恢復已移除的大統計表）；08分析及領先／落後／僵持情境；09完整榜與日誌。球場最新設備表48,013席，J.League登記47,851，不沿用舊49,970為最新實體容量。

具體仍待官方：7日正式名單／本場輪換、六名球證及對應主球證傾向、球場實測天氣。無公開同口徑的完整球季入失球時段、門將撲救率及所有球員xA，不能聲稱取得全部進階資料；時段表只計最近兩場並明示樣本。部分Football LAB表內有0.1射門／場差異與個人分鐘差異，保留來源原值、註明口徑，CBP每90分鐘沿用其本身分母。


## 2026-11-07：FC東京–鹿島正式名單後最後掃描

J.League及鹿島官方互核兩隊各11正選、9後備及六名球證；40名入選者全有球員卡。東京較31日換2人（大森、俵積田），大森此前0次聯賽正選；鹿島較周三換9人、較上輪聯賽只換1人（小池代津久井）。陣式圖改為本場官方4-4-2；輪換、對位、後備情境均按名單重寫，既有兩場分鐘不預填今日數據。32＋38名現役有號碼球員與今日J.League註冊表無差異；離隊舊將卡保持離隊。

室屋成已回後備，修正尚未確認復出的舊傷情說明；石原及佐藤未入20人，未有可靠缺席原因，不寫成傷患或停賽。佐藤、三竿、鈴木的有效3黃名單不變。Gmail重新讀取本週排期及下一週信件，未見本週修訂，黃耀富／高志超配搭不變。

球證：池内明彦；旁證坂本晋悟、赤阪修；第4竹田明弘；VAR飯田淳平；AVAR平間亮。池內今季9場J1全部逐場核對官方SFMS02（34518、34545、34565、34582、34588、34600、34614、34636、34645）：球員黃牌事件5、6、3、2、2、6、2、3、6，共35，場均3.89；1次兩黃一紅、0直接紅牌，教練警告剔除。不能混用只計首黃的34張／非完整7場副資料，亦不混入春季賽事或其他球證職務。

新增7日スポニチ仲川報道及6日FC東京佳史扶訪問，合共19則公開訪問摘要；佳史扶受小川鼓勵及訓練調整均明示本人自述。FREAKS鬼木6日及松村7日訪問已檢查但會員牆阻擋，未以標題補寫。天氣改用7日13:00 JST更新的調布市15:00預報19.8°C，非球場實測。Football LAB仍是13輪後樣本，沒有用已公布正選增加上陣、正選或分鐘數。

## 2026-11-07：06 球員體力負荷

06改名「球員體力負荷」。先列缺席常規主力（本會聯賽正選超過一半作透明篩選），區分已確認休息及原因未公布；傷停及其他已確認原因留在04，不能由沒有傷停公告推定輪休。正式名單公布後，正選與後備分開按上仗分鐘由低至高排列，0分鐘優先，並列前仗分鐘與兩場合計。前置顯示兩場日期、賽事、對手及本場休息日數。底部列今日入選且最近兩場均上陣者，按總分鐘由高至低，標出連續兩場踢足。現有逐人樣本只有兩場，不冒充更長連續正選紀錄；陣式圖收於可展開區，不再列整隊使用率表。未公布本場正式名單時不使用舊陣容代填。只有兩場分鐘各完整對帳990分鐘，才可將該表未列參賽者的分鐘判作0；不完整樣本保留未知。

## 2026-11-07完場後：11月8日町田–廣島

featured切換8日町田–廣島，7日已完成任務移出選單，舊研究檔保留。Gmail本週排期重新確認13:00 HKT開球、12:55播出、拍檔高志超。兩隊30／31名現行註冊逐人覆核；永久卡29／27名的J1季內上陣、正選、分鐘及入球更新，五名缺卡球員在本場以官方日文獨立資料顯示，不冒充傳記批次完成。

修正町田亞洲賽為ACL Two，補11月5日2–1及恩基復出、漏列的10月3日聯賽盃，移除沒有依據的2027亞洲淘汰賽及其預填賽果；補廣島成年盃賽。兩隊最近兩場各逐人對帳990分鐘。正式名單前06顯示兩場實際負荷參考，不使用上仗名單作本場正選；正式名單後回到用戶要求的正選／後備排序及缺席主力核對。Football LAB更新至11月2日13輪版本；榜為11月7日16:57 JST官方截點，不能稱本輪全部完場榜。東京已33分，因此明日勝方不會立即登頂。

仍待：8日正式名單、六名球證、球場天氣實測、較晚周六賽果榜；全季入失球時段、同口徑門將撲救率及完整助攻／xA缺可靠完整來源。不能把本次賽前掃描交接為正式名單後最終版。

## 2026-11-08：町田–廣島正式名單後掃描

J.League與廣島官方互核：町田11正選＋8後備（兩名後備門將），廣島11＋9，共39人；不可自行補成40人。兩隊官方3-4-2-1；町田較11月5日換7人，廣島較10月31日換1人（淺野代小林）。町田今日正選上仗總分鐘403，廣島845；町田中2日、廣島中7日，不直接視為疲勞指數。06按上仗0分鐘至90分鐘分開排序正選／後備，最後列最近兩場連續負荷；無可靠確認輪休者，岡村（11/13正選）、佐佐木（8/13）以原因待確認列出，醫療缺陣另在04。

六名球證已確認：上田益也、塩津祐介、亀川哲弘、大橋侑祐、川俣秀、坂本晋悟。01補11月8日11:00城市預報及主球證8場2026/27 J1樣本；09更新包含柏周六2–1勝川崎的完整20隊榜。02保留8則原訪問，另補兩則11月7日TSS公開導讀（鈴木／Kusini），未聲稱讀到付費全文。07廣島#50髙橋成海今日後備，使用日文及本場資料，06不連向尚不存在的永久卡。所有俱樂部球員match_week改今日選拔，傳記驗證及研究隊列不變。

逐節：01完成開賽前資訊、球場實測天氣待公開；02公開可讀10則；03保留已核對完整紀錄；04刷新正式入選及賀拿舊禁賽已屆滿；05保留13輪同截點數據，完整時段／撲救率／全員xA仍缺；06完成39人分組及前兩場負荷，未推算更長連續紀錄；07本場資料可讀，町田#77、廣島#47–50五份永久卡及未授權中文名未完成；08已按正式人腳修訂；09完成開賽前榜及全季正式紀錄。

### 無一隊背號的正式登錄（2026-11-12）

完整登錄核對不能只比較有背號的 `players`。球會資料的 `registered_youth` 保存官方已列入登錄表、但未編一隊背號的二種球員；`number` 必須為 null，以 `official_player_id` 建立 `/registration/<id>` 永久路由，不能把青年賽背號當一隊背號。身份核實不代表完整人物研究完成；尚欠獨立人物來源、個人戰術等項目時保留 `research_incomplete` 及具名缺口。比賽頁07顯示完整登錄清單及卡片研究狀態，並與當場選拔分開；逐場覆核快照保存在 `data/registration-audits/`。登錄資料卡不能計入既有完整球員研究批次的完成數。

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
