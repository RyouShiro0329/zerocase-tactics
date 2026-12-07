# ZeroCase v5.3.288 — 冠軍指虎正式遊戲資產

## 範圍
- 母檔：`ZeroCase_v5.3.287.zip`。
- 僅納入使用者提供的冠軍指虎 PNG，並接到既有 `championKnuckles -> assetKey: knuckle -> ZERO_CASE_ITEM_ASSETS` 顯示鏈。
- 不改物品 footprint、背包／儲物箱容量、拖曳、快速轉移、戰鬥數值、角色初始裝備或 save schema 9。

## 新增
- `assets/items/champion-knuckles.jpg`
- `scripts/test-v5.3.288-champion-knuckles-asset.js`
- `BUILD_VERSION_V5_3_288.txt`
- 本稽核報告與 v5.3.288 SHA-256 清單。

## 修改
- `js/inventory/item-assets-v2.js`：將 `ZERO_CASE_ITEM_ASSETS.knuckle` 指向正式圖片。
- `index.html`：由既有 standalone builder 同步 68 個模組。
- `CURRENT_HANDOFF.md`、`ARCHITECTURE.md`、`DEVELOPMENT_RULES.md`：同步版本與資產契約。
- 現行 runtime / test / build 的 current-version assertions 同步至 5.3.288；歷史稽核與舊 BUILD_VERSION 保留。

## 驗證重點
- 正式圖片 存在且 JPEG signature 正確。
- canonical registry 仍以 `assetKey:'knuckle'` 取圖。
- standalone 同步、runtime owners、版本一致性、完整回歸、全 JS 語法、SHA-256 與重新解壓正式 ZIP 驗證。
