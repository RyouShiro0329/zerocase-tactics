# v5.3.175 更新稽核

## 母檔
- v5.3.174 完整專案

## 本次白名單
- `js/inventory/inventory-grid.js`
- `index.html`（同步 bundled inventory-grid module）

## 問題根因
v5.3.174 在「最後一件道具丟到 0」後，雖然先保留了空格，但仍呼叫 `renderInventory()`；該函式會串接既有的狀態／視覺同步鏈。使用者實測顯示，之後探索頁執行全域 `render()` 時會進入 `Cannot set properties of null (setting 'textContent')` 的失敗路徑。

## 本次修改
- 最後一件道具丟棄至 0 時，先保留原本 20 格中的空格位置。
- 這條「變成空格」路徑不再呼叫全域 `renderInventory()`。
- 若丟棄的是醫療處置道具，只刷新背包內醫療處置區域。
- 清除選取狀態、Popup 狀態與視覺選取標記。
- 非空堆疊丟棄行為維持原流程。
- Popup、拖曳交換、20 格背包、子彈盒無檢視按鈕均不改規則。
- Popup 內部 ID 改為 `zcInvDetail*`，避免與既有角色詳細資料 `zcDetailName` 等 ID 衝突。

## 預期內容變更
- `js/inventory/inventory-grid.js`
- `index.html`

## 實際 SHA-256 變更
- `js/inventory/inventory-grid.js`
- `index.html`

與 v5.3.174 比對：沒有其他既有檔案內容變更。

## 新增檔案
- `BUILD_VERSION_V5_3_175.txt`
- `UPDATE_AUDIT_V5_3_175_INVENTORY_EMPTY_DISCARD.md`
- `SHA256SUMS_v5.3.175.txt`
- `SHA256SUMS_v5.3.175.txt.sha256`

## 刪除檔案
- 無

## 靜態檢查
- 正式 JS：46 個，`node --check` 全部 PASS。
- `index.html` inline script：43 個，全部 PASS。
- bundled `inventory-grid` 與獨立模組內容一致。
- 新增 Popup ID 不與既有靜態 ID 重複。
- SHA-256 manifest：PASS。
- ZIP 完整解壓：PASS。
