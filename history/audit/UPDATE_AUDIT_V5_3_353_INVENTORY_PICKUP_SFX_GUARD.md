# ZeroCase v5.3.353 更新稽核｜背包道具說明誤觸拾取音效

- 正式基準：`ZeroCase_v5.3.352.zip`；母檔 ZIP SHA-256 `01a1c1c65101183ed089d4d4609b9d4f93bbe73bbee74e7fe24e30bc6f82ccab`，136,234,068 位元組。
- 根因：`js/audio/local-sfx-registry.js` 的 capture click listener 以整個可點元素 `textContent` 搜尋「拾取／取得／拿取／撿取」。冠軍指虎背包說明含「取得『還擊』」，因此單純選取道具時誤播 `itemPickup`。
- 修正：在文字關鍵字判定前排除 `#inventoryModal` 內 `data-zc-action="selectItem"`；沒有冠軍指虎名稱／ID 特例。
- 保留：真正拾取 `itemPickup`、抽屜音效、裝備切換音效、冠軍指虎 `fist` 戰鬥音效均不變。
- 無玩法數值、物品資料、存檔 schema、戰鬥、移動、AI、地圖、醫療或狀態邏輯變更。
- 修改前正式基準 1075 檔／234 JS／80 standalone；CURRENT_HANDOFF 152 條唯一 node 命令已全部通過後才開始修改。
- Android `content://`、手機觸控、實機音效、動畫與完整遊戲流程仍需裝置驗證。
