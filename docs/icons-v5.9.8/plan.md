# 手腳重傷圖示替換計畫

目標：手部使用495943.png、腳部使用495945.png，直接保留使用者原始PNG位元組與真正Alpha透明。
規格：本次明確需求及本次正式5.9.7 ZIP四份規則與身份文件。母檔SHA738c362bac7d54cb45d2f3c24d44f8b904bb08e8687ad8fddf4adb2db385f1c8，137159407bytes，Build428。
架構：Status唯一圖示owner；renderCombat、renderStatusModal、renderDetail與Item Registry.detailStatusIcon共用既有registry。新增兩個版本化PNG路徑保留舊PNG，HTTP media manifest新增兩筆；82模組、71CSS、owner、API、存檔schema17維持。

- [x] 本次ZIP新解壓、224必要命令／315JS、完整SHA與自身及身份／版本／owner／HTTP；建立快照及白名單。
- [x] 新直接回歸先在唯讀母檔執行，重現新圖未接入。
- [x] 新增assets/status/hand-injury-v5.9.8.png與foot-injury-v5.9.8.png，與附件SHA完全一致；只替換Status兩組映射及fallback路徑，同步外部媒體清單。
- [x] 驗證PNG完整解碼、RGBA、四角Alpha0、大量全透明像素、保留主體與原始尺寸；實際執行正式Status，檢查registry、戰鬥／清單／詳情與夾板詳情消費新路徑。
- [x] 升Version5.9.8／Build429／Parent5.9.7 Build428；只同步current版本，不修改歷史。上一版四份metadata原bytes歸檔。
- [x] 來源全套543檢查通過（225必要命令、316JS語法、完整SHA及清單自身）；白名單差異稽核通過。

交付前強制關卡：正式packager、最終ZIP新解壓與保存後重取全驗，全部實際通過才交付；封裝後結果記錄於ZIP外正式交付回報。

檢查限制：附件背景有真Alpha全透明及少量Alpha1近透明像素，不是實色黑底／棋盤格；原圖位元組完整保持，不重繪、不裁切、不重新取樣。Android／觸控／人工聲畫未測試，本環境沒有實體裝置及Chromium。
