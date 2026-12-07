# ZeroCase v5.3.318 更新稽核 — 旅館旋轉家具標籤獨立層

- 基準：使用者本次重新上傳的正式 `ZeroCase_v5.3.317.zip`。
- 依 Android `content://` 實機截圖修正旅館三樓旋轉家具名稱定位；187 沙發為主要驗收案例。
- 家具外層不再旋轉；新增 `hotelFurnitureVisual` 視覺層，只讓家具圖形依 authored 角度旋轉。
- `hotelObjectLabel` 改為家具外層的獨立兄弟節點，保持水平且以格子座標定位，不再用反向旋轉抵銷父層 transform。
- 202 行李、187 沙發及其他旋轉家具沿用原 authored 角度；不改牆、窗、門、碰撞、LOS、AI、調查／互動、背包、材料、獎勵或存檔資料。
- save schema 9 不變；mapRevision 316 不變。
- 新增回歸：`node scripts/test-v5.3.318-hotel-furniture-label-layer.js`。
- Android `content://` 實際標籤位置仍需使用者手機驗收；本環境無法宣稱實機通過。

- 母檔：866 檔／191 JS／71 standalone 模組；本版 SHA 建立前：869 檔／192 JS／71 standalone 模組；新增 3、刪除 0。
- CURRENT_HANDOFF 必要回歸依環境限制分批執行；v5.3.190～v5.3.318 相關必要測試、runtime owner、standalone 同步與版本一致性均通過。
