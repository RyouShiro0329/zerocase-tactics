# ZeroCase v5.3.326 更新稽核 — MP5 橫向占格／麥琪測試配裝

## 基準
- 母檔：`ZeroCase_v5.3.325.zip`
- 母檔 SHA-256：`f8365ee0f8daa3c02ef7c69c0b2d9d862ee8e1294c51e04521541696b2ca7d0f`
- 修改前：909 檔／202 JS／74 standalone modules。
- 修改前內部 SHA、版本／owner／standalone 與 CURRENT_HANDOFF 124 條唯一必要命令全部通過。

## 本次指定修改
- MP5 背包尺寸維持並鎖定為橫向 2×1，與雷明頓 870 相同。
- 麥琪新遊戲背包加入一把測試用 MP5；MP5 初始槍內 30 發，仍由雷明頓 870 作為預設裝備槍。
- 舊存檔不得因本版讀檔而自動獲得 MP5。
- MP5 其他玩法與數值不變；專用音效等待使用者提供正式下載檔後另版接入。

## 測試
- 新增 `scripts/test-v5.3.326-mp5-maggie-loadout.js`。
- 既有檔案修改 53 個：功能／文件／metadata／standalone 15 個為 `ARCHITECTURE.md`, `CURRENT_HANDOFF.md`, `DEVELOPMENT_RULES.md`, `build/runtime-owners.json`, `build/standalone-modules.json`, `index.html`, `js/core/game-runtime.js`, `js/core/module-manifest.js`, `js/core/runtime-health.js`, `js/crafting/recipe-registry.js`, `js/enemies/enemy-registry.js`, `js/exploration/region-system.js`, `js/items/item-registry.js`, `js/save/save-system.js`, `js/weapons/weapon-registry.js`；另有 38 個既有回歸測試同步目前正式版本字串或麥琪 starter loadout 斷言。
- 新增檔案 5 個（含正式 SHA 文件）：`BUILD_VERSION_V5_3_326.txt`、`UPDATE_AUDIT_V5_3_326_MP5_TEST_LOADOUT.md`、`scripts/test-v5.3.326-mp5-maggie-loadout.js`、`SHA256SUMS_v5.3.326.txt`、`SHA256SUMS_v5.3.326.txt.sha256`；刪除 0。
- 發布前：122 條回歸、runtime owner（5 event scopes／47 critical APIs）、74 模組 standalone 同步、203 個 JS 語法、74 段 standalone 內嵌 JS 語法、DOM ID 與本機資源路徑檢查全部通過。
- 正式 SHA、ZIP SHA／位元組、fresh re-extract 與持久保存後重驗結果於封裝完成後補齊。
