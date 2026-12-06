# 大阪櫻花–町田提前準備及球員卡審核（2026-12-06）

基準main：`526fdb37738cff834bf55ad8ee0b19d33e965db2`。隔離checkout：`skybook-cerezo-machida-20261206`，branch `match-info/20261212-cerezo-machida-early`。Node v24.22.3。原有雲端目錄恢復較舊快照，已另clone現行main；未改其他session目錄。

## 本次實際範圍

12月12日13:00 HKT／14:00 JST開波，Pearl 12:55播出，Studio28，史葛＋高志超。12月6日最新TVB週末編排已讀完整本場行及搜尋修訂；公開檔只保留日期／主旨及確認結果，沒有地址或郵件原文。

這是六日前提前準備，**不是1–2天初審完成，亦不是最終ready**。12月9日兩會天皇盃尚未踢；實際初審須在12月10–11日反映該兩場後才可完成。賽日正式選拔及實頁複審另做；本次不建立排程、不預填分鐘或選拔。

## 已核實改善

- 現行完整官方名單：櫻花31、町田31，J.League球會頁與Data Site登錄表逐名逐號對照。沒有無一隊背號列名者；不能因此把整個學院名單當成一隊登錄。所有62人有永久卡及穩定官方ID。
- 保留原58份完整人物研究，均仍通過既有 `evaluatePlayerCard` 嚴格結構／內容門檻；這不代表本輪重新獨立覆核每一則歷史引用。四張新卡只核身份、登錄、育成路線、現行0次J1上陣及官方頭像，保留research_incomplete。
- 全62卡補核現行身份及2026/27 J1數據。上陣／入球與當日官方總欄互核；正選／分鐘採Football LAB11月30日加最新一場官方90分鐘口徑，列明衍生算法，不混U21／盃賽。保留原有match_week為歷史，現行卡不再顯示舊場次已確認選拔。
- 20隊官方聯賽榜採12月6日18:10 JST：櫻花18場19分第16；町田17場34分第3。逐隊勝和負／積分／GD與全表GF=GA、勝=負已對帳。兩會各38輪全季聯賽、完整既有盃賽籤表及近5次對賽已保留；2027未定日期保留來源日期範圍／暫排標示。
- 最近兩場正式比賽：櫻花11/28京都、12/5水戶；町田12/3淡濱尼ACL Two、12/6岡山。四場各對帳990分鐘，不含補時；補時換入者0分鐘仍可算實際上陣，未冒充未上陣。
- 兩隊進階數據分開從正確Football LAB球會／球季重建：11/30櫻花17場、町田16場；xG/xGA分別1.176/1.643與1.607/1.074。舊進階樣本與12/6新賽果分開。
- 馬真最新完整賽後發言、登里對追和球的解說及谷晃生賽後報道加入；谷12/6於90+2以右腳接角球追和1–1，與12/3晚段2–1逆轉分開記。傷情不寫成12/12確定缺陣。
- 場地為原長居球技場／Yodoko Sakura Stadium更換冠名，不是新場。12/9天皇盃：櫻花作客鹿島19:00 JST、町田主場東京綠茵18:30 JST。町田12/16仍有鹿島補賽，12/12不是年內最後聯賽。
- 短稿及約五分鐘加長稿均為本場原創有來源內容；加長稿11個非口語粗體題目、段落／跳轉，沿用已部署平板格式。所有九個核心分頁、盃賽及加長稿分頁保留；舊比賽JSON未改。

## 具名四張新卡／隊列

