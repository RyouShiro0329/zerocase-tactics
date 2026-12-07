# ZeroCase v5.4.12 更新稽核

- 基準：ZeroCase_v5.4.11.zip / Build 383 / SHA-256 ceaced7feacf5d2841bb172d47bba43a0c7eafc314b769affefe60b5aeb62a92 / 186,087,020 bytes。
- 實機證據：使用者提供 Android content:// 錄影 `351421.mp4`；戰鬥紀錄已有玩家受傷與敵人受傷，但玩家與敵人浮動數字皆不可見。
- 根因：v5.4.11 玩家浮字被 append 到 `#cHp` 內並往元素上方定位，實機 WebView 會受 HUD 父層裁切／堆疊影響；敵人傷害仍透過 generic `combatFx` 子節點，該子節點同時命中 `.combatFx` 全螢幕容器樣式，定位不可靠。
- 修正：新增獨立 `#combatFloatLayer`，直接掛於 `document.body`，fixed viewport、pointer-events none、overflow visible、z-index 12050；玩家與敵人傷害浮字共用 `spawnCombatFloat()`，避免 HUD／棋盤父層裁切。
- 玩家浮字以 `#cHp.getBoundingClientRect()` 的 top-center 為 anchor，固定在 `200/200` 中央上方；綠色回血、紅色受傷、實際 HP 差額、1.8 秒慢速上飄行為不變。
- 敵人傷害仍以目標 `.enemyUnit` 立繪 top-center 為 anchor，但改由獨立 overlay 顯示，不再建立 `combatFx fxDamage` 子節點。
- 不修改傷害、命中、回血量、AP、敵人 AI、物品、地圖、存檔或 save schema 14。
- 新增 `scripts/test-v5.4.12-combat-float-overlay.js`；同步更新 v5.4.11 定位回歸，使其驗證新版合法 overlay 實作而非已證實有問題的 generic FX 路徑。
- 封裝前驗證：179／179 接手必要 Node 命令通過；268 個 JS 語法、runtime owner 5／53、81 standalone、版本與 SHA 閘門通過。
