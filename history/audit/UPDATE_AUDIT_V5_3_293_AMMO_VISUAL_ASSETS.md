# ZeroCase v5.3.293 — 彈藥正式視覺資產

- 母檔：ZeroCase_v5.3.292.zip
- 新增五項正式 JPEG：9×19mm、.500 S&W Magnum、12 Gauge、7.62×51mm NATO、.308 Winchester。
- 上傳來源實際皆為 JPEG/RGB，正式副檔名採 `.jpg`。
- 新增 `ZERO_CASE_AMMO_VISUAL_ASSETS` 作單一彈藥視覺路徑 registry。
- 現有 `ammo9` 使用 9×19mm 正式圖；`shell`／Remington 870 ammoImage 使用 12 Gauge 正式圖。
- .500／7.62 NATO／.308 僅建立未來資產映射，不新增玩法定義。
- standalone 由相同正式 JPEG bytes 內嵌。
- 不改 save schema 9、戰鬥數值、庫存數量、AI、射程或掉落規則。

## 差異／驗證摘要
- 母檔：728 個檔案／165 個 JS／69 個 standalone 模組。
- SHA 文件建立前：737 個檔案／166 個 JS／70 個 standalone 模組；新增 9，刪除 0。
- CURRENT_HANDOFF 必要回歸測試：95 項（其中版本發布閘門於 SHA 建立後執行）；其餘 94 項先行全數通過。
- 全部 166 個 `js/`／`scripts/` JavaScript syntax check 通過；runtime owner 與 standalone sync 通過。
- Android `content://`、手機實際顯示、觸控、音效、動畫與完整實機遊戲流程：未測試。
