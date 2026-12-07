# ZeroCase v5.3.294 — 彈藥視覺 owner 清理

- 母檔：正式 `ZeroCase_v5.3.293.zip`。
- 根因：`unified-item-visuals.js` 仍內嵌舊 `SHELL_ICON`，並在初始化尾端重新指定 `ZERO_CASE_ITEM_ASSETS.shell`；同時 12 Gauge Item Registry 仍優先讀取 `remington870.ammoImage`，造成正式彈藥資產雖已導入，runtime 仍存在多個視覺 owner／fallback。
- 修正：9×19mm 與 12 Gauge 的 Item Registry 以 `ammoVisualKey` 直接解析 `ZERO_CASE_AMMO_VISUAL_ASSETS`；unified inventory/detail 同樣只解析 canonical ammo visual owner。
- 移除 runtime 舊 `SHELL_ICON` SVG 與其覆寫行為。
- Remington 870 的 ammoImage 相容橋接改由 canonical `ammo_12_gauge` 取得，不再自行擁有另一份彈藥圖片。
- `ZERO_CASE_ITEM_ASSETS.ammo/shell` 保留為相容 alias，但來源仍是 canonical ammo visual assets，不含舊圖片 bytes。
- 不改彈藥數量、武器數值、掉落率、背包 footprint、save schema 9 或戰鬥規則。
- 新增 `scripts/test-v5.3.294-ammo-visual-owner.js`。
