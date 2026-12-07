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

## 新增圖片資產真透明規則（本版新增）
凡新增並放入遊戲作為正式顯示資產的圖片，必須確認背景為真正透明，具有有效Alpha通道；不得以黑底、白底或棋盤格假裝透明。匯入前檢查透明像素、畫布邊界、人物與邊緣，並於遊戲背景確認沒有底色方塊或明顯殘邊。僅PNG副檔名或RGBA格式不代表符合。未符合者先完成去背與驗證後才使用；原始來源保留。原有素材仍保留，這次只處理新增圖，既有不透明素材另次處理。人物接近不透明Alpha與抗鋸齒邊緣可以保留原貌，背景必須實際Alpha0；禁止為通過檢查任意重畫或改色。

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


## v5.8.11 攻擊圖片／方向／腐殖完整演出契約
- v5.8.11十字邊界由Terrain正式gridSlot驗證，禁止沿用15×15／1-based硬編碼；保持原半徑與正交形狀。
- 靜態圖片動畫及新playEnemyAttackPictureFx API沿game-runtime唯一呈現owner；人類實際出手／每發射擊沿canonical AI呼叫，裝填不得誤播。所有既有音檔／圖集原bytes保持。
- 巨噬者圖集由來源→目標幾何定向，旋轉後本體仍格內等比例；孵化者完整擴散只消費artillerySlots正式清單，不建立第二套傷害AoE。演出獨立玩家是否命中或位於範圍，不更改視野state或揭露隱藏單位。
- 全部演出有限等待、結束／地圖切換清理；不可推遲既有HP提交或更改命中、數值、回合、存檔schema16。
- 必跑本版直接回歸、全部handoff必要命令、SHA／自身、版本／identity／ZIP、owner／HTTP、JS語法，以及正式ZIP重新解壓與保存後重取全驗。

## v5.8.10 巨噬者／孵化者聲畫同步
- 巨噬者experiment與孵化者throw／fall只使用本次使用者認可原速音效；三段圖集全部幀、遮罩、visibleBounds保留。圖片動作只改暫態呈現，不改格位／HP／狀態／射程／存檔。
- 沿Local SFX與game-runtime既有owner；音效實際開始作為動畫起點，載入／拒絕／有限逾時與取消要安全收尾，保留既有public API相容。原AI繼續立即提交HP及等待演出；施放與落地不得合併到同回合，不得追蹤玩家移動後落點。
- 必跑 `node scripts/test-v5.8.10-zombie-audio-motion.js`、全部前版必要回歸、完整SHA／自身、版本／身份、owner／HTTP、JS語法與正式ZIP重新解壓發布驗證；原音檔與完整第三方授權來源保留。

## v5.8.9 特效可見內容尺寸與錨點
- 喪屍六段動畫以原圖 alpha 大於64與原遮罩交集的可見本體逐幀等比例放大至格內可用區域98%，其中心不得因透明留白偏移。透明外緣仍由單格外框裁切；原 PNG／幀／遮罩全部保留。
- 孵化者投擲使用施放者格，中心跟隨本體圖片；缺少圖片回到施放者格中心。落下使用原十字中心格，不追蹤玩家、不改 AoE／傷害／狀態／回合／存檔。
- 必跑 `node scripts/test-v5.8.9-zombie-vfx-sizing.js` 及全部前版回歸；新測試須從原 PNG／遮罩驗證實際可見尺寸，並直接驗證大小、錨點、格內裁切、鏡頭與視野。

## v5.8.8 喪屍專用動畫規則
- 圖集使用實際內容邊界與逐幀 SVG 遮罩；五份原 PNG 每個非透明像素唯一歸屬，不以等分線切斷主體或混入相鄰幀。直接測試另執行 `scripts/test-v5.8.8-zombie-frame-content.py` 驗證。

- 圖集播放屬 `js/core/game-runtime.js` 既有 VFX owner；敵方攻擊／孵化者兩階段屬 `js/combat/cinematic-camera.js`，不得另建 AI 或存檔格式。
- 五份原始 PNG 不重畫、不改色；六段動畫逐幀裁切並限制在目標格與 viewport。孵化者投擲在可見施放者格，下回合在原鎖定格落下，不跟隨玩家新位置。
- 傷害／狀態立即沿既有 owner 提交；canonical AI 等待動畫收尾。載入失敗／逾時、取消、地圖切換不得卡住回合；投擲不得暴露隱藏敵人位置。
- `node scripts/test-v5.8.8-zombie-vfx.js` 為永久必要回歸；v5.8.7 ZIP 發布閘門及所有既有回歸繼續保留。

## v5.8.7 ZIP 檔名編碼與實際封裝閘門
- 非 ASCII 檔名必須使用 UTF-8，且 ZIP 中央目錄與本機檔案標頭均設定 general-purpose bit 11（0x0800）；兩處的檔名位元組與標記必須一致。
- 禁止把 CP437 解碼後的亂碼名稱直接封裝、依解壓工具自動猜測編碼，或以工作目錄 SHA 通過取代實際 ZIP 驗證。
- 正式封裝入口為 `python3 -B scripts/package-release.py --output-dir <專案外輸出目錄>`。來源與完整 SHA 清單必須完全一致，不得漏包、排除、重複或多包未列檔案。
- 封裝後必須執行 `python3 -B scripts/check-release-zip.py <最終ZIP路徑>` 與帶 `--archive=<最終ZIP路徑>` 的版本閘門；再由標準 ZIP 解壓重新驗證完整 SHA、版本、owner、HTTP 架構與接手全部必要命令。
- `node scripts/test-v5.8.7-zip-encoding.js` 為永久必要回歸，必須能阻擋缺標記、標頭不一致、亂碼名稱、漏檔、重複檔、內容與清單自身校驗失敗。
- 僅此輪使用者授權修復母檔四個缺標記的中文文件；保留原始內容 SHA，不授權日後自動修復任何異常母檔。未來檢查失敗仍須停止回報。

## v5.8.6 AI 記憶／三回合警報／抵達後搜索契約
- `js/combat/noise-system.js` 維持戰鬥聲音與 alarmDoor canonical owner；警報固定持續 3 個戰鬥回合：觸發回合立即發聲，後續兩回合重新發出同一固定聲源，第 4 回合起停止。警報只提供聲源位置，不提供玩家即時位置。
- `js/combat/cinematic-camera.js` 維持敵方 AI canonical owner；最後目擊／radio／hearing 的固定位置在敵人前往途中不得再被 `memoryTurns` 提前清除，且失去 LOS 後仍禁止以即時 `S.playerSlot` 作追蹤目標。
- 敵人抵達最後已知位置後才開始局部搜索。正式 `searchTurns/searchRadius`：感染者 2/1、獵食者 4/3、巨噬者 2/1、收割者 3/2、孵化者 3/2、割喉者 3/2、快槍手 4/2、索命客 4/2、老獵人 5/3。搜索不得離最後已知位置超過指定半徑。
- 新的視覺確認、人類 7 格 radio 情報或新聲音會取代舊搜索；一般聲音不是持續聲源，只有 alarmDoor 依上述 3 回合規則刷新。LOS、視野、聽覺倍率、攻擊距離、傷害、孵化者十字 AoE 與 Save schema 16 不變。
- 本版為 PATCH：Version 5.8.6 / Build 413。新增 `scripts/test-v5.8.6-ai-memory-alarm-search.js` 並納入接手必要回歸；實際瀏覽器／手機引怪與搜索體感、完整人工遊玩未測試時必須標示未測試。

## v5.8.5 敵人視野平衡契約
- `js/enemies/enemy-registry.js` 的 `profile.perception.visionRange` 維持唯一 canonical data source；正式值為感染者 4、獵食者 6、巨噬者 4、收割者 6、孵化者 7、割喉者 6、快槍手 8、索命客 7、老獵人 10。
- 本版只改視覺感知距離；LOS、聽覺倍率、記憶回合、感染者躁動、人類 7 格通訊、武器／近戰／砲擊射程、傷害、AI 決策 owner 與 Save schema 16 不變。
- 孵化者 `artillery.range` 維持 5；`js/combat/cinematic-camera.js::artillerySlots()` 的實際命中格維持中心＋上／下／左／右五格十字，不得因 `radius:1` 誤改為 3×3。
- 本版為 PATCH：Version 5.8.5 / Build 412。新增 `scripts/test-v5.8.5-enemy-vision-balance.js` 並納入接手必要回歸；實際瀏覽器／手機戰鬥節奏與完整人工遊玩未測試時必須標示未測試。

## v5.8.4 HTTP 發布資產 cache-busting 契約
- 正式 HTTP 入口 `index.html` 的全部 82 個本機 JS 與 71 份本機 CSS 必須帶與 `RELEASE_IDENTITY.json.version` 完全一致的 `?v=<Version>` query；換版不得沿用上一版 query。
- `build/standalone-modules.json` 與 `build/external-styles.json` 繼續保存 canonical 實體路徑，不把 query 視為檔名；`scripts/build-standalone.js --check` 必須同時驗證 canonical 順序與目前版本 query。
- 本契約修正「ZIP 已更新但同一 localhost URL 可能沿用舊 JS/CSS cache」的發布缺口；不修改 gameplay HP、傷害、AI、武器、Save schema 16 或 v5.8.3 血條顏色／動畫／50 HP 刻度語意。
- 本版為 PATCH：Version 5.8.4 / Build 411。新增 `scripts/test-v5.8.4-release-cache-busting.js` 並納入接手必要回歸；實際 Android／Termux 瀏覽器 cache 行為與畫面仍須實機驗收。

## v5.8.3 戰鬥血條三陣營／扣血動畫／50 HP 刻度契約
- 戰鬥血條顏色只屬呈現層：玩家與 `friendly`／`friend`／`ally`／`player` faction 為友軍藍色 `#628ac0`；Enemy Registry `isInfected()` 判定之感染者／喪屍為紅色 `#d65454`；其餘敵對人類沿用 v5.8.2 玩家原血條色 `#cfcfc8`。
- 真實 `hp`／`maxHp`、傷害 commit、死亡結算、AI、武器與 Save schema 16 不變；扣血動畫不得建立第二份 gameplay HP owner，也不得延後真實 HP 更新。只有顯示寬度在 HP 下降時以 0.55 秒 ease-out 追上；初次渲染與補血直接同步。
- 每個 combat unit 的 mini HP bar 依自身 `maxHp` 在每 50 HP 邊界產生內部分隔線；只畫小於 maxHp 的內部線，不新增血量數值顯示或改變單位碰撞／選取區。
- canonical owner 為 `js/terrain/terrain-assets.js`；`js/core/game-runtime.js` fallback 必須維持相同行為。最終顏色／動畫／刻度樣式由 `css/zero-case-064.css` 管理，CSS 修改必須同步 `build/external-styles.json` SHA。
- 本版為 PATCH：Version 5.8.3 / Build 410。新增 `scripts/test-v5.8.3-combat-hp-bars.js` 並納入接手必要回歸；瀏覽器實際動畫觀感、手機觸控與實機畫面未實測時必須明確標示未測試。

## v5.8.0 外部 HTTP 資產／單一入口正式契約
- 使用者於 2026-10-06 明確取消內嵌單檔與 Android content:// 支援；本節優先於歷史 standalone／必須內嵌條款。正式入口只保留根目錄 index.html，以 Termux 或網站 HTTP(S) 開啟。
- 正式來源維持 js/；82 個模組依原順序同步載入，不使用 async／defer。71 份靜態樣式移至 css/，於原位置與順序引用；CSS URL 依所在目錄解析。
- 圖片、音訊、動畫保存為外部資產，保持原始位元組、顯示 key、幀數及音效事件。assets/extracted/ 只收錄本次 ZIP 中原本沒有相同外部檔案的內嵌媒體，不補入其他來源。
- build/standalone-modules.json 保留檔名及原載入／排除清單，buildMode 改為 external-http；scripts/build-standalone.js 保留接手命令名稱，改驗證 HTTP 入口、模組、CSS 順序、資產 SHA 與路徑，不再生成或保存第二份單檔版本。
- build/external-assets.json 記錄 182 份原始媒體的路徑、MIME、大小、SHA 與來源；build/external-styles.json 記錄 71 份靜態樣式順序與 SHA。更新素材或 CSS 必須同步清單。
- 舊測試僅同步儲存／載入方式及現行版本；傷害、AP、AI、狀態、存檔、幀數、媒體解碼、透明度與 bytes 斷言維持。scripts/test-utils/external-source.js 僅供靜態回歸讀取真實依賴，不是第二套 runtime，不取代 HTTP 實測。
- 存檔 schema 16、owner、API、事件、玩法、畫面及全部既有素材不變。不同網址／連接埠的 localStorage 不互通；以既有 .zcsave 匯出／匯入搬移。
- 瘦身只移除 runtime／HTML 的 Base64 與重複內嵌 payload；全部既有實體素材、歷史、文件與測試保留。上一版四份 current metadata 依既有規則原樣歸檔。

## v5.7.11 2038 近未來／EDEN 生物學／正式年表契約
- `WORLD_DESIGN.md` 的 v5.7.11 章節是 2038 近未來定位、EDEN 現實生物學基礎、腐植體／腐殖床生命循環與 ARC／EDEN 正式歷史骨架的 canonical source；後續關卡文件、報紙、病歷、警方／法院／ARC／政府／A.C.R.U. 紀錄必須服從該時間與資訊邊界。
- 世界內沿用現實公曆；`Day 0` 只作開發／敘事相對座標，定義為麥琪本篇開始／玩家正式操作日，不建立 ARC 曆、EDEN 曆或災變曆。2038 為本篇正式年代；精確月／日與季節仍未定。
- 2018～2026 一般歷史原則上與現實相容；2026 後除 EDEN 直接連鎖影響，只做現實可見方向的保守外推。AI 是逐步普及的研究／社會基礎設施，不是單一超級 AI；AI／自動化可縮短研究迭代，但不得被寫成取消臨床、安全或監管驗證。
- EDEN 原始定位為與特殊植物共同演化的植物內生共生微生物；植物再生是宿主能力與 EDEN 調節共同結果。停止機制是多重宿主—共生體負回饋網路，不得簡化成漏裝單一 STOP 分子。
- 腐植體是成熟感染在宿主失去正常個體功能後轉向維持／擴張感染性生物質的固著或半固著階段；多個腐植體與有機物可形成腐殖床。孵化者可作繁殖／散播型前驅。不得改寫成魔法植物化或疫情初期普遍空氣傳染。
- 正式歷史骨架：ARC 約 2018 成立；2021 接觸特殊植物；2022 確認 EDEN 共生因素；2023～2029 第一期研發；2030～2032 第一期臨床成功／ARC 崛起；2034 第二期；2035 A.C.R.U. 正式化；2037 Zero Case；2038 Day 0 爆發可見化。相對月份／日數依 `WORLD_DESIGN.md`。
- ARCADIA 城市名、Day 0 精確月／日／季節、Zero Case 第一條離體傳播事件、精確感染窗口、死亡／轉化比例、天然抗性與玩家感染倒數對接仍未定，不得自行寫死。
- 本版只補世界觀／年表文件與發布防呆；不改 gameplay、感染數值、敵人、武器、地圖、資產、Save schema 16、runtime owner 或 standalone 架構。

