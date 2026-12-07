# 本次正式開發前置驗證
唯一來源：本次實際上傳 ZeroCase_v5.10.4.zip；174864941 bytes；SHA-256 f90d2e5d6507ea3505568a5c0e7698a30196fc9f685c854f61433e9d0c89e03a。
Version 5.10.4／Build 440／Parent 5.10.3 Build 439。先讀本 ZIP 四份正式文件，驗證完整 SHA 清單、自身校驗、Release Identity、版本鏈、ZIP 名稱編碼及完整內容；全部通過。
母檔 2040 檔、327 非 history JS、82 HTTP 模組、71 CSS、275 媒體。236 接手前必要命令全部實際通過，327 JS 語法通過，測試後逐檔 bytes 與原 ZIP 相同。詳 baseline-results.json 與 prechange-sha.json。
修改前建立 whitelist.json，範圍為既有 Noise／Enemy Registry／Combat Cinematic／Runtime／Terrain／Model500／Model70 owner，以及必要版本、manifest、發布文件、測試同步；新增檔案以白名單及本目錄前綴限定。
保留現有模組載入順序、HTTP 單入口、事件 owner、public API、原圖 bytes、命中／傷害／武器數值／行動消耗及原正式內容。新增 Runtime 射擊視覺 provider 由消費端共用，不建立第二套戰鬥。新 public API 納入 owner manifest。
Save schema17 不變；朝向為暫態，不增加存檔欄位。新舊存檔、缺欄位、異常存檔、五槽／zcsave 及跨系統同步依必要命令實際回歸。
初始新需求回歸在原母檔產生失敗後才實作。review-red.json 記錄獨立審查新增回歸的修正前失敗；red-final.json 是最終19項需求測試對唯一原母檔的實際結果，不能當正式版驗證通過。
Android實機、人工聲畫、觸控／拖曳與完整人工遊玩：未測試；環境沒有實體 Android 或可用 Chromium，VM／DOM 自動測試不替代實機觀感。
