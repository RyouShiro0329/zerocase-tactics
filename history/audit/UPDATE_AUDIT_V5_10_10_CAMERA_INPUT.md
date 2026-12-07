# ZeroCase v5.10.10｜格外敵人箭頭與攻擊輸入鎖
- 正式開發模式；唯一母檔 ZeroCase_v5.10.9.zip，177579339 bytes，SHA-256 b3d4d35ed3c15ee75588a5b2dfefec86e255ecbde7d141f2ff7bd5aae8ee5c8c。直接 Parent5.10.9 Build445；PATCH5.10.10 Build446，發布時間 2026-10-11T15:31:13+08:00。
- Terrain將紅色短箭頭改至grid呈現層，與玩家格四邊保留4px間隙（包含旋轉箭頭尺寸），不遮姓名／立繪。依實際格中心／寬高算準確角度，只指目前可見存活敵人；不畫長線，移動／死亡／揭露清除沿原render更新。
- Camera.apply不將手動拖曳的像素位置量化回格中心；PAN第一個有效pointermove即同步cameraManual與清除focus，避免尚未scroll事件就render的競態。非攻擊敵移動與整輪重繪保留手動視角；原attack framing與回玩家流程保持。
- Combat controller既有owner私有presentation tokens持有攻擊输入鎖，提供inputLocked／beginPresentation／endPresentation方法；不增加global。Cinematic實際prepareEnemyAttack前開始，至FX與浮字等待結束finally解除；玩家正式selectCombatTarget驗證後演出同樣finally解除。普通移動／装填／瞄準／預警不鎖，不以SW.busy替代攻擊判定，保留非攻擊敵輪plan。
- PAN立即取消目前指標捕捉／拖曳，阻pointer／wheel／click；解除需新手勢。既有modular-core唯一事件owner守門戰鬥／modal操作；戰鬥root inert與button.disabled呈現同步render，保留原disabled。重疊token各自釋放，換圖／離場清理旧token，例外／取消不留鎖。存檔不新增字段，schema17／五槽／zcsave與新舊資料相容保持。
- 82 HTTP模組／71 CSS／278媒體／5事件owner／57critical APIs與順序、原素材bytes保持；external-http單根入口，不建立standalone第二實作。沒有改AI／傷害／時序／Noise／Visibility規則／連續調查互動。
- 母檔243必要baseline與332JS語法、ZIP全2140檔逐bytes、Identity／版本／owner／HTTP實際通過。新永久必要回歸 node scripts/test-v5.10.10-camera-input.js；唯一舊測試調整為格外overlay root子層數，其他鏡頭／visibility／音效斷言保持。白名單及紅綠／完整回歸／差異見docs/camera-input-v5.10.10/。
- 必須完整回歸、白名單、SHA／自校驗、Identity／owner／HTTP、正式packager、最終ZIP新解壓及保存後重取全驗通過才交付。未測試：Android實機／真實觸控／喇叭聲畫及完整人工遊玩，環境無實機與可操作目標瀏覽器；VM／DOM不等於實機。
發布前实际通過244必要項／333JS語法及17直接功能組，0失敗／0略過。既有Combat controller以presentationScope(actor)私有WeakMap持有每次行動cleanup，prepare才取得token，原AI函式簽名與呼叫保持；紅測試在唯一母檔17組實際失敗後轉綠。

修改遵守先驗證母檔→先白名單→最小修改→直接紅綠→必要回歸→差異稽核→SHA→正式ZIP新解壓→保存重取验证順序。前版四份root metadata原bytes依正式規則歸檔，其他既有檔無刪除。
