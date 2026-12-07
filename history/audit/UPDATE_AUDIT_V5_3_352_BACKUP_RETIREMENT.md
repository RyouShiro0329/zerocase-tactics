# ZeroCase v5.3.352 更新稽核｜v5.3.159 一次性開發備份退役

- 正式基準：`ZeroCase_v5.3.351.zip`；母檔 ZIP SHA-256 `b3c9d2879c3e9e29db477e5b0f93b46e672e645bf59f2a30ade1bec42157577e`，196,067,477 位元組。
- 使用者已明確授權退役 `_BACKUP_V5_3_159_TURN_BANNER/`。該目錄只有 v5.3.159 當時的 `index.html` 與 `js/core/game-runtime.js` 工作快照，不參與目前 runtime、build、standalone、owner、manifest 或既有必要測試。
- 本版只刪除上述 2 個已授權歷史工作快照；遊戲正式程式、素材、歷史 BUILD_VERSION、稽核報告、測試與歷史 SHA-256 文件不刪除。
- `DEVELOPMENT_RULES.md` 將 v5.3.140 的「永久攜帶 `_BACKUP_*`」記為歷史政策，新增 v5.3.352 回復點規則：長期接續以完成驗證的完整正式 ZIP／正式檢查點為準，一次性工作備份只有在明確授權與相依檢查後才能退役。
- Runtime、戰鬥、背包、醫療、負面狀態、移動、AI、地圖、射程、LOS、音效、素材與 save schema 均不修改；standalone 模組數維持 80。
- 新增 `scripts/test-v5.3.352-backup-retirement.js`，鎖定目前正式專案不再攜帶 `_BACKUP_*` 工作目錄，並檢查正式備份政策與 manifest 版本。
- v5.3.351 完整正式 ZIP 保留為退役內容的最後正式封存來源；不得以未驗證工作目錄取代該正式回復點。

## 發布驗證
- 修改前母檔：1072 檔／234 JS／80 standalone 模組；151 條 CURRENT_HANDOFF 唯一 node 命令重新分三批執行，全數通過後才開始修改。
- SHA 文件建立前為 1073 檔／234 JS；正式完成後預期 1075 檔／234 JS。相較 v5.3.351：既有檔案內容變更 80、既有檔案保持不變 990、明確授權刪除 2、新增功能／版本／稽核檔 3，另於發布階段新增同版 SHA 清單與校驗檔 2。
- 80 個既有變更由 `ARCHITECTURE.md`、`CURRENT_HANDOFF.md`、`DEVELOPMENT_RULES.md`、兩份 build manifest、generated standalone `index.html`、13 個目前版本 runtime/registry/audio source，以及 61 個目前正式版本斷言／輸出同步測試組成；沒有遊戲玩法實作差異。
- 修改後已完成 234 個 JS 語法、80 個 standalone 內嵌 script 語法、runtime owner 5 event scopes／50 critical APIs、standalone 80 模組同步；152 條 HANDOFF 唯一必要命令（含 `check-version-consistency.js --release`）分批執行全數通過。
- HTML 靜態 DOM ID 以 parser 檢查無重複；4 個靜態 src/href 均可解析，沒有新增缺失路徑。
- Android `content://`、手機觸控、拖曳、音效、動畫與完整遊戲流程：未實機測試；本版沒有 runtime 功能變更。
