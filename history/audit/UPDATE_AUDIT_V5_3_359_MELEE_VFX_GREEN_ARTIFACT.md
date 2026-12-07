# ZeroCase v5.3.359｜普通近戰攻擊綠色破圖修正

- 唯一母檔：`ZeroCase_v5.3.358.zip`；ZIP SHA-256 `65351192060808853e38dcaf764acb5e73defb2aea27cec6a0cc7fd9ef823979`，136,576,802 位元組。
- 母檔 fresh extract：1106 檔／241 JS／81 standalone modules；內部 SHA、版本一致性、runtime owner、standalone 同步、241 個 JS 語法與 CURRENT_HANDOFF 擷取之 158 條唯一 Node 必要命令均通過後才修改。
- 問題定位：`js/core/game-runtime.js` 的普通近戰內嵌 VFX 中，`knuckle` 第 1 幀、`blade` 第 4／5 幀 PNG IDAT 資料流損毀；解碼後可出現綠／青色錯誤區塊。
- 最小修正：只以同一動畫組內相鄰且完整可解碼的既有透明 PNG 幀替代 3 個損毀幀；`playMeleeFx()`、傷害、命中、AP、範圍、音效、AI、地圖、存檔與其他 VFX 邏輯均不變。
- 新增 `scripts/test-v5.3.359-melee-vfx-png-integrity.js`，鎖定 blade／knuckle 12 幀 PNG chunk、IEND 與 IDAT 解壓完整性。
- 正式版本 metadata、目前版本斷言、standalone、CURRENT_HANDOFF、ARCHITECTURE、DEVELOPMENT_RULES 與 SHA 文件同步至 v5.3.359。
- SHA 文件建立前：1109 檔／242 JS／81 standalone modules；相較 v5.3.358，既有檔案變更 90、新增 3、刪除 0。既有檔案變更除 `js/core/game-runtime.js` 的 3 個損毀 VFX 幀、三份正式文件與重建 `index.html` 外，其餘皆為正式版本 metadata／目前版本斷言同步。
