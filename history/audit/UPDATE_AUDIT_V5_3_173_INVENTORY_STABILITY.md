# UPDATE AUDIT — v5.3.173 Inventory Stability / Ammo No-Inspect

## 母檔
- v5.3.170 (`zero_case_v5_3_170_INVENTORY_BUTTON_FIX.zip`)
- 本次沒有採用 v5.3.171 / v5.3.172 的內容作為修改基準。

## 本次需求
1. 保留 v5.3.170 的 20 格背包、拖曳交換、丟棄、目前畫面詳細資訊與操作按鈕。
2. 子彈盒詳細資訊不顯示「檢視／使用」按鈕，只保留「丟棄」。
3. 修正「打開背包後，探索按鈕之後失效」的結構風險：不再把既有 `#itemDetail` DOM 從 `#inventoryModal` 移到 `body`。
4. 改為在 `body` 建立唯一的 `#zeroCaseInventoryDetailPopup` 視窗副本；原本 `#itemDetail` DOM 保持原位並隱藏，避免破壞既有 modal / render DOM 結構。
5. Popup 操作按鈕直接由背包模組以 `addEventListener` 管理；不新增 inline `onclick`。

## 預期修改檔案
- `js/inventory/inventory-grid.js`
- `index.html`（只同步 bundled `inventory-grid.js`）
- `BUILD_VERSION_V5_3_173.txt`
- `SHA256SUMS_v5.3.173.txt`
- `SHA256SUMS_v5.3.173.txt.sha256`
- 本稽核文件

## 實際 SHA-256 內容變更（相對 v5.3.170）
- `js/inventory/inventory-grid.js`
- `index.html`

## 新增
- `BUILD_VERSION_V5_3_173.txt`
- `SHA256SUMS_v5.3.173.txt`
- `SHA256SUMS_v5.3.173.txt.sha256`
- `UPDATE_AUDIT_V5_3_173_INVENTORY_STABILITY.md`

## 刪除
- 無。

## 結構驗證
- 既有 `#itemDetail` 保留在 `#inventoryModal` 原 DOM 結構內；背包模組不再執行將 `#itemDetail` append 到 `body` 的操作。
- 新 popup ID `zeroCaseInventoryDetailPopup` 由背包模組單一建立，避免重複 ID。
- 子彈盒 popup action：`使用` 隱藏、`丟棄` 保留。
- popup 使用 `position: fixed` 且直接掛在 `body`，定位基準為目前 visual viewport；不受背包滾動容器影響。
- 既有探索事件路由與 `js/core/modular-core-v4.js` 未修改。

## 靜態檢查
- 正式 JS：46 個，全部 `node --check` PASS。
- `index.html` inline script：43 個，全部 `node --check` PASS。
- 靜態 HTML ID：無重複。
- bundled `inventory-grid.js` 與獨立模組內容一致。
- v5.3.170 → v5.3.173：既有檔案內容變更只有上述 2 個檔案。
- ZIP 解壓與 SHA-256 manifest 需於交付前再次驗證。

## 舊功能回歸風險
- 本次唯一高風險區域是背包詳細資訊 Popup；因此避免移動既有 `#itemDetail`，以降低對探索／Modal Router 的影響。
- 戰鬥、調查、狀態、回合預告、移動格、裝備與核心 runtime 未修改。
