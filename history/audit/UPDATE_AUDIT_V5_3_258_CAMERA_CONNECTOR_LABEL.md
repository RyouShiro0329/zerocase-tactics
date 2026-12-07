# ZeroCase v5.3.258 — Camera Follow + Connector Label

- 修正玩家移動後 cinematic camera hard lock 未解除，導致手機戰鬥視窗不再以玩家為中心。
- 玩家每次合法移動前清除 camera pin/hard lock，再由既有 camera controller 依新 playerSlot 置中。
- 上樓／下樓連接點不再隱藏文字；所有非調查 connector 顯示底部小型動作標籤，不遮住 EXIT 圖示與玩家。
- 調查物件維持既有深金／灰色狀態樣式。
- 新增 v5.3.258 回歸測試。