## v5.7.10 正式基準 heading 唯一性契約
- `CURRENT_HANDOFF.md` 的正式發布基準只能存在一個獨立成行的 `## 正式基準` heading；歷史敘述、inline code 或舊版說明中的相同字串不得被版本一致性檢查器視為正式基準。
- `scripts/check-version-consistency.js` 必須以 heading 行錨定並驗證唯一性；若缺少或出現多個正式基準 heading，發布閘門必須失敗。
- 本契約只強化發布 metadata／handoff 防呆，不改 gameplay、Save schema、runtime owner 或 standalone 架構。

## v5.7.9 背景世界觀正式定調契約
- `WORLD_DESIGN.md` 的「背景世界觀正式定調（v5.7.9）」是 ARC／ASCLEPIUS、EDEN、A.C.R.U.、感染機制、感染者表型與腐殖生態的正式世界觀來源；後續劇情、NPC、文件、敵人與區域敘事不得與其矛盾。
- 正式公司：ASCLEPIUS 品牌；法人英文名 `Asclepius Regenerative Corporation`；日常通用簡稱 `ARC`。EDEN 是植物共生體研究／後續病原譜系核心名稱。A.C.R.U. 正式全名 `Asclepius Containment & Response Unit`，中文「阿斯克勒庇俄斯封鎖暨應變部隊」；「滅菌部隊」是疫情失控後俗稱，不是成立目的。
- ARC 第一階段再生醫療必須是真實成功並救治大量患者；第二階段才轉向活體 EDEN 持續共生。災難核心是異種修復邏輯缺少人體停止訊號，加上人體內演化最終取得水平傳播能力；不得改寫成 ARC 故意製造傳染性怪物。
- 感染者是活體宿主，同一 EDEN 在不同宿主／環境壓力下形成不同表型；新增感染者必須有表型壓力來源。腐殖床是晚期環境繁殖／污染生態，不等同疫情初期普遍空氣傳染。
- ARCADIA 城市名、精確潛伏期／傳染窗口、死亡／轉化比例、天然抗性與玩家感染死亡倒數的世界觀對接仍未定；未經使用者明確定案不得自行寫死。
- 本版只建立世界觀文件契約，不修改 gameplay、敵人數值、感染數值、Save schema 16、runtime owner 或 standalone 模組架構。

## v5.7.8 傷勢狀態資產契約
- 腦震盪與軀幹重傷使用各自專用狀態圖示；正式 PNG 必須具真透明 alpha，禁止以黑底假透明。
- 狀態詳情與戰鬥狀態欄必須共用 `ZERO_CASE_STATUS_ASSETS` 對應 key；standalone/content:// runtime 必須有內嵌資產來源。
- 素材替換不得改變傷勢數值、持續時間、治療或 Save schema。

## v5.7.8 流血疊層／腦震盪回合契約
- 流血固定 5 回合，強度最高 5 層；每層每回合造成 8 HP 傷害。再次觸發流血時層數 +1（V 封頂）並將剩餘時間重設為 5 回合；V 層再次觸發只刷新時間。
- 狀態 UI 的疊層一律使用羅馬數字，回合／持續時間維持阿拉伯數字；共用 `stackRoman()` formatter 作為後續 stack 型 Buff／Debuff 顯示入口。
- 一般傷害不再獨立 15% 觸發流血；四部位重傷中只有軀幹重傷建立流血。既有明確特殊來源（如砲擊 Debuff）仍可直接觸發流血並使用同一疊層規則。
- 繃帶一次清除全部流血層數／回合，並同步解除軀幹重傷；流血自然倒數結束時亦清除其層數與軀幹重傷。
- 頭部重傷改為 3 回合腦震盪：玩家有效視野 -2、遠程命中率 -15%；再次頭部重傷只重設為 3 回合，不疊層，倒數為 0 自動解除。
- save schema 升為 16；舊存檔若正在流血以 I 層承接既有剩餘回合（上限 5），舊頭部重傷承接為 3 回合腦震盪。

## v5.7.6 四部位傷勢／裝備欄契約
- 玩家維持單一 HP；部位不建立獨立生命值。正式重傷部位為手部、腳部、軀幹、頭部，一次傷害事件最多建立一個主要部位重傷。
- 手部重傷不再禁止攻擊，改為一般武器／瞄準／裝填行動 AP 成本 +1；腳部重傷不再禁止移動，改為一般移動 AP 成本 +1。止痛藥生效期間暫時壓制上述 AP penalty。
- 軀幹重傷建立時至少加劇既有 bleeding；頭部重傷使玩家有效視野 -2、玩家遠程命中率 -15%，不得改變敵人感知。
- 身體裝備欄統一為 head／torso／hands／feet（頭部／軀幹／手部／腳部）；近戰與槍械武器欄維持。舊 chest／legs 存檔讀入時向後相容投影，不刪除舊資料。
- save schema 升為 15；本版只建立四部位裝備位置，不實作護甲耐久、吸收、防彈／近戰防護或穿透數值。

## v5.7.5 老獵人彈倉／資訊隱私／破甲真實傷害契約
- 老獵人 Model 70 使用正式 5 發容量；空槍時一次裝填至滿，之後每次射擊消耗 1 發，直到彈倉為 0 才再次裝填。玩家 Model 70 裝填規則不變。
- 敵人位於玩家目前視野外時，其裝填／武器操作不得直接寫入玩家戰鬥紀錄；後台 AI 與彈藥狀態照常執行。
- Model 70 `armorPiercing` 對老獵人射擊傳入 true-damage 傷害語意，跳過現有 guard／cover 減傷；本版不新增玩家護甲血量、耐久、減傷 owner 或 save 欄位。
- 玩家白色分離準心維持 1px 線寬、2px 中央點、中心 gap 與整體尺寸，只縮短四段線長。
- save schema 維持 14。

## v5.7.4 棋盤內狙擊線／細準心契約
- 敵方 AIMING 紅線必須以 `#grid` 為 containing block，僅存在於戰鬥棋盤座標空間並受 gridViewport 裁切；不得延伸到戰鬥紀錄、Survivor HUD 或操作區。
- 玩家白色分離十字準心維持 v5.7.3 整體尺寸與 2px 中心點，只將四段線寬由 2px 縮為 1px。
- AI、LOS、射程、傷害、武器與 save schema 14 不變。

## v5.7.4 玩家準心／敵方狙擊線契約
- 玩家槍械 targeting 使用白色中心點＋四段分離十字準心，中心點與四線不得重疊；敵方老獵人 AIMING 維持玩家紅色警示準鏡，並以 1px 細紅線連接老獵人與玩家。
- 紅線只代表目前有效 AIMING；LOS 中斷或超過 7 格時 render 必須立即移除。不得因此改變 AI 感知、Model 70 數值或 save schema 14。

## v5.7.1 瞄準回饋／老獵人裝填／玩家 HP 同步契約
- 玩家槍械瞄準敵人使用既有瞄準鏡幾何且為黑色；敵方老獵人瞄準玩家時，同幾何瞄準鏡顯示於玩家角色且為紅色。不得另建大型中央警告 overlay。
- 老獵人紅色瞄準鏡只代表目前有效 AIMING；LOS 中斷或離開 7 格有效範圍後必須在 render 時消失，下一次 AI 行動清除失效鎖定。
- Model 70 未準備好射擊時，老獵人在沒有更高優先中斷條件下先完成既有裝填流程，再建立新的狙擊瞄準。
- 玩家 HP canonical commit 後必須立即 render HUD／棋盤 mini HP，再播放既有受傷浮字／音效與後續 phase；不得建立第二 HP owner。
- save schema 14、傷害、射程與 Enemy Perception 數值不變。

## v5.7.0 Enemy Perception／Faction Intelligence 契約
- `js/enemies/enemy-registry.js` 的 profile.perception 是敵人視覺、聽覺、記憶與人類通訊距離的 canonical data source；玩家 Fog of War 不得再代理敵人視覺。
- 感染者只可由自身 LOS 視覺、最後聲源與一次性局部騷動取得資訊；騷動傳播的是原始聲源區域，不得取得或持續追蹤玩家即時座標。
- 人類只有親眼確認者可建立即時玩家位置；7 格內隊友只收到 last-known slot／round，失去 LOS 後戰術 AI 不得讀取即時 `S.playerSlot` 作追蹤目標。
- 老獵人視覺 8、確認／Model 70 射擊範圍 7；確認後必須先消耗一次敵方行動進入 AIMING 並顯示「遭到老獵人瞄準」UI，下一次行動重新驗證 LOS／距離，失效則取消狙擊。
- 感知、聲音、最後目擊、通訊與瞄準均為 combat transient state；save schema 維持 14，不新增持久欄位。

## v5.6.2 20×20 棋盤等尺寸渲染修正契約
- 修正 20×20 戰鬥棋盤在手機 viewport 中後續列被壓縮的回歸；Terrain renderer 與 combat-map-pan 必須依目前 map rows/cols 以 5×5 viewport 比例設定 grid 實體寬高，並以 inline `!important` 覆蓋歷史 300% responsive CSS。
- combat-map-pan 不得再硬編碼 300% 或 15×15 的 cell/camera 計算；單格視覺／觸控尺寸維持 v5.6.0 設計，不修改 20×20 地圖、AP、武器、AI、Noise 或 save schema 14。

## v5.6.0 可變尺寸戰鬥棋盤契約
- `js/terrain/terrain-assets.js` 維持戰鬥棋盤尺寸／座標／程序式生成 canonical owner；每張 combat map 以 `rows`／`cols` 描述尺寸，gridRC/gridSlot、渲染、Camera、Fog of War、Noise／Alarm 必須消費目前 map dimensions，不得另建固定 20×20 第二套座標系。
- 新程序式隨機戰鬥預設 20×20／400 格；既有 authored region 與 sterilization-base 保持 15×15 原座標與內容。底層允許非正方形 Width × Height，後續地圖只需提供 rows/cols。
- 手機戰鬥 viewport 維持 5×5；棋盤擴大時 grid canvas 依 rows/cols 比例放大，單格視覺與觸控尺寸不得為塞入整張地圖而縮小。
- 角色選擇頁快速測試入口直接啟動 20×20 mixed 新版隨機地圖；測試配裝與正式遊戲資料 owner 不變。
- save schema 維持 14；持久 region map 可保存 rows/cols，舊資料缺欄位時預設 15×15，不建立 migration。

## v5.5.0 戰鬥聲音／警報事件／迷霧鏡頭契約
- `js/combat/noise-system.js` 是戰鬥噪音、聽覺記憶與警報增援 canonical owner；一般噪音只改變既有敵人的聽覺資訊，只有明確 `alarmDoor` 特殊事件可建立外部感染者增援。
- 槍械噪音強度由 Weapon Registry 的 `combat.noise` 單一資料源提供；玩家移動／近戰由正式 action owner 發出 Noise Event，不建立第二套武器傷害、命中或音效 owner。
- 迷霧中的敵人不得再以 cinematic camera 揭露精確位置；不可見敵人只可依近期聽到的最後聲源調查，沒有新聲源時不得全知追蹤玩家。可見敵人維持既有 cinematic camera、AI、攻擊與演出。
- 隨機地圖可在既有牆體中建立 `alarmDoor` 風險捷徑；玩家強制開啟後牆體移除、警報觸發，增援只能從合法地圖邊界格分散進場，不得生成於牆／掩體／玩家／既有敵人／撤離點。
- 噪音／警報／聽覺記憶均為戰鬥 transient state；save schema 維持 14，舊存檔不需 migration。

## v5.4.18 戰鬥浮字 0.7 秒契約
- 玩家回血／受傷與敵人受傷浮字由 1200ms 統一縮短為 700ms；角色頭頂 anchor、字級、顏色、逐發命中節奏與動態血條不變。
- cinematic hit pause／共用 float settle 必須跟隨 700ms 浮字完成時間；pending death 仍只能在整段攻擊與最後浮字 settle 後正式提交。
- 霰彈聚合、傷害、命中、彈藥、AP、AI 與 save schema 14 不變。

## v5.4.17 整段攻擊死亡提交契約
- 敵人 HP 可在致死命中即時降到 0，但 canonical terrain renderer 必須保留 pending-death 圖標，直到整段攻擊、最後 1.2 秒浮字與 cinematic settle 完成。
- 死亡音效、擊殺計數、戰利品與倒下紀錄只能在 settle 後單一 commit；攻擊 cinematic 不得因第一發致死而提前正式死亡。
- 傷害、逐發節奏、霰彈聚合、AP、AI 與 save schema 14 不變。

## v5.4.17 敵人死亡視覺提交／動態血條契約
- 玩家每次有效命中仍立即結算 HP 並 render，因此敵人 mini HP 血條必須與逐發命中同步下降；致死命中時血條可立即到 0。
- 致死敵人的棋盤圖標不得在攻擊演出途中消失；以非存檔 transient pending-death visual 狀態保留，直到最後浮字與 cinematic settle 完成後才提交移除並進入後續 phase。
- 既有 1.2 秒浮字、逐發節奏、霰彈聚合、傷害／AP／AI 與 save schema 14 不變。

## v5.4.15 戰鬥浮字節奏契約
- 玩家回血／受傷與敵人受傷浮字統一 1200ms；既有角色頭頂 overlay anchor、字級、顏色、上飄淡出與 phase settle 機制不變。
- MP5／FAL 等明確多發連擊必須依各發 VFX 命中節奏逐發結算與顯示傷害浮字，不得在整串動畫結束後集中補顯示；霰彈 pellet 維持單次 volley 聚合總傷害浮字。
- 傷害、命中率、彈藥、AP、AI、武器資料與 save schema 14 不變。

## v5.4.14 戰鬥演出階段鎖定契約
- 玩家攻擊與敵人攻擊造成戰鬥浮字後，戰鬥 phase／下一單位行動／鏡頭切換必須等待該次既有浮字動畫完全結束；不得以固定較短 delay 提前切換。
- 使用既有 body-level `#combatFloatLayer` 與角色頭頂 anchor；玩家 1.8 秒、敵人 1.1 秒浮字、顏色、大小、傷害／回血、AP、AI 與 save schema 14 均不變。

## v5.4.13 玩家 HP 浮字角色頭頂契約
- 玩家回血與受傷浮字仍由 `js/core/game-runtime.js` 的共用 `#combatFloatLayer` 顯示，但 anchor 改為目前玩家 `.playerUnit` 立繪 top-center，與敵人頭頂浮字採同一幾何來源；不得再以 `#cHp` HUD 數字作定位基準。
- 綠色回血／紅色受傷、實際 HP 差額、1.8 秒玩家動畫、複數浮字、敵人傷害浮字、戰鬥數值與 save schema 14 全部不變。

