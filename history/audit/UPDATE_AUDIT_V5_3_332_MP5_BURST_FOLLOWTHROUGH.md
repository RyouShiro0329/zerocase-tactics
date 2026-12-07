# UPDATE AUDIT V5.3.332 — MP5 五連發續射判定／散射彈道

## 基準
- 母檔：`ZeroCase_v5.3.331.zip`
- 母檔 ZIP SHA-256：`964a12dfb7a9f075c9ea2b492e8f0dd8583f1e5cdb310054be19c2016fa42460`

## 本版目的
1. 修正背包／物品詳情中 MP5 仍寫成「三連發」的舊文字。
2. 依使用者明確要求，MP5 五連發在目標於前段射擊死亡後，後續成功命中仍要計入「命中 X 發」；但不再對已死亡目標追加 HP 傷害。
3. 修正 MP5 五發彈道視覺：必須真的看出 5／4／3／2／1 顆短彈丸，且每發路徑有輕微隨機散射，不再完全重疊成單一直線。

## 修改檔案
- `js/items/item-registry.js`
- `js/core/game-runtime.js`
- `js/combat/cinematic-camera.js`
- `scripts/test-v5.3.329-mp5-hit-accounting.js`
- `scripts/test-v5.3.331-mp5-short-projectile.js`
- `scripts/test-v5.3.332-mp5-burst-followthrough.js`
- `CURRENT_HANDOFF.md`
- 版本／發布 metadata 與 SHA 檔

## 具體修改
### 1) 物品文字
- MP5 物品描述由「只能以三連發射擊」改為「固定以五連發射擊」。

### 2) 命中統計規則
- `executeMp5BurstAttack()` 與 `cinematicMp5Burst()` 改為：
  - 每發先做命中擲骰。
  - 命中就先計入 `hits`。
  - 只有目標仍存活時才進入 `applyPlayerDamageToEnemy()`。
- 結果：敵人若在第 3 發死亡，第 4、5 發若命中，戰鬥紀錄仍會顯示「命中 5 發」，但後兩發不再造成額外 HP 傷害。

### 3) 彈道視覺
- `playMp5BurstFx()` 仍只使用 `pistol_bullet` 第 1 幀。
- 裁切範圍收緊，避免把右側分離尾跡一起帶進來。
- 每發加入小幅 `scatterX / scatterY`，使 5 發從同一槍口出發但飛向略有差異的終點。
- 保持 `95ms` burst cadence；散射只影響視覺，不影響 LOS、命中率、傷害或任何實際判定。

## 回歸重點
- 既有 handoff 基準、version consistency、runtime owner、standalone check 需全部通過。
- MP5 專項需覆蓋：
  - 五連發文字
  - 死亡後續發命中計數
  - 短彈丸與隨機散射

## 風險與限制
- 未在真機 Android `content://` 上人工驗收；手機實際觀感、亮度、粒子辨識度與音訊體感仍需使用者裝置驗收。
