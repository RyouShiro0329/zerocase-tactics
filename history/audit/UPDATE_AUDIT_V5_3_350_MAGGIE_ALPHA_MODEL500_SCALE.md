# ZeroCase v5.3.350 更新稽核｜麥琪透明立繪與 Model 500 特效尺度

- 正式基準：ZeroCase_v5.3.349.zip。
- 使用者授權修正 CURRENT_HANDOFF 的不存在 v5.3.313 測試引用，並修正 v5.3.312 舊規格測試，使其驗證現行 100% contain 門規格。
- 麥琪：替換 game-runtime 正式 PLAYER_PORTRAITS 內嵌 PNG，使用 RGBA 真透明重繪圖；不變更角色數值、技能、配裝或存檔 schema。
- Model 500：僅修改 js/weapons/model500-effects.js 視覺尺寸，對齊 FAL 的 0.82／0.72／0.74 格尺度；玩法數值與事件流程不變。
- 新增專項回歸 scripts/test-v5.3.350-model500-maggie-portrait.js。
- standalone 由 scripts/build-standalone.js 正式重建，不手改內嵌模組。
- Android content://、手機觸控、實際音效與動畫仍需實機驗收。

## 差異與發布前驗證
- v5.3.349 母檔：1062 檔／232 JS；本版 SHA 文件建立前：1065 檔／233 JS。
- 修改既有檔案：80；新增：3；刪除：0。除兩個功能 owner、已授權基準修正外，其餘變更為正式版本 metadata、既有目前版本斷言與 standalone 同步。
- 233 個 JS 語法通過；runtime owner 5／50 通過；standalone 80 模組同步；CURRENT_HANDOFF 149 條非 release 唯一 node 命令通過。
