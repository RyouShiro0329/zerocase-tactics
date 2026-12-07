# 《零號病例》v5.3.129 — 戰鬥「技能」按鈕更新稽核

## 本次白名單
- `index.html`
  - 戰鬥分類按鈕：`data-combat-menu="defense"` → `data-combat-menu="skill"`
- `js/core/game-runtime.js`
  - `toggleCombatMenu()`
  - 新增 `openCombatSkillTree()`
  - 防禦選單改為技能選單
- `js/core/modular-core-v4.js`
  - 戰鬥 action router 新增 `openCombatSkillTree`
- `STANDALONE_RUNTIME_BUILD.md`
  - 版本標示更新為 v5.3.129
- `SHA256_STANDALONE_INDEX.txt`
  - 重新計算 standalone `index.html` 雜湊
- `SHA256SUMS_v5.3.129.txt`
  - 新版完整檔案 SHA-256 清單
- `SHA256SUMS_v5.3.129.txt.sha256`
  - 新版清單校驗檔
- `_BACKUP_v5.3.128/`
  - 保留本次修改前的完整基準檔案副本

## 行為變更
1. 戰鬥頁面原「防禦」分類按鈕改為「技能」。
2. 原「格擋／掩體」不再從戰鬥主分類 UI 提供。
3. 「技能」目前提供「技能樹／成長」入口；本次不新增或改寫既有技能效果，避免超出本次白名單。
4. 麥琪既有技能樹資料仍由 `js/characters/maggie-skill-prototype.js` 管理。
5. 非麥琪角色若目前沒有可直接施放的戰鬥技能，會在戰鬥紀錄提示，而不消耗回合。

## 靜態檢查
- Node.js syntax check：`game-runtime.js` PASS
- Node.js syntax check：`modular-core-v4.js` PASS
- `data-combat-menu="defense"`：0
- `data-combat-menu="skill"`：1
- `openCombatSkillTree` route：存在
- ZIP 解壓完整性：PASS

## 與舊功能的可能影響
- 戰鬥主分類原本的「防禦」入口被替換，因此「格擋／掩體」不再由該入口觸發。
- 近戰、槍械、行動、裝備、狀態、背包的既有 action route 未改寫。
- 地圖、鏡頭、敵人生成、武器 VFX、彈藥與戰鬥傷害邏輯未修改。
