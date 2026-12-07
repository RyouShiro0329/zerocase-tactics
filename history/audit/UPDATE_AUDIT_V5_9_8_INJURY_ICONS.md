# ZeroCase v5.9.8｜手腳重傷透明圖示
- 本次唯一正式母檔：ZeroCase_v5.9.7.zip，Version5.9.7／Build428，137159407位元組，ZIP SHA-256：738c362bac7d54cb45d2f3c24d44f8b904bb08e8687ad8fddf4adb2db385f1c8。正式Version5.9.8／Build429／Parent5.9.7 Build428；發布時間2026-10-09T17:51:50+08:00（台灣時間）。
- 使用者附件495943.png對應手部、495945.png對應腳部，新增版本化PNG路徑，附件原始位元組與1316×1195尺寸完全保持，無重繪／裁切／取樣。兩張RGBA四角Alpha0，分別796887／731432全透明像素，保留原半透明邊緣與發光；背景不是實色黑底或棋盤格。少量Alpha1近透明像素也保持原圖。
- Status維持唯一圖示與傷勢owner，只替換handInjury／footInjury registry及定義fallback路徑；戰鬥欄、狀態清單／詳情與Item Registry夾板詳情沿原consumer共用同一來源。其他四種狀態、傷勢效果、AP、夾板處置／音效、存檔schema17保持。
- 舊手腳PNG及全部既有素材／CSS原bytes保留。外部媒體清單259→261筆，核對新PNG的MIME／大小／SHA及來源；82HTTP模組／71CSS／5事件owner／55 critical API與載入順序保持，沒有新模組／API／資料欄位，不建立第二份standalone。
- 本次重新驗證母檔1849檔／315JS／1847SHA及自身、224必要命令、身份／Parent／版本／owner／HTTP全部通過。完整修改前快照、白名單、逐檔SHA、附件透明度與失敗回歸見docs/icons-v5.9.8/。
- 新必要命令：node scripts/test-v5.9.8-injury-icons.js，14組直接回歸，11組先在本次唯讀母檔實際失敗、3組保護原正確行為；驗證原PNG SHA／完整解碼／Alpha／尺寸及正式registry、實際戰鬥與清單／詳情／夾板詳情、HTTP媒體清單。
- 前版四份發布metadata原bytes歸檔，current版本／快取token同步，其餘正常程式／檔案完整保留。全必要回歸、白名單差異、SHA及自身、正式packager、最終ZIP新解壓及保存後重取完整驗證全部通過才可交付。
- Android實機、人工手機版面／觸控／長按／拖放／地圖拖曳、聲畫及完整人工遊玩：未測試；本環境無實體Android及Chromium，自動VM／HTTP驗證不替代實機。

## 驗證紀錄
本次實際來源、直接回歸、透明通道及差異稽核見docs/icons-v5.9.8/；ZIP封裝／最終ZIP及保存後重取結果於ZIP外正式交付回報。

來源實際全套543檢查通過：225必要命令、316JS語法、完整SHA及自身；獨立唯讀審查通過並重跑14組直接回歸。最終來源1865檔、1863SHA項目、53修改／20新增／4原bytes歸檔，無白名單外變更；詳見正式docs紀錄。
