# v5.3.282 安全屋背包／儲物箱操作與探索文字稽核

## 正式基準

- 母檔：`ZeroCase_v5.3.281.zip`
- 母檔 ZIP SHA-256：`091627e8d8f6ab8d646ccfc947df95b7c9a9068196cfbd6c445b947853d57bc5`
- 母檔 ZIP 位元組大小：`175094490`
- 母檔解壓後：666 個檔案／152 個 JS／67 個 standalone 模組。
- 修改前內部 SHA、版本一致性、runtime owner、standalone 同步與 80 個必要基準測試均通過。

## 本版範圍

- 安全屋物資管理改為背包／儲物箱分頁；只有整理模式同時顯示兩區。
- 固定顯示背包與儲物箱的已用／剩餘格數；20／40 格容量與物品 footprint 不變。
- 點選物品顯示名稱、數量、占格、說明及存取 1／全部；格位角落另提供整批快速轉移。
- 整理模式支援長按拖曳；背包與儲物箱各自提供自動整理，順序為武器、彈藥、醫療、其他。
- 繃帶、夾板與抗生素依正式背包 owner 顯示於「隨身醫療（不占背包格）」區，不再假裝占用 20 格。
- 儲物操作同時檢查安全屋已發現且安全屋面板實際開啟；其他頁面不可查看或呼叫存取。
- 世界地圖移除未知、鎖定與解鎖規則的教學文字；既有隱藏、淡色鎖定與可點選狀態不變。
- save schema 維持 9；不改物品數量、武器裝備自動卸下、戰鬥、醫療效果、負面狀態、城市格位或區域解鎖。

## owner 與資料流

- `ZERO_CASE_INVENTORY_SLOTS` 仍是背包容量、footprint、排序與安全屋背包呈現順序 owner。
- `ZERO_CASE_STORAGE` 仍是 40 格儲物數量、格位、存取、移動與排序 owner。
- `ZERO_CASE_ITEM_REGISTRY` 仍是物品名稱、分類、數量欄位、說明與圖示 owner。
- `js/safehouse/safehouse-controller.js` 只管理安全屋分頁、選取、按鈕、拖曳與渲染，不擁有物品數量。
- `js/core/modular-core-v4.js` 維持 modal delegated action 的唯一事件 owner。

## 驗證目標

- 新增 `scripts/test-v5.3.282-safehouse-storage-ui.js`，涵蓋分類整理、空格壓縮、安全屋外拒絕存取、分頁／明細／快速轉移契約與世界地圖文字。
- 既有安全屋、背包、醫療、狀態、存檔、戰鬥與城市地圖基準測試必須全部通過。
- Android `content://`、手機實際版面、觸控點擊、長按拖曳與完整實機遊戲流程仍需實機驗證。

## 差異稽核

- 修改前 666 個既有檔案全部保留：601 個內容不變、65 個屬本版功能白名單／文件／版本 metadata／standalone／目前版本斷言同步，刪除 0。
- 功能既有檔案：`js/inventory/inventory-grid.js`、`js/safehouse/storage-state.js`、`js/safehouse/safehouse-controller.js`、`js/core/modular-core-v4.js`、`js/core/game-runtime.js`、`scripts/test-v5.3.232-world-exploration.js`、`index.html`。
- 新增 5 個檔案：`BUILD_VERSION_V5_3_282.txt`、`UPDATE_AUDIT_V5_3_282_SAFEHOUSE_STORAGE_UI.md`、`scripts/test-v5.3.282-safehouse-storage-ui.js`、`SHA256SUMS_v5.3.282.txt`、`SHA256SUMS_v5.3.282.txt.sha256`。
- 其餘變更只同步正式版本 metadata、文件及既有「目前正式版本」測試斷言；歷史版本紀錄與歷史 SHA 檔案保持不變。
- 完成 SHA 文件後共 671 個檔案／153 個 JS／67 個 standalone 模組。
