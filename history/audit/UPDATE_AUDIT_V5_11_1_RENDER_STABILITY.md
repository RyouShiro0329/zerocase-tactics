# ZeroCase v5.11.1｜地形穩定與燃燒瓶尺寸正式稽核

- 唯一正式母檔：ZeroCase_v5.11.0.zip，164826491 bytes，SHA-256 21806d7f34eb59da6e771079fdd03c053cb397faec872cb9551adaa187123f90，已驗證 2186 筆正式 SHA、清單自身校驗、ZIP CRC、Parent 與 Build；本版 PATCH Build451，發布時間 2026-10-22T20:57:44+08:00（Asia/Taipei）。
- 範圍：css/phaser-terrain.css、js/terrain/phaser-terrain.js（同一既有 Phaser 地形 owner 的畫布黏附），js/core/game-runtime.js（Molotov 外觀尺寸）。未修改相機、戰鬥結算、存檔或編輯器；僅必要發布身分與測試版號同步。
- 原版實際 Chromium 144 手機尺寸與 DPR 2/3 立即捲動後會讓畫布相對 viewport 偏移 420/530 px；新版 scroll task 同幀仍在原定位，先紅後綠。單一地形層 DOM 及 Phaser 原圖樣保留。
- 新回歸：node scripts/test-v5.11.1-render-stability.js；原 ZIP 3 組失敗，新 ZIP 3 組通過，25+8 幀與單次傷害不變。新增永久必要測試；其他舊測試只同步新版 registry/manifest 版本期待。
- 改善限於影片反映的畫面穩定性與燃燒瓶比例，不重建角色／地圖／UI。正式第三方 Phaser3.90.0、HTTP 唯一入口、84 JS／72 CSS 與原圖及音訊原 bytes 保留。
- 實際瀏覽器採本機 Chromium + 原始 Phaser 與遊戲程式碼注入 about:blank 執行；宿主 URL 管制封鎖真正 HTTP 遊戲導覽，因此外部 HTTP 冷啟動、Android 實機畫質／觸控／聲音均未測試，不得將注入測試冒充正式網頁冷啟動。詳見 docs/render-stability-v5.11.1/validation.json。
- 正式發布需通過正式 scripts/package-release.py 自動的全檔 SHA、驗證清單、版本／owner／manifest、一切 CURRENT_HANDOFF 必要測試與新 ZIP 重解壓完整驗證。失敗不得以此稽核自稱發布成功。
