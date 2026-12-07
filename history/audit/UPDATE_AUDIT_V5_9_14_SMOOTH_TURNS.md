# ZeroCase v5.9.14｜平滑回合銜接
- 唯一正式母檔：最後正式交付完整ZeroCase_v5.9.13.zip，146496405位元組，SHA-256 f22eace031cd3158a49382e2a2c7b643f64b5fd7468513b8912764d34619e9c0。母檔Version5.9.13／Build434／Parent5.9.12 Build433。正式Version5.9.14／Build435／Parent5.9.13 Build434；發布時間2026-10-10T11:21:39+08:00（台灣時間）。
- 使用者明確要求只移除回合切換等待；每輪全部敵人行動、流血、污染、藥效、震盪及技能冷卻照原規則完整結算。玩家消耗完整AP後自動接續，不改AP／體力／武器／敵人數值，不讓操作速度跳過敵方攻擊。
- Cinematic唯一正式AI移除敵我切換的1500ms banner、起始420ms、逐敵520ms與額外能力間260ms空等。實際AI動作、圖片動畫、投射物、腐植觸地、浮字700ms、死亡提交及鏡頭owner保留；開場遭遇演出保留。Runtime fallback移除同樣切換提示，以原浮字settle入口收尾，回合數每完整輪加一。
- 原Combat Controller物件新增canPlan／planAction／planTarget／planMove／cancelPlan／plannedLabel方法；以closure保存最多一個操作意圖，不寫S或存檔、不新增事件或全域owner。敵輪忙碌時原Modular Core單一click路由可開選單、準備射擊／近戰目標、移動或其他既有指令；新選擇取代尚未執行的指令。
- controller只在原enemyTurn provider完整結束、Status.processEndOfRound、PlayerActions.beginPlayerTurn（污染與震盪）、Skills.beginPlayerTurn完成後送出準備的指令。所有實際行動仍走既有公開入口，重驗射程／LOS／瞄準／彈藥／傷勢／AP；不提前補AP，不新增第二套傷害、移動或結算流程。
- 目標保存原敵人物件，執行時重查存活索引，避免死亡後索引漂移改打其他敵人。目標死亡、換圖、退出或玩家死亡丟棄，無效操作不消耗資源；指令不堆積多輪。未完成選目標時接續原選擇模式。棋盤提示顯示可準備下一步／準備動作，保留回合及AP真值。
- 清場原自動回合維持；純UI與免費位移不多算時間。既有瞄準持續、裝填／醫療、反制、額外AI能力、存檔schema17、五槽／zcsave及載入同步保持。82HTTP模組／71CSS／266媒體、5事件owner／55critical API與載入順序不變；external-http根index單一入口，不新增standalone或content://版。所有原素材原bytes保留。
- 本輪修改前1935檔／321JS，1933完整SHA與清單自身、230必要Node命令／321語法／最終ZIP結構與版本鏈共555項實際重新通過。修改前完整快照、白名單及SHA見docs/smooth-turns-v5.9.14/；24直接測試：23項中18項先在唯讀母檔失敗，5項保護既有行為；審查第24項先重現fallback未等待非同步敵方動作，再修正為await後結算。本版24項通過。測試fixture修正async擷取與腦震盪正式上限後重跑，未將fixture錯誤算作產品缺漏。
- 永久新增必要命令node scripts/test-v5.9.14-smooth-turns.js。64既有／17新增預期白名單，前版四份根metadata原bytes歸檔、零實質刪除；v5.8.13只將520ms空等觀測改到下一隱藏敵人真正起始，原鏡頭保護斷言保持；其餘既有正確測試不改斷言，僅必要現行版本同步，資產歷史版本字串保持。全必要回歸、SHA／自身、Identity、owner／HTTP與正式packager、最終ZIP新解壓及保存後重取全驗通過才交付。
- Android實機、手機觸控／長按／拖放／地圖拖曳、人工聲畫與完整人工遊玩：未測試；環境無實體裝置與可用Chromium。VM自動測試不替代實機；本版是連續準備操作及有序結算，最多一個待執行指令，實際動畫仍完整播放，不是即時戰鬥。

## 驗證紀錄
完整來源回歸見docs/smooth-turns-v5.9.14/validation.json。最終ZIP及保存後重驗結果於ZIP外實際回報，不預先宣稱通過。
