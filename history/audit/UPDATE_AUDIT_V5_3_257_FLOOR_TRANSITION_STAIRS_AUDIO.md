# v5.3.257 樓層切換樓梯音效

- 母檔：ZeroCase v5.3.256。
- 需求：一般「互動」維持既有通用音效；只有跨樓層 connector 額外播放原本既有的走樓梯音效。
- 修改 owner：`js/exploration/region-system.js`。
- 旅館節點新增資料驅動 `floor`：地下實驗室 0、一樓 1、二樓 2、三樓 3。
- `playRegionFloorTransitionSound(toId)` 僅在來源與目的 floor 不同時播放既有 `stairsUp`；同樓層移動與調查不播放。
- 不新增新音效資源，不改一般互動 click。
- TDD：`scripts/test-v5.3.257-region-floor-stairs-audio.js` 先失敗後通過。
