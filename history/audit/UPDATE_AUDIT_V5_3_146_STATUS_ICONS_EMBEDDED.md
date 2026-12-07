# UPDATE_AUDIT_V5_3_146_STATUS_ICONS_EMBEDDED

## 目的
修正《零號病例》狀態介面（流血、手部重傷、腳部重傷、感染）的圖片在手機／content:// 本機執行環境出現破圖的問題。

## 修改前白名單
- `js/status/status-system-v1.js`：狀態圖示 runtime registry 與狀態資料來源。
- `js/core/game-runtime.js`：物品詳細頁的醫療狀態圖示來源。
- `js/terrain/terrain-assets.js`：戰鬥裝備／狀態列圖示來源。
- `index.html`：上述三個 bundled module 與狀態頁保底渲染的同步。
- `BUILD_VERSION_V5_3_146.txt`：版本標記。

## 修改內容
- 將既有 `assets/status/*.png` 的原始圖片轉為 data URI，建立單一 `ZERO_CASE_STATUS_ASSETS` runtime registry。
- `status-system-v1.js`、狀態頁保底渲染、戰鬥狀態列、醫療用品詳細頁均優先使用 registry。
- 原始 `assets/status/*.png` 完整保留，僅不再作為手機／content:// runtime 的唯一依賴。
- `index.html` 內嵌 bundled module 與外部 JS 已同步。

## 預期影響舊功能
- 狀態頁四種狀態的圖示顯示。
- 戰鬥狀態列圖示顯示。
- 醫療用品詳細頁使用繃帶／夾板／抗生素時的圖示顯示。
- 狀態邏輯、治療邏輯、傷害／回合倒數規則不應改變。

## 驗證
- 45 個既有 JS 檔案全部保留。
- JS syntax：全部通過。
- `index.html` inline script：全部通過。
- 四張原始 status PNG：均為有效 RGBA PNG。
- 四個 data URI：逐檔解碼後與原始 PNG SHA-256 完全一致。
- 外部 JS 與 `index.html` bundled module：同步。
- 修改前後檔案清單：無刪除檔案；僅本次白名單檔案內容變更，另新增版本標記、稽核報告與 SHA-256 索引。
- 瀏覽器 headless smoke test：執行環境 Chromium 在 zygote 初始化階段逾時，因此不宣稱為 runtime 通過；改以完整靜態、data URI 解碼與 ZIP integrity 驗證。

## 備份
依使用者本次明確要求，本次交付包不包含 `_BACKUP_*` 備份資料夾。
