# ZeroCase v5.10.9｜喪屍腳步與敵人方向提醒
- 本次唯一正式母檔 ZeroCase_v5.10.8.zip，177226845 bytes，SHA-256 a12add8e84536ca5df2aba31d468d165bb784f2fb604a0fce380631f2df917be，持久 ID libfile_0b009fb61f40819183e46255239b166e。直接 Parent 5.10.8 Build444；PATCH 5.10.9 Build445，發布時間 2026-10-11T14:52:44+08:00。
- 使用者核准「接近原音第二版」原 bytes 為喪屍腳步；Enemy Registry isInfected 是陣營判定唯一來源，包含 infected／feral／experiment／harvester／incubator 及未來 zombie 陣營。原玩家與人類腳步保留。Runtime 傳 actor 至既有 Local SFX 的 Combat Audio Cues.step，循原 Noise owner 聽覺／可見音量門檻，總音量／靜音與換圖離場取消有效。
- Terrain renderer 在玩家格內顯示紅色短箭頭，依實際格中心與格寬高算方向，不畫連線；只消費正式 Visibility.isCurrentlyVisible 與活敵人即時位置，不從探索記憶或聽覺 marker 推導敵人。每次 render 重新建立，移動／死亡／揭露清除／換圖／離場同步，DOM 暫態不写 save。
- Cinematic 移除可見敵人行動前強制取景；手動觀察鏡頭不在無攻擊敵方回合的每敵人尾或回合尾被拉回。真正攻擊揭露／取景／等待及開場、玩家移動鏡頭沿原流程保留。
- 新直接回歸 scripts/test-v5.10.9-enemy-cues.js：15 組；先在本次唯讀母檔實際驗證，13 組失敗、2 組通過；實作後 15 組通過。基準 240 條必要 Node 命令＋2 SHA、331 JS 語法全部通過；同時執行發布版本／owner／HTTP／ZIP檢查。
- 不增加模組、事件 owner、global public API 或存檔欄位；既有 Terrain API 及 Combat Audio Cues 擴充方法，82 HTTP 模組／71 CSS／5 事件 owner／57 critical APIs、載入順序不變，278 媒體，Save schema17／五槽／zcsave 相容。連續調查互動與玩家聽覺 10 格、槍聲 20–30 格均保留。
- 63 既有修改白名單、24 新增檔；四份前版 root metadata 原 bytes 歸檔到 history；其餘既有正式內容完整保留，不新增 standalone 第二實作。稽核證據見 docs/enemy-cues-v5.10.9/。
- Android 實機、真實手機觸控／聲畫／完整人工遊玩未測試：此環境沒有實體 Android 或目標 Chromium。音效相似度與第三方權利不屬自動功能測試的法律判定。全部必要發布驗證、最終 ZIP fresh extract、保存後重取驗證實際完成後才正式交付。
發布前本輪實際通過241條必要Node命令＋2項SHA（243項）、332JS語法及15直接功能組；0失敗／0略過。兩份歷史鏡頭測試在事前白名單內同步本次合法預警／可見行動行為變更，攻擊演出斷言保持。差異逐檔／48純版本byte替換／原素材與CSS保留／四份metadata原bytes歸檔見同版docs。最終ZIP新解壓與保存後重取必要驗證由正式packager及交付檢查執行，成功後才正式交付。


本版功能只涉及四份 JS 與媒體 manifest；48 份純版本同步，版本來源一致。正式發布前須完成所有必要驗證，結果以同版 docs 及正式 packager 實際輸出為準。
