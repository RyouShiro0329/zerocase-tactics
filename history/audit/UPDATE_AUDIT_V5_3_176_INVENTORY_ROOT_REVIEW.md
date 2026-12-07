# 《零號病例》v5.3.176 更新稽核

## 本次目的
重新梳理「背包道具丟棄至 0 後，回探索頁出現 `Cannot set properties of null (setting 'textContent')`」的根因。

## 根因
背包 20 格的空格處理在道具數量歸零時，曾直接把原本的 `.item-row` DOM 節點替換成純 placeholder `<div>`。
原 `.item-row` 同時承載 `#ammoInv`、`#medInv`、`#cellInv`、`#saveRibbonInv` 等 runtime counter 節點；節點被替換後，核心 `render()` 下一次執行仍會更新這些 ID，因此其中一個 ID 變成 null，導致：
`Cannot set properties of null (setting 'textContent')`。

## v5.3.176 修正
- 不再以新 `<div>` 取代歸零道具列。
- 保留原 `.item-row` 及其 runtime counter DOM 節點。
- 只將該列標記為 `inventory-empty-slot`、停用點擊並隱藏視覺內容。
- `flattenRows/applyOrder` 改為保留這些「有 runtime 節點的空列」，不在重新整理時刪除。
- 若該道具日後重新取得，依狀態數量解除 empty 標記並恢復可點擊。
- `render()` 可持續找到原本的 counter IDs。
- 20 格、拖曳交換、Popup、使用／丟棄、子彈盒不顯示檢視等既有行為維持。

## 白名單
預期修改：
1. `js/inventory/inventory-grid.js`
2. `index.html`（同步 bundled inventory module，並加入空列視覺 CSS）

## 實際差異
- 既有檔案內容變更：`index.html`、`js/inventory/inventory-grid.js`
- 新增檔案：本版本稽核／SHA 索引檔
- 刪除既有檔案：無

## 驗證
- `node --check js/inventory/inventory-grid.js`：PASS
- `index.html` inline script syntax：43 blocks，全部 PASS
- HTML duplicate ID：PASS（0 duplicate）
- standalone `inventory-grid.js` 與 bundled copy：一致
- v5.3.175 → v5.3.176 非預期既有檔案差異：0
- SHA-256 manifest：PASS
- ZIP 完整解壓測試：PASS

## 可能影響的舊功能
- 只涉及背包格位空列與背包重新整理。
- 探索／移動／調查、戰鬥、狀態、裝備、設定等其他系統未修改。
