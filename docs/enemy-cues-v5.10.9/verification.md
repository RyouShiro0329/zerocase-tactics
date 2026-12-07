發布前實際執行：241條必要Node命令＋2項SHA完整／自身校驗＝243全部通過，332JS語法全部通過；含schema17新舊／缺欄位／損壞存檔與載入同步、連續調查互動、Noise、AI、戰鬥、鏡頭、owner、HTTP、版本回歸。15直接回歸通過。詳見regression.json／syntax.json。
正式ZIP必須使用母檔原package-release.py：該入口先完整驗證正式來源，再建立完整ZIP、檢查UTF-8／CRC，重新解壓并重新執行全部必要回歸、SHA／Identity／版本／owner／HTTP。保存後實際重取，逐檔bytes與來源比對且重測全部必要回歸；只有實際完成後才交付，ZIP自身SHA於最終回報外算。
未測試：Android實機、Chromium真實手機版面、觸控／長按／地圖拖曳、實際耳聽音效與人工完整遊玩。原因：環境沒有目標瀏覽器或實體Android；VM與HTTP測試不替代實機。不支持content://，維持原external-http架構。
