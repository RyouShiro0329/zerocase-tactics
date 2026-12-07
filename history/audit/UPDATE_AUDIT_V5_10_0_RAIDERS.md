# ZeroCase v5.10.0｜劫匪首領與燃燒瓶
- 唯一正式母檔：ZeroCase_v5.9.14.zip，146718185位元組，SHA-256 95a83bcb78126680e6f070dc6da54084d623a72395b54ed3fc07bf0d384efda5；母檔Version5.9.14／Build435／Parent5.9.13 Build434。正式Version5.10.0／Build436／Parent5.9.14 Build435；發布時間2026-10-10T12:47:14+08:00（台灣時間）。新增完整劫匪能力與地面火焰結算，依正式SemVer採MINOR。
- 索命客換本輪527175.png；梟首採527176.png，HP250、貝瑞塔92F、每發20～25、射程5／視野6、15發正常換彈，每次兩發獨立命中耗彈，剩一發只打一發。Enemy Registry唯一資料／生成owner，既有貝瑞塔玩家數值、命中與聲音保持。
- 梟首發現玩家後對全圖人類劫匪通報，失去視線追查最後通報位置，沿既有canonical AI的小隊火力／側翼／埋伏組織進攻，不增加行動或命中buff。敵輪先由能看見玩家的首領通報，避免排序較早部下漏收；首領視野6與LOS保持。登場一次增援三名，周圍八格逐圈外擴，排除首領、障礙、玩家及單位，整圖不足時有限生成；一般小隊最多一名首領。
- 縱火客採527173.png，HP70、落地15～25、射程5，貼身小刀。先預告固定單格，下次行動投出，可越障礙；只能使用自己發現／收到的最後情報，不隔牆追蹤玩家最新位置。單格火焰持續兩完整輪、各10傷害，友傷，不疊加只刷新，落地當輪不追加持續傷，下一輪起扣兩次；離格免傷。沒有新增身體燃燒／醫療狀態。
- Runtime沿既有物件增加resolveMolotovImpact／processGroundFireRound／renderGroundFire／playMolotovFx。圖片專用抬手，有限24幀拋物線、旋轉瓶身與火焰、落地碎片與火光、單格持續火焰；每幀重取實際格位／viewport，裁切與迷霧保持。音效為原AudioContext受音量控制的有限投擲／碎裂合成音，不誤用孵化者聲音。落地一次提交；換圖／退出／死亡取消且清理圖層與音效，不在新圖傷害。
- 地面火焰只由Status原processEndOfRound呼叫Runtime一次，完整敵輪與清場完整輪皆結算，重入不多扣；HP回饋／死亡計數／技能擊殺／掉落沿Runtime原入口，不建立第二套owner。Terrain與Runtime備援棋盤只呈現同一火焰／警戒資料，純UI與免費行動不多算回合。
- Save schema17、五槽與.zcsave保持；新增可選欄位由原Save.migrate補預設並拒絕異常火焰／旗標。原禁止戰鬥存檔及load退出戰鬥保持。Region原快照／重建對新兩型保留HP、彈藥、裝填、一次增援旗標、待投目標與最後情報，死亡新劫匪不因返回地圖復活；火焰保存剩餘輪數，回到地圖重新對齊當前回合，不因離開期間扣血。其他既有敵人重生規則保持。
- 三份新圖原始bytes與Alpha保持，背景Alpha0、四角0，人物主要Alpha252／253；原附件在docs/raiders-v5.10.0/source-images保留、正式PNG納入manifest。原素材全部保留，本次不處理其他既有不透明素材。原透明回歸保留既有255人物斷言及原索命客檔案檢查；只為新附件增加接近不透明且原Alpha保持的來源驗證，不修改舊素材標準。
- 修改前全新母檔1948檔／322JS／1946SHA及自身、231必要Node＋322語法＋2SHA＋2ZIP，共557項實際重新通過。白名單、修改前逐檔SHA、定案與計畫見docs/raiders-v5.10.0/；27直接測試先在本輪唯讀母檔失敗、同測試實作後通過；初始DOM測試fixture缺addEventListener已修正再對母檔證明缺功能，不把fixture錯誤算成產品失敗。
- 新必要命令node scripts/test-v5.10.0-raiders.js，包含三張新圖完整解碼／Alpha／原bytes／SHA／manifest的Python實測。原正確測試全部保留，合法新增敵人只同步舊枚舉／生成池／圖源；現行版本與cache token同步，資產歷史檔名不改。82HTTP模組、71CSS、5事件owner／55critical API、既有同步載入順序保持；媒體266→269，不建立第二份standalone/content://入口。
- 全必要回歸、差異白名單、SHA／自身、Identity／版本、HTTP／owner、正式packager、最終ZIP全新解壓與保存後重取完整驗證必須實際通過才交付。前版四份根metadata原bytes歸檔，禁止實質刪除；ZIP自身大小與SHA於ZIP外回報。
- Android實機觸控、長按／拖放／地圖拖曳、人工聲畫與完整人工遊玩未測試；沒有實體裝置。自動VM／DOM／HTTP不冒充實機。燃燒瓶聲畫為原生CSS／Web Animations與Web Audio，使用者實機觀感仍待驗收。

## 驗證紀錄
完整來源回歸與差異見docs/raiders-v5.10.0/validation.json與diff-audit.json；最終ZIP及保存後驗證於ZIP外實際回報，不預先宣稱通過。

來源驗證：557／557通過；27直接測試通過；59既有修改、26新增、4原bytes歸檔；1970檔／1968完整SHA及自身。原素材／CSS原bytes全保留，零白名單外變更及實質刪除。最終ZIP與保存後全驗結果於ZIP外回報。
