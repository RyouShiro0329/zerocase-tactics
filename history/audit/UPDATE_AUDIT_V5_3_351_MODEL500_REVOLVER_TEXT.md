# ZeroCase v5.3.351 更新稽核｜Model 500 左輪文字一致性

- 正式基準：ZeroCase_v5.3.350.zip。
- Model 500 主要目標命中紀錄移除「終端命中」，改用一般槍械「命中」；穿透次要目標仍保留「穿透命中」。
- Model 500 戰鬥狀態改顯示「彈輪／備用彈輪」；其他槍械維持原文字。
- Model 500 戰鬥與背包換彈訊息改用「彈輪」；其他彈匣式槍械不變。
- 不修改傷害、命中率、射程、容量、備彈、行動值、穿透規則、音效、VFX、角色、地圖、背包格位或 save schema。
- 新增 scripts/test-v5.3.351-model500-revolver-text.js；刪除 0。
- standalone 由 scripts/build-standalone.js 正式重建，不手改內嵌模組。
- Android content://、手機觸控與實際畫面仍需實機驗收。

## 差異與驗證
- v5.3.350 母檔：1067 檔／233 JS；v5.3.351 正式內容：1072 檔／234 JS。
- 修改既有檔案 79；新增 5；刪除 0。功能實質修改 owner 僅 js/core/game-runtime.js 與 js/terrain/terrain-assets.js；其餘既有變更為正式版本 metadata、目前版本斷言與 standalone 同步。
- CURRENT_HANDOFF 151 條唯一 node 命令全數通過；runtime owner 5／50、standalone 80 模組同步、全部 JS 語法、版本一致性與 SHA-256 完整性通過。
