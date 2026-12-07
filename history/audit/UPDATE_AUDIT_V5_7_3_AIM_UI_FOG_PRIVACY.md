# ZeroCase v5.7.3｜瞄準 UI 尺寸／迷霧射線／資訊隱私

- Parent：`ZeroCase_v5.7.2.zip` / Build 397 / SHA-256 `600e498374cf88f2dd81844cd7fa21ffbf5c55432ed1ffa81c9f3278c852b346` / 187,017,037 bytes。
- 玩家槍械瞄準敵人的白色分離式十字準心放大至接近原狙擊瞄準鏡視覺尺度；中心白點縮為 2px，四段準心仍與中心保留 gap。
- 敵方狙擊 AIMING 紅線改以正式存活敵人狀態作為來源，不再依玩家可視敵人集合；因此瞄準者位於迷霧內時仍顯示攻擊方向紅線，但不揭露敵人角色、名稱、血條或迷霧內容。
- 移除「老獵人的射線已被切斷，狙擊鎖定解除」等後台狀態戰鬥紀錄；玩家只由紅色瞄準 UI／紅線出現與消失判讀威脅，不取得瞄準者身份或解除原因。
- 不修改 Model 70 傷害、射程、命中、Enemy Perception、AI 戰術、HP 或 Save schema 14。
- 新增直接回歸：`node scripts/test-v5.7.3-aim-ui-fog-privacy.js`。
- Android `content://` 實際準心尺寸、2px 中心點與迷霧來源紅線仍需實機驗收。

## 發布前驗證
- CURRENT_HANDOFF 接手必要命令：193/193 PASS，0 FAIL／0 SKIP（依環境時限分兩批實際執行）。
- 非 history JavaScript：283/283 `node --check` PASS。
- Runtime owners：5 event scopes／53 critical APIs PASS；standalone：82 modules，同步 PASS。
- Android `content://` 的放大白色準心、2px 中心點、迷霧來源紅線與實際手機視覺：未測試。
