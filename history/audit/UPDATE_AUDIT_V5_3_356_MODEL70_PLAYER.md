# ZeroCase v5.3.356 更新稽核｜Model 70 玩家版

- 基準：本次上傳 `ZeroCase_v5.3.355.zip`，SHA-256 `28d78709d571c9c72c3d17a84ca901befb7a33d11700760041edc70b723d17ec`，136,406,878 位元組。
- 授權基準文件修正：`CURRENT_HANDOFF.md` 正式基準上一版由誤植 v5.3.353 修正為 v5.3.354；功能修改仍由 fresh v5.3.355 展開。
- Model 70：玩家化、2×1、5 發、.308 Winchester、70～170、射程 8、強制瞄準、破甲、無穿透、逐發填彈。
- 破甲只略過傷害減免／護甲層，不略過命中、射程、LOS；破甲命中不消耗巨噬者護甲層。
- 瞄準 UI 改為「消耗行動值 1」。
- 新增程序式 Model 70 VFX：槍口閃焰、狙擊彈道尾跡、命中衝擊、自動拉栓聲。
- 不新增取得地點／敵人掉落／彈藥贈送，避免未授權改變探索與掉落規則。
- 新增：`js/weapons/model70-effects.js`、`scripts/test-v5.3.356-model70-player.js`、本 BUILD_VERSION／稽核／SHA 文件；刪除 0。
- standalone：81 模組。save schema 不變。
- 實機未測：Android content://、手機觸控、彈道動畫視覺、音效平衡、完整遊戲流程。
- SHA 建立前：1094 檔／239 JS／81 standalone；相較 v5.3.355：既有檔案變更 91、新增 4、刪除 0。正式 SHA 文件建立後為 1096 檔。
- 發布前：239 個 JS source syntax、runtime owner（5 event scopes／53 critical APIs）、81 模組 standalone 同步、版本一致性非發布模式、154 條既有非發布命令與 v5.3.356 專項均通過。
