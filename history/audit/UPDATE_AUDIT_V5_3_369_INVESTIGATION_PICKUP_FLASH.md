# ZeroCase v5.3.369 更新稽核｜調查拾取畫面閃動

- 唯一母檔：`ZeroCase_v5.3.368.zip`；SHA-256 `64cb2ec258cdd11bac975db9c504ccc1011b67e783b8009242a6ee1c777400b3`；174,338,525 位元組；持久識別 `libfile_6d44b68bb5a48191aaac4c0fe017b832`。母檔 1,169 檔／251 JS／81 standalone 模組。
- 使用者 Android 錄影顯示拾取成功後調查卡片瞬間淡出再淡入。根因為成功拾取時 `render()` 替換整張 `.encounterCard`，重新觸發 `encounterIn` 進場動畫。只把領取成功後的畫面更新改成原 DOM 元素就地更新；初次開啟及再次調查仍按原流程建立卡片。
- Item Registry／Inventory Slots、Region System 領取事件 owner、拾取音效、`investigationClaims`、背包容量與完成紀錄不變；沒有新增狀態欄位、公開 API 或存檔 migration。
- 新增直接回歸 `scripts/test-v5.3.369-investigation-pickup-no-flash.js`，在修正前實際失敗（卡片建立 2 次、預期 1 次），修正後通過，並檢查已拾取狀態、提示、完成回呼及防重複領取。
- 白名單：`js/exploration/region-system.js`、正式版本資料與版本耦合斷言、`CURRENT_HANDOFF.md`、`ARCHITECTURE.md`、`DEVELOPMENT_RULES.md`、產生的 `index.html`；新增 BUILD_VERSION、本稽核、直接測試、SHA 完整清單及獨立校驗。未刪除既有檔案。
- 母檔 SHA、獨立校驗、版本一致性、owner、standalone 同步與 CURRENT_HANDOFF 164 條唯一必要命令通過，0 失敗／0 SKIP。新版結果見發布後重新驗證紀錄；Android `content://`、手機觸控、實際動畫／音效與完整遊戲流程未測試。

## 發布前驗證與差異

- 母檔 1,169 檔／251 JS／81 standalone；本版 SHA 完成後 1,174 檔／252 JS／81 standalone。既有檔案修改 68、新增 5、刪除 0；逐檔 SHA 核對沒有白名單外修改或新增。新增檔案：`BUILD_VERSION_V5_3_369.txt`、本稽核、直接測試、`SHA256SUMS_v5.3.369.txt` 及獨立 `.sha256` 校驗。
- 165 條 CURRENT_HANDOFF 必要命令通過、失敗 0、SKIP 0；252 個 JS 語法及 standalone 81 段內嵌程式語法通過。Runtime owner 5 事件範圍／53 API、standalone 81 模組同步、正式版本發布閘門、SHA 完整性通過。
- 新 ZIP 解壓與保存後重驗結果以交付 manifest 記錄；真實 Android `content://`、手機觸控、實際畫面動畫、音效與完整遊戲流程：未測試。