## v5.4.12 戰鬥浮字 Overlay 契約
- 玩家 HP 正負浮字與敵人受傷浮字必須由 `js/core/game-runtime.js` 的共用獨立 viewport overlay 顯示，overlay 直接掛於 `document.body`，不得 append 到 `#cHp`、棋盤 cell 或 generic `.combatFx` 子節點而受父層 overflow／全螢幕容器樣式影響。
- 玩家浮字 anchor 固定使用 `#cHp.getBoundingClientRect()` 的 top-center；敵人傷害 anchor 使用目標 `.enemyUnit` 立繪的 top-center。HP／傷害數值 owner、動畫語意與 save schema 14 不變。

## v5.4.8 治療回饋／戰鬥角色姓名契約
- `js/core/game-runtime.js` 維持醫療實際使用與戰鬥 HUD 呈現 owner；補血成功事件必須記錄該次實際恢復 HP，不得以道具標稱值取代接近滿血時的實際差額。
- 補血成功後在戰鬥生命愛心上方顯示綠色 `+實際恢復量` 浮字並淡出；只屬呈現回饋，不新增 HP owner、醫療數值或持久狀態。
- 戰鬥 `SURVIVOR` 區塊原固定「調查員」改由 `S.role.name` 顯示實際角色姓名（例如麥琪）；角色資料 owner 與 save schema 14 不變。

## v5.4.7 急救敷料包替換契約
- canonical `med` ID、45 HP、每格 5 個、1×1、戰鬥使用消耗一回合與 save schema 14 全部不變；玩家可見名稱由「急救噴霧」改為「急救敷料包」。
- 正式圖示改用 `assets/items/first-aid-dressing.png`，必須為 RGBA 真透明 PNG；standalone 由正式 builder 內嵌相同 bytes。
- 舊 `assets/items/first-aid-spray.jpg` 僅保留既有檔案完整性，不再作為正式顯示資產。

## v5.4.6 纏鬥選擇視窗鎖定契約
- 纏鬥進入「位移／略過位移」選擇期間，點擊戰鬥選單 backdrop 或其他非選項區域不得關閉該 UI；必須明確選擇位移或略過位移後才能繼續。既有纏鬥棋盤位移、AP 延後結算、腳傷與無合法格自動略過規則不變。

## v5.4.5 纏鬥棋盤位移契約
- 有合法四方向相鄰格時，纏鬥命中後先選「位移／略過位移」；選位移後只可在棋盤點選相鄰合法格，完成前不可略過或改做其他行動。無合法格或腳傷自動略過，原攻擊 AP 在位移或略過後結算。趁勝追擊原操作與數值不變。

## v5.4.4 麥琪纏鬥與貼身連攜契約
- 初始天賦「纏鬥」：自己回合近戰有效命中，整套攻擊結算後可免費移動至上下左右相鄰合法格一次，每回合最多一次，位移或略過後才結算攻擊的行動值。腳傷不可移動。
- 破綻判讀：同回合同敵下一槍命中率 +10 百分點，不降低原本必中，每回合一次。致命節奏：任一擊殺回 10 體力，每回合一次。趁勝追擊：主動 10 體力、0 行動值、冷卻 2 個完整自己的回合，合法四方向位移。
- 交錯攻勢：自身為中心 5×5 扣自身共 24 格，含斜角與貼身格，近戰路徑及槍械射線／射程合法、裝備與彈藥就緒。先近戰、目標存活才射擊；近戰落空仍射擊，近戰擊殺仍支付成本但不耗彈。50 體力、通常 1 行動值，僅 Weapon Registry 強制瞄準槍 2 行動值並由技能完成瞄準；冷卻 3 個完整自己的回合。
- Skill Registry／Skill System 保存技能數值與狀態，正式 cinematic 負責攻擊，runtime／Player Action System 負責傷害、移動及 AP；每角色限一核心、普通技能可跨分支。沿用技能 ID，save schema 14 不變。

## v5.4.3 根目錄歷史歸檔規則
- 目前版 Build／Audit／SHA 清單與校驗檔留在根目錄；歷史檔固定保留原位元組與檔名，分置 `history/build/`、`history/audit/`、`history/report/`、`history/sha/`。正式入口、source、build 與 runtime owner 均不搬移。
- 新版發布時將上一版的四項目前版 metadata 歸入對應歷史資料夾，再建立當前 metadata；全部檔案均納入新 SHA 清單，禁止因歸檔而刪除或排除。
- 歷史 `.sha256` 的相對清單名稱在 `history/sha/` 驗證；舊版完整清單必須在對應舊版 ZIP 驗證。

# v5.4.1 完整開發工作模式（正式內建）
本專案正式名稱為《零號病例》，英文名稱 ZeroCase。使用者本次實際上傳的完整 ZIP 是正式開發唯一且最高優先級的專案基準；除非使用者明確要求回退，不得以聊天記憶、舊版、備份、暫存目錄、先前解壓目錄或自行重建內容取代。正式母檔身份至少由 ZIP 檔名、實際 ZIP SHA-256、位元組大小、Version、Build、RELEASE_IDENTITY.json、CURRENT_HANDOFF.md 與 BUILD_VERSION 交叉確認；同檔名但 SHA 不同視為不同檔案。Version／Build／父版不得靠聊天或檔名順序推測。使用者唯一必須保存的正式交付物是完整 ZIP；外部 delivery manifest 僅為可選稽核附件。

## 0. 工作類型與優先序
非開發請求只討論、分析或改寫，不修改專案、不升版、不發布。凡要求修改程式、資料、玩法、UI、素材、存檔、架構或建立新版母檔即為正式開發，必須走完整流程。衝突優先序：本次明確指令→母檔異常停止→唯一母檔／完整性→Version／Build／Release Identity／發布閘門→穩定與最小修改→owner／模組／資料流／事件流→存檔相容→功能專項→一般開發測試。未明確授權的例外不得自行假設。

## 1. 修改前必要程序
正式修改前必須：取得並識別 ZIP；計算 SHA-256／大小；記錄持久識別資訊；全新解壓；讀 DEVELOPMENT_RULES、CURRENT_HANDOFF、ARCHITECTURE、RELEASE_IDENTITY、最新版本紀錄、最新 audit、相關開發紀錄；確認 Version／Build／Parent、結構、正式來源、載入順序、依賴、owner、API、涉及函式／資料／事件／DOM／CSS／素材／測試；驗證所有版本來源、完整 SHA 清單與其 .sha256；執行 Release Identity、版本一致性及 CURRENT_HANDOFF 全部基準測試；建立修改前檔案與 SHA 快照；建立預期修改白名單。此階段唯讀，任何異常先停止，不得先修再宣稱 baseline 正常。

## 2. 修改前回報
動檔前回報 ZIP 名稱／SHA／大小／持久 ID、Version／Build、Release Identity、Parent Version／Build／ZIP／SHA、檔案總數、JS 數、standalone 模組數、SHA／版本／基準測試結果、既有修改白名單、新增檔案、範圍、可能影響、save 影響、owner／架構影響及未測試項目。任何正式來源或基準異常立即停止。

## 3. 唯一母檔
永遠遵守「本次上傳完整母檔＋本次指定修改＝新版完整母檔」。不得改用舊版、備份、其他聊天版本、/tmp、未驗證目錄或未完成工作目錄。中斷後只能由最後正式驗證完整 ZIP 或具完整身份與測試證據的正式檢查點恢復。

## 4. 正式版本身份與版本鏈
區分 Source Master、Parent Release、Released Version。一般情況本次母檔是新版直接父版，但必須以實際 ZIP／SHA／RELEASE_IDENTITY／Handoff／Build 交叉確認，禁止由版本號相鄰或聊天推算。

## 5. ZIP 自我識別與父版鏈
正式 ZIP 內至少保留 RELEASE_IDENTITY、BUILD_VERSION、CURRENT_HANDOFF、版本紀錄、最新 audit、manifest、完整 SHA 清單及清單 .sha256。新版 identity 寫入父版 ZIP SHA。當前 ZIP 自身 SHA 只能在封裝完成後外部計算並回報，下一版再作為 parent SHA 寫入，避免自我雜湊循環。

## 6. 禁止事項
未授權不得精簡、刪除／排除既有檔、清歷史／備份／紀錄、整案重構、換母檔、退版、以其他版本補檔、因未使用／重複／容量大而刪檔、停用功能掩錯、改未授權玩法／數值／素材風格、合併正常模組、把模組塞回 index、手改生成 standalone 造成分歧、降低／刪除／跳過測試、改正確測試迎合錯誤實作、未執行卻宣稱通過。

## 7. 新增內容
必要的新模組／測試／素材／版本紀錄／audit／建置 metadata 可以新增，但不得取代或刪除正常檔案，必須說明用途並納入 manifest、standalone、依賴、owner、SHA、版本一致性與最終 ZIP。

## 8. 最小必要修改
只改本次需求必需內容；無關正常功能不得順手重寫、重構、最佳化、整理、改名、搬移、合併、拆分、換資料格式／事件流／UI／素材／平衡。必要架構調整先列模組、舊／新 owner、API、資料流、事件流、影響與回歸。

## 9. 修改白名單
修改前列「預期修改既有檔案」「預期新增檔案」。未列既有檔禁止修改。修改後逐檔 SHA 比對；白名單外修改、非預期新增或任何既有檔刪除均停止發布調查。

## 10. 模組與同步
同功能在 module JS／standalone／CSS／HTML／registry／build list／owner list／tests 等正式同步來源必須一致。遵守既定正式 source 與生成流程。同一 API／事件／input／init／registry／screen／data owner 只能一個正式 owner，其他只能透過正式 provider／hook／register／merge／API 接入。

## 11. 資料流與事件流
修改前確認 state source／write、render entry、event owner、init／module order、save/load、戰鬥回合、移動、玩家／敵人尋路、射程、raycast、背包／裝備、醫療／負面狀態、standalone build。不得只修 UI 不查資料，也不得只修資料不查所有 consumer。

## 12. 穩定性優先
所有目前正常功能皆受保護，包括啟動、選角、探索、調查、遭遇、戰鬥、回合、按鈕、頁面、彈窗、背包、裝備、醫療、狀態、移動、尋路、射程、射線、高處、鏡頭、拖曳、道具操作、格位、槍械／彈藥、音效、VFX、save/load、舊存檔、standalone、Android content://。不得刪／停／藏／跳過正常功能掩錯。

## 13. 敵人規則
涉及敵人時確認正式資料源、名稱／陣營／HP／傷害／武器、spawn／位置／障礙與重疊、移動／尋路、近遠戰、raycast／高處、敵回合、動畫／音效／狀態、死亡／掉落／鏡頭／勝利／save 及既有敵人回歸。

## 14. 槍枝規則
涉及槍枝時確認正式資料源、名稱／類型／傷害／射程／命中、容量／備彈／裝填、背包／裝備／切換、玩家／敵人使用、raycast／高處、射擊／裝填聲、槍口／彈道／命中／殘留效果、戰鬥紀錄、save 與既有槍／近戰／彈藥回歸。不得只在戰鬥邏輯寫死。

## 15. 地圖生成
涉及地圖時確認尺寸／手機視野、地形來源、占格／通行／阻擋／高處、玩家／敵人 spawn、不重疊／不生障礙、逃離點與可達性、連通性、敵尋路、鏡頭／拖曳、靜態快取／動態更新、隨機壓測及既有地圖回歸。

## 16. 存檔相容
新增欄位／敵人／武器／道具／狀態／地圖／角色資料先判斷 save 影響。若影響，確認 schema、設計向後相容預設／migration，不得讓舊檔失效或因缺欄位刪資料；測新檔、上一版、缺欄位舊檔、損毀檔及讀檔後背包／裝備／醫療／狀態／戰鬥同步。不得假設 Object.assign 安全。

## 17. 測試可信度
測試結果只能「通過／失敗／未測試」。只有本次正式母檔＋本次環境＋本次實際執行且可追溯才能標通過。檔案存在、exit 0、先前通過、閱讀程式、build 成功或能啟動都不能替代功能測試。

## 18. 禁止靜默跳過
因缺套件／瀏覽器／Android／資料／平台／權限／環境而未真正執行者，即使 exit 0 也標未測試／SKIP，不得算通過；必要測試工具應使 skip 可辨識。

## 19. 回歸測試有效性
Bug 回歸原則上應證明修正前可重現／測試可抓到、修正後同測試通過且相關回歸通過。無法執行修正前驗證時必須說明。禁止永遠 PASS 的形式測試。

## 20. 既有測試保護
測試失敗優先修產品。不得降低／刪除斷言或測試。只有需求合法改變行為時可同步更新測試，且測試檔列白名單並說明舊行為、新需求與理由。

## 21. 三層驗證
A 靜態：語法、SHA、manifest、identity、Version／Build、owner、DOM、依賴、路徑、事件、registry、standalone sync。B 自動：Node、瀏覽器／模擬、回歸、build、save/load、地圖壓測。C 實機：Android content://、手機版面、觸控、長按、拖放、地圖拖曳、音效、動畫、完整流程。A/B 不得冒充 C。

## 22. 修改後檢查
確認檔案完整與數量、JS／standalone 數、零刪除、白名單差異、語法、依賴／路徑、DOM／事件／owner／init／registry、standalone、identity、Version／Build／Parent／時間、本次直接測試與必要回歸、save/load／舊檔、SHA、ZIP 解壓及 fresh extract 重測。

## 23. 實際操作測試
無真實瀏覽器／Android／觸控能力時，Android content://、手機版面、觸控、地圖拖曳、長按、拖放、實際音效／動畫／完整遊戲流程標未測試。使用者實機截圖、錄影、錯誤與操作結果是後續修正的重要依據。

## 24. Version 與 Build
Version 採 MAJOR.MINOR.PATCH。PATCH 用於 bug／小型調整；MINOR 用於完整新系統／大型功能階段並歸零 PATCH；MAJOR 用於重大架構世代並歸零後兩段。分類不明且影響正式身份時先問。Build 每次正式發布固定 +1 且永不因版本段重置；歷史版本不重編。ZIP 僅命名 ZeroCase_v版本號.zip。

## 25. RELEASE_IDENTITY.json
至少記 schema_version、project、version、build、released_at、timezone、release ZIP、parent version／build／ZIP／SHA／size。時間為含 +08:00 秒級 ISO 8601，timezone=Asia/Taipei。Identity 與其他正式來源衝突時停止，不得自行選邊。

## 26. 版本一致性自動驗證
永久發布閘門比對 identity schema/version/build/release ZIP/parent/time、版本紀錄、Handoff、BUILD_VERSION、runtime／standalone／module manifests、standalone、最新 audit、SHA 文件與 target ZIP。歷史舊版文字不等於 current 衝突。任何 current 正式來源不一致即停止。

