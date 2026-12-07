# ZeroCase v5.9.9｜持續瞄準、繃帶音效與準心
- 本次唯一正式母檔：ZeroCase_v5.9.8.zip，Version5.9.8／Build429，141934125位元組，ZIP SHA-256：928454fb07f23518272bf61f72a062bc0ca814bbfb55c6ba26529f793698428e。正式Version5.9.9／Build430／Parent5.9.8 Build429；發布時間2026-10-10T01:56:56+08:00（台灣時間）。
- 本次使用者明確授權瞄準跨回合／移動／射擊／裝填維持，玩家命中加5個百分點、不疊加、上限95%；實際敵人命中（含零傷害命中）、成功切換槍械或近戰武器、結束戰鬥解除，打偏／流血／環境污染不解除。此定案優先於歷史15百分點、移動／回合／Model500裝填解除條款；瞄準AP、手傷成本、強制瞄準槍及視野射程原規則保持。
- Runtime唯一aimedWeapon／playerAim／clearWeaponAim owner；Cinematic.aiHurt於HP與畫面刷新前呼叫同一clear API，涵蓋近戰／槍擊／霰彈／腐殖；fallback只在實際命中分支clear。Runtime／Cinematic回合與Runtime／Terrain移動移除舊清除，Model500兩條裝填入口保持瞄準，confirmEquipmentChange原武器成功更換清除保留。離開戰鬥頁、異常復原及遭遇失敗退出均清除；isWeaponAimed核對combat與有效canonical槍械，避免退出／無槍殘留。
- Status.combatEffects使用新增assets/status/aim-v5.9.9.png，附件507732.png原始位元組、1254×1254與真RGBA保持，1395409全透明像素、四角Alpha0；戰鬥欄、狀態清單／詳情共用正式registry，只在瞄準生效時顯示。正面效果不寫入conditions、不影響hasNegativeStatus／敵人雙倍傷害條件。其他素材完整保留。
- Status.finishTreatment成功消耗繃帶後，以def.id涵蓋bandage及堆疊token並播放既有heal；無流血／無道具／重複使用不播，不新增聲音資產。原夾板heal、抗生素／止痛藥瓶裝聲保持。此明確需求優先於歷史繃帶無聲條款。
- Terrain白色準心四臂28%×0.7=19.6%，四段各縮短30%；1px線寬、2px中心點、76%／82%框、位置／白色／敵方紅線與準鏡保持，無CSS外檔變動。
- 本次重新驗證母檔1865檔／316JS／1863完整SHA及自身、225必要命令與543基準檢查、版本／Parent／Identity／owner／HTTP／ZIP UTF-8及CRC通過。白名單與修改前逐檔SHA／基準／失敗回歸／Alpha／審查見docs/aim-v5.9.9/。
- 新必要命令：node scripts/test-v5.9.9-persistent-aim-bandage.js。38直接回歸中32組先在本次唯讀母檔實際失敗，6組保護原正確行為；審查另先重現退出殘留再修正，保留記錄。舊v5.3.362只同步15→5百分點，v5.4.2／v5.9.7只同步繃帶heal，v5.7.2～5.7.5只同步準心28→19.6%，其餘斷言保持。
- 82HTTP模組／71CSS／5事件owner／55 critical API及載入順序保持，媒體261→262；index與現行版本來源同步，external-http單一入口不建立第二份standalone。沿用既有aimedWeapon，不新增持久欄位、schema17不變；讀檔依原本非戰鬥載入清除aim，新舊／缺欄位／損毀存檔及載入系統同步依全必要回歸與實際loadGame檢查。四份前版metadata原bytes歸檔，所有正常檔案／歷史／素材／CSS保持。
- 全必要回歸、白名單差異、SHA及自身、正式packager、最終ZIP新解壓及保存後取回完整驗證全部通過才交付；封裝後大小／SHA及保存識別於ZIP外回報。Android實機、Chromium人工版面／觸控／長按／拖放／聲畫與完整人工遊玩未測試，無實體裝置與Chromium；自動VM／HTTP不替代實機。

## 驗證紀錄
來源全套及白名單／審查見docs/aim-v5.9.9/；最終ZIP與保存後重取結果於ZIP外正式交付回報。

全套回歸發現舊v5.3.348仍要求移動與Model500換彈解除瞄準，與本次使用者定案衝突。修改前將該測試加入白名單（64既有／19新增），僅同步這三項合法新行為，容量／穿透／傷害／AP／裝填音效／舊存檔斷言全部保持；38新直接回歸已實際覆蓋移動與換彈維持及原AP／彈藥。

## v5.9.9 本次實際來源驗證
母檔543基準通過；修改後545檢查通過（226必要命令、317JS語法、完整SHA與清單自身），38直接回歸通過；32組先在本輪唯讀母檔重現失敗、6組保護原正常行為。獨立審查及退出缺口修正後複查通過，v5.3.348合法新需求斷言同步亦審查及實測通過。
白名單差異：64修改、19新增、4份發布metadata原bytes歸檔；1880完整檔案、1878SHA項目，原素材與CSS全部保持，82HTTP模組／71CSS／262媒體／5事件owner／55 critical API及Save schema17保持。完整記錄於docs/aim-v5.9.9/。
本紀錄是修改後來源檢查：寫入後重建SHA，正式packager全驗來源與候選ZIP新解壓，最終ZIP再新位置全驗並保存後實際取回核對大小／SHA再全驗，全部通過才交付；ZIP自身大小／SHA與保存識別於ZIP外最終回報。Android／Chromium實機聲畫、觸控及完整人工遊玩未測試，沒有裝置與Chromium。
