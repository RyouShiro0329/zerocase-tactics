# v5.10.8 連續調查與互動定案
使用者授權在點選調查／互動後連續點其他目標；其他不變。喪屍腳步僅討論，沒有素材修改授權。

唯一母檔：ZeroCase_v5.10.7.zip；176926259 bytes；SHA-256 177d4b5c22ded428cbbf90c68a9b593a6a280dbaa1fe9c1007ce83aed30660f5；持久 library_file_id libfile_816729f008bc81918db66c07e8b4f158／file_id file_0000000054a081f6aed81a14eccd4357。
母檔Version5.10.7 Build443，Released2026-10-11T05:06:47+08:00，Parent5.10.6 Build442，ZIP ZeroCase_v5.10.6.zip／176601063 bytes／SHA0344b4ae569b888f7807ba23487fe97112e87db2edee07bbe278d9b2fd920e51。
本次重新解壓2103檔／330JS，244必要及發布驗證和330語法全部通過；完整SHA／清單自身、ZIP UTF-8／CRC、版本鏈、Identity、owner和HTTP單一入口驗證通過，逐檔與唯一ZIP相同。完整修改前快照與逐檔SHA已保存。
預期修改既有57檔／新增21檔，逐檔詳見whitelist.json。只有game-runtime.js修改遊戲行為，其餘為48份現行版號同步、身份、正式文件與四份原bytes歸檔。

- 原playerInvestigate／playerInteract保持唯一模式owner，selectSpatialTarget沿原九宮格及各target provider，不新增事件owner或第二套邏輯。
- investigation、door、loot、alarmDoor及未開啟的locked connector完成後保留SW.spatialMode；清除一次性spatialChoices與目標選單。調查結果／領取overlay由原Region owner處理，收起後可直接下一目標。
- 可用導航connector及escape沿原切圖／退出，開始時結束模式，避免重複啟動轉場。所有scene顯示／隱藏入口清理選取，讀檔不保留模式。
- clearCombatMenus預設清除模式；原操作路由、移動、AP回合、技能與背包入口使用預設，只有執行可連續目標時明確保留；開啟其他command menu與取消會清除模式並刷新原棋盤提示。
- SW為原暫態UI物件，不新增S或持久欄位。Save schema17、五槽與zcsave、investigationClaims／獎勵／容量規則不改。新舊／缺欄位／異常／載入同步走全部必要回歸。
- 82HTTP模組／71CSS／277媒體／5事件owner／57critical APIs、public API和載入顺序全部保持。Terrain只消費原spatialMode／spatialSlotHasTarget。音效／素材／聽覺範圍／AI／命中傷害與AP不改。
- 直接測試先在唯讀本次母檔重現，再於新版通過；全部必要回歸／差異／SHA／Identity／正式packager／最終ZIP新解壓／保存後重取全驗才交付。
- Android實機、真實觸控／音效／人工完整遊玩未測試：本環境無Android裝置及目標Chromium，VM與HTTP驗證不替代實機。
