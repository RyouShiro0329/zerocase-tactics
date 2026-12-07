# 驗證流程
母檔244必要與發布驗證／330JS語法通過，逐檔與ZIP一致。直接19組在母檔13失敗／6通過，實作後19通過；完整結果見red.json／green.json。

發布前全部必要命令與SHA／清單自身／Identity，原新舊／缺欄位／異常存檔／載入同步與owner／HTTP驗證要實際通過；結果見regression.json／syntax.json。白名單差異及四份原bytes歸檔見diff-audit.json。正式packager另外重新解壓候選；最終ZIP另新位置解壓全驗與保存後重取全驗，結果於外部最終交付回報，避免ZIP自身hash循環。

Android實機、觸控、人工聲畫／完整遊玩：未測試，無實體裝置或目標Chromium。沒有將環境不足視為通過。
