# ZeroCase v5.6.0 更新稽核｜可變尺寸戰鬥棋盤／20×20 隨機地圖

- Parent：ZeroCase_v5.5.0.zip / Build 391 / SHA-256 `b79b8394f57328a3e1aff2ed1fcb99cec15291c2f5d2b5e669a7c8649c98cdd9` / 186609951 bytes。
- Released：ZeroCase_v5.6.0 / Build 392。
- 棋盤架構：Terrain owner 改為每張 combat map 持有 `rows`／`cols`，gridRC/gridSlot、渲染、Fog of War、Camera、Noise／Alarm reinforcement 均依目前地圖尺寸運作；15×15 authored maps 保持原座標與內容。
- 新隨機地圖：程序式隨機戰鬥預設 20×20／400 格；手機戰鬥 viewport 維持 5×5，grid 實體尺寸依 rows/cols 放大，因此單格視覺與觸控大小不縮小。
- 測試區：角色選擇頁快速測試入口直接啟動 `20×20 mixed` 新版隨機地圖，保留麥琪與全槍械測試配裝。
- 地圖生成：20×20 增加全幅分散地形與較長逃離路徑條件；既有特殊 15×15 sterilization-base 與 authored region 不強制放大。
- save schema 維持 14；region map serialization 新增 rows/cols，但舊資料 hydrate 預設 15×15，無需 schema migration。
- 新增直接回歸：`node scripts/test-v5.6.0-variable-board-random-test.js`，含 100 次 20×20 隨機生成、400 格座標、敵人生成、Camera／Fog／Noise 尺寸 owner 與測試區直連驗證。
- Android `content://`、真實手機單格像素大小、拖曳範圍、20×20 實際戰鬥節奏與完整遊戲流程：未測試，需使用者實機驗收。
- 差異稽核（正式 SHA 文件完成後）：母檔 1,291 檔；新版 1,296 檔。87 個既有檔案為功能／版本同步／合法測試斷言更新；上一版 4 個 current metadata 以相同 bytes 歸檔至 history；新增本版 BUILD、Audit、直接測試與兩份 SHA metadata；實質內容刪除 0。
- 程式層驗證：277 個 JS 語法通過；runtime owner 5 event scopes／53 critical APIs；82 模組 standalone 同步；187／187 CURRENT_HANDOFF 必要命令通過，0 FAIL／0 SKIP。
- 第一輪封裝候選 fresh extract：完整 SHA、版本閘門、owner、82 standalone、277 JS 語法與 187／187 接手命令通過，0 FAIL／0 SKIP；Handoff 寫回後重新封裝最終 ZIP。
