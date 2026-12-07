# ZeroCase v5.3.314 更新稽核

- 基準：ZeroCase_v5.3.313.zip。
- 依 Android `content://` 實機截圖修正旅館三樓房門仍被拉伸／裁切的 CSS 優先權問題。
- 根因：全域 `.terrainArt img` 使用 `object-fit:fill!important`，優先於房門原有未加 `!important` 的 `object-fit:contain`。
- 最小修正：只提高 `.hotelDoorIcon` 的 `object-fit:contain` 與 `object-position:center center` 優先權，使關門／開門都以完整原圖等比例縮入單一格位，不裁切、不拉伸。
- 不修改原始 JPG、門互動、碰撞、移動、AI、LOS、射線、戰鬥、地圖格局或 save schema 9。
- Android `content://` 最終實際畫面需由玩家以新版再次驗收。

## 驗證結果
- CURRENT_HANDOFF 原 108 項必要回歸：分批全部通過；本版新增房門優先權回歸：通過。
- 全部 188 個 JS 語法：通過。
- runtime owner：通過（5 個事件範圍／42 個 critical APIs）。
- standalone：71 模組重建並同步檢查通過。
- 版本一致性 release gate：通過。
- Android `content://` 新版最終門畫面：未實機測試，待玩家驗收。