| 球會／號碼 | 登錄身份 | 未完成 |
|---|---|---|
| cerezo-osaka #33 木村 誠之輔 | JFA特別指定學生；正式加盟內定不等於已成職業球員 | #33 木村 誠之輔: verification_status is not verified；#33 木村 誠之輔: verified_at is missing or invalid；#33 木村 誠之輔: full career route has not been explicitly audited against an early-youth source；#33 木村 誠之輔: insufficient concrete milestones；#33 木村 誠之輔: fewer than three player-specific tactical observations；#33 木村 誠之輔: human-interest research is missing |
| cerezo-osaka #40 前田 遼介 | 二種登錄；大阪櫻花U-18 | #40 前田 遼介: verification_status is not verified；#40 前田 遼介: verified_at is missing or invalid；#40 前田 遼介: full career route has not been explicitly audited against an early-youth source；#40 前田 遼介: insufficient concrete milestones；#40 前田 遼介: fewer than three player-specific tactical observations；#40 前田 遼介: human-interest research is missing |
| machida #39 田島 慎之佑 | JFA特別指定學生；2028年正式加盟內定 | #39 田島 慎之佑: verification_status is not verified；#39 田島 慎之佑: verified_at is missing or invalid；#39 田島 慎之佑: full career route has not been explicitly audited against an early-youth source；#39 田島 慎之佑: insufficient concrete milestones；#39 田島 慎之佑: fewer than three player-specific tactical observations；#39 田島 慎之佑: human-interest research is missing |
| machida #77 原 櫻太 | 二種登錄；町田Youth | #77 原 櫻太: verification_status is not verified；#77 原 櫻太: verified_at is missing or invalid；#77 原 櫻太: full career route has not been explicitly audited against an early-youth source；#77 原 櫻太: insufficient concrete milestones；#77 原 櫻太: fewer than three player-specific tactical observations；#77 原 櫻太: human-interest research is missing |

對應只新增queued具名補修：`cerezo-osaka-registration-remediation-20261206`、`machida-registration-remediation-20261206`；原已完成批次不改、沒有領取／完成新批次。兩會queue roster各31；狀態標籤階段仍獨立，未宣稱完成。

## 身份來源差異

- 櫻花#97：現行球會頁187cm／89kg；聯盟表187cm／86kg，採球會頁，保留差異。
- 櫻花#42：11/18球會升格公告173cm／70kg；聯盟172cm／67kg，採較新球會公告。球員頁DOB寫4/13，但2/13、11/18球會公告及聯盟一致4/14；保留2008-04-14及具體差異，不把其中一份來源隱去。
- 町田#29：球會特別指定公告185cm／79kg；聯盟185cm／76kg，保留球會值並列差異。

## 九節完成度及真實缺口

- info：partial；場地／播出已核；六名球證與近賽日天氣未公布
- availability：partial；最新上仗發言及登錄已核；12月9日後傷停再核
- rotation：partial；各前兩場實際正式比賽各對帳990分鐘；周三未踢，不預填
- comparison：partial；完整近期／未來及主客成績已列；歷史對賽總數另核
- logs：partial；20隊完整同截點榜及兩會38輪聯賽／已確定盃賽
- preview：partial；有來源事實及標明分析；須按周三實際情況更新
- quotes：partial；已讀最近上仗發言；本場賽前發言未有
- analytics：partial；兩會獨立來源11月30日17／16場；不混入較新賽果
- players：partial；62卡身份可連；58既有研究保留，4新卡人物研究未完成

## 必須恢復的後續工作（不等於已排程／已執行）

1. 12/10–11：fresh fetch main，先核已排程任務／並行球會所有權；讀本報告及card-qa機器報告。反映12/9兩場正式XI／全部後備、換人、加時、12碼、傷停與U21額外負荷。更新最近兩場樣本及fresh roster，才可真正完成preliminary記錄；不可沿用本次指紋當作晚些日期的覆核。
2. 四張新卡：按Nishikawa完整獨立人物標準補研究，核TVB顯示名；學生／青年不可杜撰成年職業生涯。嚴格門檻未過不升verified。
3. 賽日：核12/12正式11人及全後備、晚加入者及所有深連結；名單人數以官方為準，不硬補40人。識別主球證後即核歷史黃牌／紅牌／12碼、比賽樣本／截點，與任命確認分開。補近賽日天氣、最新有效黃牌與停賽、兩隊賽前訪問；更新開場稿中涉周中盃賽及人腳段落。
4. 全九節、盃賽與加長稿通過來源及實頁人工檢查；保存每名入選卡card／club／player-renderer指紋及真實查看證據。`npm run match:ready -- --file=data/matches/2026-12-12-cerezo-osaka-machida.json` 在這些缺口未清前必須失敗。

