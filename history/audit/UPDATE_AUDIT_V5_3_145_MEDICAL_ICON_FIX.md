# v5.3.145 醫療用品圖示載入修正

## 基準
- 以 v5.3.144 完整遊戲作為唯一母檔。
- 修改前完整母檔已保留於 `_BACKUP_v5.3.144/`，共 99 個檔案。

## 問題
- 使用者回報手機畫面中的「繃帶／夾板／抗生素」醫療用品圖示顯示為 broken-image。
- 原始 v5.3.144 的三個醫療用品圖示在 `assets/medical/` 雖然存在且為有效 RGBA PNG，但 runtime 使用相對檔案路徑。
- 詳細資訊頁也有相同的相對路徑風險。

## 修改範圍白名單
- 資源 registry：`js/inventory/item-assets-v2.js`
- 狀態模組：`js/status/status-system-v1.js`
- standalone bundled runtime：`index.html`
- 版本／稽核／SHA-256 文件：本次新增的 v5.3.145 文件

## 修正
- 將既有 `assets/medical/bandage.png`、`splint.png`、`antibiotic.png` 的原始二進位內容，以 data URI 加入既有 `ZERO_CASE_ITEM_ASSETS` registry。
- `js/status/status-system-v1.js` 的醫療用品清單改由 registry 取得圖示；相對路徑僅保留為 registry 尚未可用時的 fallback。
- `index.html` 的醫療用品詳細資訊 icon map 補上 `bandage`／`splint`／`antibiotic` registry key。
- `index.html` 內嵌 bundled `item-assets-v2`、`status-system-v1` 與外部 source 同步。
- 原始三個 PNG 素材完整保留，未刪除、未替換。

## 本次未修改
- 狀態觸發規則
- 手／腳重傷限制
- 夾板治療選擇邏輯
- 其他戰鬥、探索、角色、音效與 UI 系統

## 預期變更檔案
1. `index.html`
2. `js/inventory/item-assets-v2.js`
3. `js/status/status-system-v1.js`
4. `BUILD_VERSION_V5_3_145.txt`（新增）
5. `UPDATE_AUDIT_V5_3_145_MEDICAL_ICON_FIX.md`（新增）
6. `SHA256SUMS_v5.3.145.txt`（新增）
7. `SHA256SUMS_v5.3.145.txt.sha256`（新增）
8. `_BACKUP_v5.3.144/`（修改前完整母檔備份，新增於正式專案樹）

## 驗證
- JS syntax：所有 `js/**/*.js` 通過 `node --check`。
- index.html inline script syntax：45 個 inline script 全部通過 `node --check`。
- 三個嵌入 data URI 逐一 base64 解碼，均與原始 PNG 二進位完全一致。
- 三個 PNG 均確認為有效 8-bit RGBA PNG。
- source／bundled `item-assets-v2` 完全一致。
- source／bundled `status-system-v1` 完全一致。
- 修改前後 SHA-256 差異僅落在預期的 3 個既有檔案；其餘既有檔案無非預期內容變更。
- headless Chromium 在目前執行環境無法完成 browser smoke test（zygote／GPU 初始化失敗並逾時），因此未以該環境宣稱瀏覽器實機測試通過；改以完整 syntax、資源解碼、bundled/source 同步與 SHA-256 稽核作為本次可行靜態驗證。

## SHA-256 稽核結果
### 實際內容變更的既有檔案
- `index.html`
- `js/inventory/item-assets-v2.js`
- `js/status/status-system-v1.js`

### 新增檔案
- `BUILD_VERSION_V5_3_145.txt`
- `UPDATE_AUDIT_V5_3_145_MEDICAL_ICON_FIX.md`
- `SHA256SUMS_v5.3.145.txt`
- `SHA256SUMS_v5.3.145.txt.sha256`
- `_BACKUP_v5.3.144/`（99 個檔案的修改前完整母檔）

### 刪除檔案
- 無

### 非預期差異
- 無。既有 v5.3.144 檔案中，除上述 3 個預期修改檔案外，其餘內容 SHA-256 均保持一致。
- v5.3.144 原本已存在的程式碼字串／動態建立項目造成的 `combatFx`、`statusDetailPanel`、`combatConditionPanel` ID 重複計數，本次未新增也未修改。
