# v5.3.168 背包詳細視窗視窗位置修正稽核

## 母檔
- v5.3.167 完整專案。

## 使用者指定修改
- 點擊背包道具後，「使用／丟棄」詳細視窗必須出現在目前正在看的畫面範圍，而不是固定在背包文件內容的最上方。

## 實際修改檔案
1. `index.html`
2. `js/inventory/inventory-grid.js`

## 行為
- 詳細視窗仍留在 `#inventoryModal` 內，因此既有 modal 事件路由與使用／丟棄功能不變。
- 詳細視窗改為 `position:absolute`，並依 `#inventoryModal` 的目前 `scrollTop`、`clientHeight`、`clientWidth` 動態計算位置。
- 開啟詳細視窗後以 `requestAnimationFrame` 重新定位，確保內容尺寸完成後置中於目前可視範圍。
- 背包捲動時重新定位，讓詳細視窗持續跟隨目前可視畫面。
- 視窗縮放時重新定位。
- 移除原本依賴 fixed ancestor 的定位方式；不修改戰鬥、探索、狀態、移動格、回合預告。

## 未修改
- 20 格背包配置與 2×10 排列。
- 拖曳移動與交換。
- 使用道具。
- 丟棄道具。
- 既有圖片、素材與其他遊戲系統。

## 驗證
- `js/inventory/inventory-grid.js`：`node --check` PASS。
- `index.html`：依既有 Standalone runtime 驗證方式檢查 inline script，無新增語法錯誤。
- 與 v5.3.167 比對時，遊戲內容修改僅限上述 2 個檔案。
- 完整專案 ZIP 可正常解壓。
