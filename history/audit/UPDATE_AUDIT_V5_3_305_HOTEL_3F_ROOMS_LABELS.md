# ZeroCase v5.3.305 更新稽核 — 旅館三樓客房格局／物件標示

- 基準母檔：`ZeroCase_v5.3.304.zip`。
- 使用者實機回饋：程式繪製物件需恢復右下角名稱、客房至少 3×3，並增加真正旅館的空間與家具細節。
- 功能修改：`js/exploration/region-system.js`、`js/terrain/terrain-assets.js`。
- 三樓：中央 3 格走廊、上下各三間至少 3×3 客房、301～306 房號；家具增加床枕、書桌、門面／門把等程式繪製細節。
- 相容：三樓 mapRevision 305 僅局部遷移舊存檔地形；其他區域、調查紀錄、敵人紀錄與 save schema 9 不變。
- 保留：玩家起點 17、散落行李 18、下樓點 119、escape 原資產、敵人種類、戰鬥數值及其他樓層。
- 新增測試：`scripts/test-v5.3.305-hotel-3f-rooms-labels.js`。
- 刪除：0。
- 實機限制：新版 Android `content://`、手機觸控、拖曳、音效、動畫與完整遊戲流程仍需使用者驗收。
- 發布前結果：179 個 JS 語法通過；103 個 CURRENT_HANDOFF 回歸測試通過；runtime owner 5 個事件範圍／42 個關鍵 API 通過；71 模組 standalone 同步通過。
- 檔案：SHA 文件建立前 803 檔；完成 SHA 文件後預期 805 檔／179 JS；v5.3.304 的 800 個既有檔案全部保留，刪除 0。