## 27. SHA-256 與差異稽核
區分專案逐檔 SHA 與正式 ZIP SHA。修改前保存完整基準；修改後分類未變、預期修改、非預期修改、新增、刪除。非預期修改／刪除即停止。SHA 清單不包含自己的 hash，另有 .sha256。當前 ZIP SHA 封裝後外算、最終回報並供下一版 parent 使用。

## 28. 正式 ZIP 結構
ZIP 必須可解壓、根層正確、有 index.html、不得多包錯誤外層，並保留 identity、全部正式模組／素材、既有備份／歷史／紀錄／audit／tests／build tools／最新 SHA／Handoff，fresh extract 可重新驗證。

## 29. 完整交付
唯一必存正式交付物是完整專案 ZIP，不得用精簡包／diff／patch-only 取代。除非明確授權，備份、歷史、舊檔、原始素材、紀錄、audit、tests、build tools、SHA、文件全部保留。缺少可選外部 delivery manifest 不使 ZIP 無效。

## 30. 外部 delivery manifest
僅為可選稽核附件，不是正式母檔、不必保存／上傳、不是發布必要條件。若建立可記 project/version/build/ZIP/SHA/size/source/parent/time/stats/validation/persistent ID，但不得放入它所描述的 ZIP，也不得成為唯一身份來源。

## 31. 母檔異常
ZIP 不完整／不可解壓、SHA／Version／Build／identity／Handoff／manifest／audit／parent／來源／結構／基準／版本閘門異常時停止並回報；不得自行補檔、重建、換版、用備份、忽略 SHA 或改測試。單純沒有可選 delivery manifest 不算異常。

## 32. CURRENT_HANDOFF.md
每版更新最新 Version／Build、Parent Version／Build／ZIP／SHA、正式 ZIP、入口、本次修改／新增／刪除、owner／API、基準命令、identity／版本驗證、結果、限制、實機未測與下一階段。新對話以 Handoff 為正式接續入口之一，但實際上傳 ZIP 仍是最高專案基準。

## 33. 防中斷與持久化
不得依賴聊天記憶、暫存或 /tmp。使用者只需保存 ZeroCase_v版本號.zip。接手時記 ZIP 名／SHA／size／persistent ID、Version／Build／identity／parent、檔案／JS／standalone 數與基準結果。多個同名 ZIP 必須靠 SHA 與內部 identity 辨識。

## 34. 中斷復原補丁
復原紀錄／patch 只能套到 SHA 與原始紀錄完全一致的正式母檔；即使檔名、Version、Build 相同，只要 SHA 不同就必須重新分析。

## 35. 可驗證檢查點
每個可獨立階段優先完成 Version、Build、identity、Handoff、standalone、直接測試、回歸、專案 SHA、完整 ZIP、ZIP SHA、持久保存與保存後重驗。delivery manifest 非必要。資源不足時不開始大型修改；不能形成正式版本則標未完成、不可接續母檔。

## 36. 保存後重新驗證
正式 ZIP 保存後必須重新取得實際保存檔，比對保存前後 size／SHA、確認可解壓、根 index、identity、Version／Build、standalone 數、專案 SHA、identity／版本一致性及 Handoff 必要測試。SHA 不一致即保存失敗。

## 37. 中斷復原紀錄
若未完成，可記母檔名／SHA／size／Version／Build／identity、本次需求、分析、白名單、已改未驗證檔、精確 patch、已測／未測、錯誤／阻擋與下一步。復原紀錄不得當正式母檔。

## 38. 任務切分與使用量
大型且互不相關需求拆成可獨立驗證版本；每個子版都完成 Version／Build／identity／文件／standalone／SHA／ZIP／ZIP SHA／保存重驗。使用量不足時優先定位、小型低風險修正與正式檢查點，不開始大規模地圖／戰鬥／save／架構重構。

## 39. 最終回報
回報正式 Version／Build、基準 Version／Build、Source ZIP／SHA、Parent Version／Build、identity／發布時間、修改／新增／刪除、內容保留、檔案／JS／standalone 數、語法／owner／sync／回歸／save/load／舊檔／SHA／版本／fresh extract 結果、未測試項目及完整 ZIP。另強制回報 ZIP SHA／size／persistent ID／保存後重取與 SHA 一致性。無外部 delivery manifest 不影響成立。

## 40. 禁止虛假完成
只有修改、必要測試／回歸、identity、Version／Build、版本一致性、standalone、專案 SHA、完整 ZIP、ZIP SHA、解壓、保存後重取／SHA 一致及必要 fresh tests 全部完成，才能稱完成／正式版本／正式交付／驗證通過。delivery manifest 不在必要條件內。

## 41. 本次指定修改邊界
每次需求只授權其明確範圍；其餘正常玩法、數值、畫面、背包、醫療、狀態、戰鬥、移動、地圖、save/load、頁面流程不得改。每次正式修改仍必須同步 module／standalone、跑 baseline＋direct＋regression、更新 Handoff、Version、Build、identity、版本閘門、SHA、完整 ZIP、ZIP SHA 與保存後重驗。重大歧義先問。

## 42. 每次正式交付強制欄位
最後必列：正式 Version、Build、ZIP SHA-256、ZIP 實際位元組大小、正式發布時間、直接父版 Version／Build、是否已重新取得保存後 ZIP 並完成完整驗證。當前 ZIP SHA 不寫回自身；下一版將其作為 parent SHA。

## 43. 最高原則
穩定優先、最小修改、完整保留、單一母檔、明確 owner、可驗證接續、測試不可偽造、Version／Build 一致、版本鏈不可推測、正式 ZIP 可獨立接續、正式交付可重新驗證、不可自作主張。找不到正式來源不猜；版本鏈不明不推算；資料衝突不自行選；測不到不宣稱通過；未完成發布流程不宣稱正式交付；需求有歧義先問。

## v5.4.0 正式版本身分／發布鏈規則
- 每次正式開發先以本輪實際取得的完整 ZIP 建立 baseline identity；聊天記憶與自然語言歷史只能提供線索，不得取代實體 ZIP、SHA-256 與正式 identity。
- `RELEASE_IDENTITY.json` 必須記錄 schema、project、current version、遞增 build、Asia/Taipei 秒級 ISO 8601 發布時間、直接 parent version/build/ZIP/SHA-256/size，以及本版 ZIP 名稱。
- Version 採 x.y.z：一般 bug／小型數值、UI、素材調整升 PATCH；完整新系統／大型功能階段升 MINOR 並歸零 PATCH；重大架構世代升 MAJOR 並歸零後兩段。Build 每次正式發布固定 +1，歷史版本不得重編。
- 父版身分以實體 ZIP 與 RELEASE_IDENTITY 交叉驗證；若 handoff 等文字 metadata 衝突，應明確標記該 metadata 異常，不得反向用舊文字覆蓋已驗證母檔。
- 本版正式 ZIP 的 SHA-256 必須寫在 ZIP 外部 delivery manifest；不得寫回 ZIP 內 RELEASE_IDENTITY，避免自我雜湊循環。
- `scripts/check-version-consistency.js` 與 identity 專項測試屬永久接手／發布閘門。

## v5.3.371 Runtime Health 版本化依賴規則
- Runtime Health 對版本化子系統應驗證公開契約與可用 schema，不得把上一版 schema 常數硬編碼成載入成功條件；schema 升版必須有回歸測試防止 Android standalone 被誤判為模組缺失。

# 《零號病例》穩定更新守則

## v5.3.370 醫療資源與背包堆疊
- 急救噴霧／繃帶／止痛藥／抗生素／夾板的單格堆疊上限分別為 5／5／5／3／2；超量必須占用下一格，不得突破單格上限。
- 醫療包為 120/120、單次最多 60、1 HP 對 1 治療量、1 格、不可疊加；創傷急救包為 400/400、單次最多 100、1:1、橫向 2 格、不可疊加。兩者剩餘量逐件保存。
- 多堆疊與資源型醫療用品的格位仍由 `ZERO_CASE_INVENTORY_SLOTS` 唯一判定；存檔 migration 必須保留舊創傷急救包數量。透明醫療包 PNG 與 standalone embed 必須位元組一致。

## v5.3.369 調查拾取動畫回歸
- 成功拾取後不得重建調查卡片，避免重新播放進場動畫；初次開啟仍保留原動畫。領取狀態、背包容量、已拾取防重複與原本保存流程須維持；本版直接測試列入接手與發布閘門。


## v5.3.368 材料圖示
- 六種既有材料共用 Material Registry 數量 owner、Item Registry 顯示投影與 Item Assets V2 素材 owner；PNG 必須是真正 Alpha 透明，standalone 需內嵌相同位元組。不藉素材更新更動材料成本、取得規則或存檔。

## v5.3.367 快速測試配裝
- 開發快速測試須以現有 Weapon／Item Registry 為配裝清單基準；槍械要在 `ownedItems`，裝填與備彈須在既有獨立彈池，背包占格不超過 20。正常開局不可沿用快速測試配裝。


## v5.3.366 MP5 9 毫米彈頭動畫
- MP5 五發必須依實際耗彈量各有一顆獨立 9 毫米彈頭，從發射點到目標附近維持可辨識的小幅散射；槍口焰與終點火花只屬視覺，不修改命中／傷害。PNG 與 SVG 原稿和 standalone embed 不得脫節。


## v5.3.365 人物棋盤圖與槍械裝備圖
- 新槍械加入裝備圖片時應同步 Unified Item Visuals 與 Weapon Visual Assets；人物棋盤圖可與選角肖像分開，但兩條棋盤渲染及 standalone 需同步，透明 PNG 須保留真正 Alpha。


## v5.3.364 重傷規則
- 新增移動與攻擊入口時須在執行前透過 `ZERO_CASE_STATUS` 判斷；腳傷禁止移動、手傷禁止攻擊，止痛藥有效時依狀態 owner 豁免。


## v5.3.363 Model 70 拉栓後彈殼聲
- 玩家 Model 70 開槍音效順序為槍聲、原有拉栓聲、拉栓播畢後彈殼聲；正式 cinematic 與 fallback 均需呼叫同一 Local SFX owner。填彈及敵方老獵人不套用玩家彈殼音。
- WAV 原檔與內嵌 data URI 須保持相同位元組；完整媒體閘門與本版專項測試永久納入接手命令。

## v5.3.362 瞄準規則
- 玩家視野由戰鬥視野 owner 依正式 `aimedWeapon` 狀態計算：平時固定 5 格，瞄準後取現用槍械的玩家射程。
- 所有玩家槍械可花 1 行動值瞄準；只有 `requiresAim` 槍枝不得直接射擊。玩家瞄準命中率加 15 個百分點、最高 95%，射擊不立即清除；移動、換槍、回合結束、讀檔按既有流程清除。
- 玩家射擊命中判定須使用 Weapon Registry，敵方不得套用玩家瞄準加成；更動此規則時必須同步正式與 fallback 射擊及視野直接測試。

## 1. 唯一基準
- 永遠以目前最新、已實測正常的版本作唯一 source of truth。
- 不回退到更舊版本重新拼接功能。
- 每次修改前保留上一版完整正式 ZIP 與修改前 SHA-256 基準快照；不得以工作目錄內嵌的臨時副本取代正式回復點。

## 2. 修改前先列清單
先列出本次會修改的：
- function 名稱
- DOM ID / data-action
- module / controller
- CSS selector
- 圖片／音效資源

確認沒有重複 ID、重複 controller、重複事件綁定，再開始修改。

## 3. 事件系統
- 統一使用 `addEventListener`。
- 不新增 inline `onclick`。
- 同一個介面只能有一個主要 input owner。
- 不再用 pointerup、touchend、click 等多套 handler 搶同一個操作，除非有明確的防重複策略。

## 4. 介面模組化
- 初始、探索、戰鬥各自維持獨立 controller / input owner。
- Modal、戰鬥子頁面由統一 UI/Router 管理。
- 子頁面不得由其他模組直接用 `display:none` 或類似方式偷偷關閉。

## 5. 初始化
- 初始化集中在單一 init registry / entry point。
- 不再讓多個 script 各自掛獨立 `DOMContentLoaded` 初始化流程。

## 6. DOM / ID
- 新增元素前先確認 ID 是否已存在。
- `combatFx` 等單例元素只允許一個真正 DOM 實例。
- 動態建立元素要有明確 owner 與生命週期。

## 7. 資源與邏輯分離
- 圖片、音效等大型資源不要重複嵌入遊戲邏輯。
- 遊戲程式透過資源 registry / key 使用素材。
- 修改戰鬥邏輯時不要無必要重建圖片、音效資源。

## 8. 修改範圍
- 一次只修改明確的功能範圍。
- 不為了解決 A 而順手重寫 B、C、D。
- 發現架構問題時，優先做正確模組化重構，不繼續堆補丁。

## 9. 修改後檢查
除了 JS syntax check，至少檢查：
- function 是否存在
- ID 是否重複
- 事件是否重複綁定
- input owner 是否唯一
- script / asset 路徑是否存在
- 新功能是否正常
- 本次可能影響的舊功能是否逐項回歸測試

回報時明確列出「這次改動可能影響的舊功能」。

## 10. 交付
- 每次交付完整可測試 ZIP。
- 同時保留修改前備份。
- ZIP 必須可完整解壓。
- 手機測試時，說明應從哪個入口開啟。

## 目前穩定工作流
修改前 → 列 function/ID/module 清單 → 檢查衝突 → 小範圍修改 → syntax/runtime 靜態檢查 → 舊功能回歸 → 保留備份 → 完整 ZIP 交付。

## v5.3.201 背包 footprint 與隱性分類
- 多格道具的占格、同排連續空格及拖曳交換只由 `ZERO_CASE_INVENTORY_SLOTS` 判定，其他流程不得另寫容量算法。
- 裝備中的武器必須保留於 `ownedItems` 與背包格位；裝備畫面不得建立第二份武器庫存。
- 道具分類可供程式判斷可丟棄性與用途，但 UI 不得直接揭露「通關道具」或謎題用途；應由名稱、描述及情境提示提供線索。
- 貝瑞塔整匣與 870 逐發裝填必須透過武器 Registry 的 `reloadMode`，不得只依顯示名稱分叉。

## v5.3.202 武器背包顯示與探索渲染
- 武器是不可堆疊的單件道具；背包卡片不得顯示「1 把」「1 副」等數量文字，既有相同武器也不得當成堆疊接受。
- 背包第一次建立格位時，武器固定優先排列；兩格雷明頓 870 先占第一排，再排一格手槍與角色近戰武器。玩家拖曳後保留其自行整理結果。
- 探索地點、移動選項與調查選項必須先於可選背包計數節點渲染；背包模組暫時搬移節點時不得中斷探索頁面。


### v5.3.11 戰鬥生成更新
- 12×12／144格開放式自然戰場。
- 每場敵人5～10名，優先分散於不同方向並保持距離。
- 牆壁改為局部地形，不再以完整房間外框為預設。
- 掩體維持不可穿越但可從後方攻擊的戰術物件，不提供減傷。
- 逃離點隨機且保持合理距離，生成後再次驗證至少兩條實質分流路線。


