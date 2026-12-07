# ZeroCase v5.3.221 更新稽核：發布版本一致性閘門

- 基準：ZeroCase_v5.3.220.zip；使用者已明確確認 v5.3.220 為正式母檔。
- 原因：v5.3.220 的 CURRENT_HANDOFF.md 頂部正式基準殘留 v5.3.218／v5.3.217，但其他正式 metadata 與 SHA 均為 v5.3.220；既有發布流程沒有自動攔截此類語意版本不一致。
- 修正：新增 scripts/check-version-consistency.js 與 v5.3.221 專項回歸，並將發布模式納入最新版 SHA 文件檢查。
- 範圍：發布／驗證工具、版本 metadata、文件與 standalone 同步；遊戲玩法與數值不變。
- 刪除既有檔案：0。
