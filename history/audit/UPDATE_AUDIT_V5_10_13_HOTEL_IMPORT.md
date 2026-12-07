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

本次封裝前實際驗證：245／245必要Node命令、336／336非歷史JS語法通過，必要失敗0、必要未測試0。新專項11組及獨立遷移／claims矩陣10組通過。白名單60既有修改／54新增（包含四份原樣歸檔），實質刪除0、白名單外0；最終2278檔／82模組／71CSS／344媒體。完整SHA與最終ZIP新解壓、保存重取全驗仍須實際完成後才交付。
