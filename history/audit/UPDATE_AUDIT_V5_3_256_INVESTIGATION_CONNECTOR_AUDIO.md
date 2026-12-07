# v5.3.257 調查連接點音效修正

- 根因：v5.3.255 將 `investigateRummage` 掛在舊 `investigate()` 路徑，但戰鬥地圖的調查實際走 `ZERO_CASE_REGIONS.useConnector()`，因此只聽到按鈕點擊聲。
- 修正：在 investigation connector 的實際執行分支播放 `investigateRummage`。
- 保留 UI 點擊聲；翻找聲作為調查動作 Foley 疊加播放。
