# ZeroCase v5.8.6 更新稽核｜AI 記憶／三回合警報／抵達後局部搜索

## 母檔
- `ZeroCase_v5.8.5.zip`
- Version / Build：5.8.5 / 412
- ZIP SHA-256：`ba617335c79954a66d22754e9e69cea0bc8f703caf9938f55721c5e6823a9f05`
- 大小：102,375,210 bytes
- 修改前正式 baseline：CURRENT_HANDOFF 208/208 必要命令 PASS；完整 SHA、版本閘門、runtime owner 5/53、82 JS／71 CSS external-http PASS。

## 本版變更
- `js/combat/noise-system.js`：alarmDoor 改為固定 3 回合持續聲源；觸發回合立即 emit，後續兩回合由敵方回合入口刷新，第 4 回合停止。
- `js/combat/cinematic-camera.js`：最後目擊／radio／hearing 固定位置在前往途中不再以取得情報後的短倒數提前失效；抵達後才建立局部搜索，搜索期間仍禁止用即時玩家座標作弊追蹤。
- `js/enemies/enemy-registry.js`：新增 perception `searchTurns/searchRadius` canonical data；感染者 2/1、獵食者 4/3、巨噬者 2/1、收割者 3/2、孵化者 3/2、割喉者 3/2、快槍手 4/2、索命客 4/2、老獵人 5/3。
- 新視覺、人類通訊或新聲音會清除舊搜索並採用新情報。一般聲音仍為一次性事件，不會像警報一樣持續刷新。
- Save schema 維持 16；v5.8.5 視野、武器／近戰／砲擊距離、傷害、LOS、聽覺倍率、感染者躁動、人類 7 格通訊與孵化者五格十字 AoE 不變。

## 直接測試
- 新增 `scripts/test-v5.8.6-ai-memory-alarm-search.js`：鎖定 9 種搜索回合／半徑、前往途中不以舊 memoryTurns 到期、抵達後搜索、搜索半徑，以及警報恰好刷新 3 回合。

## 未測試
- 實際瀏覽器／手機的長距離引怪體感、搜索移動觀感與完整人工遊玩流程。

## 修改後驗證
- 工作樹 CURRENT_HANDOFF 必要命令：209/209 PASS，0 FAIL。
- 非 history JavaScript 語法：300/300 PASS。
- runtime owner：5 event scopes／53 critical APIs PASS。
- external-http：82 JS／71 CSS／237 原始媒體與相對路徑 PASS。
- Version／Build／Parent release gate 與完整逐檔 SHA-256 PASS。
- 最終 ZIP 仍須 fresh extract 後重跑相同發布閘門與 209 條必要命令。
