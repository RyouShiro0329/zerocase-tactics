# ZeroCase v5.12.1｜旅館牆窗方向與玻璃互動（現行補充）

- 正式母檔 ZeroCase_v5.12.0.zip（Build452）；新版本 v5.12.1／Build453，Parent v5.12.0／Build452；僅遊戲更新，編輯器保持獨立正式版本鏈。
- Region 單一 owner 管理 windows、brokenWindows、樓層序列化與槍擊破裂。map.walls 持續阻擋移動；Visibility／Terrain 射線須跳過 windows 格；Phaser 單一 terrain owner 消費 tileRotations 與破裂狀態。
- 既有 Save schema17 不變；破裂格位使用區域快照的可選 brokenWindows 陣列，合法視窗格位才可還原。跨樓層保存，不清除敵人／調查／獎勵。
- 僅以本輪新增正式回歸及原必做清單驗證；真實瀏覽器視覺和 Android 實機分別標示，不得以 Node 代替畫面。

# ZeroCase v5.12.0｜麥琪三層廢棄旅館與調查補給接入

- 唯一正式母檔：ZeroCase_v5.11.1.zip，164942063 bytes，SHA-256 25e7372fe55905d6faf9b5c733cdf4f7b17952f7ac8c516c922665c9cb1165d1；本版 MINOR v5.12.0／Build452，直接 Parent 5.11.1／Build451，發布時間 2026-10-29T00:13:54+08:00（Asia/Taipei）。僅遊戲更新，編輯器不變。
- 麥琪新遊戲從廢棄旅館三樓 20×20 起點開始；二樓、一樓採 JSON 固定樓梯、門和家具占格，保留地形、戰鬥、道具與 save schema 17 原 owner。其他角色／快速測試仍是原本 40×40 空白場。
- 啟用調查 36 項；醫療物品、火藥與製作材料各有明確文本與唯一 claims，不重複發獎；急救敷料包 2、夾板 2，貝瑞塔一次取得及備彈。
- 一樓地下電子門保留鎖定及伏筆，不強制開啟不存在的正式地下地圖；一樓離館過渡接既有安全屋 owner，舊街區追擊地圖沒有恢復，視為已知未接入項。
- 正式圖像來源為本輪三層地圖配置內 316 項逐 SHA 校驗的可攜式圖片，本次僅安裝需要的 50 件至 Phaser 地形 owner。完整設計 JSON 與變更稽核保存在 docs/hotel-entry-v5.12.0。
- 版本／發布／回歸驗證以 CURRENT_HANDOFF.md 正式基準與驗收紀錄為準；Android 實機尚未測試時須明列，不得以 Chromium 模擬取代。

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

# ZeroCase v5.8.12｜孵化者投擲朝向、下降軌跡與水平腐殖十字
- 本次唯一母檔：ZeroCase_v5.8.11.zip／Build418／117948492 bytes；SHA-256 e0ff167476a0fedcb877e5b1bdf33bd8fa16b9fdc86c4e939533146259477eb7。正式v5.8.12／Build419／Parent5.8.11。
- 投擲使用來源→既有固定_artilleryTargetSlot的畫面幾何，校正原素材朝右上約60度的軸向；不追蹤移動後玩家。巨噬者與其他敵人演出保留。
- 腐殖體先以原下降第0幀從落點上方1.8格加速下降360ms，接原圖集0～2幀及原聲音90ms無聲頭段；冷載入與音效真正開始之後才接原落地時軸。無額外音效、PCM與playbackRate不變；正常全段2.30秒，肉聲仍原速1.94秒檔案（包含90ms無聲頭段）。
- 下降物等比例限制35%格寬／45%格高，下降路徑跨格但由viewport裁切；爆開及全部十字鄰格保持原素材水平0度、格內98%等比例及viewport裁切，全部原幀3～11完整演出。不論命中、玩家位置或視野均保留正式已鎖定十字。
- game-runtime.js沿既有combatFx／圖片owner；canonical cinematic-camera.js、Terrain artillerySlots、音效owner與全部素材原位元組保留。82runtime模組／71CSS／249媒體、5事件owner／54 API、載入順序、Save schema16、HP／AP／傷害／固定落點與十字半徑1不變。
- 修改前1729檔／1727SHA及自身、214必要命令／305JS語法、ZIP編碼／CRC／版本／owner／HTTP基準通過。新直接測試在本次未修改母檔重現投擲、下降時間與地面旋轉缺漏，再驗證正式修正。
- 56既有檔修改、8新增、4份舊metadata原位元組歸檔；白名單與結果見docs/incubator-v5.8.12/。四份舊呈現測試僅合法更新本次需求改變的投擲旋轉幾何、下降跨格／幀0軌跡與前段時間；所有玩法、音檔原速／bytes、其他敵人時軸斷言保留。
- 人工瀏覽器聲畫、實體Android／觸控、完整人工遊玩：未測試，本環境無可執行瀏覽器或實體裝置。此版不恢復content://，正式external-http入口保持。
本版使用者明確要求可見下降軌跡與水平地面十字；本節取代歷史v5.8.9下降限單格、v5.8.11鄰格依方向旋轉及1940ms視覺全段的呈現約束。原圖／完整幀、格內地面效果、viewport裁切、固定落點、立即HP提交與原速音效約束保持。


## v5.8.11｜全敵人圖片動作、巨噬者方向與完整腐殖十字
- 唯一母檔 ZeroCase_v5.8.10.zip／Build417／117837911 bytes，SHA-256 0eee09e9aa1f7c07c4dd4f416c015c3bba4cd27f9c90aa4658711e0a96afb046。正式v5.8.11／Build418／Parent5.8.10。
- 感染者／獵食者／收割者新增整張圖片蓄力、出手、回彈；割喉者新增揮刀，快槍手／索命客／老獵人每次實際射擊新增後座。既有音效、時長與裝填規則保留，圖片動作不重播音效。
- 巨噬者衝擊由來源→目標的畫面幾何決定八方向及任意角度；圖片本體與衝擊方向一致。逐幀依旋轉後可見本體尺寸等比例填至格內98%，保留全部原PNG／遮罩／完整幀與原速音效。
- 孵化者落地使用canonical artillerySlots產生的同一傷害十字；中心下降90ms後，四鄰格同時播放原爆開／擴散幀3～11，依中心→鄰格方向旋轉。只播一次落地聲，全段1.94秒原速；玩家命中／未命中／已離開範圍、目前視野均不取消已鎖定腐殖演出。只畫特效、不揭露敵人／地形或更改迷霧；每格與viewport裁切、地圖切換／結束清理。
- game-runtime.js維持圖片／combatFx owner，新增playEnemyAttackPictureFx呈現API並登記於既有owner；cinematic-camera.js沿正式攻擊入口消費並等待。5事件owner不變，critical API由53增54；82runtime模組／71CSS／249媒體、Save schema16保持。HP、AP、命中、射程、LOS、AI決策、固定落點與十字半徑1保持；邊界改消費正式格位API。
- 修改前213必要baseline／304JS語法、1719筆SHA／自身、版本／owner／HTTP與ZIP完整性通過。新增直接測試在唯讀母檔分別證明四組缺漏；修改後的正式發布驗證以本版validation.json及實際packager輸出為準。
- 實體Android、觸控、人工瀏覽器聲畫與完整人工遊玩：未測試；環境無實體裝置或可執行瀏覽器。Web Animations不支援時仍保留既有音效及全部圖集，無獨立肢體骨架。

## 腐殖十字邊界必要修正
既有artillerySlots誤用1-based／15×15硬編碼，與正式Terrain的0-based及20×20地圖不一致；15×15左上角和20×20後段格會少鄰格，可能混入null。這會直接阻止本次完整十字需求，故在原owner內改由同一window.gridSlot驗證正交鄰格。不另建AoE、資料或事件owner，紅色預警保持既有正式十字。傷害值、半徑1、鎖定、延遲、狀態機率不變；舊漏算鄰格恢復應有命中與演出，實際傷害行為因此在原錯誤邊界修正。新增直接回歸先實際失敗，再驗證15×15／20×20／12×18共841個格位的完整十字與邊界裁切。存檔schema16與全部持久資料不變。


# ZeroCase Architecture v5.8.10

## v5.8.10 兩種喪屍聲畫時軸
local-sfx-registry.js維持音效註冊／播放owner；playLocalSfx前三參數相容，可選第四參數為同步演出產生獨立Audio、started Promise與stop handle，不重複建立音效owner。game-runtime.js維持combatFx／圖片演出owner，圖片載入與音效真正開始後用同一時軸播放各段完整幀，並以Web Animations個別translate／rotate／scale演出靜態圖片；保留既有transform、清理動畫與計時器。1200ms聲音起播逾時會停止該聲音，再有限完成視覺。
巨噬者experiment沿原近戰入口只播自己的低吼／重擊；孵化者throw、fall分別由既有AI分回合觸發。throw圖片發力方向使用既有_artilleryTargetSlot固定鎖定格，不使用施放者格造成零方向，也不改鎖定資料。fall視覺反應只讀原五格規則及已減少HP，不擁有傷害。canonical cinematic-camera.js、原PNG／遮罩／visibleBounds、Save schema16、82runtime模組／71CSS、5事件owner／53 API不變；其他敵人仍沿原音效與時序。新增7外部WAV（3正式、4素材），共249媒體。


## v5.8.9 可見本體尺寸與中心錨點
`game-runtime.js` 的既有圖集每幀新增唯讀 visibleBounds，以原 PNG alpha 大於64及既有遮罩決定可見內容，使用等比例98%填滿可用格內區域，對齊可見主體中心。投擲錨點沿施放者格敵人圖片的 getBoundingClientRect；不存在圖片時回到該格中心。落下與其他攻擊沿既有目標格中心；固定砲擊落點及五格十字 gameplay 仍由未改動的 cinematic-camera.js 擁有。保留原圖與全部遮罩、單格／viewport 裁切、安全載入、取消清理、等待動畫與立即HP提交；不新增 public API、runtime 模組或存檔欄位。

- 圖集使用實際內容邊界與逐幀 SVG 遮罩；五份原 PNG 每個非透明像素唯一歸屬，不以等分線切斷主體或混入相鄰幀。直接測試另執行 `scripts/test-v5.8.8-zombie-frame-content.py` 驗證。


## v5.8.8 喪屍圖集與兩階段動畫
`game-runtime.js` 沿用 combatFx portal，以原始 PNG 位移及逐幀矩形裁切播放六段動畫；每幀重新讀取目標格與 viewport，避免鏡頭移動或縮放造成出格。載入有限逾時，取消及結束會清理圖層與計時器。`cinematic-camera.js` 沿原近戰／延伸攻擊與砲擊 owner 呼叫，等待動畫完成，不延後真實 HP 提交。投擲使用施放者格且遵循玩家視野，落下使用原 `_artilleryTargetSlot`，既有五格十字傷害維持。Save schema 16、82 modules／71 CSS、owner／public API 不變；只新增五份外部媒體。


## ZIP 封裝與驗證 owner
- `scripts/package-release.py` 是正式 ZIP 封裝入口；以 Python zipfile 從正式完整來源寫入相對路徑，非 ASCII 檔名使用 UTF-8 標記。
- `scripts/check-release-zip.py::validate_zip()` 是 ZIP 編碼／標頭／檔案清單／CRC／完整 SHA 的驗證入口，不修改輸入或自動猜測編碼。
- `scripts/check-version-consistency.js` 保持正式版本一致性 owner；`--archive=` 連接 ZIP checker，核對實際交付物。
- 以上只屬發布工具，不加入 82 個 HTTP runtime 模組，不建立遊戲狀態、事件、資料或存檔 owner。Save schema 16 與既有 public API 不變。

# ZeroCase Architecture v5.8.6


## v5.8.6 AI 記憶／警報／局部搜索 owner
- `js/combat/noise-system.js` 仍是 Noise／Alarm canonical owner；alarmDoor 警報固定持續 3 個戰鬥回合，觸發回合立即發聲，後續兩回合於敵方行動開始重新 emit 相同固定聲源，第 4 個回合起停止刷新。
- `js/combat/cinematic-camera.js` 仍是 canonical enemy AI owner。敵人取得最後目擊／無線電／聲音位置後，前往該固定位置途中不再因 `memoryTurns` 倒數直接遺忘；不得因此讀取即時 `S.playerSlot`。
- 抵達最後已知位置後才建立 transient local search；搜索回合／半徑由 Enemy Registry perception 的 `searchTurns`／`searchRadius` 提供。新視覺、隊友情報或新聲音會清除舊搜索並改追新情報。
- 搜索與警報狀態皆為 combat transient，不寫入 Save schema；Save schema 維持 16。
## Enemy perception balance
- `js/enemies/enemy-registry.js` 的 `COMBAT_PROFILES[*].perception.visionRange` 是九種正式敵人視覺距離唯一 owner；AI 仍由 `js/combat/cinematic-camera.js::aiCanSeePlayer()` 消費該值並要求 LOS。
- v5.8.5 只調整九個 visionRange，不建立第二套感知資料；hearing／memory／agitation／human communication、weapon range 與 combat action owner 均維持。
- 孵化者砲擊命中形狀仍由 `artillerySlots()` 產生中心與四個正交鄰格，共五格十字；artillery range 5 與延遲結算不變。
- Save schema 維持 16；external-http 維持 82 JS／71 CSS。

# ZeroCase Architecture v5.8.4

## HTTP release cache identity
- `index.html` 是 HTTP 發布資產版本 token owner：所有本機 JS/CSS URL 使用 `?v=<RELEASE_IDENTITY.version>`。
- build manifests 保持無 query 的 canonical 路徑；`scripts/build-standalone.js` 在驗證時分離 URL query 與實體路徑，並拒絕缺少或過期的 release token。
- 此層只處理瀏覽器取得哪一版靜態檔案，不建立第二套 runtime，也不改變模組／CSS cascade 順序。

