# 《零號病例》v5.3.178 更新稽核

## 本次目的
只調整背包的道具排列來源與拖曳預覽，不重構其他系統。

## 修改前清單（白名單）
1. `js/inventory/inventory-grid.js`
   - `ensureGrid()`：統一收納所有背包道具。
   - 新增 `collectMedicalRows()`：把醫療處置列納入 20 格背包。
   - `syncEmptyRowsFromState()`：同步三種醫療道具的空格狀態。
   - `createGhost()`：拖曳預覽改為只有圖示與格框。
   - 丟棄至 0 後重新收回醫療列的 grid 流程。
2. `index.html`
   - bundled `v5_3_178_inventory_grid_js`：同步 inventory module。
   - 背包 grid / medical row / drag ghost CSS。

## 變更內容
- 所有初始道具統一進入同一個 20 格背包：9×19mm 手槍彈、急救用品、手電筒電池、存檔墨帶、繃帶、夾板、抗生素等均從第 1 格開始依序排列。
- 20 格維持兩欄十列、row-major 順序：左上 1、右上 2、下一列左 3、右 4……直到 20。
- 新取得道具依第一個可用空格填入，不強制重新排列玩家已拖曳的既有道具。
- 醫療處置資料列由既有狀態系統產生後，直接轉入 inventory grid；不再在 grid 下方額外顯示一份。
- 拖曳 ghost 不再複製道具名稱、數量、說明或按鈕，只保留格框與道具圖示。
- 丟棄最後一個醫療道具後，狀態系統即使重建醫療列，也會立即重新收回 20 格網格，避免資料列跑回背包外。

## 預期影響的舊功能
- 背包開啟後的道具排列與醫療道具位置。
- 背包拖曳交換時的視覺預覽。
- 醫療道具數量歸零後的空格維護。

## 明確未修改
- 戰鬥系統
- 探索／移動／調查
- 狀態效果與治療邏輯
- 裝備／設定
- 道具使用與丟棄判定
- Popup 定位與按鈕事件
- 既有圖片／音效資源

## 驗證要求
- standalone inventory module `node --check`：PASS
- `index.html` inline script syntax：PASS
- bundled inventory module 與 standalone module：逐字一致
- DOM ID 重複檢查：PASS
- v5.3.177 → v5.3.178 既有檔案預期僅 `index.html`、`js/inventory/inventory-grid.js` 內容變更
- 新增版本／稽核／SHA 索引檔：保留既有檔案
- ZIP 完整解壓：交付前驗證
