# v5.3.181 更新稽核 — 背包醫療道具重複生成修正

## 問題
v5.3.180 在背包道具數量歸零／重新整理後，`renderSupplies()` 會再次建立醫療道具列；`collectMedicalRows()` 又直接把新列 append 到背包，造成相同醫療道具的 DOM 列持續累積，表現為道具「繁殖」。

## 修正
- `js/inventory/inventory-grid.js`
  - `collectMedicalRows()` 改為以背包內現有醫療道具列作為唯一列。
  - `statusSupplyBox` 重新產生的同 key 列若已存在，直接移除重複列。
  - 缺少的醫療道具才建立新列。
  - 保留既有 20 格背包排序、空格、拖曳與丟棄邏輯。
- `index.html`
  - 同步更新 standalone bundled inventory-grid runtime，避免模組版與 standalone 版行為不一致。

## 未變更
未修改戰鬥、地圖、位置與行動、調查、狀態系統或其他背包功能邏輯。

## 靜態驗證
- `node --check js/inventory/inventory-grid.js`：PASS
- bundled inventory-grid script `node --check`：PASS
- ZIP 完整解壓驗證：PASS
- 既有專案檔案均保留，僅新增本版本稽核／版本／SHA 檔案。