## v5.8.3 戰鬥血條呈現 owner
- `js/terrain/terrain-assets.js` 是正式戰鬥棋盤血條呈現 owner：依玩家／友軍、Enemy Registry `isInfected()`、其餘人類三類輸出 faction class，並依 max HP 產生每 50 HP 刻度。
- `hp`／`maxHp` 仍只讀既有 canonical state；renderer 只在 DOM `data-hp-target` 與當下像素寬度保存短暫視覺狀態，以 HP 下降方向執行 0.55 秒動畫，不新增存檔欄位或 runtime gameplay state owner。
- `js/core/game-runtime.js` 僅保留 fallback renderer 的等價呈現；`css/zero-case-064.css` 擁有最後生效的友軍藍 `#628ac0`、感染者紅 `#d65454`、敵對人類原灰 `#cfcfc8`、扣血 transition 與刻度線樣式。
- Save schema 維持 16；82 個 external-http JS 模組、71 份 CSS 與既有載入順序不變。

## v5.8.0 外部 HTTP 資產／單一入口正式契約
- 使用者於 2026-10-06 明確取消內嵌單檔與 Android content:// 支援；本節優先於歷史 standalone／必須內嵌條款。正式入口只保留根目錄 index.html，以 Termux 或網站 HTTP(S) 開啟。
- 正式來源維持 js/；82 個模組依原順序同步載入，不使用 async／defer。71 份靜態樣式移至 css/，於原位置與順序引用；CSS URL 依所在目錄解析。
- 圖片、音訊、動畫保存為外部資產，保持原始位元組、顯示 key、幀數及音效事件。assets/extracted/ 只收錄本次 ZIP 中原本沒有相同外部檔案的內嵌媒體，不補入其他來源。
- build/standalone-modules.json 保留檔名及原載入／排除清單，buildMode 改為 external-http；scripts/build-standalone.js 保留接手命令名稱，改驗證 HTTP 入口、模組、CSS 順序、資產 SHA 與路徑，不再生成或保存第二份單檔版本。
- build/external-assets.json 記錄 182 份原始媒體的路徑、MIME、大小、SHA 與來源；build/external-styles.json 記錄 71 份靜態樣式順序與 SHA。更新素材或 CSS 必須同步清單。
- 舊測試僅同步儲存／載入方式及現行版本；傷害、AP、AI、狀態、存檔、幀數、媒體解碼、透明度與 bytes 斷言維持。scripts/test-utils/external-source.js 僅供靜態回歸讀取真實依賴，不是第二套 runtime，不取代 HTTP 實測。
- 存檔 schema 16、owner、API、事件、玩法、畫面及全部既有素材不變。不同網址／連接埠的 localStorage 不互通；以既有 .zcsave 匯出／匯入搬移。
- 瘦身只移除 runtime／HTML 的 Base64 與重複內嵌 payload；全部既有實體素材、歷史、文件與測試保留。上一版四份 current metadata 依既有規則原樣歸檔。

## v5.7.11 World Canon Timeline／Biology Owner
- `WORLD_DESIGN.md` remains the single canonical narrative owner for ARC／EDEN／A.C.R.U. lore and now also owns the 2038 near-future boundary, Gregorian + internal Day 0 chronology, EDEN endophytic-symbiont basis, host feedback model, humus-body/humus-bed ecology, and the 2018–2038 formal history skeleton.
- Gameplay systems do not derive infection timers, combat values, save fields, enemy stats, or map logic from this narrative chronology. Save schema remains 16; no runtime/event/data owner changes are introduced by v5.7.11.

## v5.7.10 Release baseline parser
- `scripts/check-version-consistency.js` 是 `CURRENT_HANDOFF.md` 正式基準 heading 的唯一發布一致性解析 owner；只接受唯一、獨立成行的 `## 正式基準`，歷史 inline 文字不具發布身分。
- 無 runtime／save／standalone owner 變更。

## v5.7.9 世界觀文件 owner
- `WORLD_DESIGN.md` 新增「背景世界觀正式定調（v5.7.9）」並成為 ARC／ASCLEPIUS、EDEN、A.C.R.U.、感染生物學與感染者表型的 canonical narrative source。
- 本版不建立 runtime data owner、API、事件、存檔欄位或 standalone 模組；現有敵人／感染／戰鬥實作不因文件定調而自動改值。後續若將世界觀轉為玩法，必須另案確認現有 owner 與 save 相容。

## v5.7.8 傷勢狀態圖示 owner
- 原始正式 PNG：`assets/status/head-injury.png`、`assets/status/torso-injury.png`。
- Runtime status asset owner：`js/status/status-system-v1.js` 的 `ZERO_CASE_STATUS_ASSETS`；狀態詳情由同模組 STATUS 定義取圖。
- 戰鬥狀態欄 consumer：`js/terrain/terrain-assets.js`，只讀 `ZERO_CASE_STATUS_ASSETS`，不得建立第二份資產 registry。

## v5.7.8 流血疊層／腦震盪 owner
- `js/status/status-system-v1.js` 維持負面狀態唯一 owner；`conditions.bleeding` 保存剩餘回合、`conditions.bleedingStacks` 保存 I～V 層強度，`conditions.headInjuryTurns` 保存腦震盪剩餘回合。
- `stackRoman()` 是狀態疊層顯示共用 formatter；回合數仍使用阿拉伯數字。
- `js/save/save-system.js` schema 16 負責 v15 舊狀態遷移；runtime 不建立第二套流血／腦震盪 owner。

## v5.7.6｜四部位傷勢與裝備位置
- `js/status/status-system-v1.js` 維持負面狀態 owner，擴充 hand／foot／torso／head 四部位重傷；部位只描述功能性後果，不建立部位 HP。
- Player Action System 仍是 AP canonical owner；Status System 只提供 injury action-cost modifier，runtime／terrain 在既有正式 action commit 時消費修正後成本。
- Visibility System 消費頭部重傷的 player-only vision penalty；Weapon Registry 的 player hit chance 消費 player-only ranged accuracy penalty，Enemy Perception 不變。
- `S.equipment` 身體位置正式為 head／torso／hands／feet；runtime equipment UI 為唯一操作入口。Save System schema 15 對舊 chest／legs 提供向後相容投影。

## v5.7.5 老獵人彈倉／資訊隱私／破甲真實傷害契約
- 老獵人 Model 70 使用正式 5 發容量；空槍時一次裝填至滿，之後每次射擊消耗 1 發，直到彈倉為 0 才再次裝填。玩家 Model 70 裝填規則不變。
- 敵人位於玩家目前視野外時，其裝填／武器操作不得直接寫入玩家戰鬥紀錄；後台 AI 與彈藥狀態照常執行。
- Model 70 `armorPiercing` 對老獵人射擊傳入 true-damage 傷害語意，跳過現有 guard／cover 減傷；本版不新增玩家護甲血量、耐久、減傷 owner 或 save 欄位。
- 玩家白色分離準心維持 1px 線寬、2px 中央點、中心 gap 與整體尺寸，只縮短四段線長。
- save schema 維持 14。

## v5.7.4 Aim UI renderer boundary
- `js/terrain/terrain-assets.js` 仍是戰鬥格與瞄準視覺 renderer；`#grid` 建立相對定位 containing block，使 `hunterAimLaser` 的 cell offset 座標與實際繪製座標同源。
- `gridViewport` 維持既有 overflow 裁切與 camera scroll owner；無新 runtime owner、API、事件或持久狀態。

## v5.7.4 targeting presentation boundary
- `js/terrain/terrain-assets.js` 維持棋盤 targeting 呈現 owner：玩家 targeting 只投影白色分離準心；敵方 Old Hunter AIMING 只投影紅色玩家準鏡與 LOS 紅線。狀態 owner 仍在既有 combat AI，不新增 targeting state。

## v5.7.1 Combat target feedback
- `js/terrain/terrain-assets.js` remains the canonical combat-grid renderer and owns both reticle projections: player-owned target reticle is black on enemies; Old Hunter AIMING projects the same geometry in red on the player only while current LOS/range remains valid.
- `js/combat/cinematic-camera.js` remains enemy AI/damage sequence owner. Old Hunter reload readiness is resolved before new AIMING; player HP render is invoked immediately after canonical HP mutation and before feedback/settle. No save owner changes.

## v5.7.0 Enemy Perception／Faction Intelligence 契約
- `js/enemies/enemy-registry.js` 的 profile.perception 是敵人視覺、聽覺、記憶與人類通訊距離的 canonical data source；玩家 Fog of War 不得再代理敵人視覺。
- 感染者只可由自身 LOS 視覺、最後聲源與一次性局部騷動取得資訊；騷動傳播的是原始聲源區域，不得取得或持續追蹤玩家即時座標。
- 人類只有親眼確認者可建立即時玩家位置；7 格內隊友只收到 last-known slot／round，失去 LOS 後戰術 AI 不得讀取即時 `S.playerSlot` 作追蹤目標。
- 老獵人視覺 8、確認／Model 70 射擊範圍 7；確認後必須先消耗一次敵方行動進入 AIMING 並顯示「遭到老獵人瞄準」UI，下一次行動重新驗證 LOS／距離，失效則取消狙擊。
- 感知、聲音、最後目擊、通訊與瞄準均為 combat transient state；save schema 維持 14，不新增持久欄位。

## v5.6.2 20×20 棋盤等尺寸渲染修正契約
- 修正 20×20 戰鬥棋盤在手機 viewport 中後續列被壓縮的回歸；Terrain renderer 與 combat-map-pan 必須依目前 map rows/cols 以 5×5 viewport 比例設定 grid 實體寬高，並以 inline `!important` 覆蓋歷史 300% responsive CSS。
- combat-map-pan 不得再硬編碼 300% 或 15×15 的 cell/camera 計算；單格視覺／觸控尺寸維持 v5.6.0 設計，不修改 20×20 地圖、AP、武器、AI、Noise 或 save schema 14。

## v5.6.0 可變尺寸戰鬥棋盤
- Terrain Assets 是 combat map dimensions 唯一 owner；`ZERO_CASE_TERRAIN.dimensions(map)`／`total(map)` 對外提供目前 rows/cols/total。程序式 random 預設 20×20，authored region／Sterilization Base 保留 15×15。
- Camera Controller、Visibility System、Noise System 不持有固定棋盤尺寸，只消費 Terrain dimensions。Camera viewport 固定 5×5，grid canvas 依地圖尺寸等比例放大以維持單格尺寸。
- Region System serialize/hydrate rows/cols；舊 region save 缺 dimensions 時回退 15×15。Quick Test 直接呼叫 `startCombat({rows:20,cols:20,type:'mixed'})`。

## v5.5.0 Combat Noise / Hearing / Alarm Events
- `js/combat/noise-system.js` is the single owner for combat noise propagation, enemy last-heard sound memory, vague off-screen hearing feedback, and explicit alarm reinforcement spawning.
- `js/weapons/weapon-registry.js` owns firearm `combat.noise`; `cinematic-camera.js` consumes hearing state inside the existing canonical enemy AI and suppresses enemy camera focus while the acting enemy remains outside current player visibility.
- `js/terrain/terrain-assets.js` may author transient random-map `alarmDoor` connectors only where an existing wall separates passable cells. `game-runtime.js` routes the existing spatial interaction action to the Noise owner; no second interaction controller is introduced.
- Alarm/hearing fields are transient combat data and are intentionally excluded from save schema 14.

## v5.4.18 Combat Float 700ms
- `game-runtime.js` 仍是戰鬥 HP 浮字與 settle deadline owner；玩家正負 HP 與敵人傷害浮字統一 700ms。
- `cinematic-camera.js` 的 hit pause 同步為 700ms，並繼續透過既有 float settle barrier 與 pending-death commit 保證整段攻擊完成後才正式死亡。
- 不新增 state／event owner；save schema 14 不變。

## v5.4.17 整段攻擊死亡提交契約
- 敵人 HP 可在致死命中即時降到 0，但 canonical terrain renderer 必須保留 pending-death 圖標，直到整段攻擊、最後 1.2 秒浮字與 cinematic settle 完成。
- 死亡音效、擊殺計數、戰利品與倒下紀錄只能在 settle 後單一 commit；攻擊 cinematic 不得因第一發致死而提前正式死亡。
- 傷害、逐發節奏、霰彈聚合、AP、AI 與 save schema 14 不變。

## v5.4.17 Death visual commit
- `game-runtime.js` owns transient pending enemy death visuals. Lethal HP remains canonical immediately, while render may retain that enemy only until cinematic settle; the transient marker is not saved.
- `cinematic-camera.js` commits pending death visuals only after the existing combat-float settle barrier, then re-renders before phase progression. Per-hit render remains the HP-bar update path.

## v5.4.14 戰鬥演出完成閘門
- `js/core/game-runtime.js` 的共用 combat float owner 維護目前最晚浮字完成 deadline，公開既有 runtime 級等待入口供 cinematic 使用；不新增第二個動畫 owner。
- `js/combat/cinematic-camera.js` 在玩家攻擊進入下一 phase，以及敵方攻擊／砲擊進入下一 action 前等待共用浮字 settle；鏡頭與戰鬥 owner 分工不變。

## v5.4.13 Player HP Float Head Anchor
- `js/core/game-runtime.js::combatUnitHeadPoint(slot, unitSelector)` is the shared rendered-unit head geometry helper. Player HP feedback passes `.playerUnit`; enemy damage keeps the default `.enemyUnit`.
- Both render through the existing body-level `#combatFloatLayer`; no combat data owner, HP calculation, animation timing, enemy popup behavior, or save schema changes.

## v5.4.12 Combat Float Overlay
- `js/core/game-runtime.js` owns transient combat number presentation through `#combatFloatLayer`, a body-level fixed viewport overlay. Player HP feedback resolves `#cHp` viewport geometry; enemy damage resolves the rendered target unit geometry. This layer is presentation-only and owns no HP/damage state.

## v5.4.9｜治療回饋實機修正與 SURVIVOR 姓名
- `game-runtime.js` 在 canonical 醫療成功流程計算實際 HP delta，同一數值供事件紀錄與戰鬥 HUD 綠色回血浮字使用。
- 戰鬥狀態卡名稱直接消費 `S.role.name`；不建立第二套角色名稱資料。
- 無 save schema、醫療數值、回合成本、Item Registry 或 owner 變更。

