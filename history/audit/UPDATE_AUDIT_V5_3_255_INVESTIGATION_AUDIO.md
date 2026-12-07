# ZeroCase v5.3.257 — Investigation Audio

- 基準：v5.3.254 完整 ZIP。
- 將一般調查音效由抽屜開啟聲改為使用者提供的 `416286__fugeni__rummaging-through-pockets.wav`，轉為單聲道 96 kbps MP3 data URI，供 Android `content://` standalone 使用。
- 新音效 key：`investigateRummage`。
- `investigate()` 改為播放 `investigateRummage`；不再播放 `drawerOpen`。
- 移除「調查」按鈕文字觸發 `drawerOpen` 的泛用 click hook，避免調查動作重複／錯誤播放抽屜聲；實際抽屜文字仍可保留 drawerOpen。
- 第二個較長 handbag 素材保留為候選，這版未加入以避免增加 standalone 體積與過長音效。
- 新增 `scripts/test-v5.3.257-investigation-audio.js` 回歸測試。
