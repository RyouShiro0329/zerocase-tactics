# ZeroCase v5.3.292 更新稽核 — 貝瑞塔視覺 owner 清理

- 母檔：`ZeroCase_v5.3.291.zip`。
- 根因：`item-assets-v2.js` 先設定新版 `pistol`，但後載入的 `item-assets-v1-legacy.js` 又用舊 PNG data URI 覆寫同一 key，因此背包／詳情仍顯示舊手槍。
- 修正：legacy asset 模組改為只補缺少的 key，且移除舊 `pistol` 內嵌 bytes；新版 `pistol` 不再可被 legacy 覆寫。
- Item Registry 的 firearm icon 會優先依 `weaponId` 讀取 `ZERO_CASE_WEAPON_VISUAL_ASSETS`，貝瑞塔由 `beretta92f` 成為唯一正式 firearm visual owner。
- 正式貝瑞塔來源仍為 `assets/weapons/beretta-92f.jpg`，standalone build 由同一 bytes 內嵌。
- 本次收到的貝瑞塔正式檔實際為 JPEG（RGB），JPEG 不具 alpha channel；因此其黑色背景是圖片 bytes 本身，不是 CSS 或遊戲背景加上的。真透明需使用帶 alpha 的 PNG/WebP 正式來源替換。
- 不改武器數值、彈藥、背包／儲物箱、戰鬥、save schema 9。
