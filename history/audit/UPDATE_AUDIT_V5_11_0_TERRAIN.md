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


實作與驗證證據見docs/terrain-stage1-v5.11.0/。
