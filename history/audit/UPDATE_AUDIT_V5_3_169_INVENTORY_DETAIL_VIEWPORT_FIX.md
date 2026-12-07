# v5.3.169 Inventory Detail Viewport Fix

## 母檔
v5.3.168 complete project.

## 本次唯一功能修改
1. 背包道具詳細資訊 `#itemDetail` 改為 viewport-level popup。
2. 開啟詳細資訊時將 `#itemDetail` portal 到 `document.body`，避免受到背包內容滾動位置影響。
3. 位置依目前 visual viewport 置中；視窗尺寸改變時重新定位。

## 未修改
- 20 格背包配置
- 拖曳移動與交換
- 丟棄功能
- 使用功能
- 戰鬥頁
- 調查頁
- 狀態欄
- 回合／行動預告

## 實際遊戲檔案變更
- `index.html`
- `js/inventory/inventory-grid.js`

既有其他檔案保留。
