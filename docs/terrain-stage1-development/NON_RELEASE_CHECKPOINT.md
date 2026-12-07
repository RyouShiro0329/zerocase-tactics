# 非正式交付：地形第一階段開發復原包

保存時間：2026-10-22T08:59:19+08:00（Asia/Taipei）。本包不是正式新版、不是可接續正式母檔，不保證可正常執行。

## 唯一正式母檔
ZeroCase_v5.10.13.zip，282389720 bytes，SHA-256 8f7572df35cc05dd9ebbc54e898fbbb4deb0029098137dca4ffdd56b5e97f8d3，保存識別 libfile_cfda63df48a481918cd7c713174759ec。Version5.10.13／Build449／Parent5.10.12／Build448。原ZIP未變，本包內原發布文件只描述母檔，不代表開發成果已發布。

## 使用者已確認的範圍
固定40×40空白測試場，保留原版黑底、格線與每格尺寸，不顯示格號；清除其他地圖及地圖圖片資產。角色、敵人、武器、音效與AP回合制保留。只更新遊戲，不修改地圖編輯器。Phaser僅接手地形呈現，其他模組分階段。

## 暫停原因：未修改母檔的實際瀏覽器基準失敗
Chromium134、412×915 CSS px、devicePixelRatio3，透過Playwright請求攔截逐檔供應原ZIP資源，實際瀏覽器渲染，非模擬DOM、非Android實機。兩輪皆重現：
1. `TypeError: window.ZERO_CASE_REGISTER_INIT is not a function`，`js/inventory/v3_41_inventory_real_icons.js`第11行。index.html先載入圖示模組，再載入js/core/init-registry.js，正式同步載入順序異常。
2. `ReferenceError: getAudioCtx is not defined`，`js/audio/combat-audio-init.js`第6行；第一次pointerdown觸發。js/內找不到getAudioCtx與preloadExternalSfx的正式定義；combat-audio-controls.js亦引用getAudioCtx。
依使用者母檔異常停止規則暫停，不自行修復上述母檔異常；需使用者確認可納入修復範圍。Node基準通過不推翻實際瀏覽器錯誤。

## 已實作但未完成驗證
- 新地圖生成改為固定40×40、無牆／掩體／家具／基地配置，固定玩家821與撤離1600。
- 移除靜態格號及舊地形繪圖程式；地圖專用圖片刪除清單142檔已處理。
- 移除正式runtime內舊旅館／街區／警察局／武器店格局與基地生成；保留通用互動／調查API，舊regionState資料不清空。
- Phaser3.90.0本地正式發行檔與純呈現模組已加入；manifest列入，但index.html的script插入未成功，尚未實際接上Phaser。CSS有加入，未完成實際畫面驗收；不得宣稱Phaser移植完成。
- 一般選角與快速測試開始調整為空白測試場；需完成入口與舊存檔回歸。
- 尚未升正式Version／Build、未更新發布文件、未建立正式SHA或正式ZIP。預計版本5.11.0／Build450只是規劃，沒有發布。

## 本輪實測
- 原ZIP CRC、2276筆SHA與清單自身校驗：通過。
- 原母檔245條必要Node命令及3項額外發布／owner／HTTP檢查：248／248通過；336份JS語法通過。
- 原母檔實際瀏覽器：失敗，上述兩個原有例外。
- 新專項第一次在唯讀母檔：0通過／6失敗，證明可抓出本次缺漏。
- 開發中專項：5通過／1失敗；失敗為清理目錄內開發複製暫存，已記錄並移除，尚未重跑，不算通過。
- 開發中完整舊基準：181通過／67失敗。包含已授權退役的地圖斷言、模組數變更、以及尚未處理的混合回歸／程式接入問題；完整逐項輸出保存在first-regression.json，未刪除失敗紀錄。
- 新版Phaser實際渲染、DPR1／3、直橫向、點格、拖曳、效能、最終ZIP新解壓正式回歸及保存重取正式回歸：未測試，尚未完成接入且母檔異常中止。
- Android實機、真實觸控與音效：未測試，無實體裝置。

## 繼續的最小步驟
1. 使用者確認將初始化載入順序及既有音訊未定義函式修復納入範圍；仍使用同一份原ZIP重新唯讀核對與重現，不更換母檔。
2. 完成原錯誤的先失敗後通過測試，再接續本包逐檔差異。index的Phaser載入必須置於terrain-assets之前並與manifest同步。
3. 完成保留黑底漸層與陰影、原格尺寸及Phaser呈現驗證。原畫面412×915／DPR3時viewport394×258、20格地圖grid1576×1030、cell約78×51、背景linear-gradient(rgb(27,28,24),rgb(8,9,8))與inset18px黑影、radius4px。本開發Phaser色塊尚未核對此原外觀。
4. 保留仍有效的通用互動、claims、防重領、材料、存檔、戰鬥／高地／LOS測試；逐項記錄已刪舊地圖的斷言退役原因，不能整批略過混合測試。
5. 完整發布流程全部達標後，才可用正式packager建立ZeroCase_v5.11.0.zip。

## 手機使用
本包只供恢復開發，不提供安裝或取代既有遊戲的操作指令。請保留原ZeroCase_v5.10.13.zip，勿覆蓋手機正常存檔或正式安裝。母檔未附zerocase／zc自動安裝器，不宣稱已支援自動解壓或選版。
