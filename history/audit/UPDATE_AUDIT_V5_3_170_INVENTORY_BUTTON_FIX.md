# v5.3.170 更新稽核 — 背包詳細頁按鈕修正

## 需求
修正 v5.3.169 將 `#itemDetail` portal 到 `body` 後，詳細頁「使用／丟棄」按鈕因離開原 inventory modal 路由範圍而無法點擊的問題。

## 白名單
- `js/inventory/inventory-grid.js`：新增詳細頁按鈕事件 owner，直接處理 `#detailUse`、`#detailDiscard`。
- `index.html`：同步 bundled inventory module。

## 預期修改檔案
- `index.html`
- `js/inventory/inventory-grid.js`

## 實際 SHA-256 內容變更
- `index.html`
- `js/inventory/inventory-grid.js`

## 新增檔案
- `UPDATE_AUDIT_V5_3_170_INVENTORY_BUTTON_FIX.md`（本稽核紀錄）
- `HASH_AUDIT_V5_3_170_REPORT.md`（完整 SHA-256 清單）

## 刪除檔案
- 無

## 驗證
- `node --check js/inventory/inventory-grid.js`：PASS
- standalone bundled inventory block `node --check`：PASS
- v5.3.169 → v5.3.170 既有檔案 SHA 差異：僅 `index.html`、`js/inventory/inventory-grid.js`
- 既有檔案無刪除
- 背包 20 格、拖曳交換、使用／丟棄邏輯未改動；本次只修正詳細頁按鈕事件綁定
