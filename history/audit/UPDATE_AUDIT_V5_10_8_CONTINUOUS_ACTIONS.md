# ZeroCase v5.10.8｜連續調查與互動
- 唯一母檔ZeroCase_v5.10.7.zip；176926259 bytes；SHA-256 177d4b5c22ded428cbbf90c68a9b593a6a280dbaa1fe9c1007ce83aed30660f5。直接Parent5.10.7 Build443；本版PATCH5.10.8 Build444，發布時間2026-10-11T13:15:04+08:00。
- 原Runtime的調查／互動選取模式在調查結果收起、開關門、地面拾取、警報與未解鎖點處理後保持，可直接點另一目標。同格多目標選單只清除本次choices，不重開行動選單。九宮格、目標合法性、AP、獎勵／容量／investigationClaims、調查音效保持。
- clearCombatMenus預設清除模式；只有executeSpatialTarget可連續的原目標明確保留。取消、開啟其他command menu、原操作路由、移動／回合／背包／裝備／技能沿原清理入口；scene顯示／隱藏清理，導航與撤離開始前結束模式，不重複啟動轉場。沒有新增事件owner、module或public API；Region繼續持有調查結果、拾取、房門、切圖，Terrain消費原spatialMode／spatialSlotHasTarget。
- SW為既有暫態狀態，不增加存檔欄位；Save schema17／五槽／zcsave與原新舊／缺欄位／異常／載入同步保持。喪屍腳步只討論，素材與聲音、玩家聽覺10格／槍聲20至30格、AI、戰鬥、鏡頭與地圖數值全部不變。
- 82HTTP模組／71CSS／277媒體／5事件owner／57critical APIs與順序保持；external-http單一根index，不新增standalone。完整保留舊檔／素材，四份上一版metadata原bytes依規則歸檔。
- 本輪重新验证母檔244必要及發布驗證、330JS語法、完整SHA及清單自身／Identity／版本／Parent／ZIP UTF-8與CRC通過，2103檔與唯一母檔逐檔一致。白名單／前置SHA／基準／紅綠／差異／回歸證據見docs/continuous-actions-v5.10.8/。
- 新永久必要回歸node scripts/test-v5.10.8-continuous-actions.js：19組直接測試，13組先在唯讀母檔實際失敗，6組保護原正確邊界；修正後19組通過，包含真實Region領取事件、容量不足重試、claims不重複發放及收起後下一調查。
- Android實機、真實觸控／聲畫／人工完整遊玩未測試：本環境沒有實體Android或目標Chromium，VM／HTTP不替代實機。全部必要回歸／白名單／SHA／Identity、正式packager、最終ZIP新解壓與保存後重取全驗須實際通過才交付。

本版只修改game-runtime.js選取流程；現行版號同步與測試字面版號升至5.10.8，歷史素材路徑不動。逐檔白名單與原bytes歸檔證據見同版docs。

發布前240必要命令及SHA／版本發布共243項、331非history JS語法均實際通過；19直接回歸通過。沒有測試失敗或略過。48份純版號同步來源逐檔byte替換審查通過，四份前版metadata原bytes歸檔，原302份assets／71CSS全部bytes保持；Save schema17／新舊／缺欄位／異常／載入同步必要回歸通過。
