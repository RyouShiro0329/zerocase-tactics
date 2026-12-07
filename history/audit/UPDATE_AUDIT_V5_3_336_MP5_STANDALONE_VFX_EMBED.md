# UPDATE AUDIT V5.3.336 — MP5 standalone VFX 內嵌修正

## 基準
- 母檔：`ZeroCase_v5.3.335.zip`
- 母檔 ZIP SHA-256：`bd03d69b0bd5c49273c553700c87b02a3b27a3d0e3430ed4ce56805c7bd1730c`
- 修改前：968 檔／214 JS／76 standalone modules；內部 SHA、release version gate、runtime owner、standalone sync 與 handoff 131/131 均通過。

## 實機問題與根因
- Android `content://` 顯示 MP5 projectile 破圖。
- v5.3.335 新增的 `assets/vfx/mp5/mp5_projectile.png` 與 `mp5_muzzle.png` 沒有被 `scripts/build-standalone.js` 納入素材內嵌流程。
- standalone `index.html` 因此保留相對檔案路徑；單獨以 content URI 開啟時無法保證能解析旁邊的 PNG。

## 最小修正
- `scripts/build-standalone.js` 新增 `MP5_VFX_ASSET_PATHS` 與 `embedMp5VfxAssets()`。
- 建置時驗證 PNG signature，再把兩張 MP5 VFX 轉成 `data:image/png;base64,...`。
- `js/core/game-runtime.js` 正式模組來源不改 VFX 參數、不改戰鬥規則，仍引用專案資產路徑；standalone 由 builder 產生自包含版本。
- 新增 `scripts/test-v5.3.336-mp5-standalone-vfx-embed.js` 防止裸路徑重新進入 standalone。

## 不變項目
MP5 五連發、29～41／發、95ms cadence、散射、projectile 尺寸與速度、命中率、耗彈、LOS、高地、音效、彈殼、傷害紀錄、save、Beretta VFX 均不變。

## 實機限制
Android `content://` 最終視覺仍未在本環境實機操作；交付後需使用者確認破圖消失及 VFX 實際觀感。
