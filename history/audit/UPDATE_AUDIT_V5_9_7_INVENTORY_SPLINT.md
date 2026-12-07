# ZeroCase v5.9.7｜背包按鈕與夾板處置
- 本次唯一正式母檔：ZeroCase_v5.9.6.zip，Version 5.9.6／Build 427，136907021 位元組；ZIP SHA-256：9d8eaf061a08b73e03640b49a36bf8bfa7577f8e3139ae8e6cc2f2723def79d0。正式 Version 5.9.7／Build 428／Parent 5.9.6 Build 427；發布時間 2026-10-09T17:27:45+08:00（台灣時間）。
- 全部原始物品詳情與正式浮窗統一左側丟棄、右側使用；原按鈕ID、事件及可用／唯讀／不可丟棄判定保持。
- 手腳同時重傷使用夾板時，Status.openInjuryChoice 先透過既有 window.closeInventory 公開API關閉背包，Inventory Grid既有wrapper同步關閉高層級詳情；捕捉原物品token供後續選擇使用，不依賴已清除的selectedItem。開啟選擇不消耗道具、不結算行動、不播放醫療使用聲。
- Status.finishTreatment在成功處置與消耗之後，以canonical def.id判斷夾板並播放既有heal補血音效，涵蓋單一傷勢、複數選擇與splint#N堆疊token。無傷勢、無道具或處置失敗不播放；繃帶原音效邊界、抗生素與止痛藥瓶裝音保持。本次明確授權夾板成功處置使用heal，優先於歷史夾板無聲及heal只補HP條款。
- 既有Runtime／Status／Inventory Grid／Local SFX owner、82HTTP模組／71CSS／259媒體、5事件owner／55 critical API與載入順序保持。無新API或模組；不建立第二份standalone；Save schema17與資料、五槽及.zcsave相容保持。
- 本次母檔1836檔／314JS／1834SHA與自身、223必要命令、版本／Identity／Parent、owner／HTTP及ZIP完整性於本次重新驗證通過；完整修改前快照、SHA、白名單及失敗回歸見docs/inventory-v5.9.7/。
- 新必要命令：node scripts/test-v5.9.7-inventory-splint.js，18組直接回歸，其中14組先於本次未修改母檔實際失敗、4組保護原正確行為。舊v5.4.2只合法同步夾板成功處置音效斷言，其他醫療條件斷言保持。
- 四份前版metadata依正式規則原bytes歸檔，全部既有內容保留；白名單外變更／新增、意外遺失或必要測試失敗均阻擋發布。全部發布回歸、正式packager、最終ZIP新解壓與保存後重取全驗必須實際通過才交付。
- Android實機、手機觸控／長按／拖放／地圖拖曳、人工聲畫與完整人工遊玩：未測試；本環境無實體Android裝置，VM／HTTP自動回歸不代替實機驗收。

## 實際驗證
修改前與修正前失敗結果、白名單、逐檔SHA及修改後來源驗證見docs/inventory-v5.9.7/。最終ZIP與保存後重取驗證另於交付回報。

## v5.9.7 本次實際來源驗證
- 224／224必要命令、315／315非歷史JS語法、完整SHA及清單自身、Version5.9.7／Build428／Parent5.9.6 Build427、Release Identity、5事件owner／55 critical API、82模組／71CSS／259媒體及HTTP於本次執行通過。必要命令失敗0、未測試0。完整結果見docs/inventory-v5.9.7/validation.json。
- 18組直接回歸通過，14組先於本次未修改母檔實際失敗，4組保護原正確行為。單一／複數手腳傷勢、token、滿血可處置、選擇前不扣／不播、無物品／無傷及重複事件皆實際驗證；原治療消耗與行動結算保持。
- 54個既有檔修改、17個新增（包含四份前版metadata原bytes歸檔），共1849檔／1847筆SHA及自身；非預期修改／新增／實質刪除／意外遺失0；355份原素材與CSS完全保持。版本測試只同步current版本及清單，v5.4.2只同步本次授權夾板音效斷言；全部原功能斷言保持。
- 獨立唯讀程式碼審查沒有發布阻斷問題，owner／API／存檔schema17與載入架構維持。既有新／舊／缺欄位／異常存檔、五槽與.zcsave回歸沿全部必要命令實際通過。
- Android實機、人工手機版面／觸控／長按／拖放／地圖拖曳、實際聲畫及完整人工遊玩：未測試。Playwright套件可用，但Chromium執行檔不存在；沒有實體Android。本次VM／HTTP不代替實機驗收。
- 記錄寫入後重建SHA；正式packager全驗來源與候選ZIP新解壓，再對最終ZIP與保存後重取的ZIP各新解壓全驗。只有全部通過才交付；最終ZIP大小／SHA與保存識別在外部交付回報，不寫回自身ZIP。下一次只以最後正式完整ZIP為母檔。
