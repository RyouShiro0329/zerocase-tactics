# ZeroCase v5.10.12｜旅館圖片比例、正面視角與門牆接合
- 唯一母檔：ZeroCase_v5.10.11.zip，227382783 bytes，SHA256 d60e14b09f39782a064cdd259e64bbed352ed42c14b66c20b347818ac420c8b7。Parent 5.10.11 Build447；本版 PATCH 5.10.12 Build448，發布時間 2026-10-12T05:08:00+08:00。
- 文件圖片縮放0.32、垂直位移-0.24格；樓梯、窄櫃、寬櫃、架子及推車改用五張真透明正面PNG。原有32張旅館PNG及所有既有媒體保持原bytes。
- 門兩側加牆條，中間保留開門圖的開口；牆與窗依相鄰牆自動定向，tileRotations可逐格覆寫0/90/180/270，null使用自動。供電鐵門顯示原專用PNG，不再以牆蓋住；發現、上鎖、供電及通行條件保持。
- Region仍是地圖碰撞互動進度唯一owner；Terrain只處理繪製。物件ID、座標、占格、rotation、互動獎勵、普通門實際狀態與revision447保持。visualScale/visualOffsetX/visualOffsetY為可選外觀欄位；缺省依舊版比例。Save schema17、五槽、zcsave、公用API及戰鬥保持。
- 外部HTTP模式82模組／71CSS／5事件owner／57critical APIs保持；外部媒體315。獨立編輯器v1.11同步相同三層與32個素材鍵，五個鍵切換至新PNG；新增圖片縮放、位移及逐格牆窗方向，JSON完整保留設定，原v1.10與v1.9工具原bytes留存。
- 本次重新驗證母檔245必要檢查、334JS語法及2206檔SHA。新增必要回歸 node scripts/test-v5.10.12-hotel-geometry.js。既有供電門隱藏圖片測試依使用者新需求改為顯示門圖片與側牆；hidden/locked/key進度斷言保持。完整紅綠、逐檔白名單、資產稽核與驗證見 docs/hotel-geometry-v5.10.12/。
- Android實機、真實觸控、完整人工遊玩及實際瀏覽器畫面未測試。Node DOM測試與PNG/SVG檢查不代表實機驗收。發布必須完成必要回歸、獨立審查、SHA、正式packager、新ZIP解壓與保存重取驗證。

前版四份根發布資料原bytes歸檔至history；其餘原有檔案無刪除。
