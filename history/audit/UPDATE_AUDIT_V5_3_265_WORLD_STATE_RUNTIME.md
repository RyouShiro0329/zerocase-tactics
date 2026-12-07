# ZeroCase v5.3.265 — World State Runtime

## Scope
將 v5.3.264 的 `WORLD_STATE_CONTRACT.md` 落地為正式 runtime owner；本版不新增地圖。

## Changes
- 新增 `js/world/world-state.js`，公開 `ZERO_CASE_WORLD_STATE`。
- 世界級 flags、known/unlocked themes、discovered secrets、changed nodes 由單一 owner 管理。
- `regionState.unlockedThemes` 保留為向後相容 alias，由 canonical world state 接管。
- `region-system.js` 的區域解鎖改優先走 world-state owner。
- save schema 4 → 5；舊存檔自動建立 worldState，並遷移既有 unlockedThemes。
- standalone / runtime owner / runtime health 正式登錄 world-state owner。

## TDD
先新增 `scripts/test-v5.3.265-world-state-runtime.js` 並確認因 owner 尚不存在而失敗，再實作最小 owner 與 migration。
