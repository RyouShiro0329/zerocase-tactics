# ZeroCase v5.4.3 更新稽核：根目錄歷史歸檔

## 母檔
- 唯一來源 `ZeroCase_v5.4.2.zip`；SHA-256 `9afb7f990c804c9012599681232f16e2480a6fd83051097773eb92d4b186aeff`；180690646 位元組；Version 5.4.2／Build 374。
- 新版 Version 5.4.3／Build 375；Parent 與 Release Identity 一致。

## 變更與白名單
- 原始 838 個歷史檔保留同名及同位元組：Build 201、Audit 219、Report 10、SHA 408。
- 歸檔後僅目前版 Build／Audit／SHA 與正式入口、規則、契約文件留在根目錄；未動 `assets/` 與 `js/` 目錄結構。JS 檔案內容僅同步 Version 身分字串。
- 預期修改既有檔案：`CURRENT_HANDOFF.md`、`DEVELOPMENT_RULES.md`、`ARCHITECTURE.md`、`RELEASE_IDENTITY.json`、兩份 `build/*.json`、`scripts/check-version-consistency.js`、受目前版斷言影響的 `scripts/test-*.js`、目前版 version metadata 的 `js/**/*.js`，以及 builder 重新生成的 `index.html`。
- 預期搬移既有檔案：上列四類 838 項；屬搬移而非刪除。新增：`BUILD_VERSION_V5_4_3.txt`、本報告、`scripts/test-v5.4.3-root-archive.js`、`SHA256SUMS_v5.4.3.txt`、其 `.sha256`。
- 公開 API、資料與事件 owner、81 個模組的載入順序、save schema 14、醫療與負面狀態及玩法均未變更。

## 測試與限制
- 母檔逐檔 SHA 1,201 筆及清單校驗通過；交接區段 171 條唯一 Node 命令通過，0 失敗／0 SKIP。
- 封裝前 258 個 JS 語法通過；172 條交接及發布命令通過，0 失敗／0 SKIP；81 模組 standalone 同步、runtime owner、版本閘門與直接歸檔驗證通過。完整 SHA 與 fresh extract 於封裝後再驗。
- 差異：原位未變 291、同 SHA 搬移 838、預期修改 74、原檔缺失 0、新增 5；總檔數 1,203 → 1,208，JS 257 → 258，standalone 81 → 81。
- Android content://、手機觸控／拖曳、實際聲畫與完整遊戲流程未測試。
