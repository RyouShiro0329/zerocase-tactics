# ZeroCase v5.3.355 更新稽核｜調查拾取 UI 與麥琪測試背包

- 基準：ZeroCase_v5.3.354.zip，SHA-256 8e97ed285877efb36ff883a3fecccdfb6f92a76828cb904909de923e5f02b150，136,348,945 bytes；1085 檔／236 JS。
- 修改前：內部 SHA 通過；CURRENT_HANDOFF 154 條既有 node 命令全部通過。
- UI 根因：v5.3.354 新增拾取列只設定 `min-height`，Android Chrome 因而顯示原生白色 button；同時共用 `.encounterOverlay` backdrop 的 radial-gradient stop 誤寫為 `6`，屬無效 CSS。
- 修正：調查拾取 overlay 明確提供深色 backdrop；拾取／disabled 按鈕明確套用 ZeroCase 深色樣式；共用 encounter backdrop stop 修正為 `62%`。
- 麥琪新遊戲測試背包：冠軍指虎、止痛藥×1、繃帶×3、夾板×2、抗生素×1；其餘可攜物品與所有槍彈預載清零，firearm=無。只影響新遊戲初始化。
- 舊存檔、存檔 schema、拾取 claim、容量算法、物品能力、戰鬥數值均不變。
- SHA 文件建立前：1088 檔／237 JS／80 standalone；相對 v5.3.354 基準（排除舊版 SHA 文件比對）：996 個既有檔案不變、87 個既有檔案預期修改、3 個新增、0 刪除；未發現非預期刪除。
- 功能直接修改：`js/core/game-runtime.js`、`js/exploration/region-system.js`、`index.html`；既有配裝斷言同步：v201/v317/v326/v337/v348 測試。其餘既有變更為正式版本 metadata／目前版本斷言／standalone 同步與文件。
