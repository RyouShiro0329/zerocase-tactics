# 背包按鈕與夾板處置實作計畫

目標：全部物品詳情統一左丟棄、右使用；複數手腳重傷開啟夾板部位選擇前關閉背包與詳情；成功使用夾板播放既有補血音效。
架構：Inventory Grid 繼續擁有詳情浮窗；Runtime closeInventory 及既有 wrapper 負責關閉背包／詳情；Status finishTreatment 是處置成功 owner，Local SFX 是播放 provider。沒有新的 owner、API、模組或存檔欄位。
規格：本次使用者需求與本次 ZIP 四份正式規則／身份文件。版本 5.9.7、Build 428、Parent 5.9.6 Build 427；82 HTTP 模組、71 CSS、259 媒體、Save schema17、5事件owner／55 critical API維持。

- [x] 驗證本次 ZIP、完整 SHA 與自身、身份版本及223必要命令／314JS；保存完整母檔、解壓快照與逐檔SHA；列出白名單。
- [x] 建立 scripts/test-v5.9.7-inventory-splint.js，在本次唯讀母檔執行，驗證原始與浮窗按鈕順序、真正既有closeInventory wrapper、夾板成功／失敗與複數選擇。
- [x] 交換 index.html 與 inventory-grid.js 的按鈕DOM順序；Status.openInjuryChoice 使用 window.closeInventory 公開API；finishTreatment 成功消耗後以 def.id 判斷夾板並播放 heal，包含堆疊token。
- [x] 執行同一直接回歸：單手／單腳、複數任選、開啟選擇不扣道具／AP／不播音效、零道具／零傷勢不播、重複點擊不重複扣點、其他醫療音效邊界。
- [x] 舊v5.4.2測試只將「夾板無聲」斷言同步成本次授權成功處置播放heal，繃帶與抗生素斷言保持。
- [x] 升版／同步正式版本來源與HTTP快取token，四份母版metadata按正式規則原bytes歸檔，更新文件、完整SHA、白名單差異及全部必要回歸。
- [ ] 審查最小差異，正式packager、新ZIP重新解壓全驗、保存後重取大小／SHA與全驗；完成才交付。

審查焦點：開啟部位選擇不消耗；閉合前頁不失去捕捉的物品token；處置只改選定傷勢；成功只消耗一個及結算一次；滿血仍可處理重傷並播音效；其他用品音效與保存格式保持。
未測試：Android實機、人工聲畫、觸控與完整人工遊玩，本環境沒有實體裝置。VM自動測試不替代實機。
裁定：本次明確授權直接修正，按既有正式開發流程執行，不另增計畫確認停點；本次完整ZIP為唯一基準，不建立git重構或額外來源。

來源全部必要命令與語法通過；兩份舊發布測試只同步current SHA檔名，保留所有斷言。版本區段按真正heading精確同步，未改歷史內容。獨立唯讀審查無發布阻斷。最終封裝與保存後驗證於ZIP外回報，防止結果寫回ZIP造成自我雜湊。
