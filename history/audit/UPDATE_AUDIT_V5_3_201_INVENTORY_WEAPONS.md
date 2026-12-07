# ZeroCase v5.3.201 更新稽核

- 正式母檔：`ZeroCase_v5.3.200.zip`；修改前 296 個檔案、69 個 JS，SHA-256 與全部基準測試通過。
- 修正戰利品頁開啟背包後，同一個觸控手勢穿透並觸發醫療處置的問題；由既有 modal owner 隔離開啟手勢，未新增事件 owner。戰利品期間可整理／丟棄可丟棄物品，關閉後返回原頁繼續拾取。
- 新增武器所有權與背包 footprint：870 橫向 2 格且需同排連續空格，其餘指定武器與彈藥盒各 1 格。裝備武器仍留在背包。
- 了白：野戰軍刀、滿膛貝瑞塔、手槍彈 30 發。麥琪：冠軍指虎、滿膛貝瑞塔、滿膛 870、兩種備用彈各 30 發。
- 裝填：貝瑞塔在戰鬥中整匣更換並捨棄餘彈；870 戰鬥逐發。非戰鬥一次填滿，870 依填入發數間隔播放裝填音效。
- 道具分類保留為內部資料；背包預設顯示全部，未增加分類頁籤或「通關道具」標籤。
- 存檔 schema 2 → 3，舊存檔補入 `ownedItems` 並遷移舊角色近戰名稱；損毀存檔與一代備份回復規則維持。
- standalone 由正式模組重新建置，54 個模組；新增 `scripts/test-v5.3.201-inventory-weapons.js`。
- 差異稽核：v5.3.200 的 296 個既有檔案中，277 個保持不變、19 個為本次預期修改、0 個非預期修改、0 個刪除；本版新增 5 個必要檔案。完成 SHA 文件後共 301 個檔案、70 個 JS。
- 修改既有檔案：`ARCHITECTURE.md`、`CURRENT_HANDOFF.md`、`DEVELOPMENT_RULES.md`、`build/runtime-owners.json`、`build/standalone-modules.json`、`index.html`、`js/characters/character-detail.js`、`js/characters/maggie-intro-text.js`、`js/core/game-runtime.js`、`js/core/modular-core-v4.js`、`js/core/module-manifest.js`、`js/core/runtime-health.js`、`js/inventory/inventory-grid.js`、`js/items/item-registry.js`、`js/save/save-system.js`、`scripts/test-v5.3.193-save-system.js`、`scripts/test-v5.3.196-item-registry.js`、`scripts/test-v5.3.199-runtime-health-item-registry.js`、`scripts/test-v5.3.200-combat-loot-inventory.js`。
- 新增檔案：`BUILD_VERSION_V5_3_201.txt`、`UPDATE_AUDIT_V5_3_201_INVENTORY_WEAPONS.md`、`scripts/test-v5.3.201-inventory-weapons.js`、`SHA256SUMS_v5.3.201.txt`、`SHA256SUMS_v5.3.201.txt.sha256`。
- 刪除檔案：0；非預期修改：0。
- 未實測：Android `content://`、手機版面、實際觸控／拖放、音效、動畫及完整實機遊戲流程。
