# ZeroCase v5.3.202 更新稽核

- 正式母檔：`ZeroCase_v5.3.201.zip`；修改前 301 個檔案、70 個 JS，SHA-256 與全部基準測試通過。
- 武器維持單件所有權且不可堆疊；背包卡片與近戰詳情不再顯示「1 把」「1 副」等數量文字。槍械詳情仍保留槍內與備用彈藥資訊。
- 首次背包排列改為武器優先：麥琪依序為橫向兩格雷明頓 870、貝瑞塔 92F、冠軍指虎；了白則為貝瑞塔 92F、野戰軍刀。玩家後續拖曳結果不會被強制重排。
- 修正探索頁渲染順序：地點、移動與調查選項先渲染；背包格位暫時搬移隱藏計數節點時，以可選節點更新避免整個 `render()` 中斷。
- 未改武器／彈藥數值、角色初始內容、戰鬥規則、醫療、負面狀態、地圖、事件 owner 或存檔 schema。
- 新增 `scripts/test-v5.3.202-inventory-exploration.js`；standalone 由 54 個正式模組重新建置。
- 差異稽核：v5.3.201 的 301 個既有檔案中，289 個保持不變、12 個為本次預期修改、0 個非預期修改、0 個刪除；本版新增 5 個必要檔案。完成 SHA 文件後共 306 個檔案、71 個 JS。
- 修改既有檔案：`ARCHITECTURE.md`、`CURRENT_HANDOFF.md`、`DEVELOPMENT_RULES.md`、`build/runtime-owners.json`、`build/standalone-modules.json`、`index.html`、`js/core/game-runtime.js`、`js/core/module-manifest.js`、`js/inventory/inventory-grid.js`、`js/items/item-registry.js`、`js/save/save-system.js`、`scripts/test-v5.3.196-item-registry.js`。
- 新增檔案：`BUILD_VERSION_V5_3_202.txt`、`UPDATE_AUDIT_V5_3_202_INVENTORY_EXPLORATION.md`、`scripts/test-v5.3.202-inventory-exploration.js`、`SHA256SUMS_v5.3.202.txt`、`SHA256SUMS_v5.3.202.txt.sha256`。
- 刪除檔案：0；非預期修改：0。
- Android `content://`、手機觸控、拖放、音效、動畫與完整實機流程仍需使用者實機驗證。
