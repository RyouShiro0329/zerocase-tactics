# ZeroCase v5.4.10 更新稽核

- 基準：ZeroCase_v5.4.9.zip / Build 381 / SHA-256 69e69b8f383535c1450a393128a6844abbdb71435f64e940dfb29270a63b37a1 / 185,959,814 bytes。
- 母檔已知異常：CURRENT_HANDOFF 正式基準殘留 Build 380／Parent v5.4.7；本版依使用者明確授權修復，未將該項修改前檢查標示為通過。
- 發布鏈防呆：check-version-consistency 精確鎖定 CURRENT_HANDOFF `## 正式基準`，交叉比對 identity 的 current 與 parent version/build/ZIP/SHA/size。
- HUD：首次顯示戰鬥 HUD 前同步角色姓名；HP 正負浮字統一在愛心上方，1.55em、1.8 秒、慢速上飄淡出，支援複數實例；受傷使用實際 HP 損失紅色 -N，治療使用實際恢復綠色 +N。
- cinematic 與 runtime 玩家受傷路徑均接入同一 HP feedback owner；玩家棋盤格舊傷害 popup 移除，敵人傷害 popup 不變。
- save schema 14 與所有戰鬥／醫療數值不變。
