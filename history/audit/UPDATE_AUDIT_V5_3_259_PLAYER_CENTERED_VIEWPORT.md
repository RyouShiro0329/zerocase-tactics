# ZeroCase v5.3.259 — Player-centered 5×5 viewport

- 修正玩家移動後僅解除 cinematic hard lock、但未保證最終 5×5 viewport 以玩家為中心的問題。
- camera controller 新增 `recenterPlayer()`：清除 pin、恢復 player-follow，並以 `(player col - 3, player row - 3)` 定位，使非邊界位置固定在 5×5 第 3 列／第 3 欄。
- 玩家合法移動 render 完成後，以雙 requestAnimationFrame 在排版穩定後再次執行重定位，避免 Android `content://` 下 layout/scroll 時序留下舊視角。
- 地圖邊界仍使用 clamp，因此靠近 15×15 邊緣時角色可合理偏離中央。
