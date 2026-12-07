# ZeroCase v5.3.339 更新稽核｜槍械玩家說明統一

- 正式母檔：`ZeroCase_v5.3.338.zip`。
- 功能修改僅限玩家可見槍械物品說明：貝瑞塔 92F、HK MP5、FN FAL、雷明頓 870 統一顯示彈藥、容量、射擊模式、裝填模式。
- 已從玩家說明移除傷害、獨立命中／傷害判定等內部資訊。
- Weapon Registry 與戰鬥 owner 的傷害、命中率、射程、連發 cadence、彈藥／裝填規則均保留，不調整遊戲平衡。
- 新增 `scripts/test-v5.3.339-firearm-player-descriptions.js`。
- 既有檔案不刪除；standalone 由正式 builder 重建。
- Android `content://`、手機畫面、觸控、音效、動畫及完整遊戲流程未實機測試。
