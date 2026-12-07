# UPDATE AUDIT — v5.3.174 Inventory Last-Item Discard Slot Fix

## 母檔
- v5.3.173 (`zero_case_v5_3_173_INVENTORY_STABILITY_REDO.zip`)
- 本次以目前最新版本 v5.3.173 為唯一母檔。

## 使用者回報的實際問題
- 背包一般操作正常。
- 當某一格道具被「丟棄」到數量完全為 0、該格變成空格後，後續介面會出現異常。
- 本次只修正「最後一個物品被丟棄後，原格位的保存／重繪順序」。

## 修改前白名單
- Function：`discardSelectedItem`
- Function：`decrementSelectedItem`（僅作為既有扣除邏輯依賴，不修改內容）
- Function：`ensureGrid` / `syncOrderFromDOM`（僅檢查其互動結果，不修改）
- DOM：`#inventoryModal .item-list .item-row.inventory-slot`
- State：`window.__zeroCaseInventoryOrderV166`
- Module：`js/inventory/inventory-grid.js`
- Standalone bundled copy：`index.html` 內的 `inventory-grid` module

## 修正內容
- 在扣除最後一個物品前，先記錄該道具目前所在的 slot index。
- 道具歸零時，先把該 slot 在 inventory order 中設為 `null`，並直接以空格 placeholder 取代原本的 item row。
- 之後才執行既有 `renderInventory()`，避免先 render 再由已經改變的 DOM 重新推導排序，導致原本的空格位置被其他道具錯誤重排。
- 非歸零丟棄仍沿用既有更新與重新顯示詳細資訊流程。
- 沒有修改 `modular-core-v4.js`、探索 controller、戰鬥 controller、狀態系統或其他遊戲邏輯。

## 預期修改檔案
- `js/inventory/inventory-grid.js`
- `index.html`（只同步 bundled inventory module）
- `BUILD_VERSION_V5_3_174.txt`
- `SHA256SUMS_v5.3.174.txt`
- `SHA256SUMS_v5.3.174.txt.sha256`
- 本稽核文件

## 實際 SHA-256 內容變更（相對 v5.3.173）
- `js/inventory/inventory-grid.js`
- `index.html`

## 新增
- `BUILD_VERSION_V5_3_174.txt`
- `SHA256SUMS_v5.3.174.txt`
- `SHA256SUMS_v5.3.174.txt.sha256`
- `UPDATE_AUDIT_V5_3_174_INVENTORY_DISCARD_EMPTY_SLOT_FIX.md`

## 刪除
- 無。

## 舊功能回歸檢查
- 20 格背包：保留。
- 兩欄 × 十格排列：保留。
- 拖曳交換：未修改。
- Popup 目前畫面定位：未修改。
- 使用按鈕：未修改。
- 丟棄非最後一個物品：未修改。
- 子彈盒隱藏「檢視／使用」：未修改。
- 探索按鈕／移動／調查：未修改。
- 戰鬥、狀態、回合預告：未修改。

## 靜態檢查
- `js/inventory/inventory-grid.js`：`node --check` PASS。
- `index.html` 全部 43 個 inline script：`node --check` PASS。
- 與 v5.3.173 逐檔 SHA-256 比對：只有上述 2 個既有檔案內容變更。
- 新增／刪除既有專案檔案：無。
- ZIP integrity 與 SHA manifest 於交付前再次驗證。
