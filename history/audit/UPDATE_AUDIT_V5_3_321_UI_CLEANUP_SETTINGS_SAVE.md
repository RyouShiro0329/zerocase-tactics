# ZeroCase v5.3.321 更新稽核 — 安全屋介面精簡／設定存檔視窗切換

## 基準
- 唯一母檔：`ZeroCase_v5.3.320.zip`。
- 母檔 ZIP SHA-256：`85e0f5b551aa9e3f4c196afd028828968dd0b4ae7b69e261218650e76e44c2bc`。
- 母檔：882 檔／195 JS／72 standalone modules。
- 母檔 SHA 完整清單、版本一致性、runtime owner、standalone 同步與 CURRENT_HANDOFF 116 條接手測試全部通過。

## 修改
- `js/safehouse/safehouse-controller.js`：移除安全屋物資管理標題列的「整理模式」按鈕。既有背包／儲物箱分頁、整理背包／整理儲物箱、快速存入／領出與資料 owner 不變。
- `js/core/modular-core-v4.js`：`saveSettings` 路由先關閉 `audioSettingsModal`，再開啟五槽存檔管理，避免設定視窗與存檔管理重疊。
- save schema 維持 9；`.zcsave` export format 維持 1；墨帶、五槽、備份與匯入／匯出規則不變。
- 新增 `scripts/test-v5.3.321-ui-cleanup-settings-save.js`。

## 發布同步
- 正式版本更新為 `ZeroCase_v5.3.321`；同步 BUILD_VERSION、CURRENT_HANDOFF、module manifest、runtime owners、standalone manifest、runtime health 與會檢查目前正式版本的既有回歸。
- standalone 仍為 72 modules，不新增或刪除 runtime 模組。
- 發布前（SHA 文件建立前）為 885 檔／196 JS／72 standalone modules；相較母檔，既有檔案變更 49、新增 3、刪除 0。
- 49 個既有變更由 2 個功能檔、正式版本 metadata／文件、standalone `index.html` 與會驗證目前正式版本的既有回歸測試組成；未發現白名單外的玩法／資產變更。
- 正式 SHA 文件完成後為 887 檔；不得刪除 v5.3.320 既有檔案。

## 驗證
- 196 個 JS 全部通過 `node --check`；72 段 standalone 內嵌 script 語法通過。
- CURRENT_HANDOFF 接手必做由 116 條增加為 117 條，全部通過。
- `check-runtime-owners.js`：5 個事件範圍／44 個 critical API 通過。
- `build-standalone.js --check`：72 modules 同步；版本一致性非發布閘門通過。
- v5.3.321 專項確認：「整理模式」按鈕不再建立；背包／儲物箱分頁、個別整理與快速存取仍存在；`saveSettings` 先關閉設定再開啟存檔管理。

## 實機限制
- Android `content://` 的實際安全屋版面、觸控，以及「設定 → 存檔管理」視窗切換需使用者實機確認；自動測試只驗證 source／standalone／route 契約。
