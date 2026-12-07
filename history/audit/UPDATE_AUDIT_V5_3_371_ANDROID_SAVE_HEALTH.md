# ZeroCase v5.3.371 更新稽核｜Android 存檔模組載入誤判

- 母檔：`ZeroCase_v5.3.370.zip`；SHA-256 `bfd46f7ef093d72cf797c475f44861a2c84d22c3211810b995764c76c57552dd`；180,018,066 位元組。
- 使用者 Android `content://` 實機重現可見錯誤：「遊戲模組載入不完整：版本化存檔系統」。
- 根因：`js/core/runtime-health.js` 仍要求 `ZERO_CASE_SAVE_SYSTEM.schemaVersion===13`，而 v5.3.370 已正式升為 schema 14。Save System 本身有載入，屬 Runtime Health 誤判。
- 最小修正：保留 Runtime Health owner 與可見失敗機制，改為驗證 schema 為有效整數且至少 1，並要求 `save/load` API；不修改 schema 14、遷移或遊戲資料。
- 新增 `scripts/test-v5.3.371-runtime-health-save-schema.js`；修正前已實際失敗，修正後須通過。standalone 由正式 builder 同步。

## 發布前驗證與差異
- 母檔 fresh extract：1,180 檔／253 JS／81 standalone modules；本版完成後 SHA 清單納管 1,183 個非本版 SHA 檔案，總檔案 1,185、JS 254、standalone 81。
- 相較母檔：既有檔案修改 71、新增 5、刪除 0。直接功能修改僅 `js/core/runtime-health.js`；`index.html` 由正式 builder 生成，其餘既有變更為正式版本 metadata、文件與既有目前版本斷言同步。
- 新增：`scripts/test-v5.3.371-runtime-health-save-schema.js`、`BUILD_VERSION_V5_3_371.txt`、本稽核、`SHA256SUMS_v5.3.371.txt` 與獨立 `.sha256`。
- Runtime Health 回歸已先在未修正 v5.3.370 實際執行並失敗，修正後通過。
- CURRENT_HANDOFF 接手前必要 Node 命令：167／167 通過，0 失敗；254 個 JS 語法通過；Runtime owner 5 event scopes／53 critical APIs 通過；standalone 81 modules 同步通過。
- Android `content://` 最終實機啟動：未測試；需以 v5.3.371 由使用者實機重驗。其餘手機觸控、拖曳、聲畫完整流程：未測試。
