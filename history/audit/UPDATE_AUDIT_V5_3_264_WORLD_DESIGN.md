# ZeroCase v5.3.264 — 世界設計／世界狀態契約

## 範圍
本版是設計與工程契約版，不新增可玩區域、不改地圖／戰鬥／探索 runtime 行為。

## 新增
- `WORLD_DESIGN.md`：十四個主要區域、雙主角序章、區域專屬資源、跨區域依賴、供電中盤事件、終盤研究所首尾呼應與建議實作階段。
- `WORLD_STATE_CONTRACT.md`：世界級 flags、known/unlocked/discovered 分層、單一 owner 原則、供電契約、隱藏資訊、存檔遷移邊界。
- `scripts/test-v5.3.264-world-design-docs.js`：鎖定主要區域與核心世界旗標文件契約。

## 明確未做
- 未建立 `js/world/world-state.js`。
- 未提升 save schema。
- 未新增消防局、學校、醫院、港口、發電廠等 runtime 地圖。
- 未改現有 v5.3.263 迷霧、鏡頭、調查／互動、音效與戰鬥規則。

## 下一階段
先做世界狀態 owner 骨架與現有 `regionState.unlockedThemes` 相容，再以「街區 ↔ 消防局」驗證第一個跨區域工具回訪循環。
