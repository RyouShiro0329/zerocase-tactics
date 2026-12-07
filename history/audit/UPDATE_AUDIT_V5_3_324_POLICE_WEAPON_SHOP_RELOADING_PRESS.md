# ZeroCase v5.3.324 更新稽核：警察局／武器店／裝填器帶回

## 基準
- 母檔：`ZeroCase_v5.3.323.zip`
- 母檔 SHA-256：`9c2ff9b036753303d2bf06d0d9714f1fa527ff0389c0ea0cf70d77227610309b`
- 母檔：899 檔／200 JS／74 standalone modules。
- 正式 SHA、版本一致性、runtime owner、standalone 與 CURRENT_HANDOFF 119 條必要回歸於修改前通過。

## 本版需求
1. 建立街區 → 警察局 → 武器店情報解鎖鏈。
2. 武器店後場正式放置 `ammo_reloading_press`。
3. 關鍵設備必須經過「攜帶中 → 回安全屋登記 → 工作台安裝」，不能拾取瞬間永久解鎖。
4. 保持 Tier 1 配方、武器取得與禁止強化彈規則不變。

## 實作
- Region System 新增警察局大廳／紀錄室、武器店店面／後場工作區 authored map，並新增通用 `world_theme_unlock` 與 `key_equipment_carry` 調查獎勵處理。
- World Links 將 `street_police`、`police_weapon_intel` 標記為已實作。
- Safehouse State 新增 `keyEquipment.carried`、`carryKeyEquipment()`、`secureCarriedKeyEquipment()`、`isKeyEquipmentCarried()`。
- Safehouse 開啟時才將 carried 設備轉為 recovered；仍需工作台安裝。
- Save schema 10 → 11，舊存檔補空 `carried`，保留既有資料。
- `ammo_reloading_press` registry metadata 記錄正式來源 `weapon_shop / weapon_shop_back / weapon_shop_press`。

## 明確未修改
- 9×19mm 與 12 號霰彈配方成本／產量。
- 武器傷害、射程、命中、敵人數值。
- FAL／其他新武器與 Tier 2／3 實際彈種。
- 完整武器 crafting 禁令與「不以單純傷害強化彈作為進度」規則。
- 既有旅館／安全屋／儲物箱／五槽存檔／匯入匯出操作。

## 實機限制
Android `content://`、手機觸控、實際地圖視覺與完整探索撤出流程需玩家實機驗收。
## 發布前驗證
- 正式 SHA 文件建立前：902 檔／201 JS／74 standalone modules。
- 相較 v5.3.323 基準快照：既有檔案變更 69、新增功能／版本檔 3、刪除 0；`assets/` 變更 0。
- 201 個 JavaScript source syntax 全部通過。
- 74 段 standalone bundled module syntax 全部通過。
- runtime owner 檢查通過：5 event scopes／47 critical APIs。
- standalone 74 modules 同步檢查通過。
- CURRENT_HANDOFF 接手必做 120 條回歸全部通過。
- 警察局／武器店 authored map 的入口、出口、調查點與固定敵人格均通過專項可達性／碰撞檢查。
- save schema 11 migration 專項通過：schema 10 舊檔補空 `carried`，既有 recovered／installed 保留。
- 正式 SHA 文件完成後：904 檔／201 JS／74 standalone modules；完整專案新增 5 檔、刪除 0。
