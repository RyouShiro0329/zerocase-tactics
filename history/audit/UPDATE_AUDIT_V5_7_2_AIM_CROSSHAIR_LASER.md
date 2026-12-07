# ZeroCase v5.7.2｜玩家白色準心／敵方狙擊紅線

- Parent：`ZeroCase_v5.7.1.zip` / Build 396 / SHA-256 `9d905c7f89b0b074428fa69d449eec183a1931453b676d747cc68389b6e50fd6` / 186,949,436 bytes。
- 玩家槍械瞄準敵人的黑色圓形準鏡改為白色 FPS 式準心：中央白點與上下左右四段短線分離，中心保留 gap；深色陰影只提供亮／暗背景辨識，不改 targeting owner。
- 老獵人有效 AIMING 時保留玩家身上的紅色警示準鏡，並由老獵人所在格中心至玩家所在格中心繪製 1px 細紅色瞄準線；LOS 中斷或超過 7 格時 render 立即移除紅線與既有警示準鏡。
- 不修改 Model 70 傷害、射程、命中、Enemy Perception、回合、HP、Save schema 14 或其他敵人 AI。
- 新增直接回歸：`node scripts/test-v5.7.2-aim-crosshair-laser.js`；v5.7.1 targeting 回歸依本次合法 UI 規格同步更新。
- Android `content://` 實際準心尺寸、中心 gap、紅線粗細與移動／掩體時消失觀感仍需實機驗收。

## 發布前驗證
- CURRENT_HANDOFF 接手必要命令：192/192 PASS，0 FAIL／0 SKIP。
- 非 history JavaScript：282/282 `node --check` PASS。
- Runtime owners：5 event scopes／53 critical APIs PASS；standalone：82 modules，同步 PASS。
- 差異稽核：73 個既有檔案修改（功能 owner＋正式版本同步／current-version assertions）、4 個 v5.7.1 current metadata 同位元組歸入 history、5 個本版正式新增，零實質刪除。
- Android `content://` 的白色準心尺寸／中心 gap、紅色 LOS 線粗細、拖曳／移動後線段更新及掩體解除觀感：未測試。
