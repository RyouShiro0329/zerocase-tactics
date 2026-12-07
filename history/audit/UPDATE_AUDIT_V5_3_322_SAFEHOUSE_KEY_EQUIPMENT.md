# ZeroCase v5.3.322 更新稽核 — 藏身處關鍵設備／彈藥製作門檻骨架

## 基準
- 唯一母檔：`ZeroCase_v5.3.321.zip`。
- 母檔 ZIP SHA-256：`868b98c4fde7fcf0a055466000cd1a8baf92cb1919752f767c9ec08006770676`。
- 母檔：887 檔／196 JS／72 standalone modules。
- 母檔 SHA、版本一致性、runtime owner、standalone 同步與 CURRENT_HANDOFF 117 條接手測試全部通過。

## 本版範圍
- 建立藏身處關鍵設備 Registry 與「取得／安裝」持久狀態。
- 第一項設備為 `ammo_reloading_press`（手動彈藥裝填器），固定為探索取得，不能由普通材料替代。
- 9×19mm／12 Gauge 配方增加裝填器安裝門檻。
- 工作台 UI 顯示設備進度並提供已取得設備的安裝入口。
- 製作系統明確禁止完整 firearm／melee weapon 作為輸出；FAL 等武器繼續由探索／戰利品／劇情取得。
- save schema 9 → 10，新增舊檔 migration；`.zcsave` export format 維持 1。
- 本版不決定裝填器實際地圖掉落、不決定彈藥材料成本與批量、不新增 craft executor、不新增武器或調整武器數值。

## 預期功能檔
- `js/safehouse/safehouse-upgrade-registry.js`（新增）
- `js/safehouse/safehouse-state.js`
- `js/crafting/recipe-registry.js`
- `js/safehouse/safehouse-controller.js`
- `js/core/modular-core-v4.js`
- `js/save/save-system.js`
- `js/core/runtime-health.js`
- `build/standalone-modules.json`
- `build/runtime-owners.json`
- `js/core/module-manifest.js`
- 正式版本 metadata／文件／standalone／目前版本斷言測試

## 驗證
- 正式 SHA 文件建立前：891 檔／198 JS／73 standalone modules。
- 相較 v5.3.321 基準快照：既有檔案變更 63、新增 4、刪除 0；新增僅為 BUILD_VERSION、更新稽核、關鍵設備 Registry 與 v5.3.322 專項測試。
- 63 個既有變更皆屬本版功能、save schema 10、正式 manifest／owner／版本文件、generated standalone 與「目前版本／目前 schema／standalone 數」回歸斷言同步；assets 目錄無變更。
- 198 個 JS source syntax 全部通過；standalone `index.html` 73 個 script block syntax 全部通過。
- `node scripts/check-runtime-owners.js`：5 event scopes／46 critical APIs，通過。
- `node scripts/build-standalone.js --check`：73 modules，同步通過。
- `node scripts/check-version-consistency.js`：v5.3.322 通過；正式 SHA 建立後再執行 `--release --target-zip=ZeroCase_v5.3.322.zip`。
- CURRENT_HANDOFF「接手前必做」共 118 條 `node scripts/test-*.js` 命令，全部通過；`scripts/test-v5.3.322-safehouse-key-equipment.js` 包含關鍵設備取得／安裝、彈藥配方門檻、完整武器輸出阻擋、schema 9→10 migration、工作台 UI／router／manifest 契約。
- 候選正式 ZIP 建立後 fresh re-extract：893 檔／198 JS／73 modules，根目錄 `index.html` 79,923,698 bytes；內部 SHA 891 entries、release version gate、runtime owner、standalone 同步、198 JS syntax、73 script syntax、118 條接手測試全部通過。最終文件／SHA 重封裝後再做一次 fresh re-extract 驗證。

## 實機限制
- Android `content://` 的工作台實際版面與觸控未在本環境實機執行。
- 本版正常玩家流程尚無正式 `ammo_reloading_press` 地圖掉落，因此只驗證資料層／安裝 API／UI 契約，不宣稱可在目前兩張已實作地圖取得設備。
