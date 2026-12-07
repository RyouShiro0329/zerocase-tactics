# 燃燒瓶與延遲投擲實作計畫
> 執行方式：使用superpowers:executing-plans逐任務直接實作，依superpowers:test-driven-development先紅後綠。使用者已完整定案並明確授權開始實作。
**目標：** 健康閘門不誤判新敵人；兩種延遲投擲完整演出；火焰正確蔓延與不疊加踏入傷害。
**架構：** Registry唯一數值／能力owner，Runtime原物件提供地面火焰與VFX；Cinematic原AI觸發、Terrain原移動提交呼叫踏入入口，Status原完整輪結算、Save／Region相容保存。維持82HTTP模組／5事件owner／55critical API，不新增第二入口。
**技術：** 原JavaScript、透明PNG圖集、原Camera API／Web Audio、Node VM與Python像素驗證。
**定案：** spec.md。
## 全域限制
- 唯一母檔及完整SHA先驗；只改whitelist.json，所有原素材／CSS保留；所有內文繁體中文台灣用語。
- Version5.10.1／Build437／Parent5.10.0 Build436；Save schema17；正交十字、15踏入與完整輪傷害不疊加。
- 所有必要回歸、SHA／Identity、正式packager、最終ZIP重新解壓與保存後重取全驗，實機不可用明列未測試。
## 審查重點
1. 多瓶不同中心範圍交疊，只對同單位同格一次15。
2. 預警者死亡與已投出後死亡／換圖取消的生命週期不同。
3. 多步移動、技能免費移動、敵方移動及HP歸零都走同一入口。
4. 棋盤四邊、矩形棋盤與迷霧／運鏡／拖曳不錯位或揭露。
5. 舊火焰記錄、損毀階段與Region重建不重生或重置計時。
## 任務一：啟動契約與延遲投擲
檔案：runtime-health.js、cinematic-camera.js、enemy-registry.js；測試test-v5.10.1-molotov.js。
介面：既有Registry definitions/get/profile/create/spawnPools；Runtime playMolotovFx；孵化者playZombieAttackFx。
- [x] 寫實際Registry＋Health整合，重現11型誤判；寫兩種預警不播、下一輪throw→fall及死亡界線測試。
- [x] 對唯讀母檔實際執行，記錄正確失敗，修正產品單一owner。
- [x] 同測試綠燈、相關原敵人／AI／健康回歸通過，記錄ledger。
## 任務二：單格／十字火焰與移動／存檔
檔案：game-runtime.js、terrain-assets.js、cinematic-camera.js、save-system.js、region-system.js。
介面：Runtime groundFireSlots(fire)、applyGroundFireEntry(unit,from,to)、processGroundFireRound()；前兩者為既有物件新增方法；Status原結算入口不另建。
- [x] 測初始單格、下一輪十字15、再下一輪熄滅不扣、重入、反覆踏入／內部換格、友傷與死亡一次、多源聯集／多瓶直接傷害、邊界及舊存檔。
- [x] 對母檔紅燈後實作；實際玩家／敵人移動入口與五槽save/load測綠，保護原武器／醫療／AP／清場結算。
## 任務三：繪製圖集與運鏡
檔案：game-runtime.js、build/external-assets.json、新三PNG及原稿／像素測試。
介面：playMolotovFx(enemy,target,onImpact)原簽章保持；固定來源、目標、地圖及有限8格flight/impact/fire時軸，Camera原focusSlot/focusArtillery消費。
- [x] 測實際圖集透明／幀界線、八方向來源→固定落點、DOM影格與有限落地一次、無DOM／冷載入／失敗／取消／清理。
- [x] 動畫數據先紅後綠，原音檔與其他攻擊圖集不變；只更新合法被本次需求取代的舊斷言並說明。
## 任務四：發布與完整交付
- [x] 同步正式版本來源／Handoff／規範／架構／Identity；前版四份metadata原bytes歸檔，白名單逐檔稽核與SHA／自身。
- [x] 全必要來源驗證，正式packager，最終ZIP全新解壓及保存後重新取回全驗；只交付完整ZIP。

執行結果：17組核心及559項完整來源必要驗證通過。最後一項是發布交付閘門；最終ZIP、保存與重取實際結果依正式規則於ZIP外記錄，只有全部驗證完成才交付。冷載入故障與真實拖曳觀感未完成人工瀏覽器測試，不以程式碼檢視冒充實測。
