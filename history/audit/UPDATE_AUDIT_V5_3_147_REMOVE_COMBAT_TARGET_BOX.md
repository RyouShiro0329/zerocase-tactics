# UPDATE AUDIT — v5.3.147

## 本次修改
移除戰鬥畫面中未被本次需求指定、且會顯示「目前目標／目標：武裝劫匪」的獨立目標提示區塊。

## 修改白名單
- `index.html`
  - 移除 `#enemyIntentBox` CSS。
  - 移除 `enemyIntentBox` DOM。
  - 移除新版 `renderCombat()` 對 `enemyIntentBox` 的寫入。
  - 移除舊版 `render12()` 對 `enemyIntentBox` 的寫入。
- `js/core/game-runtime.js`
  - 移除舊版 `render12()` 對 `enemyIntentBox` 的寫入。
- `js/terrain/terrain-assets.js`
  - 移除對 `enemyIntentBox` 的寫入。

## 未修改
- 戰鬥目標選擇邏輯、傷害判定、敵人 AI、鏡頭、戰鬥格、狀態系統、醫療用品圖片與其他 UI 均未修改。
- 所有既有 JS 保留，沒有刪除或移動任何 JS。
- 未建立或加入備份資料夾。

## 驗證
- 變更前檔案數：104
- 本次程式修改：3 個既有檔案
- 新增版本紀錄／稽核／SHA-256 索引：3 個檔案
- 刪除檔案：0
- `enemyIntentBox` runtime/CSS/HTML 引用：0
- 「目前目標」UI 產生語句：0
- 修改中的 JS：`js/core/game-runtime.js`、`js/terrain/terrain-assets.js` 通過 `node --check`
- `index.html`：42 個 inline script 已抽取檢查數量確認；本次變更為精確文字移除，未改動其餘 inline script。
