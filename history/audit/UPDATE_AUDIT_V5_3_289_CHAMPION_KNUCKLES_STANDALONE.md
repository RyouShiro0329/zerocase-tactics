# ZeroCase v5.3.289 更新稽核 — 冠軍指虎 standalone 內嵌

- 母檔：`ZeroCase_v5.3.288.zip`。
- 根因：v5.3.288 僅將 `ZERO_CASE_ITEM_ASSETS.knuckle` 指向外部 `assets/items/champion-knuckles.jpg`，Android `content://` 單檔開啟根目錄 `index.html` 時無法解析該相對資產。
- 修正：`scripts/build-standalone.js` 讀取同一正式 JPEG，於 standalone 建置階段將 `knuckle` 映射轉為 `data:image/jpeg;base64,...`；模組來源仍保留 canonical 外部路徑。
- UI、物品 registry、footprint、戰鬥數值、背包／儲物箱與 save schema 9 均未變更。
- 新增 `scripts/test-v5.3.289-champion-knuckles-standalone.js`，驗證 standalone 內嵌位元組與無外部相對路徑依賴。
- Android `content://` 實機仍需裝置驗收。
