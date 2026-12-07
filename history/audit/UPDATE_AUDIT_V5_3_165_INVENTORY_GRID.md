# v5.3.165 背包二十格雙直列網格

## 使用者要求
- 背包改成類似《惡靈古堡 2／3》的格子式物品欄。
- 容量改為 20 格。
- 分成左右兩個直列，每列 10 格。
- 子彈盒、醫療用品、電池、存檔墨帶及醫療處置物品等，每個物品只佔 1 格。
- 其他既有系統與版面維持 v5.3.164，不順手調整。

## 母檔
- v5.3.164（上一版背包十格直列）。
- 不回退、不重整其他系統。

## 本次修改範圍
- `js/inventory/inventory-grid.js`：容量由 10 改為 20。
- `index.html`：同步 bundled inventory-grid 模組，並將背包網格改為兩欄、每欄十列；每個 `.inventory-slot` 維持單一 grid cell。
- 新增版本／稽核／SHA-256 紀錄。

## 排列
- 20 個固定格位。
- CSS Grid 採 2 欄 × 10 列。
- `grid-auto-flow: column`，確保前 10 格形成左側直列、後 10 格形成右側直列。
- 現有物品與醫療處置物品仍各自為單一 `.inventory-slot`，不使用跨欄／跨列。
- 不足 20 格時以空格補滿。

## 明確不修改
- 戰鬥 responsive 版面。
- 戰鬥狀態欄。
- 移動格 UI。
- 戰棋鏡頭。
- 第 X 回合／你的行動／敵人行動預告。
- 探索／調查頁。
- 武器、傷害、道具使用規則。
- 既有圖片、音效與歷史內容。
- 不刪除任何既有檔案。

## 驗證
- 修改前完整母檔保留於 `work164_backup_v165`。
- `js/inventory/inventory-grid.js` 與 bundled module 的核心程式同步。
- 所有既有 JS 執行 `node --check`。
- 檢查 inventory grid 為 20 slots、2 欄 × 10 列。
- 檢查無重複 inventory modal ID。
- ZIP 完整解壓與 SHA-256 清單驗證後交付。