## v5.4.7 纏鬥選擇 overlay 關閉邊界
- `js/combat/combat-ui-cleanup.js` 的 legacy backdrop hard-close 必須尊重 `skillState.tanglePending`／`pursuitMovePending`，不得繞過 `modular-core-v4.js` 與 runtime 的免費位移輸入鎖定。無新 owner、API、事件、存檔欄位或 standalone 模組。

## v5.4.5 纏鬥選格事件邊界
- `js/core/game-runtime.js` 仍擁有纏鬥暫態與原攻擊 AP 延後結算；`js/core/modular-core-v4.js` 是戰鬥點選路由 owner；`js/terrain/terrain-assets.js` 依正式移動狀態顯示棋盤合法格。無新存檔欄位、模組或 owner；standalone 由 builder 同步。

## v5.4.4 麥琪纏鬥與交錯攻勢 owner
- Skill Registry／Skill System 保存技能、單核心學習、命中／擊殺狀態與冷卻。正式 cinematic 處理 5×5 扣自身 24 格的合法目標、先近戰後槍擊、強制瞄準槍 2 AP。
- Runtime 的玩家傷害結算提供技能 hook，免費移動與 AP 延後結算由既有 runtime／Player Action System 管理；terrain 消費相同目標判定及免費移動；modular-core-v4 維持唯一輸入事件 owner。
- save schema 14 不變，讀檔時以正式角色資料覆蓋過時近戰加成並清除暫態。81 模組 standalone 由正式 builder 生成，無新 owner。

## v5.4.3 根目錄與歷史資料配置
- 根目錄是正式啟動和目前版發布閘門入口，保留 `index.html`、Release Identity、Handoff、開發規則、架構與現行契約、目前版 Build／Audit／SHA。
- `history/build/`、`history/audit/`、`history/report/`、`history/sha/` 是唯讀歷史資料存放位置；未引入新的 runtime owner、模組、API、事件或存檔欄位。
- `scripts/check-version-consistency.js` 檢查當前 metadata 留在根目錄；`scripts/test-v5.4.3-root-archive.js` 驗證歷史配置與校驗檔。

## v5.4.1 — 內建開發工作模式／單一 ZIP 交付
- `DEVELOPMENT_RULES.md` 是完整 0～43 節開發工作模式的 ZIP 內正式規則來源；新對話不需要重新貼全文，但仍必須以本次實際上傳 ZIP 為最高專案基準。
- 使用者唯一必須保存的正式交付物為完整 ZIP。外部 delivery manifest 僅可作額外稽核附件，不是接手、發布或恢復開發的必要依賴。
- `RELEASE_IDENTITY.json` 保存 current Version／Build／時間與 parent ZIP 身份；current ZIP 自身 SHA 在封裝完成後由最終交付回報提供，下一版再寫成 parent SHA，避免循環雜湊。
- 本版不改 runtime owner、遊戲資料流、save schema 14 或 standalone 模組架構。

## v5.4.0 — Release Identity／語意版本與 Build 分離
- `RELEASE_IDENTITY.json` 是正式版本身分、Build、發布時間與直接父版鏈的機器可讀 owner；目前 Version 5.4.0／Build 372。
- 父版必須記錄 version、build、正式 ZIP 名稱、ZIP SHA-256 與位元組大小；不得由聊天記憶推測父版。
- 正式 ZIP 自身 SHA-256 只存在外部 delivery manifest，不寫入 ZIP 內 identity，避免循環雜湊。
- `scripts/check-version-consistency.js` 是 identity 與 handoff／build manifests／audit／SHA release gate 的一致性檢查 owner，支援一般 x.y.z，不再綁死 5.3.patch。
- Version 表示功能階段；Build 表示正式發布序號。PATCH 用於修正／小調整，MINOR 用於完整新系統或大型功能階段，MAJOR 用於重大架構世代；歷史版本不重編。

## v5.3.371 — Runtime Health／Save Schema 契約修正
- `js/core/runtime-health.js` 維持可見啟動依賴檢查 owner；版本化存檔系統改驗證有效整數 schema 與 `save/load` API，不再硬編碼舊 schema 13。
- `js/save/save-system.js` 仍是 schema 14 唯一 owner；本版不修改存檔資料格式、遷移、醫療數值或背包資料。
- standalone 仍由 `scripts/build-standalone.js` 依正式 81 模組 manifest 生成，確保 Android `content://` 使用相同 runtime-health 契約。

# ZeroCase Architecture

## v5.3.370 醫療資源與背包實例投影
- `js/items/item-registry.js` 維持醫療道具資料 owner，新增 `maxStack`、資源型醫療的 `resourceField/resourceMax/maxHealPerUse` 及 instance token 投影 API。
- `js/inventory/inventory-grid.js` 仍是 20 格唯一 owner；相同可堆疊用品依 `maxStack` 投影為多個格位 token，醫療包／創傷急救包依個體投影，創傷急救包沿用橫向 footprint 規則。
- `js/save/save-system.js` schema 14 保存 `medicalBags` 與 `traumaKitCharges`；安全屋 storage 另保存資源型醫療用品的剩餘治療量，避免存取後回滿。
- `js/core/game-runtime.js` 只在成功使用資源型醫療用品時按實際恢復 HP 1:1 扣除治療量；戰鬥中仍沿用既有 `completePlayerAction()` 行動消耗。

# ZERO CASE Architecture v5.3.73

## v5.3.369 調查拾取卡片更新
- `js/exploration/region-system.js` 保持調查對話框和拾取事件唯一 owner。初次開啟仍建立卡片；拾取成功後僅更新原有按鈕、剩餘項目與收起文字，不重建 `.encounterCard`，避免重播 `encounterIn` 淡入。既有 Item Registry／Inventory Slots 管領取，調查紀錄沿用原有 `investigationClaims`。


## v5.3.368 材料視覺資產
- `js/crafting/material-registry.js` 仍為六種材料數量唯一 owner；`js/items/item-registry.js` 補齊六種 `assetKey` 與電子零件／燃料的顯示投影。`js/inventory/item-assets-v2.js` 登錄六張真透明 PNG，`scripts/build-standalone.js` 將相同 PNG 位元組嵌入 `index.html`；既有背包與安全屋皆沿用 `iconSource`。不新增事件、狀態或存檔欄位。

## v5.3.367 快速測試全槍械
- `js/dev/quick-test.js` 僅在麥琪開發用隨機戰鬥入口建立六把正式槍械與對應彈藥池；`ownedItems` 供既有 Item／Inventory／Equipment owner 顯示及切換。正常開局與存檔 owner 不變。


## v5.3.366 MP5 專屬射擊 VFX
- `playMp5BurstFx` 維持唯一 VFX owner，每發以 MP5 專用 9 毫米彈頭透明圖、槍口焰與終點小火花獨立渲染。五發有固定錯開的窄散射路徑與小幅隨機擾動；standalone builder 內嵌三張 PNG。Weapon Registry 傷害／射程／耗彈不動。


## v5.3.365 裝備槍圖與麥琪棋盤肖像
- Unified Item Visuals 保持裝備圖 owner，Model 70 取既有 Weapon Visual Assets。棋盤人物圖示由 runtime 專用路徑供 terrain 正式及 fallback 渲染；standalone builder 內嵌 PNG，不依賴 Android 相對檔案。


## v5.3.364 重傷行動入口
- `ZERO_CASE_STATUS` 保持手腳重傷與止痛藥判定 owner。runtime 點格移動／槍械選單及 cinematic 與 fallback 目標選擇在消耗行動前檢查。


## v5.3.363 Model 70 射擊後音效順序
- `js/audio/local-sfx-registry.js` 維持音效資料與播放 owner；`model70Casing` 以使用者原始 WAV 位元組內嵌，原始檔保留於 `assets/audio/player/model70-casing.wav`。`playLocalSfx` 可選的完成回呼使用獨立 Audio 實例，不與既有快取拉栓音互相覆蓋。
- `js/combat/cinematic-camera.js` 與 `js/core/game-runtime.js` 的玩家 Model 70 射擊在既有 `oldHunterBolt` 播畢後接續彈殼音。單純填彈、敵方老獵人及其他槍枝仍沿用既有音效流程；無新的事件或音效 owner。

## v5.3.362 戰鬥視野與瞄準命中
- `js/combat/visibility-system.js` 只從同一正式狀態的 `aimedWeapon` 與目前裝備的 canonical weapon ID 判定玩家視野：未瞄準 5 格；瞄準取 Registry 的 `playerRange`，無此欄位則取 `range`，至少 5 格。地形射線與高處規則不變。
- `js/core/game-runtime.js` 保有唯一 `playerAim`／`aimedWeapon` owner；一般玩家槍械沿用 1 行動值的瞄準操作，無槍械時不顯示入口；強制瞄準只由 Weapon Registry 的 `requiresAim` 決定。射擊不清除狀態，既有移動、換槍、回合結束、讀檔清除流程維持。
- `js/weapons/weapon-registry.js` 的 `hitChance(value,distance,side,state)` 只在玩家、同一把裝備與瞄準 ID 一致時加 0.15 並以 0.95 封頂；敵方呼叫不傳玩家狀態。`cinematic-camera.js` 與 `game-runtime.js` fallback 玩家射擊均傳入共享狀態，包含逐發／逐顆判定及貝瑞塔。

- World: 15×15 = 225 cells (v5.3.185).
- Mobile combat viewport: 5×5 cells.
- `js/camera/camera-controller.js` is the single runtime owner for combat camera positioning.
- Center cell is row 3 / column 3 of the 5×5 viewport; camera math uses target minus 3.
- Legacy inline camera owners are removed; combat code calls the canonical camera API.
- Module files are loaded at the end of the document so Android `content://` runtime remains self-contained and ordering is deterministic.

## Exploration / Investigation ownership
- Location navigation (`ROOMS[*].exits`) only contains physical movement between rooms/areas.
- Investigation (`ROOMS[*].invest`) is not a navigation route. It is exposed only through the exploration bottom `調查` action.
- The investigation UI is a dedicated modal sub-screen scoped to the current room; entering a room never auto-opens or auto-executes an investigation.
- A room such as `hotelback` may remain in the world graph for a future physical traversal/puzzle gate, but it is not exposed as `調查後門` in the navigation layer.

## v5.3.77 Combat melee targeting / FX
- Player and enemy melee targeting use Chebyshev distance 1: the actor's full 3×3 neighborhood, excluding the actor's own cell.
- Movement remains orthogonal-only; melee range does not reuse movement validation.
- Zombie claw FX is target-local: three diagonal red claw marks plus a brief blood pulse.
- Player melee FX is target-local: two diagonal weapon slashes plus impact pulse.
- Combat hit/hurt audio has a Web Audio fallback so missing/blocked embedded SFX cannot silently remove combat feedback.


# v5.3.125 — 完整模組化重構基準

本版從使用者提供的 v5.3.100 重新建立，不承接後續已知損壞的 v5.3.111～v5.3.124。原 `index.html` 的 script 執行順序保持一致；inline JavaScript 改為 `js/<system>/` 外部模組，避免大型單檔持續堆疊 patch。

## 已處理的結構問題
- 補回 v5.3.100 的 7 個 `<script src>` 缺失依賴，來源為 v5.3.99 對應模組；不再存在「引用但檔案不存在」。
- `ZERO_CASE_ITEM_ASSETS` 改為合併式 registry；舊版 V1 先載入、V2 後載入，避免舊圖示整包覆蓋新版。
- DOM ready 初始化統一透過 `ZERO_CASE_INIT_REGISTRY`；遷移模組不再各自直接註冊 DOMContentLoaded listener。
- 原有 `window.*` API 暫時保留，作為跨模組相容邊界；後續可逐系統移除直接耦合。
- `module-manifest.js` 只做模組版本標記，不參與遊戲流程。

## 長期架構
`core/`、`inventory/`、`equipment/`、`weapons/`、`audio/`、`combat/`、`camera/`、`exploration/`、`terrain/`、`characters/`、`ui/`。

## v5.3.185 — 戰鬥棋盤
- 以 v5.3.184 完整母檔擴大為 15×15，共 225 格；手機維持 5×5 視野。
- 地形、座標、鏡頭、滑動與 standalone 內嵌模組同步；既有地形模板、敵人數量與戰鬥規則保留。

## v5.3.186 — 滅菌部隊基地
- js/terrain/sterilization-assets.js 合併註冊使用者提供的 7 張圖片，原圖保存在 assets/terrain/sterilization/；standalone 內嵌同一份 registry。
- js/terrain/sterilization-base.js 擁有基地分區、建築占地、檢查哨中央通道與基地射線判定；無新增事件或初始化 owner。
- terrain-assets.js 將四種基地加入原有六種地形池；generateMap 可接受明確類型供驗證，正式遭遇維持隨機選擇與近期避重。
- 建築影像跨格切片顯示，全部實體占地列入既有 walls Set；移動、AI 尋路及雙方射擊沿用現有呼叫介面。通道不加入 walls。基地格角射線採保守阻擋，舊地形判定不變。
- 分區位置、建築位置與類型隨機，逃離路線驗證沿用原系統。原有六種地形及敵方陣營、數量規則保留。

## v5.3.187 — 單格基地語意
- 基地設施、瞭望塔、檢查哨、牆與沙包均為一格物件；基地由格子排列形成分區。
- `sterilization-base.js` 是基地格語意 owner：瞭望塔可進駐且提供高處；檢查哨為普通通道。
- 高處射擊只略過地形射線，仍由共享武器規則限制手槍 9 格、霰彈槍 7 格。

## v5.3.188 — 戰場渲染分層
- `terrain-assets.js` 將 225 格靜態地形與動態單位分層；同一張地圖只建立一次靜態格。
- 移動、選敵與回合更新只覆寫內容有變化的動態層，避免手機每步重建整張地圖。

## v5.3.189 — standalone 生成
- `build/standalone-modules.json` 是 standalone 模組順序與排除清單的唯一來源。
- `scripts/build-standalone.js` 從 `js/` 產生 `index.html` 內嵌模組，並提供 `--check` 發布閘門。
- 舊 `exploration-input.js` 保留於完整專案但明確不載入，避免與正式 owner 重複觸發。

