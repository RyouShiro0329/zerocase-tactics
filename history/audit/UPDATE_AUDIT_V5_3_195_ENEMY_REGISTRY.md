# 《零號病例》v5.3.195 — 敵人 Registry

## 基準與範圍
- 唯一母檔為使用者本次上傳且完整驗證通過的 `ZeroCase_v5.3.194.zip`。
- 本階段只整理 6 種既有敵人的資料 owner、生成池、陣營分類與特殊能力參數。
- 不新增敵人，不修改生命、傷害、能力機率、武器、敵人數量、陣營比例、地圖、介面或存檔 schema。

## 修改
- 新增 `js/enemies/enemy-registry.js`，集中敵人定義、生成池、分類、建立流程與戰鬥 profile。
- `game-runtime.js` 移除內嵌敵人定義，敵人建立、傷害、硬化、分類與掉落改查 Registry。
- `terrain-assets.js` 的 75%／25% 陣營選擇與三種敵人循環生成池改由 Registry 提供，隨機呼叫次數與既有分布不變。
- `cinematic-camera.js` 的血怒、額外爆發、流血、再生及遠距增傷改讀 profile，所有原始數值與判定順序不變。
- `status-system-v1.js` 改由 Registry 判定感染攜帶者；`enemy-data.js` 降為相容契約。
- v5.3.193／194 測試的 standalone 數量斷言改讀正式模組 manifest，不降低任何檢查要求。

## Owner 與載入順序
- `ZERO_CASE_ENEMY_REGISTRY` 與 `ZERO_CASE_ENEMIES` 唯一 owner：`js/enemies/enemy-registry.js`。
- 載入順序：武器 Registry → 敵人 Registry → game runtime → 其他消費模組。
- standalone 由正式 manifest 生成，正式內嵌模組由 50 個增為 51 個。

## 存檔相容性
- 存檔 schema 維持 1；敵人仍是戰鬥期暫態資料，讀檔流程不保存戰鬥中敵人。
- 無版本舊存檔、schema 1、損毀主存檔、自動備份回復與較新 schema 阻擋測試維持通過。

## 發布閘門
- 執行全部 JS 語法、runtime owner、standalone 同步與 v5.3.190～v5.3.195 回歸測試。
- v5.3.195 專用測試鎖定 6 種敵人數值、武器彈量、生成比例、生成池、陣營／感染分類、特殊能力參數、載入順序與 owner。
- 自動測試無法取代 Android `content://`、手機觸控、拖曳、動畫、音效與完整實機遊戲流程。

## 完整性預期
- v5.3.194 原有 262 個檔案全部保留，刪除 0。
- 新增敵人 Registry、版本紀錄、稽核、測試及兩份 SHA 檔，共 6 個檔案；正式專案預計 268 個檔案。
