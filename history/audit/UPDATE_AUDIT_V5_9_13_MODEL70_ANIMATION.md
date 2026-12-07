# ZeroCase v5.9.13｜狙擊槍完整開槍動畫
- 本次唯一正式母檔：最後正式交付完整 ZeroCase_v5.9.12.zip，143581176 位元組，SHA-256 5dc976dcf1571304b01c53d22a1e3b63d0a6759be8bc1f089bf6ddf1db201201。母檔 Version5.9.12／Build433／Parent5.9.11 Build432。正式 Version5.9.13／Build434／Parent5.9.12 Build433；發布時間 2026-10-10T10:28:14+08:00（台灣時間）。
- 使用者授權實作前輪預覽的玩家 Model70 完整開槍動畫。model70-effects.js 保持唯一特效owner；保留 playModel70ShotFx／playModel70ImpactFx 與既有 ZERO_CASE_MODEL70_EFFECTS 物件，物件新增prepare／miss／recover／settle方法，不建立新全域事件或第二套射擊／音效／鏡頭owner。
- 新增原始預覽與正式透明PNG圖集各一份，原始bytes保存。正式圖集6×6共36幀，順序為槍口焰、單發彈道、命中血霧、落空碎屑、彈殼與殘煙；畫布與各格邊界透明、PNG完整解碼和無綠色偽影納入直接測試。前輪預覽大片底霧不作runtime來源；本輪經圖片生成工具縮小各影格、修正透明與分隔，未以程式改色或刪幀。
- 每次requestAnimationFrame讀真實格位與gridViewport；固定槍口和彈道共用格中心，單發飛行依來源→目標方向旋轉。目標血霧／碎屑固定在實際目標格並裁切；飛行只限viewport。使用格0亦有效，無nth-child或15×15硬編碼。原距離時長owner保持、短距離特效最低120ms沿原Model70下限，殘煙640ms內完成。
- 角色圖片只以Web Animations暫態translate／rotate呈現後座與拉栓，不改原transform、格位、HP或存檔。退殼有六幀，於拉栓演出開始後120ms出現；原槍聲→原拉栓聲→拉栓播畢後原彈殼聲bytes與順序保持，不新增音效。填彈、老獵人及其他槍械聲畫不變。
- cinematic先完成有限1200ms圖片準備，再走原耗彈／Noise／槍聲／飛行；實際命中播放血霧，落空只播碎屑，不由VFX擲骰或改傷害。170ms後拉栓退殼，既有700ms浮字等待之外還確認特效清理才切階段。圖片載入錯誤、動畫例外、地圖切換與退出有限收尾，不因特效例外取消已發射傷害或留下圖層。
- fallback同步改為await同一特效owner，busy鎖避免連點；彈道後才提交原傷害，退殼與浮字完成後沿原pending死亡／commit owner提交一次音效、計數與掉落，然後扣原AP。交還控制前解除本次busy，不清除後續敵回合新busy；取消時不在新地圖結算舊目標。沒有新傷害、AP、死亡或彈藥實作。
- 正式玩法資料保持：Model70傷害150～250、玩家射程8／敵方7、5發內彈倉、強制瞄準、逐發裝填、破甲、命中曲線、+5百分點與噪音9；老獵人紅色瞄準、其他槍械、地圖與全部既有資產原bytes保留。Save schema17與新／舊／缺欄位／異常資料、五槽／zcsave／載入同步沿全部必要回歸，不增加持久欄位。
- 82個HTTP模組、71CSS、5事件owner／55critical API與原載入順序保持；外部媒體264→266，新PNG納入external-assets及SHA。external-http只有根index.html，不建立standalone／content://第二入口。現行版本來源與cache token同步，歷史文字與素材版號保持。
- 本輪修改前1920檔／320JS，1918完整SHA與自身、229必要Node命令＋320JS語法、ZIP編碼／CRC、Release Identity／父鏈、owner與HTTP重新實際通過。修改前完整SHA快照、60既有／19新增白名單與失敗回歸見docs/model70-v5.9.13/；本輪14組直接測試：13組先在實際母檔特效／射擊源失敗；審查另加1組先重現換圖取消釋放新busy的缺漏，再驗證本版。舊v5.3.356只合法更新被PNG取代的CSS線條斷言，其餘數值／音效斷言不變。
- 永久必要新命令：node scripts/test-v5.9.13-model70-animation.js。全部接手回歸、差異稽核、SHA／自身、版本／身份、owner／HTTP與正式packager必須通過，再對最終ZIP新解壓及保存後重取全驗，才可交付。前版四份根metadata依正式規則原bytes歸檔，零實質刪除；ZIP自身SHA／大小於ZIP外回報。
- Android實機、人工手機版面／觸控／長按／拖放／地圖拖曳、實際聲畫及完整人工遊玩：未測試，環境無實體裝置且Playwright沒有Chromium可執行檔。VM／PNG像素／HTTP測試不替代實機。聲音沿原callback，未新增拉栓音與動畫的逐樣本同步；最終觀感仍須實機驗收。

## 驗證紀錄
來源完整回歸見docs/model70-v5.9.13/validation.json；最終ZIP及保存後重驗以ZIP外實際結果為準，不預先宣稱通過。
