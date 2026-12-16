# 鹿島–町田・12月16日賽日發佈

## 已核內容

雲端runtime復原後舊暫存checkout已不在；從同一repository fresh main `40e3ca3a0beb851e1a24ae057eb5a37162c6ef1b`恢復獨立checkout `/workspace/scratch/571273b6ed18/skybook-matchday-20261216`，分支`match-info/20261216-lineups`，Node v24.24.0。只有main與舊audit／backup branches，兩會無in_progress批次。原域名及Pages不變，沒有新專案、Live Room實作、排程或外聯。

J.League正選、鹿島與町田雙方完整官方sheet互核：各11正選＋9後備，40個官方ID／本會卡／背號吻合。完整現行名單仍鹿島38＋町田31，16日官方表逐人生日／身高／體重與既有卡一致，無新缺卡；不改傳記標籤或隊列。69份既有人物內容仍全部通過實質gate，兩會strict各0 errors／0 warnings。完整名單快照另存`data/registration-audits/2026-12-16-kashima-machida.json`，保留14日真實初審記錄與指紋。

鹿島正選：1、23、4、5、7、6、35、27、8、17、77；後備21、55、37、10、18、24、30、9、34。較13日換5名，三竿健斗13日停賽後回正選，卡夫歷正選，李奧施亞拉及植田直通後備。鈴木優磨未入20人；スポニチ14日引述鬼木達稱腳部此前痛過的位置不適送檢，未見詳細診斷／回歸日期。不能自行診斷腦震盪、某部位傷勢或輪休。

町田正選：1、50、24、3、6、16、31、7、99、20、15；後備13、29、4、18、23、39、14、34、8。較12日只換1名：米切爾・杜克代松尾佑介。官方列名位置不等於已觀察的實際陣式，不填猜測站位。米切爾・杜克上仗45分鐘；菊池大衛流帆90′入替且0名義分鐘仍是有上陣。兩會前兩場各逐人990分鐘，今日正選／後備按上仗分鐘升序；0分鐘不推為已確認休息。元砂晏翔仁・烏迪巴U17另列。

預定19:00 JST／18:00 HKT，播出17:55 HKT；鹿島賽前feed顯示19:03 JST，明示為feed顯示，未當已開球或擅改播出編排。16日16:08 JST城市預報18時11°C、0mm、6m/s，21時10°C、0mm、5m/s，區域預報與球場實測分開。

## 球證歷史獨立覆核

池内明彦；聳城巧、船橋昭次；第四椎野大地；VAR長峯滉希、AVAR堀越雅弘。六職務以鹿島官方sheet核，町田另核前四職務，未沿用舊委任。

完整2026/27常規J1主球證14場（8月7日至12月4日）：官方SFMS02 ID 34518、34545、34565、34582、34588、34600、34614、34636、34645、34650、34662、34667、34677、34686逐份讀取主球證／警告／退場欄。53次球員黃牌事件＝51首黃＋2第二黃，平均3.79；2兩黃一紅＋1直接紅＝3人被逐。教練／職員警告、春季百年構想、J2及盃賽剔除。逐場事件及來源保存在dossier的referee_statistics.matches。

判給12碼另採FOR TWELVE轉引Transfermarkt的10／14場部分樣本1次；10月24日、31日及11月7日、25日缺可對照二手值，不補0，也不說完整14場只有1次。Transfermarkt本次無法讀取；官方sheet沒有一個能完整涵蓋判給／射失／取消的合計欄。互射12碼不算。

## 分析及口述稿

Football LAB已更新至14日18場，原7日17場進階表全部由各自球會來源重建。鹿島xG1.739／xGA1.115、15.3射門、非12碼死球11／34；町田1.705／1.034、14.1射門，傳中10＋非12碼死球9（直接2＋攻勢7）＋鬆動球8＝27／37（73.0%）。互斥分類，不把27球全稱死球。個人使用率與永久卡保留14日已核90分鐘名義算式，個別補時1分鐘口徑差異不混。

