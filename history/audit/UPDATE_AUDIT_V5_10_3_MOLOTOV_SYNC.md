# ZeroCase v5.10.3｜燃燒瓶碰地聲畫同步
- 唯一母檔ZeroCase_v5.10.2.zip，173622772 bytes，SHA-256 43331225a76ec3d6b4e26c385e361ffc5429dc8db370b6314461617d772cef8f；母檔v5.10.2 Build438 Parent5.10.1 Build437。正式PATCH v5.10.3 Build439，直接Parent5.10.2 Build438；發布時間2026-10-10T19:36:09+08:00。
- 使用者533502.mp4實機錄影顯示落地聲晚於圖片。圖片index2已首次碰地，原index3才啟動impact，且原音檔前0.68秒為低振幅前導。新impact-v5.10.3.wav只移除前0.68秒PCM，不改音高／音量／碎裂及燃燒尾音；全部舊音檔與確認混音保留原bytes及授權。
- game-runtime原playMolotovSound／playMolotovFx唯一provider：index2先啟動impact，實際play開始後才呈現第一次碰地；播放拒絕／1200ms逾時仍完成八幀並安全結算；等待期間換圖／退出／玩家死亡取消，施放者死亡不取消。原index3一次傷害與地火提交保持，1100ms點火空檔與投擲、25飛行幀／八落地幀、旋轉／逐幀迷霧／鏡頭／裁切不變。避免將音效檔案起點誤認真正碎裂起音。
- AI情報、射程／LOS／投擲牆壁判定、敵人／武器／AP／傷勢／存檔／地火單格→十字→消失及15不疊加傷害全部保持。Save schema17不新增持久欄位；HTTP單一入口、82模組／71CSS／5事件owner／55critical API保持，媒體275。前版四份根metadata原bytes歸檔，無實質內容刪除，既有資產全部原bytes保留。
- 本輪修改前完整563項baseline通過，2013檔／325JS。直接7項回歸先在唯一母檔重現碎裂不同步／冷載入先碎裂／等待取消問題，修正後7項通過；PCM起音切點經實測確定0.68秒，不降低門檻。原v5.10.2回歸只更新目前impact路徑與現行版本，原確認版精確分割、數值、save與其餘斷言保留。
- 白名單／前置SHA／規格／紅燈／驗證／審查見docs/molotov-sync-v5.10.3/；新永久必要命令node scripts/test-v5.10.3-molotov-sync.js。必要回歸、SHA／自身、owner／同步、Identity／版本、正式packager、最終ZIP新位置解壓與保存後重新取得ZIP完整重驗都必須實際通過才交付；ZIP本身SHA於外部回報。
- 修正後Android實機、人工觸控／拖曳／長按、實際聲畫與完整遊玩未測試，沒有實體裝置與可用Chromium；使用者原版錄影與PCM／VM結果不代替修正後實機驗收。

## 驗證紀錄
完整執行紀錄見docs/molotov-sync-v5.10.3/；最終ZIP及保存後重新取得的驗證於ZIP外回報。
