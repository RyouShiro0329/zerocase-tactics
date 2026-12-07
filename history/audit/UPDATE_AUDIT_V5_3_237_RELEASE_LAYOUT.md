# ZeroCase v5.3.237 更新稽核

- 基準母檔：ZeroCase_v5.3.236.zip。
- 修正手機探索棋盤高度：<=420px 時 5×5 viewport 為 78vw 正方形並置中，避免遮住底部主功能列。
- 修正發布流程：版本一致性閘門新增 CURRENT_HANDOFF SHA 命令版本檢查與正式 ZIP 目標檔名檢查。
- 收斂 v5.3.235／v5.3.236 遺留的 current-version metadata 漂移至 5.3.237。
- 未刪除既有檔案；事件、戰鬥、背包、醫療、負面狀態、存檔 schema 與遊戲數值不變。
