# UPDATE AUDIT V5.3.335 — MP5 專用射擊 VFX 資產

## 基準
- 母檔：`ZeroCase_v5.3.334.zip`
- 母檔 ZIP SHA-256：`93cd20fddc36a1b3a2aeb691c60f33e89f9a6e00dfab7bee0f868acf050afa2d`
- 修改前：961 檔／213 JS／76 standalone modules；內部 SHA、版本一致性、runtime owner、standalone 同步與 130/130 handoff baseline 通過。

## 實機依據
使用者提供 Android `content://` 實機錄影，確認 v5.3.334 的程序式 CSS 圓點雖能避免長 tracer，視覺仍不像高速 9mm 槍彈。使用者明確同意改採「像手槍一樣使用專門的子彈軌跡資產」方向。

## 最小修正
- 新增 `assets/vfx/mp5/mp5_projectile.png`：透明 PNG，單一短 9mm 彈影＋極短尾光；素材本身只包含一顆彈丸。
- 新增 `assets/vfx/mp5/mp5_muzzle.png`：透明 PNG，MP5 專用緊湊槍口焰。
- `js/core/game-runtime.js` 新增 `ZERO_CASE_MP5_VFX`，由 `playMp5BurstFx()` 使用上述兩個專用資產。
- 移除 MP5 的 CSS 圓點 projectile；每發改建立一個 `<img>`，五連發仍由 `shots` 精確建立 5／4／3／2／1 個 projectile。
- 每發仍保留小幅相對射線垂直散射；projectile 生命週期 64～82ms，短於 95ms cadence，避免同時堆疊成整條光帶。
- MP5 不再使用 Beretta 的 `pistol_bullet` 或 `pistol_muzzle` 視覺素材；Beretta 自身 VFX 完全不改。

## 不變
- MP5 五連發、95ms cadence、29～41／發、命中率、耗彈、LOS、高地、命中／傷害紀錄、音效、彈殼、save schema 全部不變。

## 測試
- 新增 `scripts/test-v5.3.335-mp5-dedicated-vfx-assets.js`。
- `scripts/test-v5.3.334-mp5-mobile-projectile-clarity.js` 改為檢查跨版本不變量：精確 projectile 數量、散射方向、短生命週期、不得回用 Beretta bullet frames；不再要求已被本版正式取代的 CSS pellet 實作。

## 實機限制
- 本環境無法替代 Android 手機肉眼驗收；專用 PNG 在使用者手機上的大小、亮度、速度、散射與五發辨識度仍需實機確認。
