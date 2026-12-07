# 《零號病例》v5.3.186 — 滅菌部隊基地

## 基準與範圍
以本次對話上一版完整交付 ZeroCase_v5.3.185.zip 為唯一基準；開始前逐檔確認工作目錄與 ZIP 相同，v5.3.185 SHA-256 清單通過。原 ZIP 保留未修改。
預期與實際變更均為 index.html、js/terrain/terrain-assets.js、ARCHITECTURE.md，共 3 檔，無非預期變更。

## 功能
- 15×15／225 格、5×5 手機視野保持不變。
- 四類基地加入既有六類地形池：指揮、軍火補給、油料運輸、前線防禦。既有非基地地形保留；每場遭遇隨機選擇，近期類型避重。
- 每座基地四個區塊：指揮、軍火補給、油料運輸、警戒防禦。區塊位置與建築位置隨機，基地類型會改變實際建築組合。
- 每場基地 8 棟設施加 2 處檢查哨；建築主要占 3×2 格，瞭望塔占 2×2 格。原圖以 CSS 跨格顯示，非每格重複一棟。
- 檢查哨為 3×2 格，僅中央 1×2 格通道可移動、可射擊；兩侧哨亭與其餘設施占地加入 walls，阻擋角色及敵人移動、雙方射線。格角相鄰實體亦阻擋基地射線。
- 既有戰鬥不允許把被建築遮擋的敵人當作有效槍械目標；敌人也會尋路而非隔牆射擊。沒有新增可破壞建築、穿甲、爆炸或新敵人行為。
- 每張基地沿用逃離路線驗證，玩家／逃離點不生成在檢查哨占地。
- 玩家所在分區與基地類型顯示於既有戰鬥視野提示。

## 修改介面／相依關係
- terrain-assets.js：TYPES/LABEL、generateMap、lineClear、renderTerrain、render12。對外既有 targetIsGunValid、combatHasLineOfSight、isBlocked12 介面保持一致。
- 新增 js/terrain/sterilization-base.js：build、renderTile、zoneAt、lineClear；ZERO_CASE_BASE 單一 owner，採合併式註冊。
- 新增 js/terrain/sterilization-assets.js：ZERO_CASE_BASE_ASSETS 單一 owner，7 張圖片獨立資源 registry。
- index.html 同步來源模組並依序載入資源、基地生成器、既有地形系統；新增 CSS 僅影響 .baseMap / .baseAsset / .basePassage。
- 使用既有 grid、gridViewportHint，無新增 DOM ID、事件綁定、input owner 或初始化流程。
- 原始圖片保留在 assets/terrain/sterilization/command.png、tower.png、checkpoint.png、armory.png、fuel.png、truck.png、bunker.png；7 張皆與使用者上傳檔逐位元相同。
- standalone 圖片內嵌在資源 registry；透過棋盤 CSS 變數共用，避免每個占地格重複嵌入大圖片。

## 完整性與測試
- 原有 210 檔全部保留；207 檔 SHA-256 不變，3 檔依白名單變更，刪除 0 檔。
- 新增 13 檔：2 個 JS、7 張 PNG、本版本號、本報告、SHA-256 清單及其校驗檔。最終共 223 檔。
- 原有 47 個 JS 保留，新增 2 個，49 個 JS 與 45 段內嵌 script 的 node --check 全數通過。
- 47 個 bundled module 內容核對通過（既有首行標頭註解差異保留）；原有內嵌 script 除白名單地形模組替換外完全相同。
- DOM ID 清單與母檔一致，未新增事件處理器。新模組載入順序與圖片路徑核對通過。
- 600 次基地生成（每類 150）：600 個不同配置，無越界、無重疊、全部可行走格連通、逃離路線可達、每圖 10 名敵人生成格有效且不重疊。
- 檢查哨通道實際玩家移動、雙向射線、所有其他設施雙向遮擋、格角遮擋、225 格渲染、圖片 CSS 共用與分區提示通過。
- 隨機池 100 次生成觀察到全部 10 類地形。
- 既有程式層回歸：225 格座標往返、100 張隨機圖、新區域移動、四方向限制、建築阻擋、近戰、槍械射線、敵人尋路、逃離、鏡頭定位通過。
- 背包、醫療、拖曳、丟棄、保存／讀取、探索等來源及內嵌模組未修改。沒有宣稱完成全遊戲互動測試。
- 環境缺少可用瀏覽器執行檔，未完成實際畫面／手機觸控驗證；程式層測試使用 Node VM 與模擬 DOM。
- 封裝程序執行 ZIP CRC、完整解壓、逐檔 SHA-256、檔案清單與來源 PNG 核對；失敗即停止交付。

## 實測入口
解壓後開啟根目錄 index.html。進入戰鬥後會隨機選到原有地形或四種基地，基地提示包含類型與目前分區；移動至檢查哨中央通道可穿越，不能穿過其兩側及其他建築。用位於建築兩側的玩家與敵人確認無法互相隔牆射擊。