## v5.3.190 — 執行路由穩定化
- `modular-core-v4.js` 獨占探索、戰鬥及彈窗 action route；`character-selection-input.js` 獨占角色選擇並去除 pointer/click 雙觸發。
- `runtime-owners.json` 與 `check-runtime-owners.js` 鎖定事件範圍及關鍵全域 API 的唯一 owner。
- `runtime-health.js` 在啟動時檢查核心 UI、狀態／醫療、探索、基地與地形依賴，缺失時顯示明確錯誤。
- `ZERO_CASE_COMBAT_RULES` 統一玩家／敵方的武器射程與射線判定；雙方站上瞭望塔時規則一致。

## v5.3.191 — 共享狀態與介面資料流
- `game-runtime.js` 的 `S` 同時是 `window.S`；鏡頭、地形、技能、狀態、背包共用同一物件，不再出現跨模組讀不到角色狀態的分裂。
- `ZERO_CASE_RENDERERS` 保存未裝飾的正式渲染函式；`window.renderInventory`、`window.renderEquipment`、`window.renderStatus` 是可被既有介面模組包裝的公開入口。
- 開啟背包／裝備／狀態、更新詳細資訊及使用道具都從公開入口進入，使格位整理、圖示同步與彈窗更新在同一條呼叫鏈完成。
- 背包格位只在正式背包渲染後重排一次；移除原本從醫療面板再次觸發的重複重排。
- runtime health 新增共享狀態與渲染契約檢查；v5.3.191 回歸測試涵蓋鏡頭玩家格、裝飾器載入順序、醫療用後刷新與舊存檔預設值。

## v5.3.192 — 戰鬥公開入口與跨模式交接
- `js/combat/combat-controller.js` 是七個戰鬥公開入口的唯一 owner；runtime、15×15 地形與 cinematic 模組只提供各自的實作 provider。
- controller 依功能選用正式 provider：棋盤渲染／戰鬥開始／移動／射線由地形模組提供，選敵與敵方回合由 cinematic 模組提供，runtime 保留相容 fallback。
- `combat-map-pan.js` 不再包裝 `renderCombat`，改以明確的 render-after hook 保留初始鏡頭定位。
- `CURRENT_HANDOFF.md` 是跨工作模式的正式交接入口；任何接手者都必須從完整 ZIP、版本紀錄、雜湊及基準測試重新確認狀態。

## v5.3.193 — 版本化存檔
- `js/save/save-system.js` 擁有 schema、遷移、驗證與 localStorage 主／備份鍵；`game-runtime.js` 只處理遊戲條件、套用狀態及 UI 回饋。
- schema 1 在根層保存 `saveSchemaVersion`，並以 `saveMeta` 記錄 schema、遊戲版本與存檔時間。
- 舊版無 schema 存檔按 schema 0 遷移；主存檔失效時依序嘗試一代自動備份。
- 有效主存檔被覆寫前才更新自動備份；較新 schema 會阻擋舊遊戲覆寫。
- 存檔模組在 `game-runtime.js` 前載入，standalone 由正式 manifest 自動同步。

## v5.3.194 — 武器資料 Registry
- `js/weapons/weapon-registry.js` 是槍械定義與 `ZERO_CASE_WEAPONS` 相容 view 的唯一 owner，並在 `game-runtime.js` 與所有武器消費模組前載入。
- 貝瑞塔 92F 與雷明頓 870 的既有名稱、別名、彈藥、射程、傷害、命中率、彈頭數、裝填及投射物時間集中於 Registry；本版不變更任何數值。
- runtime、15×15 射程規則、cinematic 敵我射擊、背包彈藥、裝備圖示與敵方初始化都透過 Registry 解析武器。
- `remington-870-data.js` 只公開舊相容名稱，不再重複建立武器物件。
- v5.3.193 正式 ZIP 的 `index.html` 曾在 Base64 狀態素材中段截斷；本版以 SHA 正確的 v5.3.192 standalone 外殼配合 v5.3.193／194 正式模組 manifest 重新生成，模組來源仍以本版 `js/` 為準。

## v5.3.195 — 敵人資料 Registry
- `js/enemies/enemy-registry.js` 是敵人定義、生成池、陣營分類、戰鬥能力參數與 `ZERO_CASE_ENEMIES` 相容唯讀 view 的唯一 owner。
- 既有 6 種敵人的生命、傷害、武器、生成比例及特殊能力數值保持不變；`game-runtime.js` 不再內嵌敵人定義。
- `terrain-assets.js` 透過 Registry 取得整隊陣營與生成池；`cinematic-camera.js` 透過能力 profile 套用血怒、額外爆發、流血、硬化、再生及遠距增傷。
- `status-system-v1.js` 透過 Registry 判定感染攜帶者；實驗體維持原本不觸發感染的規則。
- Registry 在武器 Registry 後、game runtime 前載入；新增敵人時先建立定義與 profile，再由現有生成、AI、武器、狀態及掉落消費端查詢。

## v5.3.196 — 道具與戰利品 Registry
- `js/items/item-registry.js` 是背包道具、醫療用品與戰利品顯示資料的唯一 owner；`ZERO_CASE_ITEMS` 是同一份唯讀定義的相容 view。
- Registry 集中名稱、狀態欄位、數量單位、用途、效果、可丟棄性、圖示 key 與戰鬥掉落規則；runtime、背包格位、狀態醫療及圖示模組只透過公開 API 消費。
- 背包格位 owner、狀態處置 owner、戰鬥結果 owner 與素材 Registry 保持原位；本版只移動重複資料，不建立第二套事件或渲染流程。
- 載入順序為武器 Registry → 道具 Registry → 敵人 Registry → game runtime → 其他消費模組；standalone 由 52 個正式模組組成。
- 存檔欄位與 schema 維持 1；既有治療量、恐懼效果、醫療上限、掉落數量、機率與亂數呼叫順序均不變。
# v5.3.197 行動值／體力 owner

- `js/combat/player-action-system.js` 是行動值、體力、喘息、玩家回合重設與勝利恢復的唯一規則 owner。
- runtime、terrain、cinematic、物品、醫療及裝備流程只在成功完成行動後呼叫該公開 API，不得自行扣除或重設行動值。
- 存檔 schema 2 由 `js/save/save-system.js` 遷移舊恐懼／手電筒欄位；UI 不得再讀取舊欄位。
# v5.3.198 戰爭迷霧 owner

- `js/combat/visibility-system.js` 是戰鬥棋盤目前視野、已探索集合、高處攻擊揭露與視野距離的唯一 owner。
- 正式載入順序：`sterilization-base.js` → `visibility-system.js` → `terrain-assets.js`；terrain 只消費視野 API 進行渲染與目標過濾。
- 視野資料以 combat map 為生命週期，不寫入存檔；探索頁面不得接入此模組。

# v5.3.199 啟動健康檢查契約

- `js/core/runtime-health.js` 仍是可見啟動依賴檢查 owner；本版只同步其道具 Registry 契約為 v5.3.197／11 筆定義。
- 道具正式 owner 仍為 `js/items/item-registry.js`，本版未更動 Registry 內容、道具資料流、掉落規則或存檔 schema。
- 新增整合測試共同執行 Registry 與健康檢查，防止正式資料演進後健康閘門仍停留在舊契約。

# v5.3.200 戰利品與背包容量契約

- `js/core/game-runtime.js` 維持戰鬥結果與戰利品拾取流程 owner；成功拾取後以目前 `S.combatLoot` 重建列表，避免按鈕索引失效。
- `js/inventory/inventory-grid.js` 透過 `ZERO_CASE_INVENTORY_SLOTS` 唯一擁有 20 格容量、已占格數、空格數與是否可收納的判定。
- 戰利品畫面只消費容量 API，不自行複製 20 格規則；現有堆疊與不占新格的資源可在背包滿時繼續增加。
- 戰利品背包入口沿用正式 `openInventory`／`closeInventory`，以唯讀旗標停用使用與丟棄，關閉後恢復原結算頁。

# v5.3.201 背包武器與裝填契約

- `js/items/item-registry.js` 擁有道具內部分類、武器所有權 key、背包 footprint 與可丟棄性；分類只供規則判定，背包不顯示通關用途標籤。
- `js/inventory/inventory-grid.js` 是 20 格排列與占格 owner；雷明頓 870 固定橫向 2 格，取得與拖曳都必須保有同排連續空格。
- 裝備只引用 `S.ownedItems` 已擁有武器；裝備中的武器仍存在背包並占格。槍械數值及彈藥型別仍由武器 Registry 擁有。
- `game-runtime.js` 擁有情境裝填入口：戰鬥貝瑞塔整匣更換、870 逐發；非戰鬥從背包槍械詳情一次填滿。
- `save-system.js` schema 3 保存 `ownedItems`，並由 schema 0～2 補入角色初始武器與舊近戰名稱遷移。

# v5.3.202 武器排列與探索恢復契約

- `js/items/item-registry.js` 以 `stackable:false`／`showCount:false` 定義武器的單件語意；所有權上限仍為 1，未增加存檔欄位。
- `js/inventory/inventory-grid.js` 只在首次建立格位順序時套用 870 → 貝瑞塔 → 角色近戰武器的武器優先排列；後續拖曳順序仍由既有格位 owner 保存。
- `js/core/game-runtime.js` 先渲染 `ROOMS[*].exits` 與 `ROOMS[*].invest`，再更新可能由背包格位暫時搬移的計數節點；探索與調查事件 owner 不變。

# v5.3.203 技能樹與成長契約
- `js/characters/skill-registry.js` 是角色技能資料唯一 owner；技能沒有熟練度與 I／II／III 升級。
- `js/characters/skill-system.js` 是技能學習、技能點、冷卻、衍生 AP／體力與反應 hook owner；戰鬥事件仍由既有 combat owner 執行。
- 測試期角色建立及 舊存檔讀取後由技能狀態正規化補齊測試期 Lv.20／19 技能點所需欄位，方便直接測試 Build。
- 麥琪專屬三系：槍刃連攜、閃避反擊、貼身生存；了白專屬三系：精準射擊、火力控制、戰術射手；另有小型共通天賦。
- `modular-core-v4.js` 仍是戰鬥按鈕事件 owner；技能模組不得建立第二套 combat click handler。
- 存檔 schema 3 保存 `spentSkills`、`skillCooldowns`、`skillState` 與測試期等級／技能點。

# v5.3.204 天賦視窗顯示修正
- `#talentModal` 仍由 `js/exploration/exploration-controller.js` 的 `openTalents/closeTalents` 擔任行為 owner。
- 天賦視窗共用 `.exploreModal` 固定覆蓋層樣式；不得被 `#investigationPanel` 選擇器誤限定為子元素。
- 本版只修正天賦視窗 CSS 選擇器作用域，不變更技能數值、技能資料、戰鬥規則或事件 owner。

# v5.3.205 視野與槍械距離契約
- `js/combat/visibility-system.js` 維持戰鬥視野唯一 owner；基礎視野距離固定為 5 格，仍遵守既有 LOS／高地規則。
- `js/weapons/weapon-registry.js` 維持槍械射程與玩家槍械傷害唯一 owner：貝瑞塔 92F 射程 5、傷害 30～40；雷明頓 870 射程 4。
- 敵方槍械射程仍直接消費同一 Weapon Registry，因此敵我射程一致；敵方手槍傷害在 Enemy Registry 同步為 30～40。
- 霰彈槍傷害、命中率、彈頭數、裝填、LOS、高地與其他敵人數值不在本版範圍。

# v5.3.206 普通感染者契約
- `js/enemies/enemy-registry.js` 仍是敵人定義與戰鬥 profile 唯一 owner；普通 `infected` 類型正式顯示名稱改為「感染者」。
- 感染者固定 HP 100、近戰傷害 20～30，無流血／感染等特殊命中效果；既有近戰距離、AI 移動與掉落流程沿用原 owner。
- 同一 `infected` 類型有男女兩個外觀，建立敵人實例時隨機選一個；不拆成新的敵人 ID，不改生成池權重。
- 使用者提供的原始 PNG 保存在 `assets/enemies/infected/`；standalone runtime 由 Enemy Registry 內嵌同一兩張 PNG，避免 `content://` 外部路徑依賴。
- 狂暴感染體、硬化實驗體與人類敵人的資料、圖示、能力均不變。


## v5.3.207 獵食者能力 owner
- `js/enemies/enemy-registry.js` 的 `COMBAT_PROFILES.feral` 是獵食者 `actionsPerTurn`、`vaultObstacles` 與戰鬥格 `gridClass` 的唯一資料 owner。
- `js/combat/cinematic-camera.js` 仍是唯一 canonical enemy AI owner，只消費 Registry 能力；不另建第二套敵方回合或尋路系統。
- `feral` 穩定 ID 保留供存檔／生成池相容，玩家可見名稱為「獵食者」。

## v5.3.208 破城者能力 owner
- `experiment` 內部 ID 保留作為舊存檔／生成池相容鍵；正式顯示名稱為「破城者」。
- `js/enemies/enemy-registry.js` 單一擁有 HP 200、傷害 50～60、`meleeRange:2`、`firearmFlatReduction:10`、`onMeleeHitApPenalty:1` 與 `gridClass:'breacherUnit'`。
- `js/core/game-runtime.js::applyPlayerDamageToEnemy()` 是玩家對敵傷害的正式入口；槍械／霰彈命中破城者時依 Registry 固定減傷 10，近戰不套用。
- `js/combat/cinematic-camera.js` 的 canonical enemy AI 擁有二格近戰判定與震盪重擊狀態流程；成功造成傷害後只把 `S.nextTurnApPenalty` 設為至少 1，不累加，下一個玩家回合開始扣除 AP 後立即清零。
- `js/terrain/terrain-assets.js` 僅依 Registry `gridClass` 提供破城者滿格圖示 CSS；不改其他敵人尺寸。


### v5.3.209 Breacher armor contract
`experiment` remains the save/spawn-compatible ID for 破城者. Its defensive owner is `js/enemies/enemy-registry.js` via `profile.armor={charges:3,damageMultiplier:.75}`; `js/core/game-runtime.js` consumes one charge only for positive incoming damage. The combat renderer exposes remaining charges as shield-shaped indicators.