### v5.3.73 Camera ownership
- 10×15 / 150 cells and 5×5 mobile viewport are canonical.
- `js/camera/camera-controller.js` is the sole combat camera owner.
- No other combat module may directly reposition the viewport during camera-controlled actions.
- The 5×5 center is the third visible row and third visible column.

### v5.3.77 近戰規則與回饋
- 近戰攻擊：以攻擊者為中心的 3×3 九宮格（8 個鄰接格），不沿用移動的四方向判定。
- 移動：仍固定上下左右一格。
- 喪屍爪擊：目標格三道斜向紅色爪痕；主角近戰：目標格雙斜斬擊。
- 音效：既有內嵌 SFX 保留，命中／受傷等增加 Web Audio fallback。

### v5.3.87 戰鬥特效素材工作流
- 攻擊特效優先使用「透明 PNG 動態素材」而不是單純 CSS 線條；素材以逐幀動畫方式播放，不得當成永久靜態圖片覆蓋畫面。
- 每個武器／敵人類型建立獨立 VFX registry key，程式只透過 key 取得幀序列，方便未來新增武器與敵人。
- 本機／手機環境若外部圖片路徑有載入風險，正式 runtime 可將小型 VFX PNG 以 data URI 嵌入 HTML；不得重複建立多份相同資源。
- 特效必須定位到正確的戰鬥格／攻擊路徑，並設定明確生命週期，自動移除；不可永久殘留。
- 近戰命中特效應控制在目標框內；槍械特效可依攻擊路徑移動，但不得無故放大或改動其他武器的 FX。
- 生成 VFX 素材時，遊戲素材本身不得包含說明文字、框線、標題或示意圖 UI；展示圖只能作為概念稿，不得直接當正式遊戲素材。
- 指虎／刀／手槍／霰彈槍等武器的特效可共用同一套「逐幀 PNG VFX」技術，但每種武器必須保留自己的視覺語言。
- 修改特效時需回歸測試：特效可見、透明背景正常、目標定位正確、播放完消失、音效對應正確，且不影響既有戰鬥邏輯。
- 霰彈槍 VFX 必須拆成「槍口火光／獨立彈丸曳光／目標命中／短暫殘煙」四層；不得把整張散彈展開圖當成單一飛行物貼圖移動。
- 霰彈槍每顆彈丸視覺上要有獨立起點、終點與飛行軌跡；散射只改變彈道，不改變既有傷害判定邏輯。
- 遠程攻擊的飛行 VFX 可以跨格移動，但命中爆炸／血霧等目標反饋必須限制在目標格框內，避免貼圖溢出或蓋住其他 UI。


### 遠程武器 VFX 統一標準（v5.3.94）
- 遠程武器必須採用「共享發射原點」：槍口火光固定在射手發射原點，不隨彈丸飛行。
- 彈丸／子彈必須從與槍口完全相同的原點出發，沿自身軌跡飛行；起始階段可與槍口火光重疊並被其遮住。
- 命中特效固定在目標位置；需要時以目標戰鬥格裁切，避免貼圖溢出。
- 禁止使用整張攻擊貼圖直接從射手飛到目標；應拆分為槍口、飛行物、命中、殘留等獨立 VFX 層。
- 透明 PNG VFX 優先嵌入 HTML，避免手機／本機路徑造成破圖；外部 PNG 可保留作為原始素材，但不得成為唯一 runtime 依賴。
- 同一武器的玩家與敵人攻擊應共用同一套 VFX 定位與播放函式，僅起點／終點不同。


### v5.3.96 戰鬥槍械事件文字
- 所有槍械攻擊的戰鬥事件紀錄統一採精簡格式：`武器名稱：命中，造成 X 傷害。` 或 `武器名稱：未命中。`。
- 不在槍械攻擊事件文字中描述槍聲、炸開、開火過程、彈頭數量、掩體提示或其他非必要敘述；詳細資訊若需要應由 UI／其他狀態系統呈現。
- 玩家與敵方槍械攻擊均遵守同一文字標準。
- 複數彈丸／多段傷害的槍械（例如霰彈槍）須額外顯示「命中 X 發」，再顯示總傷害；單發槍械只顯示命中與總傷害。
## 5.3.98 槍械戰鬥紀錄文字
- 所有槍械攻擊紀錄必須明確寫出「命中誰」。
- 單發槍械：顯示「槍名：命中 <目標>，造成 <傷害> 傷害」或「槍名：未命中 <目標>」。
- 複數彈丸槍械：除目標與總傷害外，必須顯示實際命中幾發，例如「雷明頓 870：命中 <目標>，命中 3 發，造成 54 傷害」。
- 目標名稱必須從實際戰鬥目標取得，不可寫死為玩家；為未來友軍／多目標系統保留擴充空間。


### v5.3.99+ 檔案 SHA-256 版本追蹤規則
- 每個正式版本都必須建立完整的 SHA-256 檔案清單，涵蓋該版本所有實際遊戲／原始碼／設定／文件檔案；不得只替主要 HTML 建立雜湊。
- 每次更新、新增、刪除或移動檔案前，必須先以「目前最新且正常運作版本」為基準檢查檔案清單與既有 SHA-256，確認基準版本有哪些檔案。
- 修改完成後，必須重新計算所有檔案 SHA-256，並與修改前基準逐檔比對，明確確認哪些檔案新增、刪除或內容發生變更。
- 若某檔案在本次需求中預期不應被修改，但 SHA-256 發生變化，必須先調查原因；未確認前不得視為正常變更。
- 正式交付 ZIP 前，必須再次驗證 ZIP 可完整解壓，並驗證 SHA-256 清單中的每一個實際檔案與其雜湊一致。
- SHA-256 清單本身作為版本管理索引，不作為遊戲 runtime 依賴；不得為了建立雜湊而修改遊戲邏輯。
- SHA-256 清單檔案不將自己列入自身清單，以避免自我雜湊的循環依賴；如需驗證清單本身，另提供該清單的 `.sha256` 校驗檔。
- 每次正式版本交付時，回報「預期修改檔案」「實際 SHA-256 變更檔案」「新增／刪除檔案」三類結果；若兩者不一致，必須說明原因。
- 不得因 ZIP 壓縮大小變化就推定檔案遺失；應以檔案清單、檔案大小與 SHA-256 差異進行確認。

### v5.3.100 雜湊稽核執行標準
- 本規則正式啟用於 v5.3.100 起；v5.3.99 為過渡版本。
- 每次交付前必須先建立「修改前基準快照」，再建立「修改後快照」；兩者均以 SHA-256 為內容識別。
- 稽核結果至少要包含：保持不變檔案、內容變更檔案、新增檔案、刪除檔案，以及本次預期修改檔案與實際變更檔案的交集／差異。
- 對於未預期的 SHA-256 變更，必須停止交付並檢查，不得以「遊戲仍可啟動」作為忽略依據。
- ZIP 大小改變只作為輔助資訊；是否少檔案、少素材或多檔案，必須以檔案清單與 SHA-256 稽核結果為準。


## v5.3.125 — 模組化後續開發硬性規則

- 新功能不得重新塞回 `index.html`；必須放入對應 `js/<system>/` 模組。
- 每次修改先建立白名單；白名單以外系統不得重構、覆蓋或順手修理。
- 刪除、移動、改名檔案前，必須全文驗證所有 script src/import/動態載入依賴；有引用即阻擋發布。
- 同一 global registry 只能有單一 owner；只准 `||= / Object.assign / register` 類合併，不准整包覆蓋。
- DOM-ready 初始化統一由 `ZERO_CASE_INIT_REGISTRY` 管理。
- 發布閘門必須同時包含：syntax、dependency、global registry、初始化、非預期差異、SHA-256、ZIP integrity、可行 runtime smoke test。
- 只要未修改系統出現非預期差異，版本直接 FAIL，不交付。
- 每一個模組化階段都必須先形成新的「已驗證基準」，再開始下一系統。


### v5.3.140 備份與開發紀錄政策（歷史規則；v5.3.352 起由下節取代）
- v5.3.140～v5.3.351 期間，正式交付 ZIP 曾要求保留完整的 `_BACKUP_*`、舊版本副本、歷史版本資料與開發紀錄；此為歷史政策紀錄，不再要求後續正式版永久攜帶一次性工作備份。
- 歷史版本紀錄、稽核報告、測試、BUILD_VERSION、SHA-256 清單與正式素材仍屬應保留內容，不因備份政策更新而清理。
- 每次更新仍以「目前最新、已驗證正常版本」作為唯一母檔；若使用者明確指定回退版本，才可依指定版本處理。
- 正式 ZIP 中的中文／檔名必須保持清楚可讀；不得產生無意義或編碼錯誤的亂碼檔名。

### v5.3.352 正式回復點與一次性 `_BACKUP_*` 退役政策
- 跨版本可接續的長期回復來源只認「已完成版本、SHA-256、基準測試與保存後驗證的完整正式 ZIP」或同等完整正式檢查點；工作目錄、`/tmp`、未封裝目錄與一次性 `_BACKUP_*` 不得取代正式母檔。
- 為單次修改建立的 `_BACKUP_*` 工作快照屬暫時防呆資料，不應永久複製進每一代正式 ZIP。其用途結束後，只有在使用者明確授權，且已確認沒有 runtime、build、standalone、owner、測試或發布流程相依時，才能於下一個正式版本退役。
- 退役任何 `_BACKUP_*` 前必須保留上一版完整正式 ZIP、建立修改前逐檔 SHA-256 快照、記錄刪除檔名與原因；退役後必須執行完整基準回歸、差異稽核、SHA-256、版本一致性、完整 ZIP 解壓與保存後重新驗證。
- 歷史文件與歷史 SHA-256 清單可繼續記錄已退役檔案，這些歷史引用不得被無差別改寫；目前正式 SHA 清單則不得再包含已退役的工作快照。
- 此政策只處理經確認的一次性工作備份，不授權清除正式歷史版本資料、舊 BUILD_VERSION、稽核報告、測試、原始素材或其他既有內容。

### v5.3.185 戰鬥棋盤尺寸
- 依本次指定需求，正式戰場更新為 15×15／225 格，取代 v5.3.73 的 10×15 尺寸規定。
- 手機視野仍為 5×5，鏡頭 owner 與既有操作規則不變。

### v5.3.187～v5.3.188 基地格與效能規則
- 所有基地資產只能占一格；牆以逐格排列組成區域，不得以圖片跨格切片模擬占地。
- 瞭望塔是可進駐高處；檢查哨是普通可通行格，禁止把「高處」標記掛在檢查哨。
- 牆與固定設施擋移動、擋射線；沙包擋移動但可射越。
- 高處只忽略地形遮擋，不增加射程、傷害或額外行動；任一射擊端位於瞭望塔時雙向適用。
- 15×15 靜態地形只能在地圖更換時重建；每次移動只更新單位與可操作標記的動態層。

### v5.3.189～v5.3.190 standalone 與事件 owner 規則
- `js/` 模組是正式來源，`index.html` 的 standalone 模組只能由 `scripts/build-standalone.js` 依清單產生。
- 每個 JS 必須明確列入 standalone 或明確排除並記錄理由；禁止手動複製局部模組造成漏檔。
- 角色選擇、探索、戰鬥、彈窗與狀態細節各有唯一事件 owner；不得在功能模組再綁第二套相同行為。
- `pointerup` 與後續合成 `click` 必須去重，一次操作只能觸發一次動作。
- 發布前固定執行 owner 檢查、standalone 同步檢查、基地／射程與狀態／醫療回歸測試。

### v5.3.191 共享狀態與渲染契約
- `js/core/game-runtime.js` 建立的 `S` 是唯一正式遊戲狀態，必須同步公開為 `window.S`；其他模組只能讀寫同一物件，不得建立副本。
- 鏡頭、地形射線、技能、狀態與背包模組讀取角色資料前，發布測試必須確認 `window.S === S`。
- 背包、裝備及狀態介面的正式渲染入口必須先由 runtime 公開，再由格位／圖示模組裝飾；遊戲內部不得繞過裝飾後入口。
- 使用、丟棄或取得道具後，必須同步資料、詳細資訊、數量及格位；數量歸零或重新增加都要回歸測試。
- 同一個背包刷新不得同時由醫療面板與背包格位各自重排一次。
- 舊存檔缺少負面狀態或醫療數量欄位時，必須補入預設值，不得判定整份存檔失效。

### v5.3.192 跨聊天模式接續與戰鬥 owner 規則
- 對話紀錄、聊天記憶與暫存工作目錄都不是母檔依據；唯一基準必須是最新正式完整 ZIP。
- 接手任何更新前，必須先讀取 `DEVELOPMENT_RULES.md`、`CURRENT_HANDOFF.md`、`ARCHITECTURE.md` 與最新版本稽核紀錄。
- ZIP 檔名、`BUILD_VERSION_*`、`CURRENT_HANDOFF.md`、模組 manifest 與 SHA-256 清單的版本必須一致；任一項不一致就停止修改並回報。
- 開始修改前固定驗證最新 SHA-256 清單，並執行交接檔列出的基準測試；不得以「上一個對話說測過」取代本機驗證。
- 工作中斷後，不得把未完成、未校驗的暫存目錄當成新版母檔；只能從最後一份正式完整 ZIP 重新接續，或使用有明確版本與測試結果的完整檢查點。
- 每次正式版本都必須更新 `CURRENT_HANDOFF.md`，記錄基準版本、實際修改、驗證命令、已知限制、下一步及完整 ZIP 名稱。
- 戰鬥公開入口 `renderCombat`、`startCombat`、`selectCombatTarget`、`playerMove`、`targetIsGunValid`、`combatHasLineOfSight`、`enemyTurn` 只允許 `js/combat/combat-controller.js` 指派；其他模組只能註冊 provider。
- provider 可保留在原功能模組以降低改動風險，但不得再直接覆寫上述 `window.*` 公開入口。

### v5.3.193 存檔 schema、遷移與備份規則
- `js/save/save-system.js` 是存檔格式、遷移、驗證、主存檔與自動備份的唯一 owner；其他模組不得直接寫入 `silent_ward_save`。
- 正式存檔必須包含 `saveSchemaVersion` 與 `saveMeta`；遊戲版本號不得被當成存檔 schema 版本。
- 無版本的既有存檔視為 schema 0，必須透過遷移入口讀取；不得直接判定整份舊存檔失效。
- 存檔寫入前必須先建立完整快照並驗證；寫入失敗不得消耗存檔墨帶或改變正式狀態。
- 覆寫有效主存檔前，必須將上一份有效主存檔保存至一代自動備份；損毀主存檔不得覆蓋既有有效備份。
- 讀檔優先使用主存檔；主存檔缺失、損毀或格式不相容時，允許回復上一份有效自動備份並明確記錄提示。
- 較新 schema 的存檔不得被較舊遊戲覆寫；必須停止寫入並回報版本不相容。
- 新增敵人、槍枝、道具、狀態或地圖持久資料時，必須評估是否增加 schema 版本與遷移步驟。

