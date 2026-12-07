# ZeroCase v5.3.203 更新稽核

- 基準：ZeroCase_v5.3.202.zip。
- 使用者授權例外：基準 `node scripts/build-standalone.js --check` 因目前執行環境逾時無法取得結果，允許繼續開發；該項不得虛報通過。
- 新增 `skill-registry.js`：技能資料唯一 owner；麥琪與了白各 3 分支／12 個專屬節點，加 4 個共通天賦。
- 新增 `skill-system.js`：技能學習、重置、冷卻、衍生 AP／體力與戰鬥 hook owner。
- 測試期角色直接 Lv.20／19 技能點；不含熟練度或技能 I/II/III。
- 存檔 schema 3：舊存檔遷移補入技能狀態並套用本測試版 Lv.20／19 點。
- 麥琪：貼身處決、本能反制、突破可實際施放；了白：精準射擊、快速射擊、架槍可實際施放。
- 不變：武器基礎 Registry 數值、敵人 Registry、地圖生成、背包、醫療與負面狀態規則。
- `scripts/test-v5.3.196-item-registry.js`、`scripts/test-v5.3.198-visibility.js` 僅同步正式 standalone 版本／模組總數斷言（5.3.203／56），未降低或移除原測試條件。
- `scripts/build-standalone.js` 將逐模組反覆複製 68MB HTML 改為單次重建，輸出規則、marker、順序與 `--check` 語意不變；使本環境原本逾時的正式發布閘門可在約 10 秒完成。
