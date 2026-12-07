# 《零號病例》v5.3.182 更新稽核

## 母檔
- v5.3.181 完整專案 ZIP

## 本次白名單
1. `js/inventory/inventory-grid.js`
   - `ensureRuntimePool()`：建立位於背包列表上方的隱藏 runtime pool，保存歸零後仍需供 `renderInventory()` 更新的原始列。
   - `syncRuntimeRows()`：將 0 數量的核心道具列移出可見 20 格網格；庫存恢復時再送回網格。
   - `collectMedicalRows()`：醫療道具數量歸零時移除舊列，只讓仍有庫存的醫療道具進入 20 格網格。
   - `applyOrder()`：可見網格只使用有效道具與真正空格，不再把歸零的舊按鈕當成空格。
   - `ensureGrid()`：先同步 runtime pool，再整理可見網格。
   - `discardSelectedItem()`：丟棄至 0 時把核心原始列送入 runtime pool、保留原格位為真正空格，之後走正常 render。
2. `index.html`
   - 同步 bundled `v5_3_182_inventory_grid_js`。

## 問題根因
v5.3.181 為了避免 `renderInventory()` 找不到 `ammoInv`、`medInv`、`cellInv`、`saveRibbonInv` 而保留歸零列在 20 格網格內；但這些列同時仍是可見 `.item-row.inventory-slot`，因此歸零後會留下「看得到圖示、但不能正常點擊」的殘留列。

## 本次修正
- 不再讓歸零的核心道具列留在可見背包格。
- 在背包列表最上方建立隱藏的 runtime pool，保留原始 DOM 節點及其計數 ID，避免再次出現 `Cannot set properties of null (setting 'textContent')`。
- 可見 20 格只留下真正的空格，因此其他道具可以正常拖曳進入該格。
- 道具重新取得／數量恢復時，自動從 runtime pool 回到網格，沿用既有「第一個可用空格」與拖曳排序規則。
- 醫療道具數量歸零時同樣移除舊列，不產生殘留圖示或重複列。
- 不修改戰鬥、探索、位置與行動、調查、裝備、設定等非背包系統。

## 預期影響的舊功能
- 背包道具歸零後的空格顯示。
- 丟棄至 0 後拖曳其他道具進入該格。
- 道具重新取得後回到第一個可用空格。
- 醫療道具歸零／重新取得時的背包顯示。
- `renderInventory()` 更新四個核心計數節點時的 DOM 穩定性。

## 明確未修改
- 戰鬥邏輯與戰棋 UI。
- 探索／位置與行動／調查輸入系統。
- 詳細資訊 Popup 的視覺與定位規則。
- 丟棄按鈕紅色樣式。
- 20 格雙欄 row-major 排列規則。
- 拖曳預覽「只顯示圖示與格子」規則。
- 既有圖片、音效與素材。

## 實際 SHA-256 內容變更
與 v5.3.181 基準逐檔比對，預期且實際內容變更的既有檔案僅：
- `index.html`
- `js/inventory/inventory-grid.js`

## 新增檔案
- `BUILD_VERSION_V5_3_182.txt`
- `UPDATE_AUDIT_V5_3_182_INVENTORY_ZERO_SLOT_POOL.md`
- `SHA256SUMS_v5.3.182.txt`
- `SHA256SUMS_v5.3.182.txt.sha256`

## 刪除檔案
- 無

## 驗證
- 正式 JS：逐檔 `node --check`。
- `index.html`：43 個 inline script 逐段 `node --check`。
- bundled inventory module 與獨立 `js/inventory/inventory-grid.js`：內容一致。
- 靜態 ID 重複檢查。
- 修改前後檔案清單與 SHA-256 差異檢查。
- ZIP 完整解壓與 SHA-256 逐檔驗證。
- 本次未宣稱完成手機真機互動測試；目前為程式靜態／結構驗證。
