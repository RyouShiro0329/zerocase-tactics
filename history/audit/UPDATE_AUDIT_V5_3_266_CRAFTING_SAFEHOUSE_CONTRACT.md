# ZeroCase v5.3.266 — 製作／安全屋契約與版本閘門補強

## 範圍
本版是規則定義與發布流程修正版本，不開放實際製作系統，不新增材料掉落，不改旅館玩法。

## 修改
- 新增 `CRAFTING_SAFEHOUSE_CONTRACT.md`，固定 6 種核心材料、配方解鎖、拆解損耗、安全屋功能區、升級方向與未來 owner 邊界。
- 明確規定旅館為序章，不開完整製作；安全屋在離開旅館、進入城市探索循環後才解鎖。
- `city_power_restored` 繼續由 `ZERO_CASE_WORLD_STATE` 擁有，未來安全屋不得另建同義供電旗標。
- 修正 `CURRENT_HANDOFF.md` 接手前 SHA-256 指令殘留舊版號的問題。
- 強化 `scripts/check-version-consistency.js`：正式檢查「接手前必做」區段，不允許殘留過期 SHA-256 版本。
- save schema 維持 5；本版沒有新增 runtime 材料、配方或安全屋狀態。
