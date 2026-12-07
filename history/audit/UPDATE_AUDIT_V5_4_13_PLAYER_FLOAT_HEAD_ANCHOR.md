# ZeroCase v5.4.13 更新稽核

- 基準：ZeroCase_v5.4.12.zip / Build 384 / SHA-256 d0bc8f0005c1d16e9d6806493349c876cc72631cce860488dad0eefea42e027f / 186,151,179 bytes。
- 使用者驗收：v5.4.12 其他呈現已符合需求，只要求玩家補血與受傷浮字從 HUD HP 數字上方改回玩家角色頭頂，敵人浮字及其他行為不得修改。
- 修正：`combatUnitHeadPoint(slot, unitSelector)` 擴充為共用玩家／敵人立繪 top-center 幾何 helper；`showHpFeedback()` 改以目前 `.playerUnit` 頭頂座標建立既有 body-level overlay 浮字。
- 保留：玩家浮字綠／紅顏色、字級、1.8 秒動畫、實際 HP 差額與複數實例；敵人 `showDamagePopup()` 的位置、1100ms／1.35em、傷害計算與所有戰鬥規則不變。
- save schema 14、醫療、敵人、AP、AI、地圖、素材、音效均不變。
- 新增 `scripts/test-v5.4.13-player-float-head-anchor.js`；因需求合法改變玩家 anchor，同步更新 v5.4.11／v5.4.12 舊定位回歸的玩家 anchor 斷言，但保留其 overlay／敵人定位保護。
- 發布驗證目標：180／180 接手必要 Node 命令、269 個 JS 語法、runtime owner 5／53、81 standalone、版本一致性、完整 SHA 與 fresh extract 全部通過後才可交付。
