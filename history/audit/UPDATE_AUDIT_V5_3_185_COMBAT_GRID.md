# 《零號病例》v5.3.185 — 戰鬥棋盤 15×15

## 唯一母檔
使用者上傳的（ok）ZeroCase_v5.3.184.zip；原 ZIP 保留未修改。修改前既有 SHA256SUMS_v5.3.184.txt 全數通過。

## 預期與實際修改檔案
以下白名單與實際 SHA-256 變更完全相同，無非預期差異：
- `ARCHITECTURE.md`
- `DEVELOPMENT_RULES.md`
- `index.html`
- `js/battlefield/terrain-system.js`
- `js/camera/camera-controller.js`
- `js/combat/cinematic-camera.js`
- `js/combat/combat-controller.js`
- `js/combat/combat-map-pan.js`
- `js/core/game-runtime.js`
- `js/terrain/terrain-assets.js`

## 修改內容與相依關係
- 戰場由 10×15／150 格更新為 15×15／225 格。手機視野保持 5×5。
- terrain-assets 的 ROWS／TOTAL 控制 generateMap、freeCells、enemySlots、render12 與 gridSlot 邊界；保留地形模板、密度與敵人數量規則。
- camera-controller 的 point、pan、combatCameraCenterForSlot；combat-map-pan 的 fitPlayer、focusSlot、updateCameraState；cinematic-camera 的 cameraPointForSlot、updateRoundUI 同步尺寸與垂直範圍。
- game-runtime 的 positionCombatViewport 同步棋盤高度、列數及備援座標換算。
- DOM：grid、gridViewport、gridViewportHint；CSS：#combat .grid。沒有新增 DOM ID、事件綁定、controller 或資源。
- standalone index.html 逐一同步本次七個來源模組，沒有重新建構專案。

## 完整性與檔案稽核
- 原有 206 個檔案全部保留；196 個內容完全不變，10 個按白名單修改，刪除 0 個。
- 原有 47 個 JS（含備份）全部保留；正式 js/ 45 個。
- 所有既有備份、素材、歷史版本與稽核文件保留。
- 新增 4 個本版紀錄：BUILD_VERSION_V5_3_185.txt、本報告、SHA256SUMS_v5.3.185.txt 及其 .sha256。

## 驗證
- 47 個 JS、43 段 inline script：node --check 全數通過。
- 42 個 bundled module 與來源完全一致。
- 修改前後 DOM ID 清單相同，無重複 ID；外部引用清單相同且路徑存在；事件註冊未變更。
- Node VM 實際載入地形與鏡頭模組，搭配模擬 DOM 與既有核心函式：225 格座標往返、225 格渲染、100 次隨機地圖與逃離路線、新區域移動、底部邊界、四方向限制、障礙阻擋、斜角近戰、射線遮擋、敵人 BFS、逃離點、鏡頭下半部定位通過。
- 可能受影響的舊功能：上述移動、戰鬥判定、逃離與鏡頭功能已做程式層回歸。
- 背包、醫療、拖曳、丟棄、探索、保存／讀取與事件處理未修改；以差異檢查確認保留，未宣稱完成全遊戲互動回歸。
- 環境無可用瀏覽器執行檔，因此沒有完成實際瀏覽器畫面與手機觸控測試。
- ZIP 完整解壓與所有本版 SHA-256 於交付前由封裝程序逐檔驗證；失敗即停止交付。

## 測試入口
解壓完整 ZIP 後開啟根目錄 index.html。
