# 《零號病例》 v5.3.183 更新稽核

## 本次需求
1. 背包內的子彈只代表「備用彈藥」，丟棄只能扣除備用彈藥。
2. 槍內目前彈倉的子彈不顯示、不參與背包丟棄。
3. 恢復「醫療處置」獨立介面，位於背包內容最上方；下方才是背包 20 格。
4. 醫療處置：繃帶、夾板、抗生素不進入背包 20 格，不可拖曳、不提供丟棄。
5. 醫療處置道具單項堆疊上限 99。

## 預期修改檔案
- `index.html`
- `js/core/game-runtime.js`
- `js/inventory/inventory-grid.js`
- `js/status/status-system-v1.js`

## 實際內容變更
- `index.html`
  - 同步 bundled core / inventory / status 程式。
  - 移除舊版醫療處置隱藏 CSS，恢復為背包上方獨立框。
- `js/core/game-runtime.js`
  - 背包子彈數量改只顯示 `reserveAmmo`。
  - 子彈詳細資訊改只顯示備用彈藥。
  - 戰鬥 HUD 原本的槍內彈藥顯示不變。
- `js/inventory/inventory-grid.js`
  - `ammo` 背包計數改只取備用彈藥。
  - 丟棄子彈只扣 `reserveAmmo`，不再碰槍內彈倉。
  - 醫療處置不再進入 20 格網格。
  - 醫療處置不可丟棄。
  - 醫療處置詳細視窗只保留使用按鈕。
  - 背包網格維持 20 格雙欄與既有拖曳交換機制。
- `js/status/status-system-v1.js`
  - 醫療處置框恢復到背包網格之前。
  - 醫療處置按鈕獨立於 inventory drag owner。
  - 繃帶、夾板、抗生素數量統一限制 0～99。
  - 提供 `addTreatmentSupply()` 作為後續取得醫療處置道具的唯一加入口，並強制 99 上限。

## 未修改／回歸重點
- 戰鬥系統、戰棋地圖、Camera、回合預告未修改。
- 探索／調查按鈕與頁面路由未修改。
- 背包 20 格編號／排列規則未修改：左上起第 1 格、右上第 2 格、左下第 3 格，實際介面不顯示編號。
- 空格拖曳與既有道具交換邏輯保留。
- 子彈盒的「檢視」按鈕規則保留：背包子彈詳細視窗不顯示使用／檢視操作，只保留丟棄備用彈藥。

## 靜態檢查
- 正式 JS 全部 `node --check`：PASS
- `index.html` inline script：43 個，全部 `node --check` PASS
- 靜態 HTML ID 實體重複檢查：PASS（無重複 DOM ID）
- source / bundled inventory module：PASS
- source / bundled status module：內容同步（bundled 僅省略 source 首行模組檔案註解，功能內容一致）
- ZIP 完整解壓：待最終封裝後驗證
- SHA-256：待最終封裝後重新計算並逐檔驗證

## 版本差異
- 與 v5.3.182 基準相比，既有檔案實際內容變更僅：上述 4 個預期檔案。
- 無既有檔案刪除。
- 新增本版本 build / audit / SHA 索引檔案。
