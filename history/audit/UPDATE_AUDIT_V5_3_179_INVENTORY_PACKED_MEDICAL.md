# v5.3.179 背包排列／醫療道具修正稽核

## 母檔
- v5.3.178 完整專案 ZIP：Zero_Case_v5.3.178.zip

## 預期修改檔案
- `index.html`
- `js/inventory/inventory-grid.js`

## 本次修正
- 背包第一次建立時使用新的排序 key，不再繼承 v5.3.177 的舊位置。
- 初始道具依固定順序從第 1 格開始排列：ammo → med → cell → save → bandage → splint → antibiotic。
- 醫療道具直接成為 20 格網格中的正式 inventory slot。
- 若醫療狀態模組重建 `statusSupplyBox`，背包會再次收回醫療列，不會把醫療道具留在網格外。
- 新取得物品填入第一個空格；既有拖曳位置維持。
- 拖曳預覽仍只建立格子與圖片，不顯示名稱／數量／說明。

## 舊功能回歸範圍
- 背包開啟／關閉
- 點擊道具詳細資訊
- 使用／丟棄
- 丟棄到 0 後留下空格
- 20 格雙欄排列
- 拖曳交換
- 醫療道具使用
- 戰鬥／探索入口不得因本次背包修改改變

## 靜態檢查
- `js/inventory/inventory-grid.js`：Node syntax PASS
- `index.html` 全部 43 個 inline script：Node syntax PASS
- 既有正式 JS 數量：保留母檔數量，未刪除
- 預期遊戲檔案內容變更：僅 `index.html`、`js/inventory/inventory-grid.js`
- 新增版本文件：`BUILD_VERSION_V5_3_179.txt`、本稽核文件、v5.3.179 SHA-256 清單及其校驗檔

## 注意
本次為程式靜態／結構驗證，未宣稱已完成手機真機互動測試。
