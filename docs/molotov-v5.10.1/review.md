# 審查問題修正與實測結果
獨立審查原提出兩項Important，已逐項加入正式來源回歸，實際先紅後綠；目前17組核心測試與559項來源必要驗證均通過。
1. Region重返：真實安全屋退出→enter路徑，剩一輪火焰在下一次完整結算消失；剩兩輪先擴展十字，再下一輪消失。不再追到舊回合編號。
2. 迷霧：實際DOM逐幀位置映射至正式格位，隱藏來源第0幀不顯示，只在當下可見格位呈現，落地回呼一次，圖層全部清理。
3. 原審查指出舊解壓baseline一份PNG異常後，立即停止正式修改，從唯一母ZIP新解壓並重跑559項baseline；再以ZIP逐檔比較新baseline，零差異。前置SHA快照也直接與母ZIP所有檔案核對一致，work原資產沒有遭修改。舊解壓目錄不再作為依據。
來源差異白名單稽核、原資產／CSS原bytes保留與SHA由diff-audit.json及正式清單佐證。未執行第二次代理審查；主實作者以實際回歸驗證修正。實機聲畫／觸控未測試，最終ZIP與保存後重取另於ZIP外執行並回報。

以下保留原獨立審查內容與當時狀態：

# v5.10.1 Build437 獨立程式審查

結論：目前有 **2 項 Important 阻斷問題**，尚不能宣稱符合本輪全部定案。Critical 0、Important 2。以下是截至本次回覆已實際完成的主修改範圍審查；未宣稱完整最終發布驗證完成。

## 依據與範圍

先直接從唯一正式母 ZIP `/workspace/scratch/531241b31cc3/master-molotov-20261010/ZeroCase_v5.10.0.zip` 讀取 DEVELOPMENT_RULES.md、CURRENT_HANDOFF.md、RELEASE_IDENTITY.json、ARCHITECTURE.md 的正式契約；本次 spec.md／plan.md／委派定案優先於歷史規則。重新計算母 ZIP：156115797 bytes，SHA-256 `d66816077b9f20a3f561d5e092df50e784641d133e452d9b667408329bcd6b99`。

已逐段檢視 Runtime groundFire／playMolotovFx／實際玩家移動、Cinematic aiAction／resolveArtillery／敵人移動與回合順序、Terrain 方向移動、Save stage migration、Region serialize／hydrate／open／退出重返、Registry 與 Health 差異、新 molotov 測試與合法更新 raider 測試。新測試本次實際執行輸出 **15 組全通過**（不是委派摘要中的16組）。新圖集已經由該命令完整解碼／透明檢查；另目視 flight 圖集。365份既有 assets／CSS 已直接與母 ZIP 比對，全部原始位元組一致。此測試結果不能排除下列額外案例。

所有重現放在專案外 `verify-molotov-20261010/reviewer-repro.js`，只載入正式來源；未修改 baseline 或 work 內檔案。

## Important 1：退出後重返會把剩一輪火焰延長到舊回合編號

- 檔案：`js/exploration/region-system.js:66`（hydrateMap）、`:140`（openNode），與 `js/core/game-runtime.js:2097–2100`（processGroundFireRound）的整合。
- 原因：hydrateMap 先使用 **退出前** `SW.round - 1` 寫入 bornRound／lastTickRound；之後非連續進場的 openNode 才把 SW.round 設成1。因此新回合要追到舊編號，火焰才會結算／消失。
- 實際觸發：地圖第10輪剩一輪十字火焰 → 真實 `Region.useConnector({kind:'safehouseEscape'})` → 真實 `Region.enter('district')`。重返後 SW.round 已是1，火焰卻是 `{turns:1,stage:'cross',bornRound:9,lastTickRound:9}`。
- 實測結果：依序呼叫完整輪地火結算，第1～9輪火焰皆存在，到第10輪才消失；期間踏入仍會扣15，違反十字只維持一輪及重建不重置計時定案。若重返前舊編號更高，延長會更久。
- 修正方向：以 **重返後實際使用的回合編號** 對齊，且保留剩餘 stage／turns；加入真實安全屋退出→Region.enter 的整合回歸，不只測 clone 欄位。
- 歸因：hydrate／open 的順序母版已存在，並非本輪新寫入的回歸；但本次計畫明列 Region 重建計時必須正確，新地火仍受影響，故屬本輪未達成的驗收條件。

## Important 2：可見落點會讓隱藏來源的整條投擲動畫顯示

- 檔案：`js/core/game-runtime.js:2150` 附近的 playMolotovFx 飛行迴圈，`visibility:visible(from)||visible(target)?'visible':'hidden'`。
- 原因：只要目標可見，就讓瓶子從隱藏來源第0幀開始全部可見；viewport 裁切只能限制畫面邊界，不能遮蔽迷霧。圖層是 body 下方 fixed layer，未走格位霧遮蔽。
- 實際觸發：縱火客45格在牆後／迷霧內，依先前情報或廣播投向仍可見的43格（本身是合法投擲情境）。DOM 重現將45不可見、43可見，執行真實 playMolotovFx。
- 實測結果：第0幀在來源座標 `225px,225px` 已為 `visibility:'visible'`，全25個飛行影格都可見。這直接暴露不可見敵人的出手位置／路徑，違反本輪迷霧不揭露定案。落地回呼仍正確一次。
- 修正方向：依飛行位置實際所處的可見格位決定呈現，或採已確認不洩露來源的遮罩策略；可見來源不應一併讓隱藏路段可見。加入來源隱藏／目標可見及來源可見／目標隱藏的動態DOM回歸。
- 歸因：母版也採相同 OR 判斷；本輪重寫該函式而保留問題，且計畫明列迷霧驗收，仍是本輪未達成項目。

## Minor／驗證紀錄

未另提出已確定的產品 Minor。注意：提供的 baseline 目前不是完全未改動的母檔；`assets/extracted/images/terrain-assets-001.png` 在 baseline 是1923584 bytes／SHA `29b816c4d33c9cc0996a67237f31acc4701d6e902dba83a552d9f95b9db2520d`，母ZIP及work則是2250579 bytes／SHA `36c08645e08ffc3560851ac2671fa8140cfe270058103265324d1c97ad3fafc5`。這不是 work 資產違規，母ZIP是判定來源；應在最終稽核前重新建立／核實 baseline，不能只依該目錄判斷差異。

## 已確認與未評估

已確認新回歸中：預警不播、下次throw→fall、施放者死亡界線、換圖取消、單格→十字→消失、多中心聯集、同中心刷新、踏入友傷與單次死亡、既有Save schema17及缺stage遷移、正式玩家與敵人移動入口。Runtime火焰聯集對單位同格不會因來源數量倍增。沒有發現本次數值修改侵入孵化者傷害／污染／35%機率的證據。

未完成／未評估：Android與實機觸控、GPU／實際音畫／完整遊玩、所有歷史回歸的獨立重跑、所有白名單版本同步的逐檔人工審查、最終封裝ZIP／保存後取回驗證。本次未重跑 parent 正在執行的全套回歸，不將其結果冒充獨立審查證據。修正上列問題後必須再次執行重現與相關回歸。
