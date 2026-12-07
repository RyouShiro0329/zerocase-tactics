# ZeroCase v5.3.200 更新稽核

- 正式母檔：`ZeroCase_v5.3.199.zip`。
- 根因：拾取戰利品後直接移除陣列項目，但畫面按鈕仍保留舊索引；依序拾取時會跳過約一半項目，後段按鈕也會指向不存在的索引。
- 修正：成功拾取後立即從目前 `S.combatLoot` 重建戰利品列與索引；不再只停用舊按鈕。
- `js/inventory/inventory-grid.js` 新增 `ZERO_CASE_INVENTORY_SLOTS` 公開 API，作為 20 格容量判定 owner。只有新占格道具且沒有空格時才阻止拾取；既有堆疊、彈藥池與獨立醫療處置不受空格阻擋。
- 戰利品清單加入手機垂直捲動；勝利與逃離頁面加入「查看背包」，背包為唯讀檢查模式，關閉後返回原戰利品頁面。
- 未修改戰利品生成、掉落率、道具效果、戰鬥數值或存檔 schema。
- 新增回歸測試 `scripts/test-v5.3.200-combat-loot-inventory.js`。
- standalone 由正式來源重新建置，共 54 個模組。
- 差異稽核：v5.3.199 的 291 個既有檔案中，278 個保持不變、13 個為本次預期修改、0 個非預期修改、0 個刪除；本版新增 5 個必要檔案。
- 修改既有檔案：`ARCHITECTURE.md`、`CURRENT_HANDOFF.md`、`DEVELOPMENT_RULES.md`、`build/runtime-owners.json`、`build/standalone-modules.json`、`index.html`、`js/core/game-runtime.js`、`js/core/module-manifest.js`、`js/core/runtime-health.js`、`js/inventory/inventory-grid.js`、`js/save/save-system.js`、`scripts/test-v5.3.196-item-registry.js`、`scripts/test-v5.3.199-runtime-health-item-registry.js`。
- 新增檔案：`BUILD_VERSION_V5_3_200.txt`、`UPDATE_AUDIT_V5_3_200_COMBAT_LOOT_INVENTORY.md`、`scripts/test-v5.3.200-combat-loot-inventory.js`、`SHA256SUMS_v5.3.200.txt`、`SHA256SUMS_v5.3.200.txt.sha256`。
- 未實測：Android `content://`、手機觸控捲動、背包開關、音效、動畫與完整實機遊戲流程。
