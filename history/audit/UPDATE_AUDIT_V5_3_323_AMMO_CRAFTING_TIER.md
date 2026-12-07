# ZeroCase v5.3.323 更新稽核 — Tier 1 彈藥製作／三級彈藥平台骨架

## 基準
- 唯一母檔：`ZeroCase_v5.3.322.zip`。
- 母檔 ZIP SHA-256：`ae81f631848bbbadfa48783b3ad7f5c66ea1a1c295d05d5c1c781496b4cd1e0a`。
- 母檔：893 檔／198 JS／73 standalone modules。
- 母檔 SHA、版本一致性、runtime owner、standalone 同步與 CURRENT_HANDOFF 118 條接手測試全部通過。

## 本版範圍
- Tier 1 彈藥正式可執行製作：9×19mm = 火藥×1＋金屬零件×1 → 5 發；12號霰彈 = 火藥×2＋金屬零件×1 → 3 發。
- 新增 `ZERO_CASE_CRAFTING` transaction owner；設備、Tier、配方、材料、背包容量全數 preflight 後才扣料／產出，失敗需保持資源不損失。
- 材料可由安全屋背包＋儲物箱共同供應；產出進玩家背包彈藥池。
- 正式資料化 Tier 1～3：Tier 1 常見手槍／霰彈、Tier 2 大口徑手槍、Tier 3 突擊步槍／戰鬥步槍／精準步槍。
- Tier 不是傷害升級；禁止單純 `+傷害` 的強化彈作為階級內容。Tier 2／3 未來仍需探索取得個別模具／裝填資料／配方文件。
- 完整槍械與近戰武器持續禁止 crafting output；FAL 等完整武器只由探索／戰利品／劇情取得。
- Item Registry 加入火藥材料投影；safehouse storage owner 增加 crafting transaction 所需的 `add()`／`consume()` API。
- save schema 維持 10；本版沒有新增持久欄位，也沒有新增武器、敵人、地圖掉落或戰鬥數值。

## 預期功能檔
- `js/crafting/crafting-system.js`（新增）
- `js/crafting/recipe-registry.js`
- `js/safehouse/safehouse-upgrade-registry.js`
- `js/safehouse/safehouse-state.js`
- `js/safehouse/storage-state.js`
- `js/safehouse/safehouse-controller.js`
- `js/items/item-registry.js`
- `js/save/save-system.js`（僅正式 gameVersion 5.3.323；schema 仍 10）
- `js/core/runtime-health.js`
- `build/standalone-modules.json`
- `build/runtime-owners.json`
- `js/core/module-manifest.js`
- 正式版本 metadata／文件／standalone／回歸測試

## 驗證
- 發布前工作目錄：897 檔／200 JS；standalone 74 modules。
- 相較 `ZeroCase_v5.3.322.zip`：既有檔案變更 57、新增 4、刪除 0；`assets/` 變更 0。
- 新增檔案：`BUILD_VERSION_V5_3_323.txt`、本更新稽核、`js/crafting/crafting-system.js`、`scripts/test-v5.3.323-ammo-crafting-tier.js`。
- 200 個專案 JS `node --check` 全部通過；standalone 74 個內嵌模組 script syntax 全部通過。
- `node scripts/check-runtime-owners.js`：5 event scopes／47 critical APIs，通過。
- `node scripts/build-standalone.js --check`：74 modules，同步通過。
- `node scripts/check-version-consistency.js`：`ZeroCase_v5.3.323` 一致，通過。
- CURRENT_HANDOFF `## 接手前必做` 共 119 條測試命令全部通過；v5.3.323 專項驗證 9mm ×5、12號 ×3、材料交易回滾、三級 metadata、禁止傷害升級彈與禁止武器 crafting 均通過。
- 正式 SHA／ZIP 與 fresh re-extract 驗證於封裝完成後再確認。

## 實機限制
- Android `content://` 的工作台實際版面、按鈕觸控與完整製作流程未在本環境實機執行。
- 本版仍沒有正式 `ammo_reloading_press` 地圖掉落；正常玩家需等後續探索鏈版本才能取得設備。
