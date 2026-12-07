# UPDATE AUDIT V5.3.334 — MP5 手機實機彈丸辨識度

## 基準
- 母檔：`ZeroCase_v5.3.333.zip`
- 母檔 ZIP SHA-256：`d3b87a4281bbbec27da1f49f1868bbbf57368840decfccda58f3b107aa1a7b19`
- 修改前：956 檔／212 JS／76 standalone modules；內部 SHA、版本一致性、runtime owner、standalone 同步與 129/129 handoff baseline 通過。

## 實機依據
使用者提供 Android `content://` 錄影 `225051.mp4`。v5.3.333 雖已使用 5 個程序式 projectile DOM，但手機上仍呈現近似連續亮線／密集彈幕，無法清楚辨識五發。

## 最小修正
- 只修改 `js/core/game-runtime.js` 的 `playMp5BurstFx()` 視覺呈現，不改戰鬥判定。
- 飛行物由橫向短亮線改為 3～5px 的圓形短彈丸，不使用 `pistol_bullet` sprite，不產生 tracer 尾巴。
- 每發散射改為相對射擊方向的垂直偏移，終點隨機偏移約 0.12～0.36 格，讓散射在任意射擊方向都可辨識。
- 單顆飛行生命週期限制為 58～78ms，短於固定 95ms burst cadence，因此上一顆必須在下一發建立前移除；五連發在任一時刻不會堆疊成一整條 projectile 光帶。
- 保持 shots 驅動 5／4／3／2／1 顆 projectile。

## 不變
- MP5 五連發、95ms cadence、29～41／發、命中率、耗彈、LOS、高地、音效、彈殼、命中統計、save schema、Beretta VFX 全部不變。

## 實機限制
- 本環境無法替代 Android 手機肉眼驗收；最終 projectile 大小、亮度、五發節奏與散射觀感仍須使用者在實機確認。
