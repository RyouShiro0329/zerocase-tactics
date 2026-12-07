# v5.8.0 外部資產正常化紀錄

## 授權與唯一來源
使用者明確選擇只使用 Termux HTTP／網站部署，取消內嵌單檔與 Android content:// 支援，不產生第二份遊戲入口。唯一母檔為本次上傳（ok）ZeroCase_v5.7.11.zip，Version 5.7.11／Build 406，199,833,187 位元組，SHA-256 6d6a828af954d628c4f0f51b426db2e9e29ba105582fe7f4f5b8b1eaceb873de。新正式版為 5.8.0／Build 407。

## 改動與保留
index.html 由 128,651,689 降為 30,998 位元組，保留原 DOM、82 個同步 script 的順序與位置；71 個靜態樣式區塊原樣外抽，保留 cascade 與原位置，CSS 相對 URL 指向正式資產。沒有 async／defer、額外單檔入口或重新編碼。

354 處內嵌媒體引用對應 182 份不同媒體。87 份已有相同外部檔案，95 份缺少外部檔案的素材直接解碼抽出。另有 17 份原檔副檔名及宣告為 PNG、實際 bytes 為 JPEG，新增同 bytes 的 .jpg 引用以匹配 MIME；原 .png 保留。因此 assets/extracted 有 112 份實體檔案。182 份媒體逐檔 SHA、出處與 MIME 記於 build/external-assets.json；71 份樣式的順序與 SHA 記於 build/external-styles.json。

全部 95 份原有素材檔內容不變。原有歷史文件保留，上版四份當前發布 metadata 原 bytes 移到 history 對應目錄，實質刪除 0。Owner、公開 API、事件、玩法、數值與 Save schema 16 不變。新網址／連接埠的 localStorage 不會自動繼承舊入口資料，需以既有 .zcsave 匯出／匯入搬移。

## 差異控制
修改白名單為 docs/修改白名單_v5.8.0.json。差異稽核曾發現兩個 Registry 的版本欄位同步漏列，已暫停封裝、恢復原 bytes 核對、補列必要理由，再同步版本；沒有玩法更動。最終白名單外變更 0。逐檔差異、歸檔身份與檔案數見同目錄驗證結果。

原／新 JS 將媒體引用按 SHA 正規化、排除必要 Version／buildMode 欄位後，非授權差異 0；71 份 CSS 除外部 URL 外非授權差異 0。獨立審查對 HTML 將 script／style 載入單元及媒體 SHA 正規化後，確認完全相同。

## 測試契約與實際證據
母檔完整 SHA、發布身份、版本閘門、201 項必要命令、291 個 JS 語法與兩項額外歷史回歸通過。新直接測試先在母檔因內嵌入口而失敗，正常化後通過；負向測試確認漏檔、錯誤 SHA、模組順序及 CSS 路徑錯誤會被攔截。

原測試只同步合法外部載入、CSS／素材與版本契約，保留傷害、AP、AI、存檔、動畫幀數及媒體解碼斷言。scripts/test-utils/external-source.js 讀回真正外部依賴供靜態／VM 測試，不是可部署 HTML，也不替代瀏覽器。

封裝前 203 項必要命令、294 個 JS 語法、3 項額外回歸及完整 SHA 全部通過。HTTP 根目錄／網站子路徑共 672 次請求內容逐 bytes 一致，148 張圖片完整解碼、34 份音訊 metadata／時長檢查通過。

瀏覽器實際畫面、冷快取啟動、觸控、動畫與音效實際播放、Android／Termux 實機均未測試：環境沒有可用瀏覽器及手機。後續應在根目錄與子路徑冷快取啟動，確認角色選擇、快速 20×20 戰鬥首輪動畫／音效，以及存檔匯出／匯入。自動測試通過不等同實機驗收完成。

## 交付重驗
完整 ZIP 在封裝後及保存後重新取得時，必須比對 ZIP SHA／大小、fresh extract、完整檔案 SHA、版本身份及全部必要命令。結果於最終交付回報；不將 ZIP 自身 SHA 寫入 ZIP 造成循環。使用者只需保存最終完整 ZeroCase_v5.8.0.zip，使用說明在 docs/TERMUX_使用說明.md。
