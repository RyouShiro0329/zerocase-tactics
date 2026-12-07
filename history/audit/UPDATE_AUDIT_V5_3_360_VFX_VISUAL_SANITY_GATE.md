# ZeroCase v5.3.360 更新稽核｜VFX 視覺異常永久發布閘門

- 基準：`ZeroCase_v5.3.359.zip`。
- 功能內容：新增 `scripts/test-v5.3.360-vfx-visual-sanity.js`，完整解碼普通近戰 blade／knuckle 12 幀 RGBA PNG，除資料完整性外檢查異常綠／青色像素集中比例。
- 永久化：測試列入 `CURRENT_HANDOFF.md` 接手前必做，並在 `DEVELOPMENT_RULES.md`、`ARCHITECTURE.md` 記錄發布契約。
- 不修改：VFX 圖片、戰鬥規則、傷害、命中、AP、射程、音效、AI、地圖、背包、醫療、負面狀態與存檔 schema。
- 新增檔案：`BUILD_VERSION_V5_3_360.txt`、本稽核、`scripts/test-v5.3.360-vfx-visual-sanity.js`；刪除 0。
- 差異稽核（SHA 文件建立前）：1114 檔／243 JS／81 standalone；相較 v5.3.359 既有檔案修改 63、新增 3、刪除 0。
