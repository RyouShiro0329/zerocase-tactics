# ZeroCase v5.4.8 更新稽核

- 基準：ZeroCase_v5.4.7.zip / Build 379 / SHA-256 943bedd78e26ef82333d457b94fdc1d03abc33eacbfd553affa195f735a7d347 / 185,834,199 bytes。
- 本版：ZeroCase_v5.4.8.zip / Build 380 / 發布時間 2026-09-30T04:01:22+08:00。
- 功能修改：治療事件使用實際回血量；戰鬥愛心上方綠色 +HP 浮字；SURVIVOR 固定「調查員」改為實際角色姓名。
- owner：game-runtime 維持醫療使用與戰鬥 HUD owner；角色姓名仍來自既有 role 資料。save schema 14 不變。
- 新增直接測試：scripts/test-v5.4.8-heal-feedback-survivor-name.js。
- Android content://、真實手機版面／觸控、浮字動畫觀感、實際音效與完整遊戲流程：未測試。
- 差異稽核：基準 1,229 檔；70 個既有檔案預期修改（功能、版本同步、文件、standalone、版本耦合測試），4 個上一版目前 metadata 以相同 SHA 歸檔，新增本版 Build／Audit／直接測試／SHA 4 類檔案，無既有檔案實質刪除；完成後 1,234 檔／263 JS／81 standalone modules。
- 驗證：CURRENT_HANDOFF 接手 Node 命令 173／173 通過、0 FAIL／0 SKIP；263 個 JS 語法通過；runtime owner 5／53、standalone 81 模組同步、完整 SHA 與版本一致性通過。
