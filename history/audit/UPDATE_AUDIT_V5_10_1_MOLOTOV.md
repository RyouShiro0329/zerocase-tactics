# ZeroCase v5.10.1｜延遲投擲、繪製動畫與十字地火
- 唯一正式母檔：ZeroCase_v5.10.0.zip，156115797位元組，SHA-256 d66816077b9f20a3f561d5e092df50e784641d133e452d9b667408329bcd6b99；本輪重新取得並驗證Version5.10.0／Build436／Parent5.9.14 Build435。正式Version5.10.1／Build437／Parent5.10.0 Build436，發布時間2026-10-10T16:46:27+08:00。修正現有投擲與地火行為，依正式SemVer採PATCH。
- 本輪使用者定案優先於下方歷史單格兩輪各10／預警即投擲條款：縱火客與孵化者預警只顯示固定警戒，下一次行動才投擲＋落地。預警者先死取消；投出後獨立完成，不因施放者死亡取消。換圖、退出或玩家死亡禁止在新場景提交傷害。孵化者原十字、10～20傷害、污染與35%軀幹傷、完整PNG／音效資產保持。
- 燃燒瓶落地15～25單格傷害，落地當輪只留下單格火焰、不另追加輪傷；下一完整輪擴展中心與上下左右十字、結算一次15，十字維持一輪，下次完整輪一起熄滅且不多扣一次。每次踏入任何燃燒格15，包括火格移到另一火格與反覆進出；停留完整輪再15，玩家及所有敵人友傷沿相同入口。不同中心火格聯集，每輪／每次踏入只15；多瓶單格直接落地各自計算。同中心只刷新期限，已擴散不縮回單格。沒有倒數UI或新增身體燃燒狀態。
- Registry原唯一能力／數值來源；Runtime新增groundFireSlots與applyGroundFireEntry方法供原Terrain方向移動、Runtime點格／備援移動及原Cinematic敵方移動提交後共用；Status原完整輪結算入口保持。死亡仍沿原markEnemyDefeated、HP回饋與掉落，不建立第二套事件、AI、醫療或AP owner。
- 原錯誤橫幅原因為Health固定九型檢查，而正式Registry已十一型。改驗證現行版本／owner、definitions/get/profile/create公共契約與生成池引用，不隱藏閘門。原健康測試改載入真實Registry，避免九型替身掩蓋新敵人整合錯誤。
- 三張繪製PNG：flight／impact／fire，每張4欄2列八幀，真實RGBA Alpha0背景，正式與原稿原bytes相同。只畫投擲物、碎裂落地與原地燃燒，不新增角色圖片。瓶口向右的原圖依實際飛行切線旋轉，從來源格朝固定落點拋物線飛行；落地第4幀碎裂時一次提交，原音量控制／有限合成音保持。冷載入最多1200ms，失敗仍有限收尾。Camera消費原focusSlot／focusArtillery，每幀重取格位與viewport，不新增owner、解除迷霧或改玩家視野。新資產必須真透明；原素材全部保留，本輪不清理舊不透明素材。
- Save schema17／五槽／zcsave保持；groundFires新增可選stage，舊缺欄位依剩餘輪數遷移single／cross，非法階段拒絕；Region原快照複製與重建保留stage、剩餘輪數，原離圖暫停與對齊輪數規則保持。其他角色、武器、AP、敵人、增援與聲畫不變。
- 本輪修改前全新母檔1970檔／1968完整SHA及自身、232必要Node＋323JS語法＋2SHA＋2ZIP，共559項實際通過。白名單、前置SHA、定案、紅燈與實測見docs/molotov-v5.10.1/；只合法更新本輪取代的10傷／單格兩輪／CSS碎片及預警即投擲斷言，不改其他正確測試。新增永久必要命令node scripts/test-v5.10.1-molotov.js，內含Python完整解碼／透明／八幀／manifest測試。
- 82HTTP模組／71CSS、同步順序、5事件owner／55critical API保持；媒體269→272。external-http唯一根index，不建立standalone／content://第二入口。前版四份根metadata原bytes歸檔，既有實質刪除零。完整回歸、差異、SHA自身、Identity、正式packager、最終ZIP全新解壓與保存後重取全驗必須實際完成才能交付；ZIP自身SHA／大小於ZIP外回報。
- Android實機、人工觸控／長按／拖放／地圖拖曳、真實瀏覽器聲畫與完整人工遊玩：未測試，無實體裝置與Chromium／Playwright可執行環境。自動Node VM／DOM與PNG像素檢查不冒充實機，最終視聽觀感仍待實機驗收。
- 本輪獨立審查重現兩項問題並修正：Region安全屋退出重返時，火焰bornRound／lastTickRound對齊新回合且保持剩餘stage／turns；燃燒瓶飛行依實際所在格逐幀驗證可見性，落地也重新確認迷霧，不以可見目標暴露隱藏來源。兩項新增回歸均先失敗、修正後通過。

## 實際驗證紀錄
驗證、差異、像素與審查紀錄見docs/molotov-v5.10.1/。最終ZIP與保存後驗證在ZIP外實際回報，不預先宣稱通過。