### v5.3.194 武器 Registry 規則
- `js/weapons/weapon-registry.js` 是槍械 ID、名稱、別名、彈藥、射程、傷害、彈頭數、命中率、裝填方式及裝備選項的唯一資料 owner。
- 新增槍械必須先註冊 Registry，再讓戰鬥、地形、背包、裝備與敵方 AI 透過 Registry 查詢；禁止在消費模組新增槍名正規表示式或重複數值條件。
- `window.ZERO_CASE_WEAPONS` 只作既有模組的唯讀相容 view，由 Registry 唯一指派；其他模組不得重建、覆寫或直接新增欄位。
- `remington-870-data.js` 只保留相容入口，不再擁有雷明頓資料。
- 僅調整顯示圖示、音效或 VFX 時，不得修改 Registry 的戰鬥數值；若明確調整平衡，須同步新增精確數值回歸測試。
- 新增武器若會保存新的彈藥池或武器專屬持久狀態，必須先評估存檔 schema 與遷移；只新增可由既有欄位表示的定義時不得無故增加 schema。

### v5.3.195 敵人 Registry 規則
- `js/enemies/enemy-registry.js` 是敵人 ID、名稱、陣營、生命、傷害、武器、生成池與特殊能力參數的唯一資料 owner。
- 新增敵人必須先註冊定義與戰鬥 profile，再讓地形生成、AI、狀態、掉落與畫面透過 Registry 查詢；禁止在消費模組新增敵人 ID 條件來寫死能力數值。
- `ZERO_CASE_ENEMIES` 只作唯讀相容 view；其他模組不得覆寫或直接新增欄位。
- `js/units/enemy-data.js` 只保留相容契約，不得重新建立第二份敵人資料表。
- 只新增可由既有戰鬥狀態表示的敵人時不得無故增加存檔 schema；若新增持久化的敵人專屬狀態，必須先設計遷移。
- 新增敵人必須回歸生成格合法性、移動、近戰／遠程、射程、射線、高處、特殊能力、死亡、掉落、勝利條件與既有 6 種敵人。

### v5.3.196 道具與戰利品 Registry 規則
- `js/items/item-registry.js` 是背包道具、醫療用品、戰利品顯示資料、狀態欄位對應、用途與效果的唯一資料 owner。
- 新增道具或戰利品時必須先註冊 Registry，再讓 runtime、背包、狀態醫療與圖示模組透過公開 API 查詢；禁止在消費模組重建名稱、欄位、效果或圖示表。
- `window.ZERO_CASE_ITEMS` 只作唯讀相容 view，由 Registry 唯一指派；其他模組不得覆寫或建立第二份定義。
- 背包格位、醫療處置、戰鬥結果與素材 Registry 維持各自 owner；道具 Registry 不直接綁事件或建立 DOM。
- 修改掉落機率時必須明確授權並鎖定亂數呼叫順序；只整理資料 owner 時不得改變機率、數量或額外消耗亂數。
- 新增持久道具欄位前必須評估存檔 schema、舊存檔預設值與遷移；能沿用既有欄位時不得無故增加 schema。
# v5.3.197 新增規則

- 行動值與體力只能透過 `ZERO_CASE_PLAYER_ACTIONS` 修改；新技能成功執行後必須由此 owner 消耗行動值與體力。
- 禁止重新加入 `fear`、`battery`、`maxBattery`、`cells` 或電池掉落／使用規則，除非另有正式需求與存檔遷移。
# v5.3.198 新增規則

- 戰鬥視野、探索記錄與高處揭露只能透過 `ZERO_CASE_VISIBILITY`；敵人、武器與地圖模組不得建立第二套迷霧狀態。
- 新槍械的正式射程會自動擴充玩家視野；不得在 UI 或敵人資料中另寫視野距離。
- 視野外敵人不得渲染或更新；高處攻擊只能揭露攻擊者所在單格，並在玩家回合結束時清除。

# v5.3.199 新增規則

- `js/core/runtime-health.js` 的 Registry 契約檢查必須與各 Registry 正式版本及定義筆數同步；移除正式資料後不得繼續以舊筆數造成載入誤判。
- 發布前必須共同載入道具 Registry 與 runtime health 執行整合測試，不能只分別驗證兩個模組。

# v5.3.200 新增規則

- 戰利品拾取後必須依目前陣列重建可操作索引；不得保留已因 `splice` 位移的舊按鈕索引。
- 背包容量只能由 `ZERO_CASE_INVENTORY_SLOTS` 判定；既有堆疊、不占格彈藥池與獨立醫療處置不得被誤判為需要新格位。
- 戰利品結算期間開啟的背包僅供查看，關閉後必須返回同一份尚未結束的戰利品結算。

### v5.3.203 技能系統
- 技能定義只由 `ZERO_CASE_SKILL_REGISTRY` 提供；不得在戰鬥 controller 或 UI 再建立第二份技能數值表。
- 技能狀態與冷卻只由 `ZERO_CASE_SKILLS` 管理；技能效果透過既有戰鬥 owner/provider/hook 接入。
- 技能不設熟練度或重複升級；後續強化必須使用獨立節點。
- 本版為平衡測試期，角色固定 Lv.20／19 點；未經使用者確認不得自行改回正式升級曲線。

### v5.3.204 天賦視窗
- 天賦視窗 `.exploreModal` 必須維持頁面層級固定覆蓋層，不得掛在 `#investigationPanel` 後形成後代選擇器。
- `openTalents/closeTalents` owner 維持 `js/exploration/exploration-controller.js`；不得新增第二套天賦按鈕事件 owner。

### v5.3.205 視野與槍械平衡
- 戰鬥基礎視野距離固定為 5 格；仍由 `ZERO_CASE_VISIBILITY` 單一 owner 判定 LOS、高地與迷霧。
- 貝瑞塔 92F 正式射程為 5 格，基礎傷害為 30～40；敵方手槍傷害同步 30～40。
- 雷明頓 870 正式射程為 4 格；敵我射程一律消費 Weapon Registry，不得另寫敵方射程常數。
- 本版不改霰彈槍傷害、命中率、彈頭數、裝填或其他敵人數值。

### v5.3.206 感染者外觀與基準數值
- 普通 `infected` 敵人維持單一敵人 ID，不因男女外觀拆成不同戰鬥類型或生成權重。
- 男女感染者圖片由 Enemy Registry 的同一外觀集合管理；建立實例時只抽外觀，不改戰鬥數值。
- 普通感染者基準：HP 100、近戰傷害 20～30、無特殊命中效果；若未來新增特殊效果必須另行明確調整，不得由舊流血／感染邏輯隱性回流。

### v5.3.218 人類協同／埋伏 AI
- 人類 AI 的智慧來自當下可觀察的玩家位置、地形／LOS、武器與存活隊友；不得使用玩家未來行動或建立全知預測。
- 持槍人類已有有效射程與 LOS 時不得只為追求偏好距離而主動貼近；優勢位置搜尋只能由 canonical enemy AI owner 執行。
- 近戰人類的伏擊／等待只在有持槍人類隊友時啟用；不得套用至感染體或形成第二套移動／回合 owner。
- 不以低血量無限後退作為人類難度來源；後續撤離若實作，必須有明確出口／條件並避免追逐循環。


### v5.3.219 人類交叉火力／側翼 AI
- 多槍手協同必須保留至少一名現有射線槍手作壓制錨點；不得讓全隊為側翼同時放棄可用射擊。
- 側翼換位必須要求明顯位置收益，否則直接射擊；不得恢復單純低血量後退。
- 感染體不得消費 human tactics。

### v5.3.220 人類小隊共同戰術 AI
- 人類協同計畫只能由 canonical enemy AI owner `js/combat/cinematic-camera.js` 在敵方回合開始時建立；不得新增第二套 enemy turn/controller。
- Squad Plan 為短期 runtime 決策資料，每敵方回合重建，不加入存檔 schema。
- 有合法射擊的 anchor / support 槍手預設必須攻擊；戰術換位不得普遍取代攻擊。只有被小隊指定的 flanker 且存在顯著高價值射角時，才可犧牲當回合射擊。
- v5.3.218 近戰轉角伏擊保留；感染體不消費 human Squad Plan。

### v5.3.221 版本一致性自動發布閘門
- 版本一致性不得只靠人工閱讀或 SHA 完整性；正式發布前必須執行 `node scripts/check-version-consistency.js --release`。
- 閘門至少比對最新 BUILD_VERSION、CURRENT_HANDOFF 正式基準、runtime owners、standalone manifest、module manifest、Enemy Registry、同版 UPDATE_AUDIT 與同版 SHA 清單／校驗檔；任一不一致必須失敗並停止發布。
- SHA-256 僅證明內容與清單一致，不代表文件內版本語意一致；不得以 SHA 通過取代版本一致性閘門。
- 發現衝突不得自動覆寫或自行選擇版本來源；必須依母檔異常規則處理。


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


## v5.3.226 Model 10 音效／射程提示契約
- 快槍手 Model 10 不得回退共用貝瑞塔 92F 射擊或換彈音效；其專用音效只透過既有 `playLocalSfx` owner 註冊／播放。
- 槍械目標選擇提示必須以實際武器射程描述，不得再以「九宮格」誤導遠程武器；實際合法目標仍由既有射程／LOS owner 判定。


## v5.3.227 遭遇資訊揭露契約
- 遭遇預覽只提供敵人正式名稱、類型與背景故事，不顯示 HP、血條、警戒狀態、武器或戰鬥機制提示。
- 背景故事必須由 Enemy Registry 的 `encounterLore` 提供；不得在 UI 另建敵人名稱／故事對照表。
- 遭遇背景文字不得改寫或取代戰鬥 profile；敵人數值與能力仍由既有 Registry/profile owner 管理。


## v5.3.228 遭遇卡精簡契約
- 遭遇預覽只顯示敵人正式名稱與 Enemy Registry `encounterLore`；不顯示感染者／人類陣營類型。
- 收割者遭遇背景固定為「倖存者替它取了這個名字。至於原因，很少有人活著說出口。」；不得藉此揭露其戰鬥機制。
- HP、血條、警戒、武器與戰鬥機制仍不得在遭遇預覽顯示。


## v5.3.229 持久化主題地圖契約
- 大型調查地點由 Region System 管理，不得把子地圖持久狀態分散寫入 terrain 或 combat owner。
- 旅館前期教學敵人種類與數量固定；喪屍重新進入時可重生，但入口 3 格內禁止生成。
- 已拾取物資不得由區域重返自動補回；一般戰鬥掉落離開地圖即消失，關鍵通關道具須另以持久旗標／正式道具資料保存。
- 非喪屍是否刷新必須由各地圖規則決定，不得全域寫死。


## v5.3.230 戰棋互動契約
- `playerInteract` 為戰棋「互動／調查」公開入口；區域連接由 `ZERO_CASE_REGIONS.useConnector` 執行。
- Region connector 不得再於移動事件中自動切圖，也不得占用 legacy `combatMap.escape`。
- 地圖切換本身不額外消耗 AP；抵達互動位置的移動仍必須走既有 `completePlayerAction`／敵方回合流程。
- `playerRetreat` 暫保留為相容別名，不得重新成為戰鬥 UI owner。


## v5.3.231 持續探索契約
- 一般持續探索區域不得因敵人全滅自動離開戰棋頁。
- 地圖連接點必須是單格互動目標並受迷霧控制；樓梯使用短標籤「上樓／下樓」。
- 一般敵人掉落物留在死亡位置，九宮格內由互動／調查拾取；跨小地圖後消失，關鍵物品另由持久化規則處理。


## v5.3.232 世界探索規則
- 世界探索主題必須透過 `ZERO_CASE_REGIONS` registry 註冊；不得在 UI 另建第二份主題清單。
- 未解鎖主題在世界地圖不得顯示名稱、鎖頭、問號或可推知內容的提示。
- 世界地圖固定 10×10／100 格，手機可視窗 5×5；新增主題不得破壞既有主題座標與解鎖狀態。

## v5.3.233 世界地圖與事件頁分工
- 世界探索地圖背景使用獨立資產，不得把主題圖示烘焙進底圖；主題節點由 registry／DOM 疊加。
- 世界探索地圖固定 10×10，手機可視區至少完整 5×5；縮放不得讓第五列或第五行被容器裁掉。
- 世界地圖只負責主題選擇，不得清空、取代或停用既有事件／調查頁；事件頁保留劇情、遭遇、NPC 與互動事件用途。

## v5.3.234 世界探索實機版面規則
- 世界探索棋盤在手機實機必須一次完整顯示至少 5×5 格；不得只以 CSS 宣告存在就視為通過，父層 `max-height`／`overflow` 也必須納入回歸檢查。
- Android `content://` standalone 所需的世界底圖不得依賴瀏覽器可能拒絕的相對檔案載入；正式 standalone 必須具有自足的底圖來源，同時保留原始素材檔。
- 事件／調查頁不可因世界地圖版面修正而刪除、隱藏或改變 owner。

## v5.3.240 世界探索版面隔離規則
- 世界探索手機縮放只能作用於 `.worldMapViewport`、`.worldMapGrid` 與其直接探索容器；不得以世界探索需求固定整個 `.app`、`body.normalMode` 或戰鬥 HUD 的 viewport／高度。
- 角色選擇、一般頁與戰鬥頁的顯示生命週期不得由探索地圖 CSS 改寫；跨頁版面修正必須另有直接回歸測試。


## v5.3.242 手機探索 viewport 契約
- 手機一般探索頁的全頁尺寸／高度分配只由 `js/ui/exploration-viewport-controller.js` 管理；不得再以 `body.normalMode` 全域固定 `.app` 或把探索版面規則套到角色選擇／戰鬥頁。
- viewport controller 只能在「已選角色＋一般 app 可見＋角色選擇不可見＋戰鬥不可見」時啟用；離開一般頁必須撤銷。
- 世界探索完整棋盤維持 10×10／100 格、手機可視區維持 5×5；自適應必須同時受可用寬度與高度限制，不得再以單一固定 `vw` 解決裁切。
- 頂部品牌列與底部六鍵必須完整留在可視範圍；事件紀錄如高度不足只能在自身容器捲動，不得讓整頁捲動。
- 一般探索模式禁止以 `scrollIntoView()` 推動整份文件；地圖拖曳只作用於 `.worldMapViewport`。
- standalone 產生器不得保留相鄰 script 間的 literal `\n`，避免 Android `content://` 頁面顯示多餘文字。


## v5.3.266 發布版本一致性補充
- `CURRENT_HANDOFF.md` 的「接手前必做」SHA-256 指令屬正式版本來源之一，必須由 `scripts/check-version-consistency.js --release` 自動驗證。
- 該區段不得殘留其他版本的 `SHA256SUMS_v*.txt.sha256`；發現不一致必須停止發布，不得人工忽略。

