# ZeroCase v5.3.234 更新稽核

- 基準：`ZeroCase_v5.3.233.zip`。
- 依 Android `content://` 實機截圖修正世界探索棋盤只顯示單列：解除舊版 `.navOptions max-height:82px` 對世界地圖的裁切，探索視窗完整保留 5×5。
- standalone 世界衛星底圖改以 data URI 內嵌，避免 `content://` 相對資產載入失敗；`assets/exploration/world-map-satellite.png` 原始資產不刪除。
- 世界地圖仍為 10×10／100 格並可拖曳；未解鎖主題維持完全隱藏。
- 既有事件／調查頁保留，不修改事件 owner、旅館戰棋、戰鬥、背包、醫療、負面狀態、武器數值或存檔 schema。
- 未刪除任何既有檔案。
