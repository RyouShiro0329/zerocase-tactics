# v5.3.242 更新稽核 — 手機探索 viewport owner／5×5 自適應

- 正式基準：`ZeroCase_v5.3.240.zip`。
- v5.3.241 未完成正式發布閘門，不作為本版母檔；本版直接由 v5.3.240 重做。
- 新增 `js/ui/exploration-viewport-controller.js`，僅在角色已選、一般頁可見且非戰鬥時管理手機 viewport。
- 一般探索頁固定於實際 `100dvh`，事件紀錄、世界探索 5×5 與底部六鍵共用同一高度預算；事件紀錄只在自身容器內捲動。
- 世界探索仍為 10×10／100 格，手機視野 5×5；衛星底圖、主題座標、解鎖狀態、旅館玩法不變。
- 底部六鍵在此模式取消 sticky；`toggleInvestigate()` 不再對整份文件執行 `scrollIntoView()`。
- `scripts/build-standalone.js` 只新增相鄰 script literal `\\n` 分隔符正規化，避免 Android 將其顯示為頁面文字；不更改模組來源或順序規則。
- 不修改角色選擇 owner、戰鬥 HUD／戰鬥 5×5、戰鬥規則、敵人、武器、背包、裝備、醫療、負面狀態或存檔 schema。
- Android `content://`、手機實際 viewport、觸控拖曳與按鈕焦點仍需使用者實機驗證。

## 差異與驗證
- 基準 502 個檔案／111 個 JS／58 個 standalone；本版完成 SHA 文件後預期 508 個檔案／113 個 JS／59 個 standalone。
- 既有檔案刪除：0。
- 既有回歸測試中只同步正式版本字串與 standalone 模組總數；未放寬玩法、戰鬥、存檔或 owner 判定。
- 全部來源／測試 JS 語法、CURRENT_HANDOFF 49 個基準／回歸測試、runtime owner、standalone `--check`、版本一致性已通過；正式 ZIP 亦已由新解壓目錄重新執行 SHA、發布版版本一致性、owner、standalone 與 49 個必要測試，全部通過。