## 核驗方法

`npm test`、`npm run cards:qa -- --file=data/matches/2026-12-12-cerezo-osaka-machida.json --audit`，機器全62卡報告：`data/registration-audits/2026-12-06-cerezo-osaka-machida-card-qa.json`。正式兩階段gate因時機及四張傳記未完成維持REVIEW；提早準備不倒填成完成。Pages及實頁驗證結果隨交接回報；CI不代替來源人工覆核。

來源限制：町田官網部分直接HTTP讀取403，但公開搜尋索引可讀賽程／公告正文，並由J.League、JFA及Gekisaka互核；未繞過站點限制。未讀到的內容未寫入。

實頁核對：首次準備提交 `0f255d4` Pages validate/deploy成功（run47655811009），九核心＋盃賽＋加長稿11頁均等待實際內容載入後檢查；62/62球員卡從完整登錄清單進入，均顯示本場日期、最新統計、身份提示及生涯表，58既有已審／4新卡未完成。小修正把既有JSON內的Pearl12:55、Studio28及13:00開球資料在本場01拍檔卡明示；使用本場開關，其他舊頁不變。


## 同日四卡補修續篇（main 796bb02之後）

依次執行兩個具名registration-remediation-20261206批次，沒有並行持有球會；兩批均保留validation_failed，沒有完成初審／宣稱verified。此次把四卡從身份摘要擴充成有來源的育成、里程碑及人物材料，原58卡未改。

- 木村：JFA2016第8頁同生日確認Fiore兵庫尼崎，補回球會公告的Elite Class大阪西課程；J.League2017–2022育成及2023起立命館互核。2025二部冠軍／DF優秀選手、2026共同主將；大學具名高空球、左腳長傳、防線統率／閘位材料及回家感言。完整人物總審／代表歷史尚未完成，維持未完成。JFA2019動態表未返回木村個人列，**未採3場280分鐘**。
- 前田：球會個人頁2008-08-13與12/4登錄公告／聯盟2008-08-14差異明示，暫採14日。2025-05-24青年盃對名古屋15分鐘入球（3–3）、2026-09-27對產大附屬1分鐘入球（5–0），青年號碼與一隊40號分開。2024升隊年份／三項個人戰術仍未核實；不採同名公司主管人物報道。
- 田島：J.League逐年梅田SC／修德中高／大學路線，BS朝日2023六歲開始踢波、思考式足球及蕎麥麵店燒肉定食故事（不聲稱今天仍維持儀式）。2026第7輪帽子戲法、第10輪左路供應與禁區接應；大學介紹速度、突破及左腳強射。2028年1月加盟仍屬未來。第8輪未找到其具名段落，沒有引用；完整人物總審／代表與大學全年總數仍未完成。
- 原：前球會同生日互核U14精英及JFA前鋒集訓，均不作代表caps；2022青年盃對長野58分鐘後備、61及70+4分鐘兩球。日刊12/3完整首戰訪問與官方先前已核ACL Two表互核右影鋒、半場換出、窄位配合體會及父親原靖鼓勵；只有兩項可採戰術觀察，不能湊三項。2024–25青年路線仍需額外原始覆核，維持未完成。

四卡指定來源慣用腳及TVB中文名仍未確認，保留null／官方日文。Wikipedia日本語精確姓名檢索：原有專頁已讀並互核；其他三人未找到專頁，木村名單頁只作線索。英語精確姓名查閱亦未找到可採人物頁；沒有加入猜測的維基文章URL。部分球會或BS朝日直接HTTP403，已由公開web工具讀到正文，不繞過限制。JFA2019／2022動態team_detail沒有個人列，不把研究提示當已讀證據。

補修後重新輸出62卡機器清單及指紋只記此次資料版本，**不是刷新初審或賽日驗證證據**。本場九節／盃賽／加長稿保持不變；12月9日後另按實際比賽更新。