### v5.3.210 Devourer armor/UI contract
- `experiment` remains the compatibility ID/spawn-pool key; display name is `巨噬者`.
- Hardening armor remains 3 charges; each positive incoming damage event is multiplied by 0.70 (30% reduction) and consumes exactly one charge.
- Armor shields are rendered at the combat cell right edge as a vertical column to avoid covering the enemy artwork.
- HP 200, melee range 2, damage 50–60, one action/turn and next-turn AP -1 shock remain unchanged.

## v5.3.211 巨噬者護甲
- experiment 三層硬化護甲 damageMultiplier = 0.50；每個正傷害事件消耗一層。


## v5.3.212 巨噬者耐久契約
- `js/enemies/enemy-registry.js` 仍是 `experiment` 的唯一數值 owner。
- `experiment` HP/maxHp = 500；三層硬化護甲 `damageMultiplier = 0.70`，每個正傷害事件消耗一層。
- `js/core/game-runtime.js::applyPlayerDamageToEnemy()` 的通用護甲結算不改；本版僅調整 Registry 資料。
- 近戰 50～60、2 格、1 行動／回合、下一玩家回合 AP -1 與右側直排盾牌 UI 保持既有契約。

## v5.3.213 收割者契約
- `harvester` 為新感染者 ID；`js/enemies/enemy-registry.js` 單一擁有 HP 150、傷害 25～35、`rangedRange:3`、`guaranteedInjury:true`、`bloodFrenzy:true` 與 `gridClass:'harvesterUnit'`。
- `js/combat/cinematic-camera.js` 仍是 canonical enemy AI owner：收割者在 3 格內且 LOS 可達時使用遠程肢體攻擊，不跨越牆／掩體；命中造成正傷害後呼叫 Status System 的保證重傷 API。
- `js/status/status-system-v1.js` 單一擁有 `forceRandomInjury()` 與 `hasNegativeStatus()`：前者在尚未重傷的手／腳中隨機施加一個重傷；後者以正式 active status list 判斷玩家是否存在任意負面狀態。
- 嗜血採動態第二行動判定：玩家在收割者第一動前已帶負面狀態，或第一動命中後新產生重傷，該敵人當回合都可執行第二次完整 AI 行動；健康且第一動未造成負面狀態時只有一動。
- 收割者加入 zombie spawn pool；感染者、獵食者、巨噬者既有數值與能力不變。

## v5.3.214 孵化者砲擊契約
- `incubator` 為新感染者 ID；`js/enemies/enemy-registry.js` 單一擁有 HP 50、傷害 10～20 與 `artillery={range:5,radius:1,debuffChance:.70}`。
- `js/combat/cinematic-camera.js` 仍是 canonical enemy AI owner：孵化者第一個可砲擊行動只記錄玩家當下格 `_artilleryTargetSlot`，下一個敵方回合優先對該固定格結算十字半徑 1 爆炸；玩家移動不會更新鎖定格。
- `js/terrain/terrain-assets.js` 擁有砲擊預警呈現：中心與上下左右顯示紅色脈衝警戒，中心顯示 ☣；預警不改變格子阻擋／移動規則。
- `js/status/status-system-v1.js` 單一擁有 `applyArtilleryDebuff()`：砲擊正傷害後 70% 機率附加流血或感染之一，各半；沿用既有狀態持續時間與治療規則。
- 孵化者加入 zombie spawn pool；前四種感染體契約不變。本版沒有核准的孵化者角色圖片，因此不新增臨時角色資產。

## v5.3.215 孵化者正式資產／腐殖擴散呈現契約
- v5.3.214 的 `incubator.artillery` 數值與兩階段 AI 契約完全保留；`artillery` 僅為內部相容欄位名稱，不再作為玩家可見兵器語彙。
- `assets/enemies/incubator/incubator.png` 為正式孵化者角色資產；Enemy Registry 內嵌同一 PNG，`incubatorUnit` 使用完整格內 contain 呈現。
- 玩家可見流程統一為「鎖定 → 腐殖體即將落下 → 腐殖擴散 → 流血／感染分支」，紅色十字與中心 ☣ 仍由 terrain owner 呈現。


## v5.3.216 人類戰術 AI 第一階段 owner
- `js/enemies/enemy-registry.js` 的 human profiles 單一擁有 `tactics` 參數；不改武器與敵人基礎數值 owner。
- `js/combat/cinematic-camera.js` 仍是 canonical enemy AI owner；只對 `profile.family==='human'` 啟用戰術位置評估。
- 第一階段只比較目前格與相鄰合法格：武器偏好距離、射界、鄰近牆／掩體、高處；分數沒有明顯改善就留在原位。
- 感染體仍走既有能力／追擊 AI，不消費 human tactics。


## v5.3.217 人類戰術 AI 第二階段 owner
- `js/enemies/enemy-registry.js` 的 human firearm tactics 新增換彈安全與重傷撤步權重；仍是唯一參數 owner。
- `js/combat/cinematic-camera.js` 仍是 canonical enemy AI owner；只使用既有 `enemyAmmo` / `reloading` / HP 與公開地形、LOS 資訊評估相鄰合法格。
- 換彈狀態優先評估掩體與距離；HP <=35% 的持槍人類提高距離／掩體價值。沒有明顯改善時不強迫移動，仍可原地換彈或攻擊。
- 不建立第二套治療、逃跑、路徑或回合 owner；感染體不消費本契約。

## v5.3.218 人類協同／埋伏 AI owner
- `js/enemies/enemy-registry.js` 單一擁有人類戰術角色參數：knife=`ambusher`、pistol/shotgun=`ranged`；感染體 profiles 不新增 tactics。
- `js/combat/cinematic-camera.js` 仍是 canonical enemy AI owner。持槍者只要目前格已在武器射程且 LOS 可達、且不需換彈，就直接射擊，不再為追求理想距離主動貼近玩家。
- 持槍者在尚無射界／超出射程時，可在有限搜尋深度內尋找有射界、掩體、高處及與其他槍手形成不同角度的位置；只執行該路徑第一步，不取得玩家未公開的未來資訊。
- 近戰人類在有存活持槍隊友時改採伏擊角色：有限搜尋轉角／遮蔽物後、距玩家 2～4 格且無直接 LOS 的位置；到位後可按兵不動，等玩家貼近再近戰。沒有持槍隊友時仍沿用既有追擊，避免單獨近戰敵人失去威脅。
- v5.3.217 的低血量持槍撤退權重取消；受傷不再觸發一路後退。換彈仍可優先找鄰近安全位置。
- 不改 HP、傷害、命中、武器、彈藥、感染體能力、存檔 schema 或回合 owner。


## v5.3.219 人類交叉火力／側翼 owner
- `js/enemies/enemy-registry.js`：人類 ranged tactics 的 crossfire 權重單一資料 owner。
- `js/combat/cinematic-camera.js`：人類槍手 fireline anchor、flanker 判定、有限深度側翼換位的唯一 AI 執行 owner；不建立第二套 combat owner。


## v5.3.220 人類小隊共同戰術 owner
- `js/combat/cinematic-camera.js` 仍是唯一 canonical enemy AI owner；Squad Plan 只是在同一 owner 內於敵方回合開始時建立的短期決策層，不新增第二個 combat controller。
- Squad Plan 分配 anchor / flanker / support / ambusher；單兵 tactical scorer 只執行被分配的角色。
- `js/enemies/enemy-registry.js` 仍只擁有 enemy profile / tactics 靜態資料；武器與傷害 owner 不變。

## v5.3.221 發布版本一致性 owner
- `scripts/check-version-consistency.js` 是正式版本語意一致性的唯一自動檢查入口；不擁有遊戲 runtime 或版本資料，只讀取各 canonical metadata 驗證一致性。
- 正式發布必須使用 `--release`，額外要求同版 `SHA256SUMS` 與其 `.sha256` 校驗檔存在且目標正確。
- `scripts/test-v5.3.221-version-consistency.js` 負責正向與故意破壞 handoff 的負向回歸，確保漏同步會使閘門失敗。


## v5.3.222 武裝劫匪四兵種
- `js/enemies/enemy-registry.js` 繼續是敵人名稱、HP、傷害、特性、生成池與人類 tactics 唯一 owner；`knife/pistol/shotgun` 相容 ID 保留，新增 `oldhunter`。
- `js/weapons/weapon-registry.js` 繼續是槍械射程、彈容量與距離命中率唯一 owner；Model 10、Topper Model 88、Model 70 為敵方專用定義，不加入玩家 equipment choices。
- `js/combat/cinematic-camera.js` 仍是 canonical enemy AI owner，只消費 Registry 資料實作快槍、單發裝填、致殘與快速裝填，不新增第二套敵方回合。
- 手／腳重傷仍由既有 Status System 擁有；本版只讓保證重傷 API 可帶來源文字，既有收割者呼叫保持相容。

## v5.3.223 老獵人音效／敵人名稱顯示
- 人類敵人的可見名稱以 Enemy Registry / `e.name` 為唯一來源，不得由 faction UI 覆寫為泛稱。
- 老獵人 Model 70 的射擊與裝填音效透過既有 `playLocalSfx` owner 接入，不新增第二音效 owner。


## v5.3.224 遭遇確認／Registry 啟動修正
- Runtime health 的 Enemy Registry 版本契約必須與正式 Registry 同步，避免 standalone/content:// 正常載入卻被誤判失敗。
- 遭遇預覽為戰鬥前確認層：必須可捲動，且只有玩家按下「進入戰鬥」後才正式啟用戰鬥狀態；不得以計時器自動略過。


## v5.3.225 狀態與逃離點契約
- 狀態回合結算由既有 ZERO_CASE_STATUS.processEndOfRound 執行；canonical cinematic enemy turn 必須在敵方行動結束、下一個玩家回合開始前呼叫一次。
- 手／腳重傷仍由既有 hasHandInjury / hasFootInjury 行動限制負責，不建立第二套規則。
- 同時存在手腳重傷時，夾板必須由玩家選擇治療部位。
- 逃離點只有 escape slot 本身永久穿透戰爭迷霧；不得因此擴張視野或揭露相鄰格。


## v5.3.226 — Model 10 enemy audio
- `js/audio/local-sfx-registry.js` remains the local SFX playback owner; `js/audio/model10-sfx.js` only registers the user-supplied Model 10 fire/cock assets into the existing registry.
- `js/combat/cinematic-camera.js` consumes `model10Fire` for each Quickdraw shot and `model10Cock` for its reload turn; Beretta 92F audio remains unchanged.
- Gun target-selection copy describes the canonical range-based targeting rule; targeting logic remains owned by the existing combat rules/controller.


## v5.3.227 — Encounter lore presentation
- `js/enemies/enemy-registry.js` owns encounter-facing lore through `encounterLore`; `js/core/game-runtime.js` only renders the canonical name, infected/human type, and lore.
- Encounter preview intentionally does not expose HP, HP bars, alert state, weapon labels, or mechanic descriptions.
- Combat stats, profiles, AI, weapons, status effects and save schema remain unchanged.


## v5.3.228 — Encounter card cleanup
- `js/core/game-runtime.js` renders only the canonical enemy name and Registry-owned `encounterLore` in encounter cards; faction/type labels are intentionally omitted.
- `js/enemies/enemy-registry.js` remains the sole owner of encounter lore; Harvester lore copy is updated without changing its combat profile.
- Combat stats, AI, weapons, status effects, spawn pools and save schema remain unchanged.


## v5.3.229 — 持久化主題區域 owner
- `js/exploration/region-system.js` 是調查主題、子地圖節點、連接點、節點持久狀態與重返刷新規則的唯一 owner。
- `js/terrain/terrain-assets.js` 維持 15×15 地形／移動 owner，只消費 Region System 的 `connectors` 並在玩家踏入時呼叫公開轉場 API。
- `js/save/save-system.js` schema 4 保存 `regionState`；schema 0～3 以空區域狀態向後遷移。
- 旅館是第一個固定教學主題；一般連接點可雙向，鎖定連接點由旗標解鎖。


## v5.3.230 — 戰棋互動與區域連接
- `playerInteract` 為戰棋「互動／調查」公開入口；區域連接由 `ZERO_CASE_REGIONS.useConnector` 執行。
- Region connector 不得再於移動事件中自動切圖，也不得占用 legacy `combatMap.escape`。
- 地圖切換本身不額外消耗 AP；抵達互動位置的移動仍必須走既有 `completePlayerAction`／敵方回合流程。
- `playerRetreat` 暫保留為相容別名，不得重新成為戰鬥 UI owner。


## v5.3.231 — 旅館持續探索與地面掉落
- Region System 仍為主題／節點／連接點 owner；旅館一般節點不以敵人全滅結束。
- `combatLoot` 在區域探索時帶 `slot`，由 `playerInteract` 以九宮格距離拾取；跨節點由 Region System 清除一般掉落。
- Terrain renderer 僅負責呈現單格連接點／地面物資；迷霧狀態仍由 Visibility System 單一 owner 控制。


## v5.3.232 世界探索地圖
- `ZERO_CASE_REGIONS` 同時擁有大型主題 registry 與旅館內部持久節點；世界層為 10×10／100 格選擇器，UI 只渲染已解鎖主題。
- 世界地圖不是角色逐格移動地圖；格子代表可進入的大型主題。手機視窗顯示 5×5，可拖曳瀏覽完整 10×10。
- 解鎖狀態存於 `S.regionState.unlockedThemes`；未解鎖主題不得以名稱、鎖頭或問號洩漏。
- 主題內部仍由各自的戰棋地圖、連接點與持久化狀態負責。

## v5.3.233 世界探索地圖資產層
- 世界探索 selector 仍由 `js/core/game-runtime.js` 的 `renderLocation()` 渲染 10×10 節點格。
- `assets/exploration/world-map-satellite.png` 是世界棋盤背景資產；格線／解鎖節點仍為獨立 DOM 層，主題圖示可後續另外疊加。
- 事件／調查面板不屬於世界地圖 owner；世界地圖渲染不得清空其內容，既有事件與地圖內互動流程繼續保留。

## v5.3.234 Android `content://` 世界地圖呈現層
- 世界探索 owner 與 10×10 registry 不變；本版只修正呈現層與 standalone 資產載入。
- `.worldMapViewport` 必須實際保留完整 5×5 可視尺寸；舊版一般導航 `.navOptions` 的高度裁切規則不得限制世界棋盤。
- standalone `index.html` 的衛星底圖使用 data URI 內嵌，以避免 Android `content://` 對相對 PNG 路徑的限制；原始 `assets/exploration/world-map-satellite.png` 仍為正式素材並完整保留。
- 事件／調查面板仍由既有事件流程使用，世界地圖只渲染於 `navOptions`，不得覆寫事件內容。

