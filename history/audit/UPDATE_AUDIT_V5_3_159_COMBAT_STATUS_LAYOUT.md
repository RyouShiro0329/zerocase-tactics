# v5.3.159 戰鬥狀態版面修正稽核

## 本次目的
修正 v5.3.158 戰鬥頁在手機短／中等高度螢幕上以固定 118px 高度裁切 `combatStatusSection`，造成狀態欄位（備用彈匣、手電筒、恐懼、狀態）消失或被按鈕區遮住的問題。

## 白名單
- CSS selector：`body.combatMode #combat .combatStatusSection`
- CSS selector：`body.combatMode #combat .combatStatusSection>.player`
- CSS selector：`body.combatMode #combat .combatStatusSection .combatLoadout`
- CSS selector：`body.combatMode #combat .combatLogSection`（僅保留既有短螢幕最小高度）
- 不修改任何 JavaScript function、DOM ID、data-action、controller、Camera 或移動判定。

## 實際修改
- 狀態區改為依內容自然高度 `height:auto` / `flex:0 0 auto`。
- 移除 `max-height:165px` 與短螢幕 `118px` 固定高度限制。
- 狀態內容與狀態圖示不再因父層 `overflow:hidden` 被裁切。
- 事件紀錄維持 `flex:1 1 0`，由剩餘空間自動伸縮。
- 戰鬥視野、5×5 viewport、移動 UI、Camera 與按鈕配置未修改。

## 驗證
- v5.3.158 → v5.3.159：預期遊戲檔案內容變更僅 `index.html`。
- JS 檔案 SHA-256 全部維持不變。
- 無既有檔案刪除或移動。
- 新增本次版本稽核與 SHA-256 索引檔。
- ZIP 完整解壓後逐檔雜湊驗證。
