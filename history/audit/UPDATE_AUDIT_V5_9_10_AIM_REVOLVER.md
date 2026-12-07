# ZeroCase v5.9.10｜瞄準AP、完整圖示與左輪射擊修正
- 唯一正式母檔ZeroCase_v5.9.9.zip／Build430，142434803位元組，SHA-256：375a4cf60b085e354300a483918a6729e198d1d1b930599e225fe9007057e953。正式5.9.10／Build431／Parent5.9.9 Build430，發布時間2026-10-10T02:32:31+08:00（台灣時間）。
- 使用者三張實機截圖本輪定案：有足夠瞄準成本即可操作，不再額外預留1AP；Model500左輪解除強制瞄準，Model70狙擊槍保持。此條款優先於歷史左輪requiresAim與aim需2AP門檻。+5個百分點、不疊加、95%上限、視野、持續及受擊／換武器／退出解除保持。
- Runtime.playerAim先處理已瞄準重按不扣點，再核對Status.actionCost真正成本；未傷1AP、手傷2AP保持，消耗最後AP先寫aim再走原回合結算。零AP新瞄準拒絕。Runtime仍唯一aim owner，Player Actions仍唯一AP owner。
- Runtime Health同步核對左輪requiresAim=false，原API／SFX／彈道與狙擊檢查保持，避免新規則被誤判模組異常。
- Registry.sw_model500.requiresAim=false，其他槍與左輪傷害／射程／容量／穿透／裝填／噪音不變。Runtime.executeModel500Attack與Cinematic.cinematicModel500移除左輪專用aim拒絕；Cinematic從同一Registry取得firearm，修正扣彈後firearm未定義造成技能例外。正式選目標及技能消費同一requiresAim，狙擊所有入口依原規則禁止未aim射擊，不建立第二套攻擊。
- Status.aim映射新增assets/status/aim-v5.9.10.svg，完整白色圓形十字、透明無底色，viewBox24、1.5線寬；20px實際SVG渲染Alpha與四臂連續性通過，清單38px／詳情42px共用。前版原PNG及所有素材原bytes保留。CSS尺寸／棋盤白準心／敵方紅線不變。
- 本輪全新解壓母檔1880檔／317JS／1878完整SHA及自身、226必要命令與545baseline、版本／Identity／Parent／owner／HTTP通過。修改前逐檔SHA、白名單與失敗回歸見docs/aim-fix-v5.9.10/；新必要命令node scripts/test-v5.9.10-aim-revolver.js，21直接回歸，16組先在本輪母檔失敗（含真實firearm例外），5組保護原正確行為。
- 舊v5.3.348只同步左輪requiresAim與1AP可瞄準，原傷害／穿透／彈藥／換彈／save／SFX斷言保持；v5.9.9只同步圖示consumer路徑，前PNG原byte與Alpha斷言完整保留。其他JS／測試僅正式current版本字串同步，不改歷史。
- 82HTTP模組／71CSS／5事件owner／55 critical APIs與同步載入順序不變；媒體262→263。external-http唯一index不建立第二份standalone；schema17與既有aimedWeapon不變，不新增持久欄位；新／舊／缺欄位／損毀存檔、載入非戰鬥清aim與各系統同步依全部必要回歸。
- 57既有／18新增白名單；四份上一版根metadata原bytes歸檔，無實質刪除或白名單外變更。全部發布回歸、SHA與自身、正式packager、最終ZIP新位置解壓與保存後重取全驗通過才交付，ZIP大小／SHA與保存識別於ZIP外回報。
- Android實機、Chromium人工版面／觸控／長按／拖放／聲畫及完整人工遊玩未測試；本環境無實體裝置與Chromium，自動VM／HTTP與SVG渲染不替代實機。

## 驗證紀錄
完整來源回歸與白名單／獨立審查見docs/aim-fix-v5.9.10/；封裝後最終ZIP與保存後取回全驗結果於ZIP外正式回報。

## 本輪實際來源驗證
547完整檢查（227必要命令、318JS語法、完整SHA與自身）全通過；21直接回歸全通過，母檔16失敗／5保護通過；獨立審查與額外6組正常路由回歸全通過。健康檢查正式consumer同步前真實失敗，修正後原測試通過，未改斷言。
57既有修改／18新增／4份metadata原bytes歸檔，1894完整檔案／1892SHA，原素材與CSS完整保持。寫入後重建SHA，再由正式packager全驗來源及候選解壓；最終ZIP新位置解壓與保存後取回全驗通過才交付，實際ZIP身份於外部最終回報。
