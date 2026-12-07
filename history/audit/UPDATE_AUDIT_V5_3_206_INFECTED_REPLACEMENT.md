# ZeroCase v5.3.206 更新稽核 — 普通感染者整體替換

## 基準
- 正式母檔：`ZeroCase_v5.3.205.zip`
- 母檔 SHA-256：`dab83bfd9ece1546a3f94a65ca7a19001bdfb682d562f9d5c673974716da6950`
- 母檔大小：158,373,682 bytes
- 修改前：323 檔、76 JS、56 standalone modules。
- 修改前 SHA 清單、runtime owner、standalone `--check`、v5.3.190～v5.3.205 回歸測試全部通過。

## 功能變更
- `infected` 顯示名稱改為「感染者」。
- HP：100；近戰傷害：20～30。
- 移除普通感染者舊有流血命中效果與感染觸發；本類型無特殊能力。
- 使用者提供男女兩張 PNG 作為同一 `infected` 類型的隨機外觀；不新增敵人 ID、不改生成池權重。
- 原始素材保存於 `assets/enemies/infected/`，standalone 由 Enemy Registry 內嵌相同 PNG。

## 檔案差異分類
### 功能修改
- `js/enemies/enemy-registry.js`
- `js/combat/cinematic-camera.js`（普通感染者 fallback 顯示名稱）
- `js/core/game-runtime.js`（既有分類文字同步「感染者」名稱）
- `js/core/runtime-health.js`（Enemy Registry 版本契約）

### metadata／standalone 同步
- `js/core/module-manifest.js`
- `build/standalone-modules.json`
- `build/runtime-owners.json`
- `index.html`（正式 builder 生成）

### 測試同步／新增
- `scripts/test-v5.3.195-enemy-registry.js`
- `scripts/test-v5.3.196-item-registry.js`
- `scripts/test-v5.3.199-runtime-health-item-registry.js`
- `scripts/test-v5.3.206-infected-replacement.js`（新增）

### 文件／版本／素材
- `ARCHITECTURE.md`
- `CURRENT_HANDOFF.md`
- `DEVELOPMENT_RULES.md`
- `BUILD_VERSION_V5_3_206.txt`（新增）
- `UPDATE_AUDIT_V5_3_206_INFECTED_REPLACEMENT.md`（新增）
- `assets/enemies/infected/infected_male.png`（新增，使用者原圖）
- `assets/enemies/infected/infected_female.png`（新增，使用者原圖）

## 未變更
- 狂暴感染體、硬化實驗體、人類敵人資料與圖示。
- 敵人生成池與權重、近戰距離、AI 移動 owner。
- 視野 5、手槍／霰彈槍射程與傷害、LOS、高地。
- 技能、背包、醫療、狀態、存檔 schema、地圖。

## 驗證
- 所有來源／測試 JS syntax：通過。
- runtime owner：通過。
- standalone `--check`：通過。
- v5.3.190～v5.3.206 回歸：通過（整批首次因工具總時限中止，分組重跑後全部通過）。
- 實機未測：Android `content://`、手機圖片裁切／清晰度、男女外觀抽選觀感、完整遭遇與戰鬥手感。
