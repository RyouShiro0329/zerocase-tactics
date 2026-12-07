# SHA-256 稽核報告 — 《零號病例》 v5.3.100

## 本次 v5.3.100 相對 v5.3.99
- 目的：啟用正式 SHA-256 版本追蹤與交付前稽核規則。
- 預期修改：`DEVELOPMENT_RULES.md`，新增 v5.3.99+／v5.3.100 雜湊管理規則。
- 實際內容變更檔案：1 個。
- 新增檔案：2 個（本報告、SHA-256 清單、清單校驗檔）。
- 刪除檔案：8 個。

### 實際內容變更
- `DEVELOPMENT_RULES.md`

### 新增
- 無
- `HASH_AUDIT_V5_3_100_REPORT.md`
- `SHA256SUMS_v5.3.100.txt`
- `SHA256SUMS_v5.3.100.txt.sha256`

### 刪除
- `js/ai/enemy-ai.js`
- `js/battlefield/terrain-system.js`
- `js/camera/camera-controller.js`
- `js/combat/combat-controller.js`
- `js/core/module-registry.js`
- `js/ui/combat-ui.js`
- `js/units/enemy-data.js`
- `script_2.js`

## 歷史稽核：v5.3.98 → v5.3.99
這一段只作為追溯紀錄，不表示 v5.3.100 本次重新刪除。
- 內容變更：2 個
- 新增：1 個
- 刪除：0 個

### v5.3.98 → v5.3.99 被移除的檔案
- 無

## 交付原則
未來版本若出現未預期的 SHA-256 變更，必須先調查再交付；ZIP 大小不能取代檔案清單與雜湊稽核。
