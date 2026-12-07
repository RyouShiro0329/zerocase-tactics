# ZeroCase v5.3.325 更新稽核 — HK MP5 三連發衝鋒槍

## 基準與範圍
- 唯一母檔：`ZeroCase_v5.3.324.zip`；SHA-256 `46fe462efcdaa4192a6b9100bda3a454cdd3b93466cd341140f68ce1be32e382`；176,939,413 bytes。
- fresh extract：904 檔／201 JS／74 standalone modules；母檔 SHA 清單 902／902、版本一致性、runtime owner、standalone 與 120 條 CURRENT_HANDOFF 基準測試皆通過後才開始修改。
- 本版只處理 HK MP5；FAL、S&W Model 500、Model 70 不在本版修改。

## MP5 正式規格
- `HK MP5 衝鋒槍`，玩家可用，2×1 背包占格，30 發彈匣，射程 6。
- 只有三連發，沒有單發模式；彈匣剩 1～2 發時只射剩餘彈數。
- 每發獨立命中與傷害；每發 26～34。1～6 格每發命中率：95%／88%／78%／65%／50%／35%。
- 三連發 VFX 使用既有正式槍械特效並以 95ms 間隔起射；戰鬥紀錄顯示命中發數／實際射出發數。
- 母檔無 MP5 專用槍聲與裝填聲，本版不以貝瑞塔音效假冒。

## 彈藥、裝填、背包與取得
- `weaponAmmo.mp5` 只保存 MP5 已裝彈量；Weapon Registry 以 `reserveKey=pistol` 讓 MP5 與貝瑞塔共用同一 9×19mm 備彈池，兩把槍的槍內彈量互不覆蓋。
- 9×19mm Item 與 Tier 1 配方顯示名稱改為「9×19mm 彈藥」；既有成本與產量完全不變：火藥 ×1＋金屬零件 ×1 → 5 發。
- MP5 換彈必須有 30 發備彈；換入滿彈匣，原彈匣餘彈不回收；戰鬥中耗 1 次行動。
- 武器店後場 109 格新增一次性 MP5 槍架：取得 MP5 與槍內 30 發，不額外給備彈。出生點至 109 格可達。若背包沒有 2×1 空間，不會把調查永久消耗；整理背包後可重試。

## 存檔相容性
- save schema `11 → 12`。schema 0～11 仍依既有 migration 順序遷移；schema 11 舊檔只新增空 MP5 彈匣狀態，不授予 MP5。
- 既有貝瑞塔／870 槍內彈量與備彈、背包、裝備、醫療、負面狀態、安全屋、世界進度及匯出／匯入格式保留。

## Owner 與資料流
- Weapon Registry：MP5 數值、彈藥 key／reserve key、命中率、裝備槍械選項。
- Item Registry：MP5 背包定義與共用 9×19mm 投影。
- Game Runtime：當前武器彈藥鏡像、換彈與 fallback 三連發。
- Cinematic Camera：正式戰鬥三連發動畫／命中／傷害結算。
- Save System：schema 12 與向後遷移。
- Region System：武器店 MP5 取得與背包滿時可重試。
- 沒有建立第二套 owner；敵方武器／AI 數值未改。

