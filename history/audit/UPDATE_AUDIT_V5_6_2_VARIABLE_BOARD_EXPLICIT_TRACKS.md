# ZeroCase v5.6.2 更新稽核｜20×20 explicit grid tracks 修正

- Parent：ZeroCase_v5.6.1.zip / Build 393 / SHA-256 `7d77c9a453e1a0edac6b68402fda05e69ddaab69171029b47a4de95f5ad317d2` / 186746177 bytes。
- Released：ZeroCase_v5.6.2 / Build 394。
- 實機失敗證據：使用者 Android `content://` 截圖顯示資料層為 400 格，但後段 grid rows 被壓縮；v5.6.1 實機渲染明確判定失敗。
- 完整根因：既有 CSS 對 `grid-template-columns/rows:repeat(15,...)` 使用 `!important`。v5.6.1 的 JS 雖改為動態 rows/cols，卻以非-important `style.gridTemplateRows/Columns` 寫入，無法覆蓋 CSS；20×20 後 5 列因此成為 implicit auto rows 並被壓縮。
- 修正：`js/terrain/terrain-assets.js` 與 `js/combat/combat-map-pan.js` 改用 `style.setProperty(...,'important')` 寫入當前 rows/cols 的 explicit grid tracks。
- 不變：單格設計大小、20×20 隨機地圖、既有 authored 15×15、5×5 viewport、AP、武器、AI、Noise／Alarm、save schema 14。
- 回歸：新增 `scripts/test-v5.6.2-variable-board-explicit-tracks.js`，直接鎖定 dynamic track 必須具有 inline important，並保留 legacy important CSS 作為回歸 fixture。
- Android `content://` 最終像素與完整遊戲流程：未測試，需使用者實機驗收。

- 封裝前驗證：189/189 CURRENT_HANDOFF 必要命令通過，0 FAIL／0 SKIP；全部 JS 語法、runtime owner、82 standalone、版本一致性與完整 SHA 通過。

- 第一輪 ZIP 候選 fresh extract：完整 SHA、版本閘門、runtime owner、82 standalone、專項回歸與 189/189 接手必要命令全部通過，0 FAIL／0 SKIP；本結果寫回後重新封裝最終 ZIP。