保留九節、完整20隊榜／38輪／盃賽及12日歷史頁；更新兩份粵語稿及12個粗體掃讀題目，長稿約1900字、約五分鐘視語速。新增15日相馬勇紀開局壓迫／左路入禁區意圖及黑田剛密賽團結官訪，14日鬼木達報道明示出處。日本球員每次書面提述使用核實全名。

Live Room讀同一dossier的confirmed XI／bench；沒有改其程式、資料儲存或本機override。發佈前特設一個由空名單加入早川友基的本機QA修改，部署後檢查新版公告保護，不覆蓋原修改，再只復原本次QA操作。

## 測試與真正限制

137/137 npm tests通過；新增40名精確名單、53牌分拆、14／10場樣本及27／37回歸。舊測試由預覽未公布狀態調整至已公布狀態，沒有削弱人物要求。`app.js`、`match.js`、永久卡、12日歷史dossier均未改。部署後逐頁／40卡實頁及Live Room核對另記，不先寫final。

現行cards:qa仍把保留的已離隊荒木遼太郎舊卡列現行列表外。這是既有gate提示，不能為消掉提示刪卡或假列現役；全69現役人物內容與40入選卡分開回報。指定600–1100px實頁測試按CUA實際capability說明，不用CSS規則冒稱已驗。獨立浦和strict工作流的既有9錯誤不屬本次，正式Pages的npm test gate另核。

## 直接來源

- https://www.jleague.jp/match/j1/2026/121601/
- https://www.antlers.co.jp/blogs/games/20260616132732
- https://www.zelvia.co.jp/match/game/353007/
- https://www.jleague.jp/club/kashima/player/ ／ https://www.jleague.jp/club/machida/player/
- https://www.football-lab.jp/kasm ／ https://www.football-lab.jp/mcd
- https://www.zelvia.co.jp/news/news-370507/
- https://news.livedoor.com/article/detail/33056595/
- https://fortwelve.jp/shushin/akihiko-ikeuchi/
- https://data.j-league.or.jp/SFMS02/?match_card_id=34686 （其他13份ID見上及dossier）
- https://www.mapion.co.jp/weather/spot/ILSP0000000165_ipclm/

## 部署及逐頁／逐卡實頁結果

第一輪正式內容提交`326cdf9295a3f7e01b1fa75eaf7d46f4f0a448ea`，Pages run `49756322423` validate及deploy均success。從原賽事入口實見全部11分頁，無object／undefined及通用待核模板；40個正式選拔卡從rotation實際連結逐一打開，h2完整姓名對上，生日／身高體重／逐季生涯／有日期統計全可見。40個Live Room速覽同樣全數通過。

實測較新官方來源保護：部署前由舊空名單加早川友基一人，部署後按檢查來源仍維持該1人工作名單並顯示新官方40人；只復原本次QA操作，再刷新得雙方11＋9。沒有清除任何原有工作資料或重設其他fixture。原12日歷史頁選單及路由仍開到正確標題。Live Room程式及兩個舊renderer完全未改。

實見12段加長稿粗體題目，字體17.6px、行高34.32px、段距36.8px。實際CSS viewport1348px／scrollWidth1348px；CUA沒有resize capability，600–1100px精確平板尺寸未核實，不能用CSS或截圖裁切代替。

逐頁核對捕捉到鹿島負荷note有一處「本場名單未出」舊句，已改為正式11＋9已核，其他逐人分鐘／排序未變。證據另存`2026-12-16-kashima-machida-live.json`，含40卡／球會／app.js指紋與查閱時間；`matchday.status=complete`，保留既有preliminary真實14日完成時間。

cards:qa全69現役內容與40入選身份／傳記／實頁皆通過，仍僅1個既有提示：按要求保留的荒木遼太郎離隊卡在current list外。故overall維持needs_remediation／review_required，沒有假宣稱machine final PASS，亦不刪卡／偽列現役／重蓋renderer指紋。17:45 HKT前可用的實際40人資料與這個歷史卡提示分開交接。
