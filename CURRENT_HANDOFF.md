# ZeroCase v5.12.1｜旅館直向牆窗、子彈穿透與玻璃破裂

- 正式母檔：ZeroCase_v5.12.0.zip，177866158 bytes，SHA-256 5dfb89bf8bd35cf45f0d08ac205afc05c91f6db691704814314384c97417e362。本版 PATCH v5.12.1／Build453，直接 Parent v5.12.0／Build452，發布身分時間 2026-10-29T02:19:44+08:00（Asia/Taipei）。只更新遊戲，不更改編輯器。
- 依 v5.12.0 內正式完整設計 JSON，將三層 tileRotations 全部接入正式旅館配置；Phaser 依逐格明確角度或相鄰牆窗自動方向呈現，不更動原圖片 bytes。
- 窗戶保留 map.walls 移動阻擋，新增 map.windows 供原正式 LOS／彈道判斷透明；實際已開火的射線由 Region owner 只判斷一次玻璃破裂，渲染破碎窗框；保持原傷害、AP 與敵人 owner。
- 破裂狀態保存於原有 regionState.nodes.*.map.brokenWindows，載入時驗證合法格位、缺欄位視為完整玻璃；不更動 Save schema17、五槽、其他調查與已領取紀錄。
- 必要回歸新增 test-v5.12.1-hotel-windows.js；瀏覽器／Android 與最終新解壓驗收依 docs/hotel-windows-v5.12.1/validation.json、visual-validation.json。

# ZeroCase v5.11.1｜移動白屏、攻擊畫面抽動與燃燒瓶尺寸修正

- 唯一正式母檔：ZeroCase_v5.11.0.zip，164826491 bytes，SHA-256 21806d7f34eb59da6e771079fdd03c053cb397faec872cb9551adaa187123f90；本版 PATCH v5.11.1／Build451，直接 Parent 5.11.0／Build450，發布時間 2026-10-22T20:57:44+08:00（Asia/Taipei）。僅更新遊戲，地圖編輯器不變。
- 修復 Phaser 地形覆蓋層在 viewport scroll 後等待下一個 update 才 transform 的單畫格落後；改用黏附同一 scrollport 的正式地形畫布並負 margin 抵消布局高度，維持原 40×40 地圖、DPR、單一渲染 owner、相機 owner 與觸控路由。攻擊時鏡頭變動共用這項修正，不擅自改動劇情取景／戰鬥時間。
- 燃燒瓶飛行外觀隨單格尺寸縮至約 62%，最大 38 CSS 像素；落地爆燃限制為單格約 88%。正式飛行 25 幀、碎裂 8 幀、飛行與命中聲畫時序、地火及單次傷害不變。
- 原 v5.11.0 的 40×40 空白測試場與原專案所有其他內容保持；Save schema17、五槽、角色、敵人、AP、裝備、調查／claims、舊區域保存資料不變。
- 新增 scripts/test-v5.11.1-render-stability.js：先對原正式 ZIP 實際失敗再由修正後通過；含地形黏附、飛行尺寸與幀數、落地尺寸、一次傷害及相機回呼。瀏覽器實測與未測試項目見 docs/render-stability-v5.11.1/validation.json。
- 使用者 Android 直接更新方式與既有 zerocase／zc、固定 HTTP 來源保持；不改執行入口或連接埠。不宣稱已於 Android 實機完成驗收。

# ZeroCase v5.11.0｜Phaser地形第一階段與40×40空白測試場

- 本次唯一正式母檔：ZeroCase_v5.10.13.zip，282389720 bytes，SHA-256 8f7572df35cc05dd9ebbc54e898fbbb4deb0029098137dca4ffdd56b5e97f8d3，保存識別libfile_cfda63df48a481918cd7c713174759ec；MINOR5.11.0／Build450，直接Parent5.10.13／Build449，時間2026-10-22T10:48:22+08:00（Asia/Taipei）。
- 使用者明確授權：只留40×40空白測試場，保留原黑底、格線、每格尺寸，拿掉可見格號及舊地圖圖片；本版移除142份地圖專用圖片及runtime舊配置。其餘角色、敵人、道具、裝備、武器、音效及歷史稽核原bytes保留。歷史配置文件僅留作既有版本紀錄，不參與遊戲生成。
- Phaser3.90.0本地依賴與js/terrain/phaser-terrain.js為地形呈現provider：viewport大小DPR畫布、程序紋理重建原黑底漸層與內陰影、格線；沒有地圖圖片，不載入網路引擎。DOM格位仍提供輸入、迷霧、角色與VFX幾何；Camera、Terrain、Combat、Region、Save與音訊各維持原正式owner，不宣稱整個遊戲已移植Phaser。
- 唯一生成固定rows40／cols40、player821／escape1600，無牆／掩體／家具／基地布局；正常及污染測試環境、敵人選擇可用。預設空白測試沒有敵人，角色與完整戰鬥能力保留。新遊戲及快速測試接同一測試場。
- 每格尺寸以原20×20母檔5×5視窗為基準，40格總長加1px補償gap，避免尺寸縮小；沒有新增縮放。Phaser不持有觸控／點擊事件，不重複扣AP或造成第二個鏡頭owner。
- 本次額外明確授權修復母檔兩個實際瀏覽器錯誤：初始化註冊器在背包圖示consumer前載入；首次觸控及音效切換改呼叫既有LocalSFX provider預載，移除對不存在getAudioCtx／preloadExternalSfx的呼叫，預載不播放聲音。
- 舊regionState、角色／背包／門／調查／claims／領取／掉落資料不清空；舊區域遊玩入口移除，不能再進已刪地圖。Save schema17／五槽／戰鬥中禁止存檔規則不變。通用claims、防重領、材料與狀態API保留並以獨立fixture回歸，不為測試保留舊可玩地圖。
- 修改前重取來源SHA／CRC／2276SHA與自身校驗、248必要與額外檢查重新通過；實際瀏覽器在原ZIP重現兩個既有錯誤後獲授權修復。前輪開發包僅作可恢復差異來源，不作正式母檔，已比對原ZIP及復原包自身SHA。
- 舊地圖特定斷言因使用者刪圖而退役，原腳本bytes保留，精確清單及通用保護承接見docs/terrain-stage1-v5.11.0/。不能將歷史腳本算成本版通過，也不得刪掉仍有效的混合測試保護。
- 必要回歸與正式發布驗證結果須以本輪validation、browser與final-delivery記錄為準；未實測不宣稱通過。Android實機／實際手機選檔下載與真實手勢未測試，無實體設備；瀏覽器手機尺寸、DPR與合成觸控分開記錄。

# ZeroCase v5.10.13｜旅館設計完整接入與調查補文

- 唯一遊戲母檔：ZeroCase_v5.10.12.zip，235682466 bytes，SHA-256 d86650c219d85dfb03b090b076fdc8a67f7a762eece8707298ab4c449affeb73；保存識別 libfile_87f73eba67d88191bb11080684b0425b。Version5.10.12／Build448、Parent5.10.11／Build447重新驗證。本版PATCH5.10.13／Build449，直接Parent5.10.12／Build448。
- 正式發布時間：2026-10-13T04:25:44+08:00，時區Asia/Taipei。
- 指定配置：旅館三層・八角度編輯_完整配置.json，354912 bytes，SHA-256 437408edc61586f4bc40b2040d6a3220531c08e93d8e902b56da2812354cc242；保存識別 libfile_c62cf56797388191a1457b561edf1983。一至三樓20×20、49／58／72物件，共179物件；敵人6／2／6，依指定種類與座標。原JSON完整bytes保存在docs/hotel-import-v5.10.13/source-config.json。
- 正式唯讀素材與格式來源：ZeroCase_MapEditor_v1_15.zip，Version1.15.0／Build15／Parent1.14.0，181149487 bytes，SHA-256 7c21402153f2845cdf8fa95d50e25fb32ab94ef79c66a6f1d1c15e8c31ad6bac；保存識別 libfile_34ba3ea97db8819193d1df6255117611。編輯器六項必要檢查通過，57素材鍵／56原圖逐項SHA與JSON一致；相同內容沿用既有正式圖源，僅新增29張原圖，不建立重複runtime媒體。未修改或發布編輯器。
- Region System維持地圖、實際阻擋、門、連接與調查進度唯一owner；既有ZERO_CASE_REGIONS新增hotelObjectGeometry及investigationComplete方法，沒有新全域API或事件owner。direction、rotation缺省、原點／尺寸、非矩形逐列占格與直立投影依正式編輯器Core接入；Terrain只消費Region幾何。八向牆窗、圖集frame裁切、正背門狀態、圖片縮放／位移同步。正背兩圖投影仍為核定近似側向，不宣稱真實3D八視角。
- mapRevision447→449依穩定門ID保存舊開關；新增門採JSON初始狀態，不能以舊空格推論開門。舊玩家位置合法才保留，不合法回到指定起點；樓梯使用JSON四組固定抵達，不隨機落點。外部地下室目的入口維持既有198，返回固定27，即搬動後電子門內側；供電、解鎖、發現條件及原地下室設計維持。
- 新設計固定敵人不套三格起點保護，排除障礙、越界、玩家與已占單位；其他隨機地圖保護規則保持。依原敵人索引補新增紀錄，原感染者重返地圖生成規則保持；沒有修改傷害、HP、聽覺、視野或戰鬥AI。enemy140保存一個patrol點但initialState=default，本次按明確狀態沿用既有AI；巡邏模式沒有啟用，配置仍完整保留。若後續改為patrol／idle／alert須另行正式接入與回歸，不宣稱這些模式已實作。
- 補寫已enabled且text空白的11處調查：一樓3處、二樓4處、三樓4處。只增加文字；原ID、once、rewards、materialSource及既有非空文字保持。未啟用的裝飾不增加調查。空kind獎勵列保留為編輯器未選擇項目，不產生物資。
- 貝瑞塔移到指定屍體且更換調查ID，透過legacyKey202承接數字及hotel_3f_legacy_202的完整與部分領取。槍枝與因已持槍取得的替代彈藥視為同一主獎勵，丟棄手槍後不可重領。金色／灰色使用已調查與所有正式獎勵claims共同判定，未領完維持金色。
- Save schema17、五槽、zcsave、公用物品／裝備／材料owner維持；新增資料只在正式authored配置，不新增全域存檔欄位。舊格式、缺欄位、異常資料及載入同步沿全部必要存檔回歸重新驗證。
- 修改前244條必要Node命令、335份非歷史JS語法、2226筆完整SHA與清單自身、版本／身分／ZIP編碼及CRC、與ZIP逐檔bytes一致：通過。完整修改前SHA及白名單見同版docs；前版四份root發布資料原bytes歸檔，既有實質刪除0。預期既有60檔、預期新增54檔，只有必要版號／cache token及核准新配置的舊測試期待同步。
- 新永久必要回歸node scripts/test-v5.10.13-hotel-import.js。第一輪9組先在唯讀母檔實際失敗再轉綠；審查新增替代彈藥防重領及新增門初始狀態兩組皆先重現失敗再修正，共11組。舊互動可達測試依正式Runtime九宮格調查規則核對；沒有擴大遊戲調查距離。
- 維持external-http單一根index入口、82外部模組／71CSS、5事件owner／57critical APIs，媒體315→344；不生成第二份standalone或content://入口。新HTML版本query與正式身分一致，所有舊素材原bytes保留。
- Android實機、真實觸控／拖曳／長按、實際瀏覽器聲畫與完整人工遊玩：未測試，沒有可用實機。Node／DOM／SVG或素材檢查不替代實機。最終ZIP與保存重取必要全驗須實際完成後才交付；ZIP自身SHA於ZIP外回報。

# ZeroCase v5.10.12｜旅館圖片比例、正面視角與門牆接合
- 唯一母檔：ZeroCase_v5.10.11.zip，227382783 bytes，SHA256 d60e14b09f39782a064cdd259e64bbed352ed42c14b66c20b347818ac420c8b7。Parent 5.10.11 Build447；本版 PATCH 5.10.12 Build448，發布時間 2026-10-12T05:08:00+08:00。
- 文件圖片縮放0.32、垂直位移-0.24格；樓梯、窄櫃、寬櫃、架子及推車改用五張真透明正面PNG。原有32張旅館PNG及所有既有媒體保持原bytes。
- 門兩側加牆條，中間保留開門圖的開口；牆與窗依相鄰牆自動定向，tileRotations可逐格覆寫0/90/180/270，null使用自動。供電鐵門顯示原專用PNG，不再以牆蓋住；發現、上鎖、供電及通行條件保持。
- Region仍是地圖碰撞互動進度唯一owner；Terrain只處理繪製。物件ID、座標、占格、rotation、互動獎勵、普通門實際狀態與revision447保持。visualScale/visualOffsetX/visualOffsetY為可選外觀欄位；缺省依舊版比例。Save schema17、五槽、zcsave、公用API及戰鬥保持。
- 外部HTTP模式82模組／71CSS／5事件owner／57critical APIs保持；外部媒體315。獨立編輯器v1.11同步相同三層與32個素材鍵，五個鍵切換至新PNG；新增圖片縮放、位移及逐格牆窗方向，JSON完整保留設定，原v1.10與v1.9工具原bytes留存。
- 本次重新驗證母檔245必要檢查、334JS語法及2206檔SHA。新增必要回歸 node scripts/test-v5.10.12-hotel-geometry.js。既有供電門隱藏圖片測試依使用者新需求改為顯示門圖片與側牆；hidden/locked/key進度斷言保持。完整紅綠、逐檔白名單、資產稽核與驗證見 docs/hotel-geometry-v5.10.12/。
- Android實機、真實觸控、完整人工遊玩及實際瀏覽器畫面未測試。Node DOM測試與PNG/SVG檢查不代表實機驗收。發布必須完成必要回歸、獨立審查、SHA、正式packager、新ZIP解壓與保存重取驗證。

# ZeroCase v5.10.11｜旅館 PS1 場景資產與比例
- 唯一母檔 ZeroCase_v5.10.10.zip，177889511 bytes，SHA-256 4091b9c95599da4518130b9e39b8846cdcd8f2ebf67e65f878fc9cc0b5dbaff0。直接 Parent 5.10.10 Build446；本版 PATCH 5.10.11 Build447，發布時間 2026-10-12T03:59:37+08:00。
- 旅館一至三樓全部場景物件與六種地形改為同套 PS1 低多邊形、低解析貼圖及烘焙陰影資產；家具維持災難初期完整。新增32張外部PNG，既有素材原bytes全部保留。床直向1×2格、屍體與衣櫃／房務推車／淋浴盤1格、櫃台3×1、沙發2×1；座標、樓梯2×2及跨樓層入口保持。
- Region 是地圖／碰撞／互動及進度唯一owner；Terrain 僅消費既有資料呈現。正面家具使用來源資料 visualFacing，略過圖片倒轉，但占格依原 rotation 計算。SVG跨格裁切、等比例圖片，地形背景滿版。普通門依實際 walls 切換正面開關圖，供電門獨立資產，既有隱藏／發現／供電條件保持。
- 地圖 revision408→447 重新建立縮小後碰撞格，同時保留普通門狀態、玩家、敵人、地面火、調查、部分領取及電子門發現進度；只對<408資料套用原舊地圖遷移，避免重複重設。屍體原領取ID與手槍子彈獎勵不變。Save schema17／五槽／zcsave保持，沒有增加存檔欄位或公開API。
- 82 HTTP模組、71 CSS、5事件owner、57critical APIs與載入順序保持；310媒體。external-http單一根index入口，不建立第二份standalone實作。玩家、敵人、道具圖示、UI、戰鬥數值及音效保持。
- 本次母檔重新驗證244必要檢查、333JS語法與2158檔原bytes一致。新增永久必要回歸 node scripts/test-v5.10.11-hotel-ps1.js；既有旅館拾取／通路／入口／敵人不重疊回歸保持，朝向測試僅改讀本版正式配置文件。白名單、紅綠、差異及驗證見 docs/hotel-ps1-v5.10.11/。
- Android實機、真實觸控、完整人工遊玩與實際瀏覽器畫面未測試：環境無Android或可用Chromium。VM／PNG檢查不等於實機觀感。全部必要回歸、獨立審查、SHA、正式packager、最終ZIP新解壓及保存重取全驗必須實際通過才交付。

# ZeroCase v5.10.10｜格外敵人箭頭與攻擊輸入鎖
- 正式開發模式；唯一母檔 ZeroCase_v5.10.9.zip，177579339 bytes，SHA-256 b3d4d35ed3c15ee75588a5b2dfefec86e255ecbde7d141f2ff7bd5aae8ee5c8c。直接 Parent5.10.9 Build445；PATCH5.10.10 Build446，發布時間 2026-10-11T15:31:13+08:00。
- Terrain將紅色短箭頭改至grid呈現層，與玩家格四邊保留4px間隙（包含旋轉箭頭尺寸），不遮姓名／立繪。依實際格中心／寬高算準確角度，只指目前可見存活敵人；不畫長線，移動／死亡／揭露清除沿原render更新。
- Camera.apply不將手動拖曳的像素位置量化回格中心；PAN第一個有效pointermove即同步cameraManual與清除focus，避免尚未scroll事件就render的競態。非攻擊敵移動與整輪重繪保留手動視角；原attack framing與回玩家流程保持。
- Combat controller既有owner私有presentation tokens持有攻擊输入鎖，提供inputLocked／beginPresentation／endPresentation方法；不增加global。Cinematic實際prepareEnemyAttack前開始，至FX與浮字等待結束finally解除；玩家正式selectCombatTarget驗證後演出同樣finally解除。普通移動／装填／瞄準／預警不鎖，不以SW.busy替代攻擊判定，保留非攻擊敵輪plan。
- PAN立即取消目前指標捕捉／拖曳，阻pointer／wheel／click；解除需新手勢。既有modular-core唯一事件owner守門戰鬥／modal操作；戰鬥root inert與button.disabled呈現同步render，保留原disabled。重疊token各自釋放，換圖／離場清理旧token，例外／取消不留鎖。存檔不新增字段，schema17／五槽／zcsave與新舊資料相容保持。
- 82 HTTP模組／71 CSS／278媒體／5事件owner／57critical APIs與順序、原素材bytes保持；external-http單根入口，不建立standalone第二實作。沒有改AI／傷害／時序／Noise／Visibility規則／連續調查互動。
- 母檔243必要baseline與332JS語法、ZIP全2140檔逐bytes、Identity／版本／owner／HTTP實際通過。新永久必要回歸 node scripts/test-v5.10.10-camera-input.js；唯一舊測試調整為格外overlay root子層數，其他鏡頭／visibility／音效斷言保持。白名單及紅綠／完整回歸／差異見docs/camera-input-v5.10.10/。
- 必須完整回歸、白名單、SHA／自校驗、Identity／owner／HTTP、正式packager、最終ZIP新解壓及保存後重取全驗通過才交付。未測試：Android實機／真實觸控／喇叭聲畫及完整人工遊玩，環境無實機與可操作目標瀏覽器；VM／DOM不等於實機。
發布前实际通過244必要項／333JS語法及17直接功能組，0失敗／0略過。既有Combat controller以presentationScope(actor)私有WeakMap持有每次行動cleanup，prepare才取得token，原AI函式簽名與呼叫保持；紅測試在唯一母檔17組實際失敗後轉綠。

# ZeroCase v5.10.9｜喪屍腳步與敵人方向提醒
- 本次唯一正式母檔 ZeroCase_v5.10.8.zip，177226845 bytes，SHA-256 a12add8e84536ca5df2aba31d468d165bb784f2fb604a0fce380631f2df917be，持久 ID libfile_0b009fb61f40819183e46255239b166e。直接 Parent 5.10.8 Build444；PATCH 5.10.9 Build445，發布時間 2026-10-11T14:52:44+08:00。
- 使用者核准「接近原音第二版」原 bytes 為喪屍腳步；Enemy Registry isInfected 是陣營判定唯一來源，包含 infected／feral／experiment／harvester／incubator 及未來 zombie 陣營。原玩家與人類腳步保留。Runtime 傳 actor 至既有 Local SFX 的 Combat Audio Cues.step，循原 Noise owner 聽覺／可見音量門檻，總音量／靜音與換圖離場取消有效。
- Terrain renderer 在玩家格內顯示紅色短箭頭，依實際格中心與格寬高算方向，不畫連線；只消費正式 Visibility.isCurrentlyVisible 與活敵人即時位置，不從探索記憶或聽覺 marker 推導敵人。每次 render 重新建立，移動／死亡／揭露清除／換圖／離場同步，DOM 暫態不写 save。
- Cinematic 移除可見敵人行動前強制取景；手動觀察鏡頭不在無攻擊敵方回合的每敵人尾或回合尾被拉回。真正攻擊揭露／取景／等待及開場、玩家移動鏡頭沿原流程保留。
- 新直接回歸 scripts/test-v5.10.9-enemy-cues.js：15 組；先在本次唯讀母檔實際驗證，13 組失敗、2 組通過；實作後 15 組通過。基準 240 條必要 Node 命令＋2 SHA、331 JS 語法全部通過；同時執行發布版本／owner／HTTP／ZIP檢查。
- 不增加模組、事件 owner、global public API 或存檔欄位；既有 Terrain API 及 Combat Audio Cues 擴充方法，82 HTTP 模組／71 CSS／5 事件 owner／57 critical APIs、載入順序不變，278 媒體，Save schema17／五槽／zcsave 相容。連續調查互動與玩家聽覺 10 格、槍聲 20–30 格均保留。
- 63 既有修改白名單、24 新增檔；四份前版 root metadata 原 bytes 歸檔到 history；其餘既有正式內容完整保留，不新增 standalone 第二實作。稽核證據見 docs/enemy-cues-v5.10.9/。
- Android 實機、真實手機觸控／聲畫／完整人工遊玩未測試：此環境沒有實體 Android 或目標 Chromium。音效相似度與第三方權利不屬自動功能測試的法律判定。全部必要發布驗證、最終 ZIP fresh extract、保存後重取驗證實際完成後才正式交付。
發布前本輪實際通過241條必要Node命令＋2項SHA（243項）、332JS語法及15直接功能組；0失敗／0略過。兩份歷史鏡頭測試在事前白名單內同步本次合法預警／可見行動行為變更，攻擊演出斷言保持。差異逐檔／48純版本byte替換／原素材與CSS保留／四份metadata原bytes歸檔見同版docs。最終ZIP新解壓與保存後重取必要驗證由正式packager及交付檢查執行，成功後才正式交付。


# ZeroCase v5.10.8｜連續調查與互動
- 唯一母檔ZeroCase_v5.10.7.zip；176926259 bytes；SHA-256 177d4b5c22ded428cbbf90c68a9b593a6a280dbaa1fe9c1007ce83aed30660f5。直接Parent5.10.7 Build443；本版PATCH5.10.8 Build444，發布時間2026-10-11T13:15:04+08:00。
- 原Runtime的調查／互動選取模式在調查結果收起、開關門、地面拾取、警報與未解鎖點處理後保持，可直接點另一目標。同格多目標選單只清除本次choices，不重開行動選單。九宮格、目標合法性、AP、獎勵／容量／investigationClaims、調查音效保持。
- clearCombatMenus預設清除模式；只有executeSpatialTarget可連續的原目標明確保留。取消、開啟其他command menu、原操作路由、移動／回合／背包／裝備／技能沿原清理入口；scene顯示／隱藏清理，導航與撤離開始前結束模式，不重複啟動轉場。沒有新增事件owner、module或public API；Region繼續持有調查結果、拾取、房門、切圖，Terrain消費原spatialMode／spatialSlotHasTarget。
- SW為既有暫態狀態，不增加存檔欄位；Save schema17／五槽／zcsave與原新舊／缺欄位／異常／載入同步保持。喪屍腳步只討論，素材與聲音、玩家聽覺10格／槍聲20至30格、AI、戰鬥、鏡頭與地圖數值全部不變。
- 82HTTP模組／71CSS／277媒體／5事件owner／57critical APIs與順序保持；external-http單一根index，不新增standalone。完整保留舊檔／素材，四份上一版metadata原bytes依規則歸檔。
- 本輪重新验证母檔244必要及發布驗證、330JS語法、完整SHA及清單自身／Identity／版本／Parent／ZIP UTF-8與CRC通過，2103檔與唯一母檔逐檔一致。白名單／前置SHA／基準／紅綠／差異／回歸證據見docs/continuous-actions-v5.10.8/。
- 新永久必要回歸node scripts/test-v5.10.8-continuous-actions.js：19組直接測試，13組先在唯讀母檔實際失敗，6組保護原正確邊界；修正後19組通過，包含真實Region領取事件、容量不足重試、claims不重複發放及收起後下一調查。
- Android實機、真實觸控／聲畫／人工完整遊玩未測試：本環境沒有實體Android或目標Chromium，VM／HTTP不替代實機。全部必要回歸／白名單／SHA／Identity、正式packager、最終ZIP新解壓與保存後重取全驗須實際通過才交付。

# ZeroCase v5.10.7｜玩家聽覺距離與迷霧格內標記
- 唯一母檔 ZeroCase_v5.10.6.zip；176601063 bytes；SHA-256 0344b4ae569b888f7807ba23487fe97112e87db2edee07bbe278d9b2fd920e51。直接 Parent5.10.6 Build442；本版PATCH5.10.7 Build443，發布時間 2026-10-11T05:06:47+08:00。
- 本輪使用者明確指定「只改玩家聽到的腳步距離」「只改玩家聽得範圍」：玩家腳步10格，手槍／MP5 20格，Model500／兩種霰彈25格，FAL28格，Model70 30格。Weapon Registry的playerHearingRange僅供玩家；原combat.noise、Noise strengths、敵人聽覺倍率／記憶／AI及牆格衰減2全部保持。裝填／點火／落地／搏鬥／警報不變。
- Noise原owner持有暫態聲源標記與renderMarkers／playerWeaponNoise API；Terrain在原render12與Visibility snapshot後消費標記，於cell直接子層z-index9中央顯示白色？／紅色！，不攔截操作、不揭露格子、不跟鏡頭。移除腳步與槍聲聽覺文字，其他聲音與正常攻擊紀錄保持。
- 同敵人同輪腳步只留下最新聽到的格子、槍聲優先；敵人發聲輪與緊接玩家操作輪可見，下一敵輪消失且不刷新，隔一輪再聽到才刷新。看見／揭露永久移除當次提示，隱藏後不復活；保留v5.10.6正式攻擊提前揭露。標記／冷卻使用Noise私有WeakMap，不寫S／SW／map／enemy，換圖、退出、讀檔清除；Save schema17／五槽／zcsave相容。
- 82HTTP模組／71CSS／277媒體／5事件owner／57critical APIs及載入順序不變；external-http單一根入口，不新增standalone。完整保留原資產與正常功能，四份前版metadata原bytes依規則歸檔。
- 母檔238必要命令、完整SHA／自身、Identity／版本／ZIP、329JS語法與ZIP逐檔一致性實際通過。白名單、前置SHA、紅綠、差異、完整回歸見docs/hearing-markers-v5.10.7/。新增永久必要回歸node scripts/test-v5.10.7-hearing-markers.js；舊v5.10.5只同步被本需求取代的玩家腳步／文字斷言，AI原槍聲強度與其餘回歸保持。
- Android實機、真實觸控、喇叭音量平衡與完整人工遊玩未測試；本環境無Android裝置，VM／DOM不替代實機。正式packager／最終ZIP新解壓／保存後重取全驗必須通過才交付。

# ZeroCase v5.10.6｜提前揭露與攻擊鏡頭、動作音效及圖像朝向
- 唯一母檔 ZeroCase_v5.10.5.zip；175167161 bytes；SHA-256 417e8170ab2f00f76db403598695567fa140e47ee52a406e1c9a318c8d32ddf3。直接 Parent 5.10.5 Build441，本版 PATCH 5.10.6 Build442，發布時間 2026-10-11T00:55:35+08:00。
- 正式攻擊確定後：Visibility 揭露來源格 → render → Camera 來源取景 → 等待320ms → 近距離雙方同框／受擊取景 → 出手。遠距離先看來源出手、命中前回玩家；不論命中與否保留來源揭露至下一玩家回合結束，沿原清除入口。不擴張周圍視野、不追蹤隱藏移動。瞄準／預警／裝填／通報不揭露；關門取消投擲不揭露。
- 換圖／結束戰鬥／死亡在等待期間取消尚未出手；槍械動畫後驗證原場景才結算傷害與第二發，避免傷害新場景。已投出腐殖／燃燒瓶沿原釋放副本與落地流程，不因施放者後來死亡取消。
- 側向喪屍及劫匪移動即轉向、攻擊依實際目標；上下移動保持最後左右方向。依男女感染者等原圖方向選鏡像；梟首及玩家正面圖不翻；只翻圖片，不翻姓名血條。朝向欄位非 enumerable，JSON 存檔不新增朝向。
- 槍火與彈道一律格中心。原雙發／FAL輕微散射、MP5／霰彈散射、命中／傷害／消耗保持。
- Noise 新 canPlayAction／actionVolume 只控制演出；可見動作直接播放並有相對音量30%下限，自身正常播；不可見仍沿物理聲源距離／牆格衰減。靜音／總音量保持，AI 感知與原噪音發送不變。
- Boss 新生成戰鬥地圖開場6秒音效，忽略距離、同地圖僅一次；render及讀檔不重新播。梟首真正通報至少一名隊友才播1.5秒新核准radio，同回合一次，不揭露。音效非阻塞且離場取消；原音檔 bytes 完整保留，僅新增兩段核准素材。
- Owner／public API 保持原模組；新增 local-sfx-registry.js 提供 ZERO_CASE_COMBAT_AUDIO_CUES，critical APIs57／event owners5／HTTP模組82／CSS71／媒體277。external-http 不新增第二份單檔版；Save schema17／五槽／zcsave相容。
- 本輪母檔237必要命令／328非history JS語法／完整SHA及清單自身／Identity／版本／owner／HTTP baseline實際通過。規格、白名單、紅綠、差異及回歸證據見 docs/attack-presentation-v5.10.6/；新增永久必要命令 node scripts/test-v5.10.6-attack-presentation.js。正式packager、最終ZIP新位置解壓、保存後重取新位置全驗通過才交付。
- 未測試：Android／手機真實觸控、真實瀏覽器喇叭與自動播放政策、人耳音量平衡；本環境沒有Android實機及可操作的目標瀏覽器。程式VM／假時鐘／Audio介面回歸不等於實機測試。

# ZeroCase v5.10.5｜共用聽覺、陣營調查與射擊呈現
- 唯一母檔 ZeroCase_v5.10.4.zip，174864941 位元組，SHA-256 f90d2e5d6507ea3505568a5c0e7698a30196fc9f685c854f61433e9d0c89e03a。母檔／直接 Parent 5.10.4 Build440；本版 PATCH 5.10.5 Build441，發布時間 2026-10-10T23:16:32+08:00。
- 無障礙一般聽者最遠格距：腳步／搏鬥7、裝填／點火3、落地9、手槍12、MP5 14、步槍／大口徑左輪／霰彈16、警報30。Noise owner保持，武器noise由Weapon Registry持有；曼哈頓、牆格衰減2、敵人既有聽覺倍率保持。強度為最遠距離+1，沿原嚴格大於0判定。
- 共用聲源、八方位及1～3近處／4～7不遠處／8以上遠處；不可見聲源不透露名稱與精確格，不跟鏡頭。每回合相同方向／類型合併。自身聲源略過；有效目擊／當輪radio不被普通聲音覆蓋，失去目擊的新聲源取代舊位置，音量不影響AI。
- 警報只一次發聲，原一次性4～7增援及生成規則保持；新生成感染者不論距離都取得固定警報位置，不持續刷新。抵達才搜索，途中不過期。移除memoryTurns；喪屍陣營2回合半徑4、劫匪3回合半徑6。半徑用曼哈頓；完整戰鬥回合倒數。不可達聲源查靜態可達最近格，暫時單位擋路不視為永久不可達。
- 所有槍手先裝填再考慮移動；有目擊／LOS／有效射程優先射擊，側翼不搶走合法射擊。老獵人保留先瞄準再射擊；數值／命中／彈藥消耗與行動次數不變。
- Runtime唯一新增ZERO_CASE_SHOOTING_VISUALS provider供Terrain／備援renderer／Model500／Model70消費。逐圖原朝向與槍口錨點、攻擊左右鏡像、原圖尺寸／object-fit／目前DOM幾何；只翻圖片，姓名血條狀態不翻。目標同列軸向無左右差保持最後方向。雙發／FAL輕微格內散射，MP5與霰彈保留既有散射，槍口與彈道原點一致。不改資產bytes或傷害判定。
- Save schema17／五槽／zcsave保持；朝向為暫態，不新增存檔欄位；新舊／缺欄位／異常資料依必要回歸。82HTTP模組／71CSS／275媒體、原事件owner5保持。歷史四份根metadata原bytes歸檔，既有實質刪除零。
- 本輪236必要命令、327JS語法、SHA全表／自身、ZIP／Identity／版本母檔baseline實際通過且與ZIP逐檔相同。白名單、紅燈與驗證見docs/hearing-ai-v5.10.5/。永久必要回歸：node scripts/test-v5.10.5-hearing-ai-visuals.js。
- Android實機、人工觸控／拖曳／實際音效與動畫／完整人工遊玩未測試；沒有實體Android或可用Chromium。VM／DOM不替代實機觀感。最終ZIP新解壓与保存後重新取得完整重驗必須通過才交付。

# ZeroCase v5.10.4｜燃燒瓶離手呼嘯同步與紅色火焰預警
- 唯一母檔ZeroCase_v5.10.3.zip，174651110 bytes，SHA-256 a4eb8c49747160454511f6c6eadd145ae1f3c4dd001d16d3eb71f10fc9247eb8；母檔v5.10.3 Build439 Parent5.10.2 Build438。正式PATCH v5.10.4 Build440，直接Parent5.10.3 Build439；發布時間2026-10-10T21:41:28+08:00。
- 使用者535647.mp4音軌與正式throw WAV相關係數0.994，音檔於錄影1.813秒起播。呼嘯素材於音檔1.1秒加入但本身含約0.3秒低振幅前導，1.4秒RMS約0.159／1.45秒約0.407，而1.1秒僅約0.055。原1100ms已離手導致主要呼嘯出現在半空；本版只將起播後離手時間對齊1400ms，點火／漸入／全部音檔原PCM保持。
- game-runtime.js沿唯一playMolotovFx／renderGroundFire owner修改。燃燒瓶預警沿用terrain-assets.js既有artilleryWarning／artilleryCenter红色底、邊框與脈動，中央使用紅色inline SVG火焰，無可見文字；SVG沒有背景圖層。可及性aria-label保留。既有孵化者☣與地面火焰圖片不變；沒有新增外部素材、模組、事件owner或public API。
- 原落地index2啟播並等待、index3一次傷害、25飛行幀／8落地幀、鏡頭／迷霧／裁切／取消／播放拒絕與逾時／音量0保持。AI、射程／牆壁、武器／AP／HP、15地火不疊加、單格→十字→消失、Save schema17保持；82HTTP模組／71CSS／275媒體／5事件owner／55critical API保持。全部既有資產與前版四份根metadata原bytes保留，metadata依規則歸檔。
- 唯一ZIP全新隔離解壓的565項必要baseline全部實際通過，2027檔／326JS且測試後與ZIP逐檔相同。直接6項測試在未修改母檔抓到1100ms早離手、冷啟播時序與舊橙色文字警戒三項失敗，修正後6項通過。原兩份時序回歸只同步合法新離手1400ms斷言，其他斷言保持。
- 白名單／前置SHA／規格／紅燈／驗證與審查見docs/molotov-cue-v5.10.4/。新永久必要命令node scripts/test-v5.10.4-molotov-cue.js；正式packager、最終ZIP新解壓與保存後重新取得ZIP完整重驗均必須通過才交付，ZIP自身SHA於外部回報。
- Android實機、人工作業觸控／拖曳／長按、實際音效／動畫與完整人工遊玩未測試；沒有實體Android或可用Chromium。錄影／PCM與VM不等於修正後實機，瀏覽器或音訊裝置的輸出延遲仍須實機確認。

# ZeroCase v5.10.3｜燃燒瓶碰地聲畫同步
- 唯一母檔ZeroCase_v5.10.2.zip，173622772 bytes，SHA-256 43331225a76ec3d6b4e26c385e361ffc5429dc8db370b6314461617d772cef8f；母檔v5.10.2 Build438 Parent5.10.1 Build437。正式PATCH v5.10.3 Build439，直接Parent5.10.2 Build438；發布時間2026-10-10T19:36:09+08:00。
- 使用者533502.mp4實機錄影顯示落地聲晚於圖片。圖片index2已首次碰地，原index3才啟動impact，且原音檔前0.68秒為低振幅前導。新impact-v5.10.3.wav只移除前0.68秒PCM，不改音高／音量／碎裂及燃燒尾音；全部舊音檔與確認混音保留原bytes及授權。
- game-runtime原playMolotovSound／playMolotovFx唯一provider：index2先啟動impact，實際play開始後才呈現第一次碰地；播放拒絕／1200ms逾時仍完成八幀並安全結算；等待期間換圖／退出／玩家死亡取消，施放者死亡不取消。原index3一次傷害與地火提交保持，1100ms點火空檔與投擲、25飛行幀／八落地幀、旋轉／逐幀迷霧／鏡頭／裁切不變。避免將音效檔案起點誤認真正碎裂起音。
- AI情報、射程／LOS／投擲牆壁判定、敵人／武器／AP／傷勢／存檔／地火單格→十字→消失及15不疊加傷害全部保持。Save schema17不新增持久欄位；HTTP單一入口、82模組／71CSS／5事件owner／55critical API保持，媒體275。前版四份根metadata原bytes歸檔，無實質內容刪除，既有資產全部原bytes保留。
- 本輪修改前完整563項baseline通過，2013檔／325JS。直接7項回歸先在唯一母檔重現碎裂不同步／冷載入先碎裂／等待取消問題，修正後7項通過；PCM起音切點經實測確定0.68秒，不降低門檻。原v5.10.2回歸只更新目前impact路徑與現行版本，原確認版精確分割、數值、save與其餘斷言保留。
- 白名單／前置SHA／規格／紅燈／驗證／審查見docs/molotov-sync-v5.10.3/；新永久必要命令node scripts/test-v5.10.3-molotov-sync.js。必要回歸、SHA／自身、owner／同步、Identity／版本、正式packager、最終ZIP新位置解壓與保存後重新取得ZIP完整重驗都必須實際通過才交付；ZIP本身SHA於外部回報。
- 修正後Android實機、人工觸控／拖曳／長按、實際聲畫與完整遊玩未測試，沒有實體裝置與可用Chromium；使用者原版錄影與PCM／VM結果不代替修正後實機驗收。

# ZeroCase v5.10.2｜縱火客情報投擲與正式音效
- 本輪唯一母檔ZeroCase_v5.10.1.zip，165043208位元組，SHA-256 66aacae0cd542bbd8be9d8f22f662f80d551b19f5101f165a17d31f97a506e42。母檔v5.10.1／Build437／Parent5.10.0 Build436；本輪PATCH v5.10.2／Build438／Parent5.10.1 Build437，發布時間2026-10-10T18:54:29+08:00。
- 已預警格固定，下一次行動投擲，玩家能躲避；新的警戒只使用當下自身目擊或本輪／上一輪隊友目擊通報，舊目擊／缺時間舊通報／噪音仍供原搜索，不再重複投空格。收到資訊保持原通報格，不追蹤隱藏玩家即時位置；所有其他敵人情報與戰術保持。
- Terrain同一ZERO_CASE_TERRAIN物件新增canThrow方法，沿正式walls／buildings／barriers／vehicles／baseTiles資料做格中心完整穿越與斜角阻隔。低障礙／掩體可越，牆／建築／室內關門與窗戶不可越，高地不繞過結構；待投後門關閉取消未投出瓶子。Cinematic消費此方法，沒有第二套地圖狀態或全域射線owner，原槍械lineClear／canShoot不變。
- 縱火客文字精簡「縱火客瞄準了你的位置。」；移除碎瓶燃起火焰敘述；實際傷害／死亡仍保留。其他敵人正常紀錄不變。
- 使用者提供並確認三份原始WAV，原bytes與確認8秒混音完整留存。正式throw為前2.25秒、impact為後5.75秒，拼回確認版完全一致。打火後0.2秒空檔、0.6秒火聲漸入、1.1秒投出掠空與火聲漸小，2.25秒碎裂爆燃並接燃燒尾音。Runtime原playMolotovSound唯一provider改外部Audio；點燃等待1100ms與有限飛行配合碎裂，第4落地幀只一次提交傷害＋impact。預警不播；受原靜音／音量控制，0不播；音訊啟動最多1200ms，失敗不阻塞傷害；退出／換圖／玩家死亡取消尾音。已投出不因施放者死亡取消。原PNG八幀、旋轉、逐格迷霧、viewport裁切／Camera owner保持。
- 燃燒單格→十字→消失、直接落地15～25、多瓶直接傷害各算、地火踏入／輪傷15不疊加、友傷、清場與Region剩餘輪對齊全部保持。孵化者、其他敵人／武器／角色／AP／傷勢／裝備／醫療與全部舊資產不變。
- Save schema17／五槽／zcsave不變，沒有新持久欄位。舊檔缺目擊時間不授予新投擲，但仍能搜索；固定待投格、火焰、HP／彈藥／一次增援原保存流程保持。完整新／舊／缺欄位／損毀與載入同步沿必要回歸。
- 修改前561項實際baseline通過，1992檔／324JS／82HTTP模組／71CSS／272媒體。原事件owner5／critical API55保持，媒體新增兩WAV至274；無新增模組，external-http單一根入口，不建立standalone／content://版。現行版本／cache同步，歷史文字與資產版名保持。前版四份根metadata原bytes歸檔，無實質內容刪除。
- 白名單、前置SHA、規格、紅燈、聲音授權與驗證見docs/arsonist-v5.10.2/。永久新增必要命令node scripts/test-v5.10.2-arsonist.js；前版劫匪回歸只補新鮮radio測試資料的當輪時間，原跨障礙／固定落點／傷害斷言保持，其他舊正確測試僅同步目前版本。完整必要回歸／SHA自身／Identity／owner／版本／差異／正式packager／最終ZIP新解壓／保存後重取完整驗證實際通過才能交付；ZIP本身SHA在外部回報。
- Android實機、手機觸控／長按／拖放／地圖拖曳、瀏覽器實際聲畫與人工完整遊玩未測試：無實體裝置或可用Chromium。使用者已確認試聽混音，VM／DOM／音檔解碼／bytes驗證不替代遊戲實機驗收。

# ZeroCase v5.10.1｜延遲投擲、繪製動畫與十字地火
- 唯一正式母檔：ZeroCase_v5.10.0.zip，156115797位元組，SHA-256 d66816077b9f20a3f561d5e092df50e784641d133e452d9b667408329bcd6b99；本輪重新取得並驗證Version5.10.0／Build436／Parent5.9.14 Build435。正式Version5.10.1／Build437／Parent5.10.0 Build436，發布時間2026-10-10T16:46:27+08:00。修正現有投擲與地火行為，依正式SemVer採PATCH。
- 本輪使用者定案優先於下方歷史單格兩輪各10／預警即投擲條款：縱火客與孵化者預警只顯示固定警戒，下一次行動才投擲＋落地。預警者先死取消；投出後獨立完成，不因施放者死亡取消。換圖、退出或玩家死亡禁止在新場景提交傷害。孵化者原十字、10～20傷害、污染與35%軀幹傷、完整PNG／音效資產保持。
- 燃燒瓶落地15～25單格傷害，落地當輪只留下單格火焰、不另追加輪傷；下一完整輪擴展中心與上下左右十字、結算一次15，十字維持一輪，下次完整輪一起熄滅且不多扣一次。每次踏入任何燃燒格15，包括火格移到另一火格與反覆進出；停留完整輪再15，玩家及所有敵人友傷沿相同入口。不同中心火格聯集，每輪／每次踏入只15；多瓶單格直接落地各自計算。同中心只刷新期限，已擴散不縮回單格。沒有倒數UI或新增身體燃燒狀態。
- Registry原唯一能力／數值來源；Runtime新增groundFireSlots與applyGroundFireEntry方法供原Terrain方向移動、Runtime點格／備援移動及原Cinematic敵方移動提交後共用；Status原完整輪結算入口保持。死亡仍沿原markEnemyDefeated、HP回饋與掉落，不建立第二套事件、AI、醫療或AP owner。
- 原錯誤橫幅原因為Health固定九型檢查，而正式Registry已十一型。改驗證現行版本／owner、definitions/get/profile/create公共契約與生成池引用，不隱藏閘門。原健康測試改載入真實Registry，避免九型替身掩蓋新敵人整合錯誤。
- 三張繪製PNG：flight／impact／fire，每張4欄2列八幀，真實RGBA Alpha0背景，正式與原稿原bytes相同。只畫投擲物、碎裂落地與原地燃燒，不新增角色圖片。瓶口向右的原圖依實際飛行切線旋轉，從來源格朝固定落點拋物線飛行；落地第4幀碎裂時一次提交，原音量控制／有限合成音保持。冷載入最多1200ms，失敗仍有限收尾。Camera消費原focusSlot／focusArtillery，每幀重取格位與viewport，不新增owner、解除迷霧或改玩家視野。新資產必須真透明；原素材全部保留，本輪不清理舊不透明素材。
- Save schema17／五槽／zcsave保持；groundFires新增可選stage，舊缺欄位依剩餘輪數遷移single／cross，非法階段拒絕；Region原快照複製與重建保留stage、剩餘輪數，原離圖暫停與對齊輪數規則保持。其他角色、武器、AP、敵人、增援與聲畫不變。
- 本輪修改前全新母檔1970檔／1968完整SHA及自身、232必要Node＋323JS語法＋2SHA＋2ZIP，共559項實際通過。白名單、前置SHA、定案、紅燈與實測見docs/molotov-v5.10.1/；只合法更新本輪取代的10傷／單格兩輪／CSS碎片及預警即投擲斷言，不改其他正確測試。新增永久必要命令node scripts/test-v5.10.1-molotov.js，內含Python完整解碼／透明／八幀／manifest測試。
- 82HTTP模組／71CSS、同步順序、5事件owner／55critical API保持；媒體269→272。external-http唯一根index，不建立standalone／content://第二入口。前版四份根metadata原bytes歸檔，既有實質刪除零。完整回歸、差異、SHA自身、Identity、正式packager、最終ZIP全新解壓與保存後重取全驗必須實際完成才能交付；ZIP自身SHA／大小於ZIP外回報。
- Android實機、人工觸控／長按／拖放／地圖拖曳、真實瀏覽器聲畫與完整人工遊玩：未測試，無實體裝置與Chromium／Playwright可執行環境。自動Node VM／DOM與PNG像素檢查不冒充實機，最終視聽觀感仍待實機驗收。
- 本輪獨立審查重現兩項問題並修正：Region安全屋退出重返時，火焰bornRound／lastTickRound對齊新回合且保持剩餘stage／turns；燃燒瓶飛行依實際所在格逐幀驗證可見性，落地也重新確認迷霧，不以可見目標暴露隱藏來源。兩項新增回歸均先失敗、修正後通過。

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

# ZeroCase v5.9.14｜平滑回合銜接
- 唯一正式母檔：最後正式交付完整ZeroCase_v5.9.13.zip，146496405位元組，SHA-256 f22eace031cd3158a49382e2a2c7b643f64b5fd7468513b8912764d34619e9c0。母檔Version5.9.13／Build434／Parent5.9.12 Build433。正式Version5.9.14／Build435／Parent5.9.13 Build434；發布時間2026-10-10T11:21:39+08:00（台灣時間）。
- 使用者明確要求只移除回合切換等待；每輪全部敵人行動、流血、污染、藥效、震盪及技能冷卻照原規則完整結算。玩家消耗完整AP後自動接續，不改AP／體力／武器／敵人數值，不讓操作速度跳過敵方攻擊。
- Cinematic唯一正式AI移除敵我切換的1500ms banner、起始420ms、逐敵520ms與額外能力間260ms空等。實際AI動作、圖片動畫、投射物、腐植觸地、浮字700ms、死亡提交及鏡頭owner保留；開場遭遇演出保留。Runtime fallback移除同樣切換提示，以原浮字settle入口收尾，回合數每完整輪加一。
- 原Combat Controller物件新增canPlan／planAction／planTarget／planMove／cancelPlan／plannedLabel方法；以closure保存最多一個操作意圖，不寫S或存檔、不新增事件或全域owner。敵輪忙碌時原Modular Core單一click路由可開選單、準備射擊／近戰目標、移動或其他既有指令；新選擇取代尚未執行的指令。
- controller只在原enemyTurn provider完整結束、Status.processEndOfRound、PlayerActions.beginPlayerTurn（污染與震盪）、Skills.beginPlayerTurn完成後送出準備的指令。所有實際行動仍走既有公開入口，重驗射程／LOS／瞄準／彈藥／傷勢／AP；不提前補AP，不新增第二套傷害、移動或結算流程。
- 目標保存原敵人物件，執行時重查存活索引，避免死亡後索引漂移改打其他敵人。目標死亡、換圖、退出或玩家死亡丟棄，無效操作不消耗資源；指令不堆積多輪。未完成選目標時接續原選擇模式。棋盤提示顯示可準備下一步／準備動作，保留回合及AP真值。
- 清場原自動回合維持；純UI與免費位移不多算時間。既有瞄準持續、裝填／醫療、反制、額外AI能力、存檔schema17、五槽／zcsave及載入同步保持。82HTTP模組／71CSS／266媒體、5事件owner／55critical API與載入順序不變；external-http根index單一入口，不新增standalone或content://版。所有原素材原bytes保留。
- 本輪修改前1935檔／321JS，1933完整SHA與清單自身、230必要Node命令／321語法／最終ZIP結構與版本鏈共555項實際重新通過。修改前完整快照、白名單及SHA見docs/smooth-turns-v5.9.14/；24直接測試：23項中18項先在唯讀母檔失敗，5項保護既有行為；審查第24項先重現fallback未等待非同步敵方動作，再修正為await後結算。本版24項通過。測試fixture修正async擷取與腦震盪正式上限後重跑，未將fixture錯誤算作產品缺漏。
- 永久新增必要命令node scripts/test-v5.9.14-smooth-turns.js。64既有／17新增預期白名單，前版四份根metadata原bytes歸檔、零實質刪除；v5.8.13只將520ms空等觀測改到下一隱藏敵人真正起始，原鏡頭保護斷言保持；其餘既有正確測試不改斷言，僅必要現行版本同步，資產歷史版本字串保持。全必要回歸、SHA／自身、Identity、owner／HTTP與正式packager、最終ZIP新解壓及保存後重取全驗通過才交付。
- Android實機、手機觸控／長按／拖放／地圖拖曳、人工聲畫與完整人工遊玩：未測試；環境無實體裝置與可用Chromium。VM自動測試不替代實機；本版是連續準備操作及有序結算，最多一個待執行指令，實際動畫仍完整播放，不是即時戰鬥。

# ZeroCase v5.9.13｜狙擊槍完整開槍動畫
- 本次唯一正式母檔：最後正式交付完整 ZeroCase_v5.9.12.zip，143581176 位元組，SHA-256 5dc976dcf1571304b01c53d22a1e3b63d0a6759be8bc1f089bf6ddf1db201201。母檔 Version5.9.12／Build433／Parent5.9.11 Build432。正式 Version5.9.13／Build434／Parent5.9.12 Build433；發布時間 2026-10-10T10:28:14+08:00（台灣時間）。
- 使用者授權實作前輪預覽的玩家 Model70 完整開槍動畫。model70-effects.js 保持唯一特效owner；保留 playModel70ShotFx／playModel70ImpactFx 與既有 ZERO_CASE_MODEL70_EFFECTS 物件，物件新增prepare／miss／recover／settle方法，不建立新全域事件或第二套射擊／音效／鏡頭owner。
- 新增原始預覽與正式透明PNG圖集各一份，原始bytes保存。正式圖集6×6共36幀，順序為槍口焰、單發彈道、命中血霧、落空碎屑、彈殼與殘煙；畫布與各格邊界透明、PNG完整解碼和無綠色偽影納入直接測試。前輪預覽大片底霧不作runtime來源；本輪經圖片生成工具縮小各影格、修正透明與分隔，未以程式改色或刪幀。
- 每次requestAnimationFrame讀真實格位與gridViewport；固定槍口和彈道共用格中心，單發飛行依來源→目標方向旋轉。目標血霧／碎屑固定在實際目標格並裁切；飛行只限viewport。使用格0亦有效，無nth-child或15×15硬編碼。原距離時長owner保持、短距離特效最低120ms沿原Model70下限，殘煙640ms內完成。
- 角色圖片只以Web Animations暫態translate／rotate呈現後座與拉栓，不改原transform、格位、HP或存檔。退殼有六幀，於拉栓演出開始後120ms出現；原槍聲→原拉栓聲→拉栓播畢後原彈殼聲bytes與順序保持，不新增音效。填彈、老獵人及其他槍械聲畫不變。
- cinematic先完成有限1200ms圖片準備，再走原耗彈／Noise／槍聲／飛行；實際命中播放血霧，落空只播碎屑，不由VFX擲骰或改傷害。170ms後拉栓退殼，既有700ms浮字等待之外還確認特效清理才切階段。圖片載入錯誤、動畫例外、地圖切換與退出有限收尾，不因特效例外取消已發射傷害或留下圖層。
- fallback同步改為await同一特效owner，busy鎖避免連點；彈道後才提交原傷害，退殼與浮字完成後沿原pending死亡／commit owner提交一次音效、計數與掉落，然後扣原AP。交還控制前解除本次busy，不清除後續敵回合新busy；取消時不在新地圖結算舊目標。沒有新傷害、AP、死亡或彈藥實作。
- 正式玩法資料保持：Model70傷害150～250、玩家射程8／敵方7、5發內彈倉、強制瞄準、逐發裝填、破甲、命中曲線、+5百分點與噪音9；老獵人紅色瞄準、其他槍械、地圖與全部既有資產原bytes保留。Save schema17與新／舊／缺欄位／異常資料、五槽／zcsave／載入同步沿全部必要回歸，不增加持久欄位。
- 82個HTTP模組、71CSS、5事件owner／55critical API與原載入順序保持；外部媒體264→266，新PNG納入external-assets及SHA。external-http只有根index.html，不建立standalone／content://第二入口。現行版本來源與cache token同步，歷史文字與素材版號保持。
- 本輪修改前1920檔／320JS，1918完整SHA與自身、229必要Node命令＋320JS語法、ZIP編碼／CRC、Release Identity／父鏈、owner與HTTP重新實際通過。修改前完整SHA快照、60既有／19新增白名單與失敗回歸見docs/model70-v5.9.13/；本輪14組直接測試：13組先在實際母檔特效／射擊源失敗；審查另加1組先重現換圖取消釋放新busy的缺漏，再驗證本版。舊v5.3.356只合法更新被PNG取代的CSS線條斷言，其餘數值／音效斷言不變。
- 永久必要新命令：node scripts/test-v5.9.13-model70-animation.js。全部接手回歸、差異稽核、SHA／自身、版本／身份、owner／HTTP與正式packager必須通過，再對最終ZIP新解壓及保存後重取全驗，才可交付。前版四份根metadata依正式規則原bytes歸檔，零實質刪除；ZIP自身SHA／大小於ZIP外回報。
- Android實機、人工手機版面／觸控／長按／拖放／地圖拖曳、實際聲畫及完整人工遊玩：未測試，環境無實體裝置且Playwright沒有Chromium可執行檔。VM／PNG像素／HTTP測試不替代實機。聲音沿原callback，未新增拉栓音與動畫的逐樣本同步；最終觀感仍須實機驗收。

# ZeroCase v5.9.12｜準鏡尺寸、單次死亡與清場裝填
- 唯一正式母檔：本輪重新取得最後正式完整 ZeroCase_v5.9.11.zip，143314801 位元組，SHA-256 f77ac9c47b43688c249a25f97d1157349d619c50a1024fa69663bdc19d6ad43f；Version 5.9.11／Build 432／Parent 5.9.10 Build 431。正式 Version 5.9.12／Build 433／Parent 5.9.11 Build 432，發布時間 2026-10-10T09:48:06+08:00（台灣時間）。
- 本輪正式開發授權：敵人瞄準鏡比照老獵人；完成先前左輪重複擊殺、清場背包裝填與初始瞄準圖示／說明。只改 Runtime、Status、Terrain 原 owner 內既有流程，沒有新模組、事件 owner 或 public API。
- Terrain 瞄準 PNG 改87%格寬正方形，不再受矩形格高的76%／82% contain限制。原1254px圖2中圓環約1096px，87%×1096／1254=76.04%格寬，對照老獵人76%格寬圓環；原圖留白完整保持、等比例contain，不重畫、裁切或改色。普通76%／82%白色四臂／中心點、老獵人紅線及準鏡原bytes片段保持；僅選槍械且有效可見目標與aim生效套用，解除還原。
- Runtime.applyModel500Hits只寫HP／命中回饋與pending死亡；刪除其中重複正式死亡副作用，沿既有commitEnemyDeathVisuals→markEnemyDefeated單一收尾owner提交死亡音效、技能擊殺、計數、掉落與倒下文字。Cinematic依原浮字settle提交；fallback在同一攻擊完成後消費相同public commit入口，不建立第二套死亡。穿透與終點獨立命中、傷害98～132、射擊聲畫、扣彈／AP維持。
- 清場後S.combat仍為true，原背包装填誤套仍有敵人的必須裝備／逐發限制。reloadInventoryFirearm只在aliveEnemies存在時委派playerReload；清場時沿既有非戰鬥快速裝填彈池，已持有未裝備槍也可處理，不切換裝備。整匣／整輪仍消耗完整容量並丟棄餘彈，Model70／870依備彈補滿；清場成功仍以Status.weapon成本消耗一次AP，歸零沿原清場自己回合。探索不耗AP；忙碌／敵回合／手傷成本不足／無所有權／無彈／已滿拒絕且不消耗。成功刷新原背包詳情與HUD，失敗保留詳情，不再假回報成功。
- playerReload成功／失敗回傳true／false；Model70與870逐發成功立即storeCurrentWeaponAmmo，避免正式彈池延遲同步。仍有敵人維持原必須裝備與逐發1AP（手傷2AP）規則；快速Model70只播放既有oldHunterBolt，不誤播870 cock；左輪原eject／reload保留。瞄準跨裝填維持。
- Status在原modal清單固定提供一列瞄準：未生效顯示圖1、尚未瞄準與查看，既有詳情可查看+5百分點與解除條件。生效列不重複；combatEffects與HUD仍只投影生效效果，不寫conditions、不構成負面狀態；圖1／圖2及全部舊資產原bytes保持。此明確需求優先於歷史modal只在生效才出現瞄準的呈現條款。
- 本輪全新母檔1908檔／319JS／1906完整SHA及自身、228必要Node命令＋319JS語法、Identity／版本／Parent／owner／external-http／ZIP UTF-8及CRC重新驗證通過。修改前完整快照、白名單、SHA與修正前實際失敗見docs/combat-reload-v5.9.12/。直接測試25組，21組先於本輪未修改母檔失敗、4組保護既有行為；必要新增node scripts/test-v5.9.12-combat-reload.js。
- Save schema17、五槽／zcsave／舊檔migration保持，無新增持久欄位。新／舊／缺欄位／異常資料與載入同步沿全部必要回歸；本輪直接以正式save→load驗證兩把槍的彈池不失真。82HTTP模組／71CSS／264媒體、同步順序、5事件owner／55critical API不變，不建立第二份standalone／content://入口。
- 舊v5.9.9測試只將被本輪合法取代的modal未生效隱藏改成可查看，HUD未生效隱藏保護保留；背包装填測試補實際已持有槍fixture，其原瞄準維持與彈池數值斷言不變。其餘只同步現行版本，不改歷史或資產版號。
- 58既有／16新增預期白名單；實際56既有修改，四份前版根metadata依正式規則原bytes歸檔，零實質刪除。全部必要回歸、差異／SHA／Identity／owner／HTTP、正式packager、最終ZIP新位置解壓及保存後重新取得全驗通過才可交付；ZIP自身SHA與大小在ZIP外回報。
- Android實機、人工手機版面／觸控／長按／拖放／地圖拖曳、實際聲畫與完整人工遊玩：未測試，環境沒有實體裝置且未完成人工瀏覽器驗收。VM、CSS幾何與HTTP驗證不替代實機。

# ZeroCase v5.9.11｜瞄準素材、準心與孵化者軀幹重傷
- 唯一正式母檔：ZeroCase_v5.9.10.zip，Version 5.9.10／Build 431，142698229 位元組，SHA-256：2f5c3366c53753bd6150c415307a99ed9f24888e5a6487ee12544ecda5cb036d。正式 Version 5.9.11／Build 432／Parent 5.9.10 Build 431；發布時間 2026-10-10T03:30:03+08:00（台灣時間）。
- 使用者本次明確指定：孵化者腐殖擴散造成正傷害後，單次35%機率造成軀幹重傷；取代歷史70%再二選一的流血分支。Registry為機率唯一來源，Cinematic沿原正傷害門檻呼叫Status；Status沿既有applyPartInjury寫入torsoInjury並施加一層5回合流血，上限5層。污染命中+5、零傷害命中污染、固定十字落點、HP50、傷害10～20、視野7／射程5與原聲畫保持。
- 圖1附件514370.png原bytes新增assets/status/aim-v5.9.11.png，1254×1254 RGBA，SHA-256 b26ddd0786049493302ed496f32d169c815d2676dc175e1a42872311a54faaee；Status圖示registry供戰鬥欄、狀態清單及詳情共用，原生效才顯示邊界保持。全部舊PNG／SVG完整保留，不重繪或裁切附件。
- 圖2附件507732.png與母檔assets/status/aim-v5.9.9.png完全同bytes（SHA-256 5753d2d7e1adf703d46d726bcfe393c4eb272bd4613e811645aece4ce3d47a6e），直接共用既有PNG。Terrain與Runtime備援棋盤讀Runtime既有zeroCaseIsWeaponAimed API同步targetModeAimed；僅選槍械射擊且可射擊敵人的準心，在aim生效時使用圖2、contain等比例，移除普通中央點。解除後恢復普通準心；不揭露迷霧或改射線／射程／目標事件。
- 普通白色準心四臂由邊緣改為8%／92%背景定位，向中央小幅靠近；四臂19.6%長度、1px粗細、2px中央白點、76%／82%外框保持。老獵人紅線及紅準心保持原bytes片段。CSS外檔不變。
- 本次全新解壓母檔1894檔／318JS，1892完整SHA與自身、227必要命令及318JS語法、版本／Identity／Parent／owner／external-http通過。修改前完整快照、逐檔SHA、白名單與修正前失敗見docs/aim-torso-v5.9.11/；直接回歸16組中11組先在本次未修改母檔失敗、5組保護既有正確行為。新必要命令：node scripts/test-v5.9.11-aim-torso.js。
- 既有測試只合法同步本次取代的35%／軀幹傷、狀態PNG及白線位置；原SVG與PNG檢查保留，其他AP、瞄準持續／解除、槍械與敵人數值、聲畫、迷霧／射線／存檔斷言保持。現行版本字串同步，不改歷史記錄。
- 82HTTP模組／71CSS／5事件owner／55 critical API、同步載入順序、既有公開API owner不變；媒體263→264。external-http唯一index，不建立第二份standalone。schema17不變，沿既有軀幹傷與流血欄位，舊缺欄位由原normalize補false；新／舊／缺欄位／損毀存檔及各系統載入同步納入必要回歸。
- 63既有修改／18新增白名單，四份前版根metadata依正式規則原bytes歸檔，禁止白名單外變更或實質刪除。完整發布回歸、差異稽核、SHA與自身、正式packager、最終ZIP新位置重新解壓及保存後重取全驗完成才能交付；ZIP大小與SHA於ZIP外回報。
- Android實機、人工手機版面／觸控／長按／拖放／地圖拖曳、聲畫及完整人工遊玩：未測試，環境無實體裝置且未完成人工瀏覽器驗收；VM／HTTP／RGBA驗證不能代替實機。本次僅實作上述四項，前輪分析的左輪重複死亡及裝填問題尚未修改。

# ZeroCase v5.9.10｜瞄準AP、完整圖示與左輪射擊修正
- 唯一正式母檔ZeroCase_v5.9.9.zip／Build430，142434803位元組，SHA-256：375a4cf60b085e354300a483918a6729e198d1d1b930599e225fe9007057e953。正式5.9.10／Build431／Parent5.9.9 Build430，發布時間2026-10-10T02:32:31+08:00（台灣時間）。
- 使用者三張實機截圖本輪定案：有足夠瞄準成本即可操作，不再額外預留1AP；Model500左輪解除強制瞄準，Model70狙擊槍保持。此條款優先於歷史左輪requiresAim與aim需2AP門檻。+5個百分點、不疊加、95%上限、視野、持續及受擊／換武器／退出解除保持。
- Runtime.playerAim先處理已瞄準重按不扣點，再核對Status.actionCost真正成本；未傷1AP、手傷2AP保持，消耗最後AP先寫aim再走原回合結算。零AP新瞄準拒絕。Runtime仍唯一aim owner，Player Actions仍唯一AP owner。
- Runtime Health同步核對左輪requiresAim=false，原API／SFX／彈道與狙擊檢查保持，避免新規則被誤判模組異常。
- Registry.sw_model500.requiresAim=false，其他槍與左輪傷害／射程／容量／穿透／裝填／噪音不變。Runtime.executeModel500Attack與Cinematic.cinematicModel500移除左輪專用aim拒絕；Cinematic從同一Registry取得firearm，修正扣彈後firearm未定義造成技能例外。正式選目標及技能消費同一requiresAim，狙擊所有入口依原規則禁止未aim射擊，不建立第二套攻擊。
- Status.aim映射新增assets/status/aim-v5.9.10.svg，完整白色圓形十字、透明無底色，viewBox24、1.5線寬；20px實際SVG渲染Alpha與四臂連續性通過，清單38px／詳情42px共用。前版原PNG及所有素材原bytes保留。CSS尺寸／棋盤白準心／敵方紅線不變。
- 本輪全新解壓母檔1880檔／317JS／1878完整SHA及自身、226必要命令與545baseline、版本／Identity／Parent／owner／HTTP通過。修改前逐檔SHA、白名單與失敗回歸見docs/aim-fix-v5.9.10/；新必要命令node scripts/test-v5.9.10-aim-revolver.js，21直接回歸，16組先在本輪母檔失敗（含真實firearm例外），5組保護原正確行為。
- 舊v5.3.348只同步左輪requiresAim與1AP可瞄準，原傷害／穿透／彈藥／換彈／save／SFX斷言保持；v5.9.9只同步圖示consumer路徑，前PNG原byte與Alpha斷言完整保留。其他JS／測試僅正式current版本字串同步，不改歷史。
- 82HTTP模組／71CSS／5事件owner／55 critical APIs與同步載入順序不變；媒體262→263。external-http唯一index不建立第二份standalone；schema17與既有aimedWeapon不變，不新增持久欄位；新／舊／缺欄位／損毀存檔、載入非戰鬥清aim與各系統同步依全部必要回歸。
- 57既有／18新增白名單；四份上一版根metadata原bytes歸檔，無實質刪除或白名單外變更。全部發布回歸、SHA與自身、正式packager、最終ZIP新位置解壓與保存後重取全驗通過才交付，ZIP大小／SHA與保存識別於ZIP外回報。
- Android實機、Chromium人工版面／觸控／長按／拖放／聲畫及完整人工遊玩未測試；本環境無實體裝置與Chromium，自動VM／HTTP與SVG渲染不替代實機。

# ZeroCase v5.9.9｜持續瞄準、繃帶音效與準心
- 本次唯一正式母檔：ZeroCase_v5.9.8.zip，Version5.9.8／Build429，141934125位元組，ZIP SHA-256：928454fb07f23518272bf61f72a062bc0ca814bbfb55c6ba26529f793698428e。正式Version5.9.9／Build430／Parent5.9.8 Build429；發布時間2026-10-10T01:56:56+08:00（台灣時間）。
- 本次使用者明確授權瞄準跨回合／移動／射擊／裝填維持，玩家命中加5個百分點、不疊加、上限95%；實際敵人命中（含零傷害命中）、成功切換槍械或近戰武器、結束戰鬥解除，打偏／流血／環境污染不解除。此定案優先於歷史15百分點、移動／回合／Model500裝填解除條款；瞄準AP、手傷成本、強制瞄準槍及視野射程原規則保持。
- Runtime唯一aimedWeapon／playerAim／clearWeaponAim owner；Cinematic.aiHurt於HP與畫面刷新前呼叫同一clear API，涵蓋近戰／槍擊／霰彈／腐殖；fallback只在實際命中分支clear。Runtime／Cinematic回合與Runtime／Terrain移動移除舊清除，Model500兩條裝填入口保持瞄準，confirmEquipmentChange原武器成功更換清除保留。離開戰鬥頁、異常復原及遭遇失敗退出均清除；isWeaponAimed核對combat與有效canonical槍械，避免退出／無槍殘留。
- Status.combatEffects使用新增assets/status/aim-v5.9.9.png，附件507732.png原始位元組、1254×1254與真RGBA保持，1395409全透明像素、四角Alpha0；戰鬥欄、狀態清單／詳情共用正式registry，只在瞄準生效時顯示。正面效果不寫入conditions、不影響hasNegativeStatus／敵人雙倍傷害條件。其他素材完整保留。
- Status.finishTreatment成功消耗繃帶後，以def.id涵蓋bandage及堆疊token並播放既有heal；無流血／無道具／重複使用不播，不新增聲音資產。原夾板heal、抗生素／止痛藥瓶裝聲保持。此明確需求優先於歷史繃帶無聲條款。
- Terrain白色準心四臂28%×0.7=19.6%，四段各縮短30%；1px線寬、2px中心點、76%／82%框、位置／白色／敵方紅線與準鏡保持，無CSS外檔變動。
- 本次重新驗證母檔1865檔／316JS／1863完整SHA及自身、225必要命令與543基準檢查、版本／Parent／Identity／owner／HTTP／ZIP UTF-8及CRC通過。白名單與修改前逐檔SHA／基準／失敗回歸／Alpha／審查見docs/aim-v5.9.9/。
- 新必要命令：node scripts/test-v5.9.9-persistent-aim-bandage.js。38直接回歸中32組先在本次唯讀母檔實際失敗，6組保護原正確行為；審查另先重現退出殘留再修正，保留記錄。舊v5.3.362只同步15→5百分點，v5.4.2／v5.9.7只同步繃帶heal，v5.7.2～5.7.5只同步準心28→19.6%，其餘斷言保持。
- 82HTTP模組／71CSS／5事件owner／55 critical API及載入順序保持，媒體261→262；index與現行版本來源同步，external-http單一入口不建立第二份standalone。沿用既有aimedWeapon，不新增持久欄位、schema17不變；讀檔依原本非戰鬥載入清除aim，新舊／缺欄位／損毀存檔及載入系統同步依全必要回歸與實際loadGame檢查。四份前版metadata原bytes歸檔，所有正常檔案／歷史／素材／CSS保持。
- 全必要回歸、白名單差異、SHA及自身、正式packager、最終ZIP新解壓及保存後取回完整驗證全部通過才交付；封裝後大小／SHA及保存識別於ZIP外回報。Android實機、Chromium人工版面／觸控／長按／拖放／聲畫與完整人工遊玩未測試，無實體裝置與Chromium；自動VM／HTTP不替代實機。

# ZeroCase v5.9.8｜手腳重傷透明圖示
- 本次唯一正式母檔：ZeroCase_v5.9.7.zip，Version5.9.7／Build428，137159407位元組，ZIP SHA-256：738c362bac7d54cb45d2f3c24d44f8b904bb08e8687ad8fddf4adb2db385f1c8。正式Version5.9.8／Build429／Parent5.9.7 Build428；發布時間2026-10-09T17:51:50+08:00（台灣時間）。
- 使用者附件495943.png對應手部、495945.png對應腳部，新增版本化PNG路徑，附件原始位元組與1316×1195尺寸完全保持，無重繪／裁切／取樣。兩張RGBA四角Alpha0，分別796887／731432全透明像素，保留原半透明邊緣與發光；背景不是實色黑底或棋盤格。少量Alpha1近透明像素也保持原圖。
- Status維持唯一圖示與傷勢owner，只替換handInjury／footInjury registry及定義fallback路徑；戰鬥欄、狀態清單／詳情與Item Registry夾板詳情沿原consumer共用同一來源。其他四種狀態、傷勢效果、AP、夾板處置／音效、存檔schema17保持。
- 舊手腳PNG及全部既有素材／CSS原bytes保留。外部媒體清單259→261筆，核對新PNG的MIME／大小／SHA及來源；82HTTP模組／71CSS／5事件owner／55 critical API與載入順序保持，沒有新模組／API／資料欄位，不建立第二份standalone。
- 本次重新驗證母檔1849檔／315JS／1847SHA及自身、224必要命令、身份／Parent／版本／owner／HTTP全部通過。完整修改前快照、白名單、逐檔SHA、附件透明度與失敗回歸見docs/icons-v5.9.8/。
- 新必要命令：node scripts/test-v5.9.8-injury-icons.js，14組直接回歸，11組先在本次唯讀母檔實際失敗、3組保護原正確行為；驗證原PNG SHA／完整解碼／Alpha／尺寸及正式registry、實際戰鬥與清單／詳情／夾板詳情、HTTP媒體清單。
- 前版四份發布metadata原bytes歸檔，current版本／快取token同步，其餘正常程式／檔案完整保留。全必要回歸、白名單差異、SHA及自身、正式packager、最終ZIP新解壓及保存後重取完整驗證全部通過才可交付。
- Android實機、人工手機版面／觸控／長按／拖放／地圖拖曳、聲畫及完整人工遊玩：未測試；本環境無實體Android及Chromium，自動VM／HTTP驗證不替代實機。

# ZeroCase v5.9.7｜背包按鈕與夾板處置
- 本次唯一正式母檔：ZeroCase_v5.9.6.zip，Version 5.9.6／Build 427，136907021 位元組；ZIP SHA-256：9d8eaf061a08b73e03640b49a36bf8bfa7577f8e3139ae8e6cc2f2723def79d0。正式 Version 5.9.7／Build 428／Parent 5.9.6 Build 427；發布時間 2026-10-09T17:27:45+08:00（台灣時間）。
- 全部原始物品詳情與正式浮窗統一左側丟棄、右側使用；原按鈕ID、事件及可用／唯讀／不可丟棄判定保持。
- 手腳同時重傷使用夾板時，Status.openInjuryChoice 先透過既有 window.closeInventory 公開API關閉背包，Inventory Grid既有wrapper同步關閉高層級詳情；捕捉原物品token供後續選擇使用，不依賴已清除的selectedItem。開啟選擇不消耗道具、不結算行動、不播放醫療使用聲。
- Status.finishTreatment在成功處置與消耗之後，以canonical def.id判斷夾板並播放既有heal補血音效，涵蓋單一傷勢、複數選擇與splint#N堆疊token。無傷勢、無道具或處置失敗不播放；繃帶原音效邊界、抗生素與止痛藥瓶裝音保持。本次明確授權夾板成功處置使用heal，優先於歷史夾板無聲及heal只補HP條款。
- 既有Runtime／Status／Inventory Grid／Local SFX owner、82HTTP模組／71CSS／259媒體、5事件owner／55 critical API與載入順序保持。無新API或模組；不建立第二份standalone；Save schema17與資料、五槽及.zcsave相容保持。
- 本次母檔1836檔／314JS／1834SHA與自身、223必要命令、版本／Identity／Parent、owner／HTTP及ZIP完整性於本次重新驗證通過；完整修改前快照、SHA、白名單及失敗回歸見docs/inventory-v5.9.7/。
- 新必要命令：node scripts/test-v5.9.7-inventory-splint.js，18組直接回歸，其中14組先於本次未修改母檔實際失敗、4組保護原正確行為。舊v5.4.2只合法同步夾板成功處置音效斷言，其他醫療條件斷言保持。
- 四份前版metadata依正式規則原bytes歸檔，全部既有內容保留；白名單外變更／新增、意外遺失或必要測試失敗均阻擋發布。全部發布回歸、正式packager、最終ZIP新解壓與保存後重取全驗必須實際通過才交付。
- Android實機、手機觸控／長按／拖放／地圖拖曳、人工聲畫與完整人工遊玩：未測試；本環境無實體Android裝置，VM／HTTP自動回歸不代替實機驗收。

# ZeroCase v5.9.6｜重傷行動值與移除血量刻度
- 本次唯一正式母檔：ZeroCase_v5.9.5.zip，Version 5.9.5／Build 426，136673073 位元組；ZIP SHA-256：ae84f3498541c8c40218046cd89fef51f6500621ae3aad7bf651ef2046f0fa26。正式 Version 5.9.6／Build 427／Parent 5.9.5 Build 426；發布時間 2026-10-09T12:51:46+08:00（台灣時間）。
- 手部重傷普通開槍／近戰以 Status.actionCost('weapon',1) 在出手前取得同一成本，首次即扣2點；行動值不足不得先造成傷害或耗彈。普通攻擊、最後一敵清場、近戰纏鬥延後結算均傳遞同一成本；runtime 備援近戰同步。止痛藥期間恢復普通1點；原技能成本與免費位移保持。
- 腳部重傷一般移動應首次即扣2點。本次未修改母檔實際首次／第二次移動、只有1點拒絕、止痛藥與障礙測試通過，因此不猜改正常移動邏輯，只增加永久直接回歸。腳傷不增加攻擊成本，手傷不增加移動成本。
- 正式 Terrain 與 runtime fallback 血條不再輸出任何 hpTick DOM；保留 helper 簽名、既有友軍藍／喪屍紅／敵對人類色、HP真值與0.55秒扣血動畫。CSS及全部素材原bytes保持，不用隱藏角色或停用血條達成。
- Status是傷勢成本唯一來源；Player Actions是AP扣點owner；Combat Controller／cinematic／Terrain／runtime provider、5事件owner及55 critical API保持。82HTTP模組、71CSS、259媒體、原同步載入順序保持，HTTP入口及cache-busting同步5.9.6；不建立第二份standalone。
- Save schema17、既有手腳傷欄位、5槽與.zcsave格式保持；新／舊／缺欄位／異常存檔及載入同步依必要回歸實際驗證。
- 本次母檔1824檔／313JS／1822SHA及自身、222必要命令、版本／Identity／Parent、owner／HTTP與ZIP UTF-8／CRC已實際重新驗證通過；修改前完整快照／逐檔SHA與白名單已建立。
- 新必要命令：node scripts/test-v5.9.6-injury-ap-hp-bars.js。22組直接回歸中10組先在未修改本次母檔實際失敗；腳傷等12組保護原正確行為。修正前結果及完整基準記錄在docs/injury-v5.9.6/。
- 舊test-v5.8.3僅將已被本次需求取代的50HP刻度斷言同步為無刻度，陣營色／扣血動畫全部斷言保留；test-v5.4.4只同步普通備援近戰成本接入Status，技能固定AP與纏鬥規則斷言保留。test-v5.4.16原血條HP測試依賴刻度內hp/max字串，移除刻度後改為直接執行正式fallbackCombatHpPercent並驗證0／部分／滿血／溢位與低於0數值；死亡與逐次刷新斷言全部保留。版本字串僅同步現行來源，不改歷史。
- 四份上一版發布metadata依正式規則原bytes歸檔；全部既有正式內容保留。白名單外修改／新增、意外遺失或必要命令失敗均阻擋發布。正式packager、最終ZIP新解壓全驗與保存後重取全驗必須實際完成後才交付。
- Android實機、手機版面／觸控／長按／拖放／地圖拖曳、人工聲畫與完整人工遊玩：未測試；本環境無實體Android，VM／HTTP自動回歸不代替人工實機驗收。

# ZeroCase v5.9.5｜全部敵人圖示真透明
- 本次唯一正式母檔：ZeroCase_v5.9.4.zip，Version 5.9.4／Build 425，119505895 位元組；ZIP SHA-256：15fcfc36ac96dffa25572460a9c85e8ec7a90d620b293c585b5de7aaf245e392。正式 Version 5.9.5／Build 426／Parent 5.9.4 Build 425。
- 九種敵人共十張外觀（感染者男女各一張）新增真正 RGBA 透明 PNG。使用者已明確授權程式去背；只調整黑色背景及相鄰邊緣 Alpha，原尺寸、主體位置、RGB 像素與角色造型保持。全部原始圖檔及原 HTTP JPEG 媒體完整保留；不使用圖片生成結果。
- Enemy Registry 維持唯一敵人資料與圖片對應 owner；只替換 image／imageVariants 路徑。遭遇卡、正式棋盤、fallback 與既有圖片動作共同消費 e.image；不新增事件 owner、public API 或執行模組。圖片製作腳本不進入 HTTP runtime。
- 82 個外部 JS 模組、71 份 CSS、原載入順序及 HTTP 入口保持；資產 manifest 保留原 249 份媒體，加入十張 PNG 成為 259 份。Save schema 17 保持；Region 存檔保存敵人種類／HP／位置，載入由 Registry 重建圖片，不保存舊圖片 URL。玩法、傷害、AP、AI、地圖、音效、攻擊圖集與 CSS 不改。
- 本次母檔實際完整 SHA 1799 筆及清單自身、221 條必要命令、312 份非歷史 JS 語法、Release Identity／Version／Build／Parent、owner、82 模組／71 CSS／249 媒體 HTTP 結構及 ZIP UTF-8／CRC 驗證通過；沒有必要命令跳過。
- 修改前完整檔案與 SHA 快照已保存；白名單、基準實際結果及修正前實際失敗見 docs/transparency-v5.9.5/。新版只授權 52 個既有檔修改、27 個新增檔，四份舊發布 metadata 原位元組歸檔；沒有刪除正式內容。
- 新必要命令：node scripts/test-v5.9.5-enemy-transparency.js。直接回歸實際解碼十張 PNG、驗證真 Alpha／完整尺寸／RGB 完全一致／角落透明／不透明主體、九種實例與感染者男女外觀選擇、正式清單及既有 consumer。先於唯讀母檔重現舊 JPEG 不透明，修改後同一測試通過。
- 完成前必跑全部必要命令、新舊存檔回歸、全部非歷史 JS 語法、版本／Identity／owner／HTTP、白名單差異、SHA 與自身；正式 packager 封裝與候選 ZIP 新解壓全驗，再對最終正式 ZIP 新位置解壓及保存後重取完整驗證。實際執行結果見 validation.json；有發布阻斷不得交付。
- 人工瀏覽器畫面與聲畫、手機版面／觸控／長按／拖放／地圖拖曳、實體 Android 及完整人工遊玩：未測試；本環境無實體 Android 裝置，未完成上述人工驗收。RGBA 預覽及自動回歸不代替實機驗收。

# ZeroCase v5.9.4｜狀態圖示與數字對齊
- 本次唯一母檔ZeroCase_v5.9.3.zip／Build424，119265526位元組，SHA-256 d69d6b0439918fe5fbcbb29a4a4f43a63aeb4c8d07ff2fbc30db3b5013c48dd9；正式v5.9.4／Build425／Parent v5.9.3 Build424。
- 依本次實機截圖回饋，修正戰鬥狀態圖示靠左而數字置中的偏移：圖示及symbol改為center，與下方數字共用同一中心軸。Roman層數仍獨立右上角徽記，只有生效者顯示，不新增文字或佔位。
- 戰鬥污染數字只顯示目前值，例如7，取消／100。污染位置由44px改為與其他狀態相同30px，四個狀態含間距132px；圖示20px、數字12px、Roman10px、36px單排及76px最大狀態區保持，不提高角色卡、不降低事件86px／內部58px保底。更多狀態沿既有局部捲動。詳情與清洗／抗生素說明及上限100玩法維持原樣。
- Status保持唯一狀態及呈現owner，只改renderCombat數值投影，不改污染寫入／0值隱藏／死亡上限／抗生素／安全屋／回合及存檔schema17。CSS071是唯一樣式修改，正式SHA清單同步；全部素材及其他CSS保持。HP及防護裝備名稱／護甲隱藏預留、其餘負載與指令保持。
- 本次母檔1790檔、1788筆完整SHA及自身、220必要命令、311非history JS、版本／Release Identity／Parent／owner／HTTP／模組順序／ZIP UTF-8及CRC，535項實際重新驗證通過。修改前完整SHA快照、57既有檔／11新增檔白名單及兩組修正前實際失敗記錄在docs/align-v5.9.4/。
- 新增必要命令node scripts/test-v5.9.4-status-alignment.js，驗證1／7／99目前數字、零值隱藏／正式值不改／層數回合／詳情保留，以及CSS中心軸／等寬／尺寸限制。舊v5.9.1／v5.9.2只合法同步戰鬥數值／100→目前數字斷言；v5.9.3尺寸測試同步污染位置44→30，全部動畫／觸地／單次傷害／污染／取消斷言不變。
- 44份JS只同步現行version，4份母版metadata原bytes歸檔。82模組／71CSS／249媒體／5事件owner／55critical API及載入順序維持。game-runtime／canonical AI／Terrain原bytes保留，孵化者完整五格下降、原速聲畫、觸地後120ms只結算一次維持。
- 必跑全部必要回歸、語法、SHA與自身、版本／Identity、owner／HTTP／存檔／白名單，使用正式packager、最終ZIP新位置解壓及保存後重取全驗，沒有發布阻斷才能交付。CSS及VM不替代手機視覺驗收。
- 人工瀏覽器聲畫、手機實際版面／觸控／長按／拖放／地圖拖曳、實體Android及完整人工遊玩：未測試；本環境沒有Chromium執行檔及實體裝置。無已知自動發布阻斷，實機中心對齊與字型呈現仍需驗收。

# ZeroCase v5.9.3｜小型狀態圖示與腐植五格完整落下
- 本次唯一母檔ZeroCase_v5.9.2.zip／Build423，119023732位元組，SHA-256 631ef759ebb4ad47c9a2d8c1672ebca2c86290b50aee83251182babb77d584ec；正式v5.9.3／Build424／Parent v5.9.2 Build423。
- 使用者實機截圖指出四個狀態已換排、角色欄仍過高。本版保留左右分區、生效者限定、簡短文字、左HP及既有防護裝備名稱和護甲隱藏預留。圖示由30px縮為20px，數字12px／Roman層數10px；一般位置30px、污染44px、間距4px，四個狀態寬度預算146px。圖示與Roman分開留位，污染完整值不縮成省略號。
- 狀態區最多76px（兩排36px及4px間距），更多生效者只在該區上下捲動，不持續增加角色卡高度；完整DOM、圖示、數字、層數及詳情入口保留。事件外框86px及內部58px保底不降低；其他負載資訊、棋盤、相機與指令按鈕保持。極窄／小高度仍可整頁捲動。
- 孵化者原正式artillerySlots同一十字的中央及四個合法鄰格都從完整下降360ms及原0～2幀開始，再同時播放原3～11水平地面幀。五格共用一條計時／一次繪製更新，鏡頭移動與縮放一起對齊，邊界只用正式合法格，不追蹤玩家、不揭露地形／單位或改迷霧。
- game-runtime.js維持唯一VFX owner；只增加同一呈現的五格surface，不新增owner、模組、public API或第二套傷害AOE。音效仍只一次、原速PCM／2300ms完整時長不變；canonical AI及Status原bytes保留，實際地面幀index3後120ms只送一次onImpact，HP／污染／傷勢沿原owner只結算一次。冷載入／拒絕／逾時／缺圖／取消／換圖均沿原有限收尾及fallback規則。
- 本次唯讀母檔1779檔、1777筆SHA及自身、219必要命令、310非history JS、版本／Build／Parent／Release Identity、owner／載入順序／HTTP、ZIP UTF-8／CRC，533項實際通過。新增直接測試5組，4組先在本次母檔重現圖示過大、無界增高及鄰格缺下降；另1組保護取消。記錄見docs/fall-v5.9.3/。
- 修改前55既有檔／11新增檔白名單及完整SHA快照已建立；4份母版metadata原bytes歸檔，44份JS只同步version。既有test-v5.8.11鄰格只播3～11及首幀不早於450ms的舊呈現斷言依本次需求改驗0～11及首幀早於450ms；全部其他音效／時長／傷害／命中／邊界／取消斷言保留。新增必要命令node scripts/test-v5.9.3-small-status-five-fall.js。
- Save schema17／新舊存檔相容、82模組／71CSS／249媒體／5事件owner／55critical API及順序不變。全部資產及其他CSS原bytes保留，只有CSS071與正式SHA來源同步。必跑全部必要回歸、版本／Identity、owner／HTTP／存檔、全JS語法、SHA及自身與白名單稽核；正式packager、最終ZIP新解壓及保存後重取全驗完成才能交付。
- CSS尺寸預算及VM動畫回歸不是實機驗收。人工瀏覽器聲畫、手機版面／觸控／長按／拖放／地圖拖曳、實體Android及完整人工遊玩：未測試；本環境Playwright套件可用但Chromium執行檔不存在，沒有實體裝置。後續仍需使用者實機驗收。

# ZeroCase v5.9.2｜精簡角色卡與生效狀態圖示
- 本次唯一母檔ZeroCase_v5.9.1.zip／Build422，118784481位元組，SHA-256 4895e37b5f2a516101fe5cfe54cc9b932fa1ad17a621a83fc6754ff09125c337。正式v5.9.2／Build423／Parent v5.9.1 Build422。
- 依本次使用者更正，右側只顯示目前生效狀態圖示、數值、剩餘回合與疊層，污染0時隱藏；取消未發作固定佔位、名稱、大格框與額外分區。傷勢、污染、瞄準、藥效及未來唯讀provider共用換行圖示列，數字置於圖示下方，Roman疊層獨立徽記。此規則優先於v5.9.1固定六格描述。
- 左側只顯示HP及既有頭部／軀幹防護裝備名稱，無額外部位文字；角色姓名DOM／同步API保留但該卡不再占可見高度。combatArmorValue隱藏預留，不新增護甲數值、耐久、減傷、存檔欄位或其他護甲玩法。其他裝備／武器／彈藥／體力／行動值欄及指令保留。
- 角色卡移除多餘高度／留白，既有事件欄至少保留86px外框及58px紀錄可見高度；正常少數狀態不增加大塊空白。大量狀態換行仍保持完整數字，極小螢幕整頁可捲動而不裁掉內容；不修改棋盤／相機／指令按鈕。
- 傷勢、污染、瞄準及藥效詳情縮成簡短效果與處置；污染只說累積100死亡、抗生素減30及安全屋歸零。Status仍唯一owner，既有modal全部狀態清單、詳情選取、provider與轉義保留；只縮呈現文字，不刪除正式玩法規則或功能。
- 母檔1768檔、1766筆SHA及自身、218必要命令、309JS、Identity／父鏈／版本／owner／ZIP UTF-8及CRC／HTTP本次重新驗證531項通過。新增直接回歸：4組先在本次唯讀母檔實際失敗，另1組先重現審查發現的舊CSS徽記衝突再修正；合計5組，紅→綠記錄完整保存；必要命令新增node scripts/test-v5.9.2-compact-status.js。
- 預期55既有檔修改、11新增、4份舊metadata原bytes歸檔；完整快照／白名單／紅測試及實際結果見docs/compact-v5.9.2/。版本字串同步44份JS；v5.9.1測試只合法同步本次改變的固定佔位／數字呈現／簡短文字斷言，其餘觸地、HP、污染、冷載入／取消／缺圖與詳情斷言完整保留。
- Save schema17、82模組／71CSS／249媒體及順序、5事件owner／55critical API保持。僅CSS071與其正式SHA清單更新，全部素材、其他CSS、玩法、AI、回合、傷害及孵化者實際觸地+120ms提交維持母檔。必跑全必要回歸、語法、SHA與自身、版本／Identity、owner／HTTP／存檔／白名單；正式packager、最終ZIP新解壓全驗、保存後重取全驗完成才交付。
- 人工瀏覽器聲畫、手機版面／觸控／長按／拖放／地圖拖曳、實體Android與完整人工遊玩：未測試，環境沒有可執行人工瀏覽器與實體裝置。CSS／VM自動檢查不替代實機驗收。

# ZeroCase v5.9.1｜完整狀態欄與腐植觸地結算
- 本次唯一母檔 ZeroCase_v5.9.0.zip／Build421，118540280位元組，SHA-256 6067720878f6274e183535c666b1bd80edd410a97f69797e09348890a66b23e3。正式v5.9.1／Build422／Parent v5.9.0 Build421。
- 角色資訊卡上半部中央分隔：左側姓名、HP及既有頭部／軀幹防護裝備，右側六種傷勢／污染固定位置，完整名稱、流血層數、剩餘回合與污染0～100。未發作狀態保留暗色位置；瞄準、止痛藥等目前戰鬥效果另列，新增效果由Status唯讀provider擴充，不增存檔欄位。移除負載表底部重複狀態欄；保留狀態按鈕、全部清單及各項詳情。高度隨內容增加，小螢幕整頁可捲動，不裁掉狀態或縮字隱藏。
- Status仍是唯一狀態owner；Terrain正式render消費Status.renderCombat。流血每次既有結算後以正式HP feedback呈現實際HP差額，低HP只浮出實際扣除值，不增加第二次傷害、tick或HP owner。
- 污染規則／數值保持：污染地圖自己回合開始環境+1；一般感染體命中+1；一次腐植落地命中+5，中心／十字同次攻擊只一次，命中傷害0仍增加。環境與命中各自結算；只移除每次加值的例行事件文字，死亡、治療／清洗與重要傷勢提示保留，UI同步正式污染值。
- 依本次明確需求，只有孵化者腐植將真實HP／命中污染／傷勢／落地紀錄提交改到正式fall圖集第一個實際地面幀index3後120ms。VFX原owner只送onImpact通知，canonical resolveArtillery唯一提交玩法，fallback僅一次。此條優先於舊版「HP立即提交」描述；其餘攻擊保持原提交時間。冷載入及音效起播按實際繪製幀同步；取消／結束／換圖不傷害舊場景，缺圖有限收尾仍沿原命中規則結算一次。
- 全部下降／地面／十字幀、2300ms原演出、音檔bytes與速率、原camera／固定落點／LOS／射程／傷害／狀態機率保持。Status／藥品文字同步真實自己回合、污染與1行動值成本；沒有新增護甲數值或清洗艙。
- Save schema17與新舊存檔／缺欄位／異常資料處理保持；82模組、71CSS、249媒體及順序、5事件owner／55critical API保持。只修改最後一份CSS及其正式SHA來源，不建立第二套事件、AI、鏡頭、特效或資料owner。
- 本次重新驗證母檔1757檔、1755筆SHA及自身、217必要命令、308非history JS、ZIP UTF-8／CRC、版本／父鏈／Release Identity、owner／external-http，529項全部通過。直接回歸先於本次唯讀母檔證明9組缺漏；新增必要命令 node scripts/test-v5.9.1-status-impact.js。
- 白名單、修改前快照與實際結果見docs/status-v5.9.1/。上一版四份metadata原bytes歸檔；全部素材、其他CSS及既有正式內容保留。舊傷勢素材測試同步Status正式呈現owner；camera測試將本次正式改變的提前HP斷言改為觸地前不扣／觸地後扣，其他斷言保持。
- 必須全跑CURRENT_HANDOFF所有必要命令、JS語法、版本／Build／Parent／Release Identity、SHA與自身、owner／模組／HTTP、存檔及白名單差異。使用正式packager，最終正式ZIPfresh extract全驗，再保存後重取全驗；全部通過才能交付。
- 人工瀏覽器聲畫／手機視覺／觸控、實體Android與完整人工遊玩：未測試，環境沒有可執行人工瀏覽器與實體裝置；VM及HTTP檢查不能冒充實機驗收。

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

# ZeroCase v5.8.13｜攻擊同框取景與孵化者固定落點鏡頭
- 本次唯一母檔：ZeroCase_v5.8.12.zip／Build 419，118056108 位元組；SHA-256 71570c98b1ee67de713c50d7093c9be235b7b48aac8cc194f202d343d6b828d7。正式 Version 5.8.13／Build 420／Parent 5.8.12。
- camera-controller.js 保持唯一戰鬥鏡頭 owner；新增既有 ZERO_CASE_CAMERA 物件的 focusAttack／focusArtillery 方法，並將該物件登記於 criticalApis。事件 owner 5 個；critical API 55 個；82 執行模組、71 CSS、249 媒體及同步載入順序保持。
- 可見敵人出手前沿原流程切到攻擊者；攻擊開始前，以實際格子／角色本體幾何及浮字上方空間取景，優先雙方同框。無法同框或攻擊者隱藏時，先取景玩家再播放受擊特效。畫面已完整容納時不增加切鏡，取景失效不中斷戰鬥。
- 孵化者只有玩家目前看得見牠才切到投擲者。落地前取景原 _artilleryTargetSlot 及同一 artillerySlots 正式十字，保留上方 1.6 格取景空間；不追蹤玩家移位、不改視野／迷霧、不揭露隱藏單位。地圖最上緣以既有 viewport 裁切超出地圖的下降前段，全部合法十字格保留。
- 演出與既有浮字等待結束後才進入下一單位；下一敵人不可見或沒有下一敵人時，回到玩家。落地準備等待期間結束戰鬥或切換地圖會取消舊落點演出，不扣舊場景傷害。
- HP 仍由原 owner 立即提交；射程、LOS、數值、AI 決策、固定落點、半徑一正交十字、原速音效、完整圖集、原素材位元組及 Save schema 16 全部保持。不建立新模組或第二套 AI／鏡頭／特效／存檔 owner。
- 修改前 1737 檔、1735 筆 SHA 與清單自身、215 必要命令／306 JS 語法、ZIP CRC／UTF-8 編碼、版本身份／父版鏈、owner 及 HTTP 基準均於本次實際驗證通過。
- 新直接回歸先在本次未修改母檔重現同框、受擊、落點、邊界、取消與回鏡缺漏，再驗證本版。必要命令新增 node scripts/test-v5.8.13-combat-camera-framing.js；全部既有測試斷言保持，38 份舊測試只同步現行版本字串。
- 本次白名單：53 個既有檔修改、9 個新增、4 份舊 metadata 原位元組歸檔；44 份 JS 僅版本字串同步。完整快照、白名單與執行結果見 docs/camera-v5.8.13/。既有素材、CSS、地圖及存檔資料不修改。
- 人工瀏覽器聲畫、實體 Android／觸控及完整人工遊玩：未測試，環境無可執行瀏覽器或實體裝置。正式 HTTP 入口與 external-http 架構保持；必須完成全部發布回歸、正式 packager 的 ZIP 重新解壓及保存後重取驗證才能交付。

歷史說明：解析 `## 正式基準` 字串不得被視為正式 heading。
# ZeroCase v5.8.12｜孵化者投擲朝向、下降軌跡與水平腐殖十字
- 本次唯一母檔：ZeroCase_v5.8.11.zip／Build418／117948492 bytes；SHA-256 e0ff167476a0fedcb877e5b1bdf33bd8fa16b9fdc86c4e939533146259477eb7。正式v5.8.12／Build419／Parent5.8.11。
- 投擲使用來源→既有固定_artilleryTargetSlot的畫面幾何，校正原素材朝右上約60度的軸向；不追蹤移動後玩家。巨噬者與其他敵人演出保留。
- 腐殖體先以原下降第0幀從落點上方1.8格加速下降360ms，接原圖集0～2幀及原聲音90ms無聲頭段；冷載入與音效真正開始之後才接原落地時軸。無額外音效、PCM與playbackRate不變；正常全段2.30秒，肉聲仍原速1.94秒檔案（包含90ms無聲頭段）。
- 下降物等比例限制35%格寬／45%格高，下降路徑跨格但由viewport裁切；爆開及全部十字鄰格保持原素材水平0度、格內98%等比例及viewport裁切，全部原幀3～11完整演出。不論命中、玩家位置或視野均保留正式已鎖定十字。
- game-runtime.js沿既有combatFx／圖片owner；canonical cinematic-camera.js、Terrain artillerySlots、音效owner與全部素材原位元組保留。82runtime模組／71CSS／249媒體、5事件owner／54 API、載入順序、Save schema16、HP／AP／傷害／固定落點與十字半徑1不變。
- 修改前1729檔／1727SHA及自身、214必要命令／305JS語法、ZIP編碼／CRC／版本／owner／HTTP基準通過。新直接測試在本次未修改母檔重現投擲、下降時間與地面旋轉缺漏，再驗證正式修正。
- 56既有檔修改、8新增、4份舊metadata原位元組歸檔；白名單與結果見docs/incubator-v5.8.12/。四份舊呈現測試僅合法更新本次需求改變的投擲旋轉幾何、下降跨格／幀0軌跡與前段時間；所有玩法、音檔原速／bytes、其他敵人時軸斷言保留。
- 人工瀏覽器聲畫、實體Android／觸控、完整人工遊玩：未測試，本環境無可執行瀏覽器或實體裝置。此版不恢復content://，正式external-http入口保持。

# ZeroCase v5.8.11｜全敵人圖片動作、巨噬者方向與完整腐殖十字
- 唯一母檔 ZeroCase_v5.8.10.zip／Build417／117837911 bytes，SHA-256 0eee09e9aa1f7c07c4dd4f416c015c3bba4cd27f9c90aa4658711e0a96afb046。正式v5.8.11／Build418／Parent5.8.10。
- 感染者／獵食者／收割者新增整張圖片蓄力、出手、回彈；割喉者新增揮刀，快槍手／索命客／老獵人每次實際射擊新增後座。既有音效、時長與裝填規則保留，圖片動作不重播音效。
- 巨噬者衝擊由來源→目標的畫面幾何決定八方向及任意角度；圖片本體與衝擊方向一致。逐幀依旋轉後可見本體尺寸等比例填至格內98%，保留全部原PNG／遮罩／完整幀與原速音效。
- 孵化者落地使用canonical artillerySlots產生的同一傷害十字；中心下降90ms後，四鄰格同時播放原爆開／擴散幀3～11，依中心→鄰格方向旋轉。只播一次落地聲，全段1.94秒原速；玩家命中／未命中／已離開範圍、目前視野均不取消已鎖定腐殖演出。只畫特效、不揭露敵人／地形或更改迷霧；每格與viewport裁切、地圖切換／結束清理。
- game-runtime.js維持圖片／combatFx owner，新增playEnemyAttackPictureFx呈現API並登記於既有owner；cinematic-camera.js沿正式攻擊入口消費並等待。5事件owner不變，critical API由53增54；82runtime模組／71CSS／249媒體、Save schema16保持。HP、AP、命中、射程、LOS、AI決策、固定落點與十字半徑1保持；邊界改消費正式格位API。
- 修改前213必要baseline／304JS語法、1719筆SHA／自身、版本／owner／HTTP與ZIP完整性通過。新增直接測試在唯讀母檔分別證明四組缺漏；修改後的正式發布驗證以本版validation.json及實際packager輸出為準。
- 實體Android、觸控、人工瀏覽器聲畫與完整人工遊玩：未測試；環境無實體裝置或可執行瀏覽器。Web Animations不支援時仍保留既有音效及全部圖集，無獨立肢體骨架。

## 腐殖十字邊界必要修正
既有artillerySlots誤用1-based／15×15硬編碼，與正式Terrain的0-based及20×20地圖不一致；15×15左上角和20×20後段格會少鄰格，可能混入null。這會直接阻止本次完整十字需求，故在原owner內改由同一window.gridSlot驗證正交鄰格。不另建AoE、資料或事件owner，紅色預警保持既有正式十字。傷害值、半徑1、鎖定、延遲、狀態機率不變；舊漏算鄰格恢復應有命中與演出，實際傷害行為因此在原錯誤邊界修正。新增直接回歸先實際失敗，再驗證15×15／20×20／12×18共841個格位的完整十字與邊界裁切。存檔schema16與全部持久資料不變。


# ZeroCase v5.8.10｜巨噬者／孵化者音效與圖片攻擊演出
- 本次唯一母檔：ZeroCase_v5.8.9.zip／Build416，112194288 bytes；SHA-256 c2ee64dd450ce085c9fb2735547e535c603d8c7ef5e7536807cb4974540b7d56。正式v5.8.10／Build417／Parent5.8.9。
- 巨噬者1.63秒低吼加強／重擊：480ms重擊開始、630ms強峰前衝與短停頓；孵化者2.5秒原速施放於1800ms濕拉、2000ms甩出，下一回合1.94秒落下（90ms無聲下降＋1.85秒原速肉聲），140ms強峰受擊回彈。
- 聲音實際開始後同步播放既有圖集與圖片動作。靜態圖片以個別translate／rotate／scale演出蓄力、前衝、回彈，不改原transform；缺少Web Animations時保留圖集／音效。冷載入、音效拒絕／1200ms逾時及取消均有限收尾，不因失敗卡住回合。
- Local SFX／game-runtime VFX／canonical AI owner維持；cinematic-camera.js原位元組不變。HP仍立即提交，固定十字落點、五格AoE、射程、狀態、格位與Save schema16不變，82模組／71CSS／5事件owner／53 API保持。收割者／其餘角色演出不變。
- 四份使用者原始音檔與三份正式音效完整保留；授權與修改說明見THIRD_PARTY_AUDIO_CREDITS.md。白名單與驗證紀錄見docs/zombie-audio-v5.8.10/。
- 必跑新的聲畫直接測試及全部既有回歸、版本、SHA／自身、owner、HTTP、全JS語法；正式packager與新ZIP重新解壓／保存後重取驗證完成才能交付。
- 實體Android／觸控、真實瀏覽器聲畫觀感與完整人工遊玩：未測試，環境沒有實體裝置或可執行瀏覽器；不得將VM直接回歸視為人工驗收。

# ZeroCase v5.8.9｜喪屍特效可見尺寸與孵化者中心定位
- 唯一母檔：`ZeroCase_v5.8.8.zip`，Version 5.8.8／Build 415，112096648 位元組；SHA-256 `7a6f3c4f5318323e4445b0282c5d17f07b49caeb1f408053654309d8a744bc47`。
- 正式 Version 5.8.9／Build 416；Parent 為本次實際 v5.8.8 ZIP。修改前 211／211 必要 baseline tests、302 JS 語法、完整 SHA1695筆／自身、版本、ZIP 編碼、owner／HTTP 架構均通過。
- 六段動畫改以每幀原圖 alpha 大於64與既有遮罩交集的可見範圍決定大小，等比例填至可用格內區域98%，不再以整段最大的含透明留白裁切框壓縮其他幀。原 PNG、幀裁切、內容遮罩與播放時長全部保留。
- 投擲強制使用孵化者所在格，錨點為該格敵人圖片中心；圖片缺少時回到施放者格中心。落下只使用原十字中心格，不追蹤移動後玩家，也不以孵化者位置取代。每幀更新錨點、格子與 viewport。
- 可見主體限制於單格；低透明度外緣可能超過單格，由原外框裁切。未修改原圖位元組，未刪除幀或調整顏色／傷害／狀態。
- VFX 仍由 game-runtime.js 擁有；canonical AI 檔案不變。Save schema16、82 runtime 模組／71CSS／242媒體、事件owner5／public API53不變。
- 新增直接回歸：`node scripts/test-v5.8.9-zombie-vfx-sizing.js`，內含原圖可見範圍 Python 驗證。前版內框尺寸斷言依本次需求改為裁切交集與更強的可見本體格內／98%斷言，其餘全部保留。
- Android／觸控、瀏覽器實際動畫／音效與完整人工遊玩：未測試；環境沒有實體裝置或可執行瀏覽器。使用者影片僅作為修改前問題證據，不等於修正後驗收。

# ZeroCase v5.8.8｜五種喪屍專用攻擊圖集
- 圖集使用實際內容邊界與逐幀 SVG 遮罩；五份原 PNG 每個非透明像素唯一歸屬，不以等分線切斷主體或混入相鄰幀。直接測試另執行 `scripts/test-v5.8.8-zombie-frame-content.py` 驗證。

- 唯一母檔：`ZeroCase_v5.8.7.zip`，Version 5.8.7／Build 414，102505853 位元組；SHA-256 `8c63a6eed12f7d0347198c390a36896137eb7813d87ff304aef4014985a79afd`。
- 正式 Version 5.8.8／Build 415；Parent 為本次實際 v5.8.7 ZIP。修改前 210／210 必要 baseline tests、完整 SHA／自身校驗、版本、owner 與 HTTP 架構通過。
- 感染者、獵食者、巨噬者、收割者各使用使用者原始專用 PNG 圖集，定位於目標格；孵化者上段投擲在可見施放者格播放，下段在下一回合原鎖定格落下。使用六段逐幀裁切，動畫限制於單格與戰鬥 viewport。
- 既有 combatFx owner 播放，canonical AI 等播放完成再進入下一行動；傷害立即提交。載入失敗、逾時、離開戰鬥與地圖切換均安全收尾；隱藏施放者不透過投擲動畫洩漏位置。
- 五份 PNG 保留附件原始位元組；舊資產全部保留。Save schema 16、存檔欄位、傷害／射程／狀態與孵化者五格十字傷害不變。
- 82 個 HTTP runtime 模組、71 CSS、既有事件 owner 5／public API 53 保持；外部媒體新增五份。封裝必須沿用 v5.8.7 ZIP 編碼／重新解壓發布閘門。
- 新增直接回歸：`node scripts/test-v5.8.8-zombie-vfx.js`。完整紀錄與白名單見 `docs/zombie-vfx-v5.8.8/`。
- 實體 Android／觸控、瀏覽器動畫觀感、實際音效與完整人工遊玩：未測試；環境沒有實體裝置與可執行瀏覽器。

# ZeroCase v5.8.7｜ZIP 中文檔名編碼修復與封裝發布閘門
- 唯一母檔：`ZeroCase_v5.8.6.zip`，Version 5.8.6／Build 413，102,460,435 位元組；SHA-256 `e053a3acb6e084275796a6c8706ef32673c8c58f166bb9abf18b80289b900fb1`。
- 使用者明確授權修復本次母檔的四個中文檔名編碼異常。只按原始檔名位元組正確解碼，四份文件內容全部保持原 SHA；不是從其他版本補檔。
- 正式 Version 5.8.7／Build 414；Parent 為本次實際 v5.8.6 ZIP。檔案全部保留，上一版四份目前 metadata 依正式規則原樣歸檔。
- 母檔原始 ZIP 的 UTF-8 標記檢查失敗；經授權正確解碼的母檔完整 SHA、清單自身、版本、owner、HTTP 架構與 209 條必要命令通過。
- 新增封裝入口 `python3 -B scripts/package-release.py --output-dir <專案外輸出目錄>`。只在來源清單、必要回歸、ZIP 標記／標頭／檔名／完整 SHA、標準重新解壓與全部必要回歸通過後，才產生正式輸出。
- 最終交付 ZIP 必跑 `python3 -B scripts/check-release-zip.py <最終ZIP路徑>`，並使用 `node scripts/check-version-consistency.js --release --archive=<最終ZIP路徑>` 核對實際封裝。
- ZIP checker、packager 與 Python 回歸為開發／發布工具，不納入 HTTP runtime 模組載入。遊戲 owner、API、82 模組／71 CSS、Save schema 16 不變。
- 本版只處理封裝異常；五組喪屍攻擊動畫替換仍待下一階段，不宣稱已完成。
- 手機解壓、瀏覽器／Android 觸控、實際音效／動畫與完整人工遊玩：未測試。實際驗證紀錄見 `docs/zip-encoding-v5.8.7/validation.json`。

# ZeroCase v5.8.6｜AI 記憶／三回合警報／抵達後局部搜索
- 唯一母檔：`ZeroCase_v5.8.5.zip`；v5.8.5／Build 412；SHA-256 `ba617335c79954a66d22754e9e69cea0bc8f703caf9938f55721c5e6823a9f05`；102,375,210 bytes。
- alarmDoor 警報固定持續 3 個戰鬥回合：觸發回合立即發聲，後續兩回合於敵方行動開始刷新同一聲源，第 4 回合停止。警報不提供玩家即時位置。
- 敵人取得最後目擊／radio／hearing 固定位置後，前往途中不再因原 `memoryTurns` 到期直接遺忘；抵達後才進入局部搜索。搜索回合／半徑：感染者 2/1、獵食者 4/3、巨噬者 2/1、收割者 3/2、孵化者 3/2、割喉者 3/2、快槍手 4/2、索命客 4/2、老獵人 5/3。
- 新視覺、人類 7 格通訊或新聲音會取代舊搜索；失去 LOS 後仍不得以即時 `S.playerSlot` 追蹤。一般聲音不變成持續聲源。Save schema 16、九種視野、攻擊距離／傷害、孵化者五格十字 AoE 不變。
- 修改前母檔：CURRENT_HANDOFF 必要命令 208/208 PASS；完整 SHA、版本閘門、runtime owner 5/53、82 modules／71 CSS external-http 均通過。修改後工作樹 209/209 必要命令 PASS、300/300 非 history JS 語法 PASS、runtime owner 5/53、82 modules／71 CSS／237 media external-http、版本閘門與完整 SHA 全部通過。瀏覽器／手機實際引怪與搜索體感、完整人工遊玩：未測試。

# ZeroCase v5.8.5｜敵人視野平衡
- 唯一母檔：`ZeroCase_v5.8.4.zip`；v5.8.4／Build 411；SHA-256 `d80b215f671c1ec2a42ec79c48a103c49deadca8cd1e02581f9dc9f0f63a9330`；102,292,024 bytes。
- 九種敵人視野調整為：感染者 4、獵食者 6、巨噬者 4、收割者 6、孵化者 7、割喉者 6、快槍手 8、索命客 7、老獵人 10。
- 只改 Enemy Registry `visionRange`；LOS、聽覺、記憶、躁動、人類 7 格通訊、攻擊距離、傷害、AI owner 與 Save schema 16 不變。
- 孵化者砲擊仍為 range 5，實際命中格維持中心＋上下左右五格十字；新增 `node scripts/test-v5.8.5-enemy-vision-balance.js` 鎖定。
- 修改前 CURRENT_HANDOFF 必要命令 207/207 PASS；修改後工作樹 208/208 PASS，299/299 非 history JS 語法、runtime owner 5/53、82 modules／71 CSS external-http 均通過。候選 ZIP fresh extract 的完整 SHA、版本、owner、external-http、299/299 JS 語法與 208/208 必要回歸全部 PASS；寫回此結果後重新封裝最終 ZIP，並再執行保存後驗證。瀏覽器／手機實際接敵節奏與完整人工遊玩：未測試。

# ZeroCase v5.8.4｜HTTP 換版快取失效修正
- 唯一母檔：`ZeroCase_v5.8.3.zip`；v5.8.3／Build 410；SHA-256 `53bb4a09422b06325bfc3f654168902e011e45a7ccd70805d3d5a8c937555cdd`；102,118,315 bytes。
- 根因：v5.8.3 的血條 renderer／CSS 已寫入正式檔案，但 HTTP 入口沿用不帶版本 query 的固定 JS/CSS URL；同一 localhost 網址換 ZIP 後，瀏覽器可能繼續使用舊快取，因此實機看起來完全沒變。
- 修正：82 個 JS 與 71 份 CSS 全部由 `index.html` 使用 `?v=5.8.4` 載入；build manifest 保持 canonical 路徑，發布檢查器會拒絕缺少或過期 token。
- v5.8.3 的三陣營血條、0.55 秒扣血動畫、每 50 HP 刻度程式不重寫；Save schema 16、傷害／AI／武器／地圖與 runtime owner 不變。
- 新增直接回歸：`node scripts/test-v5.8.4-release-cache-busting.js`。Android／Termux 實際瀏覽器 cache 失效與最終畫面仍列未測試，需使用者實機驗收。

# ZeroCase v5.8.3｜三陣營血條／扣血動畫／每 50 HP 刻度
- 正式母檔：`ZeroCase_v5.8.2.zip`，SHA-256 `b593b78b82c65028cae3198ac97c5016f8381bd6d5061cdabbab3580ced18251`，101,988,463 bytes；Parent 5.8.2 / Build 409。
- 正式 Version 5.8.3 / Build 410。玩家與友軍血條為藍色 `#628ac0`；感染者／喪屍為紅色 `#d65454`；敵對人類沿用 v5.8.2 玩家原淺灰 `#cfcfc8`。
- 真實 HP 仍立即 commit；只有 HP bar 顯示寬度在扣血方向以 0.55 秒 ease-out 下降，治療與初次渲染立即同步。每 50 HP 依各單位 max HP 顯示一道內部分隔線。
- Save schema 16、傷害／死亡／AI／武器／地圖、82 external-http modules、71 CSS 與 runtime owner 不變。canonical renderer：`js/terrain/terrain-assets.js`；fallback：`js/core/game-runtime.js`。
- 新增直接回歸：`node scripts/test-v5.8.3-combat-hp-bars.js`。瀏覽器實際動畫觀感、手機觸控與實機畫面：未測試。
- 封裝前最終工作樹：206/206 接手必要命令通過；297/297 非 history JS 語法通過；runtime owner 5／53、82 modules／71 CSS external-http、HTTP 782 請求／203 圖片解碼／34 音訊 metadata 均通過；Save schema 16。

# ZeroCase v5.8.2｜旅館文字重疊／拾取即時變灰／櫃子朝向
- 唯一母檔：ZeroCase_v5.8.1 / Build 408，ZIP SHA-256 75c5455447cb6806b134f660f02f9125239700837314de26eefc0562a3035b84，101791446 bytes。
- 正式 Version 5.8.2 / Build 409；只修本次三項Bug與必要發布同步。
- 旅館單格只顯示一個標籤；有互動點時不疊加靜態名稱，同格多格物件優先使用在本格起始的標籤；普通同格家具顯示最上層名稱。
- 探索拾取先提交完成旗標，再刷新棋盤；最後一項拾取當次立即變灰。部分拾取、背包滿、重複點擊與獎勵owner維持。
- 三樓上排301／302／303衣櫃改朝室內；304／305／306床頭櫃與304矮櫃改朝空地。僅7個rotation，不改位置／占格／素材位元組。
- mapRevision408與Save schema16保持，不重建舊地圖或重置玩家、房門、調查、領取進度。82個HTTP外部模組與71份CSS維持；手機／瀏覽器實際畫面及觸控未測試。
- 直接行為測試修正前實際重現三項失敗，修正後全通過。紀錄與完整回歸詳見docs/hotel-fixes-v5.8.2/。

- 封裝前205/205必要命令、296/296 JS語法、owner／sync／版本／完整SHA通過；獨立審查無Critical／Important。

# ZeroCase v5.8.1｜旅館一至三樓格局與新版繪製資產
- 唯一母檔：ZeroCase_v5.8.0 / Build 407，ZIP SHA-256 7cf1556f154bc0634affcbba5d701270ea9fdcd9856b492262d05ed66efdccd0。
- 正式 Version 5.8.1 / Build 408；附件僅提供格局與 visualPack 2.0.0。三樓層均 20×20；新版物件維持原始尺寸、旋轉及上下樓四格。
- 二樓房務車移至 (9,10)，留出 205 門前通路。20 個空白調查與辦公桌草稿已補完；貝瑞塔與 15 發備彈移至三樓屍體，原行李不再提供槍彈。
- 維持 Save schema 16、既有 region／獎勵／存檔 owner；舊調查與領取旗標、三樓開門進度及電子門發現進度遷移保留。
- HTTP 外部資產模式、82 個模組、71 份 CSS 保留。舊素材與歷史檔案全部保留。
- 封裝前204/204必要命令與295/295 JS語法、版本一致性及完整SHA通過。HTTP根／子路徑782次、203張圖與34份音訊metadata驗證通過。
- Android／Termux 實機、瀏覽器實際畫面與觸控：未測試。驗證與差異詳見 docs/hotel-map/。

# ZeroCase v5.8.0｜Termux／網站外部資產正常化
- 唯一母檔：（ok）ZeroCase_v5.7.11.zip；v5.7.11／Build 406；SHA-256 6d6a828af954d628c4f0f51b426db2e9e29ba105582fe7f4f5b8b1eaceb873de；199,833,187 位元組。
- 正式 Version 5.8.0／Build 407。使用者明確取消內嵌單檔與 content://，只保留 HTTP 入口，不產生第二份版本。
- 182 份不同原始媒體改為外部引用，95 份原樣抽出；71 份靜態 CSS、82 個 JS 順序不變；全部既有素材與歷史保留，上一版四份 metadata 原樣歸檔。
- Save schema 16、owner、API、事件、數值、動畫／音效順序不變。開啟與存檔搬移請讀 docs/TERMUX_使用說明.md。
- 新增直接／負向測試：node scripts/test-v5.8.0-external-assets.js。靜態測試工具只讀真實依賴，不取代 HTTP／實機測試。
- 封裝前驗證：203／203 必要命令、294／294 JS 語法、3／3 額外回歸、完整 SHA、版本閘門與 owner 檢查通過。HTTP 根／子路徑 672 次請求、148 張圖片解碼、34 份音訊 metadata 通過。
- Android／Termux 實機、瀏覽器冷快取啟動、觸控、實際音效與動畫完整流程：未測試。詳細證據見 docs/驗證結果_v5.8.0.json；後續實機驗收項目見 docs/ASSET_NORMALIZATION_V5_8_0.md。

# ZeroCase v5.7.11｜2038 近未來／EDEN 生物學／正式年表補完
- 基準：`ZeroCase_v5.7.10.zip`；母檔 SHA-256 `8b73fb366af34eeaa691bdf96fc1811b8fbbbfaedd4a56fc6b27abcf16e7af3d`，199,758,341 bytes；v5.7.10 / Build 405。
- `WORLD_DESIGN.md` 正式補入 2038 近未來定位、公曆＋內部 Day 0 雙軌、2018～2038 ARC／EDEN 歷史骨架、AI／自動化生技漸進背景、EDEN 植物內生共生微生物基礎、宿主多重負回饋，以及腐植體→腐殖床的完整生命循環。
- 世界科技邊界鎖定為現實可見方向的保守外推；EDEN 是主要歷史分歧變數，不加入無必要未來科幻槍械／城市科技。AI 可加速研究迭代，但不取消安全、臨床與監管驗證。
- 保留未定：ARCADIA 城名、Day 0 精確月／日／季節、Zero Case 第一條離體傳播事件、精確感染窗口、死亡／轉化比例、天然抗性、玩家感染倒數對接。
- Save schema 16；gameplay、感染數值、敵人、武器、地圖、資產、runtime owner、standalone 架構不變。
- 新增直接回歸：`node scripts/test-v5.7.11-near-future-world-timeline.js`。Android `content://`／實體手機因本版無 runtime 行為變更，仍列未測試。
- 發布驗證：201/201 接手必要回歸 PASS；291/291 非 history JS 語法 PASS；runtime owners 5/53 PASS；82-module standalone sync PASS；版本一致性與完整 SHA PASS。

# ZeroCase v5.7.10｜正式基準解析異常修正
- Parent：`ZeroCase_v5.7.9.zip` / Build 404 / SHA-256 `c26ca052149a41b4648f73bbb36b59cb7af86549e569a286f55a3ed1c540395e` / 199,689,346 bytes；正式 Version `5.7.10`／Build `405`。
- 根因：v5.7.9 的版本同步曾誤把 v5.4.10 歷史敘述中的 ``## 正式基準`` 字串當成正式章節，導致新版基準插入歷史段落、真正正式基準仍停留 v5.7.7；舊版 consistency checker 因 regex 未錨定行首而同樣誤抓假區段，因此錯誤回報 PASS。
- 修正：恢復 v5.4.10 歷史敘述、將唯一正式基準同步到 v5.7.10，並將 checker 改為只接受「獨立成行且唯一」的 `## 正式基準` heading；新增回歸鎖定 inline 歷史文字不得被當成 heading、重複 heading 必須失敗。
- Gameplay、數值、敵人、武器、地圖、資產、runtime owner 與 Save schema 16 均不變。Android `content://`／實體手機未測試。
- 修改後驗證：CURRENT_HANDOFF 必要命令 200/200 PASS；290/290 非 history JS 語法 PASS；runtime owners 5/53 PASS；82-module standalone sync PASS；版本一致性與完整 SHA PASS。

# ZeroCase v5.7.9｜背景世界觀正式定調：ARC／EDEN／A.C.R.U.
- Parent：`ZeroCase_v5.7.8.zip` / Build 403 / SHA-256 `01cf37c884ac3cf5718a238f2ffae2bc263965b708c0f1264b82f50fc76dbcc6` / 199,611,409 bytes；正式 Version `5.7.9`／Build `404`。
- `WORLD_DESIGN.md` 正式定調 ASCLEPIUS／ARC、EDEN 自然共生體、第一期再生醫療成功、第二期持續共生、免疫排除工程、零號病例、人體內演化與水平傳播、感染階段、疫情延遲爆發、感染者表型分化、腐殖床生態與 A.C.R.U. 生物安全應變起源。
- 正式公司英文名：`Asclepius Regenerative Corporation`，日常簡稱 `ARC`；A.C.R.U.：`Asclepius Containment & Response Unit`／「阿斯克勒庇俄斯封鎖暨應變部隊」；「滅菌部隊」保留為疫情後俗稱。
- ARCADIA 城市名、精確感染時間、死亡／轉化比例、天然抗性與玩家感染死亡倒數對接明確保留未定，不自行補完。
- 本版只修改世界觀／發布文件與正式版本識別同步；Save schema 16、gameplay、敵人數值、感染數值、runtime owner、82 standalone 模組架構不變。
- 發布前驗證：199/199 接手必要命令 PASS，0 FAIL／0 SKIP；289 個非 history JS 語法、runtime owner 5／53、82 standalone、版本一致性與完整 SHA PASS。Android `content://`／手機實機維持未測試。

# ZeroCase v5.7.8｜腦震盪／軀幹重傷專用狀態圖示
- Parent：`ZeroCase_v5.7.7.zip` / Build 402 / SHA-256 `9d171f3f6aee8ccf8e79b18c836de281150a395650ed92fd8844b2c79a205bdf` / 187,317,107 bytes；正式 Version `5.7.8`／Build `403`。
- 使用者提供的腦震盪與軀幹重傷原圖僅做黑底透明化處理，不重繪；正式資產為 `assets/status/head-injury.png`、`assets/status/torso-injury.png`，PNG alpha 背景為真透明。
- `ZERO_CASE_STATUS_ASSETS` 新增 `headInjury`／`torsoInjury` 專用內嵌 PNG，狀態詳情與 Android `content://` standalone 不依賴外部相對路徑。
- 戰鬥狀態欄補上軀幹重傷與腦震盪圖示；腦震盪顯示既有剩餘回合數。傷勢數值、流血、治療、Save schema 16 均不變。
- 直接回歸：`node scripts/test-v5.7.8-injury-status-assets.js`。Android `content://` 與手機實際狀態欄仍需實機驗證。
- v5.3.352 已授權退役的 `_BACKUP_V5_3_159_TURN_BANNER` 工作快照維持退役狀態；本版不新增或恢復任何 `_BACKUP_*`。

# ZeroCase v5.7.7｜流血疊層／3 回合腦震盪／狀態層數羅馬數字
- Parent：`ZeroCase_v5.7.6.zip` / Build 401 / SHA-256 `948aff95c12642b305e5906be87f96c3758cdb5a7b8773e811ca114e10e9d8ef` / 187,246,217 bytes；正式 Version `5.7.7`／Build `402`。
- 流血固定 5 回合、最高 V 層，每層每回合 -8 HP；再次觸發 +1 層並刷新 5 回合，V 層只刷新。繃帶一次清除全部流血並解除軀幹重傷。
- 頭部重傷改為 3 回合腦震盪；再次觸發只刷新 3 回合，倒數結束自動解除。
- 疊層型狀態名稱以羅馬數字表示層數，回合維持阿拉伯數字；一般傷害不再獨立隨機流血，四部位重傷僅軀幹建立流血，既有明確特殊流血來源保留。
- Save schema 16；v15 流血向後相容為 I 層，舊頭部重傷承接 3 回合。直接回歸：`node scripts/test-v5.7.7-bleeding-concussion-stack-ui.js`。Android `content://` 與完整實機流程未測試。
- 發布前驗證：197/197 接手必要命令 PASS，0 FAIL／0 SKIP；287 個非 history JS 語法、runtime owner 5／53、82 standalone、版本一致性 PASS；既有檔案修改 68、上一版 4 個 current metadata 同 bytes 歸檔、新增 9、實質刪除 0。

# ZeroCase v5.7.6｜四部位傷勢框架／四部位身體裝備欄
- Parent：`ZeroCase_v5.7.5.zip` / Build 400 / SHA-256 `50a42761bea7792cf01f847a2e964f703f5e169e4a5af91bec178a586ee120dd` / 187,175,821 bytes；正式 Version `5.7.6`／Build `401`。
- 玩家維持單一 HP；重傷部位擴充為手／腳／軀幹／頭部。手傷與腳傷由 hard disable 改為對應 action AP +1，止痛藥期間暫時壓制；軀幹重傷加劇出血；頭部重傷使玩家視野 -2、玩家遠程命中 -15%。
- 身體裝備欄正式為頭部／軀幹／手部／腳部，近戰與槍械欄維持；本版不加入護甲耐久、吸收或防護數值。
- Save schema 15；舊 chest／legs 存檔向後相容投影至 torso／feet。直接回歸：`node scripts/test-v5.7.6-injury-body-equipment.js`。Android `content://` 與完整實機流程未測試。

## ZeroCase v5.7.5｜老獵人彈倉／資訊隱私／破甲真實傷害／準心微調
- Parent：`ZeroCase_v5.7.4.zip` / Build 399 / SHA-256 `f19fab17e0f7d99added52fb676414a59e63750078d5e11aa806388975976b93` / 187,107,374 bytes；正式 Version `5.7.5`／Build `400`。
- 老獵人 Model 70 敵方容量改為正式 5 發，空槍時一次裝滿；每次射擊消耗 1 發，彈倉歸零才再裝填。玩家 Model 70 裝填規則不變。
- 老獵人位於玩家目前視野外時，裝填／武器操作不寫入玩家戰鬥紀錄；後台狀態照常更新。
- Model 70 armorPiercing 對老獵人命中傳入 trueDamage，跳過現有 guard／cover 減傷；本版不新增玩家護甲血量、耐久、減傷 owner 或 save 欄位。
- 白色分離十字準心維持 1px 線寬、2px 中央點、中心 gap 與整體尺寸，只將四段線長由 34% 縮為 28%。
- Save schema 14。直接回歸：`node scripts/test-v5.7.5-oldhunter-magazine-privacy-true-damage.js`。Android `content://` 最終準心視覺與實際戰鬥節奏仍需實機驗收。
- 發布前驗證：195/195 接手必要命令 PASS，0 FAIL／0 SKIP；285 個非 history JS 語法、runtime owner 5／53、82 standalone、版本一致性與完整 SHA PASS。

# ZeroCase v5.7.4｜棋盤內狙擊線／細白色準心
- Parent：`ZeroCase_v5.7.3.zip` / Build 398 / SHA-256 `b830b89b742e016ba6e370e883d5f85e1664ebd2162a4c027c7cbe20d1867612` / 187,040,435 bytes；正式 Version `5.7.4`／Build `399`。
- 修正敵方 AIMING 紅線座標 containing block：紅線只在棋盤座標空間繪製並由 gridViewport 裁切，不得延伸至戰鬥紀錄／Survivor HUD。
- 玩家白色分離十字準心維持 v5.7.3 整體尺寸與中央 2px 白點，四段線由 2px 縮為 1px。
- Save schema 14、AI、LOS、射程、傷害與武器數值不變。直接回歸：`node scripts/test-v5.7.4-aim-laser-board-clip.js`。Android `content://` 最終視覺仍需實機驗收。
- 發布前驗證：194/194 接手必要命令 PASS，0 FAIL／0 SKIP；284 個非 history JS 語法、runtime owner 5／53、82 standalone、版本一致性通過。Android `content://` 棋盤裁切與 1px 準心線仍為未測試。

# ZeroCase v5.7.4｜瞄準 UI 尺寸／迷霧射線／資訊隱私
- 玩家白色分離十字準心放大，中心白點縮為 2px；敵方狙擊紅線即使瞄準者位於迷霧內仍顯示方向，但不揭露敵人本體。
- 移除老獵人射線切斷／鎖定解除等後台戰鬥紀錄；玩家只看 UI 判斷。
- Save schema 14、武器／AI 數值不變。直接回歸：`node scripts/test-v5.7.3-aim-ui-fog-privacy.js`。Android `content://` 實際像素仍需實機驗收。

# ZeroCase v5.7.2｜玩家白色分離準心／老獵人紅色瞄準線

- Parent：`ZeroCase_v5.7.1.zip` / Build 396 / SHA-256 `9d905c7f89b0b074428fa69d449eec183a1931453b676d747cc68389b6e50fd6` / 186,949,436 bytes；正式 Version `5.7.2`／Build `397`。
- 玩家瞄準敵人改為白色中心點＋四段分離十字準心；老獵人 AIMING 保留玩家紅色準鏡，並增加敵人至玩家的 1px 紅色 LOS 線。LOS／7 格失效後兩者於 render 消失。
- Save schema 14、武器／AI 數值不變。直接回歸：`node scripts/test-v5.7.2-aim-crosshair-laser.js`。Android `content://` 實際像素仍需實機驗收。
- 發布前驗證：192/192 接手必要命令 PASS，0 FAIL／0 SKIP；282 個非 history JS 語法、runtime owner 5／53、82 standalone、版本一致性通過。Android `content://` 仍為未測試。

# ZeroCase v5.7.1｜瞄準回饋／老獵人預裝填／玩家 HP 即時同步

- 唯一母檔：`ZeroCase_v5.7.0.zip`，SHA-256 `673e7234eb8d852ec146ab7736bb163279f409ec055669c85089f6ab14db77b9`，186,882,741 bytes；正式 Version `5.7.1`／Build `396`。
- 玩家瞄準敵人為黑色既有瞄準鏡；老獵人 AIMING 時玩家身上為紅色同款瞄準鏡。移除大型中央警告；LOS／7 格有效範圍失效後 render 即不再顯示。
- 老獵人 Model 70 在 reloading／無可射擊彈藥時優先完成既有裝填，再建立新的 AIMING。
- 玩家受傷在 canonical HP commit 後立即 render HP HUD／mini bar，再播放既有浮字／音效與後續 phase。
- Save schema 14、傷害／射程／Enemy Perception 數值不變。直接回歸：`node scripts/test-v5.7.1-combat-target-feedback.js`。Android `content://` 實際 UI／動畫節奏仍需實機驗收。
- 發布前驗證：191/191 接手必要命令 PASS，0 FAIL／0 SKIP；281 個非 history JS 語法、runtime owner 5／53、82 standalone、版本一致性通過。Android `content://` 實機項目仍為未測試。

# ZeroCase v5.7.0｜Enemy Perception／陣營情報系統
- Parent：`ZeroCase_v5.6.2.zip` / Build 394 / SHA-256 `8351efeee177be2f9519c98f74b8072f65c67f58e77226497f25f4ba1fe504f7` / 186812010 bytes。
- 修復 v5.4.1 歷史 Release Identity 測試硬編碼舊版造成的 baseline 漏洞：改驗證現行 semver／Build／parent／ZIP／BUILD_VERSION 與正式 version-consistency invariant，不再把特定舊版當永久真值。
- Enemy Perception 與玩家 Fog 分離；9 種敵人取得獨立 vision/hearing/memory。感染者強聽覺＋局部騷動傳播，人類具最後目擊情報與 7 格隊友通報。
- 老獵人：8 格發現／搜索、7 格確認；確認後先瞄準一個敵方行動並顯示玩家警告 UI，下一次行動重新驗證 LOS／射程後才射擊。
- save schema 14 不變；感知、聽覺、情報與瞄準皆為 combat transient。
- 新增直接回歸：`node scripts/test-v5.7.0-enemy-perception.js`。Android `content://` 的瞄準 UI、20×20 實際感知節奏與聲音壓力仍需使用者實機驗收。

# ZeroCase v5.6.2｜20×20 Grid explicit track 修正
- Parent：`ZeroCase_v5.6.1.zip` / Build 393 / SHA-256 `7d77c9a453e1a0edac6b68402fda05e69ddaab69171029b47a4de95f5ad317d2` / 186746177 bytes。
- 使用者 Android `content://` 實機證實 v5.6.1 仍失敗：20×20 資料為 400 格，但後段列被壓成細條。
- 根因補正：legacy CSS 仍以 `!important` 固定 15×15 grid tracks；v5.6.1 雖動態設定 20×20 tracks，卻使用非-important inline property，因此被 CSS `!important` 擋下，後 5 列成為 implicit auto rows。
- 修正：Terrain 與 combat-map-pan 以 inline `important` 明確設定當前 rows/cols 的 grid-template-columns/rows，確保 20×20 全部 400 格皆為 explicit tracks。
- 新增直接回歸：`node scripts/test-v5.6.2-variable-board-explicit-tracks.js`。Android `content://` 最終像素仍需使用者實機驗收。
- 封裝前驗證：189/189 接手必要命令通過，0 FAIL／0 SKIP；全部 JS 語法、runtime owner、82 standalone、版本一致性與完整 SHA 通過。
- 第一輪 ZIP 候選 fresh extract：完整 SHA、版本閘門、runtime owner、82 standalone、專項回歸與 189/189 接手必要命令全部通過，0 FAIL／0 SKIP；本結果寫回後重新封裝最終 ZIP。



# ZeroCase v5.6.1｜20×20 棋盤等尺寸渲染修正

- Parent：ZeroCase_v5.6.0.zip / Build 392 / SHA-256 `e3a9bb65c3774034f4e52f9c2faa75124e4e70ecacff59067ebbca4840f95cef` / 186679961 bytes。
- 修正使用者 Android 實機發現的 20×20 棋盤後續列被壓縮成細條：根因為歷史 responsive CSS 的 `300%!important` 與 combat-map-pan 的 15×15／300% 假設覆蓋 v5.6.0 動態 400% 尺寸。
- Terrain 與 combat-map-pan 現在均依目前 rows/cols 與固定 5×5 viewport 設定 grid 尺寸；20×20 為 400%×400%，15×15 authored map 仍為 300%×300%。
- 新增直接回歸：`node scripts/test-v5.6.1-variable-board-render-size.js`；修正前可重現失敗，修正後通過。Android `content://` 最終像素與拖曳手感仍需實機驗收。
- 封裝前驗證：188/188 接手必要命令通過，0 FAIL／0 SKIP；278 個 JS 語法、runtime owner 5／53、82 standalone、版本一致性與完整 SHA 通過。

# ZeroCase v5.6.0｜可變尺寸棋盤／20×20 隨機戰鬥

- 直接母檔：`ZeroCase_v5.5.0.zip`，SHA-256 `b79b8394f57328a3e1aff2ed1fcb99cec15291c2f5d2b5e669a7c8649c98cdd9`，186,609,951 bytes；正式 Version 5.5.0／Build 391。
- Terrain 棋盤改為每張 map 的 `rows`／`cols`；程序式隨機戰鬥預設 20×20／400 格，既有 authored 15×15 地圖完整保留。Camera、Fog、Noise／Alarm reinforcement 與 grid renderer 均改讀 map dimensions。
- 5×5 手機戰鬥 viewport 不變；20×20 grid canvas 為 400% × 400%，因此單格視覺／觸控尺寸維持原比例，不把整張棋盤縮進螢幕。
- 快速測試入口改為「快速測試：20×20 新版隨機地圖」，直接啟動 mixed 20×20 random combat，方便實機驗收。
- save schema 維持 14；region map rows/cols 向後相容，舊資料預設 15×15。
- 新增直接回歸：`node scripts/test-v5.6.0-variable-board-random-test.js`。Android `content://`、手機單格大小／拖曳、20×20 節奏與完整實機遊戲流程仍需實機驗收。
- 封裝前驗證：1,296 檔／277 JS／82 standalone；187／187 接手必要命令、全部 JS 語法、runtime owner 5／53、standalone 同步與版本閘門通過，0 FAIL／0 SKIP；最終 ZIP fresh extract 後仍須重新驗證。
- 第一輪封裝候選 fresh extract：完整 SHA、版本閘門、runtime owner、82 standalone、277 JS 語法與 187／187 接手必要命令全部通過，0 FAIL／0 SKIP；本結果寫回後重新封裝為最終 ZIP。

# ZeroCase v5.5.0｜戰鬥聲音／警報捷徑／迷霧鏡頭

- 直接母檔：`ZeroCase_v5.4.18.zip`，SHA-256 `0bed8c2f5e660e0304ccf4635ab99b26e1d19eff923a03c4d9dfb754f9cda5d3`，186,536,824 bytes；正式 Version 5.4.18／Build 390。
- 新增 canonical `js/combat/noise-system.js`：玩家移動、近戰與槍械產生 Noise Event；槍械噪音由 Weapon Registry `combat.noise` 擁有，牆體造成聽覺衰減。
- 不可見敵人不再由 cinematic camera 揭露精確位置，也不再全知追蹤玩家；只依兩回合內最後聽到的聲源調查。玩家只能收到「北方／南方／東側／西側／附近」等模糊聽覺回饋。
- 一般噪音不生成敵人；隨機地圖可在既有牆體產生 `alarmDoor` 風險捷徑，強開後移除牆體並觸發區域警報，4～7 名感染者從合法地圖邊界分散增援。
- save schema 維持 14；Noise／heard slot／alarm triggered 均為戰鬥 transient state。standalone 由 81 增為 82 模組。
- 新增直接回歸：`node scripts/test-v5.5.0-noise-alarm-camera.js`。Android `content://`、手機實際鏡頭／聲音方向感／警報戰鬥節奏仍需實機驗收。
- 差異稽核：母檔 1,285 檔；新版 SHA 文件完成後 1,291 檔；90 個既有檔案為功能／版本同步預期修改，上一版 4 個 current metadata 同 bytes 歸檔，新增本版 6 個正式內容／metadata，實質刪除 0。276 個 JS 語法、runtime owner 5／53、82 standalone 與版本一致性已通過。
- 封裝候選 fresh extract 已完成：完整 SHA、release gate、owner、82 standalone 與 CURRENT_HANDOFF 186／186 條必要命令通過，0 FAIL／0 SKIP；最終 ZIP 於本文件寫回後重新封裝並再驗。

# ZeroCase v5.4.18｜戰鬥浮字 0.7 秒統一

- 直接母檔：`ZeroCase_v5.4.17.zip`，SHA-256 `4659e443a9de0edd47136a60bdbbe6cf397c0050fba546c16d798c46ff84dd58`，186,472,430 bytes；正式 Version 5.4.17／Build 389。
- 玩家回血／受傷與敵人受傷浮字由 1.2 秒統一縮短為 0.7 秒；cinematic hit pause 與既有 float settle barrier 同步跟隨 700ms。
- 逐發命中節奏、動態血條、pending death／整段攻擊完成後才正式死亡、霰彈聚合、傷害／AP／AI／save schema 14 全部不變。
- 新增直接回歸：`node scripts/test-v5.4.18-combat-float-700ms.js`。Android `content://` 實際 0.7 秒節奏仍需實機驗收。

# ZeroCase v5.4.17｜整段攻擊完成後才正式死亡

- 直接母檔：`ZeroCase_v5.4.16.zip`，SHA-256 `404fb55c494d14da868474dc968cd7bff4114aeb56bde7b823d907feceed0af3`，186,407,763 bytes；正式 Version 5.4.16／Build 388。
- 致死命中仍即時把 HP／血條降到 0，但 15×15 正式 terrain renderer 改用 pending-death visual projection，整段攻擊、最後浮字與 cinematic settle 前不得因 `hp <= 0` 移除敵人圖標。
- 死亡音效、擊殺計數、戰利品與「倒下了」紀錄也延後到 sequence settle 後的單一 commit；攻擊 cinematic 只能 queue pending death，不得中途正式提交。
- 逐發傷害節奏、1.2 秒浮字、霰彈聚合、傷害／AP／AI／save schema 14 不變。新增直接回歸：`node scripts/test-v5.4.17-enemy-death-sequence-commit.js`。Android `content://` 實際重量感仍需實機驗收。

# ZeroCase v5.4.16｜死亡視覺延後提交／命中血條同步

- 敵人受到致死傷害時 HP 與血條仍在該次命中即時降到 0，但角色圖標保留至攻擊浮字與 cinematic 完整 settle 後才移除，避免死亡結果在演出途中提前揭露。
- 既有逐發傷害浮字、1.2 秒浮字、霰彈聚合、傷害／AP／AI／save schema 14 不變。
- 新增直接回歸：`node scripts/test-v5.4.16-enemy-death-visual-commit.js`。Android `content://` 實際動畫節奏仍需實機驗收。

# ZeroCase v5.4.15｜戰鬥浮字 1.2 秒統一／連發命中節奏
- 直接母檔：`ZeroCase_v5.4.14.zip`，SHA-256 `dc9400c882a343b20680d2cc6d4f8d0c40f3257dcc5248e7a9741f00ae97294e`，186,279,123 bytes；正式 Version 5.4.14／Build 386。
- 玩家回血、玩家受傷與敵人受傷浮字統一為 1.2 秒；角色頭頂 anchor、大小、顏色與上飄樣式不變。
- MP5／FAL 連發傷害改在各發實際 VFX 命中節奏逐發結算並立即顯示浮字，不再整串動畫結束後一次補顯示；phase lock 仍等待最後浮字完成。
- 霰彈維持單次扳機的 pellet 傷害聚合成一個總傷害浮字，本版不改霰彈表現。傷害、命中、彈藥、AP、AI 與 save schema 14 不變。
- 新增直接回歸：`node scripts/test-v5.4.15-combat-float-rhythm.js`。封裝前 182/182 接手必要 Node 命令通過；Android `content://` 的實際連發節奏仍需使用者實機驗收。

# ZeroCase v5.4.14｜戰鬥演出完成後才切換階段
- 直接母檔：`ZeroCase_v5.4.13.zip`，SHA-256 `c630d11be2013d38c3fddfbc0fea1aa58508b2de6e3d87bdee846b163fa5f487`，186,214,867 bytes；正式 Version 5.4.13／Build 385。
- 依使用者實機錄影，攻擊／受擊後鏡頭或下一階段切換早於浮字動畫結束，造成浮字視覺位置相對角色跑掉。
- 本版只增加共用 combat-float settle deadline：玩家攻擊、敵人攻擊與砲擊若產生浮字，必須等該批浮字完整結束後才進入下一 phase／action／鏡頭切換。
- 角色頭頂 anchor、玩家 1.8 秒／敵人 1.1 秒浮字、顏色、大小、複數浮字、傷害／回血、AP、AI、save schema 14 均不變。
- 新增直接回歸：`node scripts/test-v5.4.14-combat-phase-animation-lock.js`。Android `content://` 的最終攻擊／受擊動畫節奏仍需使用者實機重驗。
- 封裝前驗證：180/180 接手必要 Node 命令、270 個 JS 語法、runtime owner 5/53、81 standalone、版本一致性與完整 SHA 通過。

# ZeroCase v5.4.13｜玩家回血／受傷浮字改至角色頭頂
- 直接母檔：`ZeroCase_v5.4.12.zip`，SHA-256 `d0bc8f0005c1d16e9d6806493349c876cc72631cce860488dad0eefea42e027f`，186,151,179 bytes；正式 Version 5.4.12／Build 384。
- 依使用者實機驗收，v5.4.12 其他浮字行為維持；只把玩家回血／受傷 `+N/-N` anchor 從 HUD `#cHp` 改為棋盤 `.playerUnit` 立繪 top-center，與敵人頭頂傷害浮字共用 `combatUnitHeadPoint()` 幾何來源。
- 顏色、大小、1.8 秒玩家動畫、實際 HP 差額、複數浮字、敵人浮字、傷害／回血／AP／AI／save schema 14 全部不變。
- 新增直接回歸：`node scripts/test-v5.4.13-player-float-head-anchor.js`；封裝前／fresh extract 必須完成 180/180 接手命令、269 個 JS 語法、owner、81 standalone、版本與完整 SHA。Android `content://` 最終頭頂像素位置仍需使用者實機重驗。

# ZeroCase v5.4.12｜戰鬥浮字獨立 Overlay 實機修正
- 直接母檔：`ZeroCase_v5.4.11.zip`，SHA-256 `ceaced7feacf5d2841bb172d47bba43a0c7eafc314b769affefe60b5aeb62a92`，186,087,020 bytes；正式 Version 5.4.11／Build 383。
- 使用者 Android 實機錄影確認玩家／敵人傷害事件皆有結算，但浮字不可見；本版將兩者移到直接掛於 `document.body` 的獨立 fixed `#combatFloatLayer`，避免 HUD／棋盤 overflow 與 `.combatFx` 樣式衝突。
- 玩家正負 HP 浮字使用 `#cHp.getBoundingClientRect()` top-center，固定在 `200/200` 中央上方；敵人傷害使用 `.enemyUnit` 立繪 top-center。既有顏色、實際 HP 差額與動畫時間不變。
- 新增直接回歸：`node scripts/test-v5.4.12-combat-float-overlay.js`；Android `content://` 最終像素位置仍需使用者實機重驗。
- 封裝前驗證：接手必要 Node 命令 179／179 通過；268 個 JS 語法、runtime owner 5／53、81 模組 standalone、版本一致性與完整 SHA 通過。

# ZeroCase v5.4.11｜戰鬥浮字實機定位修正
- 直接母檔：`ZeroCase_v5.4.10.zip`，SHA-256 `0d735eda28d4e5e66b081b13e82b3a625bb93a7c6ba76d4746b4d025728d006b`，186,023,748 bytes；正式 Version 5.4.10／Build 382。
- 使用者實機錄影確認：HP 正負浮字目前以「❤️ + HP 數字」整組置中而偏位；敵人傷害 popup 使用棋盤格中心固定偏移，未落在敵人頭頂。
- 本版 HP 浮字改以 `#cHp` 數字本身作 anchor，固定在 `200/200` 類數字正中央上方；敵人傷害 popup 改以目標敵人實際渲染立繪／unit 的 top-center 作 anchor，再由同一位置向上浮。
- 傷害、回血量、1.8 秒玩家 HP 動畫、戰鬥規則、AP、敵人資料與 save schema 14 均不變。
- 新增直接回歸：`node scripts/test-v5.4.11-combat-float-anchors.js`。Android `content://` 的最終像素位置仍需使用者實機重驗。
- 發布前驗證：接手必要 Node 命令 178／178 通過；267 個 JS 語法、runtime owner 5／53、81 模組 standalone、版本一致性與完整 SHA 通過。

# ZeroCase v5.4.10｜發布鏈防呆／戰鬥 HP 浮字修正
- 直接母檔：`ZeroCase_v5.4.9.zip`，SHA-256 `69e69b8f383535c1450a393128a6844abbdb71435f64e940dfb29270a63b37a1`，185,959,814 bytes；母檔實際 identity 為 v5.4.9 / Build 381 → Parent v5.4.8 / Build 380。
- 已知母檔異常：v5.4.9 `CURRENT_HANDOFF.md` 的「正式基準」殘留 Build 380／Parent v5.4.7；本版經使用者明確授權進行修復，不把該異常宣稱為修改前 baseline 通過。
- 防呆：版本一致性閘門改為解析 `## 正式基準` 區段並交叉檢查 Version／Build／Parent ZIP／SHA／size；同時保留 release target ZIP 驗證。

## v5.3.337 MP5 standalone VFX 內嵌修正
- 目前版本：`ZeroCase_v5.3.345`
- 前一版本／本次唯一母檔：`ZeroCase_v5.3.335.zip`；母檔 ZIP SHA-256 `bd03d69b0bd5c49273c553700c87b02a3b27a3d0e3430ed4ce56805c7bd1730c`。
- Android `content://` 實機回報 v5.3.335 MP5 projectile 顯示破圖；確認原因為兩張新 MP5 VFX PNG 雖存在完整專案，但 standalone builder 未將其轉為 data URI，`index.html` 仍引用相對 `assets/vfx/mp5/...` 路徑。
- `scripts/build-standalone.js` 新增正式 MP5 VFX PNG embed owner：`mp5_projectile.png`、`mp5_muzzle.png` 在 standalone 建置時轉為 `data:image/png;base64,...`。
- 模組版 `js/core/game-runtime.js` 仍維持正式外部資產路徑；只有 standalone 產物內嵌，不建立第二套 gameplay/VFX 邏輯。
- 新增 `node scripts/test-v5.3.336-mp5-standalone-vfx-embed.js`，鎖定 builder 必須管理兩張 PNG、standalone 不得殘留兩個裸 runtime 路徑、且兩張圖都必須成為 PNG data URI。
- MP5 五連發、29～41／發、95ms cadence、散射、彈丸尺寸／速度、命中率、耗彈、LOS、高地、音效、彈殼、傷害紀錄、save 與 Beretta VFX 全部不變。
- Android `content://` 最終是否不再破圖仍需使用者實機驗收；程式層只驗證 standalone 已自包含兩張 VFX。
- 修改後發布前驗證：handoff 132/132 PASS；JS 語法 215/215；runtime owner 5/47；standalone 76 modules sync PASS。

## v5.3.335 MP5 專用射擊 VFX 資產
- 目前版本：`ZeroCase_v5.3.335`
- 前一版本／本次唯一母檔：`ZeroCase_v5.3.334.zip`；母檔 ZIP SHA-256 `93cd20fddc36a1b3a2aeb691c60f33e89f9a6e00dfab7bee0f868acf050afa2d`。
- 依使用者 Android 實機錄影與後續確認，v5.3.334 的 CSS 圓點彈丸仍不像真正槍彈；本版改為 MP5 專用透明 PNG 射擊 VFX 資產。
- 新增 `assets/vfx/mp5/mp5_projectile.png`：單顆 9mm 高速短彈影，只有短尾光，不包含多顆彈丸或長距離 tracer。
- 新增 `assets/vfx/mp5/mp5_muzzle.png`：MP5 專用緊湊槍口焰；MP5 不再借用 Beretta `pistol_muzzle`／`pistol_bullet` 視覺素材。
- `playMp5BurstFx()` 每一發建立一個 `<img>` projectile；shots 仍精確控制 5／4／3／2／1 顆，95ms cadence 不變；每顆有小幅隨機散射，生命週期 64～82ms，短於下一發建立時間。
- MP5 五連發、29～41／發、命中率、耗彈、LOS、高地、傷害紀錄、音效、彈殼、save 與 Beretta VFX 全部不變。
- 新增 `node scripts/test-v5.3.335-mp5-dedicated-vfx-assets.js`；v5.3.334 clarity test 更新為跨版本視覺不變量檢查，不再強制舊 CSS pellet 實作。
- Android `content://` 實際彈丸外觀、亮度、速度、散射與手機肉眼五發辨識度仍須使用者實機驗收。
- 修改後正式 handoff 回歸：131/131 PASS；JS 語法 214/214、runtime owner 5/47、standalone 76 modules 同步通過。

## v5.3.334 MP5 手機實機彈丸辨識度
- 目前版本：`ZeroCase_v5.3.334`
- 前一版本／本次唯一母檔：`ZeroCase_v5.3.333.zip`；母檔 SHA-256 `d3b87a4281bbbec27da1f49f1868bbbf57368840decfccda58f3b107aa1a7b19`。
- 依使用者 Android `content://` 實機錄影修正 MP5 五發仍視覺重疊成亮線的問題。
- `playMp5BurstFx()` 改為 3～5px 圓形短彈丸；不使用 pistol bullet sprite／tracer；散射改為相對射擊方向的垂直隨機偏移。
- 單顆 projectile 生命週期 58～78ms，固定短於 95ms burst cadence，確保上一顆在下一發建立前移除；shots 仍精確控制 5／4／3／2／1 顆。
- 戰鬥數值、傷害紀錄、命中率、耗彈、音效、彈殼、save、Beretta VFX 均不變。
- 新增 `node scripts/test-v5.3.334-mp5-mobile-projectile-clarity.js`。
- Android 實機最終觀感仍須使用者驗收。
- 修改後正式 handoff 回歸：130/130 PASS；JS 語法、runtime owner 5/47、standalone 76 modules 同步通過。

## v5.3.333 MP5 五顆獨立彈丸／完整命中傷害紀錄
- 目前版本：`ZeroCase_v5.3.333`
- 前一版本／本次唯一母檔：`ZeroCase_v5.3.332.zip`
- 母檔 ZIP SHA-256：`33ec3e04726adcac4ec171e685aa0ab26cf37bc8a1f3a7ff94a6e867f15d25dd`。
- 正式完整 ZIP：`ZeroCase_v5.3.333.zip`；正式入口：根目錄 `index.html`。
- MP5 戰鬥紀錄的總傷害改為累計每個成功命中的 29～41 傷害擲骰；未受技能倍率影響時，5 發全中必為 145～205。敵人實際 HP 仍只扣到 0，死亡後後續成功命中仍計入命中數與擲骰總傷害。
- MP5 飛行彈丸不再使用 `pistol_bullet` sprite；每發建立一個單一短橢圓 DOM projectile，依 shots 只建立 5／4／3／2／1 個飛行物件，避免素材尾跡造成十幾發錯覺。
- 每發保留小幅隨機散射與 95ms cadence；命中率、LOS、29～41／發、30 發彈匣、音效、彈殼、save 與 Beretta VFX 不變。
- 新增專項：`node scripts/test-v5.3.333-mp5-five-projectile-damage.js`。
- 未實機測試：Android `content://`、手機實際五顆 projectile 辨識度、亮度、散射幅度與完整手機流程。

## v5.3.332 MP5 五連發續射命中／散射彈道
- 目前版本：`ZeroCase_v5.3.332`
- 前一版本／本次唯一母檔：`ZeroCase_v5.3.331.zip`
- 母檔 ZIP SHA-256：`964a12dfb7a9f075c9ea2b492e8f0dd8583f1e5cdb310054be19c2016fa42460`；177,738,733 bytes；母檔 946 檔／210 JS／76 standalone modules，內部 SHA 944／944 通過。
- 正式完整 ZIP：`ZeroCase_v5.3.332.zip`；正式入口：根目錄 `index.html`。
- MP5 物品詳情已改為正確的五連發文字：`固定以五連發射擊，每發獨立判定命中與傷害。`
- MP5 五連發現在採用新的命中統計規則：一旦扣下扳機，1～5 發都各自完成命中擲骰；若敵人在前幾發死亡，後續成功命中仍計入「命中 X 發」，但不再對已死亡目標追加 HP 傷害。
- `playMp5BurstFx()` 仍只使用 `pistol_bullet` 第 1 幀，但改為更緊的中央短彈頭裁切，並依實際 shots 建立 5／4／3／2／1 顆 visible projectile。
- MP5 projectile 改為從同一槍口出發、朝目標附近略有差異的終點飛行；每發加入小幅隨機散射，避免五顆完全重疊成同一直線。散射只影響視覺，不影響命中率、LOS、傷害、高地或任何實際判定。
- 30 發彈匣、1～6 格命中率 95%／88%／78%／65%／50%／35%、29～41／發、射程 6、95ms burst cadence、共用 9×19mm 備彈、獨立 loaded magazine、MP5 專用 SFX／彈殼排程與 save schema 12 均不變。
- 正式 owner 不變：MP5 戰鬥數值由 `js/weapons/weapon-registry.js` 管理；canonical cinematic 攻擊由 `js/combat/cinematic-camera.js` 消費 Registry；fallback 攻擊與 MP5 專用 VFX 由 `js/core/game-runtime.js` 管理；standalone 由 `build/standalone-modules.json`＋`scripts/build-standalone.js` 生成。
- 新增專項：`node scripts/test-v5.3.332-mp5-burst-followthrough.js`，鎖定五連發文字、死亡後續發命中計數與散射彈道。
- 已知限制／未實機測試：Android `content://`、手機實際 projectile 大小／裁切／亮度／五發辨識度、手機版面、觸控、地圖拖曳、長按／拖放、實際喇叭音效／彈殼 timing 與完整遊戲流程。程式測試不得視為上述實機項目已通過。

## v5.3.331 MP5 五連發／短彈丸視覺
- 目前版本：`ZeroCase_v5.3.331`
- 前一版本／本次唯一母檔：`ZeroCase_v5.3.330.zip`
- 正式完整 ZIP：`ZeroCase_v5.3.331.zip`
- MP5 固定 burst 由 3 發改為 5 發；彈匣剩 1～4 發時只射出剩餘彈數。每發傷害改為 29～41（35±6），仍逐發獨立命中、逐發獨立傷害。
- MP5 `playMp5BurstFx()` 只使用 `pistol_bullet` 第 1 幀，裁切中央彈頭／短尾；依實際 shots 建立 5／4／3／2／1 顆 projectile。貝瑞塔完整 `playGunFx()` 不變。
- 實機 Android content://、手機實際 VFX 節奏與音訊同步仍未測。

## v5.3.330 MP5 三連發可見彈丸數量一致性
- 目前版本：`ZeroCase_v5.3.330`
- 前一版本：`ZeroCase_v5.3.329`
- 正式完整 ZIP：`ZeroCase_v5.3.330.zip`
- 本版只修 MP5 射擊 VFX：一次 burst 只建立實際 shots 數量的可見彈丸與槍口火光；3／2／1 發分別只顯示 3／2／1 顆。
- 不再以完整 `playGunFx()` 疊加三次；MP5 改由專用 `playMp5BurstFx()` 統一主戰鬥與 fallback 視覺。
- 傷害 39～51／發、命中統計、耗彈、95ms 節奏、SFX、彈殼、LOS、高地、手傷、save schema 均不變。
- 新增 `scripts/test-v5.3.330-mp5-projectile-vfx.js`；無刪除。
- 實機 Android content://、手機實際 VFX 節奏與音訊同步仍未測。

## v5.3.329 MP5 命中／傷害紀錄一致性
- 目前版本：`ZeroCase_v5.3.329`
- 前一版本：`ZeroCase_v5.3.328`
- 正式完整 ZIP：`ZeroCase_v5.3.329.zip`
- 本版只修 MP5 三連發：目標若被前一發擊倒，後續既定射擊仍耗彈並播放 SFX/VFX，但不再把未進入傷害結算的後續命中擲骰計入戰鬥紀錄的「命中 X 發」。
- MP5 39–51/發、命中率、30 發彈匣、三連發、95ms、LOS/高地/手傷、音效與資產均不變。
- 新增 `scripts/test-v5.3.329-mp5-hit-accounting.js`；無刪除。
- 實機 Android content://、觸控與音訊聽感未測。

# 《零號病例》目前交接狀態

## v5.3.329 門音效／MP5 統一
- 基準：`ZeroCase_v5.3.327.zip`。
- 門開／關音效由使用者提供的同一素材拆分並接入 Region System 正式門事件。
- MP5 使用既有 `assets/weapons/mp5.jpg`；統一武器視覺 owner 明確支援 MP5。
- MP5 每發傷害改為 39～51（45±6）；三連發仍逐發獨立判定。
- MP5 複數命中戰鬥紀錄改與霰彈一致為「命中 X 發」，不再顯示 X/Y。
- standalone 76 模組；save schema 不變。
- 發布前回歸：CURRENT_HANDOFF 既有 126 條 node 必要命令均完成驗證（其中大型 standalone byte-sync 測試單獨延長時限通過）；新增 v5.3.329 專項通過。JS 207 個語法、runtime owner 5／47、standalone 76 模組同步通過。
- 實機未測：Android `content://`、手機觸控／拖曳、實際喇叭門聲與 MP5 音量平衡。

## v5.12.0 麥琪旅館與調查接入（本輪變更）
- 修改來源：本輪正式 ZIP v5.11.1 與三層完整配置 JSON。只修改遊戲本次指定功能、其直接測試、素材索引、版本資料。
- 新增直接回歸：`node scripts/test-v5.12.0-hotel-entry.js`。實際瀏覽器視覺與 Android 操作結果依 docs/hotel-entry-v5.12.0/validation.json。
- 採現行 Phaser 3.90 / external-http / Region owner，不重做角色、戰鬥或存檔 schema。

## 正式基準
- 目前版本：`ZeroCase_v5.12.1`
- Build：`453`
- 上一版完整檢查點／本次母檔：`ZeroCase_v5.12.0.zip`
- 上一版 Version／Build：`5.12.0 / 452`
- 上一版 ZIP SHA-256：`5dfb89bf8bd35cf45f0d08ac205afc05c91f6db691704814314384c97417e362`
- 上一版 ZIP 大小：`177866158` bytes
- 正式完整 ZIP：`ZeroCase_v5.12.1.zip`
- 正式入口：根目錄 index.html，external-http，85模組／72CSS；手機以原 HTTP 來源開啟。
- 手機世界探索視窗：5×5；世界地圖仍維持 10×10 格與既有事件路由。
- 麥琪：廢棄旅館 3 樓 20×20 起點，經二樓至一樓；家具、門、固定樓梯與原獎勵進度沿用現行 owner。其他角色與快速測試保留 40×40 空白測試場。
- 調查：36 個有內容的互動，包含 2 個 45HP 急救敷料包、2 個夾板、製作材料及少量伏筆；地下電力門仍鎖定。
- 存檔 schema17、五槽與匯出保持；新旅館區域狀態使用既有 regionState.nodes 與 investigationClaims。
- 已知待接入：正式街道追擊與地下實驗室地圖目前缺席，一樓離館先銜接現有安全屋入口，不得宣稱已恢復這些外部場景。
- 完整性驗證：`sha256sum -c SHA256SUMS_v5.12.1.txt.sha256 && sha256sum -c SHA256SUMS_v5.12.1.txt`

## v5.3.351 Model 500 左輪文字一致性
- 基準：`ZeroCase_v5.3.350.zip`；只修 Model 500／左輪容器與戰鬥紀錄文字，不改任何槍械數值、彈藥數量、行動值、穿透規則或 save schema。
- Model 500 對主要目標的戰鬥紀錄由「終端命中」改為與一般槍械一致的「命中」；真正穿透到前方次要目標時仍保留「穿透命中」。
- 戰鬥狀態的 Model 500「彈倉／備用彈匣」改顯示「彈輪／備用彈輪」；其他槍械維持原本彈倉／彈匣文字。
- 戰鬥與背包換彈訊息針對 Model 500 使用「滿裝彈輪／原彈輪／備用彈輪」，其他彈匣式槍械不變。
- 新增 `scripts/test-v5.3.351-model500-revolver-text.js`；刪除 0；Android `content://` 與手機實際畫面仍需實機驗收。
- 發布前驗證：151 條 CURRENT_HANDOFF 唯一 node 命令全數通過；JS 語法、runtime owner 5／50、standalone 80 模組同步、版本一致性與 SHA-256 完整性均通過。

## v5.3.326 MP5 橫向占格鎖定／麥琪測試配裝
- 基準：使用者本次重新上傳的正式完整母檔 `ZeroCase_v5.3.325.zip`；母檔 ZIP SHA-256 `f8365ee0f8daa3c02ef7c69c0b2d9d862ee8e1294c51e04521541696b2ca7d0f`。fresh extract 為 909 檔／202 JS／74 standalone modules；內部 SHA 與接手前 124 條唯一必要命令全部通過後才開始修改。
- MP5 footprint 已在 v5.3.325 為 `2×1`；本版不改尺寸，只新增專項回歸把「與雷明頓 870 相同的橫向兩格占格」正式鎖定，Inventory Grid 仍使用 Item Registry 的 footprint 作唯一 owner。
- 麥琪新遊戲背包新增測試用 MP5 一把，MP5 槍內 30／30；麥琪仍預設裝備雷明頓 870，不自動切換到 MP5。既有／舊版麥琪存檔不透過讀檔 fallback 自動獲得 MP5。
- MP5 既有三連發、26～34／發、射程 6、各距離命中率、共用 9×19mm 備彈、獨立槍內彈量與 schema 12 全部不變。
- 專用開槍／裝填音效本版仍不內建：已替使用者尋找可下載候選素材，等待使用者下載並重新提供檔案後再於下一個獨立版本接入；不得拿貝瑞塔聲音代替。
- 新增回歸：`node scripts/test-v5.3.326-mp5-maggie-loadout.js`；正式接手回歸增加 1 條。
- 本次修改既有檔案 53 個：功能／文件／metadata／standalone 15 個為 `ARCHITECTURE.md`, `CURRENT_HANDOFF.md`, `DEVELOPMENT_RULES.md`, `build/runtime-owners.json`, `build/standalone-modules.json`, `index.html`, `js/core/game-runtime.js`, `js/core/module-manifest.js`, `js/core/runtime-health.js`, `js/crafting/recipe-registry.js`, `js/enemies/enemy-registry.js`, `js/exploration/region-system.js`, `js/items/item-registry.js`, `js/save/save-system.js`, `js/weapons/weapon-registry.js`；其餘 38 個為目前正式版本字串或麥琪 starter loadout 斷言同步的既有回歸測試：`scripts/test-v5.3.194-weapon-registry.js`, `scripts/test-v5.3.195-enemy-registry.js`, `scripts/test-v5.3.196-item-registry.js`, `scripts/test-v5.3.199-runtime-health-item-registry.js`, `scripts/test-v5.3.207-predator.js`, `scripts/test-v5.3.208-breacher.js`, `scripts/test-v5.3.209-breacher-armor.js`, `scripts/test-v5.3.210-devourer.js`, `scripts/test-v5.3.211-devourer-armor.js`, `scripts/test-v5.3.212-devourer-tank.js`, `scripts/test-v5.3.213-harvester.js`, `scripts/test-v5.3.214-incubator.js`, `scripts/test-v5.3.215-incubator-asset-text.js`, `scripts/test-v5.3.216-human-tactics.js`, `scripts/test-v5.3.217-human-survival.js`, `scripts/test-v5.3.218-human-coordination.js`, `scripts/test-v5.3.222-armed-raiders.js`, `scripts/test-v5.3.224-encounter-confirm.js`, `scripts/test-v5.3.227-encounter-lore.js`, `scripts/test-v5.3.228-encounter-lore-cleanup.js`, `scripts/test-v5.3.229-persistent-regions.js`, `scripts/test-v5.3.230-interaction-connectors.js`, `scripts/test-v5.3.232-world-exploration.js`, `scripts/test-v5.3.237-release-layout.js`, `scripts/test-v5.3.242-exploration-viewport.js`, `scripts/test-v5.3.266-crafting-safehouse-contract.js`, `scripts/test-v5.3.284-quick-test.js`, `scripts/test-v5.3.296-medical-items.js`, `scripts/test-v5.3.316-hotel-3f-authored-map.js`, `scripts/test-v5.3.317-spatial-investigation-inventory.js`, `scripts/test-v5.3.318-hotel-furniture-label-layer.js`, `scripts/test-v5.3.319-save-slots.js`, `scripts/test-v5.3.320-save-export-import.js`, `scripts/test-v5.3.321-ui-cleanup-settings-save.js`, `scripts/test-v5.3.322-safehouse-key-equipment.js`, `scripts/test-v5.3.323-ammo-crafting-tier.js`, `scripts/test-v5.3.324-police-weapon-shop-reloading-press.js`, `scripts/test-v5.3.325-mp5.js`。
- 本次新增檔案 5 個：`BUILD_VERSION_V5_3_326.txt`、`UPDATE_AUDIT_V5_3_326_MP5_TEST_LOADOUT.md`、`scripts/test-v5.3.326-mp5-maggie-loadout.js`、`SHA256SUMS_v5.3.326.txt`、`SHA256SUMS_v5.3.326.txt.sha256`；刪除 0。SHA 文件建立前為 912 檔，正式完成後為 914 檔；JS 203、standalone 74。
- 發布前驗證：122 條回歸全部通過；runtime owner 5 個事件範圍／47 個 critical API、74 模組 standalone 同步、203 個 JS 語法、74 段 standalone bundled JS 語法、DOM ID 重複檢查與本機 src／href 路徑檢查均通過。
- Android `content://`、手機實際橫向兩格視覺／拖曳、MP5 實際射擊與裝填音效：目前環境未實測。

## v5.3.325 HK MP5 三連發衝鋒槍
- 基準：本次使用者上傳的正式完整母檔 `ZeroCase_v5.3.324.zip`；母檔 ZIP SHA-256 `46fe462efcdaa4192a6b9100bda3a454cdd3b93466cd341140f68ce1be32e382`、176,939,413 bytes。修改前 fresh extract 為 904 檔／201 JS／74 standalone modules；SHA 清單 902／902、版本一致性、runtime owner、standalone 與 120 條接手基準全部通過。
- 新增玩家可用 `HK MP5 衝鋒槍`：2×1 背包占格、30 發彈匣、射程 6；只有三連發，沒有單發模式。每次攻擊最多消耗 3 發，彈匣只剩 1～2 發時射出剩餘彈數。
- MP5 每發獨立命中、獨立擲 26～34 傷害；1～6 格每發命中率依序為 95%／88%／78%／65%／50%／35%。三連發 VFX 依既有槍械特效以 95ms 間隔依序播放，戰鬥紀錄顯示實際命中發數。
- 彈藥 owner 維持 Weapon Registry：MP5 以 `weaponAmmo.mp5` 保存獨立槍內彈量，備用彈透過 `reserveKey=pistol` 與貝瑞塔共用同一 9×19mm 備彈池；切換武器不得互相覆蓋已裝彈量。9×19mm Item／配方文字同步改為共用「9×19mm 彈藥」。
- 裝填維持整匣更換規則：MP5 需要 30 發備彈才可換滿匣，原彈匣餘彈不回收；戰鬥中耗 1 次行動。母檔沒有 MP5 專用槍聲／裝填聲，本版不以貝瑞塔音效假冒。
- 武器店後場新增一次性 MP5 調查獎勵：取得武器與槍內 30 發，不額外贈送備用 9×19mm；MP5 本版僅玩家使用，不修改敵人槍械。
- save schema `11 → 12`：舊檔只補空的 `weaponAmmo.mp5={ammo:0,reserve:0,spareMagazines:0,magCapacity:30}`；不授予 MP5、不改既有貝瑞塔／870 彈量、背包、狀態、世界進度或安全屋資料。
- 正式 owner：`js/weapons/weapon-registry.js` 管 MP5／彈藥共享／裝備槍械選項；`js/items/item-registry.js` 管 MP5 背包投影；`js/core/game-runtime.js` 管 runtime 彈藥同步與 fallback 三連發；`js/combat/cinematic-camera.js` 管正式戰鬥動畫三連發；`js/save/save-system.js` 管 schema 12；`js/exploration/region-system.js` 管武器店取得點。
- 新增專項回歸：`node scripts/test-v5.3.325-mp5.js`；正式接手必要測試增加為 121 條。
- 本次實際修改既有檔案共 66：功能／文件／metadata／standalone 19 個為 `ARCHITECTURE.md`、`CRAFTING_SAFEHOUSE_CONTRACT.md`、`CURRENT_HANDOFF.md`、`DEVELOPMENT_RULES.md`、`WORLD_DESIGN.md`、`build/runtime-owners.json`、`build/standalone-modules.json`、`index.html`、`js/combat/cinematic-camera.js`、`js/core/game-runtime.js`、`js/core/module-manifest.js`、`js/core/runtime-health.js`、`js/crafting/recipe-registry.js`、`js/enemies/enemy-registry.js`、`js/exploration/region-system.js`、`js/inventory/inventory-grid.js`、`js/items/item-registry.js`、`js/save/save-system.js`、`js/weapons/weapon-registry.js`；因目前正式版本、schema、Registry 數量、Region／Enemy metadata 與 manifest 同步而更新的既有回歸測試 47 個為 `scripts/test-v5.3.193-save-system.js`、`scripts/test-v5.3.194-weapon-registry.js`、`scripts/test-v5.3.195-enemy-registry.js`、`scripts/test-v5.3.196-item-registry.js`、`scripts/test-v5.3.199-runtime-health-item-registry.js`、`scripts/test-v5.3.201-inventory-weapons.js`、`scripts/test-v5.3.202-inventory-exploration.js`、`scripts/test-v5.3.207-predator.js`、`scripts/test-v5.3.208-breacher.js`、`scripts/test-v5.3.209-breacher-armor.js`、`scripts/test-v5.3.210-devourer.js`、`scripts/test-v5.3.211-devourer-armor.js`、`scripts/test-v5.3.212-devourer-tank.js`、`scripts/test-v5.3.213-harvester.js`、`scripts/test-v5.3.214-incubator.js`、`scripts/test-v5.3.215-incubator-asset-text.js`、`scripts/test-v5.3.216-human-tactics.js`、`scripts/test-v5.3.217-human-survival.js`、`scripts/test-v5.3.218-human-coordination.js`、`scripts/test-v5.3.222-armed-raiders.js`、`scripts/test-v5.3.224-encounter-confirm.js`、`scripts/test-v5.3.227-encounter-lore.js`、`scripts/test-v5.3.228-encounter-lore-cleanup.js`、`scripts/test-v5.3.229-persistent-regions.js`、`scripts/test-v5.3.230-interaction-connectors.js`、`scripts/test-v5.3.232-world-exploration.js`、`scripts/test-v5.3.237-release-layout.js`、`scripts/test-v5.3.242-exploration-viewport.js`、`scripts/test-v5.3.265-world-state-runtime.js`、`scripts/test-v5.3.266-crafting-safehouse-contract.js`、`scripts/test-v5.3.267-crafting-safehouse-data.js`、`scripts/test-v5.3.269-safehouse-storage.js`、`scripts/test-v5.3.270-material-sources.js`、`scripts/test-v5.3.271-district-exploration.js`、`scripts/test-v5.3.273-safehouse-street-escape.js`、`scripts/test-v5.3.275-escape-memo-cues-safehouse-bag.js`、`scripts/test-v5.3.284-quick-test.js`、`scripts/test-v5.3.285-safehouse-item-modal.js`、`scripts/test-v5.3.296-medical-items.js`、`scripts/test-v5.3.316-hotel-3f-authored-map.js`、`scripts/test-v5.3.318-hotel-furniture-label-layer.js`、`scripts/test-v5.3.319-save-slots.js`、`scripts/test-v5.3.320-save-export-import.js`、`scripts/test-v5.3.321-ui-cleanup-settings-save.js`、`scripts/test-v5.3.322-safehouse-key-equipment.js`、`scripts/test-v5.3.323-ammo-crafting-tier.js`、`scripts/test-v5.3.324-police-weapon-shop-reloading-press.js`。
- 本次新增檔案共 5：`BUILD_VERSION_V5_3_325.txt`、`UPDATE_AUDIT_V5_3_325_MP5.md`、`scripts/test-v5.3.325-mp5.js`、`SHA256SUMS_v5.3.325.txt`、`SHA256SUMS_v5.3.325.txt.sha256`；刪除檔案 0。SHA 文件完成前工作目錄為 907 檔，正式 SHA 文件完成後為 909 檔；JS 202、standalone 74。
- 測試結果：202 個 JS 語法、74 段 standalone bundled JS 語法、runtime owner（5 event scopes／47 critical APIs）、standalone 同步、版本一致性非發布模式、CURRENT_HANDOFF 121／121 條必要回歸、DOM ID 重複檢查與 HTML 本地 src／href 存在性檢查均通過。正式 SHA 清單 907／907 與其獨立校驗檔通過；`check-version-consistency.js --release --target-zip=ZeroCase_v5.3.325.zip` 通過。完整 ZIP 與保存後 fresh re-extract 於正式封裝完成後再執行。
- 背包滿時調查 MP5 槍架不會把該調查點永久標記完成；整理出 2×1 空間後可再次調查取得，專項回歸同時驗證武器店後場出生點至 109 格可達。
- 下一階段：本版完成後不預先修改 FAL；只有使用者另行定案 FAL 規格後，才從本正式 ZIP 開始下一個獨立版本。
- 已知限制／未實測：Android `content://`、手機版面與觸控、地圖拖曳、長按／拖放、MP5 三連發實際動畫節奏、實際音效播放及完整實機遊戲流程仍需裝置驗收；MP5 專用實體音效素材尚未提供。

## v5.3.324 警察局 → 武器店 → 裝填器帶回安全屋探索鏈
- 基準：正式 `ZeroCase_v5.3.323.zip`；母檔 SHA、版本一致性、runtime owner、74 模組 standalone 與 CURRENT_HANDOFF 119 條接手測試全部通過。
- 街區「廢棄巡邏車」首次調查會確認警察局路線並解鎖 `police_station`；未調查前世界地圖不提前顯示警察局。
- 警察局新增可探索大廳／紀錄室；紀錄室「案件與商家紀錄」首次調查會取得武器店位置與後場情報並解鎖 `weapon_shop`。
- 武器店新增店面／後場工作區；後場可取得唯一關鍵設備 `ammo_reloading_press`。取得時只進入 `safehouseState.keyEquipment.carried`，不直接算已帶回或已安裝。
- 玩家之後開啟已發現的安全屋，才由 Safehouse State 單一 owner 將 carried 設備轉成 recovered；仍需在工作台手動安裝後才取得 Tier 1 彈藥製作能力。
- save schema `10 → 11`，只新增 `safehouseState.keyEquipment.carried`；schema 0～10 走既有 migration 並補 `{}`，既有 recovered／installed、背包、儲物箱、世界狀態與配方狀態皆保留。
- `street_police` 與 `police_weapon_intel` 世界關聯正式標記為 implemented；警察局／武器店 worldSlot 仍固定 56／57。
- 不新增 FAL 或其他武器、不修改武器／敵人數值、不改 Tier 1 配方、不加入強化彈、不讓完整武器成為 crafting output。
- 新增回歸：`node scripts/test-v5.3.324-police-weapon-shop-reloading-press.js`；正式接手測試增加為 120 條。
- Android `content://`、手機觸控、實際地圖視覺與完整「取得設備→撤出→回安全屋→安裝」流程仍需實機驗收。
- 發布前工作目錄：902 檔／201 JS／74 standalone modules；相較 v5.3.323 基準快照，既有檔案變更 69、新增 3、刪除 0，assets 變更 0。201 個 JS syntax、74 段 standalone bundled module syntax、runtime owner（5 event scopes／47 critical APIs）、standalone 同步與 120 條接手必做測試全部通過。 正式 SHA 文件完成後為 904 檔；相較完整 v5.3.323 母檔新增 5 檔、刪除 0。

## v5.3.323 Tier 1 彈藥製作／三級彈藥平台骨架
- 基準：正式 `ZeroCase_v5.3.322.zip`；母檔 SHA、版本一致性、runtime owner、73 模組 standalone 與 CURRENT_HANDOFF 118 條接手測試全部通過。
- 9×19mm 正式配方：火藥 ×1＋金屬零件 ×1 → 5 發；12 號霰彈正式配方：火藥 ×2＋金屬零件 ×1 → 3 發。
- 新增 `js/crafting/crafting-system.js` 作為製作執行唯一 owner；製作前先驗證安全屋、工作台、裝填器、彈藥 Tier、配方解鎖、材料與背包容量，再執行可回滾交易。失敗不得消耗材料或產出半成品。
- 工作台製作材料可由安全屋內的「背包＋儲物箱」合併供應；產出進入玩家背包彈藥池。`js/safehouse/storage-state.js` 新增 owner 內部 `add()`／`consume()` 供正式 crafting transaction 使用。
- Item Registry 新增可見／可收納的 `gunpowder`（火藥）材料投影，仍由 `S.materials.gunpowder` 保存實際數量。
- Recipe Registry 正式建立 Tier 1～3 彈藥平台 metadata：Tier 1 為常見手槍／霰彈，Tier 2 為大口徑手槍，Tier 3 為突擊步槍／戰鬥步槍／精準步槍。Tier 不代表傷害加成，`damageUpgradeAmmoAllowed:false`。
- Tier 2／3 未來除設備能力外，個別口徑仍需探索取得模具、裝填資料或配方文件；取得完整武器不會自動解鎖其彈藥配方。
- 完整槍械／近戰武器仍禁止 crafting output；FAL 等武器只允許探索／戰利品／劇情取得。
- save schema 維持 10；既有 `recipeState.unlocked`、`safehouseState.keyEquipment` 與材料／儲物資料已足以承接本版，不新增不必要 migration。
- standalone 模組由 73 增加為 74；新增專項回歸：`node scripts/test-v5.3.323-ammo-crafting-tier.js`。
- 本版仍不指定 `ammo_reloading_press` 的正式地圖掉落；警察局／武器店探索鏈留給下一個獨立版本。Android `content://` 工作台實際觸控與版面仍需實機確認。
- 發布前工作目錄：897 檔／200 JS／74 standalone modules；相較 v5.3.322，既有檔案變更 57、新增 4、刪除 0，assets 變更 0。200 個 JS syntax、74 段 standalone module syntax、runtime owner（5 event scopes／47 critical APIs）、standalone 同步、版本一致性與 119 條接手必做測試全部通過。

## v5.3.322 藏身處關鍵設備／彈藥製作門檻骨架
- 基準：正式 `ZeroCase_v5.3.321.zip`；母檔 SHA、版本一致性、runtime owner、72 模組 standalone 與 CURRENT_HANDOFF 117 條接手測試全部通過。
- 新增 `js/safehouse/safehouse-upgrade-registry.js`：藏身處關鍵設備 canonical owner；第一項為 `ammo_reloading_press`（手動彈藥裝填器），來源固定為 `exploration-only`。
- `js/safehouse/safehouse-state.js` 新增關鍵設備「已取得／已安裝」兩段持久狀態與公開 API；找到設備不等於安裝完成，工作台只能安裝已取得設備。
- 9×19mm 與 12 號霰彈配方增加「手動彈藥裝填器已安裝」門檻；材料再多也不能跳過設備。
- Recipe Registry 明確設定 `weaponCraftingAllowed:false` 並提供 `outputAllowed()`；完整手槍、霰彈槍、步槍、突擊步槍與近戰武器不得成為製作輸出，FAL 等武器仍必須從探索／戰利品／劇情取得。
- 安全屋工作台改為可開啟的成長狀態介面，顯示關鍵設備與彈藥配方門檻；本版不自行決定彈藥材料成本／每批產量，也不自行把裝填器塞進尚未完成的武器店／警局地圖。
- save schema 9 → 10；schema 9 舊檔只補空的 `safehouseState.keyEquipment.recovered / installed`，不改既有角色、武器、材料、儲物箱、備忘錄或世界進度。`.zcsave` export format 維持 1。
- standalone 模組由 72 增加為 73；新增專項回歸：`node scripts/test-v5.3.322-safehouse-key-equipment.js`。
- Android `content://` 的工作台實際版面／觸控仍需實機確認；本版沒有新增正式裝填器地圖掉落，因此玩家正常流程仍不會憑空取得該設備。
- 發布前：891 檔／198 JS／73 standalone modules；相較 v5.3.321 基準快照，既有檔案變更 63、新增 4、刪除 0，assets 變更 0。
- 198 個 JS source syntax、73 段 standalone script syntax、runtime owner（5 event scopes／46 critical APIs）、73 模組 standalone 同步、版本一致性與 118 條接手必做測試全部通過；候選 ZIP fresh re-extract 為 893 檔／198 JS／73 modules，內部 SHA、release gate 與 118 條測試再次全部通過。

## v5.3.321 安全屋介面精簡／設定存檔視窗切換
- 基準：正式 `ZeroCase_v5.3.320.zip`；母檔 SHA、版本一致性、runtime owner、72 模組 standalone 與 CURRENT_HANDOFF 116 條接手測試全部通過。
- 安全屋「物資管理」標題列移除使用者指定不再需要的「整理模式」按鈕及其專用呈現掛鉤；既有背包／儲物箱分頁、整理背包／整理儲物箱、快速存入／領出、容量與資料 owner 全部保留。
- `js/core/modular-core-v4.js` 的 `saveSettings` 路由改為先 `closeAudioSettings()`，再 `openSaveManager('save')`，避免遊戲設定視窗留在五槽存檔管理上方。
- save schema 維持 9；五槽、備份、匯入／匯出、墨帶規則與 runtime 狀態皆不變。
- 新增回歸：`node scripts/test-v5.3.321-ui-cleanup-settings-save.js`；正式接手測試增加為 117 條，全部通過。
- 發布前：885 檔／196 JS／72 standalone modules；相較 v5.3.320，既有檔案變更 49、新增 3、刪除 0。正式 SHA 文件完成後為 887 檔。
- 196 個 JS 語法、72 段 standalone 內嵌 script 語法、runtime owner、standalone 同步與版本一致性均通過。
- Android `content://` 實際手機視覺、觸控與完整視窗切換仍需實機確認。

## v5.3.320 可攜式存檔匯出／匯入
- 基準：使用者指定正式 `ZeroCase_v5.3.319.zip`；其正式版本、SHA、owner 與 standalone 閘門正常。
- 基準修正：經使用者授權，修正 5 條歷史回歸仍把 standalone 模組數寫死為 71 的過期斷言；v5.3.319 正式 manifest 為 72，修正後接手必做全部通過。
- `js/save/save-system.js` 仍為唯一存檔資料 owner；save schema 維持 9，另建立獨立 `exportFormatVersion: 1` 的 `.zcsave` 可攜封裝。
- 匯出檔包含格式版本、遊戲版本、save schema、匯出時間、槽位摘要、完整 saveData 與 `fnv1a32-utf16` 完整性校驗；校驗用途為偵測損毀／修改，不是密碼學簽章。
- 匯入順序固定為解析封裝 → 格式／校驗 → schema metadata 一致性 → save migration → validation → 使用者確認 → 指定槽位寫入；失敗不得改寫目標槽位。
- 匯入覆蓋既有有效槽位前，先保留該槽一代自動備份；保存原始 `savedAt`，另記 `importedAt`。匯入不直接套用目前遊戲狀態。
- 匯入與匯出均不消耗存檔墨帶；一般新存檔與覆蓋仍各消耗 1 個。
- 新增回歸：`node scripts/test-v5.3.320-save-export-import.js`。
- 驗證：195 個 JS 語法通過；CURRENT_HANDOFF 接手必做 116 條測試命令通過；runtime owner（5 個事件範圍／44 API）、72 模組 standalone 同步與版本一致性通過。
- 完整性：母檔 877 檔／194 JS；本版 SHA 文件建立前 880 檔／195 JS；正式 SHA 文件完成後預期 882 檔，既有檔案刪除 0。
- Android `content://` 實際檔案下載、系統檔案選擇器、手機觸控與完整實機匯入／匯出流程：目前環境未測試。

## v5.3.319 五槽存檔管理
- 基準：本次使用者上傳正式 `ZeroCase_v5.3.318.zip`。
- 正式存檔 owner `js/save/save-system.js` 擴充為 5 個獨立手動槽位，每槽保留一代備份；save schema 維持 9。
- 新增 `js/save/save-slots-ui.js`：顯示角色、等級、位置、台灣時區完整現實時間，支援讀取、覆蓋與刪除。
- 新存檔與覆蓋成功後均消耗 1 個存檔墨帶；讀取與刪除不消耗；戰鬥中仍禁止存檔。
- 舊 `silent_ward_save`／backup 由槽位 1 向後相容讀取。
- 新增回歸：`node scripts/test-v5.3.319-save-slots.js`；既有 save regression 同步擴充五槽驗證。
- 刪除檔案：0。Android `content://`、手機版面、觸控、音效、動畫與完整實機遊戲流程：未測試。
- 驗證：194 個 JS 語法通過；CURRENT_HANDOFF 接手必做 121 條測試命令通過；runtime owner（5 個事件範圍／44 API）、72 模組 standalone 同步與版本一致性通過。
- 完整性：母檔 871 檔／192 JS；本版 SHA 文件建立前 875 檔／194 JS；正式 SHA 文件完成後預期 877 檔，刪除 0。

## v5.3.318 旅館旋轉家具標籤獨立層
- 基準：使用者本次重新上傳的正式 `ZeroCase_v5.3.317.zip`。
- 旅館三樓家具改為「外層格子定位／內層視覺旋轉／標籤獨立水平層」；修正 187 沙發旋轉後名稱被帶到格線下緣的問題。
- 不改 authored 家具角度、碰撞、LOS、AI、調查／互動、背包、材料、獎勵或存檔。
- Android `content://` 實際畫面仍需手機驗收。

## v5.3.317 九宮格調查／互動與調查獎勵
- 基準：正式 `ZeroCase_v5.3.316.zip`。
- 調查／互動採玩家中心 3×3 九宮格，按行為後再點目標格；同格複數目標會再跳目標選單。
- 旋轉家具標籤保持水平；材料透過既有 `S.materials` owner 投影到背包；202 行李獎勵改走 Item Registry。
- 麥琪新遊戲不再預先持有貝瑞塔；舊存檔若已持有則完全保留，202 行李的槍內 15 發轉為備彈並另加 15 發。
- save schema 9 不變；Android `content://`、手機觸控與實際畫面待實機驗收。
- 新增回歸：`node scripts/test-v5.3.317-spatial-investigation-inventory.js`。
- 發布前驗證：113 項必要回歸分批通過；191 個 JS 語法、runtime owner（5 個事件範圍／44 API）、71 模組 standalone 同步、版本一致性通過。

## v5.3.316 旅館三樓編輯器配置套用
- 基準：正式 `ZeroCase_v5.3.315.zip`。
- 依使用者 `ZeroCase_hotel_3f_關卡配置.json` 套用三樓牆／窗／門／家具／角度、玩家起點、下樓點與固定敵人位置。
- 玩家起點 48；下樓 134；固定感染者 104、132、122、97；mapRevision 316。
- 九個留白調查點補入正式內容；202 行李首次調查取得滿彈貝瑞塔 92F 與額外 15 發 9×19mm。
- save schema 9 不變；舊三樓 snapshot 以 mapRevision 316 局部重建，既有調查紀錄仍保留。
- Android `content://`、手機版面／觸控、實際視覺、音效、動畫與完整流程：未實測。

## v5.3.315 旅館三樓手提箱／房門視覺微調
- 基準：`ZeroCase_v5.3.314`。
- 散落行李提把改與箱體同步旋轉，避免提把與箱體視覺分離。
- 房門維持完整 `contain`，僅橫向 `scaleX(1.25)`，減少左右空白；不改門的玩法、碰撞、LOS、AI 或存檔。
- Android `content://` 實際畫面仍需實機驗收。

## v5.3.314 旅館三樓房門完整顯示優先權修正
- 基準：正式 `ZeroCase_v5.3.313.zip`。
- 依 Android `content://` 實機截圖確認 v5.3.313 雖設定 `object-fit: contain`，仍被全域 `.terrainArt img { object-fit: fill!important; }` 蓋過。
- 最小修正 `.hotelDoorIcon`：`object-fit: contain!important`、`object-position: center center!important`；關門與開門都完整等比例縮入單一門格，不裁切、不拉伸。
- 原始門 JPG、門互動、碰撞、移動、AI、LOS、射線、戰鬥、地圖格局與 save schema 9 均不變。
- Android `content://` 最終實際畫面：待玩家新版實機驗收。
- 發布驗證：原 108 項必要回歸分批全部通過，本版新增回歸通過；188 個 JS 語法、runtime owner、71 模組 standalone 同步與版本一致性 release gate 通過。

## v5.3.313 旅館三樓房門使用者資產替換
- 基準：正式 `ZeroCase_v5.3.310.zip`。
- 以本次使用者提供的兩張原始 JPEG bytes 分別作為旅館三樓「關門」與「開門」正式視覺，不重繪、不改色；上傳檔雖以 `.png` 暫存，實際格式為 JPEG/RGB，因此正式資產以 `.jpg` 保存。
- `js/terrain/terrain-assets.js` 仍是房門視覺 consumer，房門開關狀態仍由 Region System authored-map 的 `walls` 狀態決定；不新增第二套門狀態或事件 owner。
- 不變更房號、門互動、阻擋、移動、AI、LOS、射線、戰鬥、背包、醫療、負面狀態、地圖格局或 save schema 9。
- 新增正式資產：`assets/terrain/hotel-door-closed.jpg`、`assets/terrain/hotel-door-open-left-hinge.jpg`；既有 SVG 歷史資產保留，不刪除。
- Android `content://` 實際視覺、手機版面、觸控、音效、動畫與完整實機遊戲流程：未測試。
- 發布前驗證：108 項 CURRENT_HANDOFF 必要回歸測試通過；185 個 JS 語法通過；runtime owner（5 個事件範圍／42 API）通過；71 模組 standalone 同步通過；母檔 829 檔／184 JS，新版 SHA 文件建立前 834 檔／185 JS；新增 5、刪除 0。

## v5.3.310 旅館三樓調查提示／房門圖示資產
- 基準：正式 `ZeroCase_v5.3.309.zip`。
- 依 Android `content://` 實機截圖，調查點取消整格金色邊框、底色與發光，只保留淡金色文字；底下的散落行李圖示完整露出。
- 三樓客房門改用正式 SVG 圖示資產，不再以 CSS 幾何門板作為正式門外觀。
- 關門圖示的門把位於右側，因此鉸鏈固定在左側；開門圖示依同一物理方向繞左鉸鏈旋轉 90°，門把跟隨門片到開啟後的遠端位置，不做鏡像或反向跳位。
- 房號、門互動、預設關閉、移動／AI／LOS／射線阻擋、存檔與三樓格局均不變。
- 新增資產：`assets/terrain/hotel-door-closed.svg`、`assets/terrain/hotel-door-open-left-hinge.svg`。
- Android `content://` 實際視覺、觸控與完整遊戲流程：未測試，待玩家實機驗收。

## v5.3.309 旅館三樓單門扇開門視覺
- 基準：正式 `ZeroCase_v5.3.308.zip`。
- 依 Android `content://` 實機截圖，移除房門開啟狀態的 ㄇ 字門框與門檻線；門格只繪製同一片門板。
- 關門時門板維持封住入口；開門時同一片門板縮至入口側邊，呈現轉向後貼牆的開門狀態。
- 房號標示保留；房門互動、預設關閉、移動／AI／LOS／射線阻擋、存檔與三樓格局均不變。
- Android `content://` 實際視覺、觸控與完整遊戲流程：未測試，待玩家實機驗收。
- 發布驗證：109 項接手必做命令（含版本／owner／standalone 與回歸）通過；183 個 JS 語法通過；71 模組 standalone 同步。

## v5.3.306 旅館三樓調查物件／互動房門
- 基準：正式 `ZeroCase_v5.3.305.zip`，依使用者實機回饋延伸三樓。
- 房號顯示統一為 `301房`～`306房`，不再使用「房 301」格式。
- 六扇客房門預設關閉；關門時門格阻擋移動、敵人尋路、槍械射線與戰爭迷霧視線。
- 玩家位於房門上下左右相鄰一格時，可使用既有「互動」操作開門／關門；開門後解除該門格阻擋，關門前會檢查門格是否有單位。
- 房門開關狀態隨區域 map snapshot 保存；舊 v5.3.305 三樓存檔以 mapRevision 306 局部遷移並預設關門，不提高 save schema 9。
- 三樓「散落行李」調查點底層加入對應的程式繪製行李圖示，調查提示仍由既有 investigation owner 疊加，不改調查內容與獎勵。
- 玩家起點、下樓點、敵人、戰鬥數值、其他樓層與其他區域不變。
- Android `content://`、手機版面、觸控、門互動實際手感、音效、動畫與完整實機遊戲流程：未測試。
- 發布前驗證：180 個 JS 語法、107 項 CURRENT_HANDOFF 回歸、runtime owner（5 個事件範圍／42 API）、71 模組 standalone 同步均通過；母檔 805 檔／179 JS，新版 SHA 建立前 808 檔／180 JS，新增 3、刪除 0。

## v5.3.305 旅館三樓客房格局／物件標示
- 基準：正式 `ZeroCase_v5.3.304.zip`，依使用者 Android `content://` 實機截圖修正三樓。
- 三樓改為中央 3 格寬走廊，上下各三間客房；六間客房可活動室內範圍皆至少 3×3，並加入 301～306 房號門面。
- 程式繪製物件右下角新增名稱標示；牆壁、窗戶、床鋪、床頭櫃、衣櫃、書桌、行李、沙發、茶几、椅子與矮櫃均直接由 HTML/CSS 繪製。
- 增加床枕、家具層次、門把、房號等細節；逃離／樓層切換仍沿用既有 escape 資產。
- `hotel_3f` 使用 mapRevision 305；舊存檔只局部重建三樓地形，保留既有敵人紀錄與其他區域資料，不提高 save schema 9。
- 玩家起點 17、散落行李調查點 18、下樓點 119、敵人種類與戰鬥數值不變；一樓、二樓、地下實驗室與其他區域不變。
- Android `content://`、手機版面、觸控、地圖拖曳、音效、動畫與完整實機遊戲流程：待新版交付後實機驗收。
- 發布前驗證：179 個 JS 語法、103 個 CURRENT_HANDOFF 回歸測試、runtime owner（5 個事件範圍／42 API）、71 模組 standalone 同步均通過；正式 ZIP 仍須完成 SHA、解壓後重驗。

## v5.3.304 旅館三樓程式繪製地形試作
- 基準：正式 `ZeroCase_v5.3.303.zip`。
- 本版只重製序章起始的旅館三樓；一樓、二樓、地下實驗室與其他區域不變。
- 旅館三樓牆壁、窗戶與家具改由 `js/terrain/terrain-assets.js` 以 HTML/CSS 幾何圖形直接繪製，不再使用原本 wall／cover 圖片資產；樓層切換點仍沿用既有 escape 資產。
- 保留 Region System、15×15 棋盤、玩家起點 17、下樓點 119、散落行李調查點 18、敵人種類與既有移動／射線／迷霧／鏡頭／存檔流程。
- 修改既有檔案：`js/terrain/terrain-assets.js`、`index.html`、正式版本 metadata／registry 版本引用、相關既有版本斷言測試、`ARCHITECTURE.md`、`DEVELOPMENT_RULES.md`、`CURRENT_HANDOFF.md`；新增 BUILD_VERSION、更新稽核與本版回歸測試；刪除 0。
- 驗證結果：178 個 JS 語法通過；107 個 CURRENT_HANDOFF 必要回歸測試通過；runtime owner、71 模組 standalone 同步與版本一致性通過；SHA 與正式 ZIP 於封裝後重新驗證。
- Android `content://`、手機版面、觸控、地圖拖曳、音效、動畫與完整實機遊戲流程：未測試。

## v5.3.295 存檔墨帶正式資產替換
- 基準：正式 `ZeroCase_v5.3.294.zip`。
- 以本次使用者提供圖片的原始 JPEG bytes 建立 `assets/items/save-ribbon.jpg`，不重繪、不改色。
- `ZERO_CASE_ITEM_ASSETS.ribbon` 改為正式外部資產；`save` 維持既有 alias。
- 舊 `ribbon` WebP data URI 已從正式模組與重建後 standalone 移除。
- standalone 由 build script 使用相同 JPEG bytes 內嵌，避免 Android `content://` 與模組版新舊圖混用。
- 存檔墨帶數量、消耗、背包 footprint、存檔流程與 save schema 9 均不變。
- 新增回歸測試：`node scripts/test-v5.3.295-save-ribbon-asset.js`。
- Android `content://`、手機畫面、觸控與完整實機流程：未測試。

## v5.3.294 彈藥視覺 owner 完整收斂
- 基準：正式 `ZeroCase_v5.3.293.zip`。
- 移除 `unified-item-visuals.js` 舊 `SHELL_ICON` SVG 與初始化覆寫 `ZERO_CASE_ITEM_ASSETS.shell` 的行為。
- `ammo9`、`shell` 由 Item Registry 的 `ammoVisualKey` 直接解析 `ZERO_CASE_AMMO_VISUAL_ASSETS`，背包、詳情與安全屋共用同一正式來源。
- Remington 870 `ammoImage` 僅保留相容橋接，來源改為 canonical `ammo_12_gauge`，不再是獨立視覺 owner。
- `ZERO_CASE_ITEM_ASSETS.ammo/shell` 僅保留 canonical alias；沒有舊霰彈圖示 bytes。
- 不改彈藥數量、武器數值、掉落、footprint、save schema 9 或戰鬥規則。
- 新增回歸測試：`node scripts/test-v5.3.294-ammo-visual-owner.js`。
- Android `content://` 實機顯示仍需裝置驗收。

## v5.3.293 彈藥正式視覺資產
- 基準：正式 `ZeroCase_v5.3.292.zip`。
- 導入本次五張彈藥圖片：9×19mm、.500 S&W Magnum、12 Gauge、7.62×51mm NATO、.308 Winchester。
- 上傳檔副檔名雖為 `.png`，實際 bytes 全為 JPEG/RGB，因此正式資產以 `.jpg` 保存。
- `ammo9` 正式對應 9×19mm 圖；`shell` 與 Remington 870 ammoImage 正式對應 12 Gauge 圖。
- .500 S&W Magnum、7.62×51mm NATO、.308 Winchester 先建立 canonical asset key，供 S&W Model 500、FAL、Winchester Model 70 未來 gameplay/item definition 直接引用；本版不自行新增武器數值、掉落或彈藥庫存規則。
- standalone build 由相同 JPEG bytes 內嵌五項彈藥資產，支援 Android `content://` 單檔入口。
- save schema 9、既有戰鬥／背包／儲物箱數量規則不變。
- 新增回歸測試：`node scripts/test-v5.3.293-ammo-visual-assets.js`。
- 驗證摘要：母檔 728 檔／165 JS／69 standalone modules；SHA 建立前 737 檔／166 JS／70 modules，新增 9、刪除 0；94 項非發布閘門回歸測試、166 JS syntax、runtime owner、standalone sync 均通過。
- Android `content://`、手機實際顯示、觸控、音效、動畫與完整實機遊戲流程：未測試。

## v5.3.292 貝瑞塔視覺 owner 清理
- 基準：正式 `ZeroCase_v5.3.291.zip`。
- 修正 legacy `pistol` data URI 在 `item-assets-v2` 之後載入、重新覆寫新版貝瑞塔圖片的根因。
- `item-assets-v1-legacy.js` 改為只補缺少的 asset key，並移除舊貝瑞塔 `pistol` PNG bytes。
- firearm Item Registry icon 依 `weaponId` 優先讀取 `ZERO_CASE_WEAPON_VISUAL_ASSETS`；`beretta92f` 為貝瑞塔唯一正式視覺 owner。
- standalone 仍由 `assets/weapons/beretta-92f.jpg` 的同一 bytes 內嵌，不依賴外部路徑。
- 本次收到的正式貝瑞塔檔實際為 JPEG/RGB，沒有 alpha channel；黑底屬圖片本身。要得到真正透明背景需以帶 alpha 的 PNG/WebP 正式來源替換。
- 新增回歸測試：`node scripts/test-v5.3.292-beretta-visual-owner.js`。
- save schema 9 與所有玩法規則不變。

## v5.3.291 五項槍械視覺資產批次導入
- 基準：正式 `ZeroCase_v5.3.290.zip`。
- 使用本次提供的五張圖片導入：貝瑞塔 92F、MP5、FAL、S&W Model 500、溫徹斯特 Model 70。
- 五張上傳檔雖以 `.png` 命名，實際內容皆為 JPEG，因此正式資產使用 `.jpg`，避免格式／副檔名不一致。
- 貝瑞塔 92F 立即替換既有玩家背包、裝備與安全屋圖示來源；其餘四張建立正式 weapon visual asset mapping。MP5／FAL／S&W Model 500 尚無既有 gameplay weapon definition，本版不自行新增數值或玩法。
- 溫徹斯特 Model 70 對應既有 `win_model70` 視覺 key；不修改敵人數值或 AI。
- standalone build 會把五張正式 JPEG 全部由同一 bytes 自動轉成 data URI，支援 Android `content://` 單檔入口。
- save schema 9、戰鬥數值、彈藥、背包／儲物箱、快速測試與其他玩法不變。
- 新增回歸測試：`node scripts/test-v5.3.291-firearm-visual-assets.js`。
- Android `content://` 實機顯示仍需裝置驗收。

## v5.3.290 雷明頓 870 正式資產替換
- 基準：正式 `ZeroCase_v5.3.289.zip`。
- 使用本次提供的雷明頓 870 圖片替換舊 weaponImage；正式資產為 `assets/weapons/remington-870.jpg`。
- 模組版由 `ZERO_CASE_ASSETS.remington870.weaponImage` 指向正式資產；standalone build 自同一 JPEG 自動內嵌 data URI，支援 Android `content://` 單檔入口。
- 不改雷明頓 870 的武器資料、彈倉、傷害、footprint、彈藥、裝備、背包／儲物箱或 save schema 9。
- 新增回歸測試：`node scripts/test-v5.3.290-remington-870-asset.js`
- `node scripts/test-v5.3.291-firearm-visual-assets.js`。
- `node scripts/test-v5.3.292-beretta-visual-owner.js`。
- Android `content://` 實機顯示仍需裝置驗收。

## v5.3.289 冠軍指虎 standalone 內嵌修正
- 基準：正式 `ZeroCase_v5.3.288.zip`。
- 模組版仍由 `ZERO_CASE_ITEM_ASSETS.knuckle` 指向 `assets/items/champion-knuckles.jpg`；standalone build 會把同一 JPEG 轉為 `data:image/jpeg;base64,...` 寫入根目錄 `index.html`。
- Android `content://` 單檔開啟不再依賴外部冠軍指虎相對路徑；背包、安全屋與詳情仍共用 Item Registry 的同一 asset key。
- 不改物品 footprint、裝備、戰鬥數值、背包／儲物箱規則或 save schema 9。
- 新增回歸測試：`node scripts/test-v5.3.289-champion-knuckles-standalone.js`。
- Android `content://` 實機顯示仍需裝置驗收。

## v5.3.285 安全屋物品詳情彈窗／格位短名稱
- 基準：正式 `ZeroCase_v5.3.284.zip`。
- 點擊背包、儲物箱或隨身醫療物品後，詳情與存取按鈕改為畫面中央 modal，不再固定堆在頁面最下方。
- 5 欄格位改用顯示層短名稱與角落數量 badge；Item Registry 正式名稱完全不變，詳情 modal 仍顯示完整名稱。
- 雙格雷明頓 870 保留完整名稱；常用窄格顯示貝瑞塔、冠軍指虎、9mm、12號彈、急救、墨帶等辨識文字。
- 20／40 格、footprint、拖曳、快速轉移、自動整理、醫療規則、save schema 9 與 v5.3.284 快速測試入口均不變。
- 新增回歸測試：`scripts/test-v5.3.285-safehouse-item-modal.js`。
- Android `content://`、手機觸控與實機版面：未測試。

## v5.3.284 開發快速測試入口
- 基準：正式 `ZeroCase_v5.3.283.zip`。
- 角色選擇頁新增「快速測試：安全屋／儲物箱」，直接建立記憶體測試狀態並開啟安全屋物資管理，不必重跑序章與探索流程。
- 預載雙格雷明頓 870、貝瑞塔 92F、冠軍指虎、兩類彈藥、急救用品、存檔墨帶及三種隨身醫療，方便直接測試目前安全屋 UI。
- 測試入口不自動寫入正式存檔；正常角色選擇、讀檔、遊戲流程、20／40 格規則與 save schema 9 不變。
- 新增 `js/dev/quick-test.js`；角色選擇輸入仍由既有 `js/characters/character-selection-input.js` 單一 owner 派送。
- standalone 模組由 67 增為 68。

## v5.3.283 安全屋背包／儲物箱視覺同步
- 基準：正式 `ZeroCase_v5.3.282.zip`。
- 僅修正安全屋物資管理顯示層：5 欄格固定 78px 高、雙格武器只橫跨兩欄、物品沿用正式背包 `.item-icon`／`.item-info`／名稱／數量與濾鏡、快速轉移按鈕縮小至 24px。
- 隨身醫療改為深色 78px 物品列，使用 Item Registry 正式圖示來源；不改醫療效果與不占背包格規則。
- 背包 20 格、儲物箱 40 格、footprint、拖曳、交換、自動整理、存檔 schema 9 與其他玩法皆不變。
- 新增回歸測試：`scripts/test-v5.3.283-safehouse-storage-visuals.js`。
- 驗證摘要：154 個 JS 語法全數通過；82／82 項 CURRENT_HANDOFF 回歸測試通過；runtime owner、版本一致性與 67 模組 standalone 同步通過。
- 差異稽核：母檔 671 個檔案／153 個 JS；新增正式版本／稽核／測試後，SHA 文件完成前為 674 個檔案／154 個 JS；刪除 0。既有變更限安全屋顯示 owner、必要 runtime health／版本 metadata／文件／目前版本斷言與 standalone 同步。
- Android `content://`、手機實際版面、觸控點擊、長按／拖曳、音效、動畫與完整實機遊戲流程：未測試。

## v5.3.282 安全屋物資管理／探索文字精簡
- 安全屋物資管理改為背包／儲物箱分頁；整理模式才同時顯示兩區並開放長按拖曳。
- 背包與儲物箱固定顯示已用／剩餘格數；點選物品可查看名稱、數量、占格與說明，並可存取 1／全部；格位角落可整批快速轉移。
- 背包與儲物箱可各自自動整理，固定依武器、彈藥、醫療、其他排列並壓縮空位；20／40 格容量、物品 footprint 與數量不變。
- 繃帶、夾板與抗生素依既有 owner 顯示於「隨身醫療（不占背包格）」區，不再誤畫成占用 20 格。
- 儲物箱只在安全屋面板開啟時可見及操作；關閉安全屋會清除選取與拖曳狀態。
- 世界地圖移除未知、鎖定與解鎖顯示規則的教學文字；既有狀態、格位與點擊條件不變。
- save schema 維持 9；不改戰鬥、裝備數值、醫療效果、負面狀態、移動、AI、城市格位或地點解鎖。

## v5.3.282 驗證摘要
- 基準正式母檔：`ZeroCase_v5.3.281.zip`；基準 666 個檔案／152 個 JS／67 個 standalone 模組。
- 完成本版 SHA 文件後預期：671 個檔案／153 個 JS／67 個 standalone 模組；既有 666 個檔案全部保留，刪除 0。
- 功能既有檔案：`js/inventory/inventory-grid.js`、`js/safehouse/storage-state.js`、`js/safehouse/safehouse-controller.js`、`js/core/modular-core-v4.js`、`js/core/game-runtime.js`、`index.html`。
- 新增：`scripts/test-v5.3.282-safehouse-storage-ui.js`、`BUILD_VERSION_V5_3_282.txt`、`UPDATE_AUDIT_V5_3_282_SAFEHOUSE_STORAGE_UI.md` 與本版 SHA 文件。
- 差異稽核：601 個既有檔案保持不變、65 個既有檔案屬功能白名單／文件／版本 metadata／standalone／目前版本斷言同步、5 個新增檔案、0 個刪除檔案；未發現非預期修改或刪除。
- 功能既有檔案：`js/inventory/inventory-grid.js`、`js/safehouse/storage-state.js`、`js/safehouse/safehouse-controller.js`、`js/core/modular-core-v4.js`、`js/core/game-runtime.js`、`scripts/test-v5.3.232-world-exploration.js`、`index.html`；其餘既有變更限於正式版本 metadata、相關架構／守則／交接文件與既有目前版本斷言同步。
- Android `content://`、手機實際版面、觸控點擊、長按／拖曳、音效、動畫與完整實機遊戲流程：未測試。
## v5.3.281 完整城市地圖／入口格位
- 使用核准的 1536×1536 城市空拍圖完整替換世界探索底圖，不裁切；10×10 世界格與手機 5×5 viewport 維持不變。
- `ZERO_CASE_REGIONS` 統一擁有地點 ID、名稱與 `worldSlot`；所有標記與點擊目標讀取同一筆資料，不另設 CSS 像素座標。
- 未知地點完全不顯示；已知未解鎖顯示淡色且不可點的「路線未確立」標記；已解鎖使用正式 `enterRegion` delegated action。
- 安全屋格位 55 由 Region System landmark metadata 提供；地下研究所不占地面格，既有地下 connector 流程不變。
- 正式圖片、marker CSS、67 個 standalone JS 模組由 `scripts/build-standalone.js` 同步；新增測試驗證內嵌 PNG 與正式資產位元組完全一致。
- save schema 維持 9；不改戰鬥、背包、裝備、醫療、負面狀態、移動、AI、射程、射線、數值或區域內戰棋地圖。

## v5.3.281 差異與驗證摘要
- 基準正式母檔：`ZeroCase_v5.3.280.zip`；基準 658 個檔案／150 個 JS／67 個 standalone 模組。
- 完成本版 SHA 文件後：666 個檔案／152 個 JS／67 個 standalone 模組；v5.3.280 的 658 個既有檔案全部保留，刪除 0。
- 功能既有檔案：`assets/exploration/world-map-satellite.png`、`js/exploration/region-system.js`、`js/core/game-runtime.js`、`scripts/build-standalone.js`、`scripts/test-v5.3.271-district-exploration.js`、`index.html`。
- 新增功能／測試／紀錄：`assets/exploration/world-map-markers.css`、`scripts/test-v5.3.281-city-map-registry.js`、`scripts/test-v5.3.281-city-map-asset-sync.js`、`docs/superpowers/plans/2026-09-24-city-map-v5.3.281.md`、`BUILD_VERSION_V5_3_281.txt`、`UPDATE_AUDIT_V5_3_281_CITY_MAP.md` 與本版 SHA 文件。
- 其他修改為正式版本 metadata、standalone、文件與既有目前版本斷言由 5.3.280 同步至 5.3.281，不改其玩法邏輯。
- 差異稽核：595 個既有檔案保持不變、63 個既有檔案屬功能白名單／文件／版本同步、8 個新增檔案、0 個刪除檔案；未發現非預期修改或刪除。
- 封裝前驗證：152 個 JS 語法、67 個 standalone 內嵌模組語法、80 個回歸測試、runtime owner、版本一致性、standalone 同步與 PNG 位元組同步全部通過。
- 靜態檢查：world renderer、`enterRegion` action owner 均唯一；相對 `src`／`href` 無缺檔；既有重複 ID 掃描結果與 v5.3.280 基準相同，本版未新增重複 ID。
- Android `content://`、手機實際版面、觸控點擊／拖曳、音效、動畫與完整實機遊戲流程：未測試。


## v5.3.280 交接版本來源完整性閘門
- 修正本文件頂端「完整性驗證」命令殘留 v5.3.278 的版本衝突，正式改為 v5.3.280。
- `scripts/check-version-consistency.js` 現在會獨立解析「完整性驗證」欄位；命令缺少目前版本或含舊版 SHA 引用時必須失敗，不再被其他區段的正確引用掩蓋。
- 新增 `scripts/test-v5.3.280-version-handoff-scopes.js`，以實際暫存專案先驗證正確交接可通過，再只污染頂端完整性命令並確認發布閘門拒絕。
- save schema 維持 9；不修改玩法、數值、地圖、素材、背包、戰鬥、醫療、負面狀態或存檔資料。

## v5.3.280 差異與驗證摘要
- 基準正式母檔：`ZeroCase_v5.3.279.zip`；基準 653 個檔案／149 個 JS／67 個 standalone 模組。
- 完成本版 SHA 文件後：658 個檔案／150 個 JS／67 個 standalone 模組；v5.3.279 的 653 個既有檔案全部保留，刪除 0。
- 功能／文件既有檔案修改：`ARCHITECTURE.md`、`CURRENT_HANDOFF.md`、`DEVELOPMENT_RULES.md`、`scripts/check-version-consistency.js`。
- 正式版本 metadata 同步：`build/runtime-owners.json`、`build/standalone-modules.json`、`index.html`、`js/core/module-manifest.js`、`js/core/runtime-health.js`、3 個 crafting registry、`js/enemies/enemy-registry.js`、`js/exploration/region-system.js`、4 個 safehouse 模組、`js/save/save-system.js`、`js/world/world-state.js`，以及既有、會驗證目前正式版本號的回歸測試。這些檔案只同步 `5.3.279 → 5.3.280` 與 standalone 內容，未改玩法邏輯。
- 新增：`BUILD_VERSION_V5_3_280.txt`、`UPDATE_AUDIT_V5_3_280_HANDOFF_VERSION_GATE.md`、`scripts/test-v5.3.280-version-handoff-scopes.js`、`SHA256SUMS_v5.3.280.txt`、`SHA256SUMS_v5.3.280.txt.sha256`。
- 程式層發布驗證要求：150 個 JS 語法、runtime owner、standalone 同步、版本一致性與 78 個 CURRENT_HANDOFF 必要回歸測試全部通過；正式 ZIP 必須從全新解壓目錄重跑相同驗證。
- Android `content://`、手機版面、觸控點擊／拖曳、音效、動畫與完整實機遊戲流程：未測試；本版沒有新增實際 UI／操作流程。

## v5.3.279 背包雙格物品右格落點修正
- 橫向 2 格物品拖到每排右格時，先把實際觸碰格正規化成該排合法的 2 格 footprint 起點，再進入既有移動／交換交易；右格不再因跨列檢查而失效。
- 空目的地與目的 footprint 內的單格物品都沿用同一條交換流程；不改 20 格容量、武器 footprint 或物品數量。
- 修正 v5.3.261 歷史交接段落殘留的不存在測試檔名，改指向現存 zero-based camera regression。
- save schema 維持 9。

## v5.3.278 安全屋 5×4 背包／拖曳速度／多格交換命中
- 安全屋 20 格背包改為 5 欄 × 4 排，與 40 格儲物箱共用同一套五欄格位尺寸、間距與邊框，不再橫向 10 欄。
- 安全屋與一般背包拖曳靠近上下邊緣時，自動捲動步進由 18 降為 7，降低實機拖曳過快問題。
- 一般背包多格物品的 drop 命中改為依指標落在 footprint 的實際格位解析；拖到雙格武器左半或右半都會指回同一物品並進入既有交換流程。
- save schema 維持 9；不改 20/40 格容量、武器 footprint、物品數量、戰鬥或探索規則。

## v5.3.277 安全屋資訊精簡／格位幾何修正／地圖桌出口
- 移除安全屋主頁下方重複顯示的備忘錄內容區；備忘錄資料 owner 不變，改由上方「備忘錄」功能卡開啟獨立檢視。
- 安全屋背包與儲物箱改用明確 grid row/column 定位；多格物品直接跨其 footprint，續格不再建立會互相覆蓋的可見 DOM。
- 無圖示 fallback 文字限制在物品 footprint 內，圖片與數量角標也限制於格位，避免名稱／圖片跨格重疊。
- 移除安全屋底部「返回城市地圖」按鈕；「地圖桌」成為唯一返回城市地圖入口。
- save schema 維持 9；不改庫存數量、儲物資料、戰鬥或探索規則。

## v5.3.276 互動提示／備忘錄調查／背包拖曳／安全屋返回／連接點圖示
- 抵達一般 connector 的事件提示精簡為「已抵達可互動點：X」，移除「可使用互動」贅述；隱藏點未調查時提示為可調查目標。
- 隱藏地點只在玩家實際調查後才寫入備忘錄；旅館一樓電子門提供與供電條件相關的間接線索，未直接公布解法。
- 安全屋功能卡取消獨立情報牆，統一為備忘錄；既有 memo owner 繼續作單一資料來源。
- 修正安全屋 10×2 背包 footprint 續格塌陷／重疊；一般背包與安全屋拖曳加入靠近上下邊緣自動捲動。
- 一般背包多格物品可與其目的 footprint 內多個單格物品一次交換，交換物回填原多格物品位置。
- 修正安全屋「返回城市地圖」關閉後未重繪世界頁；安全屋改為實色全頁背景，不再透出上一層畫面。
- 所有一般逃離 connector 使用同一 escape 圖示滿格 cover；已發現隱藏「？？？」也有滿格圖示，未發現仍完全隱藏。
- save schema 維持 9。

## v5.3.275 逃離顯示／隱藏地點備忘錄／敵情聲音／安全屋背包
- 一般非調查 connector 在地圖上統一只顯示「逃離」；玩家實際抵達後，事件欄才顯示上樓、下樓、離開旅館、進入舊倉庫等目的行動。
- hidden connector 在未探索迷霧中完全不顯示；真正發現後持久顯示「？？？」。旅館一樓地下室鎖門是第一個套用此規則的隱藏地點。
- 新增 `ZERO_CASE_MEMO`／`js/safehouse/memo-state.js`，保存玩家實際發現的隱藏／受阻地點；安全屋顯示備忘錄，解決後保留並標示已解決。
- 敵情開場提示改為 faction 通用提示：感染者＝拖行聲、人類＝腳步聲、混合時兩者皆提示；不揭露數量／方向。
- 安全屋 20 格背包改為 10×2 橫向捲動排列，格子尺度沿用 40 格儲物箱；一般戰鬥／探索背包 UI 不變。
- save schema 8 → 9，舊存檔只補空 `memoState`。

## v5.3.274 街道逃離開場／安全屋拖曳儲物
- 旅館外街道的戰鬥與撤離點鏡頭只在玩家按下「逃離」後才建立／播放；開場不再提前啟動鏡頭。
- 開場移除敵人數量、彈藥不足與逃跑教學文字；實際 7+3 感染者配置維持不變。
- 安全屋逃生 connector 地圖格固定顯示「逃離」，抵達互動範圍時顯示「逃離：舊倉庫」。
- 儲物箱文案只保留「可以收納任何物品。」；介面同時顯示 20 格背包與 40 格儲物箱，可直接雙向拖曳。
- 儲物箱可收納 Item Registry 中所有背包物品；武器存入時若正裝備會自動卸下，避免裝備與持有狀態分離。
- save schema 維持 8。

## v5.3.273 旅館出口可達性／移動 UI
- 修正旅館一樓出口 slot 211 的向內路徑被外牆封死；出口位置不變，打通必要的 196／200 通道後可從旅館內實際走到出口。
- 移動目標 UI 移除「＋」，只保留「移動」文字；格位、按鈕位置、hit area 與移動規則不變。
- save schema 維持 7；不改旅館其他地形、樓梯、戰鬥數值、世界地圖或安全屋。

## v5.3.271 第一個正式城市探索區域
- `district` 街區由未實作改為正式可進入，旅館出口既有解鎖流程不變。
- 新增「街區入口」與「廢棄街廓」兩個持久節點，沿用 Region System／迷霧／敵人／連接點／重返狀態。
- 翻覆工具箱首次調查取得金屬零件 ×1；廢棄住家首次調查取得布料 ×1；重複調查不重複領取。
- 不解鎖其他城市主題、不加入隨機掉落或製作數值；save schema 維持 7。


## v5.3.270 區域材料來源與首次搜刮
- 新增 `ZERO_CASE_MATERIAL_SOURCES`／`js/crafting/material-source-registry.js`，單一擁有探索材料來源與區域資源 identity。
- 旅館三樓散落行李首次調查取得布料 ×1；地下實驗室實驗紀錄首次調查取得化學材料 ×1；既有 investigated 狀態阻止重複領取。
- 未實作區域只先建立資源 identity，不自動產生掉落；不加入隨機掉落率或敵人材料掉落。
- 材料仍由 Material Registry 保存且不占背包格；save schema 維持 7。

## v5.3.269 安全屋儲物箱
- 新增 `ZERO_CASE_STORAGE`／`js/safehouse/storage-state.js`，唯一擁有安全屋儲物數量與存取規則。
- 儲物箱第一階段只收納彈藥與消耗用品；武器／裝備不納入，製作材料仍由 Material Registry 管理。
- 安全屋 UI 可存 1／全存、取 1／全取；數量透過 Item Registry，取出容量沿用 Inventory Slots owner。
- save schema 6 → 7，舊檔只補空儲物箱，不搬動既有背包。
- 不新增第二套 click handler；操作仍由 `modular-core-v4.js` 統一派送。


## v5.3.268 製作／安全屋底層資料層
- 新增 Material Registry：6 種核心材料正式成為單一資料 owner，提供初始化、計數、增加、扣除與快照 API；本版仍不加入任何掉落池。
- 新增 Recipe Registry：建立 4 筆 Lv.1 配方 metadata 與解鎖狀態 owner；材料數量與產量維持 `null`，本版不執行實際製作／拆解。
- 新增 Safehouse State：擁有安全屋發現、工作台等級與功能設備狀態；供電只讀取 `ZERO_CASE_WORLD_STATE.city_power_restored`，不建立第二旗標。
- save schema 由 5 升至 6；舊存檔自動補入零材料、空配方解鎖與未發現安全屋狀態，不改既有戰鬥、旅館、背包或世界進度。
- 本版仍不新增工作台 UI、儲物箱、材料掉落、安全屋地圖或實際製作／拆解執行器。

## v5.3.266 製作／安全屋設計契約與發布閘門補強
- 新增 `CRAFTING_SAFEHOUSE_CONTRACT.md`：固定 6 種核心材料、配方解鎖、拆解損耗、安全屋功能區、升級方向與未來 owner 邊界。
- 旅館維持序章，不開完整製作；安全屋預定於離開旅館、進入城市探索循環後解鎖。
- 本版只定規則，不新增材料掉落、工作台 UI、儲物箱、製作／拆解 runtime；save schema 維持 5。
- 修正本文件「接手前必做」殘留舊 SHA 版本，並強化版本一致性工具永久檢查該區段。



## v5.3.266 差異與驗證摘要
- 基準正式母檔：`ZeroCase_v5.3.265.zip`；基準 575 個檔案／128 個 JS／60 個 standalone 模組。
- 正式封裝預期：581 個檔案／129 個 JS／60 個 standalone 模組；新增 6 個檔案（含本版 SHA 清單與校驗檔），刪除 0。
- 功能／文件既有檔案修改：`ARCHITECTURE.md`、`CURRENT_HANDOFF.md`、`DEVELOPMENT_RULES.md`、`WORLD_DESIGN.md`、`scripts/check-version-consistency.js`。
- 正式版本 metadata 同步：`build/runtime-owners.json`、`build/standalone-modules.json`、`js/core/module-manifest.js`、`js/core/runtime-health.js`、`js/enemies/enemy-registry.js`、`js/exploration/region-system.js`、`js/save/save-system.js`、`js/ui/exploration-viewport-controller.js`、`js/world/world-state.js`、`index.html`，以及 43 個既有、會驗證目前正式版本號的回歸測試。上述只同步 `5.3.265 → 5.3.266` 與 standalone 內容，未改其玩法邏輯。
- 新增：`BUILD_VERSION_V5_3_266.txt`、`CRAFTING_SAFEHOUSE_CONTRACT.md`、`UPDATE_AUDIT_V5_3_266_CRAFTING_SAFEHOUSE_CONTRACT.md`、`scripts/test-v5.3.266-crafting-safehouse-contract.js`、`SHA256SUMS_v5.3.268.txt`、`SHA256SUMS_v5.3.269.txt.sha256`。
- 本版不改 save schema 5；不新增材料 runtime、掉落、工作台 UI、儲物箱、製作／拆解功能，也不改旅館玩法、戰鬥／武器／醫療數值。
- 程式層驗證：129 個 JS 語法通過；standalone 60 個內嵌模組語法通過；runtime owner 通過；standalone 同步通過；64 個 CURRENT_HANDOFF 必要回歸測試通過。
- Android `content://`、手機版面、觸控點擊／拖曳、音效、動畫與完整實機遊戲流程：未測試；本版沒有新增實際 UI／操作流程。

## v5.3.265 世界狀態 runtime
- 將 `WORLD_STATE_CONTRACT.md` 正式落地為 `js/world/world-state.js`。
- 世界 flags、已知／可前往區域、已發現秘密與永久節點變化統一由 `ZERO_CASE_WORLD_STATE` 管理。
- 舊 `regionState.unlockedThemes` 保留相容 alias，既有世界地圖與舊存檔不需要一次重寫。
- save schema 4 → 5；schema 4 舊檔載入時會遷移既有解鎖區域並補齊 worldState 預設。
- 本版只建立底層，不新增街區／消防局地圖；下一階段可直接開始第一個跨區域循環。

## v5.3.264 迷霧探索資訊修正
- 未探索（unseen）迷霧中的調查物件不再預先顯示。
- 隱藏出口／隱藏 connector 的標籤不再穿透迷霧；探索到之後才顯示。
- 已發現後仍保留已知地圖資訊，避免離開視野就完全遺忘。

## v5.3.287 安全屋格位純圖示／Android owner 健康檢查修正
- 安全屋背包與儲物箱五欄格位移除物品名稱文字，只保留正式物品圖示、數量角標與快速轉移按鈕；完整名稱統一由點擊後的物品詳情彈窗顯示。
- 修正 `js/core/runtime-health.js` 的安全屋流程 owner 版本判定，避免完整 standalone 在 Android `content://` 開啟時因舊版 `5.3.283` 判定而誤報模組載入不完整。
- 背包 20 格、儲物箱 40 格、footprint、拖曳、快速轉移、自動整理、隨身醫療、存檔 schema 9 與快速測試入口皆不變。
- 新增回歸測試：`scripts/test-v5.3.287-safehouse-icon-grid-health.js`。


## 本版實際修改

### v5.3.332 MP5 五連發續射命中／散射彈道
- `js/items/item-registry.js`：將 MP5 物品詳情修正為「固定以五連發射擊」。
- `js/core/game-runtime.js`、`js/combat/cinematic-camera.js`：MP5 五連發改為所有成功命中都計入 `hits`；但只有目標仍存活時才結算 HP 傷害。
- `js/core/game-runtime.js`：`playMp5BurstFx()` 改為更緊的短彈頭裁切，並加入 `scatterX / scatterY` 輕微隨機散射，維持實際 shots 數量的 5／4／3／2／1 顆 projectile。
- 新增／更新回歸：`scripts/test-v5.3.329-mp5-hit-accounting.js`、`scripts/test-v5.3.331-mp5-short-projectile.js`、`scripts/test-v5.3.332-mp5-burst-followthrough.js`。


## v5.3.313 旅館三樓房門完整格內顯示
- 基準：ZeroCase_v5.3.312。
- 依使用者實機回饋，關門與開門資產均改為在房門所在格內使用 100% × 100% 的顯示盒，`object-fit:contain`、`object-position:center center`，確保整張門資產完整等比例顯示，不裁切門框、門板、頂端或底部。
- 僅修改房門視覺 CSS；房門狀態、碰撞、移動、AI、LOS、射線、調查、戰鬥、背包、醫療、負面狀態及存檔規則不變。
- Android content:// 與實際手機畫面需由實機確認。



## v5.3.312 旅館三樓房門完整顯示尺寸調整
- 基準：`ZeroCase_v5.3.311.zip`。
- 僅調整旅館三樓房門資產在地圖格內的顯示尺寸與置中位置，避免手機橫向格位讓門體貼邊／視覺上像被裁切。
- 關門圖改為 82% 顯示框；開門圖改為 80% 顯示框並略向上置中，保留房號標籤空間。
- 房門資產原始 bytes、開關門玩法、阻擋、AI、LOS、射線、地圖、戰鬥與存檔 schema 均不變。
- 新增回歸：`node scripts/test-v5.3.312-hotel-3f-door-fit.js`。


- 只替換旅館三樓房門的關門／開門視覺資產，使用本次使用者提供的原始 JPEG bytes。
- `js/terrain/terrain-assets.js` 的 `HOTEL_DOOR_ICONS` 同步內嵌相同 bytes，確保 standalone／Android `content://` 不依賴外部資產載入。
- 房門玩法 owner、地圖、移動、AI、LOS、射線、戰鬥、背包、醫療、負面狀態與 save schema 9 均不變。
- 新增 2 個 JPG 正式資產與 1 個 v5.3.311 專項回歸測試；既有檔案刪除 0。


## owner 與公開 API
- `ZERO_CASE_SKILL_REGISTRY`：`js/characters/skill-registry.js`。
- `ZERO_CASE_SKILLS`：`js/characters/skill-system.js`。
- 戰鬥事件 owner：`js/core/modular-core-v4.js`；戰鬥公開入口 owner：`js/combat/combat-controller.js`。
- 技能戰鬥效果透過既有 cinematic/runtime provider 接入，不建立第二套戰鬥 owner。
- `ZERO_CASE_SAVE_SYSTEM`：`js/save/save-system.js`；schema 10。
- `ZERO_CASE_WORLD_STATE`：`js/world/world-state.js`；跨區域世界進度唯一 owner。
- `ZERO_CASE_STORAGE`：`js/safehouse/storage-state.js`；安全屋儲物箱唯一 owner。
- `ZERO_CASE_MEMO`：`js/safehouse/memo-state.js`；安全屋備忘錄／已發現受阻地點唯一 owner。
- `ZERO_CASE_MATERIAL_SOURCES`：`js/crafting/material-source-registry.js`；探索材料來源與區域資源 identity 唯一 owner。
- `ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY`：`js/safehouse/safehouse-upgrade-registry.js`；藏身處關鍵設備 metadata 唯一 owner。
- `ZERO_CASE_REGIONS`：`js/exploration/region-system.js`；大型主題／節點／連接點／持久化區域 owner。
- `ZERO_CASE_EXPLORATION_VIEWPORT`：`js/ui/exploration-viewport-controller.js`；僅擁有一般探索頁的手機 viewport／高度分配。
- standalone 正式內嵌模組：77 個。
- 戰棋調查／互動 owner：`playerInvestigate`、`playerInteract`（`js/core/game-runtime.js`）；Region 切圖仍由 `ZERO_CASE_REGIONS.useConnector` owner。


### v5.3.287 安全屋快速轉移橫條
- 背包與儲物箱五欄物品格不再使用右上角小圓形箭頭；底部整條 23px 觸控區分別顯示「快速存入」／「快速領出」。
- 點擊物品圖片仍開啟完整詳情；點擊底部橫條則直接執行既有 quick-deposit / quick-withdraw，兩種操作區域分離。
- 雙格武器的快速轉移橫條隨物品 footprint 橫跨完整寬度。
- 隨身醫療同步改用底部「快速存入」橫條；不變更物品數量、20/40 格容量、拖曳、整理、存檔 schema 或正式物品名稱。


## v5.3.288 冠軍指虎正式遊戲資產

- 將使用者提供的冠軍指虎 JPEG 原圖納入 `assets/items/champion-knuckles.jpg`，不重繪、不改色、不改遊戲數值。
- `ZERO_CASE_ITEM_ASSETS.knuckle` 指向正式資產，`championKnuckles` 既有 `assetKey: knuckle` 因此背包、安全屋與物品詳情共用同一張圖。
- 背包格位、儲物箱、拖曳、快速存入／領出、戰鬥與 save schema 9 均不變。
- 新增回歸測試：`node scripts/test-v5.3.288-champion-knuckles-asset.js`。

## 接手前必做
- 本次玻璃與方向新增必要回歸：`node scripts/test-v5.12.1-hotel-windows.js`
- 本次旅館與調查接入直接回歸：`node scripts/test-v5.12.0-hotel-entry.js`
- 完整性：`sha256sum -c SHA256SUMS_v5.12.1.txt.sha256 && sha256sum -c SHA256SUMS_v5.12.1.txt`
- 新增地形捲動與燃燒瓶尺寸回歸：`node scripts/test-v5.11.1-render-stability.js`
- `node scripts/test-v5.11.0-startup.js`
- `node scripts/test-v5.11.0-terrain.js`
- `node scripts/test-v5.11.0-region-contracts.js`
- `node scripts/test-v5.10.9-enemy-cues.js`
- `node scripts/test-v5.10.8-continuous-actions.js`
- `node scripts/test-v5.10.7-hearing-markers.js`
- `node scripts/test-v5.10.4-molotov-cue.js`
- 執行本輪燃燒瓶聲畫同步直接回歸：`node scripts/test-v5.10.3-molotov-sync.js`。
- `node scripts/test-v5.10.2-arsonist.js`
- `node scripts/test-v5.10.1-molotov.js`
- `node scripts/test-v5.10.0-raiders.js`
- `node scripts/test-v5.9.14-smooth-turns.js`
- `node scripts/test-v5.9.13-model70-animation.js`
- `node scripts/test-v5.9.12-combat-reload.js`
- `node scripts/test-v5.9.10-aim-revolver.js`
- `node scripts/test-v5.9.9-persistent-aim-bandage.js`
- `node scripts/test-v5.9.8-injury-icons.js`
- `node scripts/test-v5.9.7-inventory-splint.js`
- `node scripts/test-v5.9.6-injury-ap-hp-bars.js`
- `node scripts/test-v5.9.5-enemy-transparency.js`
- `node scripts/test-v5.9.4-status-alignment.js`
- `node scripts/test-v5.9.3-small-status-five-fall.js`
- `node scripts/test-v5.9.2-compact-status.js`
- `node scripts/test-v5.9.1-status-impact.js`
- `node scripts/test-v5.9.0-pollution-turns.js`
- `node scripts/test-v5.8.13-combat-camera-framing.js`
- `node scripts/test-v5.8.12-incubator-direction-fall.js`
- `node scripts/test-v5.8.11-enemy-motion-direction-spread.js`
- `node scripts/test-v5.8.10-zombie-audio-motion.js`
- `node scripts/test-v5.8.7-zip-encoding.js`
- `node scripts/test-v5.8.0-http-assets.js`
- `node scripts/test-v5.8.0-external-assets.js`
- `node scripts/test-v5.7.11-near-future-world-timeline.js`
- `node scripts/test-v5.7.10-handoff-baseline-guard.js`
- `node scripts/test-v5.7.9-world-canon.js`
- `node scripts/test-v5.7.8-injury-status-assets.js`
- `node scripts/test-v5.7.7-bleeding-concussion-stack-ui.js`
- `node scripts/test-v5.7.6-injury-body-equipment.js`
- `node scripts/test-v5.7.5-oldhunter-magazine-privacy-true-damage.js`
- `node scripts/test-v5.7.4-aim-laser-board-clip.js`
- `node scripts/test-v5.7.3-aim-ui-fog-privacy.js`
- `node scripts/test-v5.7.2-aim-crosshair-laser.js`
- `node scripts/test-v5.7.1-combat-target-feedback.js`
- `node scripts/test-v5.7.0-enemy-perception.js`
- `node scripts/test-v5.6.2-variable-board-explicit-tracks.js`
- `node scripts/test-v5.6.1-variable-board-render-size.js`
- `node scripts/test-v5.6.0-variable-board-random-test.js`
- `node scripts/test-v5.5.0-noise-alarm-camera.js`
- `node scripts/test-v5.4.18-combat-float-700ms.js`
1. `node scripts/test-v5.4.17-enemy-death-sequence-commit.js`
- `node scripts/test-v5.4.16-enemy-death-visual-commit.js`
- `node scripts/test-v5.4.15-combat-float-rhythm.js`
- `node scripts/test-v5.4.14-combat-phase-animation-lock.js`
- `node scripts/test-v5.4.13-player-float-head-anchor.js`
- `node scripts/test-v5.4.12-combat-float-overlay.js`
- `node scripts/test-v5.4.11-combat-float-anchors.js`
- `node scripts/test-v5.4.10-release-chain-guard.js`
- `node scripts/test-v5.4.10-hp-feedback.js`
- `node scripts/test-v5.4.9-heal-feedback-runtime-fix.js`
- `node scripts/test-v5.4.8-heal-feedback-survivor-name.js`
- `node scripts/test-v5.4.7-first-aid-dressing.js`
- `node scripts/test-v5.4.6-tangle-overlay-lock.js`
- `node scripts/test-v5.4.5-tangle-board-move.js`
- `node scripts/test-v5.4.4-maggie-combo.js`
- `node scripts/test-v5.4.3-root-archive.js`
- `node scripts/test-v5.4.2-medical-use-sfx.js`
- `node scripts/test-v5.3.371-runtime-health-save-schema.js`
- `node scripts/test-v5.3.370-medical-resource-inventory.js`
- `node scripts/test-v5.3.369-investigation-pickup-no-flash.js`
- `node scripts/test-v5.3.368-material-visuals.js`
- `node scripts/test-v5.3.367-quick-test-all-firearms.js`
- `node scripts/test-v5.3.366-mp5-animation.js`
- `node scripts/test-v5.3.365-equipment-maggie-visuals.js`
- `node scripts/test-v5.3.364-injury-action-guards.js`
- `node scripts/test-v5.3.363-model70-casing.js`
- `node scripts/test-v5.3.362-aim-vision-hit.js`
- `node scripts/test-v5.3.361-media-asset-integrity.js`
- `node scripts/test-v5.3.360-vfx-visual-sanity.js`
- `node scripts/test-v5.3.357-model70-quick-test.js`
- `node scripts/test-v5.3.356-model70-player.js`
- `node scripts/test-v5.3.355-investigation-ui-maggie-test-loadout.js`
- `node scripts/test-v5.3.354-investigation-loot-pickup.js`
- `node scripts/test-v5.3.352-backup-retirement.js`
- `node scripts/test-v5.3.351-model500-revolver-text.js`
- `node scripts/test-v5.3.350-model500-maggie-portrait.js`
- `node scripts/test-v5.3.349-model500-fx-inventory-click.js`
- `node scripts/test-v5.3.348-model500.js`
- `node scripts/test-v5.3.346-equipment-switch-sfx.js`
- `node scripts/test-v5.3.347-equipment-switch-second-segment.js`
- `node scripts/test-v5.3.345-firearm-projectile-speed-contract.js`
- `node scripts/test-v5.3.344-fal-350ms-762-casing.js`
- `node scripts/test-v5.3.344-fal-natural-shot-cadence.js`
1. 驗證最新正式版 `SHA256SUMS_v5.10.13.txt.sha256`，再依清單驗證全部檔案。
2. 執行 `node scripts/check-version-consistency.js --release`、`node scripts/check-runtime-owners.js`、`node scripts/build-standalone.js --check`。
3. 依序執行：
   - `node scripts/test-v5.3.190-regressions.js`
   - `node scripts/test-v5.3.191-state-contract.js`
   - `node scripts/test-v5.3.192-combat-owner.js`
   - `node scripts/test-v5.3.193-save-system.js`
   - `node scripts/test-v5.3.194-weapon-registry.js`
   - `node scripts/test-v5.3.195-enemy-registry.js`
   - `node scripts/test-v5.3.196-item-registry.js`
   - `node scripts/test-v5.3.197-action-stamina.js`
   - `node scripts/test-v5.3.198-visibility.js`
   - `node scripts/test-v5.3.199-runtime-health-item-registry.js`
   - `node scripts/test-v5.3.200-combat-loot-inventory.js`
   - `node scripts/test-v5.3.201-inventory-weapons.js`
   - `node scripts/test-v5.3.202-inventory-exploration.js`
   - `node scripts/test-v5.3.203-skill-tree.js`
   - `node scripts/test-v5.3.204-talent-modal.js`
   - `node scripts/test-v5.3.205-combat-ranges.js`
   - `node scripts/test-v5.3.206-infected-replacement.js`
   - `node scripts/test-v5.3.207-predator.js`
   - `node scripts/test-v5.3.208-breacher.js`
   - `node scripts/test-v5.3.209-breacher-armor.js`
   - `node scripts/test-v5.3.210-devourer.js`
   - `node scripts/test-v5.3.211-devourer-armor.js`
   - `node scripts/test-v5.3.212-devourer-tank.js`
   - `node scripts/test-v5.3.213-harvester.js`
   - `node scripts/test-v5.3.214-incubator.js`
   - `node scripts/test-v5.3.215-incubator-asset-text.js`
   - `node scripts/test-v5.3.216-human-tactics.js`
   - `node scripts/test-v5.3.217-human-survival.js`
   - `node scripts/test-v5.3.218-human-coordination.js`
   - `node scripts/test-v5.3.219-human-crossfire.js`
   - `node scripts/test-v5.3.220-human-squad-plan.js`
   - `node scripts/test-v5.3.221-version-consistency.js`
   - `node scripts/test-v5.3.222-armed-raiders.js`
   - `node scripts/test-v5.3.223-oldhunter-audio-names.js`
   - `node scripts/test-v5.3.224-encounter-confirm.js`
   - `node scripts/test-v5.3.225-status-treatment-escape.js`
   - `node scripts/test-v5.3.226-model10-audio-target-text.js`
   - `node scripts/test-v5.3.227-encounter-lore.js`
   - `node scripts/test-v5.3.228-encounter-lore-cleanup.js`
   - `node scripts/test-v5.3.229-persistent-regions.js`
   - `node scripts/test-v5.3.230-interaction-connectors.js`
   - `node scripts/test-v5.3.231-hotel-exploration.js`
   - `node scripts/test-v5.3.232-world-exploration.js`
   - `node scripts/test-v5.3.233-world-map-asset.js`
   - `node scripts/test-v5.3.234-world-map-android.js`
   - `node scripts/test-v5.3.237-release-layout.js`
   - `node scripts/test-v5.3.238-world-map-3x3.js`
   - `node scripts/test-v5.3.240-exploration-lifecycle-recovery.js`
   - `node scripts/test-v5.3.242-exploration-viewport.js`
   - `node scripts/test-v5.3.252-zerocase-branding.js`
   - `node scripts/test-v5.3.253-interaction-split-connectors.js`
   - `node scripts/test-v5.3.254-investigate-dispatch-overlay.js`
   - `node scripts/test-v5.3.255-investigation-audio.js`
   - `node scripts/test-v5.3.256-investigation-connector-audio.js`
   - `node scripts/test-v5.3.257-region-floor-stairs-audio.js`
   - `node scripts/test-v5.3.258-camera-connector-label.js`
   - `node scripts/test-v5.3.259-player-centered-viewport.js`
   - `node scripts/test-v5.3.260-player-centered-zero-based-camera.js`
   - `node scripts/test-v5.3.261-region-opening-escape-camera.js`
   - `node scripts/test-v5.3.262-floor-opening-camera-speed.js`
   - `node scripts/test-v5.3.263-fog-hidden-discovery.js`
   - `node scripts/test-v5.3.264-world-design-docs.js`
   - `node scripts/test-v5.3.265-world-state-runtime.js`
   - `node scripts/test-v5.3.266-crafting-safehouse-contract.js`
   - `node scripts/test-v5.3.267-crafting-safehouse-data.js`
   - `node scripts/test-v5.3.268-safehouse-discovery-scene.js`
   - `node scripts/test-v5.3.269-safehouse-storage.js`
   - `node scripts/test-v5.3.270-material-sources.js`
   - `node scripts/test-v5.3.271-district-exploration.js`
   - `node scripts/test-v5.3.272-hotel-exit-move-ui.js`
   - `node scripts/test-v5.3.273-safehouse-street-escape.js`
   - `node scripts/test-v5.3.274-street-storage-drag.js`
   - `node scripts/test-v5.3.275-escape-memo-cues-safehouse-bag.js`
   - `node scripts/test-v5.3.276-interaction-memo-drag-safehouse-icons.js`
   - `node scripts/test-v5.3.277-safehouse-layout-mapdesk.js`
   - `node scripts/test-v5.3.278-inventory-grid-drag.js`
   - `node scripts/test-v5.3.279-inventory-right-cell-drop.js`
   - `node scripts/test-v5.3.280-version-handoff-scopes.js`
	   - `node scripts/test-v5.3.281-city-map-registry.js`
	   - `node scripts/test-v5.3.281-city-map-asset-sync.js`
	   - `node scripts/test-v5.3.282-safehouse-storage-ui.js`
	   - `node scripts/test-v5.3.283-safehouse-storage-visuals.js`
   - `node scripts/test-v5.3.284-quick-test.js`
   - `node scripts/test-v5.3.285-safehouse-item-modal.js`
   - `node scripts/test-v5.3.286-safehouse-icon-grid-health.js`
   - `node scripts/test-v5.3.287-safehouse-quick-transfer-bars.js`
   - `node scripts/test-v5.3.288-champion-knuckles-asset.js`
   - `node scripts/test-v5.3.289-champion-knuckles-standalone.js`
   - `node scripts/test-v5.3.290-remington-870-asset.js`
   - `node scripts/test-v5.3.291-firearm-visual-assets.js`
   - `node scripts/test-v5.3.292-beretta-visual-owner.js`
   - `node scripts/test-v5.3.293-ammo-visual-assets.js`
   - `node scripts/test-v5.3.294-ammo-visual-owner.js`
   - `node scripts/test-v5.3.295-save-ribbon-asset.js`
   - `node scripts/test-v5.3.296-medical-items.js`
   - `node scripts/test-v5.3.297-champion-knuckles-counter.js`
   - `node scripts/test-v5.3.298-champion-knuckles-damage-cadence.js`
   - `node scripts/test-v5.3.300-world-entry-gate.js`
   - `node scripts/test-v5.3.301-world-links.js`
   - `node scripts/test-v5.3.302-world-events.js`
   - `node scripts/test-v5.3.303-world-event-guard.js`
4. 正式封裝前及 ZIP 解壓後重跑必要測試。
   - `node scripts/test-v5.3.317-spatial-investigation-inventory.js`
   - `node scripts/test-v5.3.319-save-slots.js`
   - `node scripts/test-v5.3.320-save-export-import.js`
   - `node scripts/test-v5.3.321-ui-cleanup-settings-save.js`
   - `node scripts/test-v5.3.322-safehouse-key-equipment.js`
   - `node scripts/test-v5.3.323-ammo-crafting-tier.js`
   - `node scripts/test-v5.3.324-police-weapon-shop-reloading-press.js`
   - `node scripts/test-v5.3.325-mp5.js`
   - `node scripts/test-v5.3.326-mp5-maggie-loadout.js`
   - `node scripts/test-v5.3.327-mp5-audio.js`
   - `node scripts/test-v5.3.328-door-mp5-unification.js`
   - `node scripts/test-v5.3.329-mp5-hit-accounting.js`
   - `node scripts/test-v5.3.330-mp5-projectile-vfx.js`
   - `node scripts/test-v5.3.331-mp5-short-projectile.js`
   - `node scripts/test-v5.3.332-mp5-burst-followthrough.js`
   - `node scripts/test-v5.3.333-mp5-five-projectile-damage.js`
   - `node scripts/test-v5.3.334-mp5-mobile-projectile-clarity.js`
   - `node scripts/test-v5.3.335-mp5-dedicated-vfx-assets.js`
   - `node scripts/test-v5.3.336-mp5-standalone-vfx-embed.js`
   - `node scripts/test-v5.3.337-fal-complete-values.js`
   - `node scripts/test-v5.3.338-fal-cinematic-audio.js`
   - `node scripts/test-v5.3.339-firearm-player-descriptions.js`
   - `node scripts/test-v5.3.340-fal-dedicated-vfx.js`
   - `node scripts/test-v5.3.341-fal-vfx-runtime-audio.js`
   - `node scripts/test-v5.3.342-fal-casing-cadence.js`




- 三陣營血條／扣血動畫／無血量刻度：`node scripts/test-v5.8.3-combat-hp-bars.js`
- HTTP 換版 cache-busting：`node scripts/test-v5.8.4-release-cache-busting.js`
- 敵人視野平衡／孵化者十字 AoE 保持：`node scripts/test-v5.8.5-enemy-vision-balance.js`
- AI 記憶／三回合警報／抵達後局部搜索：`node scripts/test-v5.8.6-ai-memory-alarm-search.js`

- 喪屍六段圖集／格內裁切／冷載入／固定落點：`node scripts/test-v5.8.8-zombie-vfx.js`。

- 喪屍可見本體98%／施放者中心／十字中心定位：`node scripts/test-v5.8.9-zombie-vfx-sizing.js`。

- 執行本版直接回歸：`node scripts/test-v5.9.11-aim-torso.js`。

- `node scripts/test-v5.10.5-hearing-ai-visuals.js`

- `node scripts/test-v5.10.6-attack-presentation.js`

- 本版格外箭頭／像素拖曳／正式攻擊鎖必要回歸：`node scripts/test-v5.10.10-camera-input.js`。
## v5.3.242 手機探索 viewport owner／5×5 自適應
- 基準：正式 `ZeroCase_v5.3.240.zip`；v5.3.241 未通過完整發布閘門，不作為母檔。
- 一般探索頁只有在角色已選且 app 可見、characterSelect／combat 不可見時才啟用固定 viewport。
- 手機世界探索仍為 5×5；地圖尺寸改由剩餘高度與寬度共同限制，不再以固定 `vw` 補丁擠壓上下 UI。
- 頂部品牌列、事件紀錄、世界地圖與底部六鍵在同一 `100dvh` 內分配；頁面本身不捲動，事件紀錄自行捲動。
- Android `content://`、實際手機高度、焦點位移與觸控拖曳仍需實機驗證。

## v5.3.242 差異與驗證摘要
- 基準正式母檔：`ZeroCase_v5.3.240.zip`；基準 502 個檔案／111 個 JS／58 個 standalone 模組。
- 完成本版 SHA 文件後：508 個檔案／113 個 JS／59 個 standalone 模組。
- 修改既有檔案：`ARCHITECTURE.md`、`CURRENT_HANDOFF.md`、`DEVELOPMENT_RULES.md`、`build/runtime-owners.json`、`build/standalone-modules.json`、`index.html`、`js/core/game-runtime.js`、`js/core/module-manifest.js`、`js/core/runtime-health.js`、`js/enemies/enemy-registry.js`、`js/exploration/region-system.js`、`js/save/save-system.js`、`scripts/build-standalone.js`，以及因正式版本／standalone 模組數同步而更新的既有回歸測試：`scripts/test-v5.3.195-enemy-registry.js`、`196-item-registry.js`、`198-visibility.js`、`199-runtime-health-item-registry.js`、`207-predator.js`～`218-human-coordination.js`（依實際存在檔案）、`222-armed-raiders.js`、`223-oldhunter-audio-names.js`、`224-encounter-confirm.js`、`227-encounter-lore.js`～`240-exploration-lifecycle-recovery.js`（依實際存在檔案）。
- 新增檔案：`BUILD_VERSION_V5_3_242.txt`、`UPDATE_AUDIT_V5_3_242_MOBILE_EXPLORATION_VIEWPORT.md`、`js/ui/exploration-viewport-controller.js`、`scripts/test-v5.3.242-exploration-viewport.js`、`SHA256SUMS_v5.3.242.txt`、`SHA256SUMS_v5.3.242.txt.sha256`。
- 刪除既有檔案：0；v5.3.240 的 502 個既有檔案全部保留。
- 程式層驗證：全部 113 個 JS 語法、49 個 CURRENT_HANDOFF 基準／回歸測試、runtime owner、standalone 同步、版本一致性均通過；正式 ZIP 已重新解壓，並從新目錄重跑 SHA、發布版版本一致性、owner、standalone 與 49 個必要測試，全部通過。
- Android `content://`、手機實際上下安全區、5×5 地圖大小、底部六鍵可見性、焦點後頂部是否維持、實際觸控拖曳：未測試。

## 已知限制
- Android `content://`、手機版面、觸控點擊／拖放、音效、動畫及完整實機遊戲流程未實測。
- 本環境雖有 headless Chromium，但 77MB 級 standalone 本機預覽在本次時限內載入逾時，因此未完成實際瀏覽器畫面驗證；不可視為手機／瀏覽器實測通過。
- 靜態 DOM 檢查仍可見基準 v5.3.240 已存在的重複 ID：`combatFx`（3 處）、`combatConditionPanel`（2 處）；v5.3.242 未新增或改動這些位置，依最小修改原則本版不處理。
- Lv.20／19 點為平衡測試設定；正式經驗曲線尚未實作。

## v5.3.234 Android 世界地圖實機修正
- 基準：`ZeroCase_v5.3.233.zip`。
- 修正既有 `.navOptions max-height:82px` 將世界探索棋盤裁成單列的問題；探索棋盤可視框固定完整 5×5。
- 衛星底圖在 standalone `index.html` 內改為內嵌 data URI，避免 Android `content://` 對相對資產路徑的載入限制；原始 PNG 資產仍完整保留。
- 10×10／100 格與拖曳瀏覽、未解鎖區域隱藏、事件／調查頁功能皆維持。
- Android `content://` 的修正仍需使用者實機確認；本環境無 Android 裝置。

## v5.3.233 世界探索衛星底圖／事件頁保留
- 基準：`ZeroCase_v5.3.232.zip`。
- 將既定衛星城市地圖加入世界探索 10×10 棋盤背景，主題節點維持獨立疊加。
- 手機世界地圖可視框至少完整顯示 5×5 格，完整地圖仍為 10×10／100 格並可拖曳。
- 未解鎖主題維持完全隱藏；旅館等節點解鎖規則不變。
- 既有事件／調查面板保留，世界地圖渲染不再覆寫或清空事件內容；事件頁仍供劇情、遭遇與互動使用。
- Android `content://`、手機實際 5×5 尺寸、拖曳與事件跳轉仍未實測。

## v5.3.232 世界探索戰棋地圖
- 基準：`ZeroCase_v5.3.231.zip`。
- 首頁「位置與行動」改為 10×10／100 格世界探索地圖，手機視窗固定顯示 5×5 格並可拖曳瀏覽。
- 未解鎖主題完全不顯示名稱、鎖頭或提示；初始只顯示「旅館」。
- 世界主題 registry 預留：旅館、街區、消防局、購物中心、警察局、農場、滅菌部隊營地、滅菌部隊基地、地下研究所。
- 旅館成功由正式出口撤離後解鎖「街區」世界格；其他主題維持隱藏，內部地圖不在本版製作。
- 首頁底部「調查」改名「探索」；戰棋內「互動／調查」維持原本用途。
- 存檔 schema 維持 4；`regionState.unlockedThemes` 採向後相容預設值，舊存檔至少保證旅館解鎖。
- Android `content://`、手機 5×5 世界地圖拖曳與點選仍未實測。

## v5.3.231 旅館持續探索／地面掉落
- 基準：`ZeroCase_v5.3.230.zip`。
- 旅館入口改為三樓；主角從三樓左上客房開始，樓層採中央走廊與客房分區的固定建築配置。
- 樓梯連接點縮短為「上樓／下樓」，以單格戰棋物件呈現並受既有迷霧遮蔽。
- 旅館屬持續探索區域：清光當層敵人不再觸發戰鬥勝利／返回調查頁。
- 敵人掉落改留在死亡格；玩家位於九宮格範圍內使用「互動／調查」拾取。一般掉落跨小地圖時仍依既定規則消失。
- 3F→2F、2F↔1F 使用對應樓梯側出生點；連接切圖不額外消耗 AP。
- Android `content://`、手機觸控、實機迷霧／樓梯／掉落拾取流程仍未實測。

## v5.3.203 差異與驗證摘要
- 修改既有檔案：`ARCHITECTURE.md`、`CURRENT_HANDOFF.md`、`DEVELOPMENT_RULES.md`、`build/runtime-owners.json`、`build/runtime-owners.json`、`build/standalone-modules.json`、`index.html`、`js/characters/maggie-skill-prototype.js`、`js/combat/cinematic-camera.js`、`js/core/game-runtime.js`、`js/core/modular-core-v4.js`、`js/core/module-manifest.js`、`js/exploration/exploration-controller.js`、`js/save/save-system.js`、`scripts/build-standalone.js`、`scripts/test-v5.3.196-item-registry.js`、`scripts/test-v5.3.198-visibility.js`。
- 新增檔案：`js/characters/skill-registry.js`、`js/characters/skill-system.js`、`scripts/test-v5.3.203-skill-tree.js`、`BUILD_VERSION_V5_3_203.txt`、`UPDATE_AUDIT_V5_3_203_SKILL_TREE.md`，以及本版 SHA-256 文件。
- 刪除既有檔案：0。
- 完成 SHA 文件後預計 313 個檔案、74 個 JS；v5.3.202 的 306 個既有檔案全部保留。
- `scripts/build-standalone.js` 僅最佳化大型 standalone 的重建演算法，不改 marker、模組順序、來源規則或 `--check` 判定；原本環境逾時的檢查已可完成。

## v5.3.204 天賦視窗修正
- 基準：`ZeroCase_v5.3.203.zip`。
- 修正探索頁「天賦」有點擊音效但視窗不可見：`.exploreModal` 曾被誤寫成 `#investigationPanel .exploreModal`。
- 實際功能修改既有檔案：`index.html`；另同步正式版本 metadata／文件與測試。
- 新增：`BUILD_VERSION_V5_3_204.txt`、`UPDATE_AUDIT_V5_3_204_TALENT_MODAL.md`、`scripts/test-v5.3.204-talent-modal.js` 及本版 SHA-256 文件。
- 刪除：0。
- Android `content://`、手機觸控與實機畫面仍需使用者實測。
- 完成 SHA 文件後：318 個檔案、75 個 JS、56 個 standalone 模組；v5.3.203 的 313 個既有檔案全部保留。
- 驗證結果：runtime owner 通過、standalone `--check` 通過、v5.3.190～v5.3.204 回歸測試通過、所有來源 JS 語法檢查通過。

## v5.3.205 視野／槍械平衡調整
- 基準：`ZeroCase_v5.3.204.zip`。
- 戰鬥基礎視野距離：5 格。
- 貝瑞塔 92F：敵我射程 5 格；玩家與敵方手槍基礎傷害皆為 30～40（35±5）。
- 雷明頓 870：敵我射程 4 格；霰彈傷害與命中率不改。
- LOS、高地、彈藥、裝填、其他敵人與其他武器規則不改。
- 新增 `scripts/test-v5.3.205-combat-ranges.js`；正式封裝前需連同既有 v5.3.190～v5.3.204 測試重跑。
- v5.3.205 預期功能修改檔案：`js/combat/visibility-system.js`、`js/weapons/weapon-registry.js`、`js/enemies/enemy-registry.js`、`js/core/runtime-health.js`；`index.html` 由正式 standalone builder 同步生成。
- 因既有回歸測試鎖定舊射程／傷害契約，同步更新 `scripts/test-v5.3.190-regressions.js`、`scripts/test-v5.3.194-weapon-registry.js`、`scripts/test-v5.3.195-enemy-registry.js`、`scripts/test-v5.3.196-item-registry.js`、`scripts/test-v5.3.198-visibility.js`、`scripts/test-v5.3.199-runtime-health-item-registry.js`，並新增 v5.3.205 專項測試。
- 實機仍未測：Android `content://`、手機 5×5 顯示、觸控、實際視野手感、槍械射程／傷害手感、音效與動畫。
- v5.3.205 完成 SHA 文件後：323 個檔案、76 個 JS、56 個 standalone 模組；v5.3.204 的 318 個既有檔案全部保留，刪除 0。
- 驗證：全部來源／測試 JS syntax 通過、runtime owner 通過、standalone `--check` 通過、v5.3.190～v5.3.205 回歸測試全部通過。

## v5.3.206 普通感染者整體替換
- 基準：`ZeroCase_v5.3.205.zip`。
- 普通 `infected` 顯示名稱由「感染體」改為「感染者」；HP 100、近戰傷害 20～30。
- 移除普通感染者原本 40%／3 回合流血命中效果，且普通感染者不再觸發感染；本類型無特殊能力。
- 使用者提供男女兩張 PNG 作為同一感染者類型的隨機外觀；原始素材保存於 `assets/enemies/infected/infected_male.png` 與 `infected_female.png`，runtime 內嵌同一素材。
- 狂暴感染體、硬化實驗體、人類敵人、生成池、槍械、視野、LOS、地圖、技能、醫療與背包不改。
- 新增 `scripts/test-v5.3.206-infected-replacement.js`，並同步 Enemy Registry／runtime health 契約與 standalone 版本 metadata。
- 實機未測：Android `content://`、手機實際圖片裁切／清晰度、男女外觀隨機觀感、完整遭遇與戰鬥手感。


## v5.3.207 獵食者整體替換
- 基準：`ZeroCase_v5.3.206.zip`。
- 保留既有 `feral` ID／生成池位置以維持舊存檔與遭遇相容；顯示名稱由「狂暴感染體」改為「獵食者」。
- HP 80；近戰傷害 40～50（45±5）。
- 每個敵方回合執行 2 次完整 AI 行動，因此可移動→移動、移動→攻擊或貼身時攻擊→攻擊。
- `vaultObstacles` 由 Enemy Registry 單一 owner 定義；獵食者尋路可沿上下左右方向跨過連續牆／掩體障礙，到第一個合法空格落地；不可越界、落在玩家格或其他敵人格。
- 使用者提供 JPEG 保存於 `assets/enemies/feral/predator.png` 並內嵌 Registry；戰鬥格透過 Registry `gridClass` 套用獵食者專屬 100% × 100% 圖示顯示。
- 移除舊 feral 的 rage／surge 傷害倍率，避免與新 40～50 基礎傷害疊加。感染攜帶屬性維持既有 feral 行為。
- 新增 `scripts/test-v5.3.207-predator.js`；同步既有 Enemy Registry／runtime health／standalone 版本契約。
- 未實測：Android `content://`、手機實際滿格裁切觀感、觸控、雙行動動畫節奏、障礙翻越動畫與完整實戰平衡。
- v5.3.207 完成 SHA 文件後：336 個檔案、78 個 JS、56 個 standalone 模組；v5.3.206 的 330 個既有檔案全部保留，刪除 0。

## v5.3.208 破城者整體替換
- 基準：`ZeroCase_v5.3.207.zip`。
- 保留 `experiment` 內部 ID／生成池位置；顯示名稱改為「破城者」。
- HP 200；近戰傷害 50～60（55±5）；攻擊距離 2 格；每敵方回合維持 1 次完整 AI 行動。
- 硬化組織：玩家槍械／霰彈每次結算命中固定減傷 10；玩家近戰不減傷。舊硬化實驗體的 2 次 22% 護甲與 16% 回血規則移除。
- 震盪重擊：破城者近戰實際造成傷害後，玩家下一回合 AP -1；同一個下一回合前不疊加，扣除後立即清零。
- 使用者提供 JPEG 保存於 `assets/enemies/experiment/breacher.png` 並內嵌 Registry；`breacherUnit` 只讓破城者圖示以 100% × 100% 戰鬥格顯示。
- 新增 `scripts/test-v5.3.208-breacher.js`、`BUILD_VERSION_V5_3_208.txt`、`UPDATE_AUDIT_V5_3_208_BREACHER.md`；同步版本 metadata／standalone／SHA 文件。
- 未實測：Android `content://`、手機實際滿格圖示觀感、觸控、二格重擊動畫、震盪 AP 實機流程與完整平衡。
- v5.3.208 完成 SHA 文件後：342 個檔案、79 個 JS、56 個 standalone 模組；v5.3.207 的 336 個既有檔案全部保留，刪除 0。
- 封裝前驗證：全部來源／測試 JS syntax 通過、runtime owner 通過、standalone `--check` 通過、v5.3.190～v5.3.208 回歸測試全部通過。


## v5.3.209 破城者硬化護甲調整
- 基準：`ZeroCase_v5.3.208.zip`。
- 破城者保留 HP 200、近戰距離 2、傷害 50～60、每回合 1 次行動與震盪重擊（下一回合 AP -1、不疊加）。
- 移除 v5.3.208 的槍械固定減傷 10；改為 3 層硬化護甲，每層抵擋一次有效傷害並降低 25%，受擊後消耗 1 層，三層耗盡後正常承傷。
- 戰鬥格顯示盾牌形狀的護甲層數；3 層依序消耗至 0。
- 未變更感染者、獵食者、武器、視野、LOS、地圖、醫療、背包與技能數值。


## v5.3.210 巨噬者名稱／硬化護甲 UI 調整
- 基準：`ZeroCase_v5.3.209.zip`。
- 保留 `experiment` 內部 ID／生成池位置；顯示名稱由「破城者」改為「巨噬者」。
- 三層硬化護甲由每次 25% 減傷提高為 30%；每次正傷害只消耗 1 層，耗盡後正常承傷。
- 盾牌 UI 改為戰鬥格右側由上往下垂直排列，避免遮住敵人圖片。
- HP 200、近戰距離 2、傷害 50～60、每回合 1 次行動、震盪下一回合 AP -1 且不疊加均不變。
- 新增 `scripts/test-v5.3.210-devourer.js`、`BUILD_VERSION_V5_3_210.txt`、`UPDATE_AUDIT_V5_3_210_DEVOURER.md` 與本版 SHA 文件；刪除既有檔案 0。
- Android `content://`、實機手機盾牌位置／裁切、觸控、動畫與完整實戰仍未實測。

## v5.3.211 巨噬者坦克護甲
- 正式版本：ZeroCase_v5.3.211；基準 v5.3.210。
- 巨噬者三層硬化護甲改為每次完整有效傷害降低 50%，每次消耗一層；其餘規格不變。
- Android content://、手機觸控/動畫及完整實機戰鬥仍未實測。

## v5.3.212 巨噬者高血量坦克調整
- 正式版本：ZeroCase_v5.3.212；基準 v5.3.211。
- 巨噬者 HP/maxHp 200 → 500；三層硬化護甲 50% → 30% 減傷。
- 一次完整有效傷害只消耗一層護甲；244 原始傷害在有盾時結算為 171。
- 其他巨噬者戰鬥規格與所有其他系統不變；既有檔案刪除 0。
- 基準與修改後 v5.3.190～v5.3.212 回歸、JS syntax、runtime owner、standalone 同步均要求通過後才封裝。
- 未實測：Android `content://`、手機觸控／動畫／音效與完整實機戰鬥平衡。


## v5.3.213 收割者
- 正式版本：ZeroCase_v5.3.213；基準 v5.3.212。
- 新增 `harvester`：HP 150、傷害 25～35、3 格 LOS 遠程攻擊。
- 命中造成正傷害必定隨機手／腳重傷；玩家有任意負面狀態時雙動，第一動新造成重傷可立即觸發第二動。
- 新增素材 `assets/enemies/harvester/harvester.png`；加入 zombie spawn pool。
- Android content://、手機圖示／遠程攻擊動畫與完整實戰平衡仍未實測。

- v5.3.213 完成 SHA 文件後：368 個檔案、84 個 JS、56 個 standalone 模組；v5.3.212 的 362 個既有檔案全部保留，刪除 0。

## v5.3.214 孵化者
- 正式版本：ZeroCase_v5.3.214；基準 v5.3.213。
- 新增 `incubator`「孵化者」：HP 50、10～20 傷害、距離 5 的兩階段延遲砲擊，每回合 1 動。
- 第一回合鎖定玩家當下位置；下一個敵方回合固定落點爆炸。十字半徑 1（中心＋上下左右，共 5 格），紅色脈衝警戒，中心顯示 ☣。
- 命中造成正傷害後 70% 機率附加流血或感染（各半），沿用既有 Status System，可與收割者嗜血自然連動。
- 加入 zombie spawn pool；前四種感染體、武器、AP、醫療與存檔 schema 不變。
- 本版未新增孵化者角色圖，避免用未核准臨時素材；待角色資產確定再補。
- 未實測：Android `content://`、手機警戒 UI／觸控、砲擊動畫／音效、完整實戰平衡。
- v5.3.214 完成 SHA 文件後：373 個檔案、85 個 JS、56 個 standalone 模組；v5.3.213 的 368 個既有檔案全部保留，刪除 0。
- 驗證：v5.3.190～v5.3.214 回歸、JS syntax、runtime owner、standalone `--check`、SHA 清單與 ZIP 重解壓驗證均需通過後才交付。


## v5.3.215 孵化者正式資產／腐殖擴散文字
- 正式版本：ZeroCase_v5.3.215；基準 v5.3.214。
- 採用使用者核准第一張圖 `assets/enemies/incubator/incubator.png`，並內嵌至 Enemy Registry，支援 standalone / Android content://。
- 玩家可見「砲擊」語彙改為「腐殖體／腐殖擴散」；鎖定、落下、逃離、流血、感染各有對應 Log。
- 孵化者玩法數值與機制完全不變：HP 50、10～20、距離 5、十字半徑 1、延遲一敵方回合、70% 負面狀態、流血／感染各半。
- 前四種感染體、武器、AP、醫療、存檔 schema 不變；既有檔案刪除 0。
- 驗證：v5.3.190～v5.3.215 回歸、JS syntax、runtime owner、standalone 同步、SHA 與 ZIP 重解壓需全部通過後交付。
- 未實測：Android `content://` 真機角色圖裁切／效能、手機觸控、完整實戰動畫／音效與長時間平衡。


## v5.3.216 人類戰術 AI 第一階段
- 正式版本：ZeroCase_v5.3.216；基準 v5.3.215。
- 既有人類 knife / pistol / shotgun 開始依武器距離、鄰近掩體與高處評估位置；有明顯更好的相鄰合法格時先換位，否則留在有利位置攻擊。
- 手槍偏好 4～5 格且最重視高處；霰彈偏好 1～2 格；持刀仍以近身為主。
- 人類 HP、傷害、命中、武器、彈藥／換彈規則不變；感染者、獵食者、巨噬者、收割者、孵化者完全不改。
- 尚未加入團隊側翼、跨多格戰術尋路、撤退／治療／逃離；留待後續實戰驗證後逐步加入。
- 未實測：Android content://、手機觸控、完整人類遭遇實戰與長時間 AI 平衡。
- v5.3.216 完成 SHA 文件後預期：384 個檔案、87 個 JS、56 個 standalone 模組；v5.3.215 的 379 個既有檔案全部保留，刪除 0。
- 驗證：基準 SHA 377 entries 通過；基準 runtime owner、standalone、v5.3.190～v5.3.215 回歸通過。修改後需再完成同等閘門、v5.3.216 專項測試、SHA 與 ZIP 重解壓。


## v5.3.217 人類戰術 AI 第二階段：生存判斷
- 正式版本：ZeroCase_v5.3.217；基準 v5.3.216。
- 只強化既有持槍人類的決策，不改 HP、傷害、命中、武器、彈藥容量或換彈量。
- 手槍／霰彈敵人在需要換彈時提高掩體與拉開距離的價值；若相鄰格明顯更安全，先移動找安全位置，否則原地完成既有換彈。
- 持槍人類 HP <=35% 時提高距離與掩體價值，會在有明顯更安全的相鄰格時撤一步，而不是無條件留在火線。
- 不新增治療、逃離地圖、跨多格戰術尋路或隊伍協同；持刀者維持 v5.3.216 行為，避免無遠程手段時形成無限後退。
- 感染體五種 AI 與全部既有能力完全不消費 human tactics。
- 存檔 schema 不變；新增 tactics 欄位皆為 Registry 靜態決策參數。
- 未實測：Android content://、手機觸控、完整人類遭遇實戰與長時間 AI 平衡。
- v5.3.217 完成 SHA 文件後：389 個檔案、88 個 JS、56 個 standalone 模組；v5.3.216 的 384 個既有檔案全部保留，刪除 0。

## v5.3.218 人類戰術 AI 第三階段：協同與埋伏
- 正式版本：ZeroCase_v5.3.218；基準 v5.3.217。
- 依實戰回饋修正：持槍者有可射擊 LOS 時立即開火，不再為理想距離主動走近；霰彈偏好區間調整為 2～4 格，允許在有效射程直接製造壓力。
- 移除 v5.3.217 的低血量持槍一路撤退；受傷本身不再驅動後退。
- 新增有限深度戰術位置搜尋：槍手在沒有好射界時尋找射界／掩體／高處／交叉火力位置；近戰者有槍手隊友時尋找轉角或遮蔽物後的 2～4 格伏擊位，到位可等待玩家接近。
- 人類仍只使用當下玩家位置、公開地形／LOS 與存活隊友位置，不預知玩家未來行動。
- 感染體五種 AI、所有敵我武器數值、HP、傷害、命中、存檔 schema 不變；既有檔案刪除 0。
- 未實測：Android content://、手機觸控、多人類實戰的伏擊可讀性／交叉火力手感與長時間平衡。
- v5.3.218 完成 SHA 文件後：394 個檔案、89 個 JS、56 個 standalone 模組；v5.3.217 的 389 個既有檔案全部保留，刪除 0。


## v5.3.219 人類戰術 AI 第四階段：交叉火力／側翼協同
- 正式版本：ZeroCase_v5.3.219；基準 v5.3.218。
- 保留近戰轉角伏擊；多名槍手已有射線時，第一名維持壓制射線，後續槍手只在找到明顯更佳且仍可射擊的交叉角度時換位。
- 若沒有足夠好的側翼位置，槍手直接維持原位射擊，不為了協同而無意義走位。
- pistol / shotgun 只提高交叉火力位置權重；HP、傷害、命中、射程、彈藥、換彈與存檔 schema 不變。
- v5.3.217 低血量逃跑維持移除；感染體五種 AI 不改。
- 未實測：Android content://、手機觸控、完整多人類交叉火力／側翼實戰與長時間平衡。


## v5.3.220 人類戰術 AI 第五階段：小隊共同計畫
- 正式版本：ZeroCase_v5.3.220；基準 v5.3.219。
- 每個敵方回合開始時，人類陣營先建立一次短期 Squad Plan，而非每名敵人各自決定整體戰術。
- 槍手分工為：一名 fireline anchor、最多一名 flanker，其餘為 support；有槍手時近戰為 ambusher。
- anchor / support 只要當下有合法射擊就優先開火；flanker 只有找到顯著更佳且仍可射擊的側翼格才犧牲當回合攻擊換位，降低 v5.3.219 攻擊慾望過低問題。
- v5.3.218 近戰轉角伏擊完整保留；HP、傷害、命中、射程、彈藥、感染體 AI、存檔 schema 不變。
- Squad Plan 欄位僅為戰鬥 runtime 暫存，每個敵方回合重建，不寫入存檔。
- 未實測：Android content://、手機觸控、完整多人類小隊包圍節奏與長時間平衡。


## v5.3.221 發布版本一致性閘門
- 正式版本：ZeroCase_v5.3.221；基準 v5.3.220。
- 使用者確認 v5.3.220 為正式母檔；其 `CURRENT_HANDOFF.md` 頂部殘留 v5.3.218／v5.3.217 為文件同步漏失，本版修正。
- 新增 `scripts/check-version-consistency.js`：自動比對最新 BUILD_VERSION、CURRENT_HANDOFF 正式基準、runtime owners、standalone manifest、module manifest、Enemy Registry、最新 UPDATE_AUDIT 與發布模式 SHA 文件；任一不一致以非零狀態碼失敗。
- 新增 `scripts/test-v5.3.221-version-consistency.js`，確認正常專案可通過，並以暫存副本證明 handoff 版本故意改錯時會被攔截。
- 不修改遊戲玩法、AI 決策、HP、傷害、命中、武器、背包、醫療、負面狀態、地圖或存檔 schema。
- Android `content://`、手機觸控、音效、動畫與完整實機遊戲流程：未測試。


## v5.3.222 武裝劫匪四兵種
- 正式版本：ZeroCase_v5.3.222；基準 v5.3.221。
- 割喉者／快槍手／索命客替換舊三種武裝劫匪；新增老獵人並加入 human spawn pool。
- 舊 `knife/pistol/shotgun` ID 保留以維持既有生成／存檔相容；存檔 schema 不變。
- 詳細數值、命中、裝填、特性與資產見 `UPDATE_AUDIT_V5_3_222_ARMED_RAIDERS.md`。
- Android content://、手機觸控、音效、動畫與完整實戰平衡未測試。

## v5.3.223 老獵人音效／敵人名稱顯示修正
- 基準：`ZeroCase_v5.3.222.zip`。
- 將使用者提供的 Kar98k 混合素材裁切為老獵人單發步槍槍響與拉栓／裝填兩段，保留 source asset 並內嵌 local SFX registry 以支援 standalone/content://。
- Model 70 射擊播放專用步槍聲；正常裝填與 35% 快速裝填播放專用拉栓聲。
- 修正 human faction 戰鬥格被硬寫為「武裝劫匪」：改讀 `e.name`；割喉者近戰 Log 同步改讀正式名稱。
- 其他三名敵人的音效與戰鬥數值不變；存檔 schema 不變。

## v5.3.224 遭遇確認／Registry 啟動修正
- 正式版本：ZeroCase_v5.3.224；基準 v5.3.223。
- 修正 runtime health 仍鎖定 Enemy Registry v5.3.222，導致 v5.3.223 實機誤報「敵人資料 Registry 載入不完整」；健康檢查現與正式 Registry v5.3.224 同步。
- 遭遇預覽不再 2 秒自動消失；頁面可上下捲動，底部提供「進入戰鬥」按鈕，玩家確認後才將戰鬥狀態正式切為 active 並進入戰鬥畫面。
- 敵人數值、AI、武器、音效與存檔 schema 不變。
- Android content://、手機觸控捲動與完整實機遭遇流程仍需使用者實測。


## v5.3.225 狀態回合／醫療選擇／逃離點可視
- 正式版本：ZeroCase_v5.3.225；基準 v5.3.224。
- 修復 canonical cinematic enemy turn 遺漏狀態回合結算：流血每回合扣 8 HP 並倒數，感染每回合倒數，歸零時死亡。
- 保留既有部位重傷規則：手部重傷禁止武器攻擊、腳部重傷禁止移動。
- 夾板在手腳同時重傷時顯示「治療手部／治療腳部」按鈕，由玩家選擇本次處置部位；只消耗一個夾板與一次戰鬥行動。
- 戰鬥逃離點所在單格永久視為 visible，不揭露周圍格。


## v5.3.226 戰鬥提示／快槍手 Model 10 專用音效
- 正式版本：ZeroCase_v5.3.226；基準 v5.3.225。
- 槍械目標提示由「點擊九宮格內敵人」改為「選擇射程內的敵人進行攻擊」，不修改射程／LOS 判定。
- 快槍手 S&W Model 10 改用使用者提供的獨立左輪單發槍聲；快槍第二發沿用同一專用單發聲，不再呼叫貝瑞塔 92F 槍聲。
- Model 10 裝填回合改用使用者提供的左輪機械／擊鎚音效，不再呼叫貝瑞塔換彈聲。
- 原始 MP3 保存於 assets/audio/enemies/quickdraw/，standalone 由 js/audio/model10-sfx.js 內嵌同一素材。
- 武器數值、AI 決策、存檔 schema 不變；Android content://、手機實機音量／節奏仍未測試。
- standalone 正式內嵌模組由 56 增為 57（新增 Model 10 SFX bridge）；既有模組不刪除。


## v5.3.227 遭遇背景故事
- 正式版本：ZeroCase_v5.3.227；基準 v5.3.226。
- 遭遇卡移除 HP／血條／警戒／武器提示，改為名稱、類型與一句背景故事。
- `experiment` 現行正式名稱維持「巨噬者」；不恢復舊稱。
- 不修改任何敵人數值、AI、武器、狀態或存檔 schema。
- Android content://、手機實際字級／換行／捲動觀感與完整實機流程：未測試。


## v5.3.228 遭遇卡精簡／收割者背景修正
- 正式版本：ZeroCase_v5.3.228；基準 v5.3.227。
- 遭遇卡移除「感染者／人類」類型列，只保留正式名稱與背景故事。
- 收割者背景改為「倖存者替它取了這個名字。至於原因，很少有人活著說出口。」
- 其餘敵人背景、敵人數值、AI、武器、狀態、生成池與存檔 schema 不變。
- Android content://、手機實際字級／換行／捲動觀感與完整實機流程：未測試。

## v5.3.230 戰棋互動／調查與連接點
- 基準：`ZeroCase_v5.3.229.zip`。
- 「行動」選單的固定「逃走」改為「互動／調查」；樓梯／門／撤離點統一由情境互動處理。
- Region 連接點不再踩入即換圖；抵達連接點的移動照常消耗 AP 並走既有回合結算，切圖互動本身不額外消耗 AP。
- 修正最後 1 AP 踩入連接點時直接跨圖、留下 AP=0 玩家回合而卡住的流程根因。
- Region connector 不再占用 legacy `combatMap.escape`；非 Region 舊撤離點仍可由互動／調查保留原本撤離能力。
- 修改既有檔案：`ARCHITECTURE.md`、`CURRENT_HANDOFF.md`、`DEVELOPMENT_RULES.md`、`build/runtime-owners.json`、`build/standalone-modules.json`、`index.html`、`js/audio/ui-click-sfx.js`、`js/core/game-runtime.js`、`js/core/modular-core-v4.js`、`js/core/module-manifest.js`、`js/enemies/enemy-registry.js`、`js/exploration/region-system.js`、`js/terrain/terrain-assets.js`、`scripts/test-v5.3.229-persistent-regions.js`。
- 新增：`BUILD_VERSION_V5_3_230.txt`、`UPDATE_AUDIT_V5_3_230_INTERACTION_CONNECTORS.md`、`scripts/test-v5.3.230-interaction-connectors.js` 與本版 SHA 文件。刪除既有檔案 0。
- 未實測：Android `content://`、手機觸控、實際 AP=0 跨回合後互動、樓層往返動畫／音效與完整實機流程。

## v5.3.237 發布閘門與手機探索版面修正
- 基準：ZeroCase_v5.3.236.zip。
- v5.3.236 實際檢查發現內部正式 metadata 仍停在 v5.3.234，且舊 SHA 完整清單對 index.html 驗證失敗；本版依使用者明確授權修復並重新建立完整發布鏈。
- 手機世界探索棋盤維持 5×5 完整視野，但縮至 78vw，以保留底部主功能列可操作空間。
- Android content://、手機實際高度與底部按鈕可點擊性仍需實機驗證。


## v5.3.240 修復交接
- 正式版本：ZeroCase_v5.3.240；基準：使用者重新上傳之 ZeroCase_v5.3.238.zip。
- 使用者授權移除 index.html 誤混入的 v5.3.239 全頁自適應 CSS；世界探索恢復 5×5，且只由 worldMap viewport/grid 控制。
- 角色選擇、一般頁初始化與戰鬥 HUD 不再受該污染 CSS 影響。
- 新增 `scripts/test-v5.3.240-exploration-lifecycle-recovery.js`；既有檔案刪除 0。
- 未實測：Android content://、手機角色選擇→一般頁→探索→旅館→戰鬥完整實機流程、觸控、音效與動畫。
- v5.3.240 程式層驗證：全部 JS syntax、runtime owner、standalone 同步、v5.3.190～v5.3.240 回歸測試通過；SHA／ZIP 重解壓驗證須以正式封裝結果為準。
- v5.3.240 完成 SHA 文件前：502 個檔案、111 個 JS、58 個 standalone 模組；相較上傳 v5.3.238 新增 5 個正式檔案，刪除既有檔案 0。


## v5.3.261
- 區域 connector 跨樓層時播放既有走樓梯音效 `stairsUp`。
- 一般互動維持既有通用音效；調查音效維持 rummage。
- 樓層判定改由 region node 的 `floor` 資料決定，不依 connector 顯示文字猜方向。

## v5.3.261
- 修正移動後鏡頭可能被 cinematic hard lock 固定在舊位置：合法玩家移動會先 clearPin，再依玩家新位置置中。
- 樓層 EXIT 顯示資料驅動 connector label（上樓／下樓等），使用底部小型標籤避免遮住圖示／玩家。

## v5.3.261
- Combat movement now performs an explicit post-layout `ZERO_CASE_CAMERA.recenterPlayer()` so the player occupies the center cell of the 5×5 viewport whenever map boundaries permit.
- Regression: `scripts/test-v5.3.261-player-centered-zero-based-camera.js`.

## v5.3.261 — 5×5 玩家真正置中
- 修正 15×15 `gridRC()` 為 0-based，但鏡頭公式誤用 1-based 所造成的一格偏移。
- 中央公式由 `(r/c - 3)` 改為 `(r/c - 2)`；非邊界位置移動後角色固定在 5×5 第 3 列、第 3 欄。
- 同步修正 terrain fallback、manual pan camera state 與 camera center clamp。
- 新增 `scripts/test-v5.3.261-player-centered-zero-based-camera.js`。

## v5.3.261
Restored authored-region opening camera sweep: player → escape/primary movement connector → player, with input lock and final recenter.


## v5.3.264
- New-floor entry also runs the opening escape/connector camera once.
- Camera glide is slightly slower (1450 ms outbound / 1000 ms return).

## v5.3.270 差異與驗證摘要
- 正式母檔：`ZeroCase_v5.3.269.zip`；基準 601 個檔案。
- 本版新增 Material Source Registry、v5.3.270 稽核、回歸測試與 BUILD_VERSION；既有檔案刪除 0。
- 玩法修改集中於 `region-system.js` 的既有 investigation 流程與新 Material Source owner；其餘 JS／測試變更主要為正式版本 metadata、66 模組 standalone 同步與模組數斷言更新。
- save schema 維持 7；不新增隨機掉落、敵人材料掉落、製作 UI 或配方數值。


## v5.3.296 醫療道具更新
- 急救噴霧正式圖示替換為 `assets/items/first-aid-spray.jpg`，效果維持恢復 45 HP。
- 新增止痛藥：感染者戰鬥搜刮低機率（12%）一次 1 個；服用後 3 回合壓制手／腳重傷行動限制，不治療重傷；再次服用只重設為 3 回合。
- 新增創傷急救包：實驗體戰鬥搜刮 8% 機率一次 1 個；使用後 HP 直接恢復至最大值，不治療重傷、不解除其他異常狀態。
- 三張正式醫療圖示均使用使用者提供原始 JPEG bytes；standalone 由 build script 內嵌相同 bytes。


## v5.3.297 冠軍指虎裝備視覺與「還擊」
- 修正裝備欄近戰武器卡片只處理槍械視覺、導致「冠軍指虎」缺圖；現在直接使用既有 canonical `knuckle` 正式資產，不新增或重繪圖片。
- 裝備冠軍指虎時，遭鄰近敵人的近戰攻擊實際造成傷害後取得「還擊」。
- 「還擊」同時最多 1 層；已持有時再次受擊不疊加、不刷新。
- 下一次冠軍指虎近戰攻擊會先消耗「還擊」，同一次玩家行動連續結算最多兩拳；若第一拳已擊倒目標，不會對倒下目標再結算第二拳。
- 「本能反制」成功閃避時沒有實際受傷，因此不取得「還擊」。
- 戰鬥開始時清除殘留還擊狀態；save schema 維持 9。
- 新增回歸測試：`node scripts/test-v5.3.297-champion-knuckles-counter.js`。
- Android 實機裝備視窗、觸控、雙拳動畫節奏仍需裝置驗收。


## v5.3.298 冠軍指虎獨立傷害與雙拳節拍
- 冠軍指虎改用獨立武器基礎傷害 `35±5`，即每拳 `30～40`；角色既有近戰加成仍在武器基礎傷害之後加入。
- 「還擊」兩拳改為兩次獨立傷害結算與兩次獨立戰鬥紀錄，不再只顯示合計傷害。
- 每一拳各自播放近戰攻擊音效、命中特效與命中音效；第一拳後若目標仍存活，等待 `220ms` 再執行第二拳。
- 第一拳擊倒目標時立即中止第二拳。還擊仍只消耗一次玩家行動值，狀態規則維持不可疊加、攻擊時消耗。
- 新增回歸測試：`node scripts/test-v5.3.298-champion-knuckles-damage-cadence.js`。

## v5.3.299 測試誤報修正與交接
- 基準正式母檔：ZeroCase_v5.3.298.zip；本版完整 ZIP：ZeroCase_v5.3.299.zip；入口：根目錄 `index.html`。
- 修正醫療道具基準測試依賴不存在的 `/mnt/data/` 外部原圖路徑；現在從完整母檔內驗證三項正式資產的 JPEG 完整性、醫療／掉落定義與 standalone 位元組一致。
- 既有檔案修改：醫療測試、當前版本斷言測試、正式 runtime metadata／health、standalone、CURRENT_HANDOFF.md、ARCHITECTURE.md、DEVELOPMENT_RULES.md、build/ 兩份 manifest；新增本版 BUILD_VERSION、更新稽核、SHA 清單與獨立校驗；刪除檔案 0。
- owner 不變：Item Registry 管理道具資料；World State 管理解鎖狀態；Region System 管理地區節點與連接點；build/standalone-modules.json 決定 70 模組載入順序。存檔 schema 9 不變。
- 必跑：本文件「接手前必做」的 SHA、版本一致性、owner、standalone 與全部回歸命令；全部 JS 語法及 ZIP 解壓後重測。修改後驗證：97／97 項回歸測試、172 個 JS 語法、owner（5 項事件範圍與 41 項 API）、70 模組 standalone 同步通過。
- 已知限制：此版僅修測試誤報，其他城市地區的地圖／開啟流程仍須另外驗證；原有重複 DOM ID 未在本版變更。
- 未實測：Android content://、手機版面／點擊／拖曳、音效、動畫與完整遊戲流程。
- 後續建議：對新增地區另做連接點、解鎖前置、存讀檔與可達性專案檢查；本版不擅自增設玩法。

## v5.3.300 未完成區域入口保護
- 正式完整 ZIP：ZeroCase_v5.3.300.zip；基準：ZeroCase_v5.3.299.zip；正式入口：根目錄 `index.html`。
- 本次內容：未完成區域入口保護；新增回歸：`node scripts/test-v5.3.300-world-entry-gate.js`。
- 正式 owner：World State 管世界進度、Region System 管地區與 connector、game-runtime 繪世界圖；交接測試為「接手前必做」全部命令。
- 玩法／數值／醫療／戰鬥／存檔 schema 保持既有規則；未完成地區保持不可進入。
- Android content://、手機觸控／拖曳、音效／動畫與完整實機流程：未測試。
- 發布前：173 個 JS 語法、70 個 standalone 模組、交接基準加本版測試均已執行；正式 ZIP 重解壓及持久保存後另行重驗。

## v5.3.301 全區域唯讀關聯資料
- 正式完整 ZIP：ZeroCase_v5.3.301.zip；基準：ZeroCase_v5.3.300.zip；正式入口：根目錄 `index.html`。
- 本次內容：全區域唯讀關聯資料；新增回歸：`node scripts/test-v5.3.301-world-links.js`。
- 正式 owner：World State 管世界進度、Region System 管地區與 connector、game-runtime 繪世界圖；交接測試為「接手前必做」全部命令。
- 玩法／數值／醫療／戰鬥／存檔 schema 保持既有規則；未完成地區保持不可進入。
- Android content://、手機觸控／拖曳、音效／動畫與完整實機流程：未測試。
- 發布前：175 個 JS 語法、71 個 standalone 模組、交接基準加本版測試均已執行；正式 ZIP 重解壓及持久保存後另行重驗。

## v5.3.302 公共事件相依與預留入口判定
- 正式完整 ZIP：ZeroCase_v5.3.302.zip；基準：ZeroCase_v5.3.301.zip；正式入口：根目錄 `index.html`。
- 本次內容：公共事件相依與預留入口判定；新增回歸：`node scripts/test-v5.3.302-world-events.js`。
- 正式 owner：World State 管世界進度、Region System 管地區與 connector、game-runtime 繪世界圖；交接測試為「接手前必做」全部命令。
- 玩法／數值／醫療／戰鬥／存檔 schema 保持既有規則；未完成地區保持不可進入。
- Android content://、手機觸控／拖曳、音效／動畫與完整實機流程：未測試。
- 發布前：176 個 JS 語法、71 個 standalone 模組、交接基準加本版測試均已執行；正式 ZIP 重解壓及持久保存後另行重驗。

## v5.3.303 世界事件單一寫入與入口防護
- 正式完整 ZIP：`ZeroCase_v5.3.303.zip`；基準：已保存且重新取得驗證的 `ZeroCase_v5.3.302.zip`；入口：根目錄 `index.html`。
- 修改：`js/world/world-state.js` 的三項事件旗標僅由 `completeWorldEvent` 寫入，入口須確認正式地區已實作，錯誤條件拒絕開啟；不改地區開放狀態或玩法數值。
- 正式 owner／公開 API：World State 為 `setFlag`、`completeWorldEvent`、`canUseGate` 單一狀態 owner；Region System 為地區／connector owner；`world-links.js` 唯讀關聯 registry；`game-runtime.js` 為世界圖輸入 owner。
- 實際修改既有檔案：`js/world/world-state.js`、`scripts/test-v5.3.265-world-state-runtime.js`、`scripts/test-v5.3.302-world-events.js`、`index.html`、`build/runtime-owners.json`、`build/standalone-modules.json`、`js/core/module-manifest.js`（如版本字串有變）、`ARCHITECTURE.md`、`DEVELOPMENT_RULES.md`、`WORLD_STATE_CONTRACT.md`、`CURRENT_HANDOFF.md`，及版本引用有變的既有測試。實際逐檔差異見本版更新稽核報告。
- 新增：`scripts/test-v5.3.303-world-event-guard.js`、`BUILD_VERSION_V5_3_303.txt`、`UPDATE_AUDIT_V5_3_303_WORLD_EVENT_GUARD.md`、`SHA256SUMS_v5.3.303.txt` 與其 `.sha256`；保留全部舊版紀錄及檔案；刪除：無。
- 發布測試結果與各項數字見同版更新稽核報告；交接必跑為本文件「接手前必做」全部命令，含新測試、SHA、版本、owner、standalone；71 模組。
- 已知限制／未完成架構：全部新公共事件目前 `active:false`；新區域入口多數尚未實作；`all`／`any` 具名節點條件與既有門控制器的正式接線待場景開發，不把規劃條件視為已完成玩法。先行防護對無法解析的條件一律拒絕。
- 尚未實測：Android content://、手機版面、觸控、地圖拖曳、長按／拖放、音效、動畫和實機完整流程。下一階段先完善具名條件 registry、各地區路線與本地場景互動，再分版驗證。

## v5.3.303 歷史版稽核補記
- v5.3.300：保存後 779 檔／173 JS／70 standalone；98／98 交接測試通過；原 772 檔均保留。
- v5.3.301：保存後 785 檔／175 JS／71 standalone；99／99 交接測試通過；原 779 檔均保留。
- v5.3.302：保存後 790 檔／176 JS／71 standalone；100／100 交接測試通過；原 785 檔均保留。
- 三版的實際新增和修改檔案可由各版 ZIP 與 SHA 清單逐檔比對；各版均未刪檔。保存後 ZIP 的識別資訊及 SHA 由各版正式交付回報與持久儲存紀錄核對。
- 發布前：177 個 JS 語法、71 個 standalone 模組、交接基準加本版測試均已執行；正式 ZIP 重解壓及持久保存後另行重驗。


## v5.3.307 旅館三樓房門通路與開門視覺修正
- 依手機實測修正：302房門內側原本被書桌佔用，書桌由 68 格移至 67 格，六扇門的室內進出動線保持可通行。
- 開門圖示取消透視斜轉門板，改為清楚的門框＋門檻視覺，避免開門後看起來像一塊歪斜門片卡在格內。
- 三樓 mapRevision 升至 307，使既有 306 三樓存檔重新套用修正版地形；房門互動、視野阻擋、存檔規則不變。

## v5.3.308 旅館三樓開門視覺
- 基準：使用者授權以 v5.3.307 ZIP 實際內容為準，修復 307 遺留的版本 metadata 不一致後升版。
- 開門狀態保留門框與門檻，門扇改為向側邊開啟的視覺；不改房門玩法、LOS、尋路、射線、存檔或房間格局。
- Android `content://`、手機觸控與實際視覺：未測試，待玩家實機驗收。

- v5.3.308 發布前驗證：106 項交接測試、全部 JS 語法、runtime owner（5 個事件範圍／42 個 API）、71 模組 standalone 同步與版本一致性均通過；正式 SHA 與 ZIP 重解壓後須再驗證。

## v5.3.353｜背包道具說明誤觸拾取音效修正
- `js/audio/local-sfx-registry.js` 不再以背包 `#inventoryModal` 內 `data-zc-action="selectItem"` 按鈕的完整 `textContent` 推斷拾取音效；避免冠軍指虎說明中的「取得」誤觸 `itemPickup`。
- 真正包含「拾取／取得／拿取／撿取」的非背包選取動作仍維持既有 `itemPickup`；抽屜音效、裝備切換音效與冠軍指虎戰鬥 `fist` 音效均不修改。
- 無玩法數值、物品資料、存檔 schema 或戰鬥邏輯變更。
- 新增回歸：`node scripts/test-v5.3.353-inventory-pickup-sfx-guard.js`


## v5.3.354｜探索調查戰利品主動拾取
- `js/exploration/region-system.js` 新增探索調查戰利品卡；有實體獎勵時顯示正式圖示與逐項「拾取」，不再用純文字自動取得。
- 旅館 202 行李的貝瑞塔 92F 與 9×19mm 備彈分開顯示；槍械拾取時才建立已裝填彈匣。MP5、探索材料與安全屋關鍵設備共用同一套明確拾取入口。
- `regionState.nodes[*].investigationClaims` 記錄逐項領取，避免關閉結果或背包滿後重開造成重複獎勵；全部領完才完成該調查獎勵。
- 世界地點／情報解鎖維持立即處理，因其不是可放入背包的實體物。戰鬥戰利品流程不變。
- 新增回歸：`node scripts/test-v5.3.354-investigation-loot-pickup.js`

## v5.3.355 調查拾取 UI／麥琪拾取測試配裝
- 調查拾取 overlay 與按鈕已明確採 ZeroCase 深色樣式；共用 encounter backdrop 的無效漸層停止值已修正為 62%。
- 麥琪新遊戲背包僅：冠軍指虎、止痛藥×1、繃帶×3、夾板×2、抗生素×1；firearm=無，所有槍彈／急救噴霧／創傷包／存檔墨帶不預載。既有存檔不受影響。
- 必要回歸：`node scripts/test-v5.3.355-investigation-ui-maggie-test-loadout.js`。

## v5.3.359 交付摘要
- 上一版基準：`ZeroCase_v5.3.358.zip`；新版正式完整 ZIP：`ZeroCase_v5.3.360.zip`；正式入口：根目錄 `index.html`。
- 功能直接修改：`js/core/game-runtime.js`；同步修改 `ARCHITECTURE.md`、`DEVELOPMENT_RULES.md`、`CURRENT_HANDOFF.md`、版本 metadata／目前版本斷言與重建 standalone `index.html`。
- 新增：`BUILD_VERSION_V5_3_359.txt`、`UPDATE_AUDIT_V5_3_359_MELEE_VFX_GREEN_ARTIFACT.md`、`scripts/test-v5.3.359-melee-vfx-png-integrity.js`；正式 SHA 文件於封裝階段建立；刪除 0。
- SHA 文件建立前：1109 檔／242 JS／81 standalone；相較 v5.3.358 既有檔案變更 90、新增 3、刪除 0。
- owner 不變：普通近戰 VFX／`playMeleeFx()` 仍由 `js/core/game-runtime.js` 管理；standalone 仍由 `scripts/build-standalone.js` 產生。
- 未實測：Android `content://`、手機版面／觸控、地圖拖曳、長按／拖放、音效播放、實際動畫呈現與完整實際遊戲流程。

## v5.3.360 交付摘要
- 上一版基準：`ZeroCase_v5.3.359.zip`；新版正式完整 ZIP：`ZeroCase_v5.3.360.zip`；正式入口：根目錄 `index.html`。
- 功能直接新增：`scripts/test-v5.3.360-vfx-visual-sanity.js`；不修改任何既有 VFX 圖片或戰鬥玩法。
- 新增：`BUILD_VERSION_V5_3_360.txt`、`UPDATE_AUDIT_V5_3_360_VFX_VISUAL_SANITY_GATE.md`、`scripts/test-v5.3.360-vfx-visual-sanity.js`；刪除 0。
- owner 不變：普通近戰 VFX／`playMeleeFx()` 仍由 `js/core/game-runtime.js` 管理；standalone 仍由 `scripts/build-standalone.js` 產生。
- 永久發布閘門：PNG 結構完整性測試 + RGBA 視覺健全性測試；後者檢查異常綠／青色集中偽影。
- 未實測：Android `content://`、手機版面／觸控、GPU 實際渲染、音效播放、實際動畫呈現與完整實際遊戲流程。


## v5.3.361 全媒體資產自動完整性發布閘門
- 上一版基準：`ZeroCase_v5.3.360.zip`；新版正式完整 ZIP：`ZeroCase_v5.3.361.zip`；正式入口：根目錄 `index.html`。
- 功能直接修改：`js/core/game-runtime.js`；新增 `scripts/test-v5.3.361-media-asset-integrity.js`（含全媒體自動探索完整性與既有動畫／媒體序列數量下降保護）、`BUILD_VERSION_V5_3_361.txt`、`UPDATE_AUDIT_V5_3_361_MEDIA_ASSET_GATE.md`；刪除 0。
- liao 立繪只使用使用者本次原圖做 Alpha 去背，1024×1536 且人物 RGB 與原圖逐像素一致；另修復 8 個損毀動畫／VFX data URI（一般 VFX 1、Shotgun 2、Pistol 3、claw 2），全部 1:1 替換，`game-runtime.js` 內嵌圖片項目維持基準 73 個。
- 永久發布閘門自動探索實體與 JS 內嵌圖片／音效，未來新增同類正式媒體自動納管；v5.3.360 既有媒體／動畫序列數量作最低基準，非授權少幀直接失敗。
- 發布資料：1121 檔／244 JS／81 standalone；相較 v5.3.360 修改既有 65、新增 5、刪除 0；全媒體掃描 215 個 payload；CURRENT_HANDOFF 157 條 node 必要命令通過。
- 未實測：Android `content://`、手機版面／觸控、GPU 實際渲染、實際音效播放、動畫呈現與完整實際遊戲流程。


## v5.3.362 瞄準視野與命中率交接
- 最新正式版本：`ZeroCase_v5.3.362`；上一版基準：`ZeroCase_v5.3.361.zip`；正式完整 ZIP：`ZeroCase_v5.3.362.zip`；正式入口：根目錄 `index.html`。
- 修改既有：四個功能 owner、`scripts/test-v5.3.198-visibility.js`、`scripts/test-v5.3.338-fal-cinematic-audio.js`，以及正式版本 metadata／當前版本斷言、`ARCHITECTURE.md`、`DEVELOPMENT_RULES.md`、本文件、兩份 manifest 與 builder 產物 `index.html`；完整 67 檔逐項見本版更新稽核。
- 新增：`BUILD_VERSION_V5_3_362.txt`、`UPDATE_AUDIT_V5_3_362_AIM_VISION_HIT.md`、`scripts/test-v5.3.362-aim-vision-hit.js`、本版 SHA 清單及獨立校驗檔；刪除：0。
- owner／重要 API：`ZERO_CASE_VISIBILITY.viewRange`、`ZERO_CASE_WEAPON_REGISTRY.hitChance`、`playerAim`／`zeroCaseIsWeaponAimed`／`zeroCaseClearWeaponAim` 與正式 cinematic 射擊維持既有唯一 owner；無新的事件或存檔欄位。
- 必做命令：本文件「接手前必做」區段 155 條測試，並執行 `node scripts/check-version-consistency.js --release --target-zip=ZeroCase_v5.3.362.zip`、`node scripts/check-runtime-owners.js`、`node scripts/build-standalone.js --check` 及本版 SHA 校驗。
- 測試紀錄：155 條必要測試、owner、standalone 同步、完整 SHA 與發布模式版本一致性均通過，失敗 0、SKIP 0；ZIP 解壓及保存後重新取得的 ZIP 解壓重測也均通過。全部 245 個 JS 與 standalone 81 段內嵌 script 語法通過。
- 已知限制／未實測：Android `content://`、真實手機版面與觸控、長按／拖曳、音效、動畫及完整實際遊戲流程未測試。未完成架構問題：既有相容 fallback 射擊路徑保留並與 cinematic 判定同步。下一階段建議：在 Android 實機以普通槍與強制瞄準槍分別驗收 5 格／延伸視野與回合清除時機。


## v5.3.363 Model 70 彈殼聲交接
- 最新正式版本：`ZeroCase_v5.3.363`；上一版完整母檔：`ZeroCase_v5.3.362.zip`；正式完整 ZIP：`ZeroCase_v5.3.363.zip`；正式入口：根目錄 `index.html`。
- 實際修改：玩家 Model 70 開槍後拉栓結束才播放新彈殼聲；原始 WAV 保留，standalone 內嵌相同位元組。既有功能檔案 `js/audio/local-sfx-registry.js`、`js/combat/cinematic-camera.js`、`js/core/game-runtime.js` 及合法新預期的 `scripts/test-v5.3.356-model70-player.js`；其餘版本同步既有檔案與逐檔清單見本版稽核。
- 新增：WAV 正式素材、本版 BUILD_VERSION、更新稽核、直接測試、SHA 清單與獨立校驗檔；刪除 0。母檔 1,126 檔／245 JS，新版 1,132 檔／246 JS／81 standalone。
- owner／重要 API：既有 `playLocalSfx` 仍由 Local SFX Registry 擁有，正式射擊由 cinematic owner 負責、runtime fallback 保持同步；沒有新增事件、公開 API owner、存檔欄位。
- 基準／發布命令：本文件「接手前必做」156 條、`node scripts/check-version-consistency.js --release --target-zip=ZeroCase_v5.3.363.zip`、`node scripts/check-runtime-owners.js`、`node scripts/build-standalone.js --check`、本版 SHA 驗證。
- 測試紀錄：156 條必要測試通過，失敗 0、SKIP 0；246 個 JS 與 81 段內嵌 script 語法、owner、standalone 同步、完整 SHA、發布版版本一致性及保存後 ZIP 解壓重測均通過。
- 已知限制／實機未測：Android `content://`、手機音效實際播放與音量平衡、觸控、長按／拖曳、動畫及完整遊戲流程未測試。未完成架構問題：既有 fallback 射擊維持相容並受同一音效順序測試。下一階段建議：依使用者回報處理手／腳重傷操作入口漏判，仍沿用止痛藥規則。


## v5.3.364 重傷行動入口交接
- 最新正式版本：`ZeroCase_v5.3.364`；上一版母檔：`ZeroCase_v5.3.363.zip`；正式完整 ZIP：`ZeroCase_v5.3.364.zip`；入口：根目錄 `index.html`。
- 功能 owner：`js/status/status-system-v1.js` 維持原判定；`js/core/game-runtime.js` 的格子移動、槍械選單與 fallback 攻擊，以及 `js/combat/cinematic-camera.js` 的正式目標選擇加入重傷檢查。無新狀態欄位、事件、素材或 API。
- 驗證：本文件接手測試、版本一致性、owner、standalone 同步、完整 SHA；實機觸控與完整遊戲流程待 Android 驗收。


## v5.3.365 裝備槍圖與麥琪棋盤圖示交接
- 最新正式版本：`ZeroCase_v5.3.365`；母檔：`ZeroCase_v5.3.364.zip`；正式完整 ZIP：`ZeroCase_v5.3.365.zip`；入口：根目錄 `index.html`。
- 既有功能檔案：`js/inventory/unified-item-visuals.js` 補 Model 70 裝備圖；`js/core/game-runtime.js` 註冊專用棋盤肖像並同步 fallback；`js/terrain/terrain-assets.js` 正式棋盤渲染；`scripts/build-standalone.js` 內嵌圖示。新增來源與透明 PNG、直接測試、版本紀錄、稽核與 SHA 文件。刪除 0；舊檔全部保留。
- Owner：裝備圖片仍由 Unified Item Visuals 擁有；棋盤圖片由既有 runtime 資料與 terrain 正式渲染使用，沒有新增事件或公開戰鬥 API。選角肖像、存檔 schema、醫療與戰鬥數值不變。
- 發布：本文件接手測試、版本閘門、runtime owner、standalone 同步、全檔 SHA 與新 ZIP 解壓再驗；Android `content://`、實機觸控、動態音畫與完整遊戲流程待實機驗收。


## v5.3.366 MP5 射擊動畫交接
- 最新正式版：`ZeroCase_v5.3.366`；完整母檔：`ZeroCase_v5.3.365.zip`；正式完整 ZIP：`ZeroCase_v5.3.366.zip`；入口：根目錄 `index.html`。
- 功能既有檔：`js/core/game-runtime.js` 的 `ZERO_CASE_MP5_VFX`／`playMp5BurstFx`；`scripts/build-standalone.js` 的 MP5 PNG embed。替換兩張既有 MP5 VFX PNG，新增一張終點效果 PNG、三份 SVG 繪圖原稿、本版測試／版本／稽核／SHA 文件；刪除 0，所有既有路徑保留。
- Owner：MP5 VFX 仍為 game-runtime，Weapon Registry 仍為數值 owner；cinematic 與 fallback 射擊共用 `playMp5BurstFx`。不新增事件、DOM ID、存檔欄位或公開戰鬥 API。
- 驗證：本文件接手測試、版本閘門、runtime owner、standalone 同步、全檔 SHA 與新 ZIP 解壓再驗。Android `content://`、實際手機觸控、動畫觀感、音效與完整遊戲流程待實機驗收。


## v5.3.367 快速測試全槍械背包交接
- 最新正式版：`ZeroCase_v5.3.367`；母檔：`ZeroCase_v5.3.366.zip`；正式完整 ZIP：`ZeroCase_v5.3.367.zip`；入口：根目錄 `index.html`。
- 功能修改檔：`js/dev/quick-test.js` 的 `seedModel70Combat`，只擴充快速測試 `ownedItems` 與 `weaponAmmo`；Model 70 起始裝備與 5＋25 發保持。新增專項測試、版本、稽核、SHA 文件；其餘為正式版本同步與 standalone 建置。刪除 0，既有檔案全部保留。
- Owner：Weapon／Item Registry 仍為槍械與背包定義 owner；Quick Test 只設定開發測試初始狀態。沒有新 API、事件、DOM ID 或 save schema。
- 發布：本文件接手測試、版本閘門、runtime owner、standalone 同步、全檔 SHA 與新 ZIP 解壓再驗。Android `content://`、手機觸控、實機槍械切換、音效與完整遊戲流程待實機驗收。

## v5.3.368 六種材料資產交接
- 最新正式版：`ZeroCase_v5.3.368`；上一版基準：`ZeroCase_v5.3.367.zip`；正式完整 ZIP：`ZeroCase_v5.3.368.zip`；正式入口：根目錄 `index.html`。
- 修改既有檔案：Item Registry、Item Assets V2、standalone builder、生成的 index.html、正式版本 metadata／文件及版本耦合回歸。新增六張 PNG、本版測試、BUILD_VERSION、稽核與 SHA 文件；刪除 0。
- Owner 與公開 API：Material Registry 的 `count/add/remove` 與 Item Registry 的 `iconSource/count/inventoryIds` 維持原 owner；不增加公開 API、事件或存檔欄位。
- 基準測試：本文件「接手前必做」全部命令，並執行 `node scripts/check-version-consistency.js --release --target-zip=ZeroCase_v5.3.368.zip`、`node scripts/check-runtime-owners.js`、`node scripts/build-standalone.js --check`、新版完整 SHA 驗證。
- 已知限制與未實測：真實 Android `content://`、手機版面、觸控、拖曳、音效、動畫及完整遊戲流程未測試；尚無新的架構問題。下一階段以手機實機檢查小圖示的辨識度與邊緣。
- 測試結果：母檔 163 條必要命令通過；新版 164 條必要命令含直接測試、醫療／負面狀態、戰鬥、地圖與存讀檔回歸均通過，失敗 0、SKIP 0。251 個 JS、81 段 standalone 模組語法通過；owner、standalone 同步、版本一致性與 SHA 完整性通過。

## v5.3.369 調查拾取閃動交接
- 最新正式版：`ZeroCase_v5.3.369`；上一版基準：`ZeroCase_v5.3.368.zip`；正式完整 ZIP：`ZeroCase_v5.3.369.zip`；正式入口：根目錄 `index.html`。
- 修改既有檔案：`js/exploration/region-system.js`、正式版 metadata 與版本耦合測試、產生的 standalone、ARCHITECTURE、DEVELOPMENT_RULES 及本文件；新增直接測試、BUILD_VERSION、更新稽核及 SHA 文件；刪除 0。
- 正式 owner：Region System 管調查與拾取按鈕事件；Item Registry／Inventory Slots 管物品及空間；不新增公開 API、事件 owner 或存檔欄位。
- 必要基準：本文件「接手前必做」所有命令，`node scripts/check-version-consistency.js --release --target-zip=ZeroCase_v5.3.369.zip`、`node scripts/check-runtime-owners.js`、`node scripts/build-standalone.js --check`、新版 SHA 完整性。
- 測試結果：母檔 164 條命令通過；新版測試與必要回歸、語法、owner、standalone、SHA、版本一致性及重新解壓後驗證見本版稽核。
- 已知限制：Android `content://`、手機觸控、實際動畫、音效與完整遊戲流程未測試。尚無新的架構問題；下一階段以使用者手機重驗拾取視覺。

## v5.3.370 發布驗證
- 相較 v5.3.369：既有檔案修改 89、新增 6、刪除 0；正式檔案總數 1,180，JS 253，standalone 81 modules。
- 「接手前必做」165 條唯一 Node 命令全部通過，0 失敗／0 SKIP；253 個 JS 語法、runtime owner 5／53、standalone 同步、版本一致性與 SHA 完整性通過。
- Android `content://`、手機實際觸控／拖曳、透明圖示視覺與完整遊戲流程：未測試。

## v5.4.2 發布驗證
- 母檔 1,196 檔／256 JS／81 standalone；建立本版 SHA 文件前 1,201 檔／257 JS／81 standalone。
- 修改前完整 SHA 1,194 筆通過；母檔 165 條接手必要命令全數通過，0 失敗。
- 修改後 257 個 JS 語法、165 條必要命令（含 v5.4.2 醫療音效直接測試）、runtime owner 5／53、standalone 81 模組同步與版本一致性均通過。
- 功能直接修改：Local SFX provider、醫療使用 runtime、抗生素成功處置觸發；save schema 14 不變，刪除既有檔案 0。
- Android `content://`、手機觸控、實際音效播放／音量平衡、動畫與完整遊戲流程：未測試。

- 最終 ZIP 候選 fresh extract：完整 SHA、版本閘門、runtime owner、82 standalone、278 JS 語法、專項回歸與 188/188 接手必要命令全部通過，0 FAIL／0 SKIP；本結果寫回後重新封裝最終 ZIP。

## v5.7.0 Enemy Perception 發布驗證
- 母檔 baseline 漏洞先修復後重新驗證：189/189 必要命令 PASS、0 FAIL／0 SKIP，才開始 Enemy Perception 功能修改。
- 修改後：190/190 接手必要 Node 命令 PASS、0 FAIL／0 SKIP；280 個非 history JS 語法、runtime owner 5／53、82 standalone、版本一致性均 PASS。
- 相較 v5.6.2：74 個既有檔案修改；4 個舊 current metadata 以相同 SHA 歸檔；新增 9；實質刪除 0。save schema 14 不變。
- 第一輪 ZIP 候選 fresh extract：完整 SHA、release gate、runtime owner、82 standalone、專項回歸與 190/190 接手必要命令全部 PASS，0 FAIL／0 SKIP；本結果寫回後重新封裝最終 ZIP。
- Android `content://` 實機瞄準 UI、20×20 感知節奏、感染者槍聲聚集壓力與完整遊戲流程：未測試。

## v5.7.6 發布驗證
- 修改後 196/196 接手必要命令 PASS、0 FAIL／0 SKIP；286 個非 history JS 語法 PASS；runtime owner 5／53、82 standalone、版本一致性 PASS。
- 四部位傷勢採共用 HP；四部位身體裝備欄已建立；save schema 15 對舊版提供預設／投影相容。
- Android `content://`、實機觸控／版面、傷勢節奏與完整遊戲流程：未測試。

## v5.8.8 封裝前最終工作樹驗證
- 211／211 必要命令、302／302 JavaScript 語法、版本／owner／HTTP、完整 SHA 與自身校驗通過；失敗 0、未測試命令 0。
- 54 份既有檔修改、14 份新增、四份前版 metadata 原位元組歸檔；實質刪除 0、白名單外變更 0。共 1697 檔、1695 筆完整 SHA、82 runtime 模組／71 CSS／242 媒體。
- 獨立審查指出的圖集裁切問題已修正；實際內容遮罩回歸與原等分負向樣本驗證通過。
- Android、觸控、瀏覽器主觀動畫／音效與完整人工遊玩仍為未測試，環境沒有實體裝置或可執行瀏覽器。

## v5.8.9 封裝前驗證
- 212／212 必要命令、303／303 JS語法、完整SHA與自身、版本／ZIP／owner／HTTP均通過；失敗0、未測試命令0。
- 53既有檔修改、9新增、四份前版metadata原樣歸檔；實質刪除0、白名單外0。共1706檔／1704SHA；82runtime模組、71CSS、242媒體保持。
- 原PNG與全部既有素材、canonical AI檔案原位元組不變。獨立審查無Critical／Important；Minor等比例直接斷言已補上，刻意壓扁圖片負向樣本實際失敗、正式正向通過。
- Android／觸控、瀏覽器實際動畫／音效與完整人工遊玩仍為未測試；正式ZIP須重新解壓、保存後重取並完整驗證後才可交付。

## v5.8.10 封裝前驗證結果
- 213必要命令／304JS語法全通過；55既有修改／15新增／4原樣metadata歸檔，實質刪除0、白名單外0、意外遺失0。1721檔／1719SHA、82runtime模組／71CSS／249媒體。
- 本次兩種喪屍聲畫直接測試、既有VFX／可見內容／固定落點、Save相容、版本／owner／HTTP與全部前版必要回歸通過。既有38測試僅同步版本字串，其餘斷言原樣。
- 原PNG／圖集資料、canonical AI、既有素材及存檔邏輯完整保留；最終ZIP仍須正式packager重新解壓及保存後重取全驗。人工瀏覽器聲畫、Android／觸控、完整人工遊玩未測試（環境限制）。

## v5.8.11 封裝前實際驗證
- 214／214必要命令、305／305JS語法、版本5.8.11／Build418／Parent5.8.10、5事件owner／54 critical API、82runtime模組／71CSS／249媒體、HTTP與完整SHA／清單自身：通過；失敗0、必要命令未測試0。
- 55既有修改、8新增、4份前版metadata原位元組歸檔；1729完整檔案／1727 SHA。白名單外0、實質刪除0、意外遺失0。
- 全部既有素材／CSS／圖集幀／遮罩／visibleBounds／載入順序原樣。44份既有JS（含38測試）僅改現行版本字串；兩份演出舊測試僅合法更新與本次需求衝突斷言，其他斷言保留。
- 直接回歸涵蓋八方向、旋轉格內幾何、中心及四鄰格完整擴散、未命中／離開範圍／不同視野、一次聲音、原速1.94秒、取消／例外清理、九種圖片動作與快槍兩發後座。15×15／20×20／12×18全部841格十字與正式gridSlot邊界通過；新／舊／缺欄位／異常存檔沿必要Save回歸通過，Save schema16不變。
- 人工瀏覽器聲畫、實體Android／觸控與完整人工遊玩：未測試，因環境無相應瀏覽器或裝置。發布ZIP仍須正式packager重新解壓全驗，保存後重取全驗才交付。

## v5.8.12 封裝前實際驗證
- 215／215必要命令、306／306非history JS語法、1735筆完整SHA／清單自身、版本5.8.12／Build419／Parent5.8.11、5事件owner／54 critical API、82 runtime模組／71 CSS／249媒體及HTTP：通過。失敗0、必要命令未測試0。
- 孵化者八方向與固定目標、旋轉後格內幾何、360ms跨格下降及每格／viewport位置、450ms水平完整十字、冷載入聲畫銜接、一次原速音效、拒絕／逾時與下降前段／落地後取消清理：通過。其餘八種敵人演出、15×15／20×20／矩形841格邊界與新／舊／缺欄位／異常存檔必要回歸：通過。
- 56既有檔修改、8新增、4份前版metadata原位元組歸檔；1737完整檔案／1735SHA，既有素材、CSS、canonical AI、圖集配置、載入順序原樣；白名單外0、實質刪除0、意外遺失0。44份JS僅現行版本字串同步。
- 人工瀏覽器聲畫、Android／觸控與完整人工遊玩：未測試，無可執行瀏覽器或實體裝置。必須使用正式packager完成最終ZIP重新解壓全驗，並保存後重取再全驗，才能交付。

- 獨立程式審查未發現Critical／Important；Minor鏡頭／縮放途中變動測試已補上並實跑通過。

## v5.8.13 封裝前實際驗證
- 本次工作樹 216／216 必要命令、307／307 非 history JS 語法、1744 筆完整 SHA／清單自身、版本 5.8.13／Build 420／Parent 5.8.12、5 個事件 owner／55 個 critical API、82 執行模組／71 CSS／249 媒體與 HTTP：通過。必要命令失敗 0、未測試 0。
- 14 群鏡頭直接回歸通過：三格合法方向與全地圖邊界、不同格寬高／字級、本體與受擊浮字取景、迷霧保護、投擲與固定落點／完整十字、未命中／玩家移位、立即 HP、動畫／浮字等待、取消／地圖切換、render 鎖定、缺少 viewport／幾何例外。
- 53 個既有檔修改、9 個新增、4 份前版 metadata 原位元組歸檔；1746 個完整檔案，白名單外修改 0、非預期新增 0、實質刪除／意外遺失 0。44 份 JS 僅版本字串同步；既有素材、CSS、game-runtime、存檔格式與載入順序保持。
- 獨立唯讀審查無 Critical／Important；浮字等待與實際字級測試缺口已補並實跑。一次舊回歸的宣告格式失敗已在產品程式保留正式入口形式後解決，未修改／降低正確測試。
- 人工瀏覽器聲畫、Android／觸控與完整人工遊玩：未測試，沒有可執行瀏覽器或實體裝置。地圖最上兩列的下降起點可能沿原 viewport 裁切；全部合法十字格保持可見。正式 packager 必須以實際 ZIP 重新解壓全驗，保存後重取再全驗，完成後才能交付。

## v5.9.0 本次實際驗證記錄
- 修改後全部217項必要命令、308份非history JS語法、1755筆SHA與清單自身、版本／Build／Parent／Release Identity、owner、模組與external-http驗證：通過。21組直接污染／回合回歸：通過；覆蓋實際命中與0傷害、腐植中心／十字僅一次、抗生素、新舊存檔／null異常、五槽／匯出匯入、清場狀態冷卻／AP、技能最後AP、旅館街道接續、安全屋清洗、Region持久污染與Terrain實際自訂開場。
- 白名單差異稽核：72既有檔變更、11新增、4份舊metadata原bytes歸檔；1757檔，白名單外變更／新增／意外遺失均0；345份assets／CSS檔全部原bytes保留。82模組／71CSS／249媒體、5事件owner／55 critical API與順序保持。
- 舊測試合法同步：現行版本與schema17；感染倒數／隨機感染／腐植感染分支因本次需求改成污染值。巨噬者震盪不改玩法，改由既有Player Action owner統一下一回合扣除一次；舊靜態位置斷言同步正式owner，並加實際連續兩回合API驗證懲罰清除。其餘既有玩法及媒體斷言保留。
- 審查兩項Important經紅→綠修正：schema17明確null不得默默歸0、旅館出口接續街道不得補AP。複核無未解Critical／Important。
- 這份來源結果不替代最終ZIP驗證。正式packager重新全驗來源與候選ZIPfresh extract，最終正式ZIP另行解壓全驗並保存後重取全驗；只有全部通過才交付。最終ZIP大小及自身SHA在交付報告外部提供，避免自我雜湊循環。
- 未測試：人工瀏覽器聲畫、完整人工遊玩、實體Android／手機版面／觸控／長按／拖放／地圖拖曳；原因為本環境沒有可執行人工瀏覽器與實體裝置。無已知自動驗證阻斷；現有正式地圖保持正常，污染地圖可在選角頁自訂測試，清洗艙尚未新增。

## v5.9.1 本次實際驗證記錄
- 修改後218項必要命令、309份非history JS語法、1766筆SHA及清單自身、版本／Build／Parent／Release Identity、owner／模組／external-http：通過。新增12組直接回歸：通過，涵蓋流血五層／低HP實際浮字、污染不洗版但死亡保留、六種固定狀態／完整數值、瞄準／止痛藥／未來唯讀效果、詳情點擊／HTML轉義、醫療AP與狀態文字、實際觸地+120ms、冷圖／冷聲／靜音／音效拒絕、完整幀／聲音保持、中心四鄰只一次、取消／換圖／缺圖fallback。
- 白名單60既有檔允許，實際59既有檔變更；test-v5.9.0-pollution-turns.js經檢查不需改動、保留原bytes。新增11檔、4份舊metadata原bytes歸檔，全部1768檔。白名單外變更／新增／意外遺失均0；344份assets及其他CSS保持，只有css/zero-case-071.css依需求變更並同步manifest SHA。82模組／71CSS／249媒體、5事件owner／55critical API與順序保持。
- 舊測試同步只限正式version字串及本次實際改變的Status呈現owner、觸地HP時間；其他玩法／資產／音效／保存斷言不降低。初次完整回歸test-v5.3.225流血原始公式字串失敗，恢復產品原公式且該測試不修改，重新全驗通過。完整失敗／修正記錄見validation.json。
- 獨立程式碼審查無未解Critical／Important。Save schema17、污染／回合、五槽／匯出匯入／舊資料與異常載入均經既有必要回歸通過。
- 本記錄為修改後來源驗證；正式packager仍需全驗來源及候選ZIP新解壓，最終正式ZIP再新位置全驗並保存後重取全驗，全部通過才交付。ZIP自身SHA及實際大小於最終交付報告外部提供，避免自我雜湊循環。
- 未測試：人工瀏覽器聲畫、手機版面／觸控／長按／拖放／地圖拖曳、實體Android及完整人工遊玩；環境沒有可執行人工瀏覽器與實體裝置。無已知自動驗證阻斷；清洗艙尚未新增；小螢幕全狀態以整頁捲動保留可達性。

## v5.9.2 本次實際驗證記錄
- 修改後219項必要命令、310份非history JS語法、1777筆完整SHA及自身、版本／Build／Parent／Release Identity、owner／manifest／external-http均實際通過，532項來源檢查通過。新增5組直接回歸與既有v5.9.1十二組、污染回合／存檔全部必要回歸通過。4組先在本次唯讀母檔失敗，另1組實際重現舊CSS9px徽記衝突後修正，完整紅→綠結果在red.json。
- 白名單55既有檔，實際55變更；新增11檔、4份舊metadata原bytes歸檔，總1779檔。白名單外修改／新增／遺失均0；344份素材及其他CSS原bytes保留。44份JS只同步version字串，game-runtime／canonical AI／Terrain原bytes保持，事件owner及critical API／82模組／71CSS／249媒體順序不變。
- 獨立審查兩項已修正：數字不套Terrain的9px角落徽記；事件外框保底86px，涵蓋58px紀錄／26px內距／2px邊框。複核及5+12組回歸通過，無未解Critical／Important；原樣保留所有非本次需求改變的測試。
- Save schema17、護甲玩法／數值及新欄位未變。護甲值只隱藏預留；本版是呈現調整。人工瀏覽器聲畫、手機版面／觸控／長按／拖放／地圖拖曳、實體Android及完整人工遊玩未測試；環境無可執行人工瀏覽器／實體裝置，CSS與VM自動檢查不等於實機。
- 來源結果不是交付完成證據：本記錄寫入後重建SHA、正式packager再全驗來源及候選ZIP fresh extract，最終ZIP另開新位置全驗，再保存後重取全驗。只有全部通過才交付；ZIP自身SHA、大小與保存識別於最終交付報告外部提供。

## v5.9.3 本次實際驗證記錄
- 新直接回歸5組通過，4組先在本次唯讀母檔實際失敗；另1組保護下降／等聲音／觸地前取消。新舊污染／傷害／觸地延遲／新舊存檔、220條必要命令、311份非history JS語法及版本／Identity／owner／HTTP均通過；來源534項驗證記錄見validation.json。CSS檢查只驗尺寸預算，未冒稱真實手機版面驗收。
- 初版五格獨立更新被原v5.8.12鏡頭移動／縮放測試抓到短暫不同步；已改為同一drawFrame更新五個surface，未修改該正確測試，原測試重新通過。原v5.9.1十二組觸地／HP／污染／取消／缺圖回歸完整保留通過；原v5.9.2五組生效者／數字／詳情回歸通過。
- 55個預期既有檔全部變更、11新增檔、4份母版metadata原bytes歸檔；總1790檔，1788筆完整SHA及自身。非預期修改／新增／遺失均0；344份素材及其他CSS保持原bytes，44份JS只同步version。canonical AI、Status及Terrain原bytes保持，82模組／71CSS／249媒體／owner／public API／Save schema17不變。
- 獨立唯讀審查及實測新v5.9.3、v5.9.1、v5.8.12、v5.8.11、v5.9.2回歸全部通過，無未解Critical／Important。clip IDs使用原serial，五格共用同一遮罩與原圖，不改素材。舊v5.8.11鄰格首幀與幀範圍兩項呈現斷言依本次需求合法同步，其餘保留。
- 人工瀏覽器聲畫、手機實際版面／局部捲動／觸控／長按／拖放／地圖拖曳、實體Android及完整人工遊玩：未測試。已嘗試啟動可用Playwright，但Chromium執行檔不存在；無實體裝置。實際clip rendering、字型寬度與觸控需後續實機驗收，沒有已知自動發布阻斷。
- 本記錄寫入後重建SHA，正式packager全驗來源及候選ZIP新解壓，最終正式ZIP另外新位置解壓全驗，保存後重取比對大小／SHA再全驗；只有全部通過才正式交付。ZIP自身SHA／大小及持久識別由最終交付在ZIP外回報，避免自我雜湊循環。下一次只能以最後正式完整ZIP作唯一母檔。

## v5.9.4 本次實際驗證記錄
- 新增兩組直接回歸先於當輪唯讀母檔實際失敗，修正後通過；污染1／7／99只呈現目前數字、0隱藏、正式值保持、回合及層數／詳情保留，以及CSS同中心軸／等寬／既有小尺寸限制通過。原v5.9.1十二組、v5.9.2五組、v5.9.3五組及全部新舊存檔／污染／回合必要回歸通過。
- 221必要命令、312非history JS、版本／Build／Parent／Release Identity、owner／HTTP／同步及完整SHA與自身，本次來源536項通過。產品差異只一行Status數值呈現、兩行CSS對齊及欄寬；canonical AI／Terrain／game-runtime及全部素材原bytes保持。
- 57既有檔變更、11新增檔、4份母版metadata原bytes歸檔；1801檔，1799筆完整SHA及自身。非預期修改／新增／遺失0，344份素材與其他CSS保持。44份JS僅version字串同步；三份舊測試只合法更新本次顯示格式／寬度，其他斷言保留。
- Save schema17、82模組／71CSS／249媒體／owner／public API及順序不變，左HP／裝備、事件保底、狀態高度限制與完整五格下降及觸地後120ms結算維持。
- 人工瀏覽器聲畫、手機實際中心對齊／版面／觸控／長按／拖放／地圖拖曳、實體Android及完整人工遊玩：未測試。環境無Chromium執行檔及實體裝置；CSS規則檢查不等於實際瀏覽器像素驗收。沒有已知自動發布阻斷，實機呈現仍待驗收。
- 記錄寫入後重建SHA，正式packager重新全驗來源及候選ZIP；另從最終正式ZIP新位置解壓全驗，保存後重取比對大小／SHA再全驗。只有全部通過才交付；最終ZIP自身SHA、大小與持久識別於交付在ZIP外回報，不寫回ZIP自身。下一次只認最後完整正式ZIP為唯一母檔。

## v5.9.5 本次實際來源驗證
- 222／222 條必要命令通過；313／313 份非歷史 JavaScript 語法通過；必要命令失敗與未測試均為 0。既有新／舊存檔、缺欄位與異常資料、五槽／匯出匯入、全部敵人與圖片動作、污染／回合、鏡頭／VFX、HTTP、owner 及載入順序沿必要回歸實際重新驗證。
- 十張 RGBA 完整解碼、原尺寸、RGB 每個像素完全一致、透明角落及不透明主體、九種實例／男女外觀與正式媒體引用通過。背景及一像素相鄰邊緣只改 Alpha；去背腳本完整保留，PNG 先在記憶體完整編碼與解碼，再寫檔並重新解碼。獵食者首次輸出曾截斷於 IDAT，已由同一母檔原圖重新完整編碼，未修改或忽略任何解碼測試。
- 來源共 1824 檔／1822 筆正式 SHA（另含清單與自身校驗檔）；52 份既有修改、27 份新增、四份母版 metadata 原 bytes 歸檔；實質刪除、白名單外修改／新增及意外遺失均 0。43 份 JS 僅現行版本字串同步；Enemy Registry 另同步十張正式圖源。345 份原素材與 CSS 原 bytes 保留。
- 原武器／敵人數值、Save schema 17、5 個事件 owner／55 個 critical API、82 個 HTTP 模組／71 份 CSS 與載入順序保持；資產清單新增十張，259 份媒體全部核對大小、SHA 及 HTTP 路徑。沒有新增 gameplay owner、公開 API、事件或存檔欄位。
- 原始圖在深色背景的極暗邊緣不能由色值完全判斷前景語意；本版採低亮度中性色連通背景與有限邊緣 Alpha，並人工檢視棋盤底預覽。手機實際縮放／細髮及暗色輪廓仍需實機驗收，不以預覽冒充手機通過。
- 正式 packager、最終 ZIP 新位置解壓、保存後重取／ZIP 大小及 SHA 一致性與全部必要回歸必須在交付前實際完成，結果於 ZIP 外部交付回報；當前 ZIP SHA 不寫回自身。

## v5.9.6 本次實際來源驗證
- 223／223 必要命令、314／314 非歷史JS語法、新舊存檔／缺欄位／異常資料／五槽匯出匯入、版本／Build／Parent／Release Identity、5事件owner／55 critical API、82模組／71CSS／259媒體與HTTP均實際通過。必要命令失敗0、未測試0。
- 22組直接回歸通過；10組先在本次未修改母檔失敗、12組維持正確原行為。全部CSS及媒體、Status與Player Actions正式owner原bytes保持；只接入成本與移除刻度輸出。
- 修改既有57份，新增16份（含四份上一版metadata原bytes歸檔）；原正式內容實質刪除0、白名單外修改／新增0、意外遺失0。共1836檔／1834筆SHA及清單自身。
- 獨立只讀審查未發現重大程式問題。專項測試涵蓋纏鬥略過；實際免費位移完結及手傷各技能組合沿既有必要回歸，未逐一新增專項。Android實機、觸控、人工聲畫及完整人工遊玩未測試。
- 必須以正式packager封裝、最終ZIP新位置解壓全套驗證、保存後重取大小／SHA一致及全套驗證完成後交付；最終ZIP SHA僅於外部交付回報。

## v5.9.7 本次實際來源驗證
- 224／224必要命令、315／315非歷史JS語法、完整SHA及清單自身、Version5.9.7／Build428／Parent5.9.6 Build427、Release Identity、5事件owner／55 critical API、82模組／71CSS／259媒體及HTTP於本次執行通過。必要命令失敗0、未測試0。完整結果見docs/inventory-v5.9.7/validation.json。
- 18組直接回歸通過，14組先於本次未修改母檔實際失敗，4組保護原正確行為。單一／複數手腳傷勢、token、滿血可處置、選擇前不扣／不播、無物品／無傷及重複事件皆實際驗證；原治療消耗與行動結算保持。
- 54個既有檔修改、17個新增（包含四份前版metadata原bytes歸檔），共1849檔／1847筆SHA及自身；非預期修改／新增／實質刪除／意外遺失0；355份原素材與CSS完全保持。版本測試只同步current版本及清單，v5.4.2只同步本次授權夾板音效斷言；全部原功能斷言保持。
- 獨立唯讀程式碼審查沒有發布阻斷問題，owner／API／存檔schema17與載入架構維持。既有新／舊／缺欄位／異常存檔、五槽與.zcsave回歸沿全部必要命令實際通過。
- Android實機、人工手機版面／觸控／長按／拖放／地圖拖曳、實際聲畫及完整人工遊玩：未測試。Playwright套件可用，但Chromium執行檔不存在；沒有實體Android。本次VM／HTTP不代替實機驗收。
- 記錄寫入後重建SHA；正式packager全驗來源與候選ZIP新解壓，再對最終ZIP與保存後重取的ZIP各新解壓全驗。只有全部通過才交付；最終ZIP大小／SHA與保存識別在外部交付回報，不寫回自身ZIP。下一次只以最後正式完整ZIP為母檔。

## v5.9.9 本次實際來源驗證
母檔543基準通過；修改後545檢查通過（226必要命令、317JS語法、完整SHA與清單自身），38直接回歸通過；32組先在本輪唯讀母檔重現失敗、6組保護原正常行為。獨立審查及退出缺口修正後複查通過，v5.3.348合法新需求斷言同步亦審查及實測通過。
白名單差異：64修改、19新增、4份發布metadata原bytes歸檔；1880完整檔案、1878SHA項目，原素材與CSS全部保持，82HTTP模組／71CSS／262媒體／5事件owner／55 critical API及Save schema17保持。完整記錄於docs/aim-v5.9.9/。
本紀錄是修改後來源檢查：寫入後重建SHA，正式packager全驗來源與候選ZIP新解壓，最終ZIP再新位置全驗並保存後實際取回核對大小／SHA再全驗，全部通過才交付；ZIP自身大小／SHA與保存識別於ZIP外最終回報。Android／Chromium實機聲畫、觸控及完整人工遊玩未測試，沒有裝置與Chromium。

本次封裝前實際驗證：245／245必要Node命令、336／336非歷史JS語法通過，必要失敗0、必要未測試0。新專項11組及獨立遷移／claims矩陣10組通過。白名單60既有修改／54新增（包含四份原樣歸檔），實質刪除0、白名單外0；最終2278檔／82模組／71CSS／344媒體。完整SHA與最終ZIP新解壓、保存重取全驗仍須實際完成後才交付。