## v5.3.238 — 手機世界探索 3×3 視野
- 世界探索完整棋盤仍為 10×10／100 格；僅手機（<=420px）可視框改為 3×3。
- 戰鬥棋盤的 5×5 手機視野與 camera owner 完全不變。
- 世界探索 grid 在手機 viewport 內使用 333.333333% 尺寸，使 10 格中精確顯示 3 格；衛星底圖與節點座標不變。


## v5.3.240 — 世界探索 5×5／頁面生命週期隔離修復
- 基準：使用者重新上傳之 `ZeroCase_v5.3.238.zip`；依使用者明確授權移除誤混入 `index.html` 的 `zeroCaseMobileAdaptiveExplorationV239` 全頁 viewport 規則。
- 世界探索完整棋盤維持 10×10／100 格；手機可視框恢復 5×5，僅 `.worldMapViewport`／`.worldMapGrid` 負責世界地圖縮放。
- 世界探索版面規則不得固定 `.app`、`body.normalMode`、戰鬥 HUD 或角色選擇頁高度；角色選擇、一般頁、戰鬥頁各自維持既有生命週期與 owner。
- 不修改戰鬥 15×15／225 格、手機戰鬥 5×5、戰鬥數值、背包、醫療、負面狀態或存檔 schema。


## v5.3.242 — 手機一般探索 viewport owner
- `js/ui/exploration-viewport-controller.js` 是手機一般探索頁 viewport／高度分配的唯一 owner；公開 API 為 `ZERO_CASE_EXPLORATION_VIEWPORT`。
- 啟用條件必須同時滿足：已選角色、`#app` 可見、角色選擇不可見、戰鬥不可見且非 `combatMode`；不得以 `body.normalMode` 單獨判斷。
- 一般探索頁在手機以固定 `100dvh` dashboard 呈現，事件紀錄、世界地圖與底部六鍵共用可用高度；事件紀錄可內部捲動，整頁不得因焦點／`scrollIntoView` 位移。
- 世界地圖仍由 `renderLocation()`／`ZERO_CASE_REGIONS` 提供 10×10／100 格資料，手機 viewport 固定顯示 5×5；本 owner 不擁有主題 registry、解鎖狀態或戰鬥 HUD。
- 角色選擇與戰鬥頁維持原 owner，viewport controller 離開一般頁時必須撤銷自身 class。


## v5.3.266 製作／安全屋預定 owner 邊界
- 本版尚未加入製作 runtime；正式規格見 `CRAFTING_SAFEHOUSE_CONTRACT.md`。
- 未來材料定義由單一 Material Registry 擁有；配方與製作／拆解規則由單一 Recipe Registry 擁有。
- 安全屋只擁有自身發現／設備／工作台狀態；跨區域 `city_power_restored` 等世界旗標仍由 `ZERO_CASE_WORLD_STATE` 擁有。
- 安全屋 UI 不得直接成為背包、醫療、世界狀態、材料或配方資料 owner。
- v5.3.266 不改 save schema 5、不新增 gameplay owner。

## v5.3.268 製作／安全屋資料 owner
- `js/crafting/material-registry.js`：6 種核心材料定義與材料數量唯一 owner。
- `js/crafting/recipe-registry.js`：配方 metadata 與配方解鎖狀態唯一 owner；尚未提供製作執行 API。
- `js/safehouse/safehouse-state.js`：安全屋發現、工作台等級與設備狀態唯一 owner；城市供電只讀 `ZERO_CASE_WORLD_STATE`。
- save schema 6 保存 `materials`、`recipeState`、`safehouseState`；UI 與地圖不得直接建立同義狀態。


## v5.3.269 Safehouse Storage owner
- `js/safehouse/storage-state.js` / `ZERO_CASE_STORAGE` 是安全屋儲物數量與 transfer 規則唯一 owner。
- Storage 不複製 Item Registry 數量欄位，也不擁有 Inventory Slots 容量；存取分別委派既有 owner。
- `storageState.items` 由 save schema 7 保存；schema 6 舊檔遷移時建立空儲物箱，不自動搬移玩家物資。
- 武器／裝備與製作材料不屬於 v5.3.269 儲物白名單。


## v5.3.270 — 探索材料來源 owner
- `js/crafting/material-source-registry.js`／`ZERO_CASE_MATERIAL_SOURCES` 單一擁有探索材料來源定義、固定產出與區域資源 identity。
- `region-system.js` 的調查 connector 只保存 `materialSource` ID；首次調查時呼叫來源 owner，再由 `ZERO_CASE_MATERIAL_REGISTRY` 實際增加材料。
- 調查點的 `regionState.nodes[*].investigated` 既有持久狀態同時作為一次性領取閘門，因此 save schema 維持 7。

## v5.3.271 — 第一個城市探索區域
- `js/exploration/region-system.js` 繼續是世界主題、主題內節點、連接點與節點持久狀態唯一 owner；`district` 現在是已實作主題，包含街區入口與廢棄街廓。
- 街區 authored map 使用 `type:'street'` 的局部建物／車體阻擋；旅館既有 authored map 分支不變。
- 街區調查點只引用 Material Source ID；固定產出仍由 `ZERO_CASE_MATERIAL_SOURCES` 擁有。

## v5.3.274 — 邊界 connector 可達性
- `js/exploration/region-system.js` 仍是區域 authored map／connector owner。
- building 地圖的底邊 connector 保留原 slot；生成時必須清除其正上方一格的向內通道；左下角 slot 211 同時打通牆格 200，接回既有內部走廊，避免 connector 本身雖清牆、但仍形成封閉死路。
- 移動目標視覺仍由 `js/terrain/terrain-assets.js` 渲染；v5.3.274 只移除 `moveCrossIcon`，不改 `moveTargetCell` 格位、事件或 hit area。


## v5.3.274 街道追擊與安全屋解鎖契約
- 安全屋首次解鎖只能由旅館外街道的舊倉庫逃離點觸發；離開旅館本身只解鎖街區並開始追擊。
- 初次追擊戰固定 10 隻感染者（背後 7、前方 3），不以隨機敵人數取代。
- 安全屋儲物箱容量固定 40 格；格位狀態由 ZERO_CASE_STORAGE 擁有，一般背包仍由 ZERO_CASE_INVENTORY_SLOTS 擁有。

## v5.3.274 — street escape gating and safehouse storage drag
- `ZERO_CASE_REGIONS` defers `district_street` creation/opening-camera until the street narrative button resolves; the narrative overlay therefore owns the pre-combat view until the player presses 「逃離」.
- Safehouse escape connectors use a short map label (`逃離`) plus contextual destination metadata (`舊倉庫`).
- `ZERO_CASE_STORAGE` remains the only safehouse storage state owner. It accepts all Item Registry inventory items and owns the 40-slot storage layout; Safehouse Controller owns only rendering/pointer drag UI.
- Safehouse transfer reuses Item Registry counts and Inventory Slots capacity checks; it does not create a second inventory owner.


## v5.3.275 — hidden connector / memo owner
- `ZERO_CASE_REGIONS` owns connector metadata and actual destinations; terrain rendering never substitutes a second destination registry.
- Non-investigation connectors render the generic map action `逃離`; hidden connectors render nothing while unseen and `？？？` only after discovery.
- `js/safehouse/memo-state.js` / `ZERO_CASE_MEMO` is the sole owner of persistent discovered blocked/hidden-location notes. Safehouse Controller only renders those records.
- Memo state is persisted by save schema 9; resolved entries are retained instead of deleted.
- Safehouse-only bag layout may be horizontal, but item counts/capacity remain owned by Item Registry / Inventory Slots.

## v5.3.276 — hidden connector investigation / safehouse UI contract
- Hidden connector discovery only reveals `？？？`; it does not create memo data. `ZERO_CASE_REGIONS.investigateConnector` owns the first investigation event and then records the memo through `ZERO_CASE_MEMO`.
- Safehouse information is one memo concept; no separate intel-wall state owner is introduced.
- Connector map imagery is rendered by `js/terrain/terrain-assets.js`; ordinary exits share one full-cell escape asset, while discovered hidden connectors use the same full-cell visual base with `？？？` identity until resolved.
- Inventory footprint placement remains owned by `ZERO_CASE_INVENTORY_SLOTS`; UI drag logic may request swaps but must not create a second inventory count owner.


## v5.3.277 — safehouse facility navigation and slot geometry
- 安全屋主頁只呈現設施功能卡與儲物箱；備忘錄內容由功能卡開啟獨立檢視，不在主頁重複渲染。
- 城市地圖出口由「地圖桌」功能卡唯一觸發 `ZERO_CASE_SAFEHOUSE.close()`；底部不再建立第二個返回按鈕。
- 安全屋背包與儲物箱的視覺格位使用明確 row/column + footprint span；續格只存在資料層，不建立重疊視覺節點。


## v5.3.278 — safehouse/inventory drag geometry
- Safehouse bag presentation is 5×4 (20 slots) and shares the same five-column visual grid geometry as the 5×8 (40-slot) storage grid; canonical capacities remain owned by their existing inventory/storage owners.
- Edge auto-scroll remains a presentation/input behavior only and uses a reduced step in both inventory and safehouse drag flows.
- Multi-slot inventory drop targeting resolves the pointer to the actual occupied cell inside the item's footprint before delegating to the existing inventory exchange owner.


## v5.3.279 — inventory multi-slot drop anchor
- `js/inventory/inventory-grid.js` remains the sole 20-slot inventory footprint/drop owner.
- A touched destination cell is normalized against the dragged item footprint before the existing atomic move/exchange path runs. For the canonical 2-column bag, a horizontal 2-slot item dropped on either cell of a row resolves to that row's left anchor.
- This is geometry normalization only; capacity, footprint definitions and item ownership are unchanged.


## v5.3.280 — CURRENT_HANDOFF version-source gate
- `scripts/check-version-consistency.js` remains the sole automated semantic version gate and now validates the top-level `完整性驗證` command independently from other handoff content.
- Current-version SHA references are scoped to the formal completeness and preflight fields; historical version records remain valid history.
- This release changes no runtime owner, gameplay flow, save schema, map, or asset.

## v5.3.281 — canonical city map registry and standalone asset sync

- `js/exploration/region-system.js` / `ZERO_CASE_REGIONS` remains the sole owner of surface location IDs, display names and `worldSlot`; the safehouse uses `worldLandmarks()` metadata without becoming a second travel region.
- `js/core/game-runtime.js::renderLocation()` is the sole world-map DOM renderer. It combines Region System definitions with `ZERO_CASE_WORLD_STATE.isKnown/isUnlocked` and `ZERO_CASE_SAFEHOUSE_STATE.discovered`.
- Unknown regions produce only an anonymous grid cell; known locked regions produce a non-action marker; unlocked regions produce the existing delegated `enterRegion` button. Unimplemented regions still flow through `ZERO_CASE_REGIONS.enter()` and its formal refusal message.
- `assets/exploration/world-map-satellite.png` is the formal 1536×1536 map asset. `assets/exploration/world-map-markers.css` is the formal locked-marker style source.
- `scripts/build-standalone.js` synchronizes the PNG data URI, marker CSS block and 67 JavaScript modules into `index.html`; `--check` rejects any divergence.
- Save schema remains 9 because persistent world progress stores stable region IDs and flags, not surface coordinates.

## v5.3.282 — 安全屋物資管理呈現與操作邊界

- `ZERO_CASE_INVENTORY_SLOTS` 繼續擁有 20 格容量、物品 footprint 與背包排列；新增的自動整理及安全屋五欄呈現順序仍由同一 owner 提供。
- `ZERO_CASE_STORAGE` 繼續擁有 40 格儲物內容與格位；新增整理、已用格數與剩餘格數 API 不建立第二份資料。
- Safehouse Controller 只渲染背包／儲物箱分頁、物品明細、快速轉移與整理模式；所有數量異動仍委派 Item Registry 與 Storage owner。
- 儲物操作必須同時滿足安全屋已發現且安全屋面板開啟；關閉安全屋後清除選取與拖曳狀態。
- 醫療處置用品沿用既有不占 20 格規則，在安全屋以獨立「不占背包格」區呈現，避免 UI 與容量 owner 不一致。
- `renderLocation()` 不再以教學文字公開未知／鎖定／解鎖規則；世界地點狀態與格位 owner 不變。


## v5.3.283 — 安全屋物資格視覺同步
- `js/safehouse/safehouse-controller.js` 仍只負責安全屋顯示與委派；背包與儲物箱資料 owner 不變。
- 安全屋 5 欄 grid 固定 78px 列高；footprint width 只控制橫跨欄數，不得改變列高。
- 安全屋占格物品共用正式背包的 `item-icon`／`item-info`／`item-name`／`item-count` 視覺結構與圖示濾鏡。
- 隨身醫療使用 Item Registry 的正式 iconSource，但仍維持不占背包 20 格。

## v5.3.284 — 開發快速測試入口
- `js/dev/quick-test.js` 僅建立開發測試狀態與入口；不接管正常流程。
- 角色選擇事件 owner 維持 `js/characters/character-selection-input.js`；quick-test 透過公開 API 派送。
- 首個測試目標為安全屋／儲物箱，正式 safehouse、storage、inventory owner 均不變。



## v5.3.285 — 安全屋物品詳情 modal 與短名稱顯示
- `js/safehouse/safehouse-controller.js` 繼續是安全屋物資管理顯示／互動 owner；Item Registry 正式名稱不因窄格 UI 而改名。
- 格位短名稱只屬 safehouse presentation layer；完整名稱、描述、數量與存取操作由點擊後 modal 呈現。
- modal 不建立第二套物品／儲物資料；所有存取仍呼叫 `ZERO_CASE_STORAGE` 與 `ZERO_CASE_ITEM_REGISTRY`。

