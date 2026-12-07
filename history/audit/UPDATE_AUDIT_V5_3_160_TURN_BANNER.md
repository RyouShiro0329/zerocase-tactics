# v5.3.160 戰鬥回合／行動預告恢復稽核

## 母檔
- 使用者提供的 v5.3.159 完整專案 ZIP

## 使用者指定
- 戰鬥頁恢復原本的回合／行動預告。
- 預告必須出現在事件紀錄上方的戰棋中央，而不是跑到頁面其他位置。
- 顯示「第 X 回合」以及「你的行動／敵人行動」。
- 預告內所有文字置中。
- 不修改已正常的戰棋、移動格、狀態欄、事件紀錄與底部六按鈕版面。

## 白名單
- `showTurnBanner(text, enemy)`
- `#turnEffectOverlay`
- `.turnEffectOverlay`
- `.turnEffectText`
- `.turnSub`
- `#combat .gridViewport`

## 問題確認
- v5.3.159 的 `showTurnBanner()` 仍會建立 `turnEffectOverlay`，且回合流程仍會呼叫 `roundBanner()`。
- 但 `turnEffectOverlay`／`turnEffectText` 在目前 standalone `index.html` 中沒有對應視覺 CSS，因此提示元素只被設定為普通 DOM 的 `display:flex`，沒有定位到戰棋視窗中央。
- 這會造成「回合提示邏輯存在，但畫面上看不到原本提示」的情況。

## 實際修改
### `js/core/game-runtime.js`
- `showTurnBanner()` 改為把 `turnEffectOverlay` 掛到 `#gridViewport`。
- 若戰棋視窗不存在才退回 `document.body`，避免初始化階段報錯。
- 不修改回合判定、敵人 AI、傷害、移動、Camera 或事件紀錄邏輯。

### `index.html`
- 同步更新 bundled `game-runtime.js` 的 `showTurnBanner()`。
- 新增 `zero-case-v5-3-160-turn-banner` 視覺樣式：
  - overlay 以戰棋 viewport 為定位基準。
  - 以 `align-items:center`、`justify-content:center` 固定在戰棋中央。
  - `turnEffectText` 與 `turnSub` 全部 `text-align:center`。
  - 玩家回合與敵人回合保留不同邊框／文字語意。
  - 不使用整頁黑幕，不覆蓋事件紀錄與底部按鈕。
  - 手機寬度使用 `clamp()` 與百分比，避免不同螢幕溢出。

## 未修改
- 戰棋 10×15 世界資料與 5×5 viewport。
- Camera controller。
- 移動格 UI 與移動判定。
- 敵人 AI、攻擊、傷害、回合流程判定。
- 戰鬥狀態欄與事件紀錄內容／排版。
- 底部六個戰鬥按鈕。
- 圖片、音效及其他 JS 模組。

## 備份
- 修改前的 `index.html` 與 `js/core/game-runtime.js` 保留於 `_BACKUP_V5_3_159_TURN_BANNER/`。

## 靜態驗證
- `js/core/game-runtime.js`：Node `--check` 通過。
- `index.html` 內嵌 JavaScript：42 段，Node `--check` 全數通過。
- `turnEffectOverlay` runtime 建立點：1 個。
- `showTurnBanner()`：1 個 bundled 定義。
- `roundBanner()` 仍存在並維持「第 X 回合 + 行動」文字組合。
- 本次預期內容變更：`index.html`、`js/core/game-runtime.js`，以及本版本稽核／版本／SHA 索引與指定備份。
