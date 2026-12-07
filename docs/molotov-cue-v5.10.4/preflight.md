正式開發模式。# ZeroCase v5.10.4｜燃燒瓶離手呼嘯同步與紅色火焰預警
- 唯一母檔ZeroCase_v5.10.3.zip，174651110 bytes，SHA-256 a4eb8c49747160454511f6c6eadd145ae1f3c4dd001d16d3eb71f10fc9247eb8；母檔v5.10.3 Build439 Parent5.10.2 Build438。正式PATCH v5.10.4 Build440，直接Parent5.10.3 Build439；發布時間2026-10-10T21:41:28+08:00。
- 使用者535647.mp4音軌與正式throw WAV相關係數0.994，音檔於錄影1.813秒起播。呼嘯素材於音檔1.1秒加入但本身含約0.3秒低振幅前導，1.4秒RMS約0.159／1.45秒約0.407，而1.1秒僅約0.055。原1100ms已離手導致主要呼嘯出現在半空；本版只將起播後離手時間對齊1400ms，點火／漸入／全部音檔原PCM保持。
- game-runtime.js沿唯一playMolotovFx／renderGroundFire owner修改。燃燒瓶預警沿用terrain-assets.js既有artilleryWarning／artilleryCenter红色底、邊框與脈動，中央使用紅色inline SVG火焰，無可見文字；SVG沒有背景圖層。可及性aria-label保留。既有孵化者☣與地面火焰圖片不變；沒有新增外部素材、模組、事件owner或public API。
- 原落地index2啟播並等待、index3一次傷害、25飛行幀／8落地幀、鏡頭／迷霧／裁切／取消／播放拒絕與逾時／音量0保持。AI、射程／牆壁、武器／AP／HP、15地火不疊加、單格→十字→消失、Save schema17保持；82HTTP模組／71CSS／275媒體／5事件owner／55critical API保持。全部既有資產與前版四份根metadata原bytes保留，metadata依規則歸檔。
- 唯一ZIP全新隔離解壓的565項必要baseline全部實際通過，2027檔／326JS且測試後與ZIP逐檔相同。直接6項測試在未修改母檔抓到1100ms早離手、冷啟播時序與舊橙色文字警戒三項失敗，修正後6項通過。原兩份時序回歸只同步合法新離手1400ms斷言，其他斷言保持。
- 白名單／前置SHA／規格／紅燈／驗證與審查見docs/molotov-cue-v5.10.4/。新永久必要命令node scripts/test-v5.10.4-molotov-cue.js；正式packager、最終ZIP新解壓與保存後重新取得ZIP完整重驗均必須通過才交付，ZIP自身SHA於外部回報。
- Android實機、人工作業觸控／拖曳／長按、實際音效／動畫與完整人工遊玩未測試；沒有實體Android或可用Chromium。錄影／PCM與VM不等於修正後實機，瀏覽器或音訊裝置的輸出延遲仍須實機確認。


保存母檔識別libfile_ec60266caf8481918e81fa4a8d91a8e6／file_000000003fb481fba4767579279257d5。
初次測試工作目錄在防呆測試後出現測試用重複heading，release-chain-guard失敗，未視為通過亦未修改該目錄。另由相同精確ZIP新解壓隔離位置，兩項防呆及全部565必要驗證通過，測試後2027檔與ZIP逐檔完全一致，確認ZIP自身沒有重複heading／身份异常；本版基於該完整重新驗證結果開始修改。
