程式審查：四份功能JS只沿Terrain／Visibility／Registry／Local SFX正式owner。無新增事件handler或持久欄位，actor陣營讀正式registry；step循原聽覺門檻／取消。短箭頭依真實DOM格中心（含格距和邊框），每render重建，不連線、不讀敵人探索記憶，pointer-events:none。手動鏡頭在無攻擊整輪保持，真正攻擊揭露／等待／傷害演出保持。
歷史測試同步只有兩份：5.8.13預警鏡頭斷言、5.5.0可見行動強制取景斷言，本次合法需求取消該行為；事前納入白名單，其餘測試斷言全保留。原owner註冊字面順序保留，render12透過正式Terrain可選hook，原孤立renderer測試保持。
實際243必要命令與332JS語法、15組直接回歸通過；沒有失敗或略過。實機未測試不冒充通過。

獨立code review發現cameraManual也用於攻擊演出，原第一候選回合末誤留attack鏡頭；候選未交付，已補真實camera-controller測試，修正兩個判斷為「manual旗標且focus為空或mode=manual」才保留觀察。近戰原回玩家與兩種手動觀察精確scroll／slot／mode／focus均實際通過。整體15直接測試通過。
獨立審查重新確認：沒有剩餘critical／important問題；審查者另外實際執行15組直接測試全部通過。修正後本輪完整243必要項與332語法重新全部通過。
