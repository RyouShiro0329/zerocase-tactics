# ZeroCase v5.3.311 更新稽核

- 基準：ZeroCase_v5.3.310.zip。
- 範圍：僅替換旅館三樓房門關門／開門視覺資產；玩法與 owner 不變。
- 新增正式 JPG：`assets/terrain/hotel-door-closed.jpg`、`assets/terrain/hotel-door-open-left-hinge.jpg`，皆保持使用者提供原始 JPEG bytes。
- `js/terrain/terrain-assets.js`：HOTEL_DOOR_ICONS 改為內嵌上述相同 JPEG bytes。
- 新增：`scripts/test-v5.3.311-hotel-3f-user-door-assets.js`、`BUILD_VERSION_V5_3_311.txt`、本更新稽核及 v5.3.311 SHA 文件。
- 既有 SVG 歷史資產保留；刪除既有檔案 0。
- save schema 9、房門狀態 owner、地圖格局、移動、AI、LOS、射線、戰鬥、背包、醫療與負面狀態均不變。
- Android `content://`、手機視覺、觸控、音效、動畫與完整遊戲流程：未實機測試。

## 發布前驗證
- CURRENT_HANDOFF 必要回歸：108 項通過。
- JS 語法：185 個通過。
- runtime owner：5 個事件範圍／42 個關鍵 API 通過。
- standalone：71 模組同步通過。
- 母檔：829 檔／184 JS；SHA 文件建立前新版：834 檔／185 JS。
- 差異：修改既有檔案 47；新增檔案 5；刪除 0。既有檔案修改由房門資產、正式版本 metadata、standalone、文件與鎖定當前版本的既有回歸測試構成，未發現非預期刪除。
