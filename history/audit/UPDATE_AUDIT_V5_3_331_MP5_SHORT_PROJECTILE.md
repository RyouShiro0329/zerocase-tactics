# ZeroCase v5.3.331 更新稽核 — MP5 五連發與短彈丸 VFX

## 母檔與前置驗證
- 唯一母檔：`ZeroCase_v5.3.330.zip`。
- 母檔 ZIP SHA-256：`638d4578d480f30dd0fda75afb31fa83b2c4ca69df9debbcec5e8e72c72dc160`；177,685,664 bytes。
- fresh extract：941 檔／209 JS／76 standalone modules。
- 母檔內部 SHA：939／939 通過；發布版本一致性、runtime owner 5 event scopes／47 critical APIs、standalone 76 模組同步均通過。
- `CURRENT_HANDOFF.md` 既有門／MP5 測試檔名錯字已由使用者明確授權修正；修改前以實際存在的 v5.3.328 測試執行，並額外執行 v5.3.330 projectile 專項，共 128／128 通過。
- 母檔完整 941 檔 SHA 基準快照另存於工作環境，供逐檔差異比對；未放入專案成品。

## 本版修改
- MP5 固定 burst 由 3 發改為 5 發；正式 `fireMode='burst5'`、`burstSize=5`。
- MP5 每發傷害改為 29～41（35±6），仍逐發獨立命中與逐發獨立傷害。
- 彈匣不足 5 發時只射剩餘 4／3／2／1 發；30 發彈匣、射程 6、距離命中率與 95ms cadence 不變。
- `playMp5BurstFx()` 最多依實際 shots 建立 5 顆 projectile，只使用 `pistol_bullet` 第 1 幀並裁切中央短彈頭／短尾，避免後續長 tracer 幀重疊形成長光帶。
- 貝瑞塔 `playGunFx()`、MP5 專用 SFX／reload／9mm casing 素材、LOS、高地、手傷、背包、共用備彈、各武器獨立 loaded magazine、save schema 12 均不改。
- 戰鬥紀錄維持「命中 X 發，造成 Y 傷害」；死亡後的後續既定發射可維持耗彈／VFX，但不計入命中數。

## Owner 與資料流
- MP5 戰鬥數值 canonical owner：`js/weapons/weapon-registry.js`。
- canonical cinematic 玩家攻擊：`js/combat/cinematic-camera.js`，只消費 Registry 的 burst／damage／hit chance／cadence。
- fallback 玩家攻擊與 MP5 VFX：`js/core/game-runtime.js`。
- standalone：`build/standalone-modules.json`＋`scripts/build-standalone.js` 生成根目錄 `index.html`。
- save schema 維持 12，僅遊戲版本 metadata 升為 v5.3.331。

## 差異稽核
- SHA 文件建立前：944 檔／210 JS／76 standalone modules。
- 相較母檔基準：既有檔案修改 60、新增 3、刪除 0；新增正式 SHA 清單及其校驗檔後預期為 946 檔，新增總數 5。
- 功能直接修改：`js/weapons/weapon-registry.js`、`js/combat/cinematic-camera.js`、`js/core/game-runtime.js`。
- 文件／版本／owner／standalone metadata 同步：`ARCHITECTURE.md`、`CURRENT_HANDOFF.md`、`DEVELOPMENT_RULES.md`、`build/runtime-owners.json`、`build/standalone-modules.json`、`index.html`、`js/audio/door-sfx.js`、`js/audio/mp5-sfx.js`、`js/core/module-manifest.js`、`js/core/runtime-health.js`、`js/crafting/recipe-registry.js`、`js/enemies/enemy-registry.js`、`js/exploration/region-system.js`、`js/items/item-registry.js`、`js/save/save-system.js`，並同步既有正式版本／MP5 規格斷言測試。
- 新增：`BUILD_VERSION_V5_3_331.txt`、本稽核、`scripts/test-v5.3.331-mp5-short-projectile.js`；發布時再新增 `SHA256SUMS_v5.3.331.txt` 與 `.sha256`。
- 既有檔案刪除：0；母檔 941 個既有檔案全部保留。

## 封裝前驗證
- CURRENT_HANDOFF 功能回歸：127／127 PASS。
- 全部 JS 語法：210／210 PASS。
- standalone 內嵌 bundled JS 語法：76／76 PASS。
- runtime owner：5 event scopes／47 critical APIs PASS。
- standalone module sync：76／76 PASS。
- `node scripts/check-version-consistency.js`：v5.3.331 PASS。
- DOM 靜態 ID：145／145 唯一，重複 0；HTML 本地 `src`／`href` 遺失 0。
- v5.3.325～331 MP5 直接回歸均 PASS；v5.3.331 專項鎖定 burst5、29～41／發、5／4／3／2／1 projectile、95ms 與 Beretta VFX 不變。
- 背包、裝備、醫療、負面狀態、戰鬥、移動、AI、射程、LOS、地圖、存檔／讀檔、舊存檔相容性由 CURRENT_HANDOFF 全套 127 條回歸覆蓋並全部通過。

## 正式發布閘門
- 正式 SHA 清單、其獨立校驗檔、`--release --target-zip=ZeroCase_v5.3.331.zip`、完整 ZIP、fresh extract 與保存後重新取得 ZIP 的 bytes／SHA 比對，必須在本文件內容固定後執行；最終實際結果以交付回報為準。
- 正式版本來源必須一致：ZIP 目標檔名、BUILD_VERSION、CURRENT_HANDOFF、module manifest、standalone manifest、standalone `index.html`、最新 audit、SHA 清單均為 v5.3.331。

## 未實機測試
- Android `content://`。
- 手機五連發 projectile 大小、裁切、亮度與 95ms 視覺辨識度。
- 實際喇叭音效／彈殼 timing、手機版面、觸控、地圖拖曳、長按／拖放與完整遊戲流程。
