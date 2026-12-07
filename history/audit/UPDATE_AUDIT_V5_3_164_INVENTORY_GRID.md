# v5.3.164 背包十格直列網格介面

## 使用者要求
- 背包開啟後改成類似《惡靈古堡 2／3》的格子式物品欄。
- 初始容量為 10 格。
- 最初排列為單一直列 10 格。
- 本次只調整背包介面，不改動其他已確認正常的戰鬥、探索／調查、狀態欄、移動格與行動預告。

## 母檔
- v5.3.163（使用者已確認「正常多了」）。
- 不回退、不重整其他系統。

## 預期修改檔案
- `js/inventory/inventory-grid.js`：新增背包十格網格 UI 的專屬模組；保留既有 `data-zc-action` 操作與物品邏輯。
- `index.html`：同步 bundled inventory-grid 模組、背包網格 CSS，以及背包容器／物品列的網格 class。
- `BUILD_VERSION_V5_3_164.txt`、`UPDATE_AUDIT_V5_3_164_INVENTORY_GRID.md`、SHA-256 清單：版本紀錄。

## 設計範圍
- 背包初始顯示 10 個固定格位，單欄直列。
- 現有物品仍使用原本的 `selectItem`／`useSelectedItem` 路由，不新增 inline `onclick`。
- 現有醫療處置物品會併入同一組十格容量中；不足十格時顯示空格。
- 點擊物品後仍使用既有詳細資訊與使用按鈕。

## 明確不修改
- 戰鬥 responsive 版面。
- 戰鬥狀態欄。
- 移動格 UI。
- 戰棋鏡頭。
- 第 X 回合／你的行動／敵人行動預告。
- 探索／調查頁。
- 武器、傷害、道具使用規則。
- 既有圖片、音效與歷史備份。
- 不刪除任何既有檔案。

## 驗證
- 修改前基準快照：v5.3.163。
- 預期既有內容變更：`index.html`。
- 預期新增：`js/inventory/inventory-grid.js`。
- 所有既有 JS 執行 `node --check`。
- bundled inventory-grid 與獨立模組逐字一致。
- ZIP 完整解壓與 SHA-256 清單驗證後才交付。
