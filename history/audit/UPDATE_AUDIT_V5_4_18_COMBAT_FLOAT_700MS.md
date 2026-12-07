# v5.4.18 更新稽核｜戰鬥浮字 0.7 秒

- 功能修改：`js/core/game-runtime.js`、`js/combat/cinematic-camera.js`。
- 玩家回血／受傷與敵人受傷浮字由 1200ms 統一縮短為 700ms；角色頭頂 anchor、字級、顏色與逐發命中節奏不變。
- cinematic `HIT_PAUSE_MS` 同步為 700ms；既有共用 float settle barrier 與 pending-death sequence commit 保留，死亡仍只在整段攻擊完成後提交。
- 動態血條、霰彈聚合、傷害、命中、彈藥、AP、AI 與 save schema 14 不變。
- 新增 `scripts/test-v5.4.18-combat-float-700ms.js`；合法更新舊 timing 回歸中的 1200ms 斷言為 700ms 新契約。
- Android `content://` 實際 0.7 秒動畫觀感未測試。
- 封裝前：CURRENT_HANDOFF 接手必要 Node 命令 185/185 通過；274 個 JS 語法、runtime owner 5/53、81 standalone、版本一致性與完整 SHA 依正式發布閘門驗證。
