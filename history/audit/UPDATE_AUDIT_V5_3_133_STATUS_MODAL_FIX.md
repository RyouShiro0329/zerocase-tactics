# UPDATE AUDIT — v5.3.133

## Purpose
修正「戰鬥介面的狀態按鈕有音效，但狀態頁面沒有顯示」問題。

## Root cause
狀態視窗使用 legacy `.inventoryModal` 的 `display:none!important` 隱藏規則，但沒有一個具有足夠優先級的開啟狀態 class；`openStatus()` 只設定 inline display，導致實際畫面仍被 CSS 隱藏。

## Changes
- `index.html`
  - `openStatus()` 開啟 `#statusModal` 時加入 `status-open` class。
  - `closeStatus()` 移除 `status-open` class。
  - 新增專用 `#statusModal.status-open` fixed overlay 顯示規則。
  - 狀態面板限制在手機視窗高度內並可滾動。
- `js/core/game-runtime.js`
  - 同步修正 `openStatus()` / `closeStatus()`，避免 standalone 與外部模組版本不一致。

## Preservation audit
- 以 v5.3.132 為母檔。
- 沒有新增、刪除或重新命名任何檔案。
- v5.3.132 → v5.3.133 僅 `index.html` 與 `js/core/game-runtime.js` 發生預期修改。
- `js/status/status-system-v1.js` 未修改。
- 四個狀態圖示未修改。
- Node.js syntax check passed for modified JS.
