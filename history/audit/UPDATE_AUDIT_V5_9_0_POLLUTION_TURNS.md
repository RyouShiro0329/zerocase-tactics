# ZeroCase v5.9.0｜污染值與清場自動回合
- 唯一母檔 ZeroCase_v5.8.13.zip／Build 420，118295892 位元組，SHA-256 2087ee0e5e04592b9f55fcc17ca2712087a8cb1617e2a04a14dc330ea14cba25；正式 v5.9.0／Build 421／Parent v5.8.13。
- conditions.infection 改保存 0～100 污染值；達到 100 立即將 HP 提交為 0，沿既有死亡流程結束。Status System 維持唯一狀態 owner，不再有感染倒數、隨機感染或戰鬥結束歸零。
- 地圖 environment 是整張地圖的 normal／polluted 標記，Terrain 擁有隨機地圖、Region 序列化／載入持久地圖。每個自己的回合開始只在 polluted 地圖環境 +1；移動每格不額外 +1，換圖沿用剩餘 AP 與目前回合，不補滿、不重複環境結算。
- Enemy Registry 五種感染體 profile.hitPollution=1；孵化者 artillery.pollution=5。攻擊命中與環境各自獨立提交；閃避／未命中不加，命中即使傷害 0 仍加。一次腐植落地只經原 artillerySlots 正式十字判斷一次，不依特效或每格重複加值、不另加一般 +1。
- 原腐植流血分支與機率保持；舊感染倒數分支被必定的污染命中取代。其餘傷害、射程、AI、LOS、鏡頭、音效、VFX 及全部素材保持。
- 抗生素由 Item Registry 的 pollutionReduction=30 提供數值，Status System 成功使用降低實際污染值，最低 0；0 時不消耗。維持原 1 AP 使用成本。實際開啟已發現安全屋會清污染，不治其他傷；清洗艙尚未放置，只保留 Status clearPollution API 供未來正式設備接入。
- 清場後一般移動／攻擊／治療等原有耗 AP 行動仍依原成本執行；額度歸零自動進下一自己的回合，無敵方鏡頭／等待／banner。流血、腦震盪、藥效、技能冷卻各走既有 owner 一次結算；擊殺清場時接續當前剩餘 AP，0 AP 渲染不再補滿。純 UI／原本無時間成本的互動不推進。
- Save schema 17；依使用者決定，schema 0～16 舊感染倒數清除，新污染從 0 開始，角色／傷勢／物資／地圖與進度保留。schema17 新存檔保存污染值；缺欄位補 0，負數／超過100／小數／非數值拒絕載入。五槽、備份與 .zcsave format1 沿既有 Save owner；runtime 新快照明確標記目前 schema，避免被當舊倒數清除。
- 現有 authored 地圖全部維持正常；選角頁保留原快速測試，另提供正常／污染區與全部九種敵人／隨機／無敵人選擇。自訂測試只在 quick-test 場景依正式 Registry 生成，不改一般生成權重；無敵人可直接測清場環境與狀態。
- 修改前1746檔、1744筆完整SHA與自身、216必要命令、307非history JS、版本／父鏈／ZIP UTF-8與CRC／owner／external-http全部實際通過。直接回歸先於唯讀母檔證明11組缺漏；新增 node scripts/test-v5.9.0-pollution-turns.js。
- 82執行模組／71 CSS／249媒體與載入順序、5事件owner／55 critical API保持；只擴充既有物件方法，不增加模組。完整白名單、快照與實際結果在 docs/pollution-v5.9.0/。上一版四份metadata原bytes歸檔；素材與既有正式檔案全部保留。
- 必跑全部 CURRENT_HANDOFF 必要命令、全部非history JS語法、版本／Release Identity、owner、HTTP、完整SHA／自身、差異白名單；必須使用正式 packager，最終ZIP新位置解壓全驗與保存後重取全驗，無阻斷才能交付。
- 人工瀏覽器聲畫、實體 Android／觸控與完整人工遊玩：未測試，環境無可執行瀏覽器或實體裝置。自動VM與HTTP檢查不冒充人工實機驗收。


## v5.9.0 本次實際驗證記錄
- 修改後全部217項必要命令、308份非history JS語法、1755筆SHA與清單自身、版本／Build／Parent／Release Identity、owner、模組與external-http驗證：通過。21組直接污染／回合回歸：通過；覆蓋實際命中與0傷害、腐植中心／十字僅一次、抗生素、新舊存檔／null異常、五槽／匯出匯入、清場狀態冷卻／AP、技能最後AP、旅館街道接續、安全屋清洗、Region持久污染與Terrain實際自訂開場。
- 白名單差異稽核：72既有檔變更、11新增、4份舊metadata原bytes歸檔；1757檔，白名單外變更／新增／意外遺失均0；345份assets／CSS檔全部原bytes保留。82模組／71CSS／249媒體、5事件owner／55 critical API與順序保持。
- 舊測試合法同步：現行版本與schema17；感染倒數／隨機感染／腐植感染分支因本次需求改成污染值。巨噬者震盪不改玩法，改由既有Player Action owner統一下一回合扣除一次；舊靜態位置斷言同步正式owner，並加實際連續兩回合API驗證懲罰清除。其餘既有玩法及媒體斷言保留。
- 審查兩項Important經紅→綠修正：schema17明確null不得默默歸0、旅館出口接續街道不得補AP。複核無未解Critical／Important。
- 這份來源結果不替代最終ZIP驗證。正式packager重新全驗來源與候選ZIPfresh extract，最終正式ZIP另行解壓全驗並保存後重取全驗；只有全部通過才交付。最終ZIP大小及自身SHA在交付報告外部提供，避免自我雜湊循環。
- 未測試：人工瀏覽器聲畫、完整人工遊玩、實體Android／手機版面／觸控／長按／拖放／地圖拖曳；原因為本環境沒有可執行人工瀏覽器與實體裝置。無已知自動驗證阻斷；現有正式地圖保持正常，污染地圖可在選角頁自訂測試，清洗艙尚未新增。
