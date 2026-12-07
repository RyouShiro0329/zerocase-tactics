# v5.4.17 更新稽核｜整段攻擊完成後才正式死亡

- 功能修改：`js/core/game-runtime.js`、`js/terrain/terrain-assets.js`、`js/combat/cinematic-camera.js`。
- 修正 v5.4.16 canonical 15×15 terrain renderer 仍以 `aliveEnemies()` 過濾 HP 0，造成 pending-death 敵人在逐發 render 時提前消失。
- 新增 transient visual projection，HP／血條可即時到 0，但圖標持續保留至最後浮字與 cinematic settle。
- 死亡音效、擊殺計數、戰利品與倒下紀錄統一在 settle 後 commit；player cinematic 僅 queue pending death。
- 新增 `scripts/test-v5.4.17-enemy-death-sequence-commit.js`；同步更新 v5.4.16 回歸以保護新 renderer 契約。
- save schema 維持 14；Android `content://` 實際動畫節奏未測試。
- 封裝前：CURRENT_HANDOFF 接手必要 Node 命令 184/184 通過；完整 JS 語法、owner、standalone、版本與 SHA 依正式發布閘門驗證。
