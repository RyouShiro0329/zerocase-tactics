# ZeroCase v5.3.290 更新稽核 — 雷明頓 870 資產

- 母檔：`ZeroCase_v5.3.289.zip`。
- 將使用者提供的雷明頓 870 圖片收錄為 `assets/weapons/remington-870.jpg`，替換舊 `weaponImage`。
- `js/weapons/remington-870-assets.js` 改指向正式外部資產；`scripts/build-standalone.js` 由同一 JPEG 產生 standalone data URI。
- 不變更武器規則、戰鬥數值、彈藥、背包／儲物箱、save schema。
- 新增 `scripts/test-v5.3.290-remington-870-asset.js` 驗證模組路徑與 standalone bytes 一致。
