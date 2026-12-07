# 《零號病例》 v5.3.184 更新稽核

## 本次需求
1. 背包道具圖示要填滿整個道具格，不再只縮在格子中央。
2. 子彈欄位必須依目前裝備的槍械顯示正確彈種名稱與圖示；使用雷明頓 870 時必須顯示「12號霰彈」與 12 號霰彈圖示，不可再顯示 9×19mm 手槍彈文字。

## 修改白名單
- `index.html`
- `js/core/game-runtime.js`
- `js/inventory/inventory-grid.js`
- `js/inventory/unified-item-visuals.js`

## 預期／實際內容變更
- `index.html`
  - bundled `game-runtime` 同步更新子彈欄位名稱。
  - bundled `unified-item-visuals` 同步更新彈藥圖示與名稱同步函式。
  - bundled `inventory-grid` 在排列完成後再次同步彈藥圖示／名稱。
  - inventory grid 圖示改為填滿整格（`object-fit: cover`，不影響詳細視窗圖示）。
- `js/core/game-runtime.js`
  - `renderInventory()` 同步更新 ammo 欄位 `.item-name`，名稱跟隨目前彈種。
- `js/inventory/unified-item-visuals.js`
  - 新增單一 `syncAmmoInventoryVisual()`，以目前 `currentAmmoKey()` 決定 9×19mm 或 12號霰彈圖示與名稱。
  - 對外提供 `window.__zeroCaseSyncAmmoInventoryVisual` 給 inventory grid 在 DOM 排列後呼叫。
- `js/inventory/inventory-grid.js`
  - `ensureGrid()` 在完成 20 格排列後同步 ammo 視覺，避免重排後留下舊圖示／舊名稱。

## 未修改／回歸重點
- 醫療處置獨立框、繃帶／夾板／抗生素不可丟棄與 99 上限未修改。
- 備用彈藥才可丟棄、槍內彈倉不參與背包丟棄未修改。
- 背包 20 格排列／拖曳交換未改變規則。
- 戰鬥、Camera、探索／調查、位置與行動按鈕未修改。
- 詳細視窗的彈藥圖示仍使用原本的詳細視窗邏輯。

## 靜態檢查
- 正式 JS `node --check`：待最終驗證
- inline script `node --check`：待最終驗證
- DOM ID 重複：待最終驗證
- source / bundled 對應模組同步：待最終驗證
- ZIP 完整解壓：PASS（最終封裝後再次驗證）
- SHA-256：PASS（最終封裝後再次驗證）
