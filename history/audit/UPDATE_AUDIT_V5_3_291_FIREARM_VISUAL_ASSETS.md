# ZeroCase v5.3.291 更新稽核 — 五項槍械視覺資產

- 母檔：`ZeroCase_v5.3.290.zip`。
- 正式導入：貝瑞塔 92F、MP5、FAL、S&W Model 500、溫徹斯特 Model 70。
- 上傳檔名為 PNG，但五張實際 bytes 均為 JPEG；正式收錄為 `assets/weapons/*.jpg`。
- 新增 `js/weapons/weapon-visual-assets.js` 作為槍械視覺資產路徑表；貝瑞塔既有 `pistol` item visual 改指向正式新資產。
- `scripts/build-standalone.js` 由正式 JPEG bytes 內嵌五張 data URI，單檔版不依賴外部路徑。
- MP5、FAL、S&W Model 500 目前沒有既有 gameplay weapon definition，本版只導入資產，不虛構武器規則。
- 不改戰鬥數值、彈藥、AI、背包／儲物箱規則或 save schema 9。
