# ZeroCase v5.9.11｜瞄準素材、準心與孵化者軀幹重傷
- 唯一正式母檔：ZeroCase_v5.9.10.zip，Version 5.9.10／Build 431，142698229 位元組，SHA-256：2f5c3366c53753bd6150c415307a99ed9f24888e5a6487ee12544ecda5cb036d。正式 Version 5.9.11／Build 432／Parent 5.9.10 Build 431；發布時間 2026-10-10T03:30:03+08:00（台灣時間）。
- 使用者本次明確指定：孵化者腐殖擴散造成正傷害後，單次35%機率造成軀幹重傷；取代歷史70%再二選一的流血分支。Registry為機率唯一來源，Cinematic沿原正傷害門檻呼叫Status；Status沿既有applyPartInjury寫入torsoInjury並施加一層5回合流血，上限5層。污染命中+5、零傷害命中污染、固定十字落點、HP50、傷害10～20、視野7／射程5與原聲畫保持。
- 圖1附件514370.png原bytes新增assets/status/aim-v5.9.11.png，1254×1254 RGBA，SHA-256 b26ddd0786049493302ed496f32d169c815d2676dc175e1a42872311a54faaee；Status圖示registry供戰鬥欄、狀態清單及詳情共用，原生效才顯示邊界保持。全部舊PNG／SVG完整保留，不重繪或裁切附件。
- 圖2附件507732.png與母檔assets/status/aim-v5.9.9.png完全同bytes（SHA-256 5753d2d7e1adf703d46d726bcfe393c4eb272bd4613e811645aece4ce3d47a6e），直接共用既有PNG。Terrain與Runtime備援棋盤讀Runtime既有zeroCaseIsWeaponAimed API同步targetModeAimed；僅選槍械射擊且可射擊敵人的準心，在aim生效時使用圖2、contain等比例，移除普通中央點。解除後恢復普通準心；不揭露迷霧或改射線／射程／目標事件。
- 普通白色準心四臂由邊緣改為8%／92%背景定位，向中央小幅靠近；四臂19.6%長度、1px粗細、2px中央白點、76%／82%外框保持。老獵人紅線及紅準心保持原bytes片段。CSS外檔不變。
- 本次全新解壓母檔1894檔／318JS，1892完整SHA與自身、227必要命令及318JS語法、版本／Identity／Parent／owner／external-http通過。修改前完整快照、逐檔SHA、白名單與修正前失敗見docs/aim-torso-v5.9.11/；直接回歸16組中11組先在本次未修改母檔失敗、5組保護既有正確行為。新必要命令：node scripts/test-v5.9.11-aim-torso.js。
- 既有測試只合法同步本次取代的35%／軀幹傷、狀態PNG及白線位置；原SVG與PNG檢查保留，其他AP、瞄準持續／解除、槍械與敵人數值、聲畫、迷霧／射線／存檔斷言保持。現行版本字串同步，不改歷史記錄。
- 82HTTP模組／71CSS／5事件owner／55 critical API、同步載入順序、既有公開API owner不變；媒體263→264。external-http唯一index，不建立第二份standalone。schema17不變，沿既有軀幹傷與流血欄位，舊缺欄位由原normalize補false；新／舊／缺欄位／損毀存檔及各系統載入同步納入必要回歸。
- 63既有修改／18新增白名單，四份前版根metadata依正式規則原bytes歸檔，禁止白名單外變更或實質刪除。完整發布回歸、差異稽核、SHA與自身、正式packager、最終ZIP新位置重新解壓及保存後重取全驗完成才能交付；ZIP大小與SHA於ZIP外回報。
- Android實機、人工手機版面／觸控／長按／拖放／地圖拖曳、聲畫及完整人工遊玩：未測試，環境無實體裝置且未完成人工瀏覽器驗收；VM／HTTP／RGBA驗證不能代替實機。本次僅實作上述四項，前輪分析的左輪重複死亡及裝填問題尚未修改。

## 範圍與驗證
僅四項明確需求；Status為傷勢與圖示owner、Enemy Registry為機率owner、Cinematic為敵方落地結算owner、Runtime為aim owner、Terrain為棋盤呈現owner。沒有新持久欄位、模組、事件或public API。必要舊測試合法更新已逐項載明於本版規則。
