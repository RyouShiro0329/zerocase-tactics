# v5.8.3 靜態審查

- Critical：0。
- Important：0。
- HP 真實值與傷害／死亡 commit 路徑未改；新增狀態僅存在 DOM dataset、WeakMap key 與當下像素寬度，沒有進入 save。
- 同 HP 的重複 render 會保留進行中的 transition；若 DOM 因 target／狀態改變而重建，會從重建前的實際視覺寬度續播至同一目標，避免提前跳到終點。
- 治療與初次 render 不套扣血慢動畫；只有目標 HP 下降時動畫。
- 50 HP 刻度只建立小於 maxHp 的內部分隔線，不會在右端再疊一條 maxHp 邊界。
- 陣營分類優先：玩家／friendly 類別 → 藍；Enemy Registry `isInfected()` 或感染 faction → 紅；其餘 → v5.8.2 玩家原淺灰。
- 瀏覽器與手機實際視覺：未測試。
