# UPDATE AUDIT V5.3.333 — MP5 五顆獨立彈丸／完整命中傷害紀錄

- 母檔：`ZeroCase_v5.3.332.zip`
- 母檔 SHA-256：`33ec3e04726adcac4ec171e685aa0ab26cf37bc8a1f3a7ff94a6e867f15d25dd`
- MP5 五連發的戰鬥紀錄改為累計每個成功命中的 29～41 傷害擲骰；5 發全中時未受技能倍率影響的紀錄總傷害必為 145～205。實際 HP 仍只扣到 0。
- MP5 飛行彈丸不再使用 `pistol_bullet` sprite；每發建立一個單一短橢圓 DOM projectile，因此 5 發最多只有 5 個飛行彈丸物件。
- 保留 95ms cadence 與輕微隨機散射；不改命中率、LOS、彈藥、音效、彈殼、save 或 Beretta VFX。
- Android `content://` 實機視覺仍需使用者驗收。
