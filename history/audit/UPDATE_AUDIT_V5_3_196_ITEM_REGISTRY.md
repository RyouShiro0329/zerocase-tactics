# 《零號病例》v5.3.196 — 道具與戰利品 Registry

## 基準與範圍
- 唯一母檔為完整驗證通過的 `ZeroCase_v5.3.195.zip`。
- 本階段只整理既有背包道具、醫療用品與戰利品的資料 owner 及消費資料流。
- 不新增道具，不修改治療量、恐懼效果、數量上限、掉落數量、掉落機率、亂數順序、介面或存檔 schema。

## 修改
- 新增 `js/items/item-registry.js`，集中 12 筆既有定義、別名、狀態欄位、顯示、用途、效果、丟棄規則、數量操作與戰利品生成。
- `game-runtime.js` 的道具詳情、使用效果、戰利品生成／入庫／圖示改查 Registry。
- `inventory-grid.js` 的正式道具順序、數量讀取、扣除、丟棄與格位歸零判定改查 Registry。
- `status-system-v1.js` 的三種醫療用品列、數量與用途改查 Registry；負面狀態實際清除流程仍由狀態 owner 執行。
- `unified-item-visuals.js` 的詳情圖示改查 Registry；素材仍由既有 asset registries 擁有。
- v5.3.190 與 v5.3.195 測試只補入新正式相依／動態模組數讀取，未降低原有斷言。

## Owner 與載入順序
- `ZERO_CASE_ITEM_REGISTRY` 與 `ZERO_CASE_ITEMS` 唯一 owner：`js/items/item-registry.js`。
- 載入順序：武器 Registry → 道具 Registry → 敵人 Registry → game runtime → 狀態／背包消費模組。
- standalone 由正式 manifest 生成，正式內嵌模組由 51 個增為 52 個。

## 存檔相容性
- 存檔 schema 維持 1；所有道具仍使用既有 `reserveAmmo`、`weaponAmmo`、`med`、`cells`、`saveRibbons`、`bandages`、`splints`、`antibiotics` 欄位。
- 無版本舊存檔、schema 1、損毀主存檔、自動備份回復與較新 schema 阻擋測試維持通過。

## 發布閘門
- 執行全部 JS 語法、standalone 內嵌語法、DOM ID、路徑、runtime owner、standalone 同步及 v5.3.190～v5.3.196 回歸測試。
- v5.3.196 專用測試鎖定定義、欄位、效果、數量同步、醫療上限、丟棄規則、掉落結果與亂數呼叫次數、消費端、載入順序、owner 及存檔 schema。
- 自動測試無法取代 Android `content://`、手機觸控、拖曳、動畫、音效與完整實機遊戲流程。

## 完整性預期
- v5.3.195 原有 268 個檔案全部保留，刪除 0。
- 新增道具 Registry、版本紀錄、稽核、測試及兩份 SHA 檔，共 6 個檔案；正式專案預計 274 個檔案、63 個 JS。