## 差異稽核
- 既有檔案修改：66；其中非測試 19：`ARCHITECTURE.md`、`CRAFTING_SAFEHOUSE_CONTRACT.md`、`CURRENT_HANDOFF.md`、`DEVELOPMENT_RULES.md`、`WORLD_DESIGN.md`、`build/runtime-owners.json`、`build/standalone-modules.json`、`index.html`、`js/combat/cinematic-camera.js`、`js/core/game-runtime.js`、`js/core/module-manifest.js`、`js/core/runtime-health.js`、`js/crafting/recipe-registry.js`、`js/enemies/enemy-registry.js`、`js/exploration/region-system.js`、`js/inventory/inventory-grid.js`、`js/items/item-registry.js`、`js/save/save-system.js`、`js/weapons/weapon-registry.js`。
- 既有回歸測試同步修改：47：`scripts/test-v5.3.193-save-system.js`、`scripts/test-v5.3.194-weapon-registry.js`、`scripts/test-v5.3.195-enemy-registry.js`、`scripts/test-v5.3.196-item-registry.js`、`scripts/test-v5.3.199-runtime-health-item-registry.js`、`scripts/test-v5.3.201-inventory-weapons.js`、`scripts/test-v5.3.202-inventory-exploration.js`、`scripts/test-v5.3.207-predator.js`、`scripts/test-v5.3.208-breacher.js`、`scripts/test-v5.3.209-breacher-armor.js`、`scripts/test-v5.3.210-devourer.js`、`scripts/test-v5.3.211-devourer-armor.js`、`scripts/test-v5.3.212-devourer-tank.js`、`scripts/test-v5.3.213-harvester.js`、`scripts/test-v5.3.214-incubator.js`、`scripts/test-v5.3.215-incubator-asset-text.js`、`scripts/test-v5.3.216-human-tactics.js`、`scripts/test-v5.3.217-human-survival.js`、`scripts/test-v5.3.218-human-coordination.js`、`scripts/test-v5.3.222-armed-raiders.js`、`scripts/test-v5.3.224-encounter-confirm.js`、`scripts/test-v5.3.227-encounter-lore.js`、`scripts/test-v5.3.228-encounter-lore-cleanup.js`、`scripts/test-v5.3.229-persistent-regions.js`、`scripts/test-v5.3.230-interaction-connectors.js`、`scripts/test-v5.3.232-world-exploration.js`、`scripts/test-v5.3.237-release-layout.js`、`scripts/test-v5.3.242-exploration-viewport.js`、`scripts/test-v5.3.265-world-state-runtime.js`、`scripts/test-v5.3.266-crafting-safehouse-contract.js`、`scripts/test-v5.3.267-crafting-safehouse-data.js`、`scripts/test-v5.3.269-safehouse-storage.js`、`scripts/test-v5.3.270-material-sources.js`、`scripts/test-v5.3.271-district-exploration.js`、`scripts/test-v5.3.273-safehouse-street-escape.js`、`scripts/test-v5.3.275-escape-memo-cues-safehouse-bag.js`、`scripts/test-v5.3.284-quick-test.js`、`scripts/test-v5.3.285-safehouse-item-modal.js`、`scripts/test-v5.3.296-medical-items.js`、`scripts/test-v5.3.316-hotel-3f-authored-map.js`、`scripts/test-v5.3.318-hotel-furniture-label-layer.js`、`scripts/test-v5.3.319-save-slots.js`、`scripts/test-v5.3.320-save-export-import.js`、`scripts/test-v5.3.321-ui-cleanup-settings-save.js`、`scripts/test-v5.3.322-safehouse-key-equipment.js`、`scripts/test-v5.3.323-ammo-crafting-tier.js`、`scripts/test-v5.3.324-police-weapon-shop-reloading-press.js`。
- 新增：`BUILD_VERSION_V5_3_325.txt`、`UPDATE_AUDIT_V5_3_325_MP5.md`、`scripts/test-v5.3.325-mp5.js`、`SHA256SUMS_v5.3.325.txt`、`SHA256SUMS_v5.3.325.txt.sha256`。
- 刪除：0。母檔 904 檔全部保留；SHA 文件建立前 907 檔，建立後 909 檔；JS 201 → 202；standalone 74 不變。

## 驗證
- `node scripts/test-v5.3.325-mp5.js`：通過。
- CURRENT_HANDOFF 必要回歸：121／121 通過。
- 全部 JS 語法：202／202 通過。
- standalone bundled JS 語法：74／74 通過。
- runtime owner：5 event scopes／47 critical APIs 通過。
- standalone：74 modules 同步通過。
- 版本一致性非發布模式：通過。
- DOM ID 重複：0；`index.html` 非 data/http 的本地 `src`／`href` 缺檔：0。
- 正式 SHA 清單：907／907 通過；`SHA256SUMS_v5.3.325.txt.sha256` 獨立校驗通過。
- 發布版版本一致性：`node scripts/check-version-consistency.js --release --target-zip=ZeroCase_v5.3.325.zip` 通過。
- 完整 ZIP 與保存後 fresh re-extract 於正式封裝完成後執行；只有重新取得保存後 ZIP 並完成相同驗證才可交付。

## 未實測／已知限制
- 未實測：Android `content://`、實際手機版面與觸控、地圖拖曳、長按／拖放、實際 MP5 三連發動畫節奏、實際音效播放、完整實機遊戲流程。
- MP5 專用槍聲／裝填聲實體素材尚未提供，因此本版沒有假借其他槍械音效。
- 下一版若處理 FAL，必須重新以本版正式 ZIP 為母檔並重新完成前置驗證；本版不預作 FAL gameplay。