## v5.3.287 安全屋格位顯示契約
安全屋五欄背包／儲物箱格位以圖示與數量角標為主要辨識，不在窄格位內渲染物品名稱；完整正式名稱與操作統一由點擊後的詳情彈窗呈現。`js/core/runtime-health.js` 對安全屋流程 owner 的版本檢查必須與 `js/safehouse/safehouse-controller.js` 當前正式版本同步。

## v5.3.288 冠軍指虎資產契約
- `championKnuckles` 的 canonical item key 維持 `assetKey: knuckle`；正式圖檔為 `assets/items/champion-knuckles.jpg`。
- 背包、安全屋與物品詳情一律經 `ZERO_CASE_ITEM_REGISTRY.iconSource()` 取得同一資產，不另建第二套顯示 owner。


## v5.3.289 冠軍指虎 standalone 資產契約
- 模組來源維持 `assets/items/champion-knuckles.jpg`；`scripts/build-standalone.js` 是 standalone 內嵌轉換 owner。
- standalone 的 `ZERO_CASE_ITEM_ASSETS.knuckle` 必須是由同一正式 JPEG 產生的 `data:image/jpeg;base64,...`，不得保留外部相對路徑。


## v5.3.291 雷明頓 870 資產規則
- `ZERO_CASE_ASSETS.remington870.weaponImage` 的正式來源為 `assets/weapons/remington-870.jpg`；standalone 必須由同一檔案自動內嵌，不得手工維護第二份圖片。
- 更換視覺資產不得改動武器 Registry、彈藥、footprint、戰鬥數值或存檔格式。

## v5.3.291 槍械視覺資產
- `js/weapons/weapon-visual-assets.js` 是槍械展示圖的正式路徑表；正式專案保留外部 JPEG，standalone 由 build 從相同 bytes 轉成 data URI。
- 尚未存在 gameplay weapon definition 的圖片只登記視覺資產，不得藉由資產導入自行新增數值、彈藥或戰鬥規則。


## v5.3.292 貝瑞塔 firearm visual owner
- `ZERO_CASE_WEAPON_VISUAL_ASSETS.beretta92f` 是貝瑞塔正式視覺 owner；Item Registry firearm icon 依 `weaponId` 優先取 weapon visual。
- `item-assets-v1-legacy.js` 只允許補缺少的 legacy key，不得覆寫新版 item/weapon asset。
- standalone 由正式 weapon asset bytes 建置 data URI。


### v5.3.293 彈藥視覺資產 owner
- `js/weapons/ammo-visual-assets.js` 是彈藥圖片路徑的 canonical registry；模組版讀取 `assets/ammo/*.jpg`，standalone 由 build script 使用同一 bytes 內嵌。
- 已存在的 9×19mm 與 12 Gauge item 顯示直接使用此正式資產；尚無 gameplay definition 的 .500 S&W Magnum、7.62×51mm NATO、.308 Winchester 僅先註冊視覺 key，不得藉資產導入自行發明數值。

## v5.3.294 彈藥視覺 owner
- `js/weapons/ammo-visual-assets.js` 是彈藥圖片唯一 canonical owner。
- Item Registry 彈藥定義以 `ammoVisualKey` 解析 canonical owner；UI 不得內嵌另一份彈藥圖示或優先讀取武器專屬 ammoImage。
- 武器模組若需 ammoImage，只能作為指向 canonical ammo visual asset 的相容橋接。


## v5.3.295 存檔墨帶視覺資產 owner
- `assets/items/save-ribbon.jpg` 是存檔墨帶正式圖片來源；`js/inventory/item-assets-v2.js` 的 `ribbon` 僅指向該資產，`save` 為既有 alias。
- `scripts/build-standalone.js` 必須由同一 JPEG bytes 產生 standalone data URI；不得在模組或 standalone 保留舊墨帶 WebP 作第二 owner。
- 視覺替換不得改動存檔墨帶消耗、背包 footprint、存檔 schema 或存讀檔流程。


## v5.3.296 醫療道具 owner
- `js/items/item-registry.js` 是急救敷料包、止痛藥、創傷急救包的道具定義與戰鬥掉落唯一 owner。
- `js/status/status-system-v1.js` 是止痛藥 3 回合重傷限制壓制與倒數唯一 owner。
- `js/inventory/item-assets-v2.js` 是醫療道具圖示映射唯一 owner；正式 JPEG 位於 `assets/items/`，standalone 必須由 build script 內嵌相同 bytes。


### v5.3.297 冠軍指虎還擊 owner
- `js/inventory/unified-item-visuals.js` 負責裝備視窗的冠軍指虎 canonical 圖片映射。
- `js/combat/cinematic-camera.js` 負責敵方近戰實傷取得還擊，以及 cinematic 雙拳消耗／結算。
- `js/core/game-runtime.js` 保留還擊狀態初始化、戰鬥開始清除與 legacy 近戰路徑相同行為。
- 還擊不可疊加；只有實際造成傷害的鄰近近戰攻擊可取得；下一次冠軍指虎攻擊消耗。


### v5.3.298 冠軍指虎傷害與雙拳節拍 owner
- `js/core/game-runtime.js` 與 `js/combat/cinematic-camera.js` 共同維持冠軍指虎 30～40 基礎傷害與還擊雙拳結算；cinematic owner 負責 220ms 雙拳表現間隔。
- `js/items/item-registry.js` 只宣告玩家可見的冠軍指虎規格文字，不另行擁有戰鬥結算。

## v5.3.299 醫療資產測試來源
- 基準測試以 ZIP 內 `assets/items/` 正式圖檔及建置後 standalone 內嵌位元組為來源，不讀取工作環境的 `/mnt/data/` 暫存上傳圖。
- Item Registry 與道具玩法 owner 不變；無新增模組、輸入 owner 或存檔欄位。

## v5.3.300 未完成區域入口保護
- 地圖關聯遵守 World State 狀態 owner、Region System 地區 owner 與唯一世界圖輸入 owner；未完成地區不可作為可點入口。

## v5.3.301 全區域唯讀關聯資料
- 地圖關聯遵守 World State 狀態 owner、Region System 地區 owner 與唯一世界圖輸入 owner；未完成地區不可作為可點入口。

## v5.3.302 公共事件相依與預留入口判定
- 地圖關聯遵守 World State 狀態 owner、Region System 地區 owner 與唯一世界圖輸入 owner；未完成地區不可作為可點入口。

## v5.3.303 世界事件單一寫入與入口防護
- 地圖關聯遵守 World State 狀態 owner、Region System 地區 owner 與唯一世界圖輸入 owner；未完成地區不可作為可點入口。

## v5.3.304 — 旅館三樓程式繪製地形
- Region System 仍是旅館節點、阻擋與 connector 的 owner；Terrain Assets 僅負責三樓視覺呈現。
- 三樓牆壁、窗戶與家具使用 HTML/CSS 程式繪製；逃離／樓層切換 connector 維持既有資產與事件流程。
- 本版不擴及旅館其他樓層，不新增第二套地圖 owner。


## v5.3.306 Hotel 3F authored-map revision
- `ZERO_CASE_REGIONS` 仍是旅館節點、阻擋格、connector 與持久化地圖 owner；三樓使用 `mapRevision:305` 做單節點相容遷移，不以全域 layout reset 取代。
- `js/terrain/terrain-assets.js` 只負責三樓程式繪製視覺；不得另建第二套移動／射線阻擋資料。
- 三樓客房可活動室內至少 3×3；逃離／樓層切換 connector 繼續使用既有 escape asset。

## v5.3.310 Hotel 3F open-door visual
- 房門狀態 owner 不變，仍由 Region System 的 authored-map `walls` 狀態決定通行與開關。
- Terrain Assets 僅消費該狀態繪製房門；開門時以門框、門檻與向側邊旋開的門扇呈現，不建立第二套門狀態。


## v5.3.310 旅館三樓房門視覺
- 房門開關的玩法 owner 不變；terrain renderer 僅負責門板視覺。開門狀態不得額外繪製門框或門檻，僅以同一門板轉向靠側表示。


## v5.3.311 旅館三樓房門使用者資產
- 房門狀態 owner 不變，仍由 Region System authored-map 的 `walls` 狀態決定；Terrain Assets 僅依狀態選擇使用者提供的關門／開門正式資產。
- 兩張正式資產使用原始 JPEG bytes；不得因視覺替換另建門狀態、改動碰撞、AI、LOS、射線、存檔或房門互動。
- standalone 必須內嵌與 `assets/terrain/hotel-door-closed.jpg`、`assets/terrain/hotel-door-open-left-hinge.jpg` 完全相同的 bytes。

## v5.3.319 五槽存檔架構
- `js/save/save-system.js` 仍是唯一正式存檔資料 owner，負責 schema 9、遷移、驗證、5 槽 key、各槽備份、刪除與摘要資料。
- `js/save/save-slots-ui.js` 只負責存檔管理呈現，不直接改寫遊戲狀態；runtime 維持狀態快照建立與讀檔套用 owner。
- 槽位 1 可讀取舊 `silent_ward_save`／`silent_ward_save_backup`，避免舊存檔失效；新寫入使用槽位專屬 key。
- standalone 由正式 builder 同步 72 個模組，不手改內嵌來源。
## v5.3.320 可攜式存檔封裝
- `js/save/save-system.js` 繼續擁有 save schema、migration、validation、五槽 localStorage、每槽備份，以及可攜匯出／匯入格式；不得另建第二套存檔資料 owner。
- 遊戲 save schema 維持 9；可攜檔另以 `exportFormatVersion: 1` 演進。兩個版本號用途分離，未來遊戲狀態增加只擴充 save schema／migration，匯出 I/O 不需重建。
- `.zcsave` 是 JSON 容器，固定包含格式識別、匯出格式版本、匯出遊戲版本、save schema、匯出時間、槽位摘要、完整 `saveData` 與完整性校驗。完整性校驗只用於發現意外損毀或修改，不視為數位簽章或防作弊機制。
- 匯入必須先驗證容器格式與校驗，再由既有 save migration／validation 處理 `saveData`；較新 export format 或較新 save schema 必須停止匯入並提示更新遊戲。
- 匯入只寫入使用者選定的 localStorage 槽位，不直接 `Object.assign(S, ...)`；若覆蓋有效槽位，先透過 Save System 保存一代備份。
- 匯入保留原始存檔 `savedAt`，另外記錄 `importedAt`／`importedByGameVersion`；匯入與匯出都不消耗存檔墨帶。
- `js/save/save-slots-ui.js` 只負責檔案選擇、下載、預覽／確認與訊息呈現；封裝格式、校驗、migration、validation 與寫入規則均不得移出 Save System。


## v5.3.321 — 安全屋物資 UI 與設定存檔切換
- `js/safehouse/safehouse-controller.js` 仍是安全屋物資管理呈現／互動 owner；本版只移除標題列「整理模式」入口，背包／儲物箱分頁、個別自動整理、快速轉移與既有 inventory/storage owner 不變。
- `js/core/modular-core-v4.js` 仍是 modal action 唯一 owner；`saveSettings` 必須先關閉 `audioSettingsModal` 再開啟五槽存檔管理，禁止兩個 modal 疊放要求玩家額外關閉設定頁。
- save schema 9、`.zcsave` export format 1、五槽與每槽備份規則均不變。


## v5.3.322 — 藏身處關鍵設備／彈藥解鎖骨架
- 新增 `js/safehouse/safehouse-upgrade-registry.js` 作為關鍵設備 metadata canonical owner；第一筆為 `ammo_reloading_press`，固定標示 `exploration-only`。
- `js/safehouse/safehouse-state.js` 新增 `safehouseState.keyEquipment.recovered / installed`，由 `recoverKeyEquipment()` 與 `installKeyEquipment()` 唯一寫入；工作台 UI 只呼叫公開 API。
- save schema 由 9 升至 10。schema 9 舊檔遷移時只補空的 `keyEquipment` 狀態，不改既有材料、儲物箱、備忘錄、角色、武器或世界進度。
- `js/crafting/recipe-registry.js` 的 9mm／12 Gauge 配方增加 `ammo_reloading_press` 安裝需求；一般材料不可跳過設備門檻。
- Recipe Registry 提供 `outputAllowed()` 與 `weaponCraftingAllowed:false`：完整 firearm / melee weapon 不是合法 crafting output，武器取得繼續由探索／戰利品／劇情流程負責。
- `js/safehouse/safehouse-controller.js` 新增工作台狀態介面與安裝入口，但本版不加入彈藥成本、批量、craft executor 或裝填器地圖掉落；因此不會自行改變彈藥經濟。
- standalone 模組由 72 增加為 73；`index.html` 仍只由正式 builder 產生。


## v5.3.323 — Tier 1 彈藥製作與彈藥平台階級
- `js/crafting/crafting-system.js` / `ZERO_CASE_CRAFTING` 是安全屋製作執行唯一 owner；Recipe Registry 只擁有配方／門檻資料，Safehouse Controller 只呈現與轉送 action。
- 9×19mm：火藥 ×1＋金屬零件 ×1 → 5 發；12 號霰彈：火藥 ×2＋金屬零件 ×1 → 3 發。兩者皆需 Tier 1 與已安裝 `ammo_reloading_press`。
- 製作 transaction 固定先 preflight，再扣除材料並寫入產出；任一步驟失敗必須回滾已扣材料。材料來源可合併背包與安全屋儲物箱，但資料修改必須分別走 Material Registry／Storage owner API。
- `ammoTier` 表示可處理的武器平台，不是傷害倍率。Tier 1=常見手槍／霰彈；Tier 2=大口徑手槍；Tier 3=突擊步槍／戰鬥步槍／精準步槍。
- Tier 2／3 的個別口徑必須另外取得模具、裝填資料或配方文件後，才可透過既有 `recipeState.unlocked` 解鎖；安裝高階設備不得自動解鎖全部口徑。
- 不建立「強化彈」「+傷害彈」作為階級進展；`damageUpgradeAmmoAllowed:false` 為正式契約。完整 weapon crafting 仍永久禁止。
- save schema 維持 10；本版新增的 Tier／cost／batch 皆為 registry metadata，不需新增持久欄位。


