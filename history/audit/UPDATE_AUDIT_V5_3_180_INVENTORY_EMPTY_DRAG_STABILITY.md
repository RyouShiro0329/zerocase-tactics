# v5.3.180 背包空格拖曳／DOM 穩定性稽核

## 母檔
- v5.3.179 完整專案

## 預期修改檔案
- `index.html`
- `js/inventory/inventory-grid.js`

## 根因
v5.3.179 在道具數量歸零後，將包含 `ammoInv`、`medInv`、`cellInv`、`saveRibbonInv` 的原始 `.item-row` 視為 placeholder 並從 DOM 移除。之後探索移動會進入 `render()`，找不到原本的計數節點而觸發 `Cannot set properties of null (setting 'textContent')`。同時空格 CSS 的 `pointer-events:none` 讓拖曳無法落到空格。

## 本次修正
- 空掉的核心 `.item-row` 保留為可辨識的空格 token，不再被 `innerHTML` 重建流程丟失。
- `swapSlots()` 保留 `.item-row.inventory-empty-slot`，只把真正生成的 placeholder div 視為 null。
- 空格可接收 pointer hit-test，拖曳可以放入。
- 空掉的核心列仍由 `zcValue` 保留 key，之後數量恢復時可重新活化。

## 回歸範圍
- 道具丟棄至 0
- 丟空後拖曳其他道具進入該格
- 拖曳交換
- 背包重新開啟
- 移動／位置與行動按鈕
- 調查按鈕
- 醫療道具顯示與使用
- `render()` 計數節點完整性

## 靜態檢查
- `js/inventory/inventory-grid.js`：Node syntax PASS
- `index.html` inline scripts：逐段 Node syntax 檢查
- 預期遊戲檔案內容變更：僅 `index.html`、`js/inventory/inventory-grid.js`
- 完整 ZIP 解壓與 SHA-256 逐檔驗證後交付