## v5.3.268 製作／安全屋 owner 規則
- 材料 ID、名稱與材料數量一律經 `ZERO_CASE_MATERIAL_REGISTRY`；地圖掉落與 UI 不得自建材料表。
- 配方定義與解鎖一律經 `ZERO_CASE_RECIPE_REGISTRY`；在正式數值定案前不得把 `batch:null` 解讀為可執行配方。
- 安全屋進度一律經 `ZERO_CASE_SAFEHOUSE_STATE`；`city_power_restored` 仍只由 `ZERO_CASE_WORLD_STATE` 擁有。
- 新增製作、拆解、儲物箱或安全屋 UI 前，必須先新增對應正式 owner／測試，不得讓 UI 成為資料 owner。

### v5.3.270 探索材料來源規則
- 探索材料來源與區域資源特色由 `ZERO_CASE_MATERIAL_SOURCES` 單一擁有；地圖 connector 只能引用穩定 source ID，不得自行增減材料。
- 一次性調查材料必須沿用持久 `investigated` 狀態防止重複領取；材料實際數量仍只能由 Material Registry 修改。
- 未實作區域可以先登記資源 identity，但不得因此產生虛構掉落或隨機獎勵。

## v5.3.271 城市探索區域規則
- 世界地圖主題只有在 `WORLD_THEMES[*].implemented=true` 且 `THEMES` 有正式定義時才能進入；不得用 UI 假入口代替 Region System 實作。
- 城市區域節點持久化、調查一次性狀態與跨節點切換必須沿用 Region System，不另建第二套探索狀態。
- 區域材料調查點只能引用 `materialSource` ID；材料種類與固定產量不得寫死在地圖互動 handler。

### v5.3.274 邊界出口可達性／移動提示
- authored map 的邊界 connector 不只要清除 connector 所在格的牆，還必須保證至少一個向內相鄰格可由地圖內部抵達；不得建立「看得到出口但走不到」的死 connector。
- 移動目標提示只顯示「移動」文字，不再顯示「＋」；不得為此改變目標格位置、按鈕 hit area 或四方向移動規則。


## v5.3.274 街道追擊與安全屋解鎖契約
- 安全屋首次解鎖只能由旅館外街道的舊倉庫逃離點觸發；離開旅館本身只解鎖街區並開始追擊。
- 初次追擊戰固定 10 隻感染者（背後 7、前方 3），不以隨機敵人數取代。
- 安全屋儲物箱容量固定 40 格；格位狀態由 ZERO_CASE_STORAGE 擁有，一般背包仍由 ZERO_CASE_INVENTORY_SLOTS 擁有。

### v5.3.274 安全屋儲物／街道逃離 UI
- 街道開場 narrative 未關閉前不得啟動戰鬥地圖 opening camera；玩家按「逃離」後才可建立街道戰鬥並播放撤離點鏡頭。
- 地圖格短標籤與互動目的地資訊分離：安全屋逃離格顯示「逃離」，可互動提示顯示「逃離：舊倉庫」。
- 安全屋儲物仍由 `ZERO_CASE_STORAGE` 單一 owner 管理；背包容量判定沿用 `ZERO_CASE_INVENTORY_SLOTS`，物品數量沿用 Item Registry。
- 40 格儲物箱可接受所有 Item Registry 背包物品；UI 以 20 格背包＋40 格儲物箱雙區拖曳操作，不另建第二套物品資料。


### v5.3.275 逃離／隱藏地點／備忘錄規則
- 一般非調查 connector 的地圖標籤固定為「逃離」；實際目的行動只在玩家抵達 connector 後揭露。
- hidden connector 在未發現前不得透過迷霧、靜態地形圖示、標籤或 aria 文案洩漏；發現後地圖只顯示「？？？」。
- 玩家實際發現的受阻／隱藏地點由 `ZERO_CASE_MEMO` 持久記錄；未知解法不得提前寫入備忘錄，解決後紀錄保留並標示已解決。
- 敵情提示只能依已存在敵方 faction 給模糊聲音線索，不顯示數量、精確位置或攻略建議。
- 安全屋背包可使用專用橫向呈現，但不得改變一般背包 owner、20 格容量或格位規則。

### v5.3.276 隱藏地點／備忘錄與拖曳規則
- 隱藏 connector「被視野發現」只建立地圖發現狀態，不得直接建立備忘錄；必須由玩家實際執行調查後才寫入備忘錄。
- 調查提示應描述現象並間接對應開啟條件，不直接顯示程式旗標、需求 ID 或完整解法。
- 情報牆與備忘錄不得建立兩套持久資料 owner；安全屋統一由 `ZERO_CASE_MEMO` 承接。
- 多格物品拖曳交換必須維持 footprint 空間守恆；交換不得覆蓋、遺失或複製物品。


### v5.3.277 安全屋設施與格位呈現規則
- 安全屋同一功能只保留一個主要入口；城市地圖由地圖桌進入，備忘錄由備忘錄功能卡進入，不在頁尾重複建立入口或內容。
- 多格物品的續格可存在資料結構，但安全屋格狀 UI 不得另外渲染可見續格 DOM；主物件必須依 footprint 跨格，所有圖片、fallback 文字與角標限制在 footprint 內。


### v5.3.278 多格拖曳命中規則
- 多格物品每個可見占用格都必須可作為交換命中點；不得只讓 footprint 錨點格接受交換。
- 安全屋背包與儲物箱若使用相同格位尺度，必須共用同一 grid 幾何，避免另建橫向尺寸算法。
- 拖曳邊緣自動捲動只能改變捲動速度，不得改變物品 owner、容量或交換資料規則。


### v5.3.279 多格物品落點錨定規則
- 多格物品的 drop target 必須先依「被拖曳物 footprint + 實際觸碰格」正規化成合法起點，再進入既有交換交易。
- 不得把右半格直接當成橫向兩格物品的起點，否則會被跨列檢查錯誤拒絕。
- 空格移動與占用格交換必須共用同一套正規化，不得只修其中一條路徑。


### v5.3.280 交接版本來源完整性規則
- 版本一致性工具必須獨立解析 `CURRENT_HANDOFF.md` 的「完整性驗證」欄位，不得以文件其他位置出現目前版本字樣取代欄位驗證。
- 「完整性驗證」與「接手前必做」中的 SHA-256 命令只可引用目前正式版本；任一舊版引用都必須使正式發布閘門失敗。
- 歷史版本紀錄中的舊版號仍屬合法歷史資料，不得以全文件無差別取代方式破壞。

### v5.3.281 城市地圖格位與 standalone 素材同步規則
- 世界地圖地點 ID、名稱與格位只能由 `ZERO_CASE_REGIONS` 提供；renderer、CSS 與測試不得另建第二份座標表。
- 地面互動格必須對準對應設施、入口或聯外道路；港口、淨水廠與火力發電廠不得落在水面。
- 未知地點不得建立可見名稱、ARIA 名稱或 action；已知未解鎖只能顯示不可點標記；已解鎖才可建立正式 delegated action。
- 地下研究所不得用普通地面格代替正式 connector；安全屋 landmark 不得成為第二個旅行區域 owner。
- 正式世界地圖 PNG 與 marker CSS 必須由 `scripts/build-standalone.js` 同步進 `index.html`；Android `content://` standalone 與來源資產必須通過位元組／內容同步檢查。

### v5.3.282 安全屋物資管理規則

- 儲物箱內容只可在安全屋面板實際開啟時查看與操作；隱藏 UI 之外，存入、取出與整理入口也必須驗證安全屋狀態。
- 背包與儲物箱的已用／剩餘格數必須分別讀取 `ZERO_CASE_INVENTORY_SLOTS` 與 `ZERO_CASE_STORAGE`，UI 不得另算容量。
- 自動整理固定依武器、彈藥、醫療、其他排列；只改格位順序，不得改物品數量、footprint、裝備或存檔資料。
- 醫療處置用品不得在安全屋偽裝成占用 20 格的物品；應明確標示不占背包格，存入儲物箱後才依儲物格規則占格。
- 世界地圖不得以固定教學文案提前說明未知地點、淡色鎖定或解鎖顯示規則；玩家從探索流程自行發現。


### v5.3.283 安全屋物資顯示規則
- 安全屋背包維持 5×4、儲物箱維持 40 格；格位列高固定 78px，多格 footprint 只能橫向跨欄。
- 安全屋物品圖示、名稱與數量須沿用正式背包 DOM 語意與濾鏡，不得另用裸 `<img>` 簡化渲染。
- 快速轉移控制不得遮住主要圖示、名稱或數量；隨身醫療須使用深色物品列與正式圖示來源。
- 本規則只約束顯示層，不得改動容量、數量、拖曳、整理、醫療效果或存檔格式。

### v5.3.284 開發快速測試規則
- 快速測試只能建立隔離的執行期測試狀態，不得改寫正式遊戲規則或自動覆蓋正式存檔。
- 每個測試入口仍須呼叫既有正式 owner/API，不得建立第二套功能實作。



### v5.3.285 安全屋窄格與詳情規則
- 五欄安全屋格位禁止以 CSS ellipsis 取代可辨識資訊；窄格可使用 presentation-only 短名稱，但不得修改 Item Registry 正式名稱。
- 點擊物品的詳細資料與存取操作使用 modal；不得再把詳情固定追加在物資清單底部。
- modal 只負責顯示與派送既有 storage action，不得改背包／儲物箱容量、footprint、數量或 save schema。

## v5.3.287 安全屋行動版顯示規則
不得再把物品名稱塞回安全屋五欄窄格位；格位只顯示圖示、數量與既有快速轉移控制，完整名稱使用詳情彈窗。更新安全屋 controller 正式版本時，必須同步 runtime-health 的安全屋流程 owner 版本判定，避免 standalone／Android `content://` 誤報缺少模組。

## v5.3.288 冠軍指虎資產規則
- 冠軍指虎正式資產固定由 `ZERO_CASE_ITEM_ASSETS.knuckle` 對應 `assets/items/champion-knuckles.jpg`；不得在個別 UI 另塞重複圖源。
- 更換此資產不得改動 `championKnuckles` 的 footprint、所有權、裝備名稱、戰鬥數值或 save schema。


## v5.3.289 standalone 物品資產規則
- 冠軍指虎等需支援 Android `content://` 單檔入口的新增資產，正式 build 必須驗證 `index.html` 已內嵌且不再依賴對應外部相對路徑。
- 模組版外部資產與 standalone data URI 必須由同一正式檔案產生，禁止手工維護兩份不同圖片。


## v5.3.291 雷明頓 870 資產規則
- `ZERO_CASE_ASSETS.remington870.weaponImage` 的正式來源為 `assets/weapons/remington-870.jpg`；standalone 必須由同一檔案自動內嵌，不得手工維護第二份圖片。
- 更換視覺資產不得改動武器 Registry、彈藥、footprint、戰鬥數值或存檔格式。

## v5.3.291 資產導入補充
- 使用者提供的新槍械圖片若要支援 Android `content://` 單檔測試，正式外部資產與 standalone data URI 必須由同一檔案 bytes 產生並有回歸測試。
- 副檔名必須符合實際檔案格式；不得只依上傳檔名判定 PNG/JPEG。


## v5.3.292 槍械資產 owner 規則
- 已有 gameplay weapon 的新視覺資產必須由 weapon visual owner 統一供應，禁止 legacy item asset 覆寫。
- legacy asset 模組只能 fallback 補缺，不得覆蓋 canonical asset。
- 若要求透明背景，正式來源必須是具 alpha channel 的 PNG/WebP；JPEG 不得宣稱為透明資產。


### v5.3.293 彈藥資產規則
- 彈藥圖片必須由 `ZERO_CASE_AMMO_VISUAL_ASSETS` 統一擁有路徑；既有 item/weapon 顯示只能引用 canonical key 或由同一正式 bytes 建置的 standalone data URI。
- 上傳副檔名與實際格式不一致時，以檔案 bytes 為準決定正式副檔名；不得宣稱 JPEG/RGB 具有透明 alpha。

## v5.3.294 彈藥視覺資產規則
- 正式彈藥圖片只允許由 `ZERO_CASE_AMMO_VISUAL_ASSETS` 擁有；不得在 inventory/UI/weapon renderer 再內嵌舊 SVG/Base64 或建立競爭 owner。
- `ZERO_CASE_ITEM_ASSETS` 若保留彈藥 key，只能是 canonical ammo asset 的相容 alias。


## v5.3.295 存檔墨帶資產規則
- 存檔墨帶正式視覺資產固定由 `assets/items/save-ribbon.jpg` 提供；`ZERO_CASE_ITEM_ASSETS.save` 只能沿用 `ribbon` alias，不得另建競爭圖片來源。
- standalone 必須由正式 JPEG 的相同 bytes 自動內嵌；替換墨帶圖片時必須驗證舊 `ribbon` WebP data URI 已從正式來源與 standalone 移除。


## v5.3.296 醫療道具 owner
- `js/items/item-registry.js` 是急救噴霧、止痛藥、創傷急救包的道具定義與戰鬥掉落唯一 owner。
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

## v5.3.304 旅館三樓程式繪製地形
- 旅館三樓的程式繪製視覺由 `js/terrain/terrain-assets.js` 擁有；Region System 繼續擁有碰撞、節點與 connector。
- 不得讓三樓程式繪製視覺覆蓋 connector 的既有 escape 資產，也不得影響其他樓層或區域。


## v5.3.306 旅館三樓地圖規則
- `ZERO_CASE_REGIONS` 仍是旅館節點、阻擋格、connector 與持久化地圖 owner；三樓使用 `mapRevision:305` 做單節點相容遷移，不以全域 layout reset 取代。
- `js/terrain/terrain-assets.js` 只負責三樓程式繪製視覺；不得另建第二套移動／射線阻擋資料。
- 三樓客房可活動室內至少 3×3；逃離／樓層切換 connector 繼續使用既有 escape asset。

## v5.3.308 旅館三樓開門視覺規則
- 房門開啟視覺必須清楚呈現門扇已向側邊打開，不得以封閉式框線造成仍不可通行的視覺誤解。
- 視覺層不得自行持有房門開關狀態；通行、LOS、AI、射線與存檔仍使用 Region System 正式 owner。


## v5.3.310 旅館三樓房門視覺
- 房門開關的玩法 owner 不變；terrain renderer 僅負責門板視覺。開門狀態不得額外繪製門框或門檻，僅以同一門板轉向靠側表示。


## v5.3.311 旅館三樓房門資產規則
- 房門狀態 owner 不變，仍由 Region System authored-map 的 `walls` 狀態決定；Terrain Assets 僅依狀態選擇使用者提供的關門／開門正式資產。
- 兩張正式資產使用原始 JPEG bytes；不得因視覺替換另建門狀態、改動碰撞、AI、LOS、射線、存檔或房門互動。
- standalone 必須內嵌與 `assets/terrain/hotel-door-closed.jpg`、`assets/terrain/hotel-door-open-left-hinge.jpg` 完全相同的 bytes。

