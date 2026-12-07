# 《零號病例》v5.3.177 更新稽核

## 本次目的
只調整背包格位順序與丟棄按鈕視覺，不重構其他系統。

## 修改前清單（白名單）
1. `js/inventory/inventory-grid.js`
   - `getOrder()`：背包初始排序資料。
   - `ORDER_KEY`：本次背包排序狀態 key。
   - 詳細資訊 Popup 的 `.detail-secondary`：丟棄按鈕樣式。
2. `index.html`
   - bundled `v5_3_177_inventory_grid_js`：同步上述 inventory module。
   - 背包 grid CSS：20 格改為 row-major 排列。
   - 背包格位 `.num`：不顯示編號。

## 變更內容
- 20 格排列改為：
  - 第 1 格：左上
  - 第 2 格：右上
  - 第 3 格：第 1 格正下方
  - 之後依序向右、再換下一列，直到第 20 格。
- `getOrder()` 不再預先寫死 ammo / med / cell / save 的位置；初始排序表為 20 個空位。
- 核心道具數量為 0 時，其原本的 runtime row 會保留但標記為空格，不會佔用有效道具位置；重新取得後可從第一個可用空格重新填入。
- 因此第一次建立／取得的道具會依第一個可用空格放置，從第 1 格開始。
- 不顯示任何背包格位編號；另以 CSS 隱藏若有 `.num` 節點，且不影響戰鬥格編號。
- 「丟棄」按鈕改為紅色警示樣式。
- 拖曳交換、Popup、使用、丟棄至 0 後的空格穩定性不改動。

## 預期影響的舊功能
- 背包 20 格顯示順序與新道具入格位置。
- 丟棄按鈕僅視覺顏色／邊框改變。

## 明確未修改
- 戰鬥系統
- 探索／移動／調查
- 狀態系統邏輯
- 裝備／設定
- 道具數量扣除邏輯
- 拖曳交換邏輯
- Popup 定位與按鈕事件
- 既有圖片／音效資源

## 驗證
- standalone inventory module `node --check`：PASS
- `index.html` inline script syntax：PASS
- bundled inventory module 與 standalone module：必須逐字一致
- 實際 DOM ID 重複檢查：PASS
- v5.3.176 → v5.3.177：既有檔案預期僅 `index.html`、`js/inventory/inventory-grid.js` 變更
- 新增版本／稽核／SHA 索引檔：保留，不刪除既有檔案
- ZIP 完整解壓：交付前驗證
