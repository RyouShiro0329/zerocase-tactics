# ZeroCase v5.6.1 更新稽核｜20×20 棋盤等尺寸渲染修正

- Parent：ZeroCase_v5.6.0.zip / Build 392 / SHA-256 `e3a9bb65c3774034f4e52f9c2faa75124e4e70ecacff59067ebbca4840f95cef` / 186679961 bytes。
- Released：ZeroCase_v5.6.1 / Build 393。
- 問題：Android 實機顯示 20×20 棋盤前五列正常、後續列被壓縮；根因為舊 responsive CSS `300%!important` 與 combat-map-pan 仍硬編碼 300%／15×15，覆蓋 Terrain 的動態尺寸。
- 修正：Terrain renderer 以 inline important 套用 rows/cols 對 5×5 viewport 的寬高；combat-map-pan 同步改為動態 dimensions、grid template、cell size 與 camera state。20×20=400%×400%，15×15=300%×300%。
- 不變：單格設計大小、20×20 隨機地圖、既有 authored 15×15、AP、武器、AI、Noise／Alarm、save schema 14。
- 回歸：`scripts/test-v5.6.1-variable-board-render-size.js` 修正前失敗、修正後通過；完整接手回歸與 fresh extract 結果於發布完成後記錄。
- Android `content://` 最終像素、拖曳與完整遊戲流程：未測試，需使用者實機驗收。
- 封裝前驗證：188/188 CURRENT_HANDOFF 必要命令通過，0 FAIL／0 SKIP；278 個 JS 語法、runtime owner 5 event scopes／53 critical APIs、82 standalone、版本一致性與完整 SHA 通過。

- 最終 ZIP 候選 fresh extract：完整 SHA、版本閘門、runtime owner、82 standalone、278 JS 語法、專項回歸與 188/188 接手必要命令全部通過，0 FAIL／0 SKIP；本結果寫回後重新封裝最終 ZIP。