## v5.3.319 存檔槽規則
- 正式手動存檔固定至少 5 槽；新增與覆蓋都必須在成功寫入後才消耗 1 個存檔墨帶。
- 讀取與刪除不得消耗存檔墨帶；覆蓋與刪除必須有確認。
- 每槽摘要至少顯示角色、等級、位置與完整現實存檔時間；時間資料以 ISO 保存，UI 以台灣時區顯示。
- save schema、舊存檔遷移與備份仍由 `ZERO_CASE_SAVE_SYSTEM` 單一 owner 管理，不得建立第二套存檔資料 owner。
## v5.3.320 存檔匯出／匯入長期規則
- 可攜存檔必須沿用 `js/save/save-system.js` 單一 owner 與既有 save snapshot；禁止為匯出檔建立第二套平行遊戲狀態格式。
- `saveSchemaVersion` 與 `exportFormatVersion` 必須分離：前者描述遊戲狀態資料，後者描述外部容器。新增玩法資料時優先擴充 save schema／migration，不得無故重建匯出 I/O。
- 匯入固定先做容器 parse、格式版本檢查、完整性校驗、schema metadata 一致性，再進既有 migration 與 validation；任一步驟失敗都不得改寫目標槽位或目前遊戲狀態。
- 匯入覆蓋有效槽位前必須先保存該槽一代備份；損毀／不相容匯入檔不得取代既有有效備份。
- 匯入與匯出屬資料備份／搬移，不消耗存檔墨帶；正常新存檔與覆蓋規則維持不變。
- 匯入必須保留原始 `savedAt`，需要追蹤搬移時間時另記 `importedAt`；不得把匯入時間偽裝成原始遊戲存檔時間。
- 匯入不得直接套用 runtime `S`；成功寫入槽位後仍由正式讀檔流程決定何時套用遊戲狀態。
- `.zcsave` 完整性校驗只作損毀／修改偵測，不得對玩家宣稱為加密、數位簽章或防作弊安全機制。
- Android `content://`／手機瀏覽器的下載與系統檔案選擇器若未實機執行，不得標示為已通過。


## v5.3.321 安全屋與設定 Modal 規則
- 安全屋物資管理不再提供「整理模式」按鈕；保留背包／儲物箱分頁、整理背包、整理儲物箱與快速存取，不得因此改動容量、footprint 或資料 owner。
- 從遊戲設定進入存檔管理時，modal owner 必須先關閉遊戲設定，再開啟存檔管理；不得讓兩個全螢幕 modal 重疊。
- 此類 UI 流程修正不得改變存檔墨帶消耗、save schema、匯入／匯出或遊戲狀態。


## v5.3.322 藏身處關鍵設備與武器製作禁令
- 藏身處關鍵設備定義由 `ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY` 單一 owner 管理；取得／安裝持久狀態由 `ZERO_CASE_SAFEHOUSE_STATE` 管理，UI 不得直接寫 `safehouseState`。
- 關鍵設備不得用普通材料數量替代；需要裝填器的彈藥配方在設備未安裝前必須保持鎖定。
- 製作系統永久禁止直接產出完整槍械與近戰武器。FAL 等高階武器必須由探索、戰利品或劇情取得，避免藏身處取代地圖探索。
- 未定案的彈藥成本、批量、掉落位置不得由開發者自行寫死；必須在獨立版本取得明確規格後實作。
- 新增藏身處持久欄位時必須升級 save schema 並提供舊存檔 migration；舊存檔缺少新欄位時以安全預設值補齊。


## v5.3.323 彈藥階級／製作交易規則
- 彈藥 Tier 只代表武器平台／口徑能力，不得拿來做同口徑純傷害升級；禁止以「強化彈」「Tier 越高傷害越高」取代新口徑與探索進度。
- Tier 2／3 配方除安全屋設備能力外，必須保留探索取得的模具／裝填資料／配方文件門檻；取得武器本身不得自動解鎖彈藥製作。
- `ZERO_CASE_CRAFTING` 是製作執行唯一 owner；UI 不得直接扣 `S.materials`、`storageState.items` 或直接增加彈藥。
- 製作必須先完整 preflight；設備／配方／材料／容量任一不足時不得消耗資源。扣料後若產出失敗，必須回滾已扣資源。
- 完整槍械與近戰武器持續禁止 crafting output；FAL 等高階完整武器只能由探索、戰利品或劇情取得。


### v5.3.324 關鍵設備探索／帶回規則
- 探索取得的藏身處關鍵設備不得在拾取瞬間直接視為永久安裝；必須至少區分 `carried`、`recovered`、`installed`。
- `carried` 表示設備仍在外出流程中；只有回到已發現安全屋時，Safehouse State owner 才能將其轉為 `recovered`。
- 地圖模組不得直接寫 `safehouseState.keyEquipment`；只能呼叫 `ZERO_CASE_SAFEHOUSE_STATE` 公開 API。
- 區域情報解鎖必須透過 `ZERO_CASE_WORLD_STATE.unlockTheme()`；未知地點不得因 authored map 已存在就提前顯示。
- 完整武器依舊不得成為 crafting output。新增武器店或軍械區也不能繞過此規則。

## v5.3.325 MP5／共口徑備彈規則
- HK MP5 只能使用三連發；不得另加單發模式。正常攻擊最多固定消耗 3 發；彈匣僅剩 1～2 發時只射出剩餘彈數。
- 三連發每發必須獨立做命中判定與 26～34 傷害擲值；即使前段彈丸已擊倒目標，該次已開始的 burst 仍必須消耗原先決定的發射數並播放完整射擊序列。
- 貝瑞塔 92F 與 HK MP5 共用 9×19mm 備用彈藥，但「槍內彈量／彈匣容量」必須依武器獨立保存。共口徑武器不得直接共用同一個 loaded-magazine pool。
- 共口徑 reserve 的 canonical owner 由 Weapon Registry `reserveKey` 指定；runtime、Item Registry、背包裝填、存檔不得自行推測或建立平行彈藥池。
- MP5 本版無專用實體槍聲／裝填聲素材；不得拿既有貝瑞塔音效冒充。之後補素材時只能接入既有音效 owner，不得改寫 MP5 戰鬥數值。

## v5.3.327 MP5 測試配裝／占格回歸規則
- MP5 背包占格固定為橫向 `2×1`，必須與雷明頓 870 使用相同的兩格橫向占格機制；不得改成 1×1、直向或另外建立 MP5 專用格位演算法。
- 麥琪新遊戲暫列為 MP5 實機驗收角色：背包持有 MP5、MP5 槍內 30 發，但初始裝備槍仍為雷明頓 870。此設定不得反向修改舊存檔或自動向既有麥琪存檔發放 MP5。
- 專用 MP5 開槍／裝填音效在使用者提供正式下載檔前不得以其他槍械音效假冒；日後素材導入必須沿用既有 audio owner 與 standalone 資產同步流程。

## v5.3.330 補充鎖定
- 複數投射物／複數獨立命中的玩家槍械戰鬥紀錄應沿用既有霰彈事件呈現，不另建 X/Y 專屬格式；實際命中與傷害判定仍依各武器 owner 資料。
- 門音效不得成為門狀態 owner；只能由 Region System 的成功開／關門事件呼叫 audio provider。


## v5.3.337 MP5 五連發鎖定
- HK MP5 正式改為固定五連發，沒有可選單發模式；正常攻擊最多消耗 5 發，彈匣剩 1～4 發時只射出剩餘彈數。
- MP5 每發獨立命中與傷害，正式每發傷害為 29～41（35±6）；距離命中率、射程 6、30 發彈匣、95ms burst cadence、共用 9×19mm 備彈與獨立槍內彈量不變。
- MP5 可見 projectile 數量必須與實際 shots 一致，五發／四發／三發／二發／一發分別只建立 5／4／3／2／1 顆；不得以完整貝瑞塔 `playGunFx()` 疊加多次。
- MP5 projectile 只使用 `pistol_bullet` 第 1 幀的中央短彈頭／短尾裁切；不得輪播後續長 tracer 幀。此規則只限 MP5，貝瑞塔完整原始 VFX 不得因此變更。
- 目標若於 burst 前段死亡，後續已決定發射仍維持耗彈與既有音效／VFX 排程，但不得把死亡後未結算的命中擲骰計入「命中 X 發」。


## v5.3.338 FAL 分流鎖定
- FAL 普通槍擊與槍械技能都必須走 `cinematicFalBurst()`；不得以 generic firearm fallback 轉成 Beretta 92F。
- FAL 槍聲必須逐發依 burst cadence 觸發；FAL 換彈只能使用 `playFalSfx('reload')`。
- 使用者提供的 `fal-shot.mp3`／`fal-reload.wav` bytes 不得在未要求下重新編碼或替換。


## v5.3.339 槍械玩家說明 UI 規範
- 所有槍械物品說明固定只揭露：彈藥種類、容量、射擊模式、裝填模式。
- 禁止在玩家物品說明顯示傷害數值、命中率曲線、射程數值、獨立判定細節、連發毫秒間隔、衰減或內部公式。
- 內部戰鬥資料必須保留於正式 registry、戰鬥系統、測試與 audit；UI 隱藏不得改變玩法數值。


## v5.3.340 FAL 射擊 VFX 規則
- FAL 專屬射擊視覺由 `js/core/game-runtime.js` 的 `playFalShotFx`／`playFalBurstFx` 管理，資產位於 `assets/vfx/fal/`；不得覆寫 Beretta 或 MP5 的 VFX owner。
- standalone 必須由 `scripts/build-standalone.js` 將 FAL PNG 轉為 data URI；遊戲數值仍由 Weapon Registry 管理。

## v5.3.344 FAL 射擊 VFX／SFX 穩定性規則
- 遠程 VFX helper 只能使用已存在且有正式 owner 的戰鬥格／鏡頭 API；新增呼叫前必須由回歸測試實際確認符號存在。
- 視覺特效失敗不得讓正式攻擊流程失敗或只耗彈不結算；VFX promise 必須隔離例外。
- 固定三連發的 FAL 每次扳機只允許依實際 `shots` 觸發同數量的 FAL shot SFX；不得額外呼叫 Beretta／generic gun shot。


### v5.3.346 裝備／武器切換音效契約
- 玩家成功更換任何可裝備項目（槍械、近戰武器、防具、衣物、鞋類與未來新增裝備）必須統一經過 canonical `confirmEquipmentChange()`；不得為新裝備另建平行切換流程。
- 共用切換音效唯一 provider 為 `js/audio/equipment-switch-sfx.js` 的 `playEquipmentSwitchSfx()`；只有實際裝備值改變後播放一次，取消或選回目前裝備不得播放。
- 新增裝備類型時，只要接入既有 equipment picker／`confirmEquipmentChange()` 即自動繼承切換音效；禁止逐件武器或裝備硬編碼同一音效。
- standalone 必須自包含此音效，不得讓 Android `content://` 依賴外部相對音訊路徑；第三方素材授權與署名必須隨正式包保留。

## v5.3.348 強制瞄準武器
- 新武器如需瞄準，只在 Weapon Registry 宣告 `combat.requiresAim` 與 `combat.aimCost`；沿用 runtime 唯一玩家瞄準狀態與 AP owner。
- 直線穿透僅跨敵人，不略過既有地形 LOS；子彈退殼與換彈退殼分別處理。

## v5.3.350 Model 500 聲畫與背包點擊契約
- `js/weapons/model500-effects.js` 是 Model 500 視覺尺寸與播放時間 owner，其他武器維持各自聲畫 owner。
- `js/audio/ui-click-sfx.js` 的全域一般按鈕音應略過背包 `selectItem` 格位；物品詳情路由及其他按鈕音不變。

### v5.3.353｜UI 文字不得冒充拾取 action
- 背包 `selectItem` 的 `textContent` 可能包含物品機制敘述，不得以「拾取／取得／拿取／撿取」等自然語言關鍵字判定為真正拾取動作。
- 修正應鎖定 action/context 邊界，不得以冠軍指虎名稱或單一物品 ID 硬編碼靜音特例。


## v5.3.354 探索拾取規則
- 探索調查發現的實體物品／材料／可攜關鍵設備，必須讓玩家看到對應物品資訊並主動按「拾取」後才取得；不得只用敘述文字自動發放。
- 拾取不得繞過 Item Registry、Inventory Slots 或既有關鍵設備 owner；背包滿時保留未領取狀態供再次調查。
- 關閉調查結果不得視為已拾取；已拾取項目不得因重開調查而重複生成。


## v5.3.356 探索拾取 UI 回歸
- 新增探索拾取介面時，overlay 背景與可點擊按鈕必須明確定義深色 UI 樣式，避免 Android `content://`／瀏覽器套用原生白色按鈕。
- 為拾取測試調整角色新遊戲背包時，只能修改新開局初始化；不得藉此清除或改寫既有存檔。

## v5.3.359 普通近戰 PNG VFX 完整性
- 內嵌 `blade`／`knuckle` 逐幀 PNG 除了 PNG signature 外，發布前還必須驗證 chunk 完整、存在 IEND 且 IDAT 可解壓；僅能讀到圖片尺寸不算素材完整。
- 若單一既有 VFX 幀損毀，優先以同組相鄰且已驗證可解碼的既有幀做最小修復，不得藉機改動戰鬥數值、近戰判定或其他武器特效。

## v5.3.361 攻擊 VFX 視覺健全性發布閘門
- 普通近戰內嵌 PNG 除結構／IDAT 完整性外，正式發布前必須執行 `node scripts/test-v5.3.361-vfx-visual-sanity.js`，重建 RGBA 像素並檢查異常綠／青色集中偽影。
- 此閘門只攔截明顯解碼／素材異常，不得用來自動改色、重畫素材或改變既有 VFX 風格；任何合法綠色設計若未來加入，應以明確素材契約調整測試，不得直接停用閘門。

## v5.4.2 醫療使用音效規則
- 補血音效只能在實際成功恢復 HP 後播放；滿血或資源不足等失敗使用不得播放。
- 瓶裝藥音效目前套用止痛藥與抗生素，且只在實際成功消耗／生效後播放；繃帶、夾板維持原音效邊界。
- 正式 WAV 原檔與 Local SFX 內嵌 data URI 必須保持相同 bytes；不得因加入音效改變醫療數值、狀態、回合消耗或 save schema。

本次封裝前實際驗證：245／245必要Node命令、336／336非歷史JS語法通過，必要失敗0、必要未測試0。新專項11組及獨立遷移／claims矩陣10組通過。白名單60既有修改／54新增（包含四份原樣歸檔），實質刪除0、白名單外0；最終2278檔／82模組／71CSS／344媒體。完整SHA與最終ZIP新解壓、保存重取全驗仍須實際完成後才交付。