## v5.3.324 關鍵設備運送／警察局與武器店探索鏈
- `police_station` 與 `weapon_shop` 成為正式 authored region；World State 仍是 known/unlocked 單一 owner，Region System 只消費狀態與提供地圖。
- 路線固定為「街區調查巡邏車 → 解鎖警察局 → 調查警局紀錄 → 解鎖武器店 → 後場取得裝填器」。世界地圖不得在取得情報前提前顯示未知地點。
- `safehouseState.keyEquipment` 自 schema 11 起分成 `carried / recovered / installed` 三階段。探索拿到設備只寫入 `carried`；進入已發現安全屋才可轉成 `recovered`；工作台安裝後才成為 `installed`。
- 關鍵設備運送狀態納入正式存檔與 `.zcsave`；schema 10 舊存檔 migration 只補空的 `carried`，不得改寫既有 recovered／installed。
- `ammo_reloading_press` 仍是 Tier 1 彈藥製作必要設備；武器店提供設備，不提供任何「製作完整武器」能力。

## v5.3.325 — MP5 與共口徑彈藥狀態
- `js/weapons/weapon-registry.js` 新增正式 `mp5` 定義：HK MP5 衝鋒槍、9×19mm、30 發彈匣、射程 6、只能三連發、每發 26～34 傷害，距離命中率由 Registry 擁有。
- MP5 的 `ammo.key=mp5` 只擁有「槍內彈匣」；`ammo.reserveKey=pistol` 指向既有 9×19mm 備用彈藥 owner。貝瑞塔與 MP5 因此共用備彈，但換槍不得互相覆蓋槍內彈數／容量。
- `js/core/game-runtime.js` 只以 Weapon Registry 的 `ammoKey/reserveAmmoKey` 同步目前武器；戰鬥、背包裝填與換槍不得另建第二套 9×19mm reserve。
- `js/save/save-system.js` schema 12 為舊存檔新增空的 MP5 彈匣池，不授予 MP5、不改既有貝瑞塔／870 彈藥。
- `js/exploration/region-system.js` 在武器店後場提供一次性 MP5 取得點；武器進背包後仍由 Item Registry／Inventory Slots／Equipment 流程消費。
- MP5 本版沒有新增專用實體音效素材；不得用貝瑞塔音效假冒。VFX 沿用既有槍械射擊視覺語言並以短間隔三發呈現。

## v5.3.327 — MP5 橫向占格鎖定／麥琪測試配裝
- MP5 的背包 footprint 正式維持 `2×1`，與雷明頓 870 相同；Inventory Grid 仍以 item registry 的 `footprint.width=2` 作為唯一占格資料來源，不新增第二套尺寸判定。
- 麥琪「新遊戲」測試配裝額外持有一把 MP5，武器仍預設裝備雷明頓 870；MP5 初始槍內 30 發，目的為方便本階段實機驗收三連發、換槍、裝填與橫向拖曳。
- 不修改 MP5 既有傷害、射程、命中率、三連發規則、共用 9×19mm 備彈或 save schema。

## v5.3.330 門音效與 MP5 顯示／戰鬥紀錄
- `js/audio/door-sfx.js` 是門開／關音效素材播放 provider；門狀態與觸發仍由 `js/exploration/region-system.js::toggleDoor` 單一 owner 決定。
- MP5 圖片仍由 `ZERO_CASE_WEAPON_VISUAL_ASSETS.mp5 = assets/weapons/mp5.jpg` canonical mapping 提供，Unified Item Visuals 只做既有 registry 的顯示橋接。
- MP5 傷害仍由 Weapon Registry 單一 owner；v5.3.330 為每發 39～51。複數命中紀錄沿用霰彈既有「命中 X 發」格式，不建立第二套事件格式。


## v5.3.337 — MP5 五連發與短彈丸 VFX
- `js/weapons/weapon-registry.js` 仍是 MP5 戰鬥數值唯一 owner；正式規格改為固定五連發 `burstSize: 5`，每發傷害 `29～41`（35±6），射程 6、距離命中率、30 發彈匣與 95ms burst cadence 不變。
- `js/core/game-runtime.js` 與 `js/combat/cinematic-camera.js` 只消費 Registry 的 `burstSize`；彈匣剩 1～4 發時只射出剩餘彈數，不建立第二套 MP5 傷害或發射數資料。
- MP5 專用 `playMp5BurstFx()` 每發只使用 `pistol_bullet` 第 1 幀，並裁切為中央彈頭與短尾光；最多依實際 `shots` 建立 5／4／3／2／1 顆可見 projectile。貝瑞塔 `playGunFx()` 原本完整 pistol VFX 不變。
- MP5 專用開槍、裝填與 9mm 彈殼素材不變；每發音效與彈殼排程仍跟隨實際 `shots` 與原有 cadence。命中紀錄仍採「命中 X 發，造成 Y 傷害」，目標死亡後的後續既定發射不計入命中數。
- save schema 維持 12；共用 9×19mm 備彈、獨立 loaded magazine、LOS、高地、手部重傷限制、背包 footprint 與取得流程均不變。


## v5.3.338 — FAL canonical cinematic owner / dedicated SFX
- `js/combat/cinematic-camera.js` 必須透過 `cinematicCurrentGun()` 明確分流 FAL；禁止 FAL 落入固定 `beretta92f` 的 `cinematicGun()`。
- `cinematicFalBurst()` 與 fallback `executeFalBurstAttack()` 都只從 Weapon Registry 讀取 FAL 數值。
- `js/audio/fal-sfx.js` 是 FAL 槍聲／換彈聲 owner；音效以 data URI 自包含，Android `content://` 不依賴相對檔案路徑。


## v5.3.339 — 槍械玩家說明資訊邊界
- `js/items/item-registry.js` 仍是背包／物品詳情玩家可見說明的正式 owner。
- 槍械玩家說明只顯示彈藥種類、容量、射擊模式、裝填模式。
- 傷害、命中率、射程、連發 cadence、逐發／逐丸判定與公式仍由 Weapon Registry／戰鬥 owner 管理，不複製到玩家說明。


## v5.3.340 FAL 專屬射擊 VFX
- FAL 專屬射擊視覺由 `js/core/game-runtime.js` 的 `playFalShotFx`／`playFalBurstFx` 管理，資產位於 `assets/vfx/fal/`；不得覆寫 Beretta 或 MP5 的 VFX owner。
- standalone 必須由 `scripts/build-standalone.js` 將 FAL PNG 轉為 data URI；遊戲數值仍由 Weapon Registry 管理。

## v5.3.344 FAL VFX 執行期／音訊邊界
- `js/core/game-runtime.js` 的 FAL VFX 繼續使用既有 `combatFxCell()` 取得戰鬥格幾何；不得建立未註冊的第二格位尺寸 helper。
- FAL 視覺特效屬非致命呈現層；VFX 例外不得中斷彈藥、命中、傷害、技能或回合結算。
- `js/audio/fal-sfx.js` 仍為 FAL 專用音效播放 owner；shot 可限制播放尾音避免 125ms burst 疊出額外槍響，原始音檔 bytes 與 reload 音效保持不變。


## v5.3.346 裝備／武器切換音效 owner
- `js/core/game-runtime.js::confirmEquipmentChange()` 是玩家實際裝備值切換的 canonical trigger owner。
- `js/audio/equipment-switch-sfx.js::playEquipmentSwitchSfx()` 是共用裝備／武器切換 Foley 唯一播放 provider；trigger 不持有音訊 bytes。
- 所有現在與未來的玩家裝備類型都應走同一 trigger，因此新增裝備不需要新增音效分支。

## v5.3.348 Model 500
- `weapon-registry.js` 擁有槍械數值及 `requiresAim`／`aimCost`；`game-runtime.js` 擁有玩家暫態瞄準與彈藥狀態，`player-action-system.js` 擁有 AP 扣除。
- `model500-trajectory.js` 計算敵人順序，地形 LOS 仍由 `terrain-assets.js` 擁有；`cinematic-camera.js` 執行正式玩家射擊，`model500-effects.js` 擁有專屬聲畫。
- `save-system.js` schema 13 提供缺省彈藥池，不將暫態瞄準跨讀檔保留。

## v5.3.350 Model 500 聲畫與背包點擊契約
- `js/weapons/model500-effects.js` 是 Model 500 視覺尺寸與播放時間 owner，其他武器維持各自聲畫 owner。
- `js/audio/ui-click-sfx.js` 的全域一般按鈕音應略過背包 `selectItem` 格位；物品詳情路由及其他按鈕音不變。

## v5.3.352 — 正式回復點／一次性備份生命週期
- Runtime、事件、資料與公開 API owner 全部不變；本版不修改遊戲執行架構。
- `_BACKUP_V5_3_159_TURN_BANNER/` 為 v5.3.159 單次 TURN BANNER 開發快照，不屬 runtime、standalone、build manifest、owner 或測試依賴；經使用者明確授權後自 v5.3.352 正式母檔退役。
- 長期回復以已驗證完整正式 ZIP／正式檢查點為準；一次性 `_BACKUP_*` 不再作為後續正式版本永久內嵌內容。
- 歷史 BUILD_VERSION、更新稽核、測試、SHA-256 清單與正式素材仍保留；v5.3.351 完整 ZIP 是上述 v5.3.159 快照最後一份正式封存來源。


### v5.3.353 inventory local-SFX action boundary
`js/audio/local-sfx-registry.js` 的文字關鍵字 fallback 不得解析 `#inventoryModal` 內 `data-zc-action="selectItem"` 的完整道具說明；背包選取不是拾取 action。真正拾取流程的 `itemPickup` 路由維持不變。


## v5.3.354 — 探索調查實體戰利品契約
- `js/exploration/region-system.js` 是探索調查結果與調查戰利品 UI owner；實體獎勵必須先呈現，再由玩家明確按「拾取」才寫入狀態。
- 物品名稱、圖示與數量異動仍委派 Item Registry；容量仍由 Inventory Slots；安全屋關鍵設備仍由 Safehouse State。調查 UI 不建立第二份物品資料 owner。
- `regionState.nodes[*].investigationClaims` 只保存同一調查內各獎勵是否已領取，允許部分拾取、背包滿後重試，且不得重複發放。
- 非實體情報（例如解鎖新地點）仍由 World State 即時處理，不強制包裝成背包物品。
- 戰鬥結果 `S.combatLoot` 與其 UI owner 不變；探索只共用「可視、可點擊拾取」互動語言，不接管戰鬥戰利品狀態。


## v5.3.356 探索拾取視窗與測試配裝
- `js/exploration/region-system.js` 的 `showInvestigationLoot()` 仍是探索實體獎勵 UI owner；其 overlay／拾取按鈕必須自行提供 ZeroCase 深色樣式，不依賴瀏覽器預設 button 背景。
- 麥琪目前的新遊戲配置是拾取流程測試配裝；正式物品取得仍由 Item Registry／Inventory Slots 與調查 claim owner 處理，既有存檔不得被新遊戲測試配裝覆寫。

## v5.3.359 — 普通近戰 VFX 完整性
- `js/core/game-runtime.js` 的 `ZERO_CASE_VFX_PNG` 仍是既有普通近戰透明 PNG 動畫來源；`playMeleeFx()` owner 與戰鬥流程不變。
- `blade`／`knuckle` 內嵌 PNG 必須可完整解碼；損毀幀不得進入正式 standalone，以避免手機瀏覽器出現綠／青色破圖區塊。
- standalone 仍由 `scripts/build-standalone.js` 從正式模組重建，不手動修改內嵌 runtime。

## v5.3.361 VFX 視覺健全性發布契約
- `js/core/game-runtime.js` 維持普通近戰 VFX／`ZERO_CASE_VFX_PNG`／`playMeleeFx()` owner。
- `scripts/test-v5.3.359-melee-vfx-png-integrity.js` 驗證 PNG 結構與 IDAT 可解碼；`scripts/test-v5.3.361-vfx-visual-sanity.js` 進一步重建 RGBA 像素，檢查異常綠／青色集中偽影。
- 兩者均屬發布回歸；視覺健全性閘門不修改 runtime、不建立第二套 VFX owner，也不能取代 Android／GPU 實機動畫驗收。

## v5.4.2 醫療使用音效邊界
- `js/audio/local-sfx-registry.js::playMedicalUseSfx()` 為醫療使用音效播放 provider；WAV 原檔位於 `assets/audio/medical/`，內嵌 bytes 必須與原檔一致以支援 Android `content://`。
- `js/core/game-runtime.js` 仍擁有急救敷料包、醫療包、創傷急救包與止痛藥的實際使用流程；`js/status/status-system-v1.js` 仍擁有抗生素等狀態處置成功判定。音效只在 canonical 使用成功後觸發，不建立第二套醫療狀態或消耗 owner。
- 補血類成功使用播放 `heal`；止痛藥與抗生素成功服用播放 `bottleMedicine`；繃帶與夾板不套用瓶裝藥聲。


## v5.8.1 旅館繪製地圖
旅館一至三樓由 region-system.js 單一 owner 持有附件的正式 20×20 tiles／objects／旋轉／互動資料。terrain-assets.js 只讀該資料，依物件占格裁切同一 SVG，不建立第二份玩法狀態。原始繪製資產以相對 HTTP 路徑載入，SVG 內部自帶原圖，JS／HTML 不內嵌 Base64。
四格樓梯共用物件 ID；調查多格共用調查 ID；舊數字旗標遷移至穩定 ID，屍體沿用原槍彈領取記錄。mapRevision 408 僅重建旅館格局，保留調查、領取、電子門與原三樓已開房門。Save schema 16 不變。


## v5.8.2 旅館標籤與拾取提交順序
原Terrain renderer維持單一顯示owner：互動點只由動態標籤顯示，靜態物件名稱僅於沒有互動點的格子顯示一次。Region拾取owner先更新claim、提交調查完成，再render棋盤，不建立第二個調查狀態。三樓七個櫃子僅旋轉180度，原圖、占格、mapRevision408與Save schema16維持，既有持久進度不重建。

本次封裝前實際驗證：245／245必要Node命令、336／336非歷史JS語法通過，必要失敗0、必要未測試0。新專項11組及獨立遷移／claims矩陣10組通過。白名單60既有修改／54新增（包含四份原樣歸檔），實質刪除0、白名單外0；最終2278檔／82模組／71CSS／344媒體。完整SHA與最終ZIP新解壓、保存重取全驗仍須實際完成後才交付。
