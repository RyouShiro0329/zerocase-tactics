# ZeroCase v5.4.11 更新稽核

- 基準：ZeroCase_v5.4.10.zip / Build 382 / SHA-256 0d735eda28d4e5e66b081b13e82b3a625bb93a7c6ba76d4746b4d025728d006b / 186,023,748 bytes。
- 實機證據：使用者提供兩段 Android content:// 錄影；確認玩家 HP 正負浮字中心偏右，敵人受傷數字未固定於敵人頭頂。
- 玩家 HP 浮字：anchor 由 `#cHpAnchor`（愛心＋HP 整組）縮小為 `#cHp`（HP 數字），因此固定在 `200/200` 數字中央上方；既有顏色、實際 HP 差額與 1.8 秒動畫不變。
- 敵人傷害浮字：由棋盤格中心固定 `-42/-62` 像素偏移，改為目標格內 `.enemyUnit` 立繪／unit 的 top-center；以水平置中 transform 顯示並向上淡出。
- 不修改傷害、命中、回血、AP、敵人 AI、地圖、物品、存檔或 save schema 14。
- 新增 `scripts/test-v5.4.11-combat-float-anchors.js` 鎖定兩個實機定位根因。
- 發布前驗證：178／178 接手必要 Node 命令通過；267 個 JS 語法、runtime owner 5／53、81 standalone、版本與 SHA 閘門通過。
