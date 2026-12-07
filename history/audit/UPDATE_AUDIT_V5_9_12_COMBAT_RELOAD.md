# ZeroCase v5.9.12｜準鏡尺寸、單次死亡與清場裝填
- 唯一正式母檔：本輪重新取得最後正式完整 ZeroCase_v5.9.11.zip，143314801 位元組，SHA-256 f77ac9c47b43688c249a25f97d1157349d619c50a1024fa69663bdc19d6ad43f；Version 5.9.11／Build 432／Parent 5.9.10 Build 431。正式 Version 5.9.12／Build 433／Parent 5.9.11 Build 432，發布時間 2026-10-10T09:48:06+08:00（台灣時間）。
- 本輪正式開發授權：敵人瞄準鏡比照老獵人；完成先前左輪重複擊殺、清場背包裝填與初始瞄準圖示／說明。只改 Runtime、Status、Terrain 原 owner 內既有流程，沒有新模組、事件 owner 或 public API。
- Terrain 瞄準 PNG 改87%格寬正方形，不再受矩形格高的76%／82% contain限制。原1254px圖2中圓環約1096px，87%×1096／1254=76.04%格寬，對照老獵人76%格寬圓環；原圖留白完整保持、等比例contain，不重畫、裁切或改色。普通76%／82%白色四臂／中心點、老獵人紅線及準鏡原bytes片段保持；僅選槍械且有效可見目標與aim生效套用，解除還原。
- Runtime.applyModel500Hits只寫HP／命中回饋與pending死亡；刪除其中重複正式死亡副作用，沿既有commitEnemyDeathVisuals→markEnemyDefeated單一收尾owner提交死亡音效、技能擊殺、計數、掉落與倒下文字。Cinematic依原浮字settle提交；fallback在同一攻擊完成後消費相同public commit入口，不建立第二套死亡。穿透與終點獨立命中、傷害98～132、射擊聲畫、扣彈／AP維持。
- 清場後S.combat仍為true，原背包装填誤套仍有敵人的必須裝備／逐發限制。reloadInventoryFirearm只在aliveEnemies存在時委派playerReload；清場時沿既有非戰鬥快速裝填彈池，已持有未裝備槍也可處理，不切換裝備。整匣／整輪仍消耗完整容量並丟棄餘彈，Model70／870依備彈補滿；清場成功仍以Status.weapon成本消耗一次AP，歸零沿原清場自己回合。探索不耗AP；忙碌／敵回合／手傷成本不足／無所有權／無彈／已滿拒絕且不消耗。成功刷新原背包詳情與HUD，失敗保留詳情，不再假回報成功。
- playerReload成功／失敗回傳true／false；Model70與870逐發成功立即storeCurrentWeaponAmmo，避免正式彈池延遲同步。仍有敵人維持原必須裝備與逐發1AP（手傷2AP）規則；快速Model70只播放既有oldHunterBolt，不誤播870 cock；左輪原eject／reload保留。瞄準跨裝填維持。
- Status在原modal清單固定提供一列瞄準：未生效顯示圖1、尚未瞄準與查看，既有詳情可查看+5百分點與解除條件。生效列不重複；combatEffects與HUD仍只投影生效效果，不寫conditions、不構成負面狀態；圖1／圖2及全部舊資產原bytes保持。此明確需求優先於歷史modal只在生效才出現瞄準的呈現條款。
- 本輪全新母檔1908檔／319JS／1906完整SHA及自身、228必要Node命令＋319JS語法、Identity／版本／Parent／owner／external-http／ZIP UTF-8及CRC重新驗證通過。修改前完整快照、白名單、SHA與修正前實際失敗見docs/combat-reload-v5.9.12/。直接測試25組，21組先於本輪未修改母檔失敗、4組保護既有行為；必要新增node scripts/test-v5.9.12-combat-reload.js。
- Save schema17、五槽／zcsave／舊檔migration保持，無新增持久欄位。新／舊／缺欄位／異常資料與載入同步沿全部必要回歸；本輪直接以正式save→load驗證兩把槍的彈池不失真。82HTTP模組／71CSS／264媒體、同步順序、5事件owner／55critical API不變，不建立第二份standalone／content://入口。
- 舊v5.9.9測試只將被本輪合法取代的modal未生效隱藏改成可查看，HUD未生效隱藏保護保留；背包装填測試補實際已持有槍fixture，其原瞄準維持與彈池數值斷言不變。其餘只同步現行版本，不改歷史或資產版號。
- 58既有／16新增預期白名單；實際56既有修改，四份前版根metadata依正式規則原bytes歸檔，零實質刪除。全部必要回歸、差異／SHA／Identity／owner／HTTP、正式packager、最終ZIP新位置解壓及保存後重新取得全驗通過才可交付；ZIP自身SHA與大小在ZIP外回報。
- Android實機、人工手機版面／觸控／長按／拖放／地圖拖曳、實際聲畫與完整人工遊玩：未測試，環境沒有實體裝置且未完成人工瀏覽器驗收。VM、CSS幾何與HTTP驗證不替代實機。

## 驗證紀錄
來源完整回歸見docs/combat-reload-v5.9.12/validation.json；最終ZIP與保存後取回全驗於ZIP外回報，不預先宣稱通過。
