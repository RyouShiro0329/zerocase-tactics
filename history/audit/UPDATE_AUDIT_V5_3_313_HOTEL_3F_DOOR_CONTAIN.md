# ZeroCase v5.3.313 更新稽核

- 基準：ZeroCase_v5.3.312.zip。
- 範圍：旅館三樓關門／開門資產格內完整顯示。
- 關門與開門均使用 100% × 100% 顯示盒，`object-fit: contain`、置中，不裁切原始資產。
- 原始 JPG 未修改；玩法、碰撞、AI、LOS、射線、存檔均未修改。
- Android content:// 與手機實際畫面：未實機測試。

## 驗證狀態
- 專項房門完整顯示回歸：通過。
- 版本一致性：通過（建立 SHA 前非 release gate）。
- runtime owner：通過（5 個事件範圍／42 個 critical APIs）。
- standalone：71 模組已重建；完整 `--check` 與全套回歸在目前執行環境 300 秒限制內未完成，標示未測試完成，不宣稱通過。
